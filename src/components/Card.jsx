import React from "react";

const Card = ({ title, description, price, image }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-5 hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">

      <img
        src={image}
        alt={title}
        className="h-48 w-full object-contain mb-4 rounded-xl"
      />

      <h2 className="text-lg font-bold mb-2">{title}</h2>

      <p className="text-gray-600 text-sm line-clamp-2 mb-3">
        {description}
      </p>

      <p className="text-green-600 font-semibold text-lg">
        ${price}
      </p>

    </div>
  );
};

export default Card;
