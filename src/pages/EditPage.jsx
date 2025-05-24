import React, { useContext, useEffect, useState } from "react";
import { useLoaderData, useParams, useNavigate } from "react-router";
import { AuthContex } from "../Provider/AuthProvider";
import { FiArrowLeft } from "react-icons/fi";

const EditPage = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContex);

  const [formData, setFormData] = useState({
    title: "",
    plantType: "",
    difficulty: "",
    description: "",
    imageUrl: "",
    category: "",
    status: "",
    age: "",
    gender: "",
    experience: "",
    userEmail: "",
    userName: "",
  });

  useEffect(() => {
    const newData = data.filter((item) => item.userEmail === user?.email);
    const finalData = newData.find((item) => item._id === id);
    if (finalData) setFormData(finalData);
  }, [data, id, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Edited data:", formData);
    // TODO: API call or state update here

    
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800 px-4 py-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-green-700 dark:text-green-300 hover:text-green-900 mb-6"
      >
        <FiArrowLeft className="text-xl" />
        <span className="text-sm font-medium">Back</span>
      </button>

      {/* Form Container */}
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-green-800 dark:text-green-200 text-center">Edit Your Gardening Tip</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            required
            className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />

          {/* Plant Type */}
          <input
            type="text"
            name="plantType"
            value={formData.plantType}
            onChange={handleChange}
            placeholder="Plant Type"
            className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />

          {/* Difficulty */}
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="">Select Difficulty</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          {/* Category */}
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="">Select Category</option>
            <option>Composting</option>
            <option>Plant Care</option>
            <option>Vertical Gardening</option>
            <option>Watering</option>
          </select>

          {/* Status */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="">Select Status</option>
            <option>Public</option>
            <option>Private</option>
            <option>Draft</option>
          </select>

          {/* Image URL */}
          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
            className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />

          {/* Age */}
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Your Age"
            className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />

          {/* Gender */}
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          {/* Experience */}
          <input
            type="text"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="Your Experience"
            className="p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />

          {/* User Name (read-only) */}
          <input
            type="text"
            name="userName"
            value={formData.userName}
            readOnly
            className="p-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-xl cursor-not-allowed"
          />

          {/* User Email (read-only) */}
          <input
            type="email"
            name="userEmail"
            value={formData.userEmail}
            readOnly
            className="p-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-xl cursor-not-allowed"
          />

          {/* Description (full width) */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Description"
            className="md:col-span-2 p-3 rounded-xl border border-green-300 dark:border-green-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          ></textarea>

          {/* Submit Button */}
          <button
            type="submit"
            className="md:col-span-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Update Tip
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditPage;
