import React, { Component } from 'react';
import Nav from './Nav';
import { TodoData } from './TodoData';
import './styles.css';

export default class App extends Component {
  state = { tasksByDay: TodoData, sortByDay: {} };

  sortDay = (day, order) => {
    this.setState(({ sortByDay }) => ({ sortByDay: { ...sortByDay, [day]: order } }));
  };

  addTodo = (day, title, note) => {
    this.setState(({ tasksByDay }) => ({
      tasksByDay: tasksByDay.map((items, index) => {
        if (index !== day) return items;
        const id = items.reduce((highest, item) => Math.max(highest, item.id), 0) + 1;
        return [...items, { id, title, note, done: false }];
      })
    }));
  };

  toggleTodo = (day, id) => {
    this.setState(({ tasksByDay }) => ({
      tasksByDay: tasksByDay.map((items, index) => index === day
        ? items.map((item) => item.id === id ? { ...item, done: !item.done } : item)
        : items)
    }));
  };

  render() {
    const { tasksByDay, sortByDay } = this.state;
    const sortedTasksByDay = tasksByDay.map((tasks, index) => {
      const order = sortByDay[index];
      if (!order) return tasks;
      const direction = order === 'desc' ? -1 : 1;
      return [...tasks].sort((a, b) =>
        direction * a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
      );
    });

    return (
      <main className="container py-4 todo">
        <h1>Todo List v5</h1>
        <Nav tasksByDay={this.state.tasksByDay} onAdd={this.addTodo} onToggle={this.toggleTodo}
          sortedTasksByDay={sortedTasksByDay} sortByDay={sortByDay} onSort={this.sortDay} />
      </main>
    );
  }
}
