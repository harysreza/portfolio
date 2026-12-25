import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import ProjectCover from '../ProjectCover';
import { Ridge } from '../scene/Scenery';
import { ridgePath } from '../scene/ridgePath';
import { loopPosition } from './projectLoop';

const EDGE = ridgePath(611, 70);

const distance = (track, from, to) =>
  track.children[to].getBoundingClientRect().left - track.children[from].getBoundingClientRect().left;

const Project = ({ project, copy }) => (
  <article
    id={copy ? undefined : project.id} tabIndex={copy ? undefined : -1}
    aria-hidden={copy || undefined} aria-labelledby={copy ? undefined : `${project.id}-title`}
    className="grid w-[80vw] max-w-6xl shrink-0 snap-start scroll-mt-24 content-start gap-8 outline-none lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-10"
  >
    <ProjectCover id={project.id} />
    <div>
      <h3 id={copy ? undefined : `${project.id}-title`} className="font-display text-[min(3rem,11vw)] font-extrabold uppercase leading-[0.9] xl:text-[min(3.75rem,7svh)]">
        {project.title}
      </h3>
      <p className="mt-4 text-accent">{project.tags}</p>
      <ul className="mt-6 list-disc space-y-3 lg:space-y-2 pl-5 leading-relaxed marker:text-accent">
        {project.tasks.map((task) => <li key={task}>{task}</li>)}
      </ul>
    </div>
  </article>
);

const Projects = ({ projects }) => {
  const trackRef = useRef(null);
  const settle = useRef(0);
  const count = projects.length;
  const behavior = useReducedMotion() ? 'auto' : 'smooth';

  const move = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * distance(track, 0, 1), behavior });
  };

  const recentre = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const track = trackRef.current;
      const step = distance(track, 0, 1);
      const offGrid = Math.abs(track.scrollLeft - Math.round(track.scrollLeft / step) * step);
      const atEnd = track.scrollLeft + track.clientWidth > track.scrollWidth - 2;
      // Jumping during a slow animation would cancel it, so wait until a project is in place.
      if (offGrid > 2 && !atEnd) {
        recentre();
        return;
      }
      const left = loopPosition(track.scrollLeft, step * count);
      if (left !== track.scrollLeft) track.scrollLeft = left;
    }, 120);
  };

  useLayoutEffect(() => {
    const track = trackRef.current;
    track.scrollLeft = distance(track, 0, count);
    return () => clearTimeout(settle.current);
  }, [count]);

  return (
    <section id="projects" className="relative scroll-mt-10 bg-page pb-24 pt-20 md:pb-40">
      <Ridge path={EDGE} viewHeight={80} className="bottom-[calc(100%-1px)] h-20 text-page" />
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 px-5 md:px-10">
        <h2 id="projects-title" className="display-heading">Projects</h2>
        <div className="flex gap-6">
          <button type="button" aria-label="Previous project" onClick={() => move(-1)} className="text-link">Previous</button>
          <button type="button" aria-label="Next project" onClick={() => move(1)} className="text-link">Next</button>
        </div>
      </div>
      <div
        ref={trackRef} role="region" aria-labelledby="projects-title" tabIndex={0} onScroll={recentre}
        className="relative mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] focus-visible:-outline-offset-3 md:mt-16 md:scroll-px-10 md:gap-16 md:px-10"
      >
        {[0, 1, 2].flatMap((set) => projects.map((project) => (
          <Project key={`${set}-${project.id}`} project={project} copy={set !== 1} />
        )))}
      </div>
    </section>
  );
};

export default Projects;
