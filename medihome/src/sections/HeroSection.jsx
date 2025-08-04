import React from 'react';
import styles from '../styles/HeroSection.module.css';
import heroImg from '../assets/doctor.svg';

function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>Quality Healthcare at Your Doorstep</h1>
        <p>Book home visits from trusted doctors, nurses, and lab technicians. Fast, safe, and reliable care for your family.</p>
        <a href="/book" className={styles.cta}>Book a Home Visit</a>
      </div>
      <div className={styles.image}>
        <img src={heroImg} alt="Healthcare professional visiting home" />
      </div>
    </section>
  );
}

export default HeroSection;