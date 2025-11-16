const Heading = ({ title, subTitle }) => {
  return (
    <div
      data-aos="fade-right"
      className="text-center mb-10 max-w-[600px] mx-auto space-y-2"
    >
      <h1 className="text-3xl lg:text-4xl font-bold">{title}</h1>
      <p className="text-gray-400">{subTitle}</p>
    </div>
  );
};

export default Heading;
