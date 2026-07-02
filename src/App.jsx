import useLenis from './hooks/useLenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collection from './components/Collection'
import VideoShowcase from './components/VideoShowcase'
import Story from './components/Story'
import Footer from './components/Footer'

export default function App() {
  useLenis()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Collection />
        <VideoShowcase />
        <Story />
      </main>
      <Footer />
    </>
  )
}
