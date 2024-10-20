import { cn } from "@/lib/utils"; // Assuming you have a utility function for class names
import clsx from "clsx";

interface NavBarProps {
  className?: string;
  navItems: string[];
}

let isActive: boolean = false;

function NavBar({ className, navItems }: NavBarProps) {
  return (
    <nav className={cn("flex items-center justify-between pl-12", className)}>
      {navItems.map((item, index) => (
        <a
          key={index}
          href="#"
          className={clsx(
            "relative px-5 py-2 transition-colors duration-200",
            isActive
              ? "bg-[#201f21] text-white"
              : "text-gray-400 hover:text-white",
            "group" // Add this class for hover effects
          )}
        >
          {item}
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white transform scale-x-0 transition-transform duration-200 group-hover:scale-x-100"></span>
        </a>
      ))}
    </nav>
  );
}

export default NavBar;
