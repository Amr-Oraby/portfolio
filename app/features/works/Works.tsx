"use client";

import { useEffect, useRef, useState } from "react";
import { fraunces } from "@/public/fonts/Fraunces";
import { ChevronLeft, ChevronRight } from "lucide-react";
import LeftSideLabel from "../hero/LeftSideLabel";
import RightSideLabel from "../hero/RightSideLabel";
import ProjectCard, { Project } from "./ProjectCard";
import styles from "./works.module.css";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const ALL_CATEGORIES = ["ALL", "REALTIME", "E-COMMERCE", "BOOKING SYSTEM"] as const;
type Category = (typeof ALL_CATEGORIES)[number];

const projects: Project[] = [
  {
    index: "01",
    category: "REALTIME",
    title: "Razeen Auctions",
    description:
      "Bilingual (Arabic RTL / English) live car auction and direct-sale marketplace featuring real-time bidding with Socket.IO, wallet deposits, online payments, and FCM push notifications.",
    tags: ["NEXT.JS", "TYPESCRIPT", "SOCKET.IO", "FCM", "RTL"],
    link: "https://razeen-auctions.vercel.app",
    image: "/images/razeeen-bg.webp",
  },
  {
    index: "02",
    category: "E-COMMERCE",
    title: "Isaria Fragrances",
    description:
      "A luxury perfume e-commerce storefront with full Arabic/RTL support, mobile-first performance, and secure checkout.",
    tags: ["NEXT.JS", "TYPESCRIPT", "RTL"],
    link: "https://isaria-perfume.shop",
    image: "/images/pr1.png",
  },
  {
    index: "03",
    category: "BOOKING SYSTEM",
    title: "Almoatamer",
    description:
      "Umrah booking platform with Google & Facebook auth, online payments, order management, and a 70+ page dashboard.",
    tags: ["NEXT.JS", "AUTH", "PAYMENTS"],
    link: "https://almoatamer.vercel.app/",
    image: "/images/pr2.png",
  },
  {
    index: "04",
    category: "E-COMMERCE",
    title: "PlatesHub",
    description:
      "Premium car & motorcycle plates marketplace with RTL Arabic support, Stripe payments, and a seamless browsing experience. Front-end development.",
    tags: ["NEXT.JS", "TYPESCRIPT", "SHADCN", "STRIPE", "TAILWIND"],
    link: "https://plateshub.vercel.app/ar",
    image: "/images/pr3.png",
  },
  {
    index: "05",
    category: "E-COMMERCE",
    title: "Tamrna",
    description:
      "Food e-commerce platform with a full ordering flow, RTL Arabic support, Stripe payments, and a modern storefront experience. Front-end development.",
    tags: ["NEXT.JS", "TYPESCRIPT", "SHADCN", "STRIPE", "TAILWIND"],
    link: "https://tamrna-demo.vercel.app/",
    image: "/images/pr4.png",
  },
];

export default function Works() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>("ALL");
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  /* ── IntersectionObserver ───────────────────────── */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50 && rect.bottom > 0) {
      setInView(true);
      return;
    }
    if (typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* ── Carousel API state ─────────────────────────── */
  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);

  // Reset carousel when filter changes
  useEffect(() => { api?.scrollTo(0); }, [activeCategory, api]);

  const filtered =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div
      ref={sectionRef}
      id="works"
      className={`min-h-[600px] relative py-4 sm:py-15 ${inView ? styles.inView : ""}`}
    >
      {/* Badge */}
      <div className={`-mb-5 sm:m-0 px-5 sm:px-15 flex items-center text-[12px] text-main-gray ${styles.sectionBadge}`}>
        <span className="w-2 h-2 bg-foreground rounded-full mr-3" />
        <span>PROJECTS</span>
      </div>

      <div className="flex flex-col gap-10 sm:gap-16 px-5 sm:px-10 md:px-15 pr-5 sm:pr-14 md:pr-24 relative">
        <LeftSideLabel sectionNum={3} />
        <RightSideLabel />

        {/* Header */}
        <div className="flex flex-col sm:flex-row gap-6 md:gap-8 xl:gap-20 justify-between items-start">
          <div className={`${fraunces.className} pt-10 sm:ml-6 -space-y-4 font-light text-foreground`}>
            <div className={styles.lineMask}>
              <h1 className={`text-[60px] xl:text-[80px] tracking-tight leading-none ${styles.headingLine1}`}>
                Selected
              </h1>
            </div>
            <div className={styles.lineMask}>
              <h1 className={`text-[60px] xl:text-[80px] tracking-tight leading-none italic -skew-x-6 ${styles.headingLine2}`}>
                works.
              </h1>
            </div>
          </div>

          <div className="flex flex-col gap-4 max-w-[380px] lg:mt-10">
            <p className={`text-sm text-main-gray leading-relaxed text-right ${styles.narrativeText}`}>
              A curated collection of products I've architected and designed —
              from e-commerce frontends to interactive mathematical tools.
            </p>
            <div className={`flex items-center justify-end gap-4 ${styles.tagline}`}>
              <span className="text-[9px] text-main-gray tracking-[0.2em] font-bold uppercase">
                RECENTLY SHIPPED — 2024 / 2025
              </span>
            </div>
          </div>
        </div>

        {/* Filter bar + nav arrows */}
        <div className={`flex items-center justify-between sm:ml-6 ${styles.filterRow}`}>
          <div className="flex items-center gap-2 flex-wrap">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-[9px] font-bold tracking-[0.18em] uppercase border transition-colors duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-main-gray border-border hover:border-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => api?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous"
              className={`w-8 h-8 border border-border flex items-center justify-center transition-colors duration-200 ${
                canPrev ? "hover:bg-foreground hover:text-background cursor-pointer" : "opacity-30 cursor-default"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => api?.scrollNext()}
              disabled={!canNext}
              aria-label="Next"
              className={`w-8 h-8 border border-border flex items-center justify-center transition-colors duration-200 ${
                canNext ? "hover:bg-foreground hover:text-background cursor-pointer" : "opacity-30 cursor-default"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel — 3 cards visible, 4th peeks from right edge */}
        <div className={`sm:ml-6 overflow-x-clip ${styles.carouselWrapper}`}>
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              dragFree: false,
              slidesToScroll: 1,
            }}
            className="w-full"
          >
            {/* viewportClassName="overflow-visible" lets slides peek past the edge */}
            <CarouselContent viewportClassName="overflow-visible" className="-ml-5">
              {filtered.map((project, idx) => (
                <CarouselItem
                  key={project.index}
                  className={`pl-5 basis-full sm:basis-1/2 lg:basis-1/3 ${styles.projectCard} ${(styles as Record<string, string>)[`projectCard${idx + 1}`] ?? ""}`}
                >
                  <ProjectCard project={project} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
}
