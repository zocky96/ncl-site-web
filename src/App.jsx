import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import ServiceSection from './components/ServiceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  const services = [
    {
      title: "Précision Diagnostique",
      description: "Des outils de diagnostic de pointe qui identifient les problèmes plus rapidement et avec plus de précision que jamais. La santé de votre véhicule, cartographiée avec une précision de 99,9 %.",
      image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      dark: true,
      reversed: false
    },
    {
      title: "Optimisation des Performances",
      description: "Libérez le véritable potentiel de votre moteur. Nos techniciens certifiés affinent votre véhicule pour offrir une puissance et une efficacité optimales.",
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      dark: false,
      reversed: true
    },
    {
      title: "Detailing Premium",
      description: "Une finition qui force le respect. Nous redonnons à votre véhicule son éclat d'origine, en protégeant la peinture et en redéfinissant son esthétique.",
      image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      dark: true,
      reversed: false
    }
  ];

  return (
    <>
      <nav className="glass" style={{ position: 'fixed', top: 0, width: '100%', zIndex: 100, padding: '15px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 600, fontSize: '1.2rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
            NCL Auto Services
          </div>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-primary)', opacity: 0.8 }}>
            <a href="#services" style={{ color: 'inherit' }}>Services</a>
            <a href="#contact" style={{ color: 'inherit' }}>Contact</a>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero-section">
          <div className="hero-background" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="container"
          >
            <h1 className="headline" style={{ marginBottom: '1rem' }}>
              L'entretien premium de votre véhicule.
            </h1>
            <p className="subheadline" style={{ marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
              L'ingénierie de précision rencontre l'expertise artisanale. Découvrez le summum de l'entretien automobile.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-primary" style={{ gap: '0.5rem' }}>
                Prendre Rendez-vous <ChevronRight size={18} />
              </button>
              <button className="btn btn-secondary">
                En Savoir Plus
              </button>
            </div>
          </motion.div>
        </section>

        <div id="services">
          {services.map((service, index) => (
            <ServiceSection key={index} {...service} />
          ))}
        </div>

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
