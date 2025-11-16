import Image1 from "../../assets/category/earphone.png";
import Image2 from "../../assets/category/watch.png";
import Image3 from "../../assets/category/macbook.png";
import Btn from "../Common/Btn";

const Categories = () => {
  return (
    <div className="py-8">
      <div className="container">
        <div className="overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr] gap-8 ">
          {/* first column */}
          <div
            className="py-10 pl-5 bg-gradient-to-br
            from-black/90 to-black/70 text-white
            rounded-3xl relative h-[320px] flex items-end
          "
          >
            <div>
              {/* column text */}
              <div className="mb-4">
                <p className="mb-[2px] text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p
                  className="mb-4 text-4xl xl:text-5xl
                  font-bold opacity-20"
                >
                  Earphones
                </p>
                <Btn
                  text={"Browse More"}
                  BgColor={"bg-primary"}
                  textColor={"text-white"}
                />
              </div>
            </div>
            <img
              src={Image1}
              alt="item1"
              className="w-[320px] absolute bottom-0 
              "
            />
          </div>
          {/* second column */}
          <div
            className="py-10 pl-5 bg-gradient-to-br
            from-brandYellow/70 to-brandYellow text-white
            rounded-3xl relative h-[320px] flex items-end
          "
          >
            <div>
              {/* column text */}
              <div className="mb-4">
                <p className="mb-[2px] text-gray-700">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p
                  className="mb-4 text-4xl xl:text-5xl
                  font-bold opacity-60"
                >
                  Gadgets
                </p>
                <Btn
                  text={"Browse More"}
                  BgColor={"bg-white"}
                  textColor={"text-yellow-500"}
                />
              </div>
            </div>
            <img
              src={Image2}
              alt="item2"
              className="w-[320px] absolute -right-16 top-0
              "
            />
          </div>
          {/* third column */}
          <div
            className="
            sm:col-span-2 lg:col-span-1
            py-10 pl-5 bg-gradient-to-br
            from-primary to-brandYellow/70 text-white
            rounded-3xl relative h-[320px]  flex items-end
          "
          >
            <div>
              {/* column text */}
              <div className="mb-4">
                <p className="mb-[2px] text-gray-700">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px]">With</p>
                <p
                  className="mb-4 text-4xl xl:text-5xl
                  font-bold opacity-60"
                >
                  Laptops
                </p>
                <Btn
                  text={"Browse More"}
                  BgColor={"bg-white"}
                  textColor={"text-primary"}
                />
              </div>
            </div>
            <img
              src={Image3}
              alt="item3"
              className="w-[250px] max-[600px]:w-[200px] absolute top-1/2 -right-3 -translate-y-1/2
              "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
