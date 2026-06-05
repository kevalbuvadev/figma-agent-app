const socialButtons = [
  {
    className: 'social-button--google',
    label: 'Google',
    icon: GoogleIcon,
  },
  {
    className: 'social-button--facebook',
    label: 'Facebook',
    icon: FacebookIcon,
  },
  {
    className: 'social-button--twitter',
    label: 'Twitter',
    icon: TwitterIcon,
  },
] as const

function BrandMark() {
  return (
    <a
      className="brand-mark"
      href="/"
      onClick={(event) => event.preventDefault()}
    >
      <span className="brand-mark__icon" aria-hidden="true" />
      <span className="brand-mark__word">cascal</span>
    </a>
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M21.6 12.22c0-.67-.06-1.33-.17-1.96H12v3.71h5.38c-.23 1.21-.93 2.24-1.98 2.92v2.43h3.2c1.87-1.72 3-4.26 3-7.1Z"
        fill="#4285f4"
      />
      <path
        d="M12 22c2.68 0 4.94-.89 6.59-2.4l-3.2-2.43c-.89.6-2.03.95-3.39.95-2.6 0-4.81-1.75-5.59-4.1H2.08v2.5A9.98 9.98 0 0 0 12 22Z"
        fill="#34a853"
      />
      <path
        d="M6.41 13.99A5.99 5.99 0 0 1 6.1 12c0-.69.12-1.36.31-1.99v-2.5H2.08A9.98 9.98 0 0 0 2 12c0 1.6.38 3.12 1.06 4.49l3.35-2.5Z"
        fill="#fbbc05"
      />
      <path
        d="M12 5.93c1.47 0 2.79.51 3.83 1.51l2.87-2.87C16.93 2.93 14.68 2 12 2A9.98 9.98 0 0 0 2.08 7.51l4.33 3.5C7.19 7.68 9.4 5.93 12 5.93Z"
        fill="#ea4335"
      />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M13.6 22v-8.2h2.75l.41-3.19H13.6V8.58c0-.92.26-1.55 1.61-1.55h1.72V4.18a23.7 23.7 0 0 0-2.51-.13c-2.48 0-4.18 1.5-4.18 4.25v2.31H7.5v3.19h2.74V22h3.36Z"
        fill="currentColor"
      />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M19.9 8.16c.01.18.01.36.01.54 0 5.47-4.16 11.78-11.77 11.78-2.34 0-4.5-.68-6.32-1.86.32.04.64.06.98.06 1.93 0 3.71-.66 5.12-1.77a4.14 4.14 0 0 1-3.86-2.87c.26.04.52.07.8.07.38 0 .76-.05 1.11-.14a4.14 4.14 0 0 1-3.32-4.06v-.05c.56.31 1.2.5 1.88.52a4.13 4.13 0 0 1-1.84-3.44c0-.76.2-1.47.56-2.08a11.73 11.73 0 0 0 8.53 4.33 4.15 4.15 0 0 1 7.07-3.78 8.2 8.2 0 0 0 2.62-1 4.15 4.15 0 0 1-1.82 2.29 8.25 8.25 0 0 0 2.38-.65 8.8 8.8 0 0 1-2.07 2.14Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function SignupForm() {
  return (
    <section className="signup-form-panel" aria-label="Sign up form">
      <div className="signup-form-panel__inner">
        <BrandMark />

        <h2>Get Started</h2>
        <p className="signup-form-panel__intro">
          Already have an account?{' '}
          <a href="/" onClick={(event) => event.preventDefault()}>
            Sign in
          </a>
        </p>

        <form
          className="signup-form"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <label className="field">
            <span>Name</span>
            <input name="name" type="text" placeholder="Karenath" />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              placeholder="karenathsmith@gmail.com"
            />
          </label>

          <label className="field password-field">
            <span>Password</span>
            <div className="password-field__control">
              <input name="password" type="password" placeholder="••••••" />
              <svg
                className="password-field__icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M2.5 12s3.36-6 9.5-6 9.5 6 9.5 6-3.36 6-9.5 6-9.5-6-9.5-6Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="m4 20 16-16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </label>

          <button className="signup-submit" type="submit">
            Sign up
          </button>
        </form>

        <p className="social-divider">or sign up with</p>

        <div className="social-row" aria-label="Social sign up options">
          {socialButtons.map(({ className, label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className={`social-button ${className}`}
              aria-label={`Sign up with ${label}`}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
