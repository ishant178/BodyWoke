import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent ✅");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
        <p className="text-gray-400 mb-12">
          Have questions? Get in touch with us
        </p>

        <motion.form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full mb-4 p-3 rounded-lg bg-black/50 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full mb-4 p-3 rounded-lg bg-black/50 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full mb-6 p-3 rounded-lg bg-black/50 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 hover:opacity-90 transition-all duration-300 cursor-pointer active:scale-95"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
