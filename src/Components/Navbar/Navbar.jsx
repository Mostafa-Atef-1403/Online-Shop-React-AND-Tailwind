import { useState } from "react";
import DarkMode from "./DarkMode";

const Navbar = ({ togglePopup }) => {
  const menuLinks = [
    {
      id: 1,
      name: "Home",
      link: "#home",
    },
    {
      id: 2,
      name: "Shop",
      link: "#shop",
    },
    {
      id: 3,
      name: "About",
      link: "#about",
    },
    {
      id: 4,
      name: "Blogs",
      link: "#blog",
    },
  ];

  // dropdown links
  const dropDownLinks = [
    {
      id: 1,
      name: "Trending Products",
      link: "/#",
    },
    {
      id: 2,
      name: "Best Selling",
      link: "/#",
    },
    {
      id: 3,
      name: "Top Rated",
      link: "/#",
    },
  ];

  return (
    <div className="bg-white dark:bg-grey-900 dark:text-gray-400 duration-200 dark:bg-gray-900 relative z-40">
      <div className="py-4">
        <div className="container flex justify-between items-center">
          {/* logo and nav links */}
          <div className="flex items-center gap-4">
            {/* logo */}
            <a
              href="#"
              className="font-semibold text-2xl uppercase sm:text-3xl -tracking-widest text-primary"
            >
              Mo Shop
            </a>

            {/* menu */}
            <div className="hidden lg:block">
              <ul className="flex items-center gap-4">
                {menuLinks.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className="inline-block px-4 font-semibold text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white duration-200"
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
                {/* dropdown */}
                <li className="cursor-pointer relative group">
                  <a
                    href=""
                    className="group py-2 flex items-center gap-[5px] font-semibold text-gray-500 hover:text-black  dark:text-gray-400 dark:hover:text-white duration-200"
                  >
                    Quick Links
                    <span>
                      <i class="bi bi-caret-up-fill inline-block group-hover:rotate-180 duration-200"></i>
                    </span>
                  </a>

                  {/* dropdown links */}
                  <div
                    className="absolute z-[999] w-[200px] shadow-lg hidden group-hover:block
                  dark:group-hover:bg-gray-800 duration-200
                  rounded-md
                  "
                  >
                    <ul className="space-y-2 p-2">
                      {dropDownLinks.map((data, index) => (
                        <li
                          className="p-[7px] hover:bg-primary/20 font-semibold
                        rounded-md text-gray-500 hover:text-black
                        dark:text-gray-400 dark:hover:text-white duration-200"
                        >
                          <a href={data.link} className="">
                            {data.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* navbar tools section */}
          <div className="flex justify-between items-center gap-4">
            {/* search bar */}
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search An Item..."
                className="search-bar"
              />
              <i
                className="bi bi-search
                text-xl text-gray-600 dark:text-gray-400 cursor-pointer group-hover:text-primary absolute right-0.5 translate-y-0.5 group-hover:text-pretty duration-200 group-hover:translate-x-[-10px]"
              ></i>
            </div>

            {/* shopping cart button */}
            <button className="relative p3" onClick={togglePopup}>
              <i class="bi bi-cart text-2xl text-gray-600 dark:text-gray-400 hover:text-primary"></i>

              <div className="text-white text-xs bg-red-500 w-4 h-4 absolute top-[-3px] right-[-8px] rounded-full flex items-center justify-center">
                4
              </div>
            </button>

            {/* toggle theme */}
            <div className="">
              <DarkMode />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
