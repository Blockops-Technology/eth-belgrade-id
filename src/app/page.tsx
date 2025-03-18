import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import Perks from "@/components/perks";
import Form from "@/components/form";

export default function Home() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)] overflow-hidden">
      <div className="h-[30px] bg-[url('/rect-pattern.svg')] bg-contain bg-center" />
      <Navigation />

      <main className="max-w-6xl mx-auto px-5">
        <div className="my-25 md:my-32 lg:my-50">
          <p className="text-white text-center text-4xl md:text-7xl font-bold mb-10">Your true identity from the community you truly belong to</p>
          <Form />
        </div>

        <Perks />
      </main>
      <Footer />
      <div className="h-[30px] bg-[url('/rect-pattern.svg')] bg-contain bg-center" />
    </div>
  );
}
