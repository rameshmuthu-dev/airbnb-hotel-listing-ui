import React from "react";
import hotelsData from "./data/hotelsData";
import HotelCard from "./components/HotelCard";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Airbnb Style Hotel Listings
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {hotelsData.map((hotel) => (
          <HotelCard
            key={hotel.id}
            title={hotel.title}
            location={hotel.location}
            price={hotel.price}
            rating={hotel.rating}
            image={hotel.image}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
