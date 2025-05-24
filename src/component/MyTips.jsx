import React, { use } from "react";
import { useLoaderData } from "react-router";
import { AuthContex } from "../Provider/AuthProvider";
import Navber from "./Navber";
import { WiDayHail } from "react-icons/wi";
import MyTipsPage from "../pages/MyTipsPage";

const MyTips = () => {
  const { user } = use(AuthContex);

  const data = useLoaderData();

  const newData = data.filter((item) => item.userEmail === user.email);

  // console.log(newData);

  return (
    <div>
      <header>
        <Navber></Navber>
      </header>
      <main className="max-w-[90%] mx-auto">
        {/* Stylish Header Section */}
        <div className="text-center p-10 my-5 rounded-xl bg-gradient-to-r from-lime-100 via-green-50 to-lime-100 shadow-inner border border-lime-300 mb-8">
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

        <div>
            {
                newData.map(myTips=> <MyTipsPage key={myTips._id} myTips={myTips}></MyTipsPage>)
            }
        </div>
      </main>
    </div>
  );
};

export default MyTips;
