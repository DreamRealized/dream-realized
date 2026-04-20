import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Showcases } from './components/Showcases'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Header />
      <Hero />
      <Services />
      <Showcases />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
