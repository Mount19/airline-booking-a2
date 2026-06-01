import { Schedule, Airport } from "@/types/models";

export const airports: Airport[] = [
  { code: "NZNE", name: "Dairy Flat Airport", city: "Dairy Flat", timezone: "Pacific/Auckland" },
  { code: "YSSY", name: "Sydney Airport", city: "Sydney", timezone: "Australia/Sydney" },
  { code: "NZRO", name: "Rotorua Airport", city: "Rotorua", timezone: "Pacific/Auckland" },
  { code: "NZGB", name: "Claris Airport", city: "Great Barrier Island", timezone: "Pacific/Auckland" },
  { code: "NZCI", name: "Tuuta Airport", city: "Chatham Islands", timezone: "Pacific/Chatham" },
  { code: "NZTL", name: "Lake Tekapo Airport", city: "Lake Tekapo", timezone: "Pacific/Auckland" }
];

type Template = {
  day: number;
  flightNo: string;
  aircraft: string;
  capacity: number;
  origin: string;
  destination: string;
  departTime: string;
  durationMinutes: number;
  price: number;
};

const templates: Template[] = [
  { day: 5, flightNo: "DFA101", aircraft: "SyberJet SJ30i", capacity: 6, origin: "NZNE", destination: "YSSY", departTime: "10:20", durationMinutes: 205, price: 1290 },
  { day: 0, flightNo: "DFA102", aircraft: "SyberJet SJ30i", capacity: 6, origin: "YSSY", destination: "NZNE", departTime: "15:10", durationMinutes: 225, price: 1240 },

  { day: 1, flightNo: "DFA201", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "06:45", durationMinutes: 45, price: 290 },
  { day: 1, flightNo: "DFA202", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "08:05", durationMinutes: 55, price: 280 },
  { day: 1, flightNo: "DFA203", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "16:40", durationMinutes: 45, price: 310 },
  { day: 1, flightNo: "DFA204", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "18:05", durationMinutes: 55, price: 295 },

  { day: 2, flightNo: "DFA201", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "06:45", durationMinutes: 45, price: 290 },
  { day: 2, flightNo: "DFA202", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "08:05", durationMinutes: 55, price: 280 },
  { day: 2, flightNo: "DFA203", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "16:40", durationMinutes: 45, price: 310 },
  { day: 2, flightNo: "DFA204", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "18:05", durationMinutes: 55, price: 295 },

  { day: 3, flightNo: "DFA201", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "06:45", durationMinutes: 45, price: 290 },
  { day: 3, flightNo: "DFA202", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "08:05", durationMinutes: 55, price: 280 },
  { day: 3, flightNo: "DFA203", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "16:40", durationMinutes: 45, price: 310 },
  { day: 3, flightNo: "DFA204", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "18:05", durationMinutes: 55, price: 295 },

  { day: 4, flightNo: "DFA201", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "06:45", durationMinutes: 45, price: 290 },
  { day: 4, flightNo: "DFA202", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "08:05", durationMinutes: 55, price: 280 },
  { day: 4, flightNo: "DFA203", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "16:40", durationMinutes: 45, price: 310 },
  { day: 4, flightNo: "DFA204", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "18:05", durationMinutes: 55, price: 295 },

  { day: 5, flightNo: "DFA201", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "06:45", durationMinutes: 45, price: 290 },
  { day: 5, flightNo: "DFA202", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "08:05", durationMinutes: 55, price: 280 },
  { day: 5, flightNo: "DFA203", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZRO", departTime: "16:40", durationMinutes: 45, price: 310 },
  { day: 5, flightNo: "DFA204", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZRO", destination: "NZNE", departTime: "18:05", durationMinutes: 55, price: 295 },

  { day: 1, flightNo: "DFA301", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZGB", departTime: "09:30", durationMinutes: 35, price: 220 },
  { day: 3, flightNo: "DFA301", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZGB", departTime: "09:30", durationMinutes: 35, price: 220 },
  { day: 5, flightNo: "DFA301", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZNE", destination: "NZGB", departTime: "09:30", durationMinutes: 35, price: 220 },
  { day: 2, flightNo: "DFA302", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZGB", destination: "NZNE", departTime: "10:20", durationMinutes: 45, price: 215 },
  { day: 4, flightNo: "DFA302", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZGB", destination: "NZNE", departTime: "10:20", durationMinutes: 45, price: 215 },
  { day: 6, flightNo: "DFA302", aircraft: "Cirrus Vision SF50", capacity: 4, origin: "NZGB", destination: "NZNE", departTime: "10:20", durationMinutes: 45, price: 215 },

  { day: 2, flightNo: "DFA401", aircraft: "HondaJet Elite", capacity: 5, origin: "NZNE", destination: "NZCI", departTime: "11:00", durationMinutes: 135, price: 840 },
  { day: 5, flightNo: "DFA401", aircraft: "HondaJet Elite", capacity: 5, origin: "NZNE", destination: "NZCI", departTime: "11:00", durationMinutes: 135, price: 840 },
  { day: 3, flightNo: "DFA402", aircraft: "HondaJet Elite", capacity: 5, origin: "NZCI", destination: "NZNE", departTime: "13:05", durationMinutes: 155, price: 820 },
  { day: 6, flightNo: "DFA402", aircraft: "HondaJet Elite", capacity: 5, origin: "NZCI", destination: "NZNE", departTime: "13:05", durationMinutes: 155, price: 820 },

  { day: 1, flightNo: "DFA501", aircraft: "HondaJet Elite", capacity: 5, origin: "NZNE", destination: "NZTL", departTime: "12:30", durationMinutes: 100, price: 540 },
  { day: 2, flightNo: "DFA502", aircraft: "HondaJet Elite", capacity: 5, origin: "NZTL", destination: "NZNE", departTime: "14:15", durationMinutes: 120, price: 520 }
];

function airport(code: string) {
  const item = airports.find(a => a.code === code);
  if (!item) throw new Error(`Unknown airport ${code}`);
  return item;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function dateOnly(d: Date) {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function addMinutesToLocalDate(date: string, time: string, minutes: number) {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const base = new Date(Date.UTC(y, m - 1, d, hh, mm));
  base.setUTCMinutes(base.getUTCMinutes() + minutes);
  return { date: dateOnly(base), time: `${pad(base.getUTCHours())}:${pad(base.getUTCMinutes())}` };
}

export function buildSchedules(start: string, end: string): Schedule[] {
  const result: Schedule[] = [];
  const current = new Date(`${start}T00:00:00Z`);
  const last = new Date(`${end}T00:00:00Z`);

  while (current <= last) {
    const day = current.getUTCDay();
    const date = dateOnly(current);
    for (const t of templates.filter(x => x.day === day)) {
      const arrival = addMinutesToLocalDate(date, t.departTime, t.durationMinutes);
      result.push({
        flightNo: t.flightNo,
        aircraft: t.aircraft,
        capacity: t.capacity,
        origin: t.origin,
        destination: t.destination,
        departDate: date,
        departTime: t.departTime,
        arriveDate: arrival.date,
        arriveTime: arrival.time,
        originTz: airport(t.origin).timezone,
        destinationTz: airport(t.destination).timezone,
        price: t.price,
        bookings: []
      });
    }
    current.setUTCDate(current.getUTCDate() + 1);
  }
  return result;
}

export function bookingReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "DF";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export function airportLabel(code: string) {
  const a = airports.find(x => x.code === code);
  return a ? `${a.city} (${a.code})` : code;
}
