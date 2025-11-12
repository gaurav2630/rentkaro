import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    fetchProperty();
  }, []);

  const fetchProperty = async () => {
    try {
      const res = await API.get(`/properties/${id}`);
      setProperty(res.data);
    } catch (err) {
      console.error("Error fetching property:", err.message);
    }
  };

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">
        Loading property...
      </div>
    );
  }

  // Example WhatsApp link (replace with property.ownerPhone if available)
  const whatsappLink = property.User?.phoneNumber
  ? `https://wa.me/${property.User.phoneNumber}?text=Hi,%20I'm%20interested%20in%20your%20property%20${property.title}`
  : null;


  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6 mt-6 bg-white shadow-lg rounded-2xl">
        <h1 className="text-3xl font-bold text-blue-700">{property.title}</h1>
        <p className="text-gray-600 mt-2">{property.description}</p>
        <p className="mt-2 text-gray-800">📍 {property.location}</p>
        <p className="mt-1 text-green-600 font-bold">₹{property.price}</p>
        <p className="mt-4 text-sm text-gray-500">
          Owner Email: <span className="font-semibold">{property.User?.email}</span>
        </p>

        <div className="mt-6 flex space-x-4">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            💬 Contact on WhatsApp
          </a>
          <Link
            to="/customer"
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            ⬅ Back
          </Link>
        </div>
      </div>
    </div>
  );
}
