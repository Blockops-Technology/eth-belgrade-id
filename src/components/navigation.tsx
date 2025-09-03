import Link from "next/link";

const Navigation = () => {
  return (
    <div className="flex justify-between items-center px-5 pt-10 max-w-6xl mx-auto">
      <img className="max-w-[200px]" src="/eth-belgeade-id-logo.svg" alt="ETH Belgrade ID Logo" />
      <div className="flex gap-10 items-center">
        <div className="flex gap-10 items-center">
          <Link href="/holders">Holders</Link>
          <Link href="/perks">Perks</Link>
        </div>
        <div className="flex gap-2">
          <button className="bg-white/7 text-white px-10 py-5 rounded-sm font-semibold cursor-pointer">Connect Wallet</button>
        </div>
      </div>
    </div>
  );
};

export default Navigation;