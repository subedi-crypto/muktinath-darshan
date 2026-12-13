"use client";

import { useState } from "react";


const rooms = [
  {
    name: "Standard Room",
    description: "A comfortable accommodation option for your stay.",
    price: 3500,
  },
  {
    name: "Deluxe Room",
    description: "A welcoming room option for guests visiting Muktinath.",
    price: 5000,
  },
  {
    name: "Family Room",
    description: "An accommodation option for families and groups.",
    price: 4000,
  },
];

export default function Home() {
    const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
    const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [numberOfGuests, setNumberOfGuests] = useState("1");

  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-5 shadow-sm md:px-12">
        <a href="#" className="text-xl font-bold text-amber-800">
          Muktinath Darshan
        </a>

        <div className="hidden gap-7 md:flex">
          <a href="#home" className="hover:text-amber-700">Home</a>
          <a href="#about" className="hover:text-amber-700">About</a>
          <a href="#rooms" className="hover:text-amber-700">Rooms</a>
        
        </div>

        <a
          href="#contact"
          className="rounded-lg bg-amber-800 px-5 py-3 text-white hover:bg-amber-900"
        >
          Book Now
        </a>
      </nav>


      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[570px] items-center justify-center bg-cover bg-center px-6 py-24 text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/images/hotel.png')",
        }}
      >
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            Welcome to Mustang, Nepal
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Experience Comfort at Muktinath Darshan
          </h1>

          <p className="mb-9 text-lg text-stone-200">
            A welcoming place to stay during your visit to the sacred
            destination of Muktinath.
          </p>

          <a
            href="#rooms"
            className="inline-block rounded-lg bg-amber-500 px-8 py-4 font-semibold text-gray-950 hover:bg-amber-400"
          >
            Explore Our Rooms
          </a>
        </div>
      </section>


      {/* About */}
      <section id="about" className="px-6 py-20 md:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-amber-700">
            About Us
          </p>

          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Welcome to Muktinath Darshan
          </h2>

          <p className="text-lg leading-8 text-gray-600">
            Located in Muktinath, Mustang, Nepal, Muktinath Darshan
            welcomes visitors looking for accommodation during their
            journey. Explore our rooms and contact us to enquire about
            your stay.
          </p>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="bg-stone-50 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold uppercase tracking-widest text-amber-700">
              Accommodation
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Explore Our Rooms
            </h2>

            <p className="mt-4 text-gray-600">
              Contact us for room details, prices and availability.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {rooms.map((room) => (
              <article
                key={room.name}
                className="overflow-hidden rounded-xl bg-white shadow-md"
              >
                <div className="relative h-48 w-full">
  <img
    src={
  room.name === rooms[0].name
    ? "/images/bedroom-1.png"
    : room.name === rooms[1].name
      ? "/images/bedroom-2.png"
      : "/images/bedroom-2.png"
}
    alt="Guest bedroom at Muktinath Darshan"
    className="h-full w-full object-cover"
  />
</div>

                <div className="p-6">
                  <h3 className="mb-3 text-xl font-bold">{room.name}</h3>
                  <p className="mb-3 text-lg font-bold text-amber-700">
                    NPR {room.price.toLocaleString("en-IN")} / night
                  </p>

                  <p className="mb-6 leading-7 text-gray-600">
                    {room.description}
                  </p>

                  <a
                    href={`https://wa.me/9840826738?text=${encodeURIComponent(
                      `Hello, I would like to enquire about the ${room.name} at Muktinath Darshan.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg bg-amber-700 px-5 py-3 font-semibold text-white hover:bg-amber-800"
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
            
      {/* Contact */}
      <section id="contact" className="px-6 py-20">
        <div className="mx-auto max-w-3xl rounded-2xl bg-stone-100 px-8 py-12 text-center text-stone-900">
          <h2 className="mb-5 text-3xl font-bold">
            Plan Your Stay With Us
          </h2>

          <p className="mb-8 text-stone-600">
            Contact Muktinath Darshan for booking enquiries and
            information about room availability.
          </p>
          <h3 className="mb-5 text-2xl font-bold text-stone-900">
            Booking Enquiry Form
            </h3>
          <div className="mx-auto mb-8 grid max-w-xl gap-4 text-left">
  <input
  type="text"
  placeholder="Your full name"
  value={guestName}
  onChange={(e) => setGuestName(e.target.value)}
  required
  className="w-full rounded-lg px-4 py-3 text-gray-900"
/>

  <input
  type="tel"
  placeholder="Your phone number"
  value={guestPhone}
  onChange={(e) => setGuestPhone(e.target.value)}
  minLength={7}
  maxLength={15}
  required
  className="w-full rounded-lg px-4 py-3 text-gray-900"
/>

 <select
  value={selectedRoom}
  onChange={(e) => setSelectedRoom(e.target.value)}
  required
  className="w-full rounded-lg px-4 py-3 text-gray-900"
>
  <option value="">Select a room</option>
  <option value="Standard Room">Standard Room</option>
  <option value="Deluxe Room">Deluxe Room</option>
  <option value="Family Room">Family Room</option>
</select>

 <label className="text-sm font-semibold text-stone-800">
  Check-in date
</label>
<input
  type="date"
  value={checkInDate}
  onChange={(e) => {
  setCheckInDate(e.target.value);
  if (checkOutDate && checkOutDate <= e.target.value) {
    setCheckOutDate("");
  }
}}
  required
  className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-gray-900"
  style={{ colorScheme: "light" }}
/>

<label className="text-sm font-semibold text-stone-800">
  Check-out date
</label>
<input
  type="date"
  min={checkInDate || undefined}
  value={checkOutDate}
  onChange={(e) => setCheckOutDate(e.target.value)}
  required
  className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-gray-900"
  style={{ colorScheme: "light" }}
/>
<div>
  <label className="mb-2 block text-sm font-semibold text-stone-800">
    Number of Guests
  </label>
  <input
    type="number"
    min="1"
    max="200"
    step="1"
    value={numberOfGuests}
    onChange={(e) => setNumberOfGuests(e.target.value)}
    required
    placeholder="Enter number of guests"
    className="w-full rounded-lg px-4 py-3 text-gray-900"
  />
</div>
<button
  type="button"
  onClick={() => {
    if (!guestName || !guestPhone || !selectedRoom || !checkInDate || !checkOutDate || !numberOfGuests) {
      alert("Please complete all booking fields.");
      return;
    }
    if (guestPhone.trim().length < 7 || guestPhone.trim().length > 15) {
  alert("Please enter a phone number between 7 and 15 characters.");
  return;
}
const guestCount = Number(numberOfGuests);

if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 200) {
  alert("Please enter a number of guests between 1 and 200.");
  return;
}

    if (checkOutDate <= checkInDate) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    const message = `NEW BOOKING ENQUIRY - MUKTINATH DARSHAN

Hello, I would like to enquire about a room booking.

Guest Details:

Guest Name: ${guestName}
Phone: ${guestPhone}
Room: ${selectedRoom}
Number of Guests: ${numberOfGuests}
Check-in: ${checkInDate}
Check-out: ${checkOutDate}`;

    window.open(
      `https://wa.me/9779840826738?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }}
  className="w-full rounded-lg bg-green-600 px-6 py-4 font-bold text-white hover:bg-green-700"
>
  Send Booking Enquiry on WhatsApp
</button>
</div>

          <a
            href="https://wa.me/9779840826738"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-green-400 px-8 py-4 font-semibold text-white hover:bg-green-700"
          >
            Contact Us on WhatsApp
          </a>

          <p className="mt-5 text-sm text-amber-500">
            We will respond to your enquiry as soon as possible.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 px-6 py-8 text-center text-gray-300">
        <h3 className="mb-2 text-xl font-bold text-white">
          Muktinath Darshan
        </h3>

        <p>Muktinath, Mustang, Nepal</p>

        <p className="mt-4 text-sm text-gray-400">
          © 2026 Muktinath Darshan. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
