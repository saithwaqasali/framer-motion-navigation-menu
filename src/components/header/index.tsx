"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

export const opacity = {
  initial: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0.35 } },
  closed: { opacity: 0, transition: { duration: 0.35 } },
};

export default function Header() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="fixed w-full bg-[#ffcf88] p-2 sm:p-5 box-border">
      <div className="flex justify-between uppercase font-normal text-[12px] sm:text-[15px] relative">
        <div>
          <Link href="/" className="absolute left-0 text-black no-underline">
            Waqas ali
          </Link>
        </div>

        {/* Burger Menu */}
        <div
          onClick={() => setIsActive(!isActive)}
          className="flex items-center justify-center gap-2 cursor-pointer"
        >
          <div
            className={`relative w-[22.5px] pointer-events-none before:block before:h-px before:w-full before:bg-black before:relative before:top-1 after:block after:h-px after:w-full after:bg-black after:relative after:-top-1 transition-all duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isActive
                ? "before:-rotate-45 before:top-px after:rotate-45 after:-top-px"
                : ""
            }`}
          ></div>

          {/* Menu / Close Label */}
          <div className="relative flex items-center h-full">
            <motion.p
              variants={opacity}
              animate={!isActive ? "open" : "closed"}
              className=""
            >
              Menu
            </motion.p>
            <motion.p
              variants={opacity}
              animate={isActive ? "open" : "closed"}
              className="absolute opacity-0"
            >
              Close
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
