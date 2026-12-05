import { cacheLife } from "next/cache";
import { IEvent } from "@/database/event.model";
import { Event } from "@/database";
import { connectToDatabase } from "./mongodb";

export async function getEvents(): Promise<IEvent[]> {
  "use cache";
  cacheLife("hours");

  await connectToDatabase();

  const events = await Event.find().sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(events));
}

export async function getEventBySlug(slug: string): Promise<IEvent | null> {
  "use cache";
  cacheLife("hours");

  await connectToDatabase();

  const event = await Event.findOne({ slug }).lean();
  return event ? JSON.parse(JSON.stringify(event)) : null;
}

export async function getSimilarEventsBySlug(slug: string): Promise<IEvent[]> {
  "use cache";
  cacheLife("hours");

  await connectToDatabase();

  const event = await Event.findOne({ slug }).lean();
  if (!event) return [];

  const similar = await Event.find({
    _id: { $ne: event._id },
    tags: { $in: event.tags },
  }).lean();

  return JSON.parse(JSON.stringify(similar));
}