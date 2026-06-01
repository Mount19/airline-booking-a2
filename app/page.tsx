"use client";

import { useEffect, useState } from "react";
import type { Airport, Schedule, Booking } from "@/types/models";

type Invoice = {
  bookingReference: string;
  passengerName: string;
  email: string;
  flightNo: string;
  route: string;
  departure: string;
  arrival: string;
  price: number;
};

type Trip = {
  bookingReference: string;
  flightNo: string;
  route: string;
  departTime: string;
};

function defaultDate(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export default function Home() {
  const [airports, setAirports] = useState<Airport[]>([]);
  const [origin, setOrigin] = useState("NZNE");
  const [destination, setDestination] = useState("YSSY");
  const [date1, setDate1] = useState("2026-06-02");
  const [date2, setDate2] = useState("2026-07-01");

  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [selected, setSelected] = useState<Schedule | null>(null);

  const [title, setTitle] = useState("Mr");
  const [firstName, setFirstName] = useState("Tianhao");
  const [lastName, setLastName] = useState("Zhao");
  const [email, setEmail] = useState("zhaotianhao666@outlook.com");

  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [cancelRef, setCancelRef] = useState("");
  const [cancelMsg, setCancelMsg] = useState("");
  const [tripQuery, setTripQuery] = useState("");
  const [trips, setTrips] = useState<Trip[]>([]);
  const [tripMsg, setTripMsg] = useState("");
  const [status, setStatus] = useState("");

useEffect(() => {
  fetch("/api/airports")
    .then((res) => res.json())
    .then((data) => {
      const list = Array.isArray(data) ? data : data.airports || [];
      setAirports(list);
    });
}, []);

  async function searchFlights() {
    setStatus("Searching flights...");
    setSelected(null);

    const params = new URLSearchParams({
      date1,
      date2,
      orig: origin,
      dest: destination,
    });

  const res = await fetch(`/api/schedules?${params.toString()}`);
    const data = await res.json();

    if (!res.ok) {
      setStatus(data.error || "Search failed.");
      setSchedules([]);
      return;
    }

    const list = Array.isArray(data) ? data : data.schedules || [];
    setSchedules(list);
    setStatus(`${list.length} flight(s) found.`);
  }

  async function bookFlight(schedule: Schedule) {
    setSelected(schedule);
    setInvoice(null);
    setStatus("Preparing booking form...");
    setTimeout(() => {
      document.getElementById("booking-panel")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

async function submitBooking() {
  if (!selected) return;

  setStatus("Creating booking...");

  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      scheduleId: selected._id,
      title,
      firstName,
      lastName,
      email,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    setStatus(data.error || "Booking failed.");
    return;
  }

  const booking = data.booking;
  const schedule = data.schedule;

  setInvoice({
    bookingReference: booking.reference,
    passengerName: `${booking.title} ${booking.firstName} ${booking.lastName}`,
    email: booking.email,
    flightNo: schedule.flightNo,
    route: `${airportName(schedule.origin)} (${schedule.origin}) to ${airportName(
      schedule.destination
    )} (${schedule.destination})`,
    departure: `${schedule.departDate} ${schedule.departTime} (${schedule.originTz})`,
    arrival: `${schedule.arriveDate} ${schedule.arriveTime} (${schedule.destinationTz})`,
    price: schedule.price,
  });

  setCancelRef(booking.reference);
  setStatus("Booking completed.");
}

  async function cancelBooking() {
  if (!cancelRef.trim()) return;

  const ref = cancelRef.trim().toUpperCase();

  const res = await fetch(`/api/bookings/${ref}`, {
    method: "DELETE",
  });

  const data = await res.json();

  if (!res.ok) {
    setCancelMsg(data.error || "Cancel failed.");
    return;
  }

  setCancelMsg(`Booking ${data.reference || ref} has been cancelled.`);
  setInvoice(null);
  setTrips([]);
}

  async function findTrips() {
  if (!tripQuery.trim()) return;

  const input = tripQuery.trim();
  const key = input.includes("@") ? "email" : "name";

  const res = await fetch(`/api/passenger?${key}=${encodeURIComponent(input)}`);
  const data = await res.json();

  if (!res.ok) {
    setTripMsg(data.error || "Search failed.");
    setTrips([]);
    return;
  }

  const list = Array.isArray(data) ? data : data.trips || [];

  setTrips(
    list.map((item: any) => ({
      bookingReference: item.booking.reference,
      flightNo: item.schedule.flightNo,
      route: `${airportName(item.schedule.origin)} (${item.schedule.origin}) to ${airportName(
        item.schedule.destination
      )} (${item.schedule.destination})`,
      departTime: `${item.schedule.departDate} ${item.schedule.departTime}`,
    }))
  );

  setTripMsg(
    list.length ? `${list.length} booking(s) found.` : "No bookings were found."
  );
}

  function airportName(code: string) {
    return airports.find((a) => a.code === code)?.name || code;
  }

  return (
    <main>
      <section className="hero">
        <nav className="topNav">
          <div className="brand">
            <span className="logoMark">D</span>
            <span>Dairy Flat Air</span>
          </div>

          <div className="navLinks">
            <span>Flights</span>
            <span>Bookings</span>
            <span>Trips</span>
          </div>
        </nav>

        <div className="heroContent">
          <p className="eyebrow">Private regional airline</p>
          <h1>Book private regional flights from Dairy Flat.</h1>
          <p className="intro">
            Search scheduled services, reserve seats, view invoices, cancel bookings,
            and check passenger trips across New Zealand and Sydney.
          </p>

          <div className="routeChips">
            <span>NZNE → YSSY</span>
            <span>NZNE → NZRO</span>
            <span>NZNE → NZGB</span>
            <span>NZNE → NZCI</span>
            <span>NZNE → NZTL</span>
          </div>
        </div>

        <aside className="heroCard">
          <div>
            <strong>Fleet</strong>
            <p>SyberJet SJ30i</p>
            <p>Cirrus SF50</p>
            <p>HondaJet Elite</p>
          </div>

          <div className="fleetStats">
            <span>6 seats</span>
            <span>4 seats</span>
            <span>5 seats</span>
          </div>
        </aside>
      </section>

      <section className="panel searchPanel">
        <div className="panelTitle">
          <div>
            <p className="sectionLabel">Flight search</p>
            <h2>Find a scheduled service</h2>
          </div>
          <span className="hint">Real calendar dates supported</span>
        </div>

        <div className="gridForm">
          <label>
            From
            <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
              {airports.map((airport) => (
                <option key={airport.code} value={airport.code}>
                  {airport.name} ({airport.code})
                </option>
              ))}
            </select>
          </label>

          <label>
            To
            <select value={destination} onChange={(e) => setDestination(e.target.value)}>
              {airports
                .filter((airport) => airport.code !== origin)
                .map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.name} ({airport.code})
                  </option>
                ))}
            </select>
          </label>

          <label>
            Start date
            <input type="date" value={date1} onChange={(e) => setDate1(e.target.value)} />
          </label>

          <label>
            End date
            <input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} />
          </label>

          <button onClick={searchFlights}>Search</button>
        </div>

        <p className="status">{status}</p>

        <div className="cards">
          {schedules.map((schedule) => (
            <article
              className={`flightCard ${
                selected?._id === schedule._id ? "selectedCard" : ""
              }`}
              key={schedule._id}
            >
              <div>
                <span className="tag">{schedule.flightNo}</span>
                <h3>
                  {airportName(schedule.origin)} ({schedule.origin}) to{" "}
                  {airportName(schedule.destination)} ({schedule.destination})
                </h3>
                <p>
                  {schedule.departTime} → {schedule.arriveTime}
                </p>
                <p className="small">
                 {schedule.aircraft} · {schedule.originTz} to{" "}
                        {schedule.destinationTz}
                </p>
              </div>

              <div className="priceBlock">
                <strong>${schedule.price}</strong>
                <span>{schedule.seatsLeft} seat(s) left</span>
                <button onClick={() => bookFlight(schedule)}>Book</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <section id="booking-panel" className="panel bookingPanel">
          <div className="panelTitle">
            <div>
              <p className="sectionLabel">Passenger details</p>
              <h2>Reserve a seat</h2>
            </div>
            <span className="hint">{selected.flightNo}</span>
          </div>

          <div className="bookingSummary">
            <div>
              <strong>
                {airportName(selected.origin)} to {airportName(selected.destination)}
              </strong>
              <span>
                {selected.departTime} → {selected.arriveTime}
              </span>
            </div>
            <strong>${selected.price}</strong>
          </div>

          <div className="bookingForm">
            <label>
              Title
              <select value={title} onChange={(e) => setTitle(e.target.value)}>
                <option>Mr</option>
                <option>Mrs</option>
                <option>Ms</option>
                <option>Dr</option>
              </select>
            </label>

            <label>
              First name
              <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </label>

            <label>
              Last name
              <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
            </label>

            <label>
              Email
              <input value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>

            <button onClick={submitBooking}>Confirm booking</button>
          </div>
        </section>
      )}

      {invoice && (
        <section className="invoice">
          <div className="invoiceHeader">
            <div>
              <p className="sectionLabel">Booking invoice</p>
              <h2>Invoice</h2>
            </div>
            <span>{invoice.bookingReference}</span>
          </div>

          <div className="invoiceGrid">
            <p>
              <strong>Booking reference:</strong> {invoice.bookingReference}
            </p>
            <p>
              <strong>Passenger:</strong> {invoice.passengerName}
            </p>
            <p>
              <strong>Email:</strong> {invoice.email}
            </p>
            <p>
              <strong>Flight:</strong> {invoice.flightNo}
            </p>
            <p>
              <strong>Route:</strong> {invoice.route}
            </p>
            <p>
              <strong>Departure:</strong> {invoice.departure}
            </p>
            <p>
              <strong>Arrival:</strong> {invoice.arrival}
            </p>
            <p>
              <strong>Total price:</strong> ${invoice.price}
            </p>
          </div>
        </section>
      )}

      <section className="twoCol">
        <div className="panel">
          <p className="sectionLabel">Manage booking</p>
          <h2>Cancel booking</h2>

          <div className="inlineForm">
            <input
              placeholder="Booking reference"
              value={cancelRef}
              onChange={(e) => setCancelRef(e.target.value)}
            />
            <button onClick={cancelBooking}>Cancel</button>
          </div>

          {cancelMsg && <p className="status">{cancelMsg}</p>}
        </div>

        <div className="panel">
          <p className="sectionLabel">Passenger lookup</p>
          <h2>Passenger trips</h2>

          <div className="inlineForm">
            <input
              placeholder="Email or passenger name"
              value={tripQuery}
              onChange={(e) => setTripQuery(e.target.value)}
            />
            <button onClick={findTrips}>Find</button>
          </div>

          {tripMsg && <p className="status">{tripMsg}</p>}

          <div className="tripList">
            {trips.map((trip) => (
              <div className="trip" key={trip.bookingReference}>
                <strong>{trip.bookingReference}</strong> · {trip.flightNo} ·{" "}
                {trip.route} · {trip.departTime}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}