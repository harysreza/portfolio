import profileImg from '../../assets/profile-duotone.jpg';
import { certifications, education, experience } from '../../constants/profile';

// Full class names, so Tailwind can find them. The newest job stands highest.
const CLIMB = ['md:mb-48', 'md:mb-24', 'md:mb-0'];

const Credentials = ({ title, items }) => (
  <div>
    <h3 className="mb-6 font-display text-4xl font-extrabold uppercase">{title}</h3>
    <ul className="space-y-5">
      {items.map((item) => (
        <li key={item.name}>
          <p className="font-semibold">{item.name}</p>
          <p className="text-muted">{item.place}, {item.years}</p>
        </li>
      ))}
    </ul>
  </div>
);

const About = () => (
  <section id="about" className="scroll-mt-10 px-5 py-20 md:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
        <img
          src={profileImg} alt="Hariz Mohamad Reza in a black batik shirt" width="480" height="640" loading="lazy"
          className="h-auto w-full max-w-md"
        />
        <div className="space-y-6 text-lg leading-relaxed">
          <h2 className="display-heading">About me</h2>
          <p className="text-2xl leading-snug">
            I am passionate about blending code with design to create engaging experiences.
          </p>
          <p>
            Off the clock, I'm a PC building enthusiast who loves exploring hardware. I also stay active through football,
            gym sessions, and badminton or table tennis.
          </p>
          <p>I am currently learning Arabic, to broaden my horizons and deepen my cultural understanding.</p>
          <figure>
            <blockquote>
              <p lang="ar-Latn" className="italic text-muted">"Tholabul 'ilmi faridhotun 'ala kulli muslim"</p>
              <p lang="id" className="mt-1 text-xl text-accent">"Menuntut ilmu itu wajib bagi setiap muslim."</p>
            </blockquote>
            <figcaption className="mt-1 text-muted">HR. Muslim</figcaption>
          </figure>
        </div>
      </div>

      <h2 className="display-heading mt-28 md:mt-40">Experience</h2>
      <ol className="mt-12 flex flex-col gap-12 md:-mt-10 md:flex-row-reverse md:items-end md:gap-8">
        {experience.map((job, index) => (
          <li key={job.years} className={`flex-1 border-t-4 border-accent pt-5 ${CLIMB[index]}`}>
            <p className="font-display text-3xl font-extrabold">{job.years}</p>
            <p className="mt-3 text-xl font-semibold">{job.role}</p>
            <p className="text-muted">{job.place}</p>
            <p className="mt-4 leading-relaxed">{job.summary}</p>
          </li>
        ))}
      </ol>

      <div className="mt-24 grid gap-16 md:grid-cols-2">
        <Credentials title="Education" items={education} />
        <Credentials title="Certifications" items={certifications} />
      </div>
    </div>
  </section>
);

export default About;
