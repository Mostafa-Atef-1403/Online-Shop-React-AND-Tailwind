import { useState, useEffect } from "react";

//
import darkModeBtn from "../../assets/website/dark-mode-button.png";
import lightModeBtn from "../../assets/website/light-mode-button.png";

const DarkMode = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // add , theme === "dark"; if needed
    document.documentElement.classList.toggle("dark");
  }, [theme]);

  return (
    <div>
      <img
        onClick={() =>
          theme === "light" ? setTheme("dark") : setTheme("light")
        }
        src={theme === "light" ? lightModeBtn : darkModeBtn}
        alt="mode"
        className={`cursor-pointer w-12`}
      />
    </div>
  );
};

export default DarkMode;
