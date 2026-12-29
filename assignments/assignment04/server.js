const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema, GraphQLError } = require("graphql");

const schema = buildSchema(`
  enum SeatClass { SLEEPER AC_3 AC_2 }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: ID!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: String!
  }

  input BookingInput {
    trainId: ID!
    passengerName: String!
    age: Int!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: ID!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: ID!): Booking!
  }
`);

const trains = [
  { id: "1", trainNumber: "12004", name: "Lucknow Shatabdi", source: "Delhi", destination: "Lucknow", availableSeats: 50 },
  { id: "2", trainNumber: "12230", name: "Lucknow Mail", source: "Delhi", destination: "Lucknow", availableSeats: 1 },
  { id: "3", trainNumber: "12952", name: "Mumbai Rajdhani", source: "Delhi", destination: "Mumbai", availableSeats: 0 },
];
const passengers = [];
const bookings = [];

const fail = (message, code) => {
  throw new GraphQLError(message, null, null, null, null, null, { code });
};

// Nested fields are functions, so they run only when a query asks for them
const toPassenger = (p) => ({
  ...p,
  bookings: () => bookings.filter((b) => b.passengerId === p.id).map(toBooking),
});

const toBooking = (b) => ({
  ...b,
  train: () => trains.find((t) => t.id === b.trainId),
  passenger: () => toPassenger(passengers.find((p) => p.id === b.passengerId)),
});

const findBooking = (pnr) =>
  bookings.find((b) => b.pnr === pnr) || fail(`No booking found for PNR ${pnr}`, "PNR_NOT_FOUND");

function newPNR() {
  let pnr;
  do {
    pnr = String(Math.floor(1e9 + Math.random() * 9e9));
  } while (bookings.some((b) => b.pnr === pnr));
  return pnr;
}

const root = {
  searchTrains: ({ source, destination }) =>
    trains.filter(
      (t) =>
        t.source.toLowerCase() === source.trim().toLowerCase() &&
        t.destination.toLowerCase() === destination.trim().toLowerCase()
    ),

  bookingByPNR: ({ pnr }) => toBooking(findBooking(pnr)),

  bookTicket: ({ input }) => {
    const { trainId, age, seatClass } = input;
    const name = input.passengerName.trim();
    const train = trains.find((t) => t.id === trainId);

    if (!train) fail(`Train with ID ${trainId} not found`, "TRAIN_NOT_FOUND");
    if (!name || age <= 0) fail("Enter a valid passenger name and age", "BAD_INPUT");
    if (train.availableSeats <= 0) fail(`No seats available on ${train.name}`, "NO_SEATS");

    let passenger = passengers.find((p) => p.name === name && p.age === age);
    if (!passenger) {
      passenger = { id: String(passengers.length + 1), name, age };
      passengers.push(passenger);
    }

    const booking = { pnr: newPNR(), trainId, passengerId: passenger.id, seatClass, status: "CONFIRMED" };
    bookings.push(booking);
    train.availableSeats--;
    return toBooking(booking);
  },

  cancelTicket: ({ pnr }) => {
    const booking = findBooking(pnr);
    if (booking.status === "CANCELLED") fail("This ticket is already cancelled", "ALREADY_CANCELLED");

    booking.status = "CANCELLED";
    trains.find((t) => t.id === booking.trainId).availableSeats++;
    return toBooking(booking);
  },
};

const app = express();
const PORT = process.env.PORT || 4000;

app.use("/graphql", graphqlHTTP({ schema, rootValue: root, graphiql: true }));

app.listen(PORT, () => console.log(`GraphiQL: http://localhost:${PORT}/graphql`));
