import { Suspense, lazy, useEffect } from 'react'
import Nav from './components/layout/Nav'
import Hero from './sections/Hero'
import MarqueeDivider from './components/ui/MarqueeDivider'

const About = lazy(() => import('./sections/About'))
const Services = lazy(() => import('./sections/Services'))
const Approach = lazy(() => import('./sections/Approach'))
const FAQ = lazy(() => import('./sections/FAQ'))
const Contact = lazy(() => import('./sections/Contact'))
const Footer = lazy(() => import('./components/layout/Footer'))

export default function App() {
  // Signal to the HTML preloader that React has mounted
  useEffect(() => {
    document.dispatchEvent(new CustomEvent('codletics:ready'))
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MarqueeDivider />
        <Suspense fallback={null}>
          <About />
          <Services />
          <Approach />
          <FAQ />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
