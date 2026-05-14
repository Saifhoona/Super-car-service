import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Star, BadgeCheck, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/LG9TdJiDJmn1BhxE9";

const reviews = [
  {
    name: "Farooq Gondal",
    initials: "F",
    accent: "bg-violet-700",
    time: "1 month ago",
    text: "Dedicated staff and auto enthusiast owner. I would trust them with my cars any day. They explain the issue clearly, give fair pricing and get the work done properly.",
  },
  {
    name: "Mudassir Qureshi",
    initials: "M",
    accent: "bg-slate-700",
    time: "1 month ago",
    text: "Took my Ford Mustang to Station One Autos in Al Quoz for car modification in Dubai, and I'm extremely happy with the results.",
  },
  {
    name: "Muhammad Hamzah W.",
    initials: "M",
    accent: "bg-orange-600",
    time: "1 month ago",
    text: "Amazing staff, very considerate prices and a humble owner. Recommend 10/10.",
  },
  {
    name: "Basamh Qureshi",
    initials: "B",
    accent: "bg-purple-600",
    time: "6 days ago",
    text: "Went for suspension repair in Dubai for my BMW E46. The ride quality had become quite stiff, but Station One Autos restored it perfectly. Very satisfied with their Al Quoz workshop service.",
  },
  {
    name: "Aliyan Khan",
    initials: "A",
    accent: "bg-amber-700",
    time: "2 weeks ago",
    text: "I had an excellent experience at this garage. The service was outstanding and truly worth every penny.",
  },
];

const googleActions = [
  {
    title: "View all Google reviews",
    text: "Open Station One Autos on Google to read every customer review and see the latest feedback directly from Google.",
    cta: "Open reviews",
  },
  {
    title: "Check the Google profile",
    text: "See the workshop location, rating, photos, directions, and customer comments before you visit.",
    cta: "View profile",
  },
  {
    title: "Share your experience",
    text: "Already visited us? Your review helps other car owners choose a workshop they can trust.",
    cta: "Leave a review",
  },
];

function GoogleMark({ className = "" }) {
  return (
    <span className={`font-inter font-black tracking-tight ${className}`} aria-label="Google">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

function RatingStars({ size = "w-6 h-6" }) {
  return (
    <div className="flex items-center gap-1 text-[#FACC15]" aria-label="5 star rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={`${size} fill-current stroke-current`} />
      ))}
    </div>
  );
}

export default function GoogleReviewsSection() {
  const scrollRef = useRef(null);

  const scrollReviews = (direction) => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -380 : 380;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="content-auto py-20 md:py-28 bg-black border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-12 items-center">
          <motion.a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55 }}
            className="group rounded-2xl border border-primary/25 bg-secondary/20 p-8 text-center lg:text-left hover:border-primary/55 transition-colors duration-300"
          >
            <span className="text-xs font-inter font-medium tracking-[0.3em] uppercase text-primary mb-4 block">
              Google Reviews
            </span>
            <h2 className="font-syne font-extrabold text-3xl text-foreground mb-5">
              Excellent
            </h2>
            <RatingStars size="w-9 h-9" />
            <p className="mt-5 text-base text-muted-foreground font-inter">
              Based on <span className="text-foreground font-bold">9 reviews</span>
            </p>
            <GoogleMark className="mt-4 block text-4xl" />
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-inter font-semibold uppercase tracking-wide text-primary">
              Read on Google <ExternalLink className="w-4 h-4" />
            </span>
          </motion.a>

          <div className="relative min-w-0">
            <div className="absolute -left-5 top-1/2 z-10 hidden md:block">
              <button
                type="button"
                onClick={() => scrollReviews("left")}
                className="w-11 h-11 rounded-full bg-secondary border border-border text-foreground flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Previous Google reviews"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {reviews.map((review, index) => (
                <motion.a
                  key={review.name}
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group min-h-72 min-w-[300px] md:min-w-[360px] lg:min-w-[350px] snap-start rounded-2xl border border-border bg-[#1A1A1A] p-6 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4 min-w-0">
                      <span className={`w-12 h-12 rounded-full ${review.accent} flex items-center justify-center text-xl font-syne font-bold text-white flex-shrink-0`}>
                        {review.initials}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-syne font-bold text-lg text-foreground truncate">
                          {review.name}
                        </h3>
                        <p className="text-sm text-muted-foreground font-inter">
                          {review.time}
                        </p>
                      </div>
                    </div>
                    <GoogleMark className="text-2xl leading-none flex-shrink-0" />
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <RatingStars size="w-5 h-5" />
                    <BadgeCheck className="w-5 h-5 fill-[#4285F4] text-white" />
                  </div>

                  <p className="text-base text-foreground/90 font-inter leading-relaxed line-clamp-5">
                    {review.text}
                  </p>
                  <span className="mt-5 inline-block text-sm text-muted-foreground font-inter group-hover:text-primary transition-colors">
                    Read more
                  </span>
                </motion.a>
              ))}

              {googleActions.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: (reviews.length + index) * 0.08 }}
                  className="group min-h-72 min-w-[300px] md:min-w-[360px] lg:min-w-[350px] snap-start rounded-2xl border border-primary/25 bg-primary/10 p-6 hover:border-primary/60 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <GoogleMark className="block text-3xl mb-4" />
                      <h3 className="font-syne font-bold text-xl text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <ExternalLink className="w-5 h-5 text-primary flex-shrink-0" />
                  </div>
                  <p className="text-base text-muted-foreground font-inter leading-relaxed">
                    {item.text}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-inter font-semibold uppercase tracking-wide text-primary">
                    {item.cta} <ChevronRight className="w-4 h-4" />
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-center gap-3 md:hidden">
              <button
                type="button"
                onClick={() => scrollReviews("left")}
                className="w-11 h-11 rounded-full bg-secondary border border-border text-foreground flex items-center justify-center"
                aria-label="Previous Google reviews"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews("right")}
                className="w-11 h-11 rounded-full bg-secondary border border-border text-foreground flex items-center justify-center"
                aria-label="Next Google reviews"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="absolute -right-5 top-1/2 z-10 hidden md:block">
              <button
                type="button"
                onClick={() => scrollReviews("right")}
                className="w-11 h-11 rounded-full bg-secondary border border-border text-foreground flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Next Google reviews"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
