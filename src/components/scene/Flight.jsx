import { useRef, useState } from 'react';
import {
  motion as Motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
} from 'framer-motion';
import ProjectCover from '../ProjectCover';
import { activeIndex, cameraZ, cardState, farRidgeDepth, layerState } from './flightMath';
import { TANGKUBAN_PERAHU, ridgePath } from './ridgePath';
import { Ridge, Sky, Sun } from './Scenery';

const CAPTION_FROM = 1300;

const RIDGES = {
  back: ridgePath(41, 120),
  middle: ridgePath(977, 150),
  front: ridgePath(2203, 170),
};

const Layer = ({ camera, depth, children }) => {
  const scale = useTransform(camera, (z) => layerState(z, depth).scale);
  const opacity = useTransform(camera, (z) => layerState(z, depth).opacity);
  const visibility = useTransform(opacity, (value) => (value > 0 ? 'visible' : 'hidden'));
  return (
    <Motion.div style={{ scale, opacity, visibility }} className="pointer-events-none absolute inset-0">
      {children}
    </Motion.div>
  );
};

const FlyingCard = ({ camera, project, index, count, onOpen }) => {
  const z = useTransform(camera, (value) => cardState(value, index).z);
  const opacity = useTransform(camera, (value) => cardState(value, index).opacity);
  const filter = useTransform(camera, (value) => {
    const { blur } = cardState(value, index);
    return blur ? `blur(${blur}px)` : 'none';
  });
  const visibility = useTransform(opacity, (value) => (value > 0 ? 'visible' : 'hidden'));
  const pointerEvents = useTransform(opacity, (value) => (value > 0.5 ? 'auto' : 'none'));
  const side = index % 2 ? 1 : -1;

  return (
    <Motion.button
      type="button" tabIndex={-1} onClick={() => onOpen(project.id)}
      style={{
        z, opacity, filter, visibility, pointerEvents,
        x: `calc(var(--card-x) * ${side})`, y: 'var(--card-y)', rotateY: side * -16, rotateZ: side * 2, zIndex: count - index,
      }}
      className="col-start-1 row-start-1 w-[min(70vw,var(--card-height-limit),36rem)]"
    >
      <ProjectCover id={project.id} />
    </Motion.button>
  );
};

const Flight = ({ projects, onOpen }) => {
  const section = useRef(null);
  const reduced = useReducedMotion();
  const count = projects.length;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const camera = useTransform(progress, (p) => (reduced ? 0 : cameraZ(p, count)));
  useMotionValueEvent(camera, 'change', (z) => setActive(activeIndex(z, count)));

  const sunScale = useTransform(camera, [0, cameraZ(1, count)], [1, 2.4]);
  const sunRise = useTransform(camera, [0, 1500], ['4svh', '0svh']);
  const introOpacity = useTransform(camera, [0, 350], [1, 0]);
  const captionOpacity = useTransform(camera, [CAPTION_FROM, CAPTION_FROM + 300], [0, 1]);
  const captionVisibility = useTransform(captionOpacity, (value) => (value > 0 ? 'visible' : 'hidden'));
  const project = projects[active];

  return (
    <section ref={section} aria-label="Introduction" style={{ height: reduced ? '100svh' : `${count * 110 + 180}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <Sky />
        <Motion.div style={{ scale: sunScale, y: sunRise }} className="absolute inset-0"><Sun /></Motion.div>
        <Layer camera={camera} depth={farRidgeDepth(count)}>
          <Ridge path={TANGKUBAN_PERAHU} className="top-[46%] h-[54%] text-ridge-far" />
        </Layer>

        {!reduced && (
          <div aria-hidden="true" className="flight-stage absolute inset-0 grid place-items-center">
            {projects.map((item, index) => (
              <FlyingCard key={item.id} camera={camera} project={item} index={index} count={count} onOpen={onOpen} />
            ))}
          </div>
        )}

        <Layer camera={camera} depth={2300}>
          <Ridge path={RIDGES.back} className="top-[54%] h-[46%] text-ridge-back" />
        </Layer>
        <Layer camera={camera} depth={1400}>
          <Ridge path={RIDGES.middle} className="top-[60%] h-[40%] text-ridge-middle" />
        </Layer>
        <Layer camera={camera} depth={1000}>
          <h1 className="absolute inset-x-0 bottom-[59%] text-center font-display text-[min(21vw,11svh)] font-black uppercase leading-[0.84] md:text-[min(11.5vw,17svh)]">
            <span className="block md:inline">Hariz </span>
            <span className="block md:inline">Mohamad </span>
            <span className="block md:inline">Reza</span>
          </h1>
        </Layer>
        <Layer camera={camera} depth={700}>
          <Ridge path={RIDGES.front} className="top-[68%] h-[32%] text-page" />
        </Layer>

        <Motion.p
          style={{ opacity: introOpacity }}
          className="absolute inset-x-0 bottom-8 mx-auto max-w-md text-balance px-5 text-center text-lg leading-relaxed"
        >
          Lead Frontend Developer. Design, code and AI.
        </Motion.p>

        {!reduced && (
          <Motion.div
            style={{ opacity: captionOpacity, visibility: captionVisibility }}
            className="absolute inset-x-0 bottom-0 z-10 px-5 pb-[min(5.5rem,16svh)] text-center"
          >
            <p className="font-display text-[min(2.25rem,10vw,7svh)] font-extrabold uppercase leading-none md:text-[min(3.75rem,7svh)]">{project.title}</p>
            <p className="mt-2">{project.tags}</p>
            <div className="mt-1 flex justify-center gap-4 sm:gap-6">
              <button type="button" onClick={() => onOpen(project.id)} className="text-link">Read project details</button>
              <a href="#projects" className="text-link">Skip the flight</a>
            </div>
          </Motion.div>
        )}
      </div>
    </section>
  );
};

export default Flight;
