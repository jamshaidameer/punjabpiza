// src/app/contact/page.tsx
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${form.name}! We received your message.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full p-3 rounded-lg border"
          placeholder="Your Name"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          type="email"
          className="w-full p-3 rounded-lg border"
          placeholder="Your Email"
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full p-3 rounded-lg border"
          placeholder="Your Message"
        />
        <button type="submit" className="bg-red-600 text-white px-6 py-3 rounded-lg">Send Message</button>
      </form>
    </div>
  );
}
