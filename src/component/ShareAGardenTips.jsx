import React, { useContext, useState } from "react";
import Navber from "./Navber";
import { AuthContex } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const ShareAGardenTips = () => {
  const { user } = useContext(AuthContex);
  const [formData, setFormData] = useState({
    title: "",
    plantType: "",
    difficulty: "Easy",
    description: "",
    imageUrl: "",
    category: "Plant Care",
    status: "Public",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dataToSend = {
      ...formData,
      userEmail: user.email,
      userName: user.displayName,
    };

    fetch("http://localhost:3000/tips", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(dataToSend),
    })
      .then((res) => res.json())
      .then((data) => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title:
            "🌱 Your tip has been shared successfully! Thanks for contributing.",
          showConfirmButton: false,
          timer: 1500,
        });
      });

    setFormData({
      title: "",
      plantType: "",
      difficulty: "Easy",
      description: "",
      imageUrl: "",
      category: "Plant Care",
      status: "Public",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br  duration-500">
      <header>
        <Navber />
      </header>
      <main className="max-w-3xl mx-auto p-8 mt-10 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border-4 border-green-200 dark:border-green-800 backdrop-blur-md">
        <h2 className="text-4xl font-extrabold text-center text-green-700 dark:text-green-300 mb-8">
          🌿 Share Your Garden Wisdom
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            name="title"
            placeholder="Title (e.g., How I Grow Tomatoes Indoors)"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-white text-gray-900 dark:bg-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="text"
            name="plantType"
            placeholder="Plant Type / Topic"
            value={formData.plantType}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-white text-gray-900 dark:bg-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-white text-gray-900 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <textarea
            name="description"
            placeholder="Share your gardening tip in detail..."
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
            className="w-full p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-white text-gray-900 dark:bg-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-white text-gray-900 dark:bg-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-white text-gray-900 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option>Composting</option>
            <option>Plant Care</option>
            <option>Vertical Gardening</option>
            <option>Watering</option>
          </select>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-white text-gray-900 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option>Public</option>
            <option>Hidden</option>
          </select>

          <div className="flex gap-4">
            <input
              type="text"
              value={user.displayName}
              readOnly
              className="w-1/2 p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-1/2 p-3 rounded-xl border-2 border-green-300 dark:border-green-700 bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 text-xl font-semibold bg-green-600 hover:bg-green-700 text-white rounded-xl transition duration-300 shadow-lg hover:shadow-2xl"
          >
            🌱 Submit Tip
          </button>
        </form>
      </main>
    </div>
  );
};

export default ShareAGardenTips;