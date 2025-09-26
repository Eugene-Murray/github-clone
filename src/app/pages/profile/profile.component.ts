import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { User } from "../../models/github.models";

@Component({
  selector: "app-profile",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page">
      <div class="container-fluid">
        <div class="row">
          <div class="col-md-3">
            <div class="profile-sidebar">
              <img
                [src]="user().avatar_url"
                [alt]="user().name + ' avatar'"
                class="profile-avatar mb-3"
              />
              <h1 class="profile-name h4">{{ user().name }}</h1>
              <p class="profile-username text-muted mb-3">{{ user().login }}</p>
              @if (user().bio) {
              <p class="profile-bio mb-3">{{ user().bio }}</p>
              }
              <div class="profile-stats mb-3">
                <div class="stat-item">
                  <strong>{{ user().followers }}</strong> followers
                </div>
                <div class="stat-item">
                  <strong>{{ user().following }}</strong> following
                </div>
              </div>
              @if (user().location) {
              <div class="profile-info">
                <i class="bi bi-geo-alt me-2"></i>
                {{ user().location }}
              </div>
              } @if (user().company) {
              <div class="profile-info">
                <i class="bi bi-building me-2"></i>
                {{ user().company }}
              </div>
              }
            </div>
          </div>
          <div class="col-md-9">
            <div class="profile-content">
              <h2 class="h5">Repositories ({{ user().public_repos }})</h2>
              <p class="text-muted">
                Public repositories and contributions will be displayed here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .profile-page {
        background-color: var(--gh-bg-canvas);
        min-height: calc(100vh - 65px);
        padding: 24px 0;
      }

      .profile-sidebar {
        .profile-avatar {
          width: 260px;
          height: 260px;
          border-radius: 50%;
          border: 1px solid var(--gh-border-default);
        }

        .profile-name {
          color: var(--gh-text-primary);
          font-weight: 600;
        }

        .profile-username {
          font-size: 20px;
          font-weight: 300;
        }

        .profile-bio {
          color: var(--gh-text-secondary);
          font-size: 16px;
        }

        .profile-stats {
          .stat-item {
            color: var(--gh-text-secondary);
            margin-bottom: 4px;
          }
        }

        .profile-info {
          color: var(--gh-text-secondary);
          margin-bottom: 8px;
        }
      }

      .profile-content {
        h2 {
          color: var(--gh-text-primary);
          font-weight: 600;
        }
      }

      @media (max-width: 768px) {
        .profile-sidebar {
          text-align: center;
          margin-bottom: 24px;

          .profile-avatar {
            width: 150px;
            height: 150px;
          }
        }
      }
    `,
  ],
})
export class ProfileComponent {
  user = signal<User>({
    id: 1,
    login: "github-user",
    avatar_url: "https://github.com/github.png",
    name: "GitHub User",
    email: "user@github.com",
    bio: "Software developer passionate about Angular, TypeScript, and open source.",
    location: "San Francisco, CA",
    company: "GitHub",
    followers: 1200,
    following: 456,
    public_repos: 127,
  });
}
