import Link from "next/link";

const MintCounter = () => {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-10">
        <img src="/srb-pattern.svg" alt="Serbian pattern" className="w-[30px]" />
        <img src="/srb-pattern.svg" alt="Serbian pattern" className="w-[30px]" />
        <img src="/srb-pattern.svg" alt="Serbian pattern" className="w-[30px]" />
      </div>
      <h2 className="text-3xl font-bold text-white mb-10 text-center">Our Community is growing stronger day by day</h2>

      {/* <p>Freshly minted</p> */}
      <div className="text-xl font-bold text-white/50 space-x-2">
        <Link className="hover:text-[#EF065B]" href="https://developera.ethbelgrade.id">developera.ethbelgrade.id,</Link>
        <Link className="hover:text-[#EF065B]" href="https://tanja.ethbelgrade.id">tanja.ethbelgrade.id,</Link>
        <Link className="hover:text-[#EF065B]" href="https://tenderly.ethbelgrade.id">tenderly.ethbelgrade.id</Link>
      </div>

      <p className="text-white/50 mb-10">+ 350 other people minted so far</p>

      <div className="flex flex-col md:flex-row gap-5 items-center justify-center">
        <div className="bg-[#EF065B] text-white font-semibold px-12 py-6 rounded-sm cursor-pointer">Mint your ETH Belgrade ID</div>
        <div className="bg-white/7 text-white font-semibold px-12 py-6 rounded-sm cursor-pointer">Why minting ETH Belgrade ID</div>
      </div>
    </div>
  );
};

export default MintCounter;