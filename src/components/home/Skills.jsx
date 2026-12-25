import { skills } from '../../constants/profile';
import { Ridge } from '../scene/Scenery';
import { ridgePath } from '../scene/ridgePath';

const STRATA = [
  { tone: 'bg-ridge-middle', edge: 'text-ridge-middle', path: ridgePath(89, 110) },
  { tone: 'bg-ridge-back', edge: 'text-ridge-back', path: ridgePath(1543, 110) },
  { tone: 'bg-ridge-far', edge: 'text-ridge-far', path: ridgePath(307, 110) },
];

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="scroll-mt-10 pt-20">
    <h2 id="skills-title" className="display-heading px-5 pb-40 text-center">What I build with</h2>
    {skills.map((group, index) => (
      <div key={group.title} className={`relative px-5 pb-36 pt-6 md:px-10 ${STRATA[index].tone}`}>
        <Ridge path={STRATA[index].path} viewHeight={120} className={`bottom-[calc(100%-1px)] h-28 ${STRATA[index].edge}`} />
        <div className="relative mx-auto max-w-7xl">
          <h3 className="text-lg text-accent">{group.title}</h3>
          <ul className="mt-2 flex flex-wrap gap-x-8 font-display text-5xl font-extrabold uppercase leading-tight md:gap-x-12 md:text-7xl">
            {group.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    ))}
  </section>
);

export default Skills;
