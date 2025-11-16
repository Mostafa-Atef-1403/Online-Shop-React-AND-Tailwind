import Btn from "../Common/Btn";

const Banner = ({ data }) => {
  return (
    <div className="min-h-[550px] py-12">
      <div className={`container`}>
        <div
          style={{ background: data.BgColor }}
          className={`grid grid-cols-1
          md:grid-cols-3 gap-6 text-white items-center
          rounded-3xl`}
        >
          {/* first column */}
          <div className="p-6 sm:p-8">
            <p data-aos="slide-right" className="text-sm">
              {data.discount} OFF
            </p>
            <h1
              data-aos="zoom-out"
              className="uppercase text-5xl lg:text-7xl font-extrabold"
            >
              {data.mainTitle}
            </h1>
            <p data-aos="fade-up">{data.date}</p>
          </div>
          {/* second column */}
          <div
            data-aos="zoom-in"
            className="h-full flex items-center justify-center"
          >
            <img
              src={data.IMG}
              alt={data.desc}
              className="scale-125 w-[250px] sm:w-[340px] drop-shadow-2xl object-cover"
            />
          </div>
          {/* third column */}
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
            <p data-aos="zoom-out" className="font-bold text-xl">
              {data.subTitle1}
            </p>
            <h1
              data-aos="fade-up"
              className="font-bold text-3xl sm:text-5xl tracking-wider leading-5"
            >
              {data.subTitle2}
            </h1>
            <p data-aos="fade-up" className="tracking-wider leading-5">
              {data.desc}
            </p>
            <div data-aos="fade-up" data-aos-offset="0">
              <button
                style={{ color: data.BgColor }}
                className={`bg-white p-2 rounded-xl hover:scale-105 duration-200`}
              >
                Purchase Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
