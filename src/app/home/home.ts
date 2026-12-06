import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';

@Component({
  imports: [Greeting, Counter],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {

  message = signal('Hello world from Home Component!');

  keyUpHandler(event: KeyboardEvent) {
console.log('user pressed the key: ', `${event.key}`);
}
}
