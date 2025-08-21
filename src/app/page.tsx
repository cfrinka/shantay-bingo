"use client";

import BingoCaller from "./components/BingoCardGenerator";
import Image from "next/image";
import logo from "../assets/logo.png"; // Adjust the path as necessary

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#2d0036] via-[#3a0ca3] to-[#72026c] flex flex-col items-center justify-start py-6 overflow-x-auto relative">
      <header className="w-full mx-auto flex flex-col items-center">
        <Image src={logo} alt="Logo" priority width={700} height={200} />
      </header>
      <main className="w-full flex flex-col items-center justify-center p-6">
        <BingoCaller />
      </main>
      <div className="pointer-events-none fixed inset-0 z-50 animate-glitter-slow">
        <div className="glitter-overlay"></div>
      </div>
    </div>
  );
}
