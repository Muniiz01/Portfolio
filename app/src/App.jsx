import { siteConfig, getWhatsAppUrl, getMailtoUrl } from './config';
import { projects } from './data/projects';
import {
  headerContent,
  heroContent,
  servicesContent,
  portfolioContent,
  processContent,
  aboutContent,
  contactContent,
} from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const whatsappUrl = getWhatsAppUrl();
  const mailtoUrl = getMailtoUrl();

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header
        brandName={siteConfig.brandName}
        navLinks={headerContent.navLinks}
        ctaLabel={headerContent.ctaLabel}
        ctaHref={headerContent.ctaHref}
      />

      <main id="conteudo-principal">
        <Hero
          badge={heroContent.badge}
          title={heroContent.title}
          subtitle={heroContent.subtitle}
          primaryCta={{
            label: heroContent.primaryCtaLabel,
            href: whatsappUrl,
            external: true,
          }}
          secondaryCta={{
            label: heroContent.secondaryCtaLabel,
            href: heroContent.secondaryCtaHref,
          }}
        />

        <Services {...servicesContent} />

        <Portfolio
          {...portfolioContent}
          projects={projects}
        />

        <Process {...processContent} />

        <About {...aboutContent} />

        <Contact
          {...contactContent}
          whatsappHref={whatsappUrl}
          emailHref={mailtoUrl}
          emailAddress={siteConfig.email}
        />
      </main>

      <Footer
        ownerName={siteConfig.name}
        githubUrl={siteConfig.githubUrl}
        location={siteConfig.location}
      />
    </>
  );
}

export default App;
