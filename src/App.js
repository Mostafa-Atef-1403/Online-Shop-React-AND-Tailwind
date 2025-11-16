import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Categories from "./Components/Categories/Categories";
import Categories2 from "./Components/Categories/Categories2";
import Banner from "./Components/Banner/Banner";
import Products from "./Components/Products/Products";
import Services from "./Components/Services/Services";
import Blog from "./Components/Blog/Blog";
import Parteners from "./Components/Parteners/Parteners";
import Footer from "./Components/Footer/Footer";

// Banners Imgs
import BannerImg_1 from "./assets/hero/headphone.png";
import BannerImg_2 from "./assets/category/smartwatch2-removebg-preview.png";

import { useEffect, useState } from "react";

// Import the AoS animations
import Aos from "aos";
import "aos/dist/aos.css";

function App() {
  // Banners Data
  const firstBanner = {
    discount: "30%",
    mainTitle: "Fine Smile",
    date: "10 Jan to 28 Jan",
    IMG: BannerImg_1,
    subTitle1: "Air Solo Bass",
    subTitle2: "Winter Sale",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    BgColor: "#f42c37",
  };

  const secondBanner = {
    discount: "30%",
    mainTitle: "Happy Hours",
    date: "14 Jan to 26 Jan",
    IMG: BannerImg_2,
    subTitle1: "Smart Watch",
    subTitle2: "Winter Sale",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    BgColor: "#2dcc6f",
  };

  // popup state
  const [showPopup, setShowPopup] = useState(true);

  // applying the AoS
  useEffect(() => {
    Aos.init({
      duration: 500,
      easing: "ease-in",
      delay: 200,
      offset: 100,

      once: false,
      mirror: true,
      anchorPlacement: "top-bottom",
    });

    Aos.refresh();
  }, []);

  return (
    <div
      className="bg-white dark:bg-gray-900 dark:text-white
    duration-200 overflow-hidden relative"
    >
      {/* PoPup menu */}
      <div
        className={`fixed inset-0 bg-black/60 z-50 ${
          showPopup ? "hidden" : "flex"
        } items-center justify-center p-4`}
      >
        <form className="max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 w-full max-w-lg p-6 rounded-xl shadow-2xl relative">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Complete Your Order
          </h2>

          <div className="space-y-4">
            <div>
              <label className="font-semibold">First Name</label>
              <input
                type="text"
                className="w-full mt-1 p-2 border rounded-md outline-primary"
                placeholder="your first name..."
              />
            </div>

            <div>
              <label className="font-semibold">Last Name</label>
              <input
                type="text"
                className="w-full mt-1 p-2 border rounded-md outline-primary"
                placeholder="your last name..."
              />
            </div>

            <div>
              <label className="font-semibold">Address</label>
              <input
                type="text"
                className="w-full mt-1 p-2 border rounded-md outline-primary"
                placeholder="your address..."
              />
            </div>

            <div>
              <label className="font-semibold">Phone Number</label>
              <input
                type="text"
                className="w-full mt-1 p-2 border rounded-md outline-primary"
                placeholder="0123456789"
              />
            </div>

            <div>
              <label className="font-semibold">
                <span className="text-gray-500 text-xs">(Optional)</span> Second
                Phone
              </label>
              <input
                type="text"
                className="w-full mt-1 p-2 border rounded-md outline-primary"
                placeholder="extra number..."
              />
            </div>

            <div>
              <label className="font-semibold">
                <span className="text-gray-500 text-xs">(Optional)</span> Email
              </label>
              <input
                type="email"
                className="w-full mt-1 p-2 border rounded-md outline-primary"
                placeholder="example@gmail.com"
              />
            </div>
          </div>

          <button className="bg-primary text-white w-full py-2 rounded-full mt-7 hover:scale-105 duration-200">
            Submit
          </button>

          {/* cancel btn */}
          <button
            className="hover:scale-110 absolute top-2 left-2 font-extrabold text-4xl text-primary duration-200"
            onClick={(e) => {
              e.preventDefault();
              setShowPopup((prev) => !prev);
            }}
          >
            <i className="bi bi-cart-x"></i>
          </button>
        </form>
      </div>

      <Navbar
        togglePopup={(e) => {
          e.preventDefault();
          setShowPopup((prev) => !prev);
        }}
      />
      <Hero />
      <Categories />
      <Categories2 />
      <Services />
      {/* first banner */}
      <Banner data={firstBanner} />
      <Products />
      {/* second banner */}
      <Banner data={secondBanner} />
      <Blog />
      <Parteners />
      <Footer />
    </div>
  );
}

export default App;
