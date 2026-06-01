import { config } from "dotenv";
import dns from "dns";

config({ path: ".env.local" });
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import { MongoClient } from "mongodb";
import { readFileSync } from "fs";
import { join } from "path";
import { airports, buildSchedules, bookingReference } from "../lib/airline";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "dairy_flat_air";

if (!uri) {
  console.error("MONGODB_URI is missing. Add it to .env.local or your terminal environment first.");
  process.exit(1);
}

type Person = { title: string; firstName: string; lastName: string; gender: string; email: string };

function readPeople(): Person[] {
  const raw = readFileSync(join(process.cwd(), "data", "randomnames.csv"), "utf8").trim();
  return raw.split(/\r?\n/).map(line => {
    const [, title, firstName, lastName, gender, email] = line.split(",");
    return { title, firstName, lastName, gender, email: email.toLowerCase() };
  }).filter(p => p.email && p.firstName && p.lastName);
}

function pick<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function main() {
  const client = new MongoClient(uri!);
  await client.connect();
  const db = client.db(dbName);

  await db.collection("airports").deleteMany({});
  await db.collection("schedules").deleteMany({});
  await db.collection("passengers").deleteMany({});

  await db.collection("airports").insertMany(airports);
  await db.collection("passengers").insertMany(readPeople().slice(0, 300));

  const schedules = buildSchedules("2026-06-01", "2026-08-31");
  const people = readPeople();
  const used = new Set<string>();

  for (const s of schedules) {
    if (Math.random() < 0.22) {
      const count = Math.floor(Math.random() * Math.min(2, s.capacity));
      for (let i = 0; i < count; i++) {
        let ref = bookingReference();
        while (used.has(ref)) ref = bookingReference();
        used.add(ref);
        const p = pick(people);
        s.bookings.push({
          reference: ref,
          title: p.title,
          firstName: p.firstName,
          lastName: p.lastName,
          email: p.email,
          createdAt: new Date().toISOString()
        });
      }
    }
  }

await db.collection("schedules").insertMany(schedules as any);
await db.collection("schedules").createIndex({ origin: 1, destination: 1, departDate: 1 });
await db.collection("schedules").createIndex({ bookingReference: 1 });
await db.collection("schedules").createIndex({ "bookings.email": 1 });

  console.log(`Seeded ${airports.length} airports, ${schedules.length} schedules, and sample passengers.`);
  await client.close();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
