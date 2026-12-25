import { useRef, useState } from 'react';
import { motion as Motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EMAIL, socials } from '../../constants/profile';
import { TANGKUBAN_PERAHU, ridgePath } from '../scene/ridgePath';
import { Ridge, Sun } from '../scene/Scenery';

const FRONT = ridgePath(733, 120);

const Contact = () => {
  const section = useRef(null);
  const reduced = useReducedMotion();
  const [message, setMessage] = useState('');
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end end'] });
  const sunrise = useTransform(scrollYProgress, [0.3, 1], ['22svh', '2svh']);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setMessage('Email address copied.');
    } catch {
      setMessage('Copying was blocked. Select the address above instead.');
    }
  };

  return (
    <section ref={section} id="contact" className="sunrise-sky relative flex min-h-svh flex-col justify-between overflow-hidden pt-28 text-center">
      <Motion.div aria-hidden="true" style={{ y: reduced ? 0 : sunrise }} className="absolute inset-0"><Sun /></Motion.div>
      <Ridge path={TANGKUBAN_PERAHU} className="top-[50%] h-[50%] text-ridge-back" />
      <h2 className="relative px-5 font-display text-[min(21vw,24svh)] font-black uppercase leading-[0.84] md:text-[min(9.6vw,30svh)]">
        Let's work together
      </h2>
      <div className="relative mt-[24svh] bg-page px-5 pb-8 pt-4">
        <Ridge path={FRONT} viewHeight={130} className="bottom-[calc(100%-1px)] h-28 text-page" />
        <a href={`mailto:${EMAIL}`} className="relative inline-flex min-h-11 items-center text-[clamp(1.15rem,3.4vw,2.5rem)] font-semibold underline decoration-accent decoration-2 underline-offset-8 hover:decoration-4">
          {EMAIL}
        </a>
        <div className="mt-6">
          <button type="button" onClick={copyEmail} className="solid-link">Copy email address</button>
          <p role="status" className="mt-2 min-h-6">{message}</p>
        </div>
        <p className="mt-4">Based in Bandung, Indonesia. Available for remote work.</p>
        <ul className="flex flex-wrap justify-center gap-x-6">
          {socials.map((social) => (
            <li key={social.name}>
              <a href={social.url} target="_blank" rel="noreferrer" className="text-link">{social.name}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
