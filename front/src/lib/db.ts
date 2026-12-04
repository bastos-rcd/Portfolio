import PocketBase from "pocketbase";

export const db = new PocketBase("/");

db.autoCancellation(false);
