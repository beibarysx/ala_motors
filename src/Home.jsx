import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import About from "./About";
import Press from "./Press";
import SellMyCar from "./SellMyCar";
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";

export default function Home() {
  const navigate = useNavigate();
  const sampleCars = [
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
    },
    {
      id: 3,
      brand: "Ferrari",
      model: "SF90 Spider Assetto Fiorano 2021",
      year: 2019,
      price: 576000000,
      mileage: "1,200 km",
      engine: "8.0L W16",
      topSpeed: "420 km/h",
      zeroTo100: "2.4s",
      power: "1500 HP",
      type: "hypercars",
      image:
        "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fcars%2F1732546646174-blob&w=1920&q=75",
    },
    {
      id: 4,
      brand: "Porsche",
      model: "GT3RS Wessaich Package",
      year: 2025,
      price: 250753000,
      mileage: "0 km",
      engine: "4.0L F-6 Naturally Aspirated Engine",
      topSpeed: "296 km/h",
      zeroTo100: "3.2s",
      power: "525 HP",
      type: "supercars",
      image:
        "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fcars%2F1758616074416-blob&w=1920&q=75",
    },
    {
      id: 5,
      brand: "Lamborghini",
      model: "URUS SE",
      year: 2025,
      price: 223676900,
      mileage: "784 km",
      engine: "4.0L V8 Twin-Turbocharged Engine + eMotors",
      topSpeed: "300 km/h",
      zeroTo100: "3.4s",
      power: "789 HP",
      type: "supercars",
      image:
        "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fcars%2F1762790803509-blob&w=1920&q=75",
    },
    {
      id: 6,
      brand: "Brabus",
      model: "AMG G63 G800",
      year: 2025,
      price: 284965000,
      mileage: "0 km",
      engine: "4.0L V8 Biturbo",
      topSpeed: "240 km/h",
      zeroTo100: "4.1s",
      power: "800 HP",
      type: "supercars",
      image:
        "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fcars%2F1760791804736-blob&w=1920&q=75",
    },
  ];

  // --- State ---
  const [cars] = useState(sampleCars);
  const [queryBrand, setQueryBrand] = useState("All");
  const [queryType, setQueryType] = useState("All");
  const [sortBy, setSortBy] = useState("priceDesc");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [compare, setCompare] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // --- Derived ---
  const brands = useMemo(
    () => ["All", ...new Set(cars.map((c) => c.brand))],
    [cars]
  );
  const types = useMemo(
    () => ["All", ...new Set(cars.map((c) => c.type))],
    [cars]
  );

  const filtered = useMemo(() => {
    let res = [...cars];
    if (queryBrand !== "All") res = res.filter((c) => c.brand === queryBrand);
    if (queryType !== "All") res = res.filter((c) => c.type === queryType);
    if (sortBy === "priceAsc") res.sort((a, b) => a.price - b.price);
    if (sortBy === "priceDesc") res.sort((a, b) => b.price - a.price);
    if (sortBy === "yearDesc") res.sort((a, b) => b.year - a.year);
    if (sortBy === "yearAsc") res.sort((a, b) => a.year - b.year);
    return res;
  }, [cars, queryBrand, queryType, sortBy]);

  // --- Actions ---
  const toggleFav = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const viewCar = (carId) => {
    navigate(`/car/${carId}`);
  };
  const toggleCompare = (car) => {
    setCompare((prev) => {
      if (prev.find((p) => p.id === car.id))
        return prev.filter((p) => p.id !== car.id);
      if (prev.length >= 3) return prev; // limit to 3
      return [...prev, car];
    });
  };

  // small helper for currency
  const fmt = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "KZT",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 antialiased">
      {/* Sticky header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur bg-black/50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-semibold tracking-wide">
              ALA <span className="text-gold">MOTORS</span>
            </div>
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#inventory" className="hover:text-red-400 transition">
                Inventory
              </a>
              <button onClick={() => navigate('/gallery')} className="hover:text-red-400 transition">
                Gallery
              </button>
              <a href="#shop" className="hover:text-red-400 transition">
                Shop
              </a>
              <a href="#about" className="hover:text-red-400 transition">
                About
              </a>
              <a href="#contact" className="hover:text-red-400 transition">
                Contact
              </a>
            </nav>
          </div>
            <div className="flex items-center gap-4">
            <button
              onClick={() =>
                window.scrollTo({
                  top:
                    document.getElementById("inventory")?.offsetTop - 80 || 0,
                  behavior: "smooth",
                })
              }
              className="hidden md:inline-block px-4 py-2 rounded-md border border-gray-700 text-sm"
            >
              View Inventory
            </button>
            <button
              onClick={() => setShowLogin(true)}
              className="px-3 py-2 rounded-md border border-gray-700 text-sm"
            >
              Login
            </button>
            <button
              onClick={() => setShowRegister(true)}
              className="px-3 py-2 rounded-md bg-red-600 text-white text-sm"
            >
              Register
            </button>
          </div>
        </div>
      </header>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <RegisterModal isOpen={showRegister} onClose={() => setShowRegister(false)} />

      <main className="pt-24">
        {/* Hero */}
        <section className="relative h-[70vh] md:h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-b from-black/60 to-black/40" />
          <video
            autoPlay
            muted
            loop
            className="absolute inset-0 w-full h-full object-cover opacity-90"
            poster="/assets/hero-poster.jpg"
          >
            <source src="/video/hero.mp4" type="video/mp4" />
          </video>
          <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Luxury Cars & <span className="text-red-500">Hypercars</span>{" "}
              Showroom
            </h1>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
              A curated collection of the world’s most exclusive automobiles.
              Experience prestige, performance, and perfection.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#inventory"
                className="px-6 py-3 rounded-md bg-gray-800 border border-gray-700 hover:bg-gray-700 transition"
              >
                View Inventory
              </a>
              <button
                onClick={() => navigate('/gallery')}
                className="px-6 py-3 rounded-md border border-red-600 text-red-200 hover:bg-red-600/10 transition"
              >
                Explore Gallery
              </button>
              <a
                href="#sell"
                className="px-6 py-3 rounded-md border border-yellow-500 text-yellow-200 hover:bg-yellow-500/10 transition"
              >
                Sell Your Car
              </a>
            </div>
          </div>
        </section>

        {/* Inventory */}
        <section id="inventory" className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Available Inventory</h2>

            <div className="flex gap-3 items-center">
              <select
                className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm"
                value={queryBrand}
                onChange={(e) => setQueryBrand(e.target.value)}
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
              <select
                className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm"
                value={queryType}
                onChange={(e) => setQueryType(e.target.value)}
              >
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <select
                className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="priceDesc">Price: High - Low</option>
                <option value="priceAsc">Price: Low - High</option>
                <option value="yearDesc">Newest</option>
                <option value="yearAsc">Oldest</option>
              </select>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <article
                key={car.id}
                className="group bg-linear-to-b from-gray-900/60 to-gray-900/40 rounded-2xl overflow-hidden border border-gray-800 shadow-lg"
              >
                <div className="relative h-56">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition"
                  />
                  <button
                    onClick={() => toggleFav(car.id)}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur bg-black/40 border ${
                      favorites.includes(car.id)
                        ? "text-red-400 border-red-400"
                        : "text-gray-200 border-gray-700"
                    }`}
                    aria-label="favorite"
                  >
                    ♥
                  </button>
                </div>
                <div className="p-4">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-semibold text-lg">
                      {car.brand} {car.model}
                    </h3>
                    <div className="text-yellow-400 font-bold">
                      {fmt(car.price)}
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-gray-300 grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-gray-400">Year:</span> {car.year}
                    </div>
                    <div>
                      <span className="text-gray-400">Mileage:</span>{" "}
                      {car.mileage}
                    </div>
                    <div>
                      <span className="text-gray-400">Top Speed:</span>{" "}
                      {car.topSpeed}
                    </div>
                    <div>
                      <span className="text-gray-400">0-100:</span>{" "}
                      {car.zeroTo100}
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => viewCar(car.id)}
                      className="flex-1 px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white text-sm transition"
                    >
                      View
                    </button>
                    <button
                      onClick={() => toggleCompare(car)}
                      className={`px-4 py-2 rounded-md text-sm border ${
                        compare.find((p) => p.id === car.id)
                          ? "border-red-500 text-red-300"
                          : "border-gray-700"
                      }`}
                    >
                      Compare
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Compare table */}
          {compare.length > 0 && (
            <div className="mt-10 bg-gray-800 border border-gray-700 rounded p-4">
              <h4 className="font-semibold">Compare</h4>
              <div className="overflow-auto mt-3">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-300">
                      <th className="p-2">Spec</th>
                      {compare.map((c) => (
                        <th key={c.id} className="p-2">
                          {c.brand} {c.model}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-gray-200 align-top">
                    {[
                      "year",
                      "engine",
                      "power",
                      "topSpeed",
                      "zeroTo100",
                      "price",
                    ].map((spec) => (
                      <tr key={spec} className="border-t border-gray-700">
                        <td className="p-2 text-gray-400 capitalize">{spec}</td>
                        {compare.map((c) => (
                          <td key={c.id} className="p-2">
                            {spec === "price" ? fmt(c[spec]) : c[spec]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Shop (Digital Art) */}
        <section id="shop" className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-white">Digital Car Art</h2>
          <p className="text-gray-400 mt-2">
            Limited edition digital illustrations & framed prints.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                id: 1,
                img: "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fframe%2F1734096348356-blob&w=1920&q=75",
              },
              {
                id: 2,
                img: "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fframe%2F1724325960242-blob&w=1920&q=75",
              },
              {
                id: 3,
                img: "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fframe%2F1723289619148-blob&w=1920&q=75",
              },
              {
                id: 4,
                img: "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fframe%2F1723035565825-blob&w=1920&q=75",
              },
              {
                id: 5,
                img: "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fframe%2F1723209850210-blob&w=1920&q=75",
              },
              {
                id: 6,
                img: "https://f1rstmotors.com/_next/image?url=https%3A%2F%2Ff1rst-motors.s3.me-central-1.amazonaws.com%2Fframe%2F1717678770259-blob&w=1920&q=75",
              },
            ].map((art) => (
              <div
                key={art.id}
                className="group bg-gray-900 rounded-2xl p-4 border border-gray-800 hover:shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <div className="h-120 rounded overflow-hidden mb-3 flex items-center justify-center">
                  <img
                    src={art.img}
                    alt={`Art ${art.id}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-baseline justify-between">
                  <div className="font-semibold text-white">
                    Limited Print {art.id}
                  </div>
                  <div className="text-yellow-400 font-bold">KZT 9999</div>
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  Signed by artist. Certificate of authenticity included.
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() =>
                      setCart((prev) => [
                        ...prev,
                        {
                          id: `art-${art.id}`,
                          title: `Art ${art.id}`,
                          price: 9999,
                        },
                      ])
                    }
                    className="px-3 py-2 rounded border border-gray-700 text-sm hover:bg-gray-800 transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button className="px-3 py-2 rounded border border-gray-700 text-sm hover:bg-gray-800 transition-colors">
                    Preview
                  </button>
                  <button>
                    {" "}
                    <a href="https://f1rstmotors.com/frames/ferrari-488-pista-spider/view-360">
                      VIEW 360
                    </a>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Mini cart */}
          <div className="mt-6 p-4 border border-gray-800 rounded bg-gray-900">
            <div className="flex items-center justify-between">
              <div>
                Cart: <span className="font-semibold">{cart.length}</span>
              </div>
              <div className="text-sm text-gray-400">
                Total: {fmt(cart.reduce((s, c) => s + (c.price || 0), 0))}
              </div>
            </div>
          </div>
          <button className="px-3 py-2 rounded border border-gray-700 text-sm hover:bg-gray-800 transition-colors">
            <a href="https://f1rstmotors.com/frames/ferrari-488-pista-spider/view-360">
              SHOW 360
            </a>
          </button>
        </section>

        {/* About */}
        <About />

        {/* Testimonials / Press */}

        <Press />

        <SellMyCar />
        <Footer />
      </main>
    </div>
  );
}
