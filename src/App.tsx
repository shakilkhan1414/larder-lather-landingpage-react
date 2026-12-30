import { useEffect } from 'react'
import { Navbar } from './components/common/Navbar'
import { Footer } from './components/common/Footer'
import { Hero } from './components/sections/Hero'
import { Products } from './components/sections/Products'
import { Features } from './components/sections/Features'
import { Stats } from './components/sections/Stats'
import { Testimonials } from './components/sections/Testimonials'
import { Timeline } from './components/sections/Timeline'
import { Gallery } from './components/sections/Gallery'
import { Contact } from './components/sections/Contact'

function App() {
  // The browser looks for the #section in the URL before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Features />
        <Stats />
        <Testimonials />
        <Timeline />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
