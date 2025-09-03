const PartnerPerkCard = ({ title, description, image, link }: { title: string, description: string, image: string, link: string }) => {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      <div className="bg-[#1e1e1e] p-4 rounded-md border border-white/10 hover:bg-[#1e1e1e]/90 transition-all duration-200 h-full">
        <div className="flex items-center gap-4 mb-2">
          <img className="w-[60px] h-[60px]" src={image} alt={title} />
          <h1 className="text-2xl font-bold text-white">{title}</h1>
        </div>
        <p className="text-white/50">{description}</p>
      </div>
    </a>
  );
};

export default PartnerPerkCard;