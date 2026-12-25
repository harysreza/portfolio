import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex min-h-svh flex-col items-start justify-center gap-8 px-5 md:px-10">
    <h1 className="display-heading">Page not found</h1>
    <Link to="/" className="solid-link">Back to the homepage</Link>
  </div>
);

export default NotFound;
