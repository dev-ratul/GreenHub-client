import React from "react";

const TandingTips = ({ tips }) => {
  console.log(tips);
  return (
    <div>
      <div  className="bg-green-100 p-4 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-black">{tips.title}</h3>
        <p className="text-gray-700">{tips.description}</p>
      </div>
    </div>
  );
};

export default TandingTips;
