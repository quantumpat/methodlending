import { Link } from 'react-router-dom'

const TeamPage = () => (
  <main>
    <section id="team-hero" className="hero-section">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <h1 className="display-5 fw-bold">Our team</h1>
            <p className="lead text-muted">One of us will be with you from the first call to closing</p>
            <div className="d-flex flex-wrap gap-3">
              <Link className="btn btn-primary btn-lg" to="/request-quote">
                Request a Quote
              </Link>
              <a className="btn btn-outline-primary btn-lg" href="/loan-programs">
                View loan programs
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="team-leadership" className="section bg-light">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card team-card h-100 border-0 shadow-sm">
              <img
                className="card-img-top team-photo team-photo--aaron"
                src="/images/Aaron%20Iverson.jpg"
                alt="Aaron Iverson"
              />
              <div className="card-body">
                <h3 className="h5">Aaron Iverson</h3>
                <p className="fw-semibold mb-2">CEO &amp; Broker</p>
                <p className="text-muted mb-0">
                  Aaron comes from wholesale mortgage. He knows how wholesale lenders review a borrower, which
                  helps your deal move faster with fewer surprises.
                </p>
                <p className="mt-3 mb-0">
                  <a href="mailto:aiverson@methodlending.com">aiverson@methodlending.com</a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="card team-card h-100 border-0 shadow-sm">
              <img
                className="card-img-top team-photo team-photo--miles"
                src="/images/Miles%20Trotter.jpg"
                alt="Miles Trotter"
              />
              <div className="card-body">
                <h3 className="h5">Miles Trotter</h3>
                <p className="fw-semibold mb-2">President &amp; Broker</p>
                <p className="text-muted mb-0">
                  Miles comes from commercial and residential real estate, so he looks at a deal the way an
                  investor does. He helps you find the loan that fits the property and your plan for it.
                </p>
                <p className="mt-3 mb-0">
                  <a href="mailto:mtrotter@methodlending.com">mtrotter@methodlending.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 text-center" />
      </div>
    </section>
  </main>
)

export default TeamPage
