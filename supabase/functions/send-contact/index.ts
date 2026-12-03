import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface ContactPayload {
  nombre?: string;
  email?: string;
  asunto?: string;
  mensaje?: string;
  website?: string; // Honeypot field (must be empty)
  turnstileToken?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  try {
    const body = (await req.json()) as ContactPayload;

    // 1. Honeypot: si un bot completó el campo oculto, devolvemos OK silenciosamente sin guardar
    if (body.website && body.website.trim().length > 0) {
      return jsonResponse({ ok: true }, 200);
    }

    // 2. Validación de campos
    const nombre = (body.nombre ?? '').trim();
    const email = (body.email ?? '').trim();
    const asunto = (body.asunto ?? '').trim();
    const mensaje = (body.mensaje ?? '').trim();
    const turnstileToken = (body.turnstileToken ?? '').trim();

    if (nombre.length < 2 || nombre.length > 120) {
      return jsonResponse({ error: 'Ingresá un nombre válido (2 a 120 caracteres).' }, 400);
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return jsonResponse({ error: 'Ingresá un email válido.' }, 400);
    }
    if (asunto.length > 200) {
      return jsonResponse({ error: 'El asunto es demasiado largo (máximo 200 caracteres).' }, 400);
    }
    if (mensaje.length < 10 || mensaje.length > 2000) {
      return jsonResponse({ error: 'El mensaje debe tener entre 10 y 2000 caracteres.' }, 400);
    }
    if (!turnstileToken) {
      return jsonResponse({ error: 'Completá la verificación anti-spam antes de enviar.' }, 400);
    }

    // 3. Verificación server-side con Cloudflare Turnstile
    const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY');
    if (!turnstileSecret) {
      console.error('Missing TURNSTILE_SECRET_KEY secret');
      return jsonResponse({ error: 'Servicio de contacto no configurado en el servidor.' }, 500);
    }

    const clientIp =
      req.headers.get('CF-Connecting-IP') ??
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      '';

    const verifyForm = new URLSearchParams();
    verifyForm.append('secret', turnstileSecret);
    verifyForm.append('response', turnstileToken);
    if (clientIp) verifyForm.append('remoteip', clientIp);

    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: verifyForm,
    });
    const verifyData = (await verifyRes.json()) as { success?: boolean; 'error-codes'?: string[] };

    if (!verifyData.success) {
      console.warn('Turnstile rejected:', verifyData['error-codes']);
      return jsonResponse(
        { error: 'La verificación anti-spam falló o expiró. Intentá nuevamente.' },
        403
      );
    }

    // 4. Guardar en public.mensajes usando service_role
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

    const { error: insertError } = await supabaseAdmin.from('mensajes').insert({
      nombre,
      email,
      asunto: asunto || null,
      mensaje,
    });

    if (insertError) {
      console.error('Insert error:', insertError);
      return jsonResponse({ error: 'No se pudo guardar el mensaje. Intentá más tarde.' }, 500);
    }

    // 5. Notificación por email vía Resend (opcional: solo corre si configuraste los secrets)
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    const contactToEmail = Deno.env.get('CONTACT_TO_EMAIL');

    if (resendApiKey && contactToEmail) {
      const subjectLine = asunto
        ? `[LV.dev] ${asunto} — ${nombre}`
        : `[LV.dev] Nuevo mensaje de ${nombre}`;

      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'LV.dev Portfolio <onboarding@resend.dev>',
          to: [contactToEmail],
          reply_to: email,
          subject: subjectLine,
          html: `
            <div style="font-family: Inter, system-ui, sans-serif; max-width: 560px; margin: 0 auto; color: #18181b;">
              <p style="font-family: monospace; font-size: 12px; color: #0f766e; text-transform: uppercase; letter-spacing: 0.1em;">
                LV.dev · Nuevo contacto
              </p>
              <h2 style="margin: 8px 0 16px;">${escapeHtml(asunto || 'Mensaje desde el portfolio')}</h2>
              <p style="margin: 4px 0;"><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
              <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
              <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
              <p style="white-space: pre-line; line-height: 1.6;">${escapeHtml(mensaje)}</p>
              <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
              <p style="font-size: 12px; color: #71717a;">
                Podés responder este correo directamente para contestarle a ${escapeHtml(nombre)}.
              </p>
            </div>
          `,
        }),
      });

      if (!emailRes.ok) {
        console.error('Resend notification failed:', await emailRes.text());
      }
    }

    return jsonResponse({ ok: true }, 200);
  } catch (err) {
    console.error('send-contact error:', err);
    return jsonResponse({ error: 'Solicitud inválida.' }, 400);
  }
});

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function jsonResponse(data: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
