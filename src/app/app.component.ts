import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'pdotp';

  constructor(private router: Router) {}

  navigateToMap(): void {
    this.router.navigate(['/map']);
  }

  navigateToAddPlace(): void {
    this.router.navigate(['/place/add']);
  }
}
