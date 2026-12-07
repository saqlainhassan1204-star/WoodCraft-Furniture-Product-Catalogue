import { Link } from "react-router";

function NotFound() {
  return (
    <div className="container">
      <h1>Page not found</h1>
      <Link to="/">Go to the home page</Link>
    </div>
  );
}

export default NotFound;