import HeroImages from "@/components/landing";
import Navbar from "@/components/ui/navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <div className="flex md:hidden"><p>This website is made for laptop experience only. Contact developer <Link href={'https://www.aryancodes.dev'} target="_blank">@aryanc381</Link></p></div>
    <div className="hidden md:block md:m-[2vw]">
      <Navbar />
      <HeroImages />
    </div>
    </>
  );
}
