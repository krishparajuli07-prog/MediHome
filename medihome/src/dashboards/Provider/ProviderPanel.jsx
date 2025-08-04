import React, { useState } from 'react';
import "../../styles/global.css";

const tasks = [
  { id: 1, patient: 'Ram', service: 'Doctor Visit', status: 'Assigned' },
  { id: 2, patient: 'Sita', service: 'Lab Test', status: 'Assigned' }
];

function ProviderPanel() {
  const [taskList, setTaskList] = useState(tasks);

  const markComplete = (id) => {
    setTaskList(taskList.map(t => t.id === id ? { ...t, status: 'Completed' } : t));
  };

  return (
    <div className={styles.providerPanel}>
      <h2>Assigned Tasks</h2>
      <ul>
        {taskList.map(t => (
          <li key={t.id}>
            {t.patient} - {t.service} - <b>{t.status}</b>
            {t.status === 'Assigned' && (
              <button onClick={() => markComplete(t.id)}>Mark as Complete</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProviderPanel;