import Btn from "../Common/Btn";

const Footer = () => {
  /*
    github <i class="bi bi-github"></i>

    insta <i class="bi bi-instagram"></i>
    facebook <i class="bi bi-facebook"></i>
    linkedin <i class="bi bi-linkedin"></i>
   */
  return (
    <div data-aos="fade-up" className="dark:bg-gray-900">
      <div className="container">
        <div className="grid md:grid-cols-3 pb-20 pt-5">
          {/* Main detailes */}
          <div className="py-8 px-4">
            <a
              href="#"
              className="font-semibold text-2xl uppercase sm:text-3xl -tracking-widest text-primary"
            >
              Mo Shop
            </a>

            <p className="lg:pr-24 pt-4 text-gray-600">
              Este mundo solo puede recordarme lo que no tengo, lo que nunca
              podré tener, lo que no tengo por mucho tiempo.
            </p>
            <p className="text-gray-600 my-4">
              Lighten your mood—but not your wallet!
            </p>

            <a
              href="https://github.com/Mostafa-Atef-1403"
              target="_blank"
              className="inline-block bg-primary text-white
              hover:scale-105 duration-200 py-2 px-8
              rounded-full"
            >
              Visit My Projects Gallary <i className="bi bi-github"></i>
            </a>
          </div>
          {/* Footer Links */}
          <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10 gap-5">
            {/* important links */}
            <div className="space-y-[20px]">
              <h1 className="font-bold text-xl">Important Links</h1>

              <ul className="space-y-[20px]">
                <li className="text-gray-500 text-lg hover:font-semibold hover:text-black duration-200 dark:hover:text-white">
                  Home
                </li>
                <li className="text-gray-500 text-lg hover:font-semibold hover:text-black duration-200 dark:hover:text-white">
                  About
                </li>
                <li className="text-gray-500 text-lg hover:font-semibold hover:text-black duration-200 dark:hover:text-white">
                  Contact
                </li>
                <li className="text-gray-500 text-lg hover:font-semibold hover:text-black duration-200 dark:hover:text-white">
                  Blog
                </li>
              </ul>
            </div>
            {/* Quick links */}
            <div className="space-y-[20px]">
              <h1 className="font-bold text-xl">Quick Links</h1>

              <ul className="space-y-[20px]">
                <li className="text-gray-500 text-lg hover:font-semibold hover:text-black duration-200 dark:hover:text-white">
                  Trending
                </li>
                <li className="text-gray-500 text-lg hover:font-semibold hover:text-black duration-200 dark:hover:text-white">
                  Best
                </li>
                <li className="text-gray-500 text-lg hover:font-semibold hover:text-black duration-200 dark:hover:text-white">
                  Top Rated
                </li>
              </ul>
            </div>
            {/* Social links */}
            <div className="space-y-[20px]">
              <h1 className="font-bold text-xl">Contact Me</h1>
              <p>
                <span className="mr-1 text-2xl">
                  <i className="bi bi-geo-alt-fill"></i>
                </span>{" "}
                Tanta, Egypt
              </p>

              <p>
                <span className="mr-1 text-2xl">
                  <i className="bi bi-telephone-outbound"></i>
                </span>{" "}
                +20 1234567890
              </p>
              {/* social links */}
              <div className="duration-200">
                <a href="" className="hover:text-[#E1306C]">
                  <i className="bi bi-instagram text-3xl mr-5"></i>
                </a>
                <a href="" className=" hover:text-[#4267B2]">
                  {" "}
                  <i className="bi bi-facebook text-3xl mr-5"></i>
                </a>
                <a href="" className="hover:text-[#0077B5] ">
                  <i className="bi bi-linkedin hover:text-[#0077B5] text-3xl mr-5"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
