import React from "react";

const FeaturedGardenerUsers = ({ users }) => {
  const { _id, name, photo, bio, status } = users;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 p-4">
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src={photo}
            alt="Shoes"
            className="w-full md:h-60"
          />
        </figure>
        <div className="card-body">
          <div className="flex md:gap-20 items-center">
            <h2 className="card-title">{name}</h2>
            <p className="font-bold ">status: <span className="text-green-400">{status}</span></p>
          </div>
          <p>
            {bio}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeaturedGardenerUsers;
