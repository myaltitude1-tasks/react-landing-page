import Rail from './components/ui/Rail.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import PrivacyNotice from './components/layout/PrivacyNotice.jsx'
import ChatWidget from './components/layout/ChatWidget.jsx'
import Hero from './components/sections/Hero.jsx'
import Problem from './components/sections/Problem.jsx'
import Features from './components/sections/Features.jsx'
import HowItWorks from './components/sections/HowItWorks.jsx'
import Demo from './components/sections/Demo.jsx'
import WorkspaceOverview from './components/sections/WorkspaceOverview.jsx'
import UseCases from './components/sections/UseCases.jsx'
import Testimonials from './components/sections/Testimonials.jsx'
import Governance from './components/sections/Governance.jsx'
import Pricing from './components/sections/Pricing.jsx'
import Faq from './components/sections/Faq.jsx'
import Contact from './components/sections/Contact.jsx'
import Cta from './components/sections/Cta.jsx'

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="btn btn-sun fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Rail>
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Demo />
        <WorkspaceOverview />
        <UseCases />
        <Testimonials />
        <Governance />
        <Pricing />
        <Faq />
        <Contact />
        <Cta />
        </Rail>
      </main>
      <Footer />
      <PrivacyNotice />
      <ChatWidget />
    </>
  )
}
