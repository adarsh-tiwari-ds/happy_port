import Certifications from './components/Certifications'
import CommandPalette from './components/CommandPalette'
import ContactFooter from './components/ContactFooter'
import HeroBento from './components/HeroBento'
import Navbar from './components/Navbar'
import ProjectsLab from './components/ProjectsLab'
import SkillsMatrix from './components/SkillsMatrix'

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090B] font-sans text-zinc-50 antialiased">
      <Navbar />
      <CommandPalette />
      <main>
        <HeroBento />
        <SkillsMatrix />
        <Certifications />
        <ProjectsLab />
      </main>
      <ContactFooter />
    </div>
  )
}
