const Btn = ({ text, icon, BgColor, textColor, handler }) => {
  return (
    <button
      className={`
    ${BgColor} ${textColor} cursor-pointer
    hover:scale-105 duration-200 py-2 px-8
    rounded-full relative z-10
    `}
    >
      {text} {icon}
    </button>
  );
};

export default Btn;
