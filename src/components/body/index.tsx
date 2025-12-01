"use client";
import { motion } from "framer-motion";
import Link from "next/link";

interface LinkType {
  title: string;
  href: string;
  src?: string;
}

interface BodyProps {
  links: LinkType[];
  selectedLink: { isActive: boolean; index: number };
  setSelectedLink: React.Dispatch<
    React.SetStateAction<{ isActive: boolean; index: number }>
  >;
}

export default function Body({
  links,
  selectedLink,
  setSelectedLink,
}: BodyProps) {
  const blur = {
    initial: {
      filter: "blur(0px)",

      opacity: 1,
    },

    open: {
      filter: "blur(4px)",

      opacity: 0.6,

      transition: { duration: 0.3 },
    },

    closed: {
      filter: "blur(0px)",

      opacity: 1,

      transition: { duration: 0.3 },
    },
  };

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

  const getChars = (word: string) => {
    return word.split("").map((char, i) => (
      <motion.span
        custom={[i * 0.02, (word.length - i) * 0.01]}
        variants={translate}
        initial="initial"
        animate="enter"
        exit="exit"
        key={char + i}
      >
        {char}
      </motion.span>
    ));
  };

  return (
    <div className="flex flex-wrap mt-10 lg:mt-20 max-w-full lg:max-w-[1200px]">
      {links.map((link, index) => (
        <Link
          key={`l_${index}`}
          href={link.href}
          className="text-white no-underline uppercase"
        >
          <motion.p
            onMouseOver={() => setSelectedLink({ isActive: true, index })}
            onMouseLeave={() => setSelectedLink({ isActive: false, index })}
            variants={blur}
            animate={
              selectedLink.isActive && selectedLink.index !== index
                ? "open"
                : "closed"
            }
            className="flex overflow-hidden text-[32px] sm:text-[5vw] pr-[30px] lg:pr-[2vw] pt-2 font-light m-0"
          >
            {getChars(link.title)}
          </motion.p>
        </Link>
      ))}
    </div>
  );
}
