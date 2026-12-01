import { Link } from 'react-router-dom'

const PurchasePage = () => (
  <main>
    <section
      id="purchase-hero"
      className="hero-section hero-section--image hero-section--image-sky hero-section--image-contrast"
    >
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <p className="text-uppercase text-primary fw-semibold mb-2">
              Purchase loans
            </p>
            <h1 className="display-5 fw-bold">
              Buy an investment property
            </h1>
            <p className="lead text-muted">
              Most purchase quotes start with DSCR: the property’s rent, not your personal income. If that
              isn’t a fit, we can also look at bank-statement or asset programs.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="purchase-highlights" className="section bg-light">
      <div className="container">
        <h2 className="h3 fw-bold">What to expect</h2>
        <ul className="check-list mb-0">
          <li>Qualify on the property’s rent, not your personal income.</li>
          <li>Credit scores from 620, depending on the program.</li>
          <li>Close in an LLC or in your name.</li>
        </ul>
      </div>
    </section>

    <section id="purchase-dscr" className="section">
      <div className="container">
        <h2 className="h3 fw-bold">How DSCR is calculated</h2>
        <p className="text-muted">
          DSCR compares the property’s monthly rent to its monthly housing costs. The ratio is monthly rent
          divided by monthly PITIA, which means principal, interest, taxes, insurance, and HOA dues.
        </p>
        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <p className="mb-0">
              Example, not a quote. If a property rents for $2,500 a month and the monthly PITIA is $2,000, the
              DSCR is 1.25. A ratio of 1.00 means the rent covers those costs. A higher ratio generally means
              more program options.
            </p>
          </div>
        </div>
        <p className="text-muted mt-3 mb-0">
          If DSCR is not a fit for the deal, we have other products, including asset utilization and bank
          statement programs. Compare them on the <Link to="/loan-programs">Loan Programs</Link> page.
        </p>
      </div>
    </section>

    <section id="purchase-cta" className="section bg-primary text-white">
      <div className="container text-center">
        <h2 className="h2 fw-bold">Have a property under contract, or one you want to buy?</h2>
        <p className="lead">Send us the deal and we will quote it.</p>
        <Link className="btn btn-light" to="/request-quote">
          Request a Quote
        </Link>
      </div>
    </section>
  </main>
)

export default PurchasePage
