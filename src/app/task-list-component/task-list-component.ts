import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskComponent } from '../task-component/task-component';

@Component({
  selector: 'app-task-list-component',
  standalone: true,
  imports: [CommonModule, TaskComponent],
  templateUrl: './task-list-component.html',
  styleUrls: ['./task-list-component.css'],
})
export class TaskListComponent {
  @Input() taskList: { name: string; date: string; completed?: boolean }[] = [];
  @Output() deleteTask = new EventEmitter<number>();
  @Output() updateTask = new EventEmitter<{ index: number; name: string; date: string }>();
  @Output() toggleComplete = new EventEmitter<number>();

  trackByIndex(index: number) {
    return index;
  }
}
