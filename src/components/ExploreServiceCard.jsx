const ExploreServiceCard = ({service}) => {
  return (
    <>
      <div className="group hover:shadow-lg relative transform cursor-pointer overflow-hidden rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-900/5 transition-all duration-500 hover:scale-105 h-full">
        <span className="absolute -top-16 -right-16 z-0 h-32 w-32 transform rounded-full bg-gradient-to-r from-sky-100 to-blue-200 opacity-75 transition-all duration-500 group-hover:scale-[20]"></span>
        <div className="relative z-10 mx-auto max-w-md">
          <span className="grid h-12 w-12 transform place-items-center rounded-full bg-gradient-to-r from-sky-200 to-blue-300 transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-sky-300 group-hover:to-blue-400">
            <svg
              className="h-10 w-10 text-white transition-all"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                strokeLinejoin="round"
                strokeLinecap="round"
              ></path>
            </svg>
          </span>
          <div className="space-y-2 pt-4 text-gray-700 transition-all duration-500 group-hover:text-slate-800">
            <h3 className="text-xl font-semibold">{service?.title}</h3>
            <p className="">
              {service?.description}
            </p>
          </div>
          <div className="pt-4 text-lg font-semibold">
            <p>
              <span className="text-sky-500 transition-all duration-500 group-hover:text-blue-600">
                Explore →
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExploreServiceCard;
