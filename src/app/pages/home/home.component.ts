import { Component, OnInit, inject } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { SkillsComponent } from '../../components/skills/skills.component';
import { ProjectsComponent } from '../../components/projects/projects.component';
import { GithubReposComponent } from '../../components/github-repos/github-repos.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ExperienceComponent,
    SkillsComponent,
    ProjectsComponent,
    GithubReposComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <div id="top" class="min-h-screen">
      <app-navbar />
      <main>
        <app-hero />
        <app-experience />
        <app-skills />
        <app-projects />
        <app-github-repos />
        <app-contact />
      </main>
      <app-footer />
    </div>
  `,
})
export class HomeComponent implements OnInit {
  private readonly portfolio = inject(PortfolioService);

  ngOnInit(): void {
    this.portfolio.loadPublicData();
  }
}
