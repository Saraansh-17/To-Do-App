import { Component, signal } from '@angular/core';
import { TaskDisplayComponent } from './task-display-component/task-display-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskDisplayComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('01-ToDoApp');
}
