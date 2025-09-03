import PartnerPerkCard from "./partner-perk-card";

const partnerPerks = [
  {
    title: "Tenderly",
    description: "10% discount for Starter or Pro plan",
    image: "/tenderly-icon.png",
    link: "https://tenderly.com/",
  },

  {
    title: "ENS",
    description: "Register or renew a free ENS domain name every year",
    image: "https://ethglobal.com/_next/image?url=https%3A%2F%2Fethglobal.storage%2Fstatic%2Fplus%2Fperks%2Fens.jpg&w=96&q=75",
    link: "https://ens.domains/",
  },
  {
    title: "RareSkills",
    description: "10% discount on any RareSkills course",
    image: "/rareskills-icon.png",
    link: "https://rareskills.io/",
  },
];

const PartnerPerks = () => {
  return (
    <div className="mb-30">
      <h2 className="text-3xl/10 font-bold text-white mb-30 text-center">Network Perks</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {partnerPerks.map((perk) => (
          <PartnerPerkCard key={perk.title} title={perk.title} description={perk.description} image={perk.image} link={perk.link} />
        ))}
        <div className="col-span-1 sm:col-span-2 lg:col-span-3">
          <p className="text-white/50 text-center text-sm">More network perks coming soon</p>
        </div>
      </div>
    </div>
  );
};

export default PartnerPerks;