# LV.dev — Portfolio Personal (Angular 19 + Supabase)

Portfolio personal de **Luciano Vidal** modernizado a **Angular 19 (Standalone Components + Signals)**, **Tailwind CSS** y **Supabase** (PostgreSQL + Auth + Storage), desplegado en **Firebase Hosting** (`https://luciano-vidal.web.app/`).

## Características

- **Diseño editorial moderno** con modo **Oscuro / Claro** y soporte bilingüe **ES / EN**.
- **Sin backend propio**: arquitectura serverless con **Supabase** (reemplazando el antiguo backend Spring Boot en Render).
- **Supabase Keep-Alive automático**: workflow en `.github/workflows/supabase-keepalive.yml` que hace un ping liviano cada 4 días para evitar el pausado por inactividad del plan gratuito.
- **GitHub en vivo**: sección automática con tus repositorios públicos recientes.
- **Panel Admin oculto (`/admin`)**: autenticado con Supabase Auth (sin registro público), con subida directa de avatar, CV en PDF e imágenes de proyectos a Supabase Storage, CRUD completo y bandeja de mensajes de contacto.

## Configuración de Supabase (una sola vez)

1. Creá un proyecto gratuito en [supabase.com](https://supabase.com).
2. Abrí el **SQL Editor**, pegá el contenido de [`supabase/schema.sql`](supabase/schema.sql) y ejecutalo. Esto crea las tablas, las políticas **Row Level Security (RLS)**, el bucket `portfolio-media` y los datos iniciales.
3. En **Authentication → Providers → Email**, desactivá **Enable Sign Ups** para que nadie pueda registrarse públicamente.
4. En **Authentication → Users**, creá manualmente tu usuario administrador (email y contraseña).
5. En **Settings → API**, copiá tu `Project URL` y tu `anon public` key y pegalas en:
   - `src/environments/environment.ts`
   - `src/environments/environment.prod.ts`

## Configurar Keep-Alive en GitHub Actions

Para que Supabase nunca se pause por inactividad:

1. En tu repositorio de GitHub, andá a **Settings → Secrets and variables → Actions**.
2. Agregá dos **Repository secrets**:
   - `SUPABASE_URL`: tu Project URL (ej. `https://xxxx.supabase.co`)
   - `SUPABASE_ANON_KEY`: tu `anon public` key
3. Listo: el workflow correrá cada 4 días automáticamente (también podés probarlo manualmente desde la pestaña **Actions → Supabase Keep-Alive → Run workflow**).

## Desarrollo y Deploy

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo local
npm start

# Build de producción
npm run build

# Deploy a Firebase Hosting
firebase deploy --only hosting
```
