import { ArrowUpRight } from 'lucide-react'
import ProjectMockup from './ProjectMockup'
import { categoryLabels } from '../data/projects'

export default function ProjectCard({ project, tall, copy = false }) {
  const href = project.url?.trim()
  // With a URL the whole card is a link to the live site; without one it is a plain card.
  const Wrap = href ? 'a' : 'div'
  const linkProps = href
    ? { href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${project.name}: visit the live website (opens in a new tab)`, tabIndex: copy ? -1 : undefined }
    : {}
  return (
    <article className="h-full">
    <Wrap {...linkProps} className={`group flex h-full flex-col rounded-[30px] ${href ? 'cursor-pointer' : ''}`}>
      <div
        className={`relative overflow-hidden rounded-[28px] border border-line ${
          tall ? 'h-[260px] sm:h-[320px] lg:h-[380px]' : 'h-[260px] sm:h-[300px] lg:h-[300px]'
        }`}
      >
        <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
          {project.image ? (
            <img src={project.image} alt={`${project.name} project preview`} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <ProjectMockup project={project} />
          )}
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-brand shadow-sm transition-all duration-500 can-hover:-translate-y-1 can-hover:opacity-0 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100">
          {categoryLabels[project.category]}
        </span>
        {href && (
          <span
            className="absolute right-4 top-4 flex h-11 items-center gap-1.5 rounded-full bg-white pl-4 pr-3 text-[13px] font-semibold text-ink shadow-lg transition-all duration-500 can-hover:translate-y-1 can-hover:opacity-0 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100 can-hover:group-focus-visible:translate-y-0 can-hover:group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            Visit site <ArrowUpRight className="h-4 w-4 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-4 px-1 pt-4">
        <h3 className={`text-lg font-semibold tracking-[-0.02em] transition-colors sm:text-xl ${href ? 'group-hover:text-brand' : ''}`}>{project.name}</h3>
        <span className="shrink-0 text-sm font-medium text-muted">{project.year}</span>
      </div>
    </Wrap>
    </article>
  )
}