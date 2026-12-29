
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
        intro="Jeg tilbyder psykoterapi, der favner både akutte udfordringer og tidlige traumer og prægninger, som
 trækker tråde ind i nutiden. Jeg er særligt trænet i at arbejde terapeutisk med sammenhængen mellem krop, bevidsthed, drømme og følelsesliv."
        billeder={[
          { src: "/assets/images/Lundingsgade-10.webp", alt: "Terapirummet med to lænestole, whiteboard og malerier", width: 800, height: 600 },
          { src: "/assets/images/Lundingsgade-10-4.webp", alt: "Terapirummet med kurvestol, træbord og lampe", width: 800, height: 600 },
        ]}
      >
        <Spalte>
          <p>Terapi er et fortroligt rum, hvor du kan dele alt det, der fylder hos dig, og få hjælp til svære problematikker, som kan virke overvældende eller uløselige på egen hånd.</p>
     <p>Jeg har en oplevelsesorienteret tilgang med afsæt i en dybdepsykologisk forståelse. Det betyder, at vi lægger vægt på, hvordan du oplever tingene her og nu undervejs i samtalen, og undersøger de ubevidste dynamikker, der præger dit liv.</p>
     <p>Terapien retter sig mod de dybereliggende årsager til det, der føles svært, og jeg stræber efter at understøtte en positiv udvikling, der rækker under overfladen.</p>
        </Spalte>

        <Spalte>
          <p>I praksis betyder det, at den terapeutiske samtale kan inddrage:</p>
          <ul className="list-['-_'] space-y-2 pl-3">
            <li>Drømmearbejde</li>
            <li>Kropssansninger</li>
            <li>Indre billed- og symbolarbejde</li>
            <li>Spontan tegning</li>
          </ul>
          <p>Jeg følger ikke en fast plan, men arbejder åbent med det, du kommer med, på en
+måde, der giver mening for dig.</p>
        </Spalte>
          <Link href="/ommig#terapeutisk-grundlag" className="text-sm uppercase tracking-wide transition-opacity hover:opacity-50 md:col-span-2 md:text-base">
    Læs mere<span className="sr-only"> om mit terapeutiske grundlag</span> <span aria-hidden="true">→</span>
  </Link>
      </StabletSektion>
    </>
  );
}
