import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompleteFormComponent } from './components/complete-form/complete-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CompleteFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Formularios-Angular';
}
