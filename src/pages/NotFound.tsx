import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Nicole Uribe'
  }, [])

  return (
    <section className="not-found container">
      <h1>Hmm, I can&rsquo;t find that page.</h1>
      <p className="lead">The link might be old, or the project isn&rsquo;t published yet.</p>
      <Link className="btn btn-dark" to="/">
        Back to home
      </Link>
    </section>
  )
}
