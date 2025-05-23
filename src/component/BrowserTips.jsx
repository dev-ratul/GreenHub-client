import React from "react";
import Navber from "./Navber";
import { useLoaderData } from "react-router";
import { WiDayHail } from "react-icons/wi";
import TipsPage from "../pages/TipsPage";

const BrowserTips = () => {
  const data = useLoaderData();
  // console.log(data)
  return (
    <div>
      <header>
        <Navber></Navber>
      </header>
      <main className="max-w-[90%] mx-auto my-5">
        {/* Stylish Header Section */}
        <div className="text-center p-10 rounded-xl bg-gradient-to-r from-lime-100 via-green-50 to-lime-100 shadow-inner border border-lime-300 mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <WiDayHail className="text-green-600 text-4xl animate-spin-slow" />
            <h2 className="text-4xl font-extrabold text-green-800 drop-shadow-sm tracking-tight">
              Public Gardening Tips 💡
            </h2>
          </div>
          <p className="text-gray-600 text-sm italic">
            Unlock nature’s secrets — one tip at a time 🌱
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {/* Card List */}
          {data.map((tips) => (
            <TipsPage tips={tips} key={tips._id} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default BrowserTips;
