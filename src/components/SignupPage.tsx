import SignupForm from './SignupForm'
import SignupHero from './SignupHero'

export default function SignupPage() {
  return (
    <main className="signup-shell">
      <section className="signup-card" aria-label="Cascal signup page">
        <SignupHero />
        <SignupForm />
      </section>
    </main>
  )
}
