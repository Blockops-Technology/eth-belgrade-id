import Footer from "@/components/footer";
import MintCounter from "@/components/mint-counter";
import Navigation from "@/components/navigation";
import Perks from "@/components/perks";
import Form from "@/components/form";
import PartnerPerks from "@/components/partner-perks";

const title = "ETH Belgrade ID - Your true identity";
const description = "ETH Belgrade ID is a community-driven identity powered by the ETH Belgrade. It is not just a proof of identity, but a powerful tool for the community that comes with a set of perks.";

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://ethbelgrade.id",
    type: "website",
    images: [
      {
        url: "https://ethbelgrade.id/eth-belgrade-id-og.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://ethbelgrade.id/eth-belgrade-id-og.jpg"],
  },
};

export default function Home() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)] overflow-hidden">
      <div className="h-[30px] bg-[url('/rect-pattern.svg')] bg-contain bg-center" />
      <Navigation />

      <main className="max-w-6xl mx-auto px-5">
        <div className="my-32 lg:my-50">
          <p className="text-white text-center text-4xl md:text-7xl font-bold mb-10">Your onchain identity from the community you truly belong to</p>
          <Form />
          <p className="text-white text-center text-sm mt-10">Powered by <a className="text-[#EF065B]" href="https://ens.domains/" target="_blank" rel="noopener noreferrer">ENS</a> and <a className="text-[#EF065B]" href="https://namespace.ninja/" target="_blank" rel="noopener noreferrer">Namespace</a></p>
        </div>
        <MintCounter />
        <Perks />
        <PartnerPerks />
      </main>
      <Footer />
      <div className="h-[30px] bg-[url('/rect-pattern.svg')] bg-contain bg-center" />
    </div>
  );
}
