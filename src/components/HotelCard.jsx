import React from "react";

const HotelCard = ({ title, location, price, rating, image }) => {
  return (
    <div
      className="rounded-2xl shadow-md overflow-hidden bg-white 
      transition-transform duration-300 hover:scale-105 cursor-pointer"
    >
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">{title}</h2>
          <span className="flex items-center">
            ⭐ <span className="ml-1 font-medium">{rating}</span>
          </span>
        </div>

        <p className="text-gray-600 text-sm mt-1">{location}</p>
        <p className="font-semibold mt-2">
          ₹{price}
          <span className="font-light text-gray-500"> / night</span>
        </p>
      </div>
    </div>
  );
};

export default HotelCard;
