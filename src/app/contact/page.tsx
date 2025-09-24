"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", number: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", form);
    alert(`Thank you ${form.name}, we received your details!`);
    setForm({ name: "", email: "", number: "" });
  };

  return (
    <div>
      <h1>📩 Contact Us</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "400px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="number"
          placeholder="Enter your phone number"
          value={form.number}
          onChange={handleChange}
          required
        />

        <button type="submit" style={{ padding: "8px", background: "#222", color: "white", border: "none" }}>
          Submit
        </button>
      </form>
    </div>
  );
}
