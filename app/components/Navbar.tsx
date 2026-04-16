export default function Navbar() {
  return (
    <nav className="p-4 bg-blue-600 text-white flex justify-between">
      <h1 className="font-bold">SaaS Tool</h1>

      <div className="space-x-4">
        <a href="/dashboard">Dashboard</a>
        <a href="/projects">Projects</a>
      </div>
    </nav>
  );
}