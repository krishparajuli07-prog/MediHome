import React from 'react';
import styles from '../styles/HowItWorks.module.css';

function HowItWorks() {
  const steps = [
    { title: 'Choose Service', desc: 'Select the care you need.' },
    { title: 'Book Appointment', desc: 'Pick a date and time.' },
    { title: 'Get Care at Home', desc: 'Our professional visits you.' },
    { title: 'Give Feedback', desc: 'Help us improve our service.' }
  ];
  return (
    <section className={styles.howItWorks}>
      <h2>How It Works</h2>
      <div className={styles.steps}>
        {steps.map((step, i) => (
          <div className={styles.step} key={i}>
            <div className={styles.circle}>{i + 1}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;