'use client';

import { useEffect, useRef } from 'react';

const Perks = () => {
  const patternRef = useRef<HTMLImageElement>(null);
  const patternRef2 = useRef<HTMLImageElement>(null);
  const patternRef3 = useRef<HTMLImageElement>(null);
  const patternRef4 = useRef<HTMLImageElement>(null);
  const patternRef5 = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (patternRef.current) {
        const rotation = (window.scrollY * 0.2) % 360; // Adjust 0.2 to control rotation speed
        patternRef.current.style.transform = `rotate(${rotation}deg)`;
      }
      if (patternRef2.current) {
        const rotation = (window.scrollY * 0.2) % 360; // Adjust 0.2 to control rotation speed
        patternRef2.current.style.transform = `rotate(${rotation}deg)`;
      }
      if (patternRef3.current) {
        const rotation = (window.scrollY * 0.2) % 360; // Adjust 0.2 to control rotation speed
        patternRef3.current.style.transform = `rotate(${rotation}deg)`;
      }
      if (patternRef4.current) {
        const rotation = (window.scrollY * 0.2) % 360; // Adjust 0.2 to control rotation speed
        patternRef4.current.style.transform = `rotate(${rotation}deg)`;
      }
      if (patternRef5.current) {
        const rotation = (window.scrollY * 0.2) % 360; // Adjust 0.2 to control rotation speed
        patternRef5.current.style.transform = `rotate(${rotation}deg)`;
      }

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="my-25 md:my-32 lg:my-50">
      <div className="grid md:grid-cols-2 gap-25 gap-y-30 md:gap-y-25">

        <div >
          <img
            ref={patternRef3}
            src="/serbian-pattern-2.svg"
            alt="Serbian pattern"
            className="w-[30px] mb-15 transition-transform"
          />
          <p className="text-3xl/11 font-bold text-white mb-10">Exclusive deals, rewards and airdrops from ETH Belgrade and our partners</p>
          <p className="text-white/50 leading-6.5">ETH Belgrade has more then 300 projects and companies in its network. Get access to all of them and tap into this network with your ETH Belgrade ID.</p>
        </div>
        <div >
          <img ref={patternRef4} src="/ornament.svg" alt="Serbian ornament pattern" className="w-[30px] mb-15 transition-transform" />
          <p className="text-3xl/11 font-bold text-white mb-10">Get access to ETH Belgrade events before they are open to the public</p>
          <p className="text-white/50 leading-6.5">Most ETH Belgrade events are open to all, but with your ETH Belgrade ID you get access to all of them before they are open to the public and to special events that are only available to ETH Belgrade ID holders.</p>
        </div>
        <div >
          <img ref={patternRef} src="/srb-pattern.svg" alt="Serbian pattern" className="w-[30px] mb-15 transition-transform" />
          <p className="text-3xl/11 font-bold text-white mb-10">Guaranteed discount on ETH Belgrade tickets</p>
          <p className="text-white/50 leading-6.5">Once you mint your ETH Belgrade ID, you get a lifetime discount on ETH Belgrade tickets even if the early bird tickets are sold out or discount time is over.</p>
        </div>
        <div >
          <img ref={patternRef2} src="/ornament-2.svg" alt="Serbian ornament 2 pattern" className="w-[30px] mb-15 transition-transform" />
          <p className="text-3xl/11 font-bold text-white mb-10">Token-gated access to ETH Belgrade ID chat and platform</p>
          <p className="text-white/50 leading-6.5">Get access to exlusive chat and platform open only to ETH Belgrade ID holders.</p>
        </div>
        <div >
          <img ref={patternRef5} src="/snowflake-pattern.svg" alt="Snowflake pattern" className="w-[30px] mb-15 transition-transform" />
          <p className="text-3xl/11 font-bold text-white mb-10">Powered by ENS and Namespace</p>
          <p className="text-white/50 leading-6.5">ETH Belgrade ID is a real ENS domain minted and registered onchain. Once you mint your ETH Belgrade ID, you own it forever and you can use it as a regular ENS domain.</p>
        </div>
      </div>
    </div>
  );
};

export default Perks;