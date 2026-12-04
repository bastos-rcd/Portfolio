import type { RecordModel } from "pocketbase";

import { db } from "@/lib/db";
import type {
  ContactLink,
  ContactLinkRecord,
  Profile,
  ProfileRecord,
  Project,
  ProjectRecord,
  Technology,
  TechnologyRecord,
} from "@/lib/types";

function fileUrl(record: RecordModel, fileName: string, thumb: string) {
  if (!fileName) return undefined;
  const useThumb = !fileName.toLowerCase().endsWith(".webp");
  return db.files.getURL(record, fileName, useThumb ? { thumb } : {});
}

function toTechnology(r: TechnologyRecord): Technology {
  return { id: r.id, name: r.name, icon: r.icon };
}

export async function fetchProfile(): Promise<Profile> {
  const { items } = await db.collection("profile").getList<ProfileRecord>(1, 1);

  const record = items[0];
  if (!record) throw new Error("Aucun profil n'est renseigné dans PocketBase.");

  return {
    id: record.id,
    name: record.name,
    job: record.job,
    about: record.about,
    avatarUrl: fileUrl(record, record.avatar, "400x0"),
  };
}

export async function fetchContactLinks(): Promise<ContactLink[]> {
  const records = await db.collection("links").getFullList<ContactLinkRecord>();

  return records.map((record) => ({
    id: record.id,
    name: record.name,
    icon: record.icon,
    type: record.type,
    value: record.value,
  }));
}

export async function fetchProjects(): Promise<Project[]> {
  const records = await db
    .collection("projects")
    .getFullList<ProjectRecord>({ sort: "-id", expand: "technologies" });

  return records.map((record) => ({
    id: record.id,
    name: record.name,
    description: record.description,
    link: record.link,
    imageUrl: fileUrl(record, record.image, "640x0"),
    technologies: (record.expand?.technologies ?? []).map(toTechnology),
  }));
}
