import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import heroVideo from "@/assets/hero-travel-video.mp4.asset.json";
import resortGetaway from "@/assets/resort-getaway.jpg";
import hotelSavings from "@/assets/hotel-savings.jpg";
import cruiseAdventure from "@/assets/cruise-adventure.jpg";
import worldTour from "@/assets/world-tour.jpg";
import travelConsultation from "@/assets/travel-consultation.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Travorium — Voyagez plus, payez moins" },
      {
        name: "description",
        content:
          "Accès exclusif à des tarifs membres sur 2000+ resorts, hôtels, croisières et voyages organisés. Réservez un appel découverte et voyagez autrement.",
      },
      {
        property: "og:title",
        content: "Travorium — Voyagez plus, payez moins avec des tarifs membres exclusifs.",
      },
      {
        property: "og:description",
        content:
          "2000+ resorts, tarifs membres jusqu'à 60% de réduction, World Tours et croisières exclusives. Réservez votre appel découverte.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="font-sans text-ocean bg-white">
      <Navigation />
      <Hero />
      <Benefits />
      <Destinations />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  );
}

function Navigation() {
  return (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-6 mix-blend-difference text-white">
      <a href="#" className="text-2xl font-serif tracking-widest uppercase">
        Travorium
      </a>
      <div className="hidden md:flex space-x-12 text-xs uppercase tracking-[0.2em] font-medium">
        <a href="#destinations" className="hover:text-gold transition-colors">
          Destinations
        </a>
        <a href="#how-it-works" className="hover:text-gold transition-colors">
          Comment ça marche
        </a>
        <a href="#testimonials" className="hover:text-gold transition-colors">
          Témoignages
        </a>
      </div>
      <Link
        to="/contact"
        className="px-6 py-2 border border-white/30 rounded-full text-[10px] uppercase tracking-widest hover:bg-white hover:text-ocean transition-all"
      >
        Appel découverte
      </Link>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={resortGetaway}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroVideo.url} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-ocean/40" />
      <div className="relative z-10 text-center px-4">
        <h1 className="font-serif text-5xl md:text-8xl text-white italic mb-6 leading-tight">
          Voyagez plus, <br />
          dépensez moins
        </h1>
        <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light tracking-wide mb-10">
          Accès privilégié aux tarifs membres Travorium : 2000+ resorts, hôtels,
          croisières et voyages organisés à prix imbattables.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a
            href="#destinations"
            className="px-10 py-4 bg-gold text-white uppercase tracking-widest text-xs font-medium hover:bg-gold/90 transition-all"
          >
            Découvrir les offres
          </a>
          <Link
            to="/contact"
            className="px-10 py-4 border border-white text-white uppercase tracking-widest text-xs font-medium hover:bg-white hover:text-ocean transition-all"
          >
            Réserver un appel
          </Link>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    { value: "2000+", label: "Resorts partenaires" },
    { value: "60%", label: "Jusqu'à 60% de réduction" },
    { value: "65+", label: "Pays couverts" },
    { value: "Offert", label: "Votre premier séjour offert" },
  ];

  return (
    <section className="bg-sand py-16 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {benefits.map((benefit) => (
          <div key={benefit.label}>
            <div className="font-serif text-4xl md:text-5xl text-gold mb-2">
              {benefit.value}
            </div>
            <div className="text-xs uppercase tracking-widest text-ocean/70">
              {benefit.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Destinations() {
  const [activeIndex, setActiveIndex] = useState(0);

  const destinations = [
    {
      image: resortGetaway,
      title: "Resort Getaways",
      description:
        "2000+ resorts avec points de voyage — tarifs membres exclusifs et offres de bienvenue pour votre premier séjour.",
      alt: "Resort tropical avec piscine à débordement au coucher du soleil",
    },
    {
      image: hotelSavings,
      title: "Hotel Savings",
      description:
        "Jusqu'à 60% de réduction sur des hôtels premium dans le monde entier.",
      alt: "Suite d'hôtel de luxe avec vue sur la ville au crépuscule",
    },
    {
      image: cruiseAdventure,
      title: "Cruise Adventures",
      description:
        "Croisières aux quatre coins du monde avec des tarifs exclusifs membres.",
      alt: "Paquebot de croisière dans des eaux turquoise au coucher du soleil",
    },
    {
      image: worldTour,
      title: "World Tours",
      description:
        "Voyages organisés membres-only vers les destinations les plus prisées.",
      alt: "Groupe de voyageurs avec un guide devant un temple au coucher du soleil",
    },
  ];

  const next = () => setActiveIndex((i) => (i + 1) % destinations.length);
  const prev = () =>
    setActiveIndex((i) => (i - 1 + destinations.length) % destinations.length);

  return (
    <section id="destinations" className="py-24 px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">
            Expériences membres
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-ocean">
            Des voyages conçus pour tous les goûts.
          </h2>
        </div>
        <div className="pb-2 flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Précédent"
            className="w-12 h-12 rounded-full border border-ocean/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Suivant"
            className="w-12 h-12 rounded-full border border-ocean/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          >
            →
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {destinations.map((destination) => (
            <div key={destination.title} className="w-full flex-shrink-0">
              <DestinationCard {...destination} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {destinations.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Aller à la diapositive ${index + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === activeIndex ? "bg-gold" : "bg-ocean/20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function DestinationCard({
  image,
  title,
  description,
  alt,
}: {
  image: string;
  title: string;
  description: string;
  alt: string;
}) {
  return (
    <div className="group cursor-pointer">
      <div className="overflow-hidden mb-6 aspect-[3/4]">
        <img
          src={image}
          alt={alt}
          width={1024}
          height={1376}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 bg-sand"
        />
      </div>
      <h3 className="font-serif text-2xl mb-2">{title}</h3>
      <p className="text-sm text-ocean/60 leading-relaxed">{description}</p>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-sand py-24 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <img
            src={travelConsultation}
            alt="Conseillère voyage présentant une plateforme de réservation à une cliente"
            width={1200}
            height={1200}
            loading="lazy"
            className="aspect-square w-full object-cover bg-white"
          />
        </div>
        <div className="w-full md:w-1/2">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
            Accès membre Travorium
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-ocean mb-8 leading-tight">
            Comment accéder aux meilleurs tarifs ?
          </h2>
          <p className="text-ocean/70 text-lg mb-8 leading-relaxed">
            En 35 min, je vous explique comment fonctionne l'adhésion Travorium
            et comment accéder à des tarifs normalement réservés aux
            professionnels du voyage.
          </p>
          <ol className="space-y-6 mb-10">
            <li className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-ocean text-white flex items-center justify-center text-xs font-bold">
                1
              </span>
              <div>
                <h4 className="font-serif text-lg mb-1">Appel découverte</h4>
                <p className="text-sm text-ocean/60">
                  On discute de vos envies et je vous présente le fonctionnement de
                  Travorium pour choisir la formule la plus adaptée à votre mode de
                  voyage.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-ocean text-white flex items-center justify-center text-xs font-bold">
                2
              </span>
              <div>
                <h4 className="font-serif text-lg mb-1">Activation membre</h4>
                <p className="text-sm text-ocean/60">
                  Vous accédez à la plateforme de réservation et à vos points de
                  voyage mensuels.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-ocean text-white flex items-center justify-center text-xs font-bold">
                3
              </span>
              <div>
                <h4 className="font-serif text-lg mb-1">Vous voyagez</h4>
                <p className="text-sm text-ocean/60">
                  Resorts, hôtels, croisières et World Tours aux meilleurs prix.
                </p>
              </div>
            </li>
          </ol>
          <Link
            to="/contact"
            className="inline-block px-12 py-5 bg-ocean text-white uppercase tracking-[0.2em] text-xs font-bold hover:bg-ocean/90 transition-all"
          >
            Planifier votre appel
          </Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote:
        "Nous avons économisé plus de 40% sur notre séjour à Cancun par rapport au prix public. Le même resort, la même suite, un service irréprochable.",
      author: "Sophie & Laurent M. • Lyon",
    },
    {
      quote:
        "Sans Travorium, nous n'aurions jamais pu nous offrir le Bali que nous rêvions. Nous avons payé 35% moins cher que Booking pour une villa avec piscine privée.",
      author: "Marc & Julie T. • Bordeaux",
    },
    {
      quote:
        "Une croisière dans les îles grecques à moitié prix. Santorin, Mykonos, Rhodes… un voyage que je croyais inaccessible devenu réalité grâce aux tarifs membres.",
      author: "Karim B. • Marseille",
    },
  ];

  return (
    <section id="testimonials" className="py-24 px-8 bg-sand">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="mb-6 flex justify-center">
            <div className="flex gap-1">
              <div className="w-1 h-1 rounded-full bg-gold" />
              <div className="w-1 h-1 rounded-full bg-gold" />
              <div className="w-1 h-1 rounded-full bg-gold" />
            </div>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-ocean">
            Ils ont voyagé autrement.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="bg-white p-8 md:p-10 flex flex-col justify-between"
            >
              <p className="font-serif text-xl md:text-2xl text-ocean italic leading-relaxed mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="uppercase tracking-widest text-xs font-bold text-ocean/70">
                {testimonial.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="py-24 px-8 border-t border-ocean/5">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl text-center mb-16">
          Questions fréquentes
        </h2>
        <div className="space-y-8">
          <div className="border-b border-ocean/10 pb-6">
            <h4 className="text-sm uppercase tracking-widest font-bold mb-3">
              Qu'est-ce que Travorium ?
            </h4>
            <p className="text-ocean/60 text-sm leading-relaxed">
              Travorium est un club de voyage par abonnement qui donne accès à
              des tarifs de gros sur hôtels, resorts, croisières, locations de
              voitures et activités, dans plus de 65 pays.
            </p>
          </div>
          <div className="border-b border-ocean/10 pb-6">
            <h4 className="text-sm uppercase tracking-widest font-bold mb-3">
              Les économies sont-elles réelles ?
            </h4>
            <p className="text-ocean/60 text-sm leading-relaxed">
              Oui. Les membres bénéficient de tarifs jusqu'à 60% inférieurs au
              prix public sur les hôtels, et de points de voyage applicables sur
              plus de 2000 resorts, pouvant offrir votre premier séjour sur
              certains resorts selon les promotions en cours. Les économies réelles
              varient selon les destinations, les dates et les disponibilités.
            </p>
          </div>
          <div className="border-b border-ocean/10 pb-6">
            <h4 className="text-sm uppercase tracking-widest font-bold mb-3">
              Pourquoi passer par Travorium ?
            </h4>
            <p className="text-ocean/60 text-sm leading-relaxed">
              Je vous accompagne dans le choix de votre formule, l'activation de votre
              compte et la recherche de vos premières destinations. Vous avez accès
              à un suivi personnalisé, pas seulement à une plateforme.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-ocean py-32 px-8 text-center text-white relative overflow-hidden">
      <div className="relative z-10">
        <span className="text-gold uppercase tracking-[0.4em] text-xs mb-8 block">
          Commencez votre prochain voyage
        </span>
        <h2 className="font-serif text-5xl md:text-7xl mb-12">
          Le monde vous attend.
        </h2>
        <Link
          to="/contact"
          className="inline-block px-16 py-6 border border-gold text-gold hover:bg-gold hover:text-white transition-all uppercase tracking-widest text-sm font-bold"
        >
          Prendre rendez-vous
        </Link>
      </div>
      <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40 gap-8">
        <div>&copy; 2024 Travorium</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Confidentialité
          </a>
        </div>
        <div />
      </div>
    </section>
  );
}
