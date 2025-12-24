import React, { useState } from "react";

export default function SellMyCar() {
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    year: "",
    mileage: "",
    price: "",
    description: "",
    files: [],
    name: "",
    contact: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form data submitted:", formData);
    // Здесь можно отправить данные на сервер
  };

  return (
    <>
      <section id="sell" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold">
          Sell Your Car / Request Unique Number Plate
        </h2>
        <form
          className="mt-6 grid grid-cols-1 gap-4 bg-gray-900 p-6 rounded border border-gray-800"
          onSubmit={handleSubmit}
        >
          <div className="grid md:grid-cols-2 gap-3">
            <input
              name="make"
              value={formData.make}
              onChange={handleChange}
              placeholder="Make e.g., Porsche"
              className="bg-gray-800 rounded px-3 py-2"
            />
            <input
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="Model e.g., 911 Turbo"
              className="bg-gray-800 rounded px-3 py-2"
            />
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <input
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="Year"
              className="bg-gray-800 rounded px-3 py-2"
            />
            <input
              name="mileage"
              value={formData.mileage}
              onChange={handleChange}
              placeholder="Mileage"
              className="bg-gray-800 rounded px-3 py-2"
            />
            <input
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Asking Price (USD)"
              className="bg-gray-800 rounded px-3 py-2"
            />
          </div>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Detailed description, condition, history"
            className="bg-gray-800 rounded px-3 py-2"
            rows={4}
          />
          <input
            name="files"
            type="file"
            multiple
            onChange={handleChange}
            className="bg-gray-800 rounded px-3 py-2"
          />
          <div className="flex items-center gap-3">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="bg-gray-800 rounded px-3 py-2"
            />
            <input
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Phone or Email"
              className="bg-gray-800 rounded px-3 py-2"
            />
            <button
              type="submit"
              className="ml-auto px-4 py-2 rounded bg-red-600"
            >
              Submit
            </button>
          </div>
        </form>
      </section>

      <section id="contact" className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="text-gray-400 mt-2">
              77, Al-Farabi Avenue, Almaty 050000 • +7 727 000 0000 •
              hello@alamotors.com
            </p>

            <div className="mt-6 space-y-3">
              <div className="bg-gray-800 p-3 rounded">
                Instagram • YouTube • LinkedIn • Telegram
              </div>
              <div className="bg-gray-800 p-3 rounded">Map placeholder</div>
            </div>
          </div>
          <div>
            <form
              className="bg-gray-900 p-6 rounded border border-gray-800 grid gap-3"
              onSubmit={handleSubmit}
            >
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="bg-gray-800 rounded px-3 py-2"
              />
              <input
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Email"
                className="bg-gray-800 rounded px-3 py-2"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
                className="bg-gray-800 rounded px-3 py-2"
                rows={5}
              />
              <button type="submit" className="px-4 py-2 rounded bg-red-600">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
