import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import AllProjects from './pages/AllProjects'
import Resume from './pages/Resume'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import RaceRegister from './pages/race/RaceRegister'
import RaceAdmin from './pages/race/RaceAdmin'
import RaceQr from './pages/race/RaceQr'

function AppLayout() {
  const location = useLocation()
  const hideNav = location.pathname.startsWith('/race')

  return (
    <div className="min-h-screen bg-black-950">
      {!hideNav && <Navbar />}
      <Routes>
        <Route path="/" element={
          <main>
            <Hero />
            <Projects />
            <Experience />
            <Skills />
            <Contact />
          </main>
        } />
        <Route path="/projects" element={<AllProjects />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/race/register" element={<RaceRegister />} />
        <Route path="/race/admin" element={<RaceAdmin />} />
        <Route path="/race/qr" element={<RaceQr />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  )
}

export default App
