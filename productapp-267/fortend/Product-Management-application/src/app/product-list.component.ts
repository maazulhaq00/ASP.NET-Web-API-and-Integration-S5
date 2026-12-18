import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Product } from './product.model';
import { ProductService } from './product.service';
import { ProductFormDialogComponent } from './product-form-dialog.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatProgressBarModule
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  displayedColumns = ['name', 'category', 'brand', 'price', 'quantity', 'actions'];
  isLoading = false;

  constructor(
    private productService: ProductService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.showMessage('Could not load products. Is the API running?');
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(ProductFormDialogComponent, {
      width: '440px',
      data: {}
    });

    dialogRef.afterClosed().subscribe((result: Product | undefined) => {
      if (!result) {
        return;
      }

      this.productService.addProduct(result).subscribe({
        next: () => {
          this.showMessage('Product added');
          this.loadProducts();
        },
        error: () => this.showMessage('Could not add product')
      });
    });
  }

  openEditDialog(product: Product): void {
    const dialogRef = this.dialog.open(ProductFormDialogComponent, {
      width: '440px',
      data: { product }
    });

    dialogRef.afterClosed().subscribe((result: Product | undefined) => {
      if (!result) {
        return;
      }

      this.productService.updateProduct(result.id, result).subscribe({
        next: () => {
          this.showMessage('Product updated');
          this.loadProducts();
        },
        error: () => this.showMessage('Could not update product')
      });
    });
  }

  deleteProduct(product: Product): void {
    const confirmed = window.confirm(`Delete "${product.name}"?`);

    if (!confirmed) {
      return;
    }

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.showMessage('Product deleted');
        this.loadProducts();
      },
      error: () => this.showMessage('Could not delete product')
    });
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }
}
