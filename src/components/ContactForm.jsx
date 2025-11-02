
import React, { useState } from "react";
import { sendContact } from "../api/api";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await sendContact(form);
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("failed");
    }
  };

  return (
    <div className="max-w-2xl">
      {/* Contact Info */}
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Get In Touch</h3>
        <div className="space-y-2 text-gray-600">
          <p><span className="text-2xl mr-2">👤</span><strong>Name:</strong> K Nikhil</p>
          <p><span className="text-2xl mr-2">📧</span><strong>Email:</strong> konerunikhil9@gmail.com</p>
          <p><span className="text-2xl mr-2">📞</span><strong>Phone:</strong> 8688352980</p>
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="w-full border p-2 rounded" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="w-full border p-2 rounded" />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className="w-full border p-2 rounded h-32" />
        <button type="submit" className="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600 transition duration-300 animate-glow">
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
        {status === "sent" && <div className="text-green-600">Message sent!</div>}
        {status === "failed" && <div className="text-red-600">Failed: {error}</div>}
      </form>
    </div>
  );
}
