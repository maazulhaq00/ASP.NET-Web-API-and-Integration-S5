import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ProductListComponent } from './product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatToolbarModule, ProductListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Product Management';
}
