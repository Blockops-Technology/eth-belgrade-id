'use client';

import { useEffect, useRef } from 'react';

const Perks = () => {
  const patternRef = useRef<HTMLImageElement>(null);
  const patternRef2 = useRef<HTMLImageElement>(null);
  const patternRef3 = useRef<HTMLImageElement>(null);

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

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="my-25 md:my-32 lg:my-50">
      <div className="grid md:grid-cols-2 gap-25 md:gap-y-50">
        <div>
          <img
            ref={patternRef}
            src="/serbian-pattern-2.svg"
            alt="Serbian pattern"
            className="w-[30px] mb-15 transition-transform"
          />
          <p className="text-3xl/11 font-bold text-white mb-10">Get exlusive deals, rewards and airdrops from ETH Belgrade and our partners</p>
          <p className="text-white/50 leading-6.5">ETH Belgrade has more then 300 projects and companies in its network. Get access to all of them and tap into this network with your ETH Belgrade ID.</p>
        </div>
        <div>
          <img ref={patternRef2} src="/srb-pattern.svg" alt="Serbian pattern" className="w-[30px] mb-15 transition-transform" />
          <p className="text-3xl/11 font-bold text-white mb-10">Get access to ETH Belgrade events before they are open to the public</p>
          <p className="text-white/50 leading-6.5">Most ETH Belgrade events are open to all, but with your ETH Belgrade ID you get access to all of them before they are open to the public and to special events that are only available to ETH Belgrade ID holders.</p>
        </div>
        <div>
          <img ref={patternRef3} src="/snowflake-pattern.svg" alt="Snowflake pattern" className="w-[30px] mb-15 transition-transform" />
          <p className="text-3xl/11 font-bold text-white mb-10">Powered by ENS and Namespace</p>
          <p className="text-white/50 leading-6.5">ETH Belgrade ID is a real ENS domain minted and registered onchain. Once you mint your ETH Belgrade ID, you own it forever and you can use it as a regular ENS domain.</p>
        </div>
      </div>
    </div>
  );
};

export default Perks;