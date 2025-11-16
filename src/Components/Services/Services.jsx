const Services = () => {
  return (
    <div data-aos="fade-right" className="mt-5">
      <div className="container">
        {/* grid container */}
        <div className="rounded-md bg-gray-200 dark:bg-gray-800 p-2 grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1">
          <div className="dark:hover:bg-gray-700 hover:bg-white p-4 rounded-md flex gap-4 items-center max-[430px]:flex-col duration-300">
            <i className="bi bi-truck text-primary text-4xl"></i>
            <div className="max-[430px]:flex max-[430px]:flex-col max-[430px]:items-center ">
              <h1 className="text-2xl font-semibold mb-2">Fast Delivery</h1>
              <p className="text-gray-700 dark:text-gray-200 italic">
                We Make Sure To Deliver Fast.
              </p>
            </div>
          </div>

          <div className="dark:hover:bg-gray-700 hover:bg-white p-4 rounded-md flex gap-4 items-center max-[430px]:flex-col duration-300">
            <i class="bi bi-bag-check-fill text-primary text-4xl"></i>
            <div className="max-[430px]:flex max-[430px]:flex-col max-[430px]:items-center ">
              <h1 className="text-2xl font-semibold mb-2">Secure Delivery</h1>
              <p className="text-gray-700 dark:text-gray-200 italic">
                We Make Sure It Gets To You Safe.
              </p>
            </div>
          </div>

          <div className="dark:hover:bg-gray-700 hover:bg-white p-4 rounded-md flex gap-4 items-center max-[430px]:flex-col duration-300">
            <i className="bi bi-headphones text-primary text-4xl"></i>
            <div className="max-[430px]:flex max-[430px]:flex-col max-[430px]:items-center ">
              <h1 className="text-2xl font-semibold mb-2">High Quality</h1>
              <p className="text-gray-700 dark:text-gray-200 italic">
                We Have the Best Products.
              </p>
            </div>
          </div>

          <div className="dark:hover:bg-gray-700 hover:bg-white p-4 rounded-md flex gap-4 items-center max-[430px]:flex-col duration-300">
            <i className="bi bi-wallet text-primary text-4xl"></i>
            <div className="max-[430px]:flex max-[430px]:flex-col max-[430px]:items-center ">
              <h1 className="text-2xl font-semibold mb-2">Free Shipping</h1>
              <p className="text-gray-700 dark:text-gray-200 italic">
                Free Shipping on Your First 3 Orders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
