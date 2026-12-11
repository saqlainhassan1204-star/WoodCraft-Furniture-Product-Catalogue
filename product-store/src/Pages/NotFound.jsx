import { Link } from "react-router";

function NotFound() {
  return (
    <div className="container">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="back-link">
        Go to the home page
      </Link>
    </div>
  );
}

export default NotFound;