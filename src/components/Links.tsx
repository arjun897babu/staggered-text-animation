import { motion } from "motion/react";
import { textInVariant, textOutVariant, transiton } from "./constants";

export default function Links({ children }: { children: string }) {
    return (
        <motion.div
            initial="initial"
            whileHover="hovered"
            className="relative overflow-hidden whitespace-nowrap text-4xl font-black  uppercase sm:text-7xl md:text-8xl lg:text-9xl"
        >
            <div>
                {
                    children.split("").map((letter, i) => (
                        <motion.span
                            key={i}
                            className="inline-block"
                            transition={transiton(i)}
                            variants={textInVariant}
                        >
                            {letter}
                        </motion.span>
                    ))
                }
            </div>
            <div
                className="absolute inset-0"
            >
                {
                    children.split("").map((letter, i) => (
                        <motion.span
                        className="inline-block"
                            key={i}
                            transition={transiton(i)}
                            variants={textOutVariant}
                        >
                            {letter}
                        </motion.span>
                    ))
                }
            </div>

        </motion.div>
    )
}