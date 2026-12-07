import { ArrowIcon } from '../Icons'
import { TechTags } from './TechTags'

export type ProjectCardProps = {
  title: string
  description: string
  kind: string
  link: string
  tech: string[]
  techLabel: string
}

export function ProjectCard({ title, description, kind, link, tech, techLabel }: ProjectCardProps) {
  return (
    <article className="group relative border-t border-line py-7 has-focus-visible:rounded-md has-focus-visible:outline-2 has-focus-visible:outline-offset-6 has-focus-visible:outline-accent">
      <p className="font-mono text-xs uppercase tracking-wide text-text-3">{kind}</p>

      <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-text transition-colors duration-200 group-hover:text-accent">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {title}
          <ArrowIcon className="ml-1.5 inline size-3.5 text-text-3 transition-[transform,color] duration-300 ease-(--ease-out-expo) group-hover:translate-x-0.75 group-hover:-translate-y-0.75 group-hover:text-accent" />
        </a>
      </h3>

      <p className="mt-2.5 max-w-[52ch] text-[0.9375rem] text-pretty">{description}</p>

      <TechTags tech={tech} label={techLabel} />
    </article>
  )
}
