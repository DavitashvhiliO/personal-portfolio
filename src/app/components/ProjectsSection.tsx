import { useLanguage } from "../context/LanguageContext";

export function ProjectsSection() {
  const { language, data } = useLanguage();
  const projects = data.featuredProjects;

  return (
    <section id="projects" className="py-16 md:py-24 border-t border-border bg-card/20">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-10 md:mb-16 border-b border-border/80 pb-6">
          <h2 className="text-sm md:text-base text-muted-foreground">
            // {language === "en" ? "Selected Works" : "ნამუშევრები"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {projects.map((project) => (
            <div key={project.id} className="reveal">
              <div className="group bg-card/20 p-4 hover:bg-card transition-colors duration-500 flex flex-col gap-6 h-full">
                {/* Image Top */}
                <div className="w-full aspect-video relative overflow-hidden bg-muted shrink-0">
                  <img
                    src={project.image}
                    alt={project.company}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {project.status && (
                    <span className="absolute top-3 left-3 text-xs px-2 py-1 font-semibold shadow-md bg-emerald-600 text-white">
                      {project.status}
                    </span>
                  )}
                </div>

                {/* Content Bottom */}
                <div className="flex flex-col flex-1">
                  <h3 className="text-2xl text-foreground font-bold mb-4">
                    {project.company}
                  </h3>

                  <div className="h-[60px] mb-4">
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.desc.join(" ")}
                    </p>
                  </div>

                  <button
                    disabled
                    aria-disabled="true"
                    className="text-left font-semibold text-xs text-muted-foreground/60 transition-colors w-fit mb-8 pb-0.5 inline-flex items-center gap-1.5 cursor-not-allowed opacity-60"
                  >
                    <span>
                      {language === "en" ? "Case Study — Coming Soon" : "ქეისის მიმოხილვა — მალე დაემატება"}
                    </span>
                  </button>

                  <a
                    href={project.companyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto w-full block text-center py-3.5 bg-foreground text-background border border-foreground text-xs transition-colors duration-500 ease-in-out ${
                      project.isDisabled
                        ? "opacity-50 cursor-not-allowed pointer-events-none"
                        : "hover:bg-background hover:text-foreground"
                    }`}
                  >
                    {project.domain} ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
