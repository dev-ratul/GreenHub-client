import React, { useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { BiArrowBack } from "react-icons/bi";
import Swal from "sweetalert2";

const EditPage = () => {
  const data = useLoaderData();
  const navigate = useNavigate();

  const {
    age,
    _id,
    category,
    description,
    difficulty,
    experience,
    gender,
    imageUrl,
    plantType,
    status,
    title,
    userEmail,
    userName,
  } = data;

  const [formData, setFormData] = useState({
    age,
    category,
    description,
    difficulty,
    experience,
    gender,
    imageUrl,
    plantType,
    status,
    title,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalData = { ...formData, userEmail, userName };
    console.log(finalData);

    fetch(`https://gardening-community-and-resource-hub-server.vercel.app/all-tips/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(finalData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Succesfuly update",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-green-600 hover:text-green-800 mb-4"
      >
        <BiArrowBack className="text-2xl mr-2" />
        Back
      </button>

      <h2 className="text-2xl font-bold text-center mb-6">
        Edit Gardening Tip
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {/* Title */}
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          className="p-3 border rounded-md"
          required
        />

        {/* Plant Type */}
        <input
          type="text"
          name="plantType"
          value={formData.plantType}
          onChange={handleChange}
          placeholder="Plant Type"
          className="p-3 border rounded-md"
        />

        {/* Difficulty */}
        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
          className="p-3 border rounded-md"
        >
          <option value="">Select Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        {/* Category */}
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="p-3 border rounded-md"
        >
          <option value="">Select Category</option>
          <option value="Composting">Composting</option>
          <option value="Plant Care">Plant Care</option>
          <option value="Vertical Gardening">Vertical Gardening</option>
          <option value="Watering">Watering</option>
        </select>

        {/* Status */}
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="p-3 border rounded-md"
        >
          <option value="">Select Status</option>
          <option value="Public">Public</option>
          <option value="Private">Private</option>
          <option value="Draft">Draft</option>
        </select>

        {/* Image URL */}
        <input
          type="text"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          className="p-3 border rounded-md"
        />

        {/* Age */}
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Your Age"
          className="p-3 border rounded-md"
        />

        {/* Gender */}
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="p-3 border rounded-md"
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        {/* Experience */}
        <input
          type="text"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          placeholder="Your Experience"
          className="p-3 border rounded-md"
        />

        {/* Read-only Name */}
        <input
          type="text"
          value={userName}
          readOnly
          className="p-3 border rounded-md bg-gray-100 text-gray-500 cursor-not-allowed"
        />

        {/* Read-only Email */}
        <input
          type="email"
          value={userEmail}
          readOnly
          className="p-3 border rounded-md bg-gray-100 text-gray-500 cursor-not-allowed"
        />

        {/* Description (Full width) */}
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          placeholder="Description"
          className="md:col-span-2 p-3 border rounded-md"
        ></textarea>

        <button
          type="submit"
          className="md:col-span-2 bg-green-600 text-white py-3 rounded-md hover:bg-green-700"
        >
          Update Tip
        </button>
      </form>
    </div>
  );
};

export default EditPage;
