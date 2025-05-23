import React from "react";

const AllTips = ({ tips }) => {
  const {
    userName,
    status,
    age,
    experience,
    gender,
    title,
    plantType,
    difficulty,
    description,
    imageUrl,
    category
  } = tips;

  return (
    <div className="relative w-full max-w-md mx-auto bg-white/70 backdrop-blur-lg border border-green-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
      
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={imageUrl || "https://source.unsplash.com/featured/?plant,garden"}
          alt={plantType}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-semibold ${status === "Public" ? "bg-green-600 text-white" : "bg-gray-600 text-white"}`}>
          {status}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h2 className="text-xl font-extrabold text-green-800 leading-tight">
          {title}
        </h2>

        <p className="text-xs text-gray-600">
          <span className="font-medium">By:</span> {userName}
        </p>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-1 rounded bg-green-100 text-green-800 font-semibold">🌱 {plantType}</span>
          <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 font-semibold">⚙️ {difficulty}</span>
          <span className="px-2 py-1 rounded bg-blue-100 text-blue-800 font-semibold">📁 {category}</span>
        </div>

        <p className="text-sm text-gray-700 line-clamp-3">
          {description}
        </p>

        <div className="flex justify-between text-xs text-gray-500 mt-3">
          <span>🧑 {gender}</span>
          <span>🎂 {age} yrs</span>
          <span>📅 {experience} yrs exp</span>
        </div>
      </div>
    </div>
  );
};

export default AllTips;
