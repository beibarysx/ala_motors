export default function Press() {
  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-extrabold text-white">Press about us</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Testimonial 1 */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300 flex items-start gap-4">
          <img
            src="https://imageio.forbes.com/specials-images/imageserve/675384cf155b2cc1fbb23151/0x0.jpg?format=jpg&crop=1948,1946,x990,y0,safe&height=416&width=416&fit=bounds"
            alt="Max Verstappen"
            className="w-25 h-25 rounded-full object-cover"
          />
          <div>
            <p className="text-gray-200 italic text-lg">
              "During my visit to Almaty, I had the pleasure of meeting the team
              at this dealership. Their expertise and personalized advice on
              high-performance vehicles were outstanding. I truly appreciated
              the attention to detail and the passion they have for cars — it
              made my visit both memorable and insightful. Highly recommended
              for anyone serious about automotive excellence."
            </p>
            <p className="text-gray-400 mt-2 font-semibold">— Max Verstappen</p>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300 flex items-start gap-4">
          <img
            src="https://avatars.mds.yandex.net/i?id=012fbc48a55e0b1b70702da42b2af263eb9cf31c-16312836-images-thumbs&n=13"
            alt="Beibit Alibekov"
            className="w-25 h-25 rounded-full object-cover"
          />
          <div>
            <p className="text-gray-200 italic text-lg">
              "Visiting this dealership was an exceptional experience. The staff
              were professional, attentive, and truly knowledgeable about each
              vehicle. I felt valued as a client, and the selection of supercars
              exceeded my expectations. Purchasing my car here was smooth and
              seamless — highly recommended for anyone looking for a premium
              automotive experience."
            </p>
            <p className="text-gray-400 mt-2 font-semibold">
              — Beibit Alibekov
            </p>
          </div>
        </div>

        {/* Press */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300">
          <p className="text-gray-200 text-lg font-semibold mb-2">
            Featured in:
          </p>
          <ul className="text-gray-400 list-disc list-inside space-y-1">
            <li>TopGear – Highlighting our exclusive supercar collection</li>
            <li>
              Car and Driver – Featured for luxury automotive services in Almaty
            </li>
            <li>
              Forbes Kazakhstan – Recognized for premium customer experiences
            </li>
            <li>
              MotorTrend – Showcasing rare hypercars available in our showroom
            </li>
            <li>Local TV – Coverage of our latest dealership events</li>
          </ul>
        </div>

        {/* Testimonial 3 */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300 flex items-start gap-4">
          <img
            src="https://arysinfo.kz/wp-content/uploads/2025/04/full_1694778771e2cfe43ca00d97a4a31160d3470c675f_webp.webp"
            alt=""
            className="w-25 h-25 rounded-full object-cover"
          />
          <div>
            <p className="text-gray-200 italic text-lg">
              "I was truly impressed by the professionalism and attention to
              detail at this dealership. The team provided valuable advice on
              choosing the right car, and the entire buying process was smooth
              and enjoyable. A genuine premium experience for true car
              enthusiasts!"
            </p>
            <p className="text-gray-400 mt-2 font-semibold">— NNN Nurdaulet</p>
          </div>
        </div>
      </div>
    </section>
  );
}
