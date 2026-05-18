"use client";
import { useState } from "react";
import { Link, Button } from "@heroui/react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ThemeSwitch } from "./ThemeSwitch";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathName = usePathname();
  return (
    <div className="relative">
      <nav className="top-0 z-40 w-full absolute">
        <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Menu</span>
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <p className="font-bold">ACME</p>
            </div>
          </div>
          <ul className="hidden items-center gap-4 md:flex">
              <li>
                <Link href="/" className="block py-2">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/allFacilities" className="block py-2 font-medium text-accent">
                  All Facilities
                </Link>
              </li>
            <li>
              <Link href="#">Pricing</Link>
            </li>
          </ul>
          <div className="hidden items-center gap-4 md:flex">
            <Link href="#">Login</Link>
            <Button>Sign Up</Button>
            <div>
              <ThemeSwitch></ThemeSwitch>
            </div>
          </div>
        </header>
        {isMenuOpen && (
          <div className="border-t border-separator md:hidden">
            <ul className="flex flex-col gap-2 p-4">
              <li>
                <Link href="/" className="block py-2">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/allFacilities" className="block py-2 font-medium text-accent">
                  All Facilities
                </Link>
              </li>
              <li>
                <Link href="#" className="block py-2">
                  Pricing
                </Link>
              </li>
              <li className="mt-4 flex flex-col gap-2 border-t border-separator pt-4">
                <Link href="#" className="block py-2">
                  Login
                </Link>
                <Button className="w-full">Sign Up</Button>
              </li>
            </ul>
          </div>
        )}
      </nav>
      {pathName === "/" && (
        <Image
          src="/image/stadium.jpeg"
          width={800}
          height={400}
          alt="stadium image"
          className="w-full h-[80vh] object-cover"
        ></Image>
      )}
    </div>
  );
};
export default Navbar;
