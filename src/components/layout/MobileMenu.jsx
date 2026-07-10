import { Link } from "react-router-dom";

function MobileMenu({ links, onClose }) {
  return (
    <div className="rounded-[1.5rem] border border-[#E3D8B8] bg-[#F8F3EA] p-4">
      <div className="flex flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            className="rounded-xl px-3 py-2 text-sm font-medium text-[#0B1F33]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MobileMenu;
