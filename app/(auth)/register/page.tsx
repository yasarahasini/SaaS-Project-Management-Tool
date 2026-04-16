"use client";

import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async () => {
    await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify(form),
    });
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} />
      <input type="password" placeholder="Password" onChange={(e) => setForm({...form, password: e.target.value})} />
      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}