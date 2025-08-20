import React, { useEffect, useState } from "react";
import { useLoaderData, useParams, useNavigate } from "react-router";
import { IoArrowBackCircleSharp } from "react-icons/io5";
import { FaHeart } from "react-icons/fa"; // Like icon

const TipsDetailPage = () => {
  const [user, setUser] = useState({});
  const [likes, setLikes] = useState(0); // Like count
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    category,
    description,
    difficulty,
    imageUrl,
    plantType,
    status,
    title,
    userName,
    userEmail,
  } = user;

  useEffect(() => {
    const mainData = data.find((newData) => newData._id == id);
    setUser(mainData);
  }, [data, id]);

  const handleLike = () => {
    setLikes((prev) => prev + 1);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-green-700 font-semibold hover:text-green-900 mb-6"
      >
        <IoArrowBackCircleSharp className="text-3xl" />
        Back
      </button>

      {/* Image & Title */}
      <div className="rounded-3xl overflow-hidden shadow-xl mb-10">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-80 object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="bg-gradient-to-br from-lime-50 to-green-100 p-8 rounded-2xl shadow-xl space-y-6">
        <h1 className="text-4xl font-extrabold text-green-800 tracking-tight text-center">
          {title}
        </h1>

        <div className="flex flex-wrap gap-4 justify-center items-center">
          <span className="bg-green-200 text-green-800 font-medium text-sm px-4 py-1 rounded-full">
            🌿 Category: {category}
          </span>
          <span className="bg-emerald-100 text-green-900 font-medium text-sm px-4 py-1 rounded-full">
            🧬 Plant Type: {plantType}
          </span>
          <span className="bg-green-300 text-white font-medium text-sm px-4 py-1 rounded-full">
            💪 Difficulty: {difficulty}
          </span>
          <span className="bg-green-600 text-white font-bold text-sm px-4 py-1 rounded-full animate-pulse">
            🌱 Status: {status}
          </span>
        </div>

        {/* Like Button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={handleLike}
            className="flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full hover:bg-pink-200 transition font-semibold"
          >
            <FaHeart className="text-pink-600" />
            Like ({likes})
          </button>
        </div>

        <p className="text-gray-700 leading-relaxed text-lg text-justify">
          {description}
        </p>

        <div className="bg-white border border-lime-200 p-4 rounded-xl text-center shadow-sm">
          <p className="text-sm text-gray-500">Posted by:</p>
          <h3 className="font-bold text-green-800">{userName}</h3>
          <p className="text-xs text-gray-600">{userEmail}</p>
        </div>
      </div>
    </div>
  );
};

export default TipsDetailPage;
