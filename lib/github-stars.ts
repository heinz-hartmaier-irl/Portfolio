import type { ProjectCategory } from "@/lib/project-categories";

export const GITHUB_USERNAME = "heinz-hartmaier-irl";

export type GitHubOwner = {
  login: string;
  avatar_url: string;
  html_url: string;
};

export type GitHubStarredRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
  topics?: string[];
  owner: GitHubOwner;
};

const WEB_KEYWORDS = [
  "web", "website", "frontend", "front-end", "react", "next", "html", "css",
  "javascript", "typescript", "api", "portfolio", "pokedex", "gestion"
];
const AUDIOVISUAL_KEYWORDS = [
  "audio", "audiovis", "video", "motion", "unity", "3d", "blender",
  "after effects", "premiere", "sound", "music", "montage"
];
const GRAPHIC_KEYWORDS = [
  "graphic", "graphique", "design", "ui", "ux", "illustration", "illustrator",
  "photoshop", "logo", "brand", "visual"
];

function compileSearchSpace(repo: GitHubStarredRepo) {
  return [repo.full_name, repo.name, repo.description ?? "", repo.language ?? "", ...(repo.topics ?? [])]
    .join(" ")
    .toLowerCase();
}

export function classifyStarredRepo(repo: GitHubStarredRepo): ProjectCategory | null {
  const searchSpace = compileSearchSpace(repo);
  if (GRAPHIC_KEYWORDS.some((keyword) => searchSpace.includes(keyword))) return "graphique";
  if (AUDIOVISUAL_KEYWORDS.some((keyword) => searchSpace.includes(keyword))) return "audiovisuel";
  if (WEB_KEYWORDS.some((keyword) => searchSpace.includes(keyword))) return "web";
  return null;
}

function isGitHubStarredRepo(value: unknown): value is GitHubStarredRepo {
  if (!value || typeof value !== "object") return false;
  const repo = value as Record<string, unknown>;
  const owner = repo.owner;
  if (!owner || typeof owner !== "object") return false;
  const ownerRecord = owner as Record<string, unknown>;
  return (
    typeof repo.id === "number" &&
    typeof repo.name === "string" &&
    typeof repo.full_name === "string" &&
    typeof repo.html_url === "string" &&
    typeof ownerRecord.login === "string" &&
    typeof ownerRecord.avatar_url === "string" &&
    typeof ownerRecord.html_url === "string"
  );
}

export async function fetchStarredRepositories(username = GITHUB_USERNAME): Promise<GitHubStarredRepo[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/starred?per_page=100&page=1`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "heinz-portfolio"
        },
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) return [];
    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) return [];
    return payload.filter(isGitHubStarredRepo);
  } catch {
    return [];
  }
}
