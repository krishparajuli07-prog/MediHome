import React from 'react';
import "../../styles/global.css";

const feedbacks = [
  { id: 1, patient: 'Ram', rating: 5, comment: 'Excellent care!' },
  { id: 2, patient: 'Sita', rating: 4, comment: 'Very professional.' }
];

function FeedbackReview() {
  return (
    <div className={styles.feedback}>
      <h2>Patient Feedback</h2>
      <ul>
        {feedbacks.map(f => (
          <li key={f.id}>
            <b>{f.patient}</b>: {f.comment} <span>({f.rating}★)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FeedbackReview;