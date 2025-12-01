"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Body from "../body";
import Footer from "../footer";
import Image from "../image";

const links = [
  { title: "Home", href: "/", src: "home.png" },
  { title: "Shop", href: "/shop", src: "shop.png" },
  { title: "About Us", href: "/about", src: "home.png" },
  { title: "Lookbook", href: "/lookbook", src: "lookbook.png" },
  { title: "Contact", href: "/contact", src: "contact.png" },
];

const transition = { duration: 1, ease: [0.76, 0, 0.24, 1] as const };

export const height = {
  initial: { height: 0 },
  enter: { height: "auto", transition },
  exit: { height: 0, transition },
};

export default function Nav() {
  const [selectedLink, setSelectedLink] = useState({
    isActive: false,
    index: 0,
  });

  return (
    <motion.div
      variants={height}
      initial="initial"
      animate="enter"
      exit="exit"
      className="overflow-hidden"
    >
      <div className="flex flex-col gap-[50px] mb-20 lg:flex-row lg:justify-between lg:mb-0">
        <div className="flex flex-col justify-between">
          <Body
            links={links}
            selectedLink={selectedLink}
            setSelectedLink={setSelectedLink}
          />
          <Footer />
        </div>
        <Image
          src={links[selectedLink.index].src}
          selectedLink={selectedLink}
          alt={links[selectedLink.index].title}
        />
      </div>
    </motion.div>
  );
}
