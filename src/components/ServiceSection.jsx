import { motion } from 'framer-motion';

const ServiceSection = ({ title, description, image, reversed = false, dark = false }) => {
  const bgColor = dark ? '#000' : '#f5f5f7';
  const textColor = dark ? '#f5f5f7' : '#1d1d1f';
  const subtextColor = dark ? '#86868b' : '#333336';

  return (
    <section 
      style={{ 
        backgroundColor: bgColor, 
        color: textColor,
        padding: '100px 0',
        overflow: 'hidden'
      }}
    >
      <div 
        className="container"
        style={{
          display: 'flex',
          flexDirection: reversed ? 'row-reverse' : 'row',
          alignItems: 'center',
          gap: '4rem',
          flexWrap: 'wrap'
        }}
      >
        <motion.div 
          initial={{ opacity: 0, x: reversed ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          style={{ flex: '1 1 400px' }}
        >
          <h2 className="headline" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem' }}>
            {title}
          </h2>
          <p className="subheadline" style={{ color: subtextColor, marginBottom: '2rem' }}>
            {description}
          </p>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', fontSize: '1.1rem', fontWeight: 500, color: '#2997ff' }}>
            En savoir plus sur {title.toLowerCase()} <span style={{ marginLeft: '5px' }}>&rarr;</span>
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
          style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}
        >
          <img 
            src={image} 
            alt={title} 
            style={{ 
              width: '100%', 
              borderRadius: '20px', 
              boxShadow: dark ? '0 30px 60px rgba(0,0,0,0.5)' : '0 30px 60px rgba(0,0,0,0.1)',
              objectFit: 'cover',
              aspectRatio: '4/3'
            }} 
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceSection;
