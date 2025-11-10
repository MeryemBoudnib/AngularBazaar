import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

// AVANCÉ : Intercepteur HTTP pour attraper TOUTES les erreurs HTTP de l'application
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'Erreur inconnue !';
        if (error.error instanceof ErrorEvent) {
          // Erreur côté client
          errorMessage = `Erreur : ${error.error.message}`;
        } else {
          // Erreur côté serveur
          errorMessage = `Code d'erreur : ${error.status}\nMessage : ${error.message}`;
          // Ici, on pourrait déconnecter l'utilisateur si on reçoit un 401 (Non autorisé)
        }
        // Affiche une alerte ou utilise un service de "toast" pour l'utilisateur
        alert(errorMessage); 
          return throwError(() => new Error(errorMessage));
      })
    );
  }
}