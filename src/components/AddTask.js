import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function AddTask() {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [priority, setPriority] = useState('Medium');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "tasks"), {
        title, time, priority, status: false
      });
      navigate('/');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Task Title" onChange={(e) => setTitle(e.target.value)} required /><br/><br/>
        <input placeholder="Time (e.g. 10:00 AM)" onChange={(e) => setTime(e.target.value)} /><br/><br/>
        <select onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select><br/><br/>
        <button type="submit">Save Task</button>
      </form>
    </div>
  );
}