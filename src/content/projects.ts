/**
 * Projects power the projects hub, per-service project lists, the "Recent projects" blocks on
 * service pages, and the homepage teaser.
 *
 * Add a project by creating `public/projects/{slug}/`:
 *   1. Copy `_template/project.json` into the new folder and set `slug` to the folder name.
 *   2. Put the project photos in that folder and list them in `photos`.
 *   3. Put the service slugs it involved in `services` (first = primary service).
 *   4. Pick the `market` its town belongs to.
 * Folders that start with `_` are ignored. `samples/` holds shared stand-in photos and is not a project.
 *
 * EVERY CURRENT PROJECT IS A SAMPLE (placeholder: true). Samples render a visible "Sample" label,
 * are noindex, and are excluded from the sitemap. Set `placeholder` to false only for a real job.
 * Never publish a project that didn't happen, with invented details, or with photos of someone
 * else's work.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { getMarket } from "./markets";
import { getService } from "./services";

export type ProjectPhoto = {
  alt: string;
  caption: string;
  label?: "Before" | "During" | "After";
  /** Path under /public, e.g. /projects/my-project/before.jpg. Omit for a placeholder slot. */
  src?: string;
  /** Shot-list description shown on placeholder slots. */
  shot?: string;
};

export type Project = {
  slug: string;
  title: string;
  town: string;
  market: "florence-sc" | "columbia-sc" | "myrtle-beach-sc";
  /** Service slugs. First is the primary service. */
  services: string[];
  summary: string;
  problem: string;
  work: string[];
  result: string;
  photos: ProjectPhoto[];
  placeholder: boolean;
};

const PROJECTS_DIR = path.join(process.cwd(), "public", "projects");
const PUBLIC_PREFIX = "/projects";
const MARKETS = new Set(["florence-sc", "columbia-sc", "myrtle-beach-sc"]);
const LABELS = new Set(["Before", "During", "After"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function asStringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parsePhoto(raw: unknown, folder: string, index: number): ProjectPhoto & { file?: string } {
  if (!isRecord(raw)) {
    throw new Error(`Invalid project.json in ${folder}: photos[${index}] must be an object`);
  }
  const alt = asString(raw.alt);
  const caption = asString(raw.caption);
  if (!alt) throw new Error(`Invalid project.json in ${folder}: photos[${index}].alt is required`);
  if (!caption) throw new Error(`Invalid project.json in ${folder}: photos[${index}].caption is required`);

  const label = asString(raw.label);
  if (label && !LABELS.has(label)) {
    throw new Error(`Invalid project.json in ${folder}: photos[${index}].label must be Before, During, or After`);
  }

  const file = asString(raw.file);
  if (file) {
    if (file.includes("/") || file.includes("\\") || file.startsWith(".")) {
      throw new Error(`Invalid project.json in ${folder}: photos[${index}].file must be a filename in the project folder`);
    }
    const disk = path.join(PROJECTS_DIR, folder, file);
    if (!existsSync(disk)) {
      throw new Error(`Invalid project.json in ${folder}: photos[${index}] file "${file}" is missing`);
    }
  }

  return {
    file,
    alt,
    caption,
    label: label as ProjectPhoto["label"],
    shot: asString(raw.shot),
    src: file ? `${PUBLIC_PREFIX}/${folder}/${file}` : undefined,
  };
}

function loadProjectFolder(folder: string): Project & { order: number } {
  const jsonPath = path.join(PROJECTS_DIR, folder, "project.json");
  const raw = JSON.parse(readFileSync(jsonPath, "utf8")) as unknown;
  if (!isRecord(raw)) throw new Error(`Invalid project.json in ${folder}: expected an object`);

  const slug = asString(raw.slug) ?? folder;
  if (slug !== folder) {
    throw new Error(`Invalid project.json in ${folder}: slug "${slug}" must match the folder name "${folder}"`);
  }

  const title = asString(raw.title);
  const town = asString(raw.town);
  const market = asString(raw.market);
  const summary = asString(raw.summary);
  const problem = asString(raw.problem);
  const result = asString(raw.result);
  const services = asStringArray(raw.services);
  const work = asStringArray(raw.work);

  if (!title) throw new Error(`Invalid project.json in ${folder}: title is required`);
  if (!town) throw new Error(`Invalid project.json in ${folder}: town is required`);
  if (!market || !MARKETS.has(market) || !getMarket(market)) {
    throw new Error(`Invalid project.json in ${folder}: market must be a known market slug`);
  }
  if (!summary) throw new Error(`Invalid project.json in ${folder}: summary is required`);
  if (!problem) throw new Error(`Invalid project.json in ${folder}: problem is required`);
  if (!result) throw new Error(`Invalid project.json in ${folder}: result is required`);
  if (!services || services.length === 0) {
    throw new Error(`Invalid project.json in ${folder}: services must list at least one service`);
  }
  if (!work || work.length === 0) {
    throw new Error(`Invalid project.json in ${folder}: work must list at least one step`);
  }
  if (typeof raw.placeholder !== "boolean") {
    throw new Error(`Invalid project.json in ${folder}: placeholder must be true or false`);
  }

  const unknown = services.filter((service) => !getService(service));
  if (unknown.length > 0) {
    throw new Error(`Invalid project.json in ${folder}: unknown services (${unknown.join(", ")})`);
  }
  if (!Array.isArray(raw.photos) || raw.photos.length === 0) {
    throw new Error(`Invalid project.json in ${folder}: photos must list at least one photo`);
  }

  const order = typeof raw.order === "number" && Number.isFinite(raw.order) ? raw.order : Number.MAX_SAFE_INTEGER;

  return {
    order,
    slug,
    title,
    town,
    market: market as Project["market"],
    services,
    summary,
    problem,
    work,
    result,
    placeholder: raw.placeholder,
    photos: raw.photos.map((photo, index) => {
      const parsed = parsePhoto(photo, folder, index);
      return {
        alt: parsed.alt,
        caption: parsed.caption,
        label: parsed.label,
        shot: parsed.shot,
        src: parsed.src,
      };
    }),
  };
}

function listProjectFolders(): string[] {
  if (!existsSync(PROJECTS_DIR)) return [];
  return readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_") && !entry.name.startsWith("."))
    .map((entry) => entry.name);
}

/** Reads every `public/projects/{slug}/project.json` (folders that start with `_` are skipped). */
export function getProjects(): Project[] {
  return listProjectFolders()
    .filter((folder) => existsSync(path.join(PROJECTS_DIR, folder, "project.json")))
    .map((folder) => loadProjectFolder(folder))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
    .map(({ order: _order, ...project }) => project);
}

export const getProject = (slug: string) => getProjects().find((project) => project.slug === slug);

/** Projects whose first service is this one. Secondary tags are not links, so a project cannot bridge two categories. */
export const projectsForService = (serviceSlug: string) =>
  getProjects().filter((project) => project.services[0] === serviceSlug);

export const projectsForMarket = (marketSlug: string) =>
  getProjects().filter((project) => project.market === marketSlug);

/** A listing page is indexable only if it shows at least one real (non-sample) project. */
export const hasRealProjects = (list: Project[]) => list.some((project) => !project.placeholder);
