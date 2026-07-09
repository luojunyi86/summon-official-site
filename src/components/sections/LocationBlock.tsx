import { MapPin } from "lucide-react";
import { contact } from "../../data/contact";
import { tickerWords } from "../../data/features";
import { ButtonLink } from "../ui/ButtonLink";
import { Reveal } from "../ui/Reveal";

export function LocationBlock({ onBook }: { onBook: () => void }) {
  return (
    <Reveal>
      <section className="section location-block">
        <div className="location-card">
          <p className="eyebrow">Location</p>
          <h2>来到 SUMMON，不需要绕路</h2>
          <p>
            SUMMON 位于广州番禺区汉溪大道东 182 号时代芳华里 CR8-L1 铺，靠近汉溪长隆地铁站 G 出口。无论是来上体验课、自由滑行、参加活动，还是和朋友一起过来休息，都能很快找到。
          </p>
          <div className="button-row">
            <ButtonLink href={contact.mapUrl} variant="dark">Get directions</ButtonLink>
            <ButtonLink variant="outline" onClick={onBook}>Book your Session</ButtonLink>
          </div>
        </div>
        <div className="location-map">
          <MapPin size={42} />
          <strong>{contact.venue}</strong>
          <span>{contact.address}</span>
          <small>{contact.metro}</small>
        </div>
        <div className="ticker" aria-hidden="true">
          <div>
            {[...tickerWords, ...tickerWords].map((word, index) => (
              <span key={`${word}-${index}`}>{word}</span>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
