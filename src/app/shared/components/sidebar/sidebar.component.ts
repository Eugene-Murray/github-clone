import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NavigationItem } from "../../../models/github.models";

@Component({
  selector: "app-sidebar",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./sidebar.component.html",
  styleUrls: ["./sidebar.component.scss"],
})
export class SidebarComponent {
  navigationItems = signal<NavigationItem[]>([
    { label: "Dashboard", icon: "bi-house", route: "/dashboard" },
    { label: "Repositories", icon: "bi-folder", route: "/repositories" },
    { label: "Profile", icon: "bi-person", route: "/profile" },
  ]);

  recentRepos = signal([
    { name: "github-clone", language: "TypeScript", updated: "2 hours ago" },
    { name: "angular-signals", language: "TypeScript", updated: "1 day ago" },
    { name: "bootstrap-theme", language: "SCSS", updated: "3 days ago" },
  ]);
}
