import { useEffect } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';

const NAV = [
  { label: 'Work', to: '/#projects' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

const useScrollToLocation = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [location, navigationType]);
};

const Layout = ({ children }) => {
  useScrollToLocation();

  return (
    <>
      <a href="#main" className="solid-link fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between bg-page px-5 md:px-10">
        <Link to="/" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-[min(1.5rem,6.4vw)] font-extrabold uppercase">Hariz Reza</Link>
        <nav aria-label="Main" className="-mr-1.5 flex items-center sm:gap-4">
          {NAV.map((item) => (
            <Link
              key={item.to} to={item.to}
              className="inline-flex min-h-11 items-center px-1.5 decoration-accent decoration-2 underline-offset-4 hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <footer className="px-5 py-6 text-center text-muted">
        <p>&copy; {new Date().getFullYear()} Hariz Mohamad Reza</p>
      </footer>
    </>
  );
};

export default Layout;
