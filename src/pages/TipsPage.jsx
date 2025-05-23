import React from "react";
import { Link } from "react-router";

const TipsPage = ({ tips }) => {
  const {
    _id,
    title,
    // plantType,
    // difficulty,
    description,
    imageUrl,
    category,
    status,
    // userEmail,
    // userName,
  } = tips;
  return (
    <div>
      <div className="card w-96 h-[420px] bg-white shadow-2xl border border-lime-300 rounded-3xl overflow-hidden transition-transform duration-500 hover:scale-105 hover:shadow-green-500 flex flex-col">
  <figure className="relative">
    <img
      src={imageUrl}
      alt="Garden Master"
      className="h-60 w-full object-cover brightness-95"
    />
    <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md animate-bounce">
      🌱 {status}
    </div>
  </figure>

  <div className="card-body flex-grow flex flex-col justify-between p-6 text-center bg-gradient-to-br from-lime-50 to-green-100">
    <div>
      <h2 className="text-2xl font-extrabold text-green-800 mb-2 tracking-tight line-clamp-2">
        {title}
      </h2>

      <div className="mt-3">
        <span className="inline-block bg-emerald-200 text-green-900 text-xs font-medium px-4 py-1 rounded-full shadow-inner">
          🌼 Category: {category}
        </span>
      </div>
    </div>

    <div className="card-actions mt-6 justify-center">
      <Link
        to={`/tips-detail-page/${_id}`}
        className="btn px-6 py-2 bg-gradient-to-r from-green-400 to-lime-500 hover:from-lime-500 hover:to-green-400 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-all duration-300"
      >
        🌿 See More
      </Link>
    </div>
  </div>
</div>

    </div>
  );
};

export default TipsPage;
