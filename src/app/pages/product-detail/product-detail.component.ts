import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart/cart.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  
  product: any;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    // AVANCÉ : Les données sont déjà chargées par le resolver !
    // On les récupère directement depuis les données de la route.
    this.route.data.subscribe(data => {
      // 'productData' est la clé que nous avons définie dans le fichier de routes
      this.product = data['productData']?.data; 
      if (!this.product) {
        // Gérer le cas où le resolver a retourné une erreur
        console.error("Le produit n'a pas pu être chargé.");
      }
    });
  }

  addToCart() {
    this.cartService.addToCart(this.product);
  }
}