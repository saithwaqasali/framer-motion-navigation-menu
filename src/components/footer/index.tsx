"use client";
import { motion } from "framer-motion";

export default function Footer() {
  const translate = {
    initial: {
      y: "100%",
      opacity: 0,
    },
    enter: (i: number[]) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.76, 0, 0.24, 1] as const,
        delay: i[0],
      },
    }),
    exit: (i: number[]) => ({
      y: "100%",
      opacity: 0,
      transition: {
        duration: 0.7,
        ease: [0.76, 0, 0.24, 1] as const,
        delay: i[1],
      },
    }),
  };
  return (
    <div className="flex flex-wrap items-end mt-10 text-[12px] uppercase lg:justify-between text-white">
      {/* Made by */}
      <ul className="w-1/2 mt-2 overflow-hidden p-0 list-none lg:w-auto">
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span className="text-[#f3f3f3]">
            <b>Made by:</b>
          </span>{" "}
          Studio Lumio
        </motion.li>
      </ul>

      {/* Typography */}
      <ul className="w-1/2 mt-2 overflow-hidden p-0 list-none lg:w-auto">
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span className="text-[#f3f3f3]">
            <b>Typography:</b>
          </span>{" "}
          Google Fonts
        </motion.li>
      </ul>

      {/* Images */}
      <ul className="w-1/2 mt-2 overflow-hidden p-0 list-none lg:w-auto">
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span className="text-[#f3f3f3]">
            <b>Images:</b>
          </span>{" "}
          Freepik, Envato
        </motion.li>
      </ul>

      {/* Privacy / Terms */}
      <ul className="w-1/2 mt-2 overflow-hidden p-0 list-none lg:w-auto">
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          Privacy Policy
        </motion.li>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          Terms & Conditions
        </motion.li>
      </ul>
    </div>
  );
}
