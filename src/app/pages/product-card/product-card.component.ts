import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { Product } from '../../services/product/product.service'; // Importez l'interface Product

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe, HighlightDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="card h-100" appHighlight="lightblue">
      <a [routerLink]="['/admin/products', product.productId]">
        <!-- Image de remplacement si productImageUrl est vide ou erronée -->
        <img class="card-img-top" 
             [src]="product.productImageUrl || 'assets/images/placeholder.png'" 
             (error)="product.productImageUrl = 'assets/images/placeholder.png'" 
             [alt]="product.productName">
      </a>
      <div class="card-body d-flex flex-column">
        <h4 class="card-title">{{ product.productName }}</h4>
        <p class="card-text">{{ (product.categoryName ?? '') | truncate:20 }}</p>
        <div class="mt-auto">
          <button class="btn btn-sm btn-primary" (click)="edit()">Edit</button>
          <button class="btn btn-sm btn-success ms-2" (click)="addToCart()">Add to Cart</button>
        </div>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input() product!: Product; // Utilisez l'interface Product et le ! pour indiquer qu'il sera initialisé
  @Output() editClicked = new EventEmitter<Product>(); // Émet un Product
  @Output() addToCartClicked = new EventEmitter<Product>(); // Émet un Product

  edit() {
    this.editClicked.emit(this.product);
  }

  addToCart() {
    this.addToCartClicked.emit(this.product);
  }
}