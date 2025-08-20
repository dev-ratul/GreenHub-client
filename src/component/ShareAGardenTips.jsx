import React, { useContext, useState } from "react";
import Navber from "./Navber";
import { AuthContex } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

// ✅ Custom card wrapper for beautiful look
const FormCard = ({ children }) => (
  <div className="p-6 bg-white/70 dark:bg-gray-800/60 backdrop-blur-md border border-green-300 dark:border-green-700 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl">
    {children}
  </div>
);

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
    age: "",
    gender: "",
    experience: "",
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

    fetch(
      "https://gardening-community-and-resource-hub-server.vercel.app/tips",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "🌱 Your tip has been shared successfully!",
          showConfirmButton: false,
          timer: 1800,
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
      age: "",
      gender: "",
      experience: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
      <header>
        <Navber />
      </header>
      <main className="max-w-4xl mx-auto p-8 mt-10 bg-white/40 dark:bg-gray-900/60 rounded-3xl shadow-2xl border-4 border-green-200 dark:border-green-800 backdrop-blur-lg">
        <h2 className="text-4xl font-bold text-center text-green-800 dark:text-green-300 mb-10">
          🌿 Share Your Garden Wisdom
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <FormCard>
            <input
              type="text"
              name="title"
              placeholder="Title (e.g., How I Grow Tomatoes Indoors)"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </FormCard>

          <FormCard>
            <input
              type="text"
              name="plantType"
              placeholder="Plant Type / Topic"
              value={formData.plantType}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </FormCard>

          <div className="grid md:grid-cols-2 gap-6">
            <FormCard>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </FormCard>

            <FormCard>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option>Composting</option>
                <option>Plant Care</option>
                <option>Vertical Gardening</option>
                <option>Watering</option>
              </select>
            </FormCard>
          </div>

          <FormCard>
            <textarea
              name="description"
              placeholder="Share your gardening tip in detail..."
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </FormCard>

          <FormCard>
            <input
              type="text"
              name="imageUrl"
              placeholder="Image URL"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </FormCard>

          <FormCard>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option>Public</option>
              <option>private</option>
            </select>
          </FormCard>

          {/* 🌟 Gardener Info Section */}
          <FormCard>
            <h3 className="text-2xl font-semibold text-green-800 dark:text-green-200 mb-4 text-center">
              🧑‍🌾 Gardener's Info
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              <input
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                required
                className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              <input
                type="number"
                name="experience"
                placeholder="Experience (Years)"
                value={formData.experience}
                onChange={handleChange}
                required
                className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
          </FormCard>

          {/* User info (read-only) */}
          <FormCard>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                value={user.displayName}
                readOnly
                className="w-full md:w-1/2 p-3 rounded-xl border border-green-300 dark:border-green-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full md:w-1/2 p-3 rounded-xl border border-green-300 dark:border-green-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </FormCard>

          <button
            type="submit"
            className="w-full py-4 text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-xl transition duration-300 shadow-lg hover:shadow-2xl"
          >
            🌱 Submit Tip
          </button>
        </form>
      </main>
    </div>
  );
};

export default ShareAGardenTips;
