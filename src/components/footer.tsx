const Footer = () => {
  return (
    <footer>
      {/* <div className="bg-[#EF065B] py-5 mb-10 rotate-[-1.5deg] w-[101%]"> */}
      <div className="bg-[#EF065B] py-5 mb-10">
        <p className="font-bold text-black uppercase tracking-widest whitespace-nowrap text-center overflow-hidden">Join ETH Belgrade Family • Join ETH Belgrade Family • Join ETH Belgrade Family • Join ETH Belgrade Family • Join ETH Belgrade Family • Join ETH Belgrade Family • Join ETH Belgrade Family</p>
      </div>
      <div className="max-w-6xl mx-auto px-5 py-10 grid md:grid-cols-3 gap-25">
        <div className="max-w-[340px]">
          <img className="max-w-[60px] mb-7" src="/eth-bgd-sticker-white.svg" alt="ETH Belgrade ID Logo" />
          <p className="">
            <span className="font-bold">ETH Belgrade ID</span> makes you part of ETH Belgrade — a community of 1,000+ top-tier Web3 professionals and an organization that champions builders and builds ETH communities worldwide.
          </p>
          <a
            className="mt-5 inline-block hover:opacity-80"
            href="https://ethbelgrade.rs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Go to ethbelgrade.rs →
          </a>
        </div>

        <div>
          <p className="text-3xl font-bold text-white mb-10">Links</p>
          <ul className="space-y-3">
            <li><a href="https://ethbelgrade.rs" target="_blank" rel="noopener noreferrer">ETH Belgrade</a></li>
            <li><a href="https://joobpool.com/" target="_blank" rel="noopener noreferrer">Web3 jobs</a></li>
            <li><a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
            <li><a href="/terms-of-service" target="_blank" rel="noopener noreferrer">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <p className="text-3xl font-bold text-white mb-10">Socials</p>
          <ul className="space-y-3">
            <li><a href="https://x.com/ethbelgrade" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            <li><a href="https://www.linkedin.com/company/eth-belgrade" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center my-15">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} ETH Belgrade | ETH Belgrade ID is a project by <a href="https://etheblgrade.rs" target="_blank" rel="noopener noreferrer">ETH Belgrade</a>.
        </p>
      </div>
      <div>

      </div>
    </footer>
  );
};

export default Footer;