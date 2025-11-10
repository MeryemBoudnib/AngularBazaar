import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { authGuard } from './services/auth/auth.guard';
// AVANCÉ : Import du resolver
import { ProductDetailResolver } from './services/product/product-detail.resolver';

export const routes: Routes = [
    {
        path: '',
        redirectTo: "login",
        pathMatch: 'full'
    },
    {
        path: "login",
        component: LoginComponent
    },
    {
        path: 'admin', // On donne un préfixe aux routes protégées
        component: LayoutComponent,
        canActivate: [authGuard], 
        children: [
            {
                path: "categories",
                // AVANCÉ : Lazy Loading pour le composant Categories
                loadComponent: () => import('./pages/categories/categories.component').then(m => m.CategoriesComponent)
            },
            {
                path: "products",
                // AVANCÉ : Lazy Loading pour le composant Products
                loadComponent: () => import('./pages/products/products.component').then(m => m.productsComponent)
            },
            {
                path: "products/:id",
                // AVANCÉ : Lazy Loading et utilisation du Resolver
                loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
                resolve: {
                    // La clé 'productData' contiendra le résultat du resolver
                    productData: ProductDetailResolver
                }
            },
            {
                path: '',
                redirectTo: 'products',
                pathMatch: 'full'
            }
        ]
    }
];