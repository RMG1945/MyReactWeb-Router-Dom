import React from 'react'
import CardAboutData from './CardAboutData';

const About = () => {
  return (
    <div className="bg-[#5b82ad] min-h-screen p-6">

      <h1 className="text-center text-4xl font-bold text-[#233d6e] mb-2">
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">

        {CardAboutData.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition w-64 text-center"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover rounded-lg"
            />

            <h2 className="text-xl font-bold text-[#6b3e2e] mt-3">
              {item.name}
            </h2>

            <p className="text-gray-600 text-sm mt-1">
              {item.description}
            </p>

            <p className="text-[#c25d34] font-bold mt-2">
              {item.price}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default About
