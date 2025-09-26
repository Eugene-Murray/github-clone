import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Repository } from "../../models/github.models";

@Component({
  selector: "app-repositories",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./repositories.component.html",
  styleUrls: ["./repositories.component.scss"],
})
export class RepositoriesComponent {
  searchQuery = signal("");
  sortBy = signal("updated");
  filterType = signal("all");

  allRepositories = signal<Repository[]>([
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
    {
      id: 3,
      name: "bootstrap-theme",
      full_name: "user/bootstrap-theme",
      description: "Custom Bootstrap theme with GitHub-like styling",
      private: true,
      fork: false,
      html_url: "https://github.com/user/bootstrap-theme",
      clone_url: "https://github.com/user/bootstrap-theme.git",
      language: "SCSS",
      stargazers_count: 7,
      watchers_count: 2,
      forks_count: 1,
      size: 512,
      default_branch: "main",
      created_at: "2024-01-05T15:20:00Z",
      updated_at: "2024-01-18T11:30:00Z",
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

  filteredRepositories = signal<Repository[]>([]);

  constructor() {
    this.filteredRepositories.set(this.allRepositories());
  }

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
    this.filterRepositories();
  }

  onSortChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.sortBy.set(target.value);
    this.filterRepositories();
  }

  onFilterChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.filterType.set(target.value);
    this.filterRepositories();
  }

  private filterRepositories() {
    let filtered = [...this.allRepositories()];

    // Filter by type
    if (this.filterType() === "private") {
      filtered = filtered.filter((repo) => repo.private);
    } else if (this.filterType() === "public") {
      filtered = filtered.filter((repo) => !repo.private);
    } else if (this.filterType() === "forks") {
      filtered = filtered.filter((repo) => repo.fork);
    }

    // Filter by search query
    if (this.searchQuery()) {
      const query = this.searchQuery().toLowerCase();
      filtered = filtered.filter(
        (repo) =>
          repo.name.toLowerCase().includes(query) ||
          (repo.description && repo.description.toLowerCase().includes(query))
      );
    }

    // Sort repositories
    filtered.sort((a, b) => {
      switch (this.sortBy()) {
        case "name":
          return a.name.localeCompare(b.name);
        case "stars":
          return b.stargazers_count - a.stargazers_count;
        case "updated":
        default:
          return (
            new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          );
      }
    });

    this.filteredRepositories.set(filtered);
  }
}
