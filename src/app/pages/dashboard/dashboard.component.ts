import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Repository } from "../../models/github.models";

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent {
  repositories = signal<Repository[]>([
    {
      id: 1,
      name: "github-clone",
      full_name: "user/github-clone",
      description: "A GitHub clone built with Angular 20 and Signal Store",
      private: false,
      fork: false,
      html_url: "https://github.com/user/github-clone",
      clone_url: "https://github.com/user/github-clone.git",
      language: "TypeScript",
      stargazers_count: 42,
      watchers_count: 12,
      forks_count: 8,
      size: 2048,
      default_branch: "main",
      created_at: "2024-01-15T10:30:00Z",
      updated_at: "2024-01-20T14:20:00Z",
      owner: {
        id: 1,
        login: "user",
        avatar_url: "https://github.com/github.png",
        followers: 1200,
        following: 456,
        public_repos: 127,
      },
    },
    {
      id: 2,
      name: "angular-signals",
      full_name: "user/angular-signals",
      description: "Exploring Angular Signals and the new reactive primitives",
      private: false,
      fork: false,
      html_url: "https://github.com/user/angular-signals",
      clone_url: "https://github.com/user/angular-signals.git",
      language: "TypeScript",
      stargazers_count: 18,
      watchers_count: 5,
      forks_count: 3,
      size: 1024,
      default_branch: "main",
      created_at: "2024-01-10T09:15:00Z",
      updated_at: "2024-01-19T16:45:00Z",
      owner: {
        id: 1,
        login: "user",
        avatar_url: "https://github.com/github.png",
        followers: 1200,
        following: 456,
        public_repos: 127,
      },
    },
  ]);

  recentActivity = signal([
    {
      type: "push",
      repo: "github-clone",
      message: "Added responsive design improvements",
      time: "2 hours ago",
    },
    {
      type: "star",
      repo: "angular-signals",
      message: "Starred repository",
      time: "5 hours ago",
    },
    {
      type: "fork",
      repo: "bootstrap-theme",
      message: "Forked repository",
      time: "1 day ago",
    },
    {
      type: "commit",
      repo: "github-clone",
      message: "Initial commit with basic structure",
      time: "2 days ago",
    },
  ]);
}
