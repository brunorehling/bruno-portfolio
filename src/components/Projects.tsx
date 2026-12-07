import { useLanguage } from '../context/LenguageContext'
import { featuredProject, otherProjects } from '../utils/translation'
import { AppPreview } from './cards/AppPreview'
import { ProjectCard } from './cards/ProjectCard'
import { TechTags } from './cards/TechTags'
import { ArrowIcon, CheckIcon } from './Icons'

export function Projects() {
  const { t } = useLanguage()
  const d = t.projetos.destaque

  return (
    <section id="projetos" aria-labelledby="h-projetos" className="border-t border-line py-14">
      <div className="mx-auto max-w-280 px-6 md:px-10">
        <h2 id="h-projetos" className="mb-10 text-2xl font-semibold tracking-tight text-text">
          {t.projetos.titulo}
        </h2>

        <article className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.8125rem] text-text-3">
              <span>{d.meta}</span>
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[0.6875rem] font-medium uppercase tracking-wide text-accent">
                {d.badge}
              </span>
            </p>

            <h3 className="mt-4 text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-text">
              {featuredProject.title}
            </h3>

            <p className="mt-4 text-[1.0625rem] text-pretty text-text">{d.lead}</p>

            <ul className="mt-6 grid gap-3">
              {d.pontos.map(ponto => (
                <li key={ponto} className="grid grid-cols-[20px_1fr] gap-2 text-[0.9375rem]">
                  <CheckIcon className="mt-1 size-4 text-accent" />
                  <span>{ponto}</span>
                </li>
              ))}
            </ul>

            <TechTags tech={featuredProject.tech} label={t.projetos.tecnologias} />

            <a
              href={featuredProject.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 font-medium text-text underline decoration-line-strong underline-offset-5 transition-colors duration-200 hover:text-accent hover:decoration-accent"
            >
              {d.link}
              <ArrowIcon className="size-3.5 transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-0.75 group-hover:-translate-y-0.75" />
            </a>
          </div>

          <AppPreview />
        </article>

        <div className="mt-18 grid gap-x-14 md:grid-cols-2">
          {otherProjects.map((project, i) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              link={project.link}
              tech={project.tech}
              kind={t.projetos.outros[i].tipo}
              description={t.projetos.outros[i].descricao}
              techLabel={t.projetos.tecnologias}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
