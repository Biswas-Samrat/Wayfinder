import { Link } from "react-router-dom";
import clsx from "clsx";

const buttonStyles = {
  primary: "bg-[#0B1F33] text-[#F5F1E8] hover:bg-[#081421]",
  secondary: "border border-[#C9A35A] text-[#0B1F33] hover:bg-[#F5F1E8]",
  ghost: "text-[#0B1F33] hover:bg-[#F5F1E8]",
};

function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const classes = clsx(
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 shadow-sm",
    buttonStyles[variant],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
