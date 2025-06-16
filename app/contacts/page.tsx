import Footer from "@/components/Footer";
import Header from "@/components/header";
import { HeaderSections } from "@/components/props";

export default function Contacts() {
  return (
    <>
      <Header sections={HeaderSections("LP")} />
      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLSd-ELssM_4X6lRDTBPD3BA_SXetyQyW_q4I3zDcafT57IwUxA/viewform?usp=dialog"
        className="w-full h-screen"
        title="Feedback form"
      />
      <Footer />
    </>
  );
}
