import type { RecordModel } from "pocketbase";

export type Technology = {
  id: string;
  name: string;
  icon: string;
};

export interface TechnologyRecord extends RecordModel {
  name: string;
  icon: string;
}

export type Project = {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  link: string;
  technologies: Technology[];
};

export interface ProjectRecord extends RecordModel {
  name: string;
  description: string;
  image: string;
  link: string;
  expand?: { technologies?: TechnologyRecord[] };
}

export type Profile = {
  id: string;
  name: string;
  job: string;
  about: string;
  avatarUrl?: string;
};

export interface ProfileRecord extends RecordModel {
  name: string;
  job: string;
  about: string;
  avatar: string;
}

export type ContactLink = {
  id: string;
  name: string;
  icon: string;
  type: "link" | "copy";
  value: string;
};

export interface ContactLinkRecord extends RecordModel {
  name: string;
  icon: string;
  type: "link" | "copy";
  value: string;
}
