import React, { useState, useEffect } from 'react';
import styles from '../styles/Home.module.css';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../translations';
import { useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import orthopedicInsolesImg from '../assets/orthopedic-insoles.png';
import AOS from 'aos';
import 'aos/dist/aos.css';
import doctorImg from '../assets/doctor.svg';
import equipmentImg from '../assets/equipment.svg';
import labImg from '../assets/lab.svg';
import nurseImg from '../assets/nurse.svg';

const heroSlidesByRole = {
  guest: [
    {
      image: doctorImg,
      title: 'Do you suffer from back pain, scoliosis, varicose veins or prolonged standing?',
      desc: "Then you don't have to wait long to make your appointment today for a completely FREE examination."
    },
    {
      image: equipmentImg,
      title: 'Modern Foot Scanning Technology',
      desc: 'Get accurate diagnostics and personalized care with our advanced equipment.'
    }
  ],
  patient: [
    {
      image: nurseImg,
      title: 'Welcome Back, Patient!',
      desc: 'Book your next appointment or view your health history.'
    },
    {
      image: doctorImg,
      title: 'Your Health, Our Priority',
      desc: 'Access your personalized care dashboard.'
    }
  ],
  provider: [
    {
      image: labImg,
      title: 'Welcome, Provider!',
      desc: 'See your appointments and manage your availability.'
    },
    {
      image: nurseImg,
      title: 'Patient Feedback',
      desc: 'Check your latest reviews and feedback.'
    }
  ],
  admin: [
    {
      image: doctorImg,
      title: 'Welcome, Admin!',
      desc: 'Manage users, services, and reports from your dashboard.'
    },
    {
      image: equipmentImg,
      title: 'Platform Insights',
      desc: 'View analytics and system health.'
    }
  ]
};

const testimonialsByRole = {
  guest: [
    { name: 'Anisha Shrestha', text: 'The Medi Home team was extremely professional and caring. I absolutely recommend them!', emoji: '🧑‍⚕️' },
    { name: 'Suman Gurung', text: 'Got an appointment quickly and the examination was very thorough. Thank you!', emoji: '🧔' },
    { name: 'Ritu Tamang', text: 
      "Modern equipment and very helpful staff. I'm highly satisfied!", emoji: '👩' }
  ],
  patient: [
    { name: 'Anisha Shrestha', text: 'The Medi Home team was extremely professional and caring. I absolutely recommend them!', emoji: '🧑‍⚕️' },
    { name: 'Suman Gurung', text: 'Got an appointment quickly and the examination was very thorough. Thank you!', emoji: '🧔' },
    { name: 'Ritu Tamang', text: 
      "Modern equipment and very helpful staff. I'm highly satisfied!", emoji: '👩' }
  ],
  provider: [
    { name: 'Anisha Shrestha', text: 'The Medi Home team was extremely professional and caring. I absolutely recommend them!', emoji: '🧑‍⚕️' },
    { name: 'Suman Gurung', text: 'Got an appointment quickly and the examination was very thorough. Thank you!', emoji: '🧔' },
    { name: 'Ritu Tamang', text: 
      "Modern equipment and very helpful staff. I'm highly satisfied!", emoji: '👩' }
  ],
  admin: [
    { name: 'Anisha Shrestha', text: 'The Medi Home team was extremely professional and caring. I absolutely recommend them!', emoji: '🧑‍⚕️' },
    { name: 'Suman Gurung', text: 'Got an appointment quickly and the examination was very thorough. Thank you!', emoji: '🧔' },
    { name: 'Ritu Tamang', text: 
      "Modern equipment and very helpful staff. I'm highly satisfied!", emoji: '👩' }
  ]
};

const productsByRole = {
  guest: [
    { name: 'Foot Scanner', desc: 'Advanced diagnostics for foot health.', img: equipmentImg },
    { name: 'Orthopedic Insoles', desc: 'Custom insoles for comfort and support.', img: orthopedicInsolesImg },
    { name: 'Compression Stockings', desc: 'Improve circulation and reduce swelling.', img: nurseImg }
  ],
  patient: [
    { name: 'Your Appointments', desc: 'Book or view your upcoming appointments.', img: doctorImg, action: '/book' },
    { name: 'Health Records', desc: 'Access your health history securely.', img: nurseImg, action: '/profile' }
  ],
  provider: [
    { name: 'Today’s Appointments', desc: 'See your schedule for today.', img: labImg, action: '/provider-dashboard' },
    { name: 'Patient Feedback', desc: 'Read your latest reviews.', img: nurseImg, action: '/provider-dashboard' }
  ],
  admin: [
    { name: 'User Management', desc: 'Manage all users on the platform.', img: doctorImg, action: '/admin-dashboard' },
    { name: 'Reports', desc: 'View platform usage and analytics.', img: equipmentImg, action: '/admin-dashboard' }
  ]
};

function Home({ role }) {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  const navigate = useNavigate();
  const userRole = role || 'guest';
  // Hero slides with translations
  const heroSlides = [
    {
      title: t[`hero_${userRole}_1_title`],
      desc: t[`hero_${userRole}_1_desc`],
      image: heroSlidesByRole[userRole][0].image || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: t[`hero_${userRole}_2_title`],
      desc: t[`hero_${userRole}_2_desc`],
      image: heroSlidesByRole[userRole][1].image || 'https://images.unsplash.com/photo-1512070679279-c5b1c1c41e5c?auto=format&fit=crop&w=800&q=80'
    }
  ];
  // Products with translations
  const products = [
    { name: t.product_1, desc: t.product_1_desc, img: productsByRole[userRole][0].img, action: productsByRole[userRole][0].action },
    { name: t.product_2, desc: t.product_2_desc, img: productsByRole[userRole][1].img, action: productsByRole[userRole][1].action },
    { name: t.product_3, desc: t.product_3_desc, img: productsByRole[userRole][2]?.img, action: productsByRole[userRole][2]?.action }
  ];
  // Testimonials with translations
  const testimonials = [
    { emoji: testimonialsByRole[userRole][0].emoji, text: t.testimonial_1, name: t.testimonial_1_name },
    { emoji: testimonialsByRole[userRole][1].emoji, text: t.testimonial_2, name: t.testimonial_2_name },
    { emoji: testimonialsByRole[userRole][2].emoji, text: t.testimonial_3, name: t.testimonial_3_name }
  ];
  const [slide, setSlide] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const showTestimonial = testimonials[testimonialIndex];
  const nextTestimonial = () => setTestimonialIndex((testimonialIndex + 1) % testimonials.length);
  const prevTestimonial = () => setTestimonialIndex((testimonialIndex - 1 + testimonials.length) % testimonials.length);

  const nextSlide = () => setSlide((slide + 1) % heroSlides.length);
  const prevSlide = () => setSlide((slide - 1 + heroSlides.length) % heroSlides.length);

  // Dynamic nav links (example: show dashboard/profile for logged-in users)
  const navLinks = [
    { label: t.about || 'About Us', href: '#about' },
    { label: t.products || 'Products', href: '#products' },
    { label: t.contact || 'Contact', href: '#contact' },
  ];
  if (role === 'patient') navLinks.push({ label: t.profile, href: '/profile' });
  if (role === 'provider') navLinks.push({ label: t.providerDashboard, href: '/provider-dashboard' });
  if (role === 'admin') navLinks.push({ label: t.adminDashboard, href: '/admin-dashboard' });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className={styles.home}>
      {/* Hero Carousel */}
      <section className={styles.hero} data-aos="fade-up">
        <div className={styles.heroGradient}></div>
        <button className={styles.carouselBtn} onClick={prevSlide} aria-label="Previous Slide">&#8592;</button>
        <div className={styles.heroContent}>
          <h2 className={styles.heroHeadline}>{heroSlides[slide].title}</h2>
          <p>{heroSlides[slide].desc}</p>
          <div className={styles.ctaCard} data-aos="zoom-in">
            <button
              className={styles.readMore}
              onClick={() => {
                if (role === 'patient') navigate('/patient-dashboard');
                else if (role === 'provider') navigate('/provider-dashboard');
                else if (role === 'admin') navigate('/admin-dashboard');
                else setModalOpen(true);
              }}
            >
              {role ? t.profile : t.readMore} &rarr;
            </button>
            <button
              className={styles.secondaryCta}
              onClick={() => window.open('tel:01-4532045')}
            >
              📞 Call Us Now
            </button>
            <div className={styles.trustRow}>
              <span>✅ Certified specialists</span>
              <span>🕒 Same-day appointments</span>
              <span>⭐ 5-star reviews from 200+ patients</span>
            </div>
          </div>
        </div>
        <div className={styles.heroImage}>
          <img src={heroSlides[slide].image} alt="Hero visual" />
        </div>
        <button className={styles.carouselBtn} onClick={nextSlide} aria-label="Next Slide">&#8594;</button>
      </section>
      <hr className="sectionDivider" />
      {/* Featured Products/Services */}
      <section className={styles.products} id="products" data-aos="fade-up">
        <h3 className={styles.productsTitle}>What We Offer</h3>
        <div className={styles.productGrid}>
          {products.map((prod, i) => (
            <div className={styles.productCard} key={i} data-aos="zoom-in" data-aos-delay={i * 100}>
              <div className={styles.productImgWrap}>
                <img src={prod.img} alt={prod.name} className={styles.productImg} />
              </div>
              <h4>{prod.name}</h4>
              <p>{prod.desc}</p>
              <a
                className={styles.learnMore}
                href={prod.action ? undefined : '#'}
                onClick={prod.action ? (e) => { e.preventDefault(); navigate(prod.action); } : undefined}
              >
                Learn More <span style={{fontSize: '1.1em'}}>→</span>
              </a>
            </div>
          ))}
        </div>
      </section>
      <hr className="sectionDivider" />
      {/* Testimonials */}
      <section className={styles.testimonials} data-aos="fade-up">
        <h3>{t.testimonialsTitle}</h3>
        <div className={styles.testimonialSlider}>
          <button className={styles.carouselBtn} onClick={prevTestimonial} aria-label="Previous Testimonial">&#8592;</button>
          <div className={styles.testimonialCard} data-aos="zoom-in">
            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>{showTestimonial.emoji}</div>
            <blockquote>“{showTestimonial.text}”</blockquote>
            <span className={styles.testimonialName}>– {showTestimonial.name}</span>
          </div>
          <button className={styles.carouselBtn} onClick={nextTestimonial} aria-label="Next Testimonial">&#8594;</button>
        </div>
      </section>
      <hr className="sectionDivider" />
      <section className={styles.whyMediHome} data-aos="fade-up">
        <h3 className={styles.whyTitle}>Why MediHome?</h3>
        <div className={styles.whyGrid}>
          <div className={styles.whyItem} data-aos="zoom-in" data-aos-delay="0">
            <span className={styles.whyIcon} role="img" aria-label="doctor">🩺</span>
            <div>Expert Doctors</div>
          </div>
          <div className={styles.whyItem} data-aos="zoom-in" data-aos-delay="100">
            <span className={styles.whyIcon} role="img" aria-label="equipment">🏥</span>
            <div>Modern Equipment</div>
          </div>
          <div className={styles.whyItem} data-aos="zoom-in" data-aos-delay="200">
            <span className={styles.whyIcon} role="img" aria-label="care">🤝</span>
            <div>Personalized Care</div>
          </div>
          <div className={styles.whyItem} data-aos="zoom-in" data-aos-delay="300">
            <span className={styles.whyIcon} role="img" aria-label="trust">🌟</span>
            <div>Trusted by 200+ Patients</div>
          </div>
        </div>
      </section>
      <hr className="sectionDivider" />
      {/* Contact Info Bar */}
      <footer className={styles.contactBar}>
        <div>
          <span className={styles.contactIcon}>📍</span>
          Kalikasthan Marg, Dillibazar-33, Kathmandu, Nepal
        </div>
        <div>
          <span className={styles.contactIcon}>📞</span>
          01-4532045 &nbsp;|&nbsp; 9801234567
        </div>
        <div>
          <span className={styles.contactIcon}>📧</span>
          sales@medi-home.com.np
        </div>
      </footer>
      <footer className={styles.siteFooter}>
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <img src={logoImg} alt="MediHome Logo" className={styles.logoImg} style={{height: '38px'}} />
            <div className={styles.footerDesc}>Your trusted platform for quality healthcare at your doorstep.</div>
          </div>
          <div className={styles.footerNav}>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/book">Book</a>
          </div>
          <div className={styles.footerSocial}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={styles.socialIcon}>📘</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialIcon}>📸</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          &copy; {new Date().getFullYear()} MediHome. All rights reserved.
        </div>
      </footer>
      {/* Sticky Book Appointment Button (Mobile) */}
      <button
        className={styles.stickyBookBtn}
        onClick={() => navigate('/book')}
        aria-label="Book Appointment"
      >
        <span className={styles.stickyBookIcon} role="img" aria-label="calendar">📅</span>
        Book Appointment
      </button>
    </div>
  );
}

export default Home;