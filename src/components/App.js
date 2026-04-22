import React from 'react';
import AddTask from './AddTask';
import ListTask from './ListTask';

function App() {
  return (
    <div className="App">
      <h1>Ma Liste de Tâches (Redux)</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;