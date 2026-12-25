import About from '../components/home/About';
import Contact from '../components/home/Contact';
import Projects from '../components/home/Projects';
import Skills from '../components/home/Skills';
import Flight from '../components/scene/Flight';
import { projects } from '../constants/profile';

// Each project adds a full screen of scrolling, so only the first few fly past.
const FLIGHT_COUNT = 3;

const openProject = (id) => {
  const article = document.getElementById(id);
  article.scrollIntoView({ inline: 'start' });
  article.focus({ preventScroll: true });
};

const Home = () => (
  <>
    <Flight projects={projects.slice(0, FLIGHT_COUNT)} onOpen={openProject} />
    <Projects projects={projects} />
    <About />
    <Skills />
    <Contact />
  </>
);

export default Home;
