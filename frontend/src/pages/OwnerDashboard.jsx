import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function OwnerDashboard() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", location: "", price: "" });

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const res = await API.get("/properties/mine");
      setProperties(res.data);
    } catch (err) {
      console.error("Error fetching properties:", err.message);
    }
  };

  const addProperty = async (e) => {
    e.preventDefault();
    try {
      await API.post("/properties", form);
      setForm({ title: "", description: "", location: "", price: "" });
      fetchProperties();
    } catch (err) {
      console.error("Error adding property:", err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-100">
      {/* ✅ Navbar at the very top */}
      <Navbar />

      {/* Page Content */}
      <div className="p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          🏡 My Properties
        </h1>

        {/* Property Form */}
        <form
          onSubmit={addProperty}
          className="bg-white shadow-lg rounded-2xl p-6 mb-8 max-w-xl mx-auto space-y-4"
        >
          <h2 className="text-xl font-semibold text-gray-700">Add New Property</h2>
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border rounded-lg p-2"
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded-lg p-2"
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full border rounded-lg p-2"
          />
          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full border rounded-lg p-2"
          />
          <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
            ➕ Add Property
          </button>
        </form>

        {/* Property List */}
        <div className="grid md:grid-cols-2 gap-6">
          {properties.map((p) => (
            <div
              key={p.id}
              className="bg-white shadow-lg rounded-2xl p-4 flex flex-col"
            >
              <h2 className="text-xl font-semibold text-green-700">{p.title}</h2>
              <p className="text-gray-600">{p.description}</p>
              <p className="mt-2 text-gray-800">📍 {p.location}</p>
              <p className="mt-1 text-blue-600 font-bold">₹{p.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
