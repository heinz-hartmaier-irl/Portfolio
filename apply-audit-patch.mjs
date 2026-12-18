import { copyFile, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const patchRoot = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(process.argv[2] || path.join(os.homedir(), "Documents", "Portfolio"));
const packagePath = path.join(projectRoot, "package.json");

async function exists(filePath) {
  try { await stat(filePath); return true; } catch { return false; }
}

if (!(await exists(packagePath))) {
  console.error(`Projet introuvable : ${projectRoot}`);
  console.error("Utilise : node .\\apply-audit-patch.mjs \"C:\\chemin\\vers\\Portfolio\"");
  process.exit(1);
}

const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const backupRoot = path.join(path.dirname(projectRoot), `Portfolio-backup-audit-${timestamp}`);
const filesToCopy = [
  "README.md",
  ".env.example",
  ".github/workflows/ci.yml",
  "app/page.tsx",
  "app/globals.css",
  "app/layout.tsx",
  "app/creative-home.css",
  "app/robots.ts",
  "app/sitemap.ts",
  "app/contact/page.tsx",
  "app/projects/[slug]/page.tsx",
  "components/creative-home.tsx",
  "components/site-header.tsx",
  "components/theme-toggle.tsx",
  "components/page-shell.tsx",
  "components/section-card.tsx",
  "components/contact-form.tsx",
  "components/audio-dock.tsx",
  "lib/cv-pdf.ts",
  "lib/github-stars.ts",
  "lib/site-url.ts"
];

function replaceOnce(source, before, after, label) {
  const count = source.split(before).length - 1;
  if (count === 0 && source.includes(after)) return source;
  if (count !== 1) {
    throw new Error(`${label}: motif attendu une seule fois, trouvé ${count} fois. Aucun fichier n'a encore été modifié.`);
  }
  return source.replace(before, after);
}

function replaceProjectData(source, label, isEnglish) {
  source = source.replace(/\r\n/g, "\n");
  const oldPortfolio = `github: "https://portfolio-heinz-hartmaier.vercel.app/",\n    demo: "/",`;
  const newPortfolio = `github: "https://github.com/heinz-hartmaier-irl/Portfolio",\n    demo: "",`;
  source = replaceOnce(source, oldPortfolio, newPortfolio, `${label} — lien du portfolio`);

  const oldMap = `github: "https://lavitibeaune.com/mobile",\n    demo: "#",`;
  const newMap = `github: "",\n    demo: "https://lavitibeaune.com/mobile",`;
  source = replaceOnce(source, oldMap, newMap, `${label} — lien de la cartographie`);

  const oldUnity = `github: "https://github.com/",\n    demo: "#",`;
  const newUnity = `github: "",\n    demo: "",`;
  source = replaceOnce(source, oldUnity, newUnity, `${label} — liens provisoires Unity`);

  if (isEnglish) {
    source = replaceOnce(source, `title: "Interactive Bento portfolio",`, `title: "Interactive creative portfolio",`, `${label} — titre anglais du portfolio`);
    source = replaceOnce(source, `summary: "A Next.js portfolio organized as a Bento-style navigation hub.",`, `summary: "A creative portfolio combining web development, visual work and interactive experiences.",`, `${label} — résumé anglais du portfolio`);
    source = replaceOnce(source, `"Keep a randomized grid readable",`, `"Build a clear and responsive visual experience",`, `${label} — défi anglais 1`);
    source = replaceOnce(source, `"Preserve good performance under interaction",`, `"Add light interactions without harming performance",`, `${label} — défi anglais 2`);
    source = replaceOnce(source, `"Make content easy to update"`, `"Keep project content easy to maintain"`, `${label} — défi anglais 3`);
    source = replaceOnce(source, `results: ["Clear navigation", "Deployable on Vercel", "Scalable architecture"],`, `results: ["Consistent creative identity", "Dedicated project pages", "Scalable Next.js foundation"],`, `${label} — résultats anglais`);
    source = replaceOnce(source, `"An interactive Bento Grid portfolio to present projects, skills, experience, education, CV and contact."`, `"A creative digital portfolio presenting web projects, visual work, skills and experience."`, `${label} — description SEO anglaise`);
    source = replaceOnce(source, `"Portfolio personnel interactif en Bento Grid pour présenter projets, compétences, expériences, formation, CV et contact."`, `"Portfolio créatif présentant des projets web, des créations visuelles, des compétences et des expériences."`, `${label} — description SEO française`);
  } else {
    source = replaceOnce(source, `title: "Portfolio Bento interactif",`, `title: "Portfolio créatif interactif",`, `${label} — titre français du portfolio`);
    source = replaceOnce(source, `summary: "Portfolio Next.js organisé comme un hub de navigation en Bento Grid.",`, `summary: "Un portfolio créatif mêlant développement web, création visuelle et expériences interactives.",`, `${label} — résumé français du portfolio`);
    source = replaceOnce(source, `"Créer une grille aléatoire qui reste lisible",`, `"Créer une expérience visuelle claire et responsive",`, `${label} — défi français 1`);
    source = replaceOnce(source, `"Conserver de bonnes performances malgré les interactions",`, `"Intégrer des interactions légères sans nuire aux performances",`, `${label} — défi français 2`);
    source = replaceOnce(source, `"Prévoir des contenus faciles à mettre à jour"`, `"Garder des contenus de projets faciles à maintenir"`, `${label} — défi français 3`);
    source = replaceOnce(source, `results: ["Navigation claire", "Base déployable sur Vercel", "Architecture évolutive"],`, `results: ["Identité créative cohérente", "Pages de projets dédiées", "Base Next.js évolutive"],`, `${label} — résultats français`);
  }

  return source;
}

function patchProjectsPage(source) {
  source = source.replace(/\r\n/g, "\n");
  source = replaceOnce(
    source,
    `(repo) => repo.owner.login.toLowerCase() === GITHUB_USERNAME && classifyStarredRepo(repo) === "web"`,
    `(repo) => repo.owner.login.toLowerCase() !== GITHUB_USERNAME && classifyStarredRepo(repo) === "web"`,
    "Filtre des dépôts GitHub favoris"
  );

  source = source.replace(/^export const dynamic = "force-dynamic";\r?\n(?:\r?\n)?/m, "");

  source = replaceOnce(
    source,
    `  portfolioLabel,\n  locale\n}: {\n  project: (typeof siteContent.fr.projects)[number];\n  viewLabel: string;\n  portfolioLabel: string;\n  locale: "fr" | "en";\n}) {`,
    `  portfolioLabel\n}: {\n  project: (typeof siteContent.fr.projects)[number];\n  viewLabel: string;\n  portfolioLabel: string;\n}) {`,
    "Paramètre inutilisé de carte projet"
  );

  source = replaceOnce(
    source,
    `                    portfolioLabel="Portfolio"\n                    locale={locale}\n`,
    `                    portfolioLabel="Portfolio"\n`,
    "Prop inutilisée sur carte projet"
  );

  source = replaceOnce(
    source,
    `<a href={project.github} className="focus-ring rounded-md text-muted hover:text-gold" aria-label="GitHub">\n            <Github size={18} />\n          </a>`,
    `{project.github ? (\n            <a href={project.github} target="_blank" rel="noopener noreferrer" className="focus-ring rounded-md text-muted hover:text-gold" aria-label="GitHub" title="GitHub">\n              <Github size={18} />\n            </a>\n          ) : <span aria-hidden="true" />}`,
    "Lien GitHub de la carte projet"
  );

  source = replaceOnce(
    source,
    `<h2 className="mt-2 text-2xl font-semibold text-text">\n              {locale === "fr" ? "Repos GitHub personnels mis en favori." : "Personal GitHub repositories you starred."}\n            </h2>`,
    `<h2 className="mt-2 text-2xl font-semibold text-text">{content.pages.projects.inspirationTitle}</h2>\n            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{content.pages.projects.inspirationBody}</p>`,
    "Titre et description de la section GitHub"
  );
  return source;
}

// Prépare d'abord toutes les modifications textuelles et valide les motifs avant d'écrire quoi que ce soit.
const textChanges = new Map();
const contentPath = path.join(projectRoot, "lib/content.ts");
const siteContentPath = path.join(projectRoot, "lib/site-content.ts");
const projectsPagePath = path.join(projectRoot, "app/projects/page.tsx");
const originalContent = (await readFile(contentPath, "utf8")).replace(/\r\n/g, "\n");
const originalSiteContent = (await readFile(siteContentPath, "utf8")).replace(/\r\n/g, "\n");
const originalProjectsPage = (await readFile(projectsPagePath, "utf8")).replace(/\r\n/g, "\n");

textChanges.set("lib/content.ts", replaceProjectData(originalContent, "lib/content.ts", false));
textChanges.set("lib/site-content.ts", replaceProjectData(originalSiteContent, "lib/site-content.ts", true));
textChanges.set("app/projects/page.tsx", patchProjectsPage(originalProjectsPage));

// Le contenu français est la source principale ; la navigation traduite est centralisée dans site-content.ts.
let canonicalContent = textChanges.get("lib/content.ts");
const navigationBlock = /\nexport const navigation = \[[\s\S]*?\n\];\s*$/;
if (navigationBlock.test(canonicalContent)) {
  canonicalContent = canonicalContent.replace(navigationBlock, "\n");
  canonicalContent = canonicalContent.replace("  BookOpen,\n", "");
}
textChanges.set("lib/content.ts", canonicalContent);

// Décrit explicitement le rôle des deux fichiers de contenu sans dupliquer les données françaises.
let localizedContent = textChanges.get("lib/site-content.ts");
if (!localizedContent.startsWith("// Données françaises")) {
  localizedContent = `// Données françaises importées depuis lib/content.ts ; ce fichier ajoute la traduction anglaise et la navigation localisée.\n${localizedContent}`;
}
localizedContent = replaceOnce(
  localizedContent,
  `  PanelsTopLeft,\n  UserRound`,
  `  PanelsTopLeft,\n  Palette,\n  UserRound`,
  "Import de l'icône de la galerie graphique"
);
localizedContent = replaceOnce(
  localizedContent,
  `  PanelsTopLeft,\n  Code2,`,
  `  PanelsTopLeft,\n  Palette,\n  Code2,`,
  "Enregistrement de l'icône de la galerie graphique"
);
localizedContent = replaceOnce(
  localizedContent,
  `{ href: "/projects", label: "Projets", icon: icons.PanelsTopLeft },\n      { href: "/skills", label: "Compétences", icon: icons.Code2 },`,
  `{ href: "/projects", label: "Projets", icon: icons.PanelsTopLeft },\n      { href: "/creations-graphiques", label: "Créations", icon: icons.Palette },\n      { href: "/skills", label: "Compétences", icon: icons.Code2 },`,
  "Navigation française de la galerie graphique"
);
localizedContent = replaceOnce(
  localizedContent,
  `{ href: "/projects", label: "Projects", icon: icons.PanelsTopLeft },\n      { href: "/skills", label: "Skills", icon: icons.Code2 },`,
  `{ href: "/projects", label: "Projects", icon: icons.PanelsTopLeft },\n      { href: "/creations-graphiques", label: "Visual work", icon: icons.Palette },\n      { href: "/skills", label: "Skills", icon: icons.Code2 },`,
  "Navigation anglaise de la galerie graphique"
);
textChanges.set("lib/site-content.ts", localizedContent);

// Ajoute une commande de vérification TypeScript sans changer les dépendances.
const packageJson = JSON.parse(await readFile(packagePath, "utf8"));
packageJson.scripts = packageJson.scripts || {};
packageJson.scripts.typecheck = "tsc --noEmit";
textChanges.set("package.json", `${JSON.stringify(packageJson, null, 2)}\n`);

// Vérifie tous les fichiers de remplacement avant de démarrer la copie.
for (const relativePath of filesToCopy) {
  const sourcePath = path.join(patchRoot, relativePath);
  if (!(await exists(sourcePath))) throw new Error(`Fichier de patch absent : ${relativePath}`);
}

await mkdir(backupRoot, { recursive: true });
const obsoleteFiles = ["app/cosmic-home.css", "components/cosmic-home.tsx"];
const touchedPaths = new Set([...filesToCopy, ...textChanges.keys(), ...obsoleteFiles]);
for (const relativePath of touchedPaths) {
  const targetPath = path.join(projectRoot, relativePath);
  if (await exists(targetPath)) {
    const backupPath = path.join(backupRoot, relativePath);
    await mkdir(path.dirname(backupPath), { recursive: true });
    await copyFile(targetPath, backupPath);
  }
}

for (const relativePath of filesToCopy) {
  const sourcePath = path.join(patchRoot, relativePath);
  const targetPath = path.join(projectRoot, relativePath);
  await mkdir(path.dirname(targetPath), { recursive: true });
  await copyFile(sourcePath, targetPath);
}

for (const [relativePath, updatedContent] of textChanges) {
  const targetPath = path.join(projectRoot, relativePath);
  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, updatedContent, "utf8");
}

// Retire les restes de l'ancienne piste cosmique après les avoir sauvegardés.
for (const relativePath of obsoleteFiles) {
  const targetPath = path.join(projectRoot, relativePath);
  if (await exists(targetPath)) await rm(targetPath, { force: true });
}

console.log("Intégration terminée.");
console.log(`Projet : ${projectRoot}`);
console.log(`Sauvegarde : ${backupRoot}`);
console.log(`Fichiers remplacés : ${filesToCopy.length}`);
console.log(`Fichiers ajustés : ${textChanges.size}`);
console.log("Les fichiers cosmiques obsolètes ont été retirés après sauvegarde, s'ils existaient.");
console.log("Étape suivante : vérifier NEXT_PUBLIC_SITE_URL dans .env.local, puis lancer typecheck, lint et build.");
