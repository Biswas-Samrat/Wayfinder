import clsx from "clsx";

function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={clsx(
        "rounded-[1.5rem] border border-[#E3D8B8] bg-white/80 p-6 shadow-[0_18px_50px_-24px_rgba(11,31,51,0.35)] backdrop-blur",
        hover && "transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default Card;
