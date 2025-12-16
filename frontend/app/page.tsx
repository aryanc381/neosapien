import HeroImages from "@/components/landing";
import Navbar from "@/components/ui/navbar";

export default function Home() {
  return (
    <div className="md:m-[2vw]">
      <Navbar />
      <HeroImages />
    </div>
  );
}
