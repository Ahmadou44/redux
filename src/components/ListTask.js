import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/todoSlice';
import Task from './Task';

const ListTask = () => {
  const { tasks, filter } = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter('all'))}>Toutes</button>
        <button onClick={() => dispatch(setFilter('done'))}>Faites</button>
        <button onClick={() => dispatch(setFilter('notDone'))}>À faire</button>
      </div>
      {filteredTasks.map(task => <Task key={task.id} task={task} />)}
    </div>
  );
};

export default ListTask;