import portraitImage from '../assets/cascal-portrait.png'

export default function SignupHero() {
  return (
    <section className="signup-hero" aria-label="Welcome section">
      <div className="signup-hero__stage">
        <div className="signup-hero__copy">
          <h1>Welcome to cascal!</h1>
          <p>
            Streamlined sign-up page enhances product accessibility and user
            engagement
          </p>
        </div>

        <div
          className="signup-hero__bubble signup-hero__bubble--left"
          aria-hidden="true"
        >
          {"👀"}
        </div>
        <div
          className="signup-hero__bubble signup-hero__bubble--right"
          aria-hidden="true"
        >
          {"😍"}
        </div>

        <div className="signup-hero__portrait" aria-hidden="true">
          <div className="signup-hero__portrait-shell">
            <img
              className="signup-hero__portrait-image"
              src={portraitImage}
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  )
}
