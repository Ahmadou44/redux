import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/todoSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);
  const dispatch = useDispatch();

  const handleSave = () => {
    dispatch(editTask({ id: task.id, description: newDesc }));
    setIsEditing(false);
  };

  return (
    <div style={{ display: 'flex', gap: '10px', margin: '5px' }}>
      <input type="checkbox" checked={task.isDone} onChange={() => dispatch(toggleTask(task.id))} />
      
      {isEditing ? (
        <>
          <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
          <button onClick={handleSave}>Enregistrer</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Modifier</button>
        </>
      )}
    </div>
  );
};

export default Task;