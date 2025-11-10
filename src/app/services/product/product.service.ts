import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Constant } from '../constant/constant';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

// Nouvelle interface pour définir la structure d'un produit
export interface Product {
  productId: number;
  productSku: string;
  productName: string;
  productPrice: number;
  productShortName?: string;
  productDescription?: string;
  categoryId: number;
  categoryName?: string; // Ajouté pour le display, peut être undefined si non inclus dans l'API
  deliveryTimeSpan?: string;
  productImageUrl?: string;
  createdDate?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  getcategory(): Observable<any> { // Garder any ici ou créer une interface Category
    return this.http.get(Constant.Api_end + Constant.Methods.GET_ALL_CATEORY).pipe(
      retry(1), 
      catchError(this.handleError)
    );
  }

  getproducts(): Observable<any> { // Le type de retour du service est "any" car il renvoie { data: Product[] }
    return this.http.get(Constant.Api_end + Constant.Methods.GET_ALL_PRODUCT).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  getProductById(id: number): Observable<any> { // Idem, "any" pour l'objet de réponse complet
    return this.http.get(Constant.Api_end + 'GetProductById?id=' + id).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  searchProducts(query: string): Observable<any> { // Idem
    return this.http.get(Constant.Api_end + 'SearchProducts?query=' + query).pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  createproduct(dto: Product): Observable<any> { // Utilisez Product pour le DTO d'entrée
    return this.http.post(Constant.Api_end + Constant.Methods.CREATE_PRODUCT, dto).pipe(
      catchError(this.handleError)
    );
  }

  updateproduct(dto: Product): Observable<any> { // Utilisez Product pour le DTO d'entrée
    return this.http.post(Constant.Api_end + Constant.Methods.UPDATE_PRODUCT, dto).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    console.error('Une erreur est survenue dans ProductService:', error);
    // On propage une erreur observable que les composants pourront attraper s'ils le souhaitent
    return throwError(() => new Error('Quelque chose a mal tourné; veuillez réessayer plus tard.'));
  }
}