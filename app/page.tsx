import Link from "next/link";
import Navbar from "./components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="text-center py-20 px-5">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          🚀 Manage Your Projects Easily
        </h1>

        <p className="text-gray-600 max-w-xl mx-auto mb-8">
          Organize your work, track tasks, and collaborate with your team —
          all in one powerful SaaS platform.
        </p>

        <div className="space-x-4">
          <Link
            href="/register"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="border px-6 py-3 rounded-lg"
          >
            Login
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-6 px-10 py-10">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-2">📁 Projects</h3>
          <p className="text-gray-600">
            Create and manage multiple projects بسهولة.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-2">✅ Tasks</h3>
          <p className="text-gray-600">
            Track tasks with status and deadlines.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-2">🧩 Kanban</h3>
          <p className="text-gray-600">
            Drag & drop tasks like Trello board.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 bg-blue-600 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Start building your workflow today
        </h2>

        <Link
          href="/register"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold"
        >
          Create Free Account
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500">
        © 2026 SaaS Project Tool
      </footer>
    </div>
  );
}