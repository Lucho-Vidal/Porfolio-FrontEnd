import { Injectable, signal } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  readonly isConfigured: boolean;
  readonly client: SupabaseClient | null;
  readonly currentUser = signal<User | null>(null);
  readonly authReady = signal<boolean>(false);

  constructor() {
    this.isConfigured = Boolean(
      environment.supabaseUrl?.trim() && environment.supabaseAnonKey?.trim()
    );

    if (this.isConfigured) {
      this.client = createClient(environment.supabaseUrl, environment.supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      });
      this.initAuth();
    } else {
      this.client = null;
      this.authReady.set(true);
    }
  }

  private async initAuth(): Promise<void> {
    if (!this.client) return;
    try {
      const { data } = await this.client.auth.getSession();
      this.currentUser.set(data.session?.user ?? null);

      this.client.auth.onAuthStateChange((_event, session) => {
        this.currentUser.set(session?.user ?? null);
      });
    } catch (err) {
      console.error('Supabase auth init error:', err);
    } finally {
      this.authReady.set(true);
    }
  }

  async signIn(email: string, password: string): Promise<{ error: string | null }> {
    if (!this.client) {
      return { error: 'Supabase no está configurado en environment.ts' };
    }
    const { error } = await this.client.auth.signInWithPassword({ email, password });
    return { error: error ? error.message : null };
  }

  async signOut(): Promise<void> {
    if (!this.client) return;
    await this.client.auth.signOut();
    this.currentUser.set(null);
  }

  async uploadMedia(folder: string, file: File): Promise<{ url: string | null; error: string | null }> {
    if (!this.client) {
      return { url: null, error: 'Supabase no está configurado.' };
    }
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `${folder}/${Date.now()}_${cleanName}`;

    const { error: uploadError } = await this.client.storage
      .from('portfolio-media')
      .upload(path, file, { upsert: true });

    if (uploadError) {
      return { url: null, error: uploadError.message };
    }

    const { data } = this.client.storage.from('portfolio-media').getPublicUrl(path);
    return { url: data.publicUrl, error: null };
  }
}
