import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function CustomerDashboard() {
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]); // store IDs
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
    fetchFavorites();
  }, []);

  const fetchProperties = async () => {
    try {
      const res = await API.get("/properties");
      setProperties(res.data);
    } catch (err) {
      console.error("Error fetching properties:", err.message);
    }
  };

  const fetchFavorites = async () => {
  try {
    const res = await API.get("/favorites");
    setFavorites(res.data); // ✅ backend now gives array of IDs directly
  } catch (err) {
    console.error("Error fetching favorites:", err.message);
  }
};


  const toggleFavorite = async (id) => {
  try {
    if (favorites.includes(id)) {
      await API.delete(`/favorites/${id}`);
    } else {
      await API.post(`/favorites/${id}`);
    }
    // ✅ Always refresh from DB to stay in sync
    fetchFavorites();
  } catch (err) {
    console.error("Error toggling favorite:", err.message);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      <Navbar />

      <div className="p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          🏠 Browse Properties
        </h1>

        {/* ✅ Favorites Section */}
        {favorites.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-red-600 mb-4">
              ❤️ My Favorites
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {properties
                .filter((p) => favorites.includes(p.id))
                .map((p) => (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/property/${p.id}`)}
                    className="cursor-pointer bg-white shadow-lg rounded-2xl p-4 hover:shadow-xl transition"
                  >
                    <h3 className="text-xl font-semibold text-blue-700">
                      {p.title}
                    </h3>
                    <p className="text-gray-600">{p.location}</p>
                    <p className="text-green-600 font-bold">₹{p.price}</p>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ✅ All Properties */}
        <div className="grid md:grid-cols-3 gap-6">
          {properties.map((p) => (
            <div
              key={p.id}
              className="bg-white shadow-lg rounded-2xl p-4 flex flex-col justify-between hover:shadow-xl transition cursor-pointer"
            >
              <div onClick={() => navigate(`/property/${p.id}`)}>
                <h2 className="text-xl font-semibold text-blue-700">{p.title}</h2>
                <p className="text-gray-600">{p.description}</p>
                <p className="mt-2 text-gray-800 font-medium">📍 {p.location}</p>
                <p className="mt-1 text-green-600 font-bold">₹{p.price}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // prevent navigation
                  toggleFavorite(p.id);
                }}
                className={`mt-4 py-2 px-4 rounded-lg ${
                  favorites.includes(p.id)
                    ? "bg-red-500 text-white"
                    : "bg-blue-500 text-white"
                }`}
              >
                {favorites.includes(p.id)
                  ? "❤️ Remove Favorite"
                  : "🤍 Add to Favorites"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
