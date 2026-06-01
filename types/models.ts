export type Airport = {
  code: string;
  name: string;
  city: string;
  timezone: string;
};

export type Booking = {
  reference: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
};

export type Schedule = {
  seatsLeft?: number;
  _id?: string;
  flightNo: string;
  aircraft: string;
  capacity: number;
  origin: string;
  destination: string;
  departDate: string;
  departTime: string;
  arriveDate: string;
  arriveTime: string;
  originTz: string;
  destinationTz: string;
  price: number;
  bookings: Booking[];
};
