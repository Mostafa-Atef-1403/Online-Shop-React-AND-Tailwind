import br1 from "../../assets/brand/br-1.png";
import br2 from "../../assets/brand/br-2.png";
import br3 from "../../assets/brand/br-3.png";
import br4 from "../../assets/brand/br-4.png";
import br5 from "../../assets/brand/br-5.png";

const Parteners = () => {
  const parteners = [
    {
      id: 1,
      IMG: br1,
    },
    {
      id: 2,
      IMG: br2,
    },
    {
      id: 3,
      IMG: br3,
    },
    {
      id: 4,
      IMG: br4,
    },
    {
      id: 5,
      IMG: br5,
    },
  ];

  return (
    <div className="container bg-gray-400/50 dark:bg-gray-700 h-[150px]">
      <div
        data-aos="fade-right"
        data-aos-offset="300"
        className="p-2 flex items-center justify-around gap-4 flex-wrap h-full"
      >
        {parteners.map((brand) => (
          <div key={brand.id}>
            <img src={brand.IMG} className="w-[80px] dark:invert" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Parteners;
