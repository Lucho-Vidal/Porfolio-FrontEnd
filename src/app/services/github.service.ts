import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { GitHubRepo } from '../models/portfolio.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GithubService {
  private readonly http = inject(HttpClient);

  readonly repos = signal<GitHubRepo[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<boolean>(false);

  async loadRepos(): Promise<void> {
    if (this.repos().length > 0) return;
    this.loading.set(true);
    this.error.set(false);
    try {
      const username = environment.githubUsername || 'Lucho-Vidal';
      const data = await firstValueFrom(
        this.http.get<GitHubRepo[]>(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`
        )
      );
      const filtered = data
        .filter((r) => !r.fork && !r.archived)
        .slice(0, 6);
      this.repos.set(filtered);
    } catch {
      this.error.set(true);
    } finally {
      this.loading.set(false);
    }
  }
}
