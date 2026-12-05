import { loadEnvConfig } from "@next/env";
import mongoose from "mongoose";

loadEnvConfig(process.cwd());

import { connectToDatabase } from "./mongodb";
import { Event } from "../database/event.model";
import { events } from "./constants";

const seedEvents = async () => {
  try {
    await connectToDatabase();
    console.log("Connected to MongoDB");

    let inserted = 0;
    let skipped = 0;

    for (const event of events) {
      const existingEvent = await Event.findOne({ id: event.id });

      if (existingEvent) {
        console.log(`Skipped: ${event.title}`);
        skipped++;
        continue;
      }

      await Event.create(event);
      console.log(`Inserted: ${event.title}`);
      inserted++;
    }

    console.log("\nSeeding completed!");
    console.log(`Inserted: ${inserted}`);
    console.log(`Skipped: ${skipped}`);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedEvents();