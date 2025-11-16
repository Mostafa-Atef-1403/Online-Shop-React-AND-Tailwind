const ProductCard = ({ product }) => {
  return (
    <div data-aos="fade-up" data-aos-duration={product.aosDelay}>
      {/* product Image */}
      <div className="group relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-[180px] w-[260px] object-cover rounded-md"
        />
        {/* product purchase */}
        <div
          className="absolute top-0 left-0
          h-[180px] w-[260px] backdrop-blur-sm
          flex justify-center items-center
          rounded-md opacity-0 group-hover:opacity-100"
        >
          <button className="bg-primary text-white p-1 rounded-lg">
            Add To Cart
          </button>
        </div>
      </div>

      {/* product info */}
      <div className="mb-7">
        <h1 className="font-semibold">{product.name}</h1>
        <p className="font-extrabold">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
