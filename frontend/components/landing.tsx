"use client"
import { motion, Variants } from "framer-motion";
import { Button } from "./ui/button";
import { RainbowButton } from "./ui/rainbow-button";
import { TextAnimate } from "./ui/text-animate";
import Link from "next/link";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { y: 80, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};


export default function HeroImages() {
  return (
    <>
    <div className="flex h-[100vh] w-[95vw] items-center justify-center">
        <div className="text-[3vw] w-[60%]">
            <TextAnimate animation="blurIn" className="font-medium">The next evolution of human intelligence</TextAnimate>
            <TextAnimate animation="blurIn" className="text-[1.40vw]">Neo continuously understands your conversations, workflows, organizing knowledge, recalling what matters, and supporting better decisions in real time increasing your productivity.</TextAnimate>
            <div className="mt-[1.25vw] flex gap-[0.75vw]">
                <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                className="flex gap-3 mt-1">
                <Button className="rounded-xl bg-green-400 text-white cursor-pointer hover:bg-green-500">
                    Become a Superhuman
                </Button>
                <Button className="rounded-xl">
                    Learn More
                </Button>
                </motion.div>
            </div>
            
        </div>
        <div className="mt-[5vw]">
            <motion.div
                className="relative w-[400px] h-[500px]"
                variants={container}
                initial="hidden"
                animate="show"
                >
                <motion.img
                    src="/silver.png"
                    variants={item}
                    className="absolute left-0 z-40 w-[25vw] h-auto"
                />
                <motion.img src="/gray.png" variants={item} className="absolute w-[25vw] h-auto bottom-[1vw] left-[50px] z-30" />
                <motion.img src="/black.png" variants={item} className="absolute w-[25vw] h-auto bottom-[2vw] left-[100px] z-20" />
                <motion.img src="/copper.png" variants={item} className="absolute w-[25vw] h-auto bottom-[5vw] left-[140px] z-10" />
            </motion.div>
        </div>

        
    </div>
    
        <div className="absolute flex bottom-[1vw] left-1/2 -translate-x-1/2 text-gray-400 gap-[0.25vw]">
            <p>Built by </p>
            <p className="underline hover:text-white cursor-pointer"><Link href={'https://www.aryancodes.dev'} target="_blank">@aryanc381</Link></p>
        </div>
    </>
    
  );
}

