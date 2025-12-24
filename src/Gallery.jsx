import React from "react";
import Footer from "./Footer";

const images = [
  "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fcars%2F1715001365273-blob&w=1920&q=75",
  "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fgallery%2F1765362789780-blob&w=1080&q=75",
  "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fgallery%2F1765371754579-blob&w=1080&q=75",
  "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fgallery%2F1709633552781-blob&w=640&q=75",
  "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fgallery%2F1709633583206-blob&w=640&q=75",
  "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fgallery%2F1755101066735-blob&w=1080&q=75",
];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <header className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-extrabold">Gallery</h1>
        <p className="text-gray-400 mt-2">
          A curated visual collage of our collection.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <section className="grid grid-cols-6 gap-4 auto-rows-fr">
          <div className="col-span-3 row-span-2 overflow-hidden rounded-lg">
            <img
              src={images[0]}
              className="w-full h-full object-cover transform hover:scale-105 transition"
              alt="gallery-0"
            />
          </div>
          <div className="col-span-2 row-span-1 overflow-hidden rounded-lg">
            <img
              src={images[1]}
              className="w-full h-full object-cover transform hover:scale-105 transition"
              alt="gallery-1"
            />
          </div>
          <div className="col-span-1 row-span-2 overflow-hidden rounded-lg">
            <img
              src={images[2]}
              className="w-full h-full object-cover transform hover:scale-105 transition"
              alt="gallery-2"
            />
          </div>

          <div className="col-span-2 row-span-1 overflow-hidden rounded-lg">
            <img
              src={images[3]}
              className="w-full h-full object-cover transform hover:scale-105 transition"
              alt="gallery-3"
            />
          </div>
          <div className="col-span-4 row-span-1 overflow-hidden rounded-lg">
            <img
              src={images[4]}
              className="w-full h-full object-cover transform hover:scale-105 transition"
              alt="gallery-4"
            />
          </div>
          <div className="col-span-2 row-span-1 overflow-hidden rounded-lg">
            <img
              src={images[5]}
              className="w-full h-full object-cover transform hover:scale-105 transition"
              alt="gallery-5"
            />
          </div>
        </section>

        <p className="text-gray-400 mt-8">
          Explore large-scale imagery and close-up details of our vehicles.
        </p>
      </main>

      <Footer />
    </div>
  );
}
