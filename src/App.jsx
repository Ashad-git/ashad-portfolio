import './App.css'
import CertificatesSec from './components/CertificateSec'
import Contact from './components/Contact'
import Hero from './components/Hero'
import ProjectSection from './components/PrejectSection'
// import SelfIntro from './components/SelfIntro'
import Skills from './components/Skills'
import VideoBg from './components/VideoBg'
import VideoOverlay from './components/VideoOverlay'
import projects from './data/projects'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <div>
      <VideoBg />
      <VideoOverlay />

      <section className="min-h-screen flex items-center justify-center text-white">
        <Hero />
      </section>

      <section className="min-h-screen flex items-center justify-center text-white">
        <Skills />
      </section>

      <section className="min-h-screen bg-white text-black">
        <ProjectSection projects={projects} />
      </section>

      <CertificatesSec />

      {/* <SelfIntro /> */}
            
      <Contact />

      <Footer />
      
    </div>
    </>
  )
}

export default App
