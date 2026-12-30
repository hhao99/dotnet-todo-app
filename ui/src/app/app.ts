import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

// material
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',

  imports: [ RouterOutlet, RouterLink, MatIconModule, MatToolbarModule],
})
export class App {
}
