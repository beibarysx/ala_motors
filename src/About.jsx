export default function Footer() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side - About & Stats */}
        <div>
          <h2 className="text-3xl font-extrabold text-white">
            About Ala Motors
          </h2>
          <p className="text-gray-400 mt-4">
            A private dealership specializing in hypercars, supercars, and rare
            luxury vehicles. We serve a discerning clientele and provide
            white-glove service from inspection to delivery.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="bg-linear-to-r from-gray-900 to-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-white">1,240+</div>
              <div className="text-gray-400 mt-2 text-sm">Cars Sold</div>
            </div>
            <div className="bg-linear-to-r from-gray-900 to-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-white">$1.2B</div>
              <div className="text-gray-400 mt-2 text-sm">
                Exclusive Inventory Value
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Images */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative rounded-xl overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300">
            <img
              src="/b.jpg"
              alt="Car showcase"
              className="w-full h-64 object-cover"
            />
          </div>
          <div className="relative rounded-xl overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300">
            <img
              src="/ins.jpg"
              alt="Interior showcase"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
