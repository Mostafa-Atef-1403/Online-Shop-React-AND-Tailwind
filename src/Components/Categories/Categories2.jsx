import Image1 from "../../assets/category/gaming.png";
import Image2 from "../../assets/category/vr.png";
import Image3 from "../../assets/category/speaker.png";
import Btn from "../Common/Btn";

const Categories2 = () => {
  return (
    <div className="py-8">
      <div className="container">
        <div className="overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-8 ">
          {/* first column */}
          <div
            className="
            sm:col-span-2 lg:col-span-1
            py-10 pl-5 bg-gradient-to-r from-gray-400 to-gray-100 text-white
            rounded-3xl relative h-[320px] flex items-end
          "
          >
            <div>
              {/* column text */}
              <div className="mb-4">
                <p className="mb-[2px] text-gray-900">Enjoy</p>
                <p className="text-2xl font-semibold mb-[2px] text-gray-700">
                  With
                </p>
                <p
                  className="mb-4 text-4xl xl:text-5xl
                  font-bold text-gray-900 opacity-30"
                >
                  Consoles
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
              className="w-[240px] max-[600px]:w-[150px] absolute right-0 bottom-5 
              "
            />
          </div>
          {/* second column */}
          <div
            className="py-10 pl-5 bg-gradient-to-br
            from-brandGreen/70 to-brandYellow text-white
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
                  VR
                </p>
                <Btn
                  text={"Browse More"}
                  BgColor={"bg-white"}
                  textColor={"text-green-500"}
                />
              </div>
            </div>
            <img
              src={Image2}
              alt="item2"
              className="w-[200px] absolute -right-4 bottom-0
              "
            />
          </div>
          {/* third column */}
          <div
            className="
            py-10 pl-5 bg-gradient-to-br
            from-brandBlue/90 to-white text-white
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
                  Speakers
                </p>
                <Btn
                  text={"Browse More"}
                  BgColor={"bg-white"}
                  textColor={"text-blue-500"}
                />
              </div>
            </div>
            <img
              src={Image3}
              alt="item3"
              className="w-[200px] absolute top-0 right-0 
              "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories2;
