import Link from "next/link";

export default function NotFound() {
  return (
    <section className="error-page" aria-labelledby="error-title">
      <div className="error-page__spotlight" aria-hidden="true" />
      <div className="error-page__hex" aria-hidden="true" />
      <div className="error-page__gear error-page__gear--one" aria-hidden="true" />
      <div className="error-page__gear error-page__gear--two" aria-hidden="true" />
      <div className="error-page__gear error-page__gear--three" aria-hidden="true" />

      <div className="error-page__content">
        <p className="error-page__eyebrow">ERROR!</p>
        <h1 id="error-title">404</h1>
        <p className="error-page__subtitle">PAGE NOT FOUND</p>
        <Link className="error-page__home" href="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
