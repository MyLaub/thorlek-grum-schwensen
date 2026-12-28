
import type { Metadata } from "next";
import { StabletSektion, Spalte } from "../../components/sektioner";

export const metadata: Metadata = {
  title: "Om mig",
  description: "Psykoterapeut under uddannelse på Vedfelt Instituttet med baggrund i samfundsvidenskab og mange års meditationspraksis.",
};

export default function OmMig() {
  return (
    <div className="space-y-16 md:space-y-24">
      {" "}
      <h1 className="sr-only">Om mig</h1>
      <StabletSektion
        id="baggrund"
        label="Baggrund"
        intro="Jeg er psykoterapeut under uddannelse med klinik på Østerbro i København. Jeg har arbejdet med klienter siden 2025, både i egen praksis og som fast terapeut i en frivillig organisation, der hjælper mennesker i svære livssituationer. Det har givet mig erfaring i at arbejde med mennesker med mange forskellige baggrunde og udfordringer."
        billeder={[{ src: "/assets/images/thorlek.webp", alt: "Portræt af Thorlek Grum-Schwensen" }]}
      >
        <Spalte>
          <p>Jeg er født i 1995 og er igang med det sidste år af Vedfelt Instituttets fireårige psykoterapeutuddannelse.</p>
            <p>I forbindelse med mit terapeutiske arbejde modtager jeg jævnligt supervision hos
erfarne terapeuter. Derudover har jeg gennem mange år gået i egenterapi, hvor drømmearbejde har
været en central del. Begge dele er med til at sikre dig et kvalificeret forløb.
          </p>
          <p>Jeg har desuden en samfundsvidenskabelig baggrund fra Københavns Universitet og erfaring fra både
den private og den offentlige sektor samt fra NGO-arbejde i Danmark og udlandet.</p>
        </Spalte>
        <Spalte>
          <p>Jeg har siden begyndelsen af mine 20'ere været optaget af det indre liv og har det seneste årti deltaget i mange længere meditationsretræter i stilhed og fordybelse.</p>
          <p>I den periode har jeg også boet et år i en ashram, hvor jeg dedikerede mig til yoga og meditation mere intensivt, end hverdagen normalt
tillader. Under opholdet deltog jeg blandt andet i en retræte på tre måneder, hvor jeg tilbragte en måned i stilhed.  </p>
          <p>Min erfaring med meditation har været en naturlig vej ind i arbejdet som terapeut, og de to dele beriger fortsat hinanden.</p>

        </Spalte>
      </StabletSektion>
   
   <StabletSektion
  id="terapeutisk-grundlag"
  label="Terapeutisk grundlag"
  intro={
    <>
     Mit terapeutiske grundlag tager udgangspunkt i den integrative psykoterapi, som er udviklet på{" "}
      <a href="https://vedfelt.dk/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-50">
        Vedfelt Instituttet
      </a>
      . Tilgangen er ressourceorienteret og bygger primært på jungiansk psykoterapi, gestaltterapi og kropspsykoterapi, med særligt fokus på det ubevidste og
drømmearbejde.
    </>
  }
  billeder={[{ src: "/assets/images/terapeutisk-grundlag.webp", alt: "Skovsti i en bøgeskov med efterårsfarvede blade", width: 1000, height: 1250 }]}
>
        <Spalte>
          <p>En vigtig del af min træning har været fire års procesarbejde, som jeg afsluttede i 2026, hos instituttets
grundlæggere, Ole og Lene Vedfelt. Her modtog jeg mesterlærebaseret undervisning i
psykoterapeutisk praksis, drømme og meditation.</p>
          <p> Ole Vedfelt har en baggrund som jungiansk
analytiker og var medstifter af C.G. Jung Instituttet i København. Den jungianske dybdepsykologi er derfor helt central i den integrative psykoterapi på Vedfelt Instituttet.</p>
        </Spalte>
        <Spalte>
          <p>Ole er desuden kendt for sit omfattende
forfatterskabom bevidsthed, drømme og ubevidst intelligens, herunder det internationalt anerkendte
værk “Drømmenes dimensioner”.</p>
          <p>Både Ole og Lene var gennem mange år elever af meditationslæreren Bob Moore, hvis meditationer indgår som en fast del af undervisningen på Vedfelt
Instituttet.</p>
        </Spalte>
      </StabletSektion>
    </div>
  );
}
