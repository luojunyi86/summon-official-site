import { Link } from "react-router-dom";
import { Footer } from "../components/layout/Footer";

export function NotFound() {
  return (
    <>
      <section className="section not-found-page">
        <p className="eyebrow">404</p>
        <h1>Page not found.</h1>
        <Link className="button-link button-link--dark" to="/">
          Back to SUMMON
        </Link>
      </section>
      <Footer />
    </>
  );
}
