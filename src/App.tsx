import Conselhos from "@/components/conselhos";
import Faq from "@/components/faq";
import HeroCortinaDividida from "@/components/integra/hero-cortina-dividida";
import Navbar from "@/components/navbar";
import Portfolio from "@/components/portfolio";
import Rodape from "@/components/rodape";

export default function App() {
  return (
    <>
      <Navbar />
      <main id="inicio" className="overflow-x-clip pt-16">
        <HeroCortinaDividida />
        <Conselhos />
        <Portfolio />
        <Faq />
      </main>
      <Rodape />
    </>
  );
}
