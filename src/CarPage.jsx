import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Footer from "./Footer";

export default function CarPage() {
  const { carId } = useParams();
  const navigate = useNavigate();

  // Sample car data - in a real app, this would come from an API or database
  const cars = [
    {
      id: 1,
      brand: "Ferrari",
      model: "SF90 Stradale",
      year: 2022,
      price: 329000000,
      mileage: "2,400 km",
      engine: "4.0L V8 + e-motor",
      topSpeed: "340 km/h",
      zeroTo100: "2.5s",
      power: "986 HP",
      type: "hypercars",
      image:
        "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fcars%2F1715001365273-blob&w=1920&q=75",
      description:
        "The Ferrari SF90 Stradale is a stunning hybrid supercar that combines Italian craftsmanship with cutting-edge technology. With a 4.0L turbo V8 paired with an electric motor system, it delivers an impressive 986 HP.",
      features: [
        "Hybrid powertrain",
        "Active aerodynamics",
        "Advanced traction control",
        "Carbon fiber construction",
        "Panoramic roof",
      ],
    },
    {
      id: 2,
      brand: "Lamborghini",
      model: "Aventador SVJ",
      year: 2020,
      price: 725000000,
      mileage: "3,800 km",
      engine: "6.5L V12",
      topSpeed: "350 km/h",
      zeroTo100: "2.8s",
      power: "770 HP",
      type: "supercars",
      image:
        "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fcars%2F1714476825272-blob&w=1920&q=75",
      description:
        "The Lamborghini Aventador SVJ represents the pinnacle of Italian supercar engineering. Its naturally aspirated 6.5L V12 engine produces 770 HP, making it one of the most powerful naturally aspirated engines in the world.",
      features: [
        "Naturally aspirated V12",
        "All-wheel drive",
        "Dynamic steering",
        "Carbon ceramic brakes",
        "Advanced suspension",
      ],
    },
  ];

  const car = cars.find((c) => c.id === parseInt(carId));

  if (!car) {
    return (
      <div className="bg-gray-900 text-gray-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold mb-4">Car Not Found</h1>
          <p className="text-gray-400 mb-8">
            Sorry, we couldn't find the car you're looking for.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate("/")}
          className="text-gray-400 hover:text-white mb-6 flex items-center gap-2 transition"
        >
          ← Back to Listings
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="flex items-center justify-center">
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>

          {/* Details Section */}
          <div>
            <h1 className="text-5xl font-extrabold mb-2">
              {car.brand} {car.model}
            </h1>
            <p className="text-gray-400 text-lg mb-6">{car.year}</p>

            {/* Price */}
            <div className="mb-8">
              <p className="text-gray-400 mb-2">Price</p>
              <p className="text-4xl font-bold text-red-500">
                ${(car.price / 1000000).toFixed(1)}M
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {car.description}
            </p>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {car.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <span className="text-red-500">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Engine</p>
            <p className="text-2xl font-bold text-white">{car.engine}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Power</p>
            <p className="text-2xl font-bold text-white">{car.power}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">0-100 km/h</p>
            <p className="text-2xl font-bold text-white">{car.zeroTo100}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Top Speed</p>
            <p className="text-2xl font-bold text-white">{car.topSpeed}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Mileage</p>
            <p className="text-2xl font-bold text-white">{car.mileage}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Type</p>
            <p className="text-2xl font-bold text-white capitalize">
              {car.type}
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-red-900 to-gray-900 p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">
            Interested in this vehicle?
          </h3>
          <p className="text-gray-300 mb-6">
            Contact our team to schedule a viewing or discuss financing options.
          </p>
          <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition">
            Contact Us
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
