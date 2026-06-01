# 159.352 Assignment 2 – Online Airline Booking System

## Project Description

This project is an online booking system for a fictitious airline operating from Dairy Flat Airport. The web application allows users to search for scheduled flights, make bookings, view booking invoices, cancel bookings, and search for all flights booked by a passenger.

The application was developed using Next.js and MongoDB Atlas, with the database storing airports, flight schedules, passengers, and booking information.

## Live Deployment

Vercel URL:
https://your-vercel-link-here.vercel.app

## Main Features

* Landing page for the airline booking system
* Flight search by origin, destination, and date range
* Flight booking with passenger details
* Unique booking reference generation
* Invoice display after successful booking
* Booking cancellation by booking reference
* Passenger trip lookup by email or passenger name
* MongoDB Atlas database integration
* Multiple weeks of scheduled flights using real calendar dates

## Technology Used

* Next.js
* TypeScript
* MongoDB Atlas
* Vercel
* CSS

## Notes

The `.env.local` file is not included in the submitted source code because it contains private database credentials. Environment variables are configured separately in Vercel.

Required environment variables:

```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=dairy_flat_air
```

## How to Run Locally

Install dependencies:

```bash
npm install
```

Seed the database:

```bash
npm run seed
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

****
