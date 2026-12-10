import type { Metadata } from "next";
import { StabletSektion, BredSpalte } from "../../components/sektioner";

export const metadata: Metadata = {
  title: "Priser og praktisk information",
  description: "Priser for terapi i klinikken og online. Mulighed for nedsat pris og en kort, uforpligtende samtale over telefonen.",
};

export default function Priser() {
  return (
    <>
      <h1 className="sr-only">Priser og praktisk information</h1>

      <StabletSektion id="priser" label="Priser" billeder={[{ src: "/assets/images/priser-soerne.webp", alt: "Søerne i København", width: 600, height: 800 }]}>
        <BredSpalte>
          {/* prisliste */}
          <ul className="max-w-md space-y-3">
            <li className="flex justify-between gap-6">
              <span>Terapi i klinikken og online, 70 minutter</span>
              <span>600 kr.</span>
            </li>
            <li className="flex justify-between gap-6">
              <span>Terapi til reduceret pris*, 70 minutter</span>
              <span>450 kr.</span>
            </li>
          </ul>

          
            <p className="text-sm italic md:text-base">*Gælder for studerende, ledige og pensionister. Hører du ikke til en af grupperne, men har svært ved at betale, er du velkommen til at kontakte mig og høre om muligheden for en reduceret pris.
          </p>
          <p>Sessionerne varer 70 minutter, så der er god tid til at gå i dybden.</p>
          <p>
            Jeg tilbyder lavere priser, da jeg er på fjerde og sidste år af psykoterapeutuddannelsen. Jeg har dog arbejdet med klienter siden 2025. I forbindelse med mit terapeutiske arbejde modtager jeg jævnligt supervision hos erfarne
            terapeuter. Det er med til at sikre dig et kvalificeret forløb.
            </p>
          <p>Jeg giver 20% rabat ved forudbetaling af 10 sessioner til standard pris. Pris 4.800 kr.</p>
          <p>Du er altid velkommen til at kontakte mig vedrørende en gratis forsamtale over telefonen, hvor vi kan finde ud af, om det er noget for dig.</p>

          {/* betaling og afbud som underpunkter */}
          <div className="space-y-8 pt-6">
            <div className="space-y-4">
              <h3 className="text-sm uppercase tracking-wide md:text-base">Betaling</h3>
              <p>Betaling foregår via MobilePay eller kontant.</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm uppercase tracking-wide md:text-base">Afbud</h3>
              <p>Afbud skal ske senest 24 timer inden den aftalte session. Ved senere afbud betales den fulde pris.</p>
            </div>
          </div>
        </BredSpalte>
      </StabletSektion>
    </>
  );
}
