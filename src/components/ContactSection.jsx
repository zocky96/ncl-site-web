import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactSection = () => {
  return (
    <section id="contact" style={{ padding: '100px 0', backgroundColor: '#fff', color: '#1d1d1f' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="headline" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem' }}>Nous sommes là pour vous aider.</h2>
          <p className="subheadline" style={{ marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
            Retrouvez-nous au cœur de la ville ou contactez notre équipe dédiée.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            textAlign: 'left'
          }}>
            <div style={{ padding: '2rem', backgroundColor: '#f5f5f7', borderRadius: '18px' }}>
              <MapPin size={32} color="#2997ff" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Adresse</h3>
              <p style={{ color: '#86868b' }}>
                Quatier Morin<br />
                Cap-Haitien, Haiti
              </p>
            </div>

            <div style={{ padding: '2rem', backgroundColor: '#f5f5f7', borderRadius: '18px' }}>
              <Phone size={32} color="#2997ff" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Téléphone</h3>
              <p style={{ color: '#86868b' }}>
                Du lundi au vendredi, de 8h à 20h.<br />
                <a href="tel:+5093365-0089" style={{ color: '#1d1d1f', fontWeight: '500' }}>+509 3365-0089</a>
              </p>
            </div>

            <div style={{ padding: '2rem', backgroundColor: '#f5f5f7', borderRadius: '18px' }}>
              <Mail size={32} color="#2997ff" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>E-mail</h3>
              <p style={{ color: '#86868b' }}>
                Nous répondrons dans les 24 heures.<br />
                <a href="mailto:nclautoservices@gmail.com" style={{ color: '#1d1d1f', fontWeight: '500' }}>nclautoservices@gmail.com</a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
