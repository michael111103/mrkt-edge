import { cn } from "@/lib/utils"; // Assuming you have a utility function for class names
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { useEffect, useState } from "react";

interface NavBarProps {
  className?: string;
  navItems: string[];
}

let isActive: boolean = false;

function NavBar({ className, navItems }: NavBarProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 800);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleNavClick = (item: string) => {
    switch (item) {
      case "Features":
        const featuresSection = document.getElementById("features-section");
        if (featuresSection) {
          featuresSection.scrollIntoView({ behavior: "smooth" });
        }
        break;
      case "Partners":
        const partnersSection = document.getElementById("partners-section");
        if (partnersSection) {
          partnersSection.scrollIntoView({ behavior: "smooth" });
        }
        break;
      case "Pricing":
        const pricingSection = document.getElementById("pricing-section");
        if (pricingSection) {
          pricingSection.scrollIntoView({ behavior: "smooth" });
        }
        break;
      case "Contact":
        const contactSection = document.getElementById("contact-section");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }
        break;
        case "Changelog":
          const changelogSection = document.getElementById("contact-section");
          if (changelogSection) {
            changelogSection.scrollIntoView({ behavior: "smooth" });
          }
          break;
    }
  };

  if (isMobile) {
    return (
      <Menu as="div" className="relative inline-block text-left w-full">
        <div className="flex justify-center">
          <MenuButton className="inline-flex justify-center rounded-md bg-transparent px-4 py-2 ml-8 text-m font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75">
            Menu
            <ChevronDownIcon
              className="ml-2 -mr-1 h-5 w-5 text-white"
              aria-hidden="true"
            />
          </MenuButton>
        </div>
        <MenuItems className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-56 origin-top divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="px-1 py-1">
            {navItems.map((item, index) => (
              <Menu.Item key={index}>
                {({ active }) => (
                  <button
                    className={`${
                      active ? "bg-black text-white" : "text-black"
                    } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                    onClick={() => handleNavClick(item)}
                  >
                    {item}
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
        </MenuItems>
      </Menu>
    );
  }

  return (
    <nav className={cn("flex items-center justify-between", className)}>
      {navItems.map((item, index) => (
        <a
          key={index}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(item);
          }}
          className={clsx(
            "relative px-5 py-2 transition-colors duration-200",
            isActive
              ? "bg-[#201f21] text-white"
              : "text-gray-400 hover:text-white",
            "group"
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
