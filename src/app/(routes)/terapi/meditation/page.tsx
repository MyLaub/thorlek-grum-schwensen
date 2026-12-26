
import type { Metadata } from "next";
import { StabletSektion, Spalte } from "../../../components/sektioner";;

export const metadata: Metadata = {
  title: "Meditation | Thorlek Grum-Schwensen",
  description: "Meditation kan være et nyttigt supplement til terapien. Få et gratis abonnement på Waking Up og anbefalinger til vipassana-retræter.",
};

export default function Meditation() {
  return (
    <>
      <h1 className="sr-only">Terapeutisk metode</h1>

      {/* billede tilføjes med: billede={{ src: "/assets/images/meditation.webp", alt: "" }} */}
      <StabletSektion
        id="meditation"
        label="Meditation"
        intro="Meditation kan være et nyttigt supplement til terapien og kan bl.a. bruges til at integrere og arbejde videre med det, der åbner sig i sessionerne. Den meditative opmærksomhed kan også anvendes i terapien til fx at arbejde med en kropsfornemmelse eller et indre billede. I virkeligheden er det dog meget mere end et terapeutisk redskab. Nedenfor finder du inspiration og anbefalinger, hvis du søger vejledning i meditation."
     billeder={[{ src: "/assets/images/meditation.webp", alt: "Maleri af en mediterende figur foran et træ omgivet af blomster", width: 960, height: 1289 }]}
     >
        <Spalte>
          <p>Min terapeutiske tilgang giver plads til spontant at vende opmærksomheden indad og undersøge det indre landskab undervejs i samtalen.</p>
          <p>Hvis du er interesseret, instruerer jeg gerne i simple meditations-, åndedræts- og afspændingsteknikker, som du
kan bruge i hverdagen uanset erfaring.</p>

          {/* obs der er her indsat et link til waking up, midt i <p>. alle links åbner automatisk i ny fane/vindue */}
          <p>
            Hvis du søger guidede meditationer, kan jeg som registreret behandler på meditationsappen{" "}
            <a href="https://www.wakingup.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-50">
              Waking Up
            </a>{" "}
            give dig et længere gratis abonnement. Ud over et bredt udvalg af meditationer tilbyder appen foredrag og samtaler om meditation og åndelig søgen.
          </p>
          <p>Jeg bruger selv den buddhistiske meditationsteknik vipassana, som betyder "indsigt" eller "at se tingene som de virkelig er".</p>
        </Spalte>

        <Spalte>
          <p>Jeg anbefaler følgende retræter*, hvis du
vil lære den under optimale betingelser:</p>
          <ul className="list-['-_'] space-y-2 pl-3">
            <li>
              <a href="https://indsigtsmeditation.dk" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-50">
                Meditationslærer Uffe Damborg
              </a>{" "}
              (Danmark)
            </li>
            <li>
              <a href="https://www.dhamma.org/da/index" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-50">
               S.N. Goenka
              </a>{" "}
              (Sydsverige og verden over)
            </li>
            <li>
              <a href="https://www.suanmokkh-idh.org" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-50">
                Suan Mokkh
              </a>{" "}
              (Thailand)
            </li>
          </ul>
          <p>Teknikken varierer en smule mellem de forskellige skoler, men essensen er den samme, og alle kan varmt anbefales. Er du i tvivl
om, hvilken du skal vælge, kan jeg hjælpe med at finde den, der passer bedst til dig.</p>
          <p className="text-sm italic md:text-base">*Jeg er ikke tilknyttet nogen af stederne, og dette er blot en anbefaling, fordi jeg selv har haft glæde af
deres retræter.</p>
        </Spalte>
      </StabletSektion>
    </>
  );
}