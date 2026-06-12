import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const q = collection(db, "tasks");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      <Link to="/add-task"><button>+ Add Task</button></Link>
      <ul>
        {tasks.map(task => (
          <li key={task.id} style={{ marginBottom: '10px' }}>
            <strong>{task.title}</strong> - {task.time} ({task.priority})
          </li>
        ))}
      </ul>
    </div>
  );
}