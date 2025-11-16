import Heading from "../Common/Heading";
import ProductCard from "./ProductCard";

import productsData from "../../Data/ProductsData"; // ==> [ {}, {}, {}, {} ]

const Products = () => {
  return (
    <div>
      <div className="container">
        {/* Header Section */}
        <Heading title={"Our Products"} subTitle={"Explore Our Products."} />

        {/* Products Section */}
        <div className="mb-10">
          <div className="grid justify-items-center grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {productsData.map((obj) => (
              <ProductCard product={obj} key={obj.id} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
