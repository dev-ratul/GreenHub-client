import { Link } from 'lucide-react';
import React from 'react';
import { FiEdit, FiTrash } from 'react-icons/fi';
import { NavLink } from 'react-router';

const MyTipsPage = ({ myTips }) => {
  const {
    _id,
    title,
    plantType,
    difficulty,
    description,
    imageUrl,
    category,
    status,
    age,
    gender,
    experience,
    userEmail,
    userName,
  } = myTips;
  

  return (
    <div className="w-full p-4">
      <div className="bg-white w-full rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row relative">
        {/* Image */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt={title}
            className="w-full md:w-1/3 h-60 md:h-auto object-cover"
          />
        )}

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-green-700">{title}</h2>
          <p className="text-gray-600 text-sm">{description}</p>

          <div className="grid grid-cols-2 gap-2 text-sm mt-2 text-black">
            <p><span className="font-semibold ">Plant Type:</span> {plantType}</p>
            <p><span className="font-semibold">Difficulty:</span> {difficulty}</p>
            <p><span className="font-semibold">Category:</span> {category}</p>
            <p><span className="font-semibold">Status:</span> {status}</p>
            <p><span className="font-semibold">Age:</span> {age}</p>
            <p><span className="font-semibold">Gender:</span> {gender}</p>
            <p><span className="font-semibold">Experience:</span> {experience}</p>
            <p><span className="font-semibold">User:</span> {userName} ({userEmail})</p>
          </div>
        </div>

        {/* Action buttons */}
        <div  className="absolute  top-4 right-4 flex gap-3 text-xl text-gray-600">
          <NavLink to={`/edit/${_id}`}  className="hover:text-green-600 transition btn">
            <FiEdit />
          </NavLink>
          <NavLink  className="hover:text-red-600 transition btn">
            <FiTrash />
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default MyTipsPage;
