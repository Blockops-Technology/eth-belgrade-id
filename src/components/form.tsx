"use client"

import { useState } from "react";

const Form = () => {
  const [domain, setDomain] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecking(true);

    const value = e.target.value.trim();
    setDomain(value);

    setTimeout(() => {
      setIsChecking(false);
    }, 10000);

    // TODO: Check if domain is available
  };

  const getButtonText = () => {
    if (domain.length === 0) {
      return "Please type in your desired name";
    }

    if (isChecking) {
      return `Checking ${domain}.ethbelgrade.id`;
    }

    if (isAvailable === null) {
      setIsAvailable(false); // TODO: Remove this
      return "Sorry, not available";
    }

    return isAvailable ? "Mint" : "Sorry, not available";
  };

  const buttonText = getButtonText();

  return (
    <div id="mint" className="max-w-3xl mx-auto flex flex-col items-center">
      <div className="relative w-full mb-5 ">
        <div className="absolute bg-[url('/pattern.svg')] bg-contain bg-no-repeat m-[10px] top-0 bottom-0 left-0 right-0" />
        <div className="absolute bg-[url('/pattern.svg')] bg-contain bg-no-repeat m-[10px] top-0 bottom-0 left-0 right-0 rotate-180" />
        <input value={domain} onChange={onInputChange} type="text" placeholder="your-id.ethbelgrade.id" className="relative z-10 sm:text-xl w-full py-5 px-12 border-2 border-white outline-none" />
      </div>
      <button className={`bg-white/7 text-white font-semibold px-12 py-6 rounded-sm cursor-pointer w-full ${isChecking ? "opacity-70 animate-waves" : ""}`}>{buttonText}</button>
      {/* <p className="text-white/50 text-center text-sm mt-3">* If you have purchased a ticket for ETH Belgrade before, you can mint ETH Belgrade ID for free.</p> */}

      <style jsx>{`
        @keyframes waves {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 100% 0;
          }
        }

        .animate-waves {
          background-image: linear-gradient(
            90deg,
            transparent 25%,
            rgba(255, 255, 255, 0.05) 37%,
            transparent 63%
          );
          background-size: 400% 100%;
          animation: waves 1.5s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Form;