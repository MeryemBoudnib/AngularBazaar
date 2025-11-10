import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItemsSource = new BehaviorSubject<any[]>([]);
  currentCartItems$ = this.cartItemsSource.asObservable();

  constructor() { }

  addToCart(product: any) {
    const currentItems = this.cartItemsSource.getValue();
    const updatedItems = [...currentItems, product];
    this.cartItemsSource.next(updatedItems);
    alert(`${product.productName} a été ajouté au panier !`);
  }

  getCartItemCount(): number {
    return this.cartItemsSource.getValue().length;
  }
}