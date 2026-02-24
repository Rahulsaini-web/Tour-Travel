import React from "react";
import Logo from "../assets/images/logo.png";
import { NavLink } from "react-router-dom";
import { useState, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "home", to: "/" },
  { name: "about us", to: "/about" },
  { name: "property", to: "/property" },
  { name: "gallery", to: "/gallery" },
  { name: "blogs", to: "/blog" },
  { name: "contact us", to: "/contact" },
];

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#004274e7] shadow-md">
      <nav className="flex items-center justify-between p-3 lg:px-4">
        <NavLink to="/" className="flex items-center gap-3">
          <img src={Logo} className="h-12" />
        </NavLink>
        <div className="flex lg:hidden">
          <button onClick={() => setMobileMenuOpen(true)}>
            <Bars3Icon className="h-8 w-8 text-white" />
          </button>
        </div>
        <div className="hidden lg:flex gap-14 uppercase">
          {navigation.map((item) => (
            <NavLink key={item.name} to={item.to} end={item.to === "/"} className={({ isActive }) =>`relative text-white pb-0.5 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#FF8C35] after:transition-all after:duration-300 ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}` }>
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>
      <Transition.Root show={mobileMenuOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={setMobileMenuOpen}>
          <div className="fixed inset-0 bg-black/30" />
          <Dialog.Panel className="fixed right-0 top-0 w-full max-w-sm bg-white p-6 uppercase">
            <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-4">
              <XMarkIcon className="h-8 w-8" />
            </button>
            <div className="mt-16 space-y-6">
              {navigation.map((item) => (
                <NavLink key={item.name} to={item.to} end={item.to === "/"} onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => isActive ? "block text-xl text-[#FF8C35] font-semibold underline" : "block text-xl text-black" }>
                  {item.name}
                </NavLink>
              ))}
            </div>
          </Dialog.Panel>
        </Dialog>
      </Transition.Root>
    </header>
  );
}

export { Header };
