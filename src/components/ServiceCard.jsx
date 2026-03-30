import React from "react";

const ServiceCard = ({ service }) => {
  return (
    <>
      <div className="w-full h-full cursor-pointer overflow-hidden relative transition-all duration-500 hover:translate-y-2 bg-white rounded-lg shadow-md flex flex-col lg:flex-row justify-evenly gap-2 p-6 before:absolute before:w-full hover:before:top-0 hover:before:left-0 before:duration-500 before:-top-1 before:-left-1 before:h-1 before:bg-sky-200">
        <svg
          className="stroke-sky-200 shrink-0"
          height="40"
          preserveAspectRatio="xMidYMid meet"
          viewBox="0 0 100 100"
          width="40"
          x="0"
          xmlns="http://www.w3.org/2000/svg"
          y="0"
        >
          <path
            d="M17.9,60.7A14.3,14.3,0,0,0,32.2,75H64.3a17.9,17.9,0,0,0,0-35.7h-.4a17.8,17.8,0,0,0-35.3,3.6,17.2,17.2,0,0,0,.4,3.9A14.3,14.3,0,0,0,17.9,60.7Z"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="8"
          ></path>
        </svg>
        <div className="mt-2">
          <h3 className="text-xl font-bold mb-2">{service?.title}</h3>
          <p className="">{service?.description}</p>
        </div>
      </div>
    </>
  );
};

export default ServiceCard;
