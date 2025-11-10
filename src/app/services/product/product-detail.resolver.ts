import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ProductService } from './product.service';

// AVANCÉ : Resolver pour pré-charger les données du produit
@Injectable({ providedIn: 'root' })
export class ProductDetailResolver implements Resolve<any> {
  constructor(private productSrv: ProductService) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<any> {
    const productId = route.paramMap.get('id');
    if (!productId) {
      return of(null); // ou rediriger vers une page 404
    }
    
    return this.productSrv.getProductById(+productId).pipe(
      catchError(error => {
        console.error("Erreur dans le resolver:", error);
        // Retourne null pour que le composant puisse gérer le cas d'erreur
        return of(null); 
      })
    );
  }
}