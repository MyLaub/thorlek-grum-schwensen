
import type { Metadata } from "next";
import { StabletSektion, Spalte } from "../../../components/sektioner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tilgang",
  description: "Integrativ psykoterapi, der kombinerer jungiansk psykoterapi og gestaltterapi med drømmearbejde, kropssansninger og meditation.",
};

export default function Tilgang() {
  return (
    <>
      {/* indsat en "skjult" H1 - dette er udelukkende for tilgængelighed/seo-optimering */}
      <h1 className="sr-only">Terapeutisk metode</h1>

      <StabletSektion
        id="tilgang"
        label="Tilgang"
        intro="Jeg tilbyder integrativ psykoterapi, der favner både akutte udfordringer og tidlige traumer og prægninger, som
 trækker tråde ind i nutiden. Jeg er særligt trænet i at arbejde terapeutisk med sammenhængen mellem krop, bevidsthed, drømme og følelsesliv."
        billeder={[
          { src: "/assets/images/Lundingsgade-10.webp", alt: "Terapirummet med to lænestole, whiteboard og malerier", width: 800, height: 600 },
          { src: "/assets/images/Lundingsgade-10-4.webp", alt: "Terapirummet med kurvestol, træbord og lampe", width: 800, height: 600 },
        ]}
      >
        <Spalte>
          <p>Terapien er et fortroligt og trygt rum, hvor du kan dele dine oplevelser, tanker, følelser og alt det, der fylder hos dig.</p>
     <p>Min tilgang placerer sig i krydsfeltet mellem dybdepsykologi og fænomenologi og bygger primært på jungiansk psykoterapi og gestaltterapi. </p>
      <p>Det giver mulighed for en helhedsorienteret terapi, hvor der også er plads til at undersøge det, du oplever her og nu, når vi taler om tingene, og de ubevidste dynamikker, der præger dit liv.</p>
<p>Målet er at fremme en vedvarende indre heling og udvikling, og der arbejdes derfor med de
dybereliggende årsager til det, der føles svært, frem for blot at symptombehandle.</p>
 
        </Spalte>

        <Spalte>
          <p>I praksis betyder det, at den terapeutiske samtale kan inddrage:</p>
          <ul className="list-['-_'] space-y-2 pl-3">
            <li>Oplevelsesorienteret drømmearbejde</li>
            <li>Kropssansninger</li>
            <li>Indre billeder og symbolarbejde</li>
            <li>Meditative øvelser</li>
            <li>Tegneterapi</li>
          </ul>
          <p>Terapien følger ikke en fast plan, men arbejder åbent og kreativt med det, du kommer med, på en
måde, der giver mening for dig.</p>
        </Spalte>
          <Link href="/ommig#terapeutisk-grundlag" className="text-sm uppercase tracking-wide transition-opacity hover:opacity-50 md:col-span-2 md:text-base">
    Læs mere<span className="sr-only"> om mit terapeutiske grundlag</span> <span aria-hidden="true">→</span>
  </Link>
      </StabletSektion>
    </>
  );
}
