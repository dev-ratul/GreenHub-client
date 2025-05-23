import React from "react";

const TipsPage = ({ tips }) => {
  const {
    _id,
    title,
    // plantType,
    // difficulty,
    // description,
    imageUrl,
    // category,
    // category,
    // status,
    // userEmail,
    // userName,
  } = tips;
  return (
    <div>
      <div>
        <div class="card w-96 bg-base-100 shadow-xl border border-green-300">
          <figure>
            <img
              src={imageUrl}
              alt="Plant Lover"
              class="h-56 w-full object-cover"
            />
          </figure>
          <div class="card-body items-center text-center">
            <h2 class="card-title text-green-700 text-2xl font-extrabold">
              Ratul the Gardener
            </h2>
            <p class="text-gray-600">
              Expert in Organic Farming & Urban Gardening 🌿
            </p>
            <div class="badge badge-success mt-2">🌱 Verified Planter</div>
            <div class="card-actions justify-end mt-4">
              <button class="btn btn-success text-white">Hire Me</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipsPage;
