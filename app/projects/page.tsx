"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(setProjects);
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-5">
        <h1 className="text-xl">Projects</h1>

        {projects.map((p: any) => (
          <div key={p._id} className="border p-2 mt-2">
            {p.title}
          </div>
        ))}
      </div>
    </div>
  );
}