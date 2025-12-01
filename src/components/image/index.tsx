"use client";
import { motion } from "framer-motion";
import NextImage from "next/image";

interface ImageProps {
  src: string;
  selectedLink: { isActive: boolean; index: number };
  alt: string;
}

export default function Image({ src, selectedLink, alt }: ImageProps) {
  const opacity = {
    initial: {
      opacity: 0,
    },

    open: {
      opacity: 1,

      transition: { duration: 0.35 },
    },

    closed: {
      opacity: 0,

      transition: { duration: 0.35 },
    },
  };
  return (
    <motion.div
      variants={opacity}
      initial="initial"
      animate={selectedLink.isActive ? "open" : "closed"}
      className="hidden lg:block relative w-[500px] h-[350px]"
    >
      <NextImage
        src={`/images/${src}`}
        alt={alt}
        fill
        className="object-cover"
      />
    </motion.div>
  );
}
