export interface User {
  id: number;
  login: string;
  avatar_url: string;
  name?: string;
  email?: string;
  bio?: string;
  location?: string;
  company?: string;
  followers: number;
  following: number;
  public_repos: number;
}

export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description?: string;
  private: boolean;
  fork: boolean;
  html_url: string;
  clone_url: string;
  language?: string;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  size: number;
  default_branch: string;
  created_at: string;
  updated_at: string;
  owner: User;
}

export interface GitHubFile {
  name: string;
  path: string;
  sha: string;
  size: number;
  url: string;
  html_url: string;
  git_url: string;
  download_url?: string;
  type: "file" | "dir";
}

export interface NavigationItem {
  label: string;
  icon: string;
  route: string;
  active?: boolean;
}
