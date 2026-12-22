import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import ScrollToHash from './components/ScrollToHash'
import Home from './pages/Home'
import CaseStudyPage from './pages/CaseStudyPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToHash />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
