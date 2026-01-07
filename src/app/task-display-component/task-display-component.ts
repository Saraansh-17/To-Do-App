import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskListComponent } from '../task-list-component/task-list-component';

@Component({
  selector: 'app-task-display-component',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskListComponent],
  templateUrl: './task-display-component.html',
  styleUrls: ['./task-display-component.css'],
})
export class TaskDisplayComponent implements OnInit {
  isAdd = false;
  taskName = '';
  taskDateString = '';
  tasks: { name: string; date: string; completed?: boolean }[] = [];
  private readonly storageKey = 'todoTasks_v1';

  toggle() {
    this.isAdd = !this.isAdd;
  }

  ngOnInit(): void {
    this.loadFromStorage();
  }

  onSubmit() {
    const date = this.taskDateString || new Date().toISOString().substring(0, 10);
    this.tasks.push({ name: this.taskName, date, completed: false });
    this.taskName = '';
    this.taskDateString = '';
    this.isAdd = false;
    this.saveToStorage();
  }

  onDelete(index: number) {
    this.tasks.splice(index, 1);
    this.saveToStorage();
  }

  onUpdate(event: { index: number; name: string; date: string }) {
    const t = this.tasks[event.index];
    if (t) {
      t.name = event.name;
      t.date = event.date;
      this.saveToStorage();
    }
  }

  onToggleComplete(index: number) {
    const t = this.tasks[index];
    if (t) {
      t.completed = !t.completed;
      if (t.completed) alert('Task completed: ' + t.name);
      this.saveToStorage();
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
    } catch (e) {
      console.warn('Could not save tasks to localStorage', e);
    }
  }

  private loadFromStorage() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as any[];
        if (Array.isArray(parsed)) {
          this.tasks = parsed.map((t) => ({
            name: String(t.name || ''),
            date: String(t.date || new Date().toISOString().substring(0, 10)),
            completed: !!t.completed,
          }));
        }
      }
    } catch (e) {
      console.warn('Could not load tasks from localStorage', e);
    }
  }
}
