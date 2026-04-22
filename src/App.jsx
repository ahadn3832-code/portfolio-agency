// import React from 'react';
// import Nav from './Components/Nav';
// import Hero from './Components/Hero';
// import About from './Components/About';
// import Services from './Components/Services';
// import Portfolio from './Components/Portfolio';
// import Contact from './Components/Contact';
// import Footer from './Components/Footer';
// import { motion } from "framer-motion";


// const App = () => {
//   return (
//     <>
//       <Nav />
//       <section id="home" className="scroll-mt-20">
//         <Hero />
//       </section>
//       <section id="About" className="scroll-mt-20">
//         <About />
//       </section>
//       <section id="services" className="scroll-mt-20">
//         <Services />
//       </section>
//       <section id="portfolio" className="scroll-mt-20">
//         <Portfolio />
//       </section>
//       <section id="contact" className="scroll-mt-20">
//         <Contact />
//       </section>
//       <Footer />
//     </>
//   );
// };

// export default App;
import React, { useEffect, useState } from 'react';
import Nav from './Components/Nav';
import Hero from './Components/Hero';
import About from './Components/About';
import Services from './Components/Services';
import Portfolio from './Components/Portfolio';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import { motion, useInView, useAnimation } from "framer-motion";

const App = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  const slideInFromRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Nav />
      </motion.div>
      
      <section id="home" className="scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div variants={fadeInUp}>
            <Hero />
          </motion.div>
        </motion.div>
      </section>

      <section id="About" className="scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={slideInFromLeft}>
            <About />
          </motion.div>
        </motion.div>
      </section>

      <section id="services" className="scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Services />
          </motion.div>
        </motion.div>
      </section>

      <section id="portfolio" className="scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={slideInFromRight}>
            <Portfolio />
          </motion.div>
        </motion.div>
      </section>

      <section id="contact" className="scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div variants={fadeInUp}>
            <Contact />
          </motion.div>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Footer />
      </motion.div>
    </>
  );
};

export default App;