import React from 'react';
import styles from '../styles/ServicesSection.module.css';
import doctor from '../assets/doctor.svg';
import nurse from '../assets/nurse.svg';
import lab from '../assets/lab.svg';
import equipment from '../assets/equipment.svg';

const services = [
  { name: 'Doctor Visit', img: doctor, desc: 'Consult with certified doctors at home.' },
  { name: 'Home Nursing', img: nurse, desc: 'Professional nursing care for recovery.' },
  { name: 'Lab Test Collection', img: lab, desc: 'Sample collection and reports at home.' },
  { name: 'Equipment Rental', img: equipment, desc: 'Rent medical equipment as needed.' }
];

function ServicesSection() {
  return (
    <section className={styles.services}>
      <h2>Our Services</h2>
      <div className={styles.cards}>
        {services.map((s, i) => (
          <div className={styles.card} key={i}>
            <img src={s.img} alt={s.name} />
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;