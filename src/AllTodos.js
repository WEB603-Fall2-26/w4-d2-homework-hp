import React from 'react';
import { days } from './TodoData';

export default function AllTodos({ tasksByDay, sortByDay, onSort }) {
  return (
    <>
      <h2>All Todo Lists</h2>
      {tasksByDay.map((tasks, index) => {
        const order = sortByDay[index];
        return (
          <section key={days[index]} className="border rounded p-3 mb-2" aria-label={days[index]}>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
              <h3 className="h5 me-auto mb-0">{days[index]}</h3>
              <button type="button" className="btn btn-sm btn-outline-primary"
                aria-pressed={order === 'asc'} onClick={() => onSort(index, 'asc')}>A–Z</button>
              <button type="button" className="btn btn-sm btn-outline-primary"
                aria-pressed={order === 'desc'} onClick={() => onSort(index, 'desc')}>Z–A</button>
            </div>
            <ul className="mb-0">
              {tasks.map(({ id, title, done }) => (
                <li key={id}>{done ? <s>{title}</s> : title}</li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
