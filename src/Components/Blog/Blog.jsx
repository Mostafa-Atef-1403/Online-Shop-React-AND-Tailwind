import Heading from "../Common/Heading";

// blog imgs
import blog1 from "../../assets/blogs/blog-1.jpg";
import blog2 from "../../assets/blogs/blog-2.jpg";
import blog3 from "../../assets/blogs/blog-3.jpg";

const Blog = () => {
  // cards data
  const blogCards = [
    {
      id: 1,
      IMG: blog1,
      title: "How to choose perfect smartwatch",
      pulished: "Jan 20, 2024 by Me",
      desc: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, iste
      sunt magnam optio eos atque. Quod provident, dolorem veritatis eveniet,
      fugiat excepturi amet et asperiores perferendis reiciendis suscipit ab
      dolorum?`,
    },
    {
      id: 2,
      IMG: blog2,
      title: "How to choose perfect gadget",
      pulished: "Jan 20, 2024 by Also Me",
      desc: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, iste
      sunt magnam optio eos atque. Quod provident, dolorem veritatis eveniet,
      fugiat excepturi amet et asperiores perferendis reiciendis suscipit ab
      dolorum?`,
    },
    {
      id: 3,
      IMG: blog3,
      title: "How to choose perfect VR headset",
      pulished: "Jan 20, 2024 by Mostafa",
      desc: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, iste
      sunt magnam optio eos atque. Quod provident, dolorem veritatis eveniet,
      fugiat excepturi amet et asperiores perferendis reiciendis suscipit ab
      dolorum?`,
    },
  ];

  return (
    <div className="my-12">
      <div className="container">
        {/* Heading */}
        <Heading title={"Recent News"} subTitle={"Explore Our Blogs."} />

        {/* Blogs Grid section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-8 md:gap-7 sm:gap-4 justify-items-center">
          {/* blog card */}
          {blogCards.map((blog) => (
            <div data-aos="fade-up" key={blog.id} className="dark:bg-gray-800">
              {/* blog poster */}
              <div className="rounded-lg overflow-hidden">
                <img
                  src={blog.IMG}
                  alt={blog.title}
                  className="w-full h-[200px] object-cover hover:scale-110 duration-300"
                />
              </div>

              {/* blog content */}
              <div className="p-2">
                <p className="my-3 text-xs text-gray-700 dark:text-gray-400">
                  {blog.pulished}
                </p>
                <p className="my-3 font-bold">{blog.title}</p>
                <p className="my-3 text-gray-700 dark:text-gray-400 line-clamp-3">
                  {blog.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
