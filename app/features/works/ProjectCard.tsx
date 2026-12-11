import { fraunces } from "@/public/fonts/Fraunces";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export type Project = {
  index: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  caseStudyLink?: string;
  image?: string;
  dark?: boolean;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className={`flex flex-col group w-full h-full overflow-hidden border border-border ${
        project.dark ? "bg-zinc-900 text-white" : "bg-card text-foreground"
      }`}
    >
      {/* Image Area */}
      <div className="relative w-full h-[220px] overflow-hidden bg-foreground/5">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            loading="lazy"
            sizes="380px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-main-gray/40 font-medium tracking-[0.3em] text-xs uppercase">
              Project Media
            </span>
          </div>
        )}

        {/* Category Label */}
        <div
          className={`absolute top-3 left-3 px-3 py-1 text-[9px] tracking-[0.18em] uppercase font-bold ${
            project.dark
              ? "bg-zinc-800/90 text-zinc-200"
              : "bg-card/90 text-foreground"
          }`}
        >
          {project.category}
        </div>

        {/* Index Label */}
        <div
          className={`absolute top-3 right-3 px-3 py-1 text-[9px] tracking-[0.18em] uppercase font-bold ${
            project.dark
              ? "bg-zinc-800/90 text-zinc-200"
              : "bg-card/90 text-foreground"
          }`}
        >
          {project.index}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        <div className="flex flex-col gap-2">
          <h2
            className={`${fraunces.className} text-2xl font-medium tracking-tight leading-tight ${
              project.dark ? "text-white" : "text-foreground"
            }`}
          >
            {project.title}
          </h2>
          <p
            className={`text-xs leading-relaxed ${
              project.dark ? "text-zinc-400" : "text-main-gray"
            }`}
          >
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 border text-[8px] font-medium tracking-widest uppercase ${
                project.dark
                  ? "border-zinc-700 text-zinc-400"
                  : "border-border text-main-gray"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer Links */}
        <div
          className={`flex items-center justify-between pt-4 border-t text-[9px] font-bold tracking-[0.18em] uppercase ${
            project.dark ? "border-zinc-700" : "border-border"
          }`}
        >
          {project.caseStudyLink ? (
            <a
              href={project.caseStudyLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 hover:opacity-70 transition-opacity ${
                project.dark ? "text-zinc-200" : "text-foreground"
              }`}
            >
              View Case Study <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <span
              className={`flex items-center gap-1 opacity-30 cursor-default ${
                project.dark ? "text-zinc-200" : "text-foreground"
              }`}
            >
              View Case Study <ArrowUpRight className="w-3 h-3" />
            </span>
          )}

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 hover:opacity-70 transition-opacity ${
                project.dark ? "text-zinc-200" : "text-foreground"
              }`}
            >
              Live Site <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <span
              className={`flex items-center gap-1 opacity-30 cursor-default ${
                project.dark ? "text-zinc-200" : "text-foreground"
              }`}
            >
              Live Site <ArrowUpRight className="w-3 h-3" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
