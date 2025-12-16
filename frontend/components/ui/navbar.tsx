import { Button } from "./button";
import { RainbowButton } from "./rainbow-button";

export default function Navbar() {
  return (
    <div className="fixed top-[2vw] left-1/2 -translate-x-1/2 w-[90%] z-100 md:w-[60%] bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.12)] md:p-[1vw] rounded-2xl md:rounded-3xl">
      <div className="flex items-center justify-between">
        <img src="/neosapien.png" alt="NeoSapien" className="h-6 md:h-[1.8vw] object-contain mt-[0.1vw]" />

        <div className="hidden md:flex items-center gap-[2vw] text-md">
          <p className="cursor-pointer opacity-80 hover:opacity-100">Features</p>
          <p className="cursor-pointer opacity-80 hover:opacity-100">Use-cases</p>
          <p className="cursor-pointer opacity-80 hover:opacity-100">Company</p>
          <p className="cursor-pointer opacity-80 hover:opacity-100">Careers</p>
        </div>

        <div className="flex items-center gap-2.5">
            <Button className="md:rounded-xl px-4 md:px-[1.45vw] cursor-pointer">Login</Button>
            <RainbowButton className="md:rounded-xl px-4 md:px-[1.25vw]">Shop Now</RainbowButton>
        </div>
      </div>
    </div>
  );
}