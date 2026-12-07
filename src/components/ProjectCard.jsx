import { ArrowUpRight } from 'lucide-react'
import ProjectMockup from './ProjectMockup'
import { categoryLabels } from '../data/projects'

export default function ProjectCard({ project, index, tall }) {
  return (
    <article className="group flex h-full flex-col">
      <div
        className={`relative overflow-hidden rounded-[28px] border border-line ${
          tall ? 'h-[300px] sm:h-[380px] lg:h-[460px]' : 'h-[300px] sm:h-[340px] lg:h-[360px]'
        }`}
      >
        <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
          {project.image ? (
            <img src={project.image} alt={`${project.name} project preview`} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <ProjectMockup project={project} />
          )}
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-brand backdrop-blur">
          {categoryLabels[project.category]}
        </span>
        <span
          className="absolute right-4 top-4 grid h-11 w-11 scale-75 place-items-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pt-5">
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-brand sm:text-2xl">{project.name}</h3>
        </div>
        <div className="flex shrink-0 items-center gap-3 pt-1 text-sm">
          <span className="font-display font-semibold text-muted">{String(index + 1).padStart(2, '0')}</span>
          <span className="rounded-full border border-line px-3 py-1 font-medium">{project.year}</span>
        </div>
      </div>
    </article>
  )
}
