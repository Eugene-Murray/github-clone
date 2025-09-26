import { Routes } from "@angular/router";

export const routes: Routes = [
  { path: "", redirectTo: "/dashboard", pathMatch: "full" },
  {
    path: "dashboard",
    loadComponent: () =>
      import("./pages/dashboard/dashboard.component").then(
        (m) => m.DashboardComponent
      ),
  },
  {
    path: "repositories",
    loadComponent: () =>
      import("./pages/repositories/repositories.component").then(
        (m) => m.RepositoriesComponent
      ),
  },
  {
    path: "profile",
    loadComponent: () =>
      import("./pages/profile/profile.component").then(
        (m) => m.ProfileComponent
      ),
  },
  { path: "**", redirectTo: "/dashboard" },
];
