import ComoFunciona from "@/components/como-funciona";
import Conselhos from "@/components/conselhos";
import Faq from "@/components/faq";
import HeroCortinaDividida from "@/components/integra/hero-cortina-dividida";
import Navbar from "@/components/navbar";
import Portfolio from "@/components/portfolio";
import Rodape from "@/components/rodape";
import WhatsAppFlutuante from "@/components/whatsapp";

export default function App() {
  return (
    <>
      <Navbar />
      <main id="inicio" className="overflow-x-clip pt-16">
        <HeroCortinaDividida />
        <ComoFunciona />
        <Portfolio />
        <Conselhos />
        <Faq />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
