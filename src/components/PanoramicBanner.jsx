const PanoramicBanner = ({ bgImg, title, description }) => {
  return (
    <section className="relative w-full h-[20rem]">
      <div
        className={"absolute inset-0 bg-cover bg-no-repeat bg-center -z-30"}
        style={{
          backgroundImage: `url(${bgImg})`,
        }}
      >
        <div className="container h-full">
          <div className="h-full flex items-center justify-center">
            <div className="space-y-2 text-white text-center">
              <h3 className="w-full text-2xl font-bold">{title}</h3>
              <p className="w-full text-md">{description}</p>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/30 -z-20"></div>
      </div>
    </section>
  );
};

export default PanoramicBanner;
