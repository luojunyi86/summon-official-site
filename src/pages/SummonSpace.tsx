import { useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowRight, Camera, CheckCircle2, MapPin, Moon, Sparkles, Train, UsersRound } from "lucide-react";
import { FAQAccordion } from "../components/interactive/FAQAccordion";
import { Footer } from "../components/layout/Footer";
import { ServiceSelector } from "../components/sections/ServiceSelector";
import { ButtonLink } from "../components/ui/ButtonLink";
import { Reveal } from "../components/ui/Reveal";
import type { BookingOutletContext } from "../layouts/MainLayout";
import type { FaqItem } from "../types";

const useCases = [
  {
    title: "Learn",
    kicker: "First rides / coaching",
    text: "Start with a trial session, 1-on-1 coaching, 1-on-2 lessons, skateboard basics and surfskate training.",
    audience: "Beginners, kids, adults restarting from zero",
    image: "/photos/summonspace/skate-day-session.jpg",
  },
  {
    title: "Wait",
    kicker: "Parents / friends",
    text: "A compact parent rest area designed for waiting, watching lessons and talking with the SUMMON team.",
    audience: "Parents, partners, friends, first-time visitors",
    image: "/photos/summonspace/night-ramp.jpg",
  },
  {
    title: "Skate",
    kicker: "Open skate / practice",
    text: "Open skate, daily practice and a real space for skaters to move, meet and stay connected.",
    audience: "Skaters who need a daily place to move",
    image: "/photos/summonspace/blue-night-session.jpg",
  },
  {
    title: "Gather",
    kicker: "Events / sessions",
    text: "Small events, skate nights, workshops, parties and community sessions.",
    audience: "Skate crews, schools, communities, event hosts",
    image: "/photos/summonspace/new-year-gathering.jpg",
  },
  {
    title: "Create",
    kicker: "Content / shooting",
    text: "A clean skate-ready environment for short videos, product shots, event records and brand content.",
    audience: "Creators, photographers, brands, media teams",
    image: "/photos/summonspace/board-detail-night.jpg",
  },
  {
    title: "Collaborate",
    kicker: "Brand / culture",
    text: "Brand pop-ups, co-branded activities, product drops and culture-led collaborations.",
    audience: "Brands, retailers, cultural projects",
    image: "/photos/summonspace/skate-day-group.jpg",
  },
];

const insideItems = [
  { title: "Skate Area", text: "A real skate space for practice, lessons and community sessions.", image: "/photos/summonspace/blue-night-session.jpg" },
  { title: "Lesson Zone", text: "A beginner-friendly setup for first rides, basic movements and progression.", image: "/photos/summonspace/skate-day-session.jpg" },
  { title: "Parent Rest Area", text: "A place for parents to sit, wait, watch and ask about lessons.", image: "/photos/summonspace/night-ramp.jpg" },
  { title: "Service Window", text: "The entry point for booking, check-in, course consultation and event information.", image: "/photos/summonspace/new-year-gathering.jpg" },
  { title: "Brand Display", text: "A compact display area for SUMMON products, stickers, apparel and collaboration materials.", image: "/photos/summonspace/board-detail-night.jpg" },
  { title: "Event Setup", text: "A flexible setting for workshops, drops, parties and skate-related gatherings.", image: "/photos/summonspace/skate-day-group.jpg" },
  { title: "Content Corner", text: "A clean visual setup for filming, product photos and social content.", image: "/photos/summonspace/board-detail-night.jpg" },
  { title: "Night Lighting", text: "A different atmosphere after dark, built for night skating and community gatherings.", image: "/photos/summonspace/night-ramp.jpg" },
];

const flowSteps = [
  {
    title: "Book",
    text: "Reserve a lesson, event, shooting session or collaboration through WeChat.",
    image: "/photos/summonspace/blue-night-session.jpg",
  },
  {
    title: "Arrive",
    text: "Find SUMMON at Times Fanghuali, CR8-L1, near Hanxi Changlong Station Exit G.",
    image: "/photos/summonspace/night-ramp.jpg",
  },
  {
    title: "Check in",
    text: "Meet the team at the service window and confirm your session.",
    image: "/photos/summonspace/new-year-gathering.jpg",
  },
  {
    title: "Skate / Wait / Join",
    text: "Take a lesson, practice, wait in the rest area, or join the event.",
    image: "/photos/summonspace/blue-night-session.jpg",
  },
  {
    title: "Stay connected",
    text: "Follow SUMMON for lessons, open skate, events, drops and community updates.",
    image: "/photos/summonspace/skate-day-group.jpg",
  },
];

const gallery = [
  { src: "/photos/summonspace/blue-night-session.jpg", label: "Night Session", size: "wide" },
  { src: "/photos/summonspace/night-ramp.jpg", label: "Arrival / Waiting", size: "small" },
  { src: "/photos/summonspace/skate-day-session.jpg", label: "Skate Day", size: "tall" },
  { src: "/photos/summonspace/new-year-gathering.jpg", label: "Event Setup", size: "small" },
  { src: "/photos/summonspace/board-detail-night.jpg", label: "Content Corner", size: "wide" },
  { src: "/photos/summonspace/skate-day-group.jpg", label: "Open Skate", size: "small" },
  { src: "/photos/summonspace/new-year-gathering.jpg", label: "Gather", size: "small" },
];

const spaceFaqs: FaqItem[] = [
  { id: "trial", category: "Lessons", question: "How do I book a trial lesson?", answer: "Add WeChat: summonhb, or use the booking button on this page. Tell us the age, number of people, level and preferred time." },
  { id: "beginner", category: "Lessons", question: "Can beginners come?", answer: "Yes. SUMMONSPACE is designed for first rides, basic training and beginner-friendly progression." },
  { id: "parents", category: "Parents", question: "Can parents wait inside?", answer: "Yes. The parent rest area is designed for waiting, watching and course consultation." },
  { id: "visit", category: "Visit", question: "Can I just visit or watch?", answer: "Yes. You can visit SUMMON, check the space and talk with the team before booking." },
  { id: "brand", category: "Collaboration", question: "Can brands use the space?", answer: "Yes. SUMMONSPACE can support pop-ups, small events, product drops and skate-related collaborations." },
  { id: "shoot", category: "Content", question: "Can we shoot content here?", answer: "Yes. The space can be used for product photos, short videos, event content and skate visuals. Commercial shoots should be confirmed in advance." },
  { id: "metro", category: "Location", question: "How do I get there?", answer: "Take the metro to Hanxi Changlong Station, Exit G. SUMMON is located at Times Fanghuali, CR8-L1." },
  { id: "venue-rules", category: "Rules", question: "在哪里查看场地规则与进场须知？", answer: "购票或课程核销前，请阅读 SUMMON 场地运营与使用规则 V2.0 及进场须知。", href: "/summon-space/venue-rules", linkLabel: "打开规则文件" },
];

function SpaceCtaRow({ onBook }: { onBook: () => void }) {
  return (
    <div className="space-cta-row">
      <ButtonLink onClick={onBook}>Book a Session</ButtonLink>
      <ButtonLink onClick={onBook} variant="light">Plan an Event</ButtonLink>
      <ButtonLink href="#summonspace-location" variant="outline">Visit SUMMON</ButtonLink>
    </div>
  );
}

export function SummonSpace() {
  const { openWechat } = useOutletContext<BookingOutletContext>();
  const [activeUse, setActiveUse] = useState(0);
  const [activeInside, setActiveInside] = useState(0);
  const [activeFlow, setActiveFlow] = useState(0);
  const flowRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: flowRef,
    offset: ["start 65%", "end 45%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reducedMotion) return;
    const index = Math.min(flowSteps.length - 1, Math.max(0, Math.floor(latest * flowSteps.length)));
    setActiveFlow(index);
  });

  const activeUseCase = useCases[activeUse];
  const activeInsideItem = insideItems[activeInside];
  const activeFlowStep = flowSteps[activeFlow];

  return (
    <>
      <section className="section summonspace-hero" aria-labelledby="summonspace-title">
        <motion.img
          src="/photos/summonspace/blue-night-session.jpg"
          alt="SUMMONSPACE night skate session"
          initial={reducedMotion ? false : { scale: 1.06 }}
          animate={reducedMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <div className="summonspace-hero__shade" />
        <motion.div
          className="summonspace-hero__copy"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Space product / Guangzhou</p>
          <h1 id="summonspace-title">SUMMONSPACE</h1>
          <span>A skate-led space for lessons, parents, events and community.</span>
          <SpaceCtaRow onBook={openWechat} />
        </motion.div>
        <div className="space-scroll-path" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </section>

      <Reveal>
        <section className="section space-usecases" aria-labelledby="space-usecases-title">
          <div className="space-section-heading">
            <p className="eyebrow">Use SUMMONSPACE for</p>
            <h2 id="space-usecases-title">Six ways the space gets used.</h2>
          </div>
          <div className="space-usecases__stage">
            <motion.figure key={activeUseCase.image} initial={reducedMotion ? false : { opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.42 }}>
              <img src={activeUseCase.image} alt={`${activeUseCase.title} at SUMMONSPACE`} />
              <figcaption>{activeUseCase.kicker}</figcaption>
            </motion.figure>
            <div className="space-usecases__cards" role="list">
              {useCases.map((item, index) => (
                <button
                  className={index === activeUse ? "is-active" : ""}
                  key={item.title}
                  type="button"
                  onClick={() => setActiveUse(index)}
                  onFocus={() => setActiveUse(index)}
                  onMouseEnter={() => setActiveUse(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.title}</strong>
                  <small>{item.text}</small>
                  <em>{item.audience}</em>
                </button>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section space-inside" aria-labelledby="space-inside-title">
          <div className="space-inside__copy">
            <p className="eyebrow">What&apos;s inside</p>
            <h2 id="space-inside-title">A compact skate park with real daily functions.</h2>
            <p>{activeInsideItem.text}</p>
          </div>
          <motion.figure key={activeInsideItem.image} initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36 }}>
            <img src={activeInsideItem.image} alt={activeInsideItem.title} />
            <figcaption>{activeInsideItem.title}</figcaption>
          </motion.figure>
          <div className="space-inside__grid">
            {insideItems.map((item, index) => (
              <button
                className={index === activeInside ? "is-active" : ""}
                key={item.title}
                type="button"
                onClick={() => setActiveInside(index)}
                onFocus={() => setActiveInside(index)}
                onMouseEnter={() => setActiveInside(index)}
              >
                <Sparkles size={18} aria-hidden="true" />
                <strong>{item.title}</strong>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      <section ref={flowRef} className="section space-flow" aria-labelledby="space-flow-title">
        <div className="space-flow__sticky">
          <motion.figure key={activeFlowStep.image} initial={reducedMotion ? false : { opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>
            <img src={activeFlowStep.image} alt={`${activeFlowStep.title} at SUMMONSPACE`} />
          </motion.figure>
          <article>
            <p className="eyebrow">How it works</p>
            <h2 id="space-flow-title">{activeFlowStep.title}</h2>
            <p>{activeFlowStep.text}</p>
          </article>
        </div>
        <div className="space-flow__steps">
          {flowSteps.map((step, index) => (
            <button
              className={index === activeFlow ? "is-active" : ""}
              key={step.title}
              type="button"
              onClick={() => setActiveFlow(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
              <small>{step.text}</small>
            </button>
          ))}
        </div>
      </section>

      <Reveal>
        <section id="summonspace-location" className="section space-location" aria-labelledby="space-location-title">
          <article>
            <p className="eyebrow">Location</p>
            <h2 id="space-location-title">Arrive from Hanxi Changlong Exit G.</h2>
            <address>
              广州市番禺区汉溪大道东 182 号<br />
              时代芳华里 CR8-L1 铺
            </address>
            <div className="space-location__metro">
              <Train aria-hidden="true" />
              <span>汉溪长隆站 G 出口</span>
            </div>
          </article>
          <div className="space-location__map" aria-label="SUMMONSPACE arrival details">
            <MapPin aria-hidden="true" />
            <strong>SUMMON</strong>
            <span>CR8-L1</span>
            <i />
          </div>
          <div className="space-location__chips" aria-label="Good for">
            {["Trial lessons", "Parent waiting", "Open skate", "Brand events", "Content shooting", "Community gatherings"].map((item) => (
              <span key={item}><CheckCircle2 size={16} aria-hidden="true" />{item}</span>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section space-gallery" aria-labelledby="space-gallery-title">
          <div className="space-section-heading">
            <p className="eyebrow">Gallery</p>
            <h2 id="space-gallery-title">Real space, real sessions.</h2>
          </div>
          <div className="space-gallery__grid">
            {gallery.map((item, index) => (
              <motion.figure
                className={`space-gallery__item space-gallery__item--${item.size}`}
                key={`${item.src}-${item.label}`}
                initial={reducedMotion ? false : { opacity: 1, y: 34 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: index * 0.05, ease: "easeOut" }}
              >
                <img src={item.src} alt={`SUMMONSPACE ${item.label}`} />
                <figcaption>{item.label}</figcaption>
              </motion.figure>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section space-access-heading" aria-labelledby="space-access-title">
          <p className="eyebrow">Tickets / Courses / Membership</p>
          <h2 id="space-access-title">门票、课程套餐与会员月卡</h2>
          <p>先选择使用方式，再按当前购买页面或前台付款前确认的信息核对价格、有效期、可用时段和退改条件。</p>
        </section>
      </Reveal>

      <ServiceSelector onBook={openWechat} />

      <Reveal>
        <section className="section space-faq faq-section">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>Questions before you come.</h2>
            <p>Lessons, parent waiting, brand events, shooting and arrival are handled here.</p>
          </div>
          <FAQAccordion items={spaceFaqs} />
        </section>
      </Reveal>

      <Reveal>
        <section className="section space-final-cta" aria-labelledby="space-final-title">
          <div>
            <p className="eyebrow">SUMMONSPACE</p>
            <h2 id="space-final-title">Book the space around the way you want to use it.</h2>
            <SpaceCtaRow onBook={openWechat} />
          </div>
          <aside>
            <UsersRound aria-hidden="true" />
            <Camera aria-hidden="true" />
            <Moon aria-hidden="true" />
            <span>WeChat: summonhb</span>
          </aside>
        </section>
      </Reveal>
      <Footer />
    </>
  );
}
