import { useState, useEffect } from "react";
import DoctorCard from "../components/DoctorCard";

function HomePage() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("none");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    fetch("/doctors.json")
      .then((res) => res.json())
      .then(setDoctors);
  }, []);

  const filteredDoctors = doctors
    .filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((d) => (filter === "All" ? true : d.specialization === filter))
    .sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "availability") return b.available - a.available;
      return 0;
    });

  const specializations = ["All", ...new Set(doctors.map((d) => d.specialization))];

  return (
    <div className={`${dark ? "dark bg-gray-900 text-white" : ""} min-h-screen p-6`}>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Find Your Doctor</h1>
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded border"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <input
        type="text"
        className="border p-2 w-full mb-4 text-black"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-4 mb-4 flex-wrap">
        <select
          className="border p-2 text-black"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {specializations.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select
          className="border p-2 text-black"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="none">Sort</option>
          <option value="name">Name</option>
          <option value="availability">Availability</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filteredDoctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
