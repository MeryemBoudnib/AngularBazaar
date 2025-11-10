import { Component, OnInit, OnDestroy } from '@angular/core'; // Importez OnDestroy
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, filter, takeUntil } from 'rxjs/operators'; // Importez takeUntil
import { Subject } from 'rxjs'; // Importez Subject

// Services
import { ProductService } from '../../services/product/product.service';
import { CartService } from '../../services/cart/cart.service';

// Composant Enfant
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product } from '../../services/product/product.service'; // Importez l'interface Product

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class productsComponent implements OnInit, OnDestroy { // Implémentez OnDestroy
  // Propriétés pour l'UI
  isSidepanelVisible: boolean = false;
  isLoading: boolean = false; // Nouvelle propriété pour l'état de chargement

  // Propriétés pour les données
  categorylist: any[] = [];
  productlist: Product[] = []; // Utilisez l'interface Product
  private ownerKey = '';
  
  // Propriétés pour les formulaires
  productForm: FormGroup;
  searchControl = new FormControl('');

  private destroy$ = new Subject<void>(); // Subject pour désabonner les Observables

  constructor(
    private productservice: ProductService,
    private cartService: CartService,
    private fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      productId: [0],
      productSku: ['', Validators.required],
      productName: ['', [Validators.required, Validators.minLength(3)]], // Ajout de minLength
      productPrice: [0, [Validators.required, Validators.min(0.01)]],
      productShortName: [''],
      productDescription: [''],
      categoryId: [0, [Validators.required, Validators.min(1)]], // categoryId > 0
      deliveryTimeSpan: [''],
      productImageUrl: ['']
    });
  }

  ngOnInit(): void {
    this.ownerKey = this.getOwnerKey();
    this.getallproducts();
    this.getallcategory();
    this.listenToSearchChanges();
  }

  ngOnDestroy(): void {
    this.destroy$.next(); // Émet un signal pour désabonner
    this.destroy$.complete(); // Complète le Subject
  }

  // --- Logique de Recherche ---
  private listenToSearchChanges(): void {
    this.searchControl.valueChanges.pipe(
      takeUntil(this.destroy$), // Ajout de takeUntil
      debounceTime(300),
      distinctUntilChanged(),
      filter(query => query!.length >= 2 || query!.length === 0),
      switchMap(query => {
        this.isLoading = true; // Début du chargement
        if (!query) {
          return this.productservice.getproducts();
        } else {
          return this.productservice.searchProducts(query);
        }
      })
    ).subscribe({
      next: (res: any) => {
        const list = res?.data ?? res;
        this.updateFilteredProductList(list);
        this.isLoading = false; // Fin du chargement
      },
      error: (e) => {
        console.error('Search error:', e);
        this.isLoading = false; // Fin du chargement même en cas d'erreur
      }
    });
  }
  
  // --- Méthodes de Données (CRUD) ---
  getallproducts() {
    this.isLoading = true; // Début du chargement
    this.productservice.getproducts().subscribe({
      next: (res: any) => {
        const list = res?.data ?? res;
        this.updateFilteredProductList(list);
        this.isLoading = false; // Fin du chargement
      },
      error: (e) => {
        console.error('GetAllProducts error:', e);
        this.isLoading = false; // Fin du chargement même en cas d'erreur
      }
    });
  }

  getallcategory() {
    // Pas de isLoading ici car ce n'est pas l'action principale de la page
    this.productservice.getcategory().subscribe({
      next: (res: any) => {
        this.categorylist = res?.data ?? res;
      },
      error: (e) => console.error('GetAllCategory error:', e)
    });
  }

  createproduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched(); // Marque tous les champs comme touchés pour afficher les erreurs
      return;
    }
    const formValues = this.productForm.value;
    const taggedDesc = this.addOwnerTag(formValues.productDescription);
    const dto = { ...formValues, productDescription: taggedDesc, createdDate: new Date().toISOString() };

    this.productservice.createproduct(dto).subscribe({
      next: (res: any) => {
        if (res?.result) {
          alert('Produit créé avec succès !'); // À remplacer par un toast
          this.getallproducts();
          this.closeSidepannel();
        } else { alert(res?.message || 'La création a échoué'); } // À remplacer par un toast
      },
      error: (e) => alert('Erreur : la création a échoué. ' + e.message) // À remplacer par un toast
    });
  }

  updateProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    const formValues = this.productForm.value;
    const taggedDesc = this.addOwnerTag(formValues.productDescription);
    const dto = { ...formValues, productDescription: taggedDesc };

    this.productservice.updateproduct(dto).subscribe({
      next: (res: any) => {
        if (res?.result) {
          alert('Produit mis à jour avec succès !'); // À remplacer par un toast
          this.getallproducts();
          this.closeSidepannel();
        } else { alert(res?.message || 'Échec de la mise à jour.'); } // À remplacer par un toast
      },
      error: (e) => alert('Erreur : mise à jour échouée. ' + e.message) // À remplacer par un toast
    });
  }

  // --- Méthodes Événementielles (venant du HTML) ---
  onEdit(product: Product) { // Utilisez l'interface Product
    this.productForm.patchValue(product);
    this.openSidepannel();
  }

  handleAddToCart(product: Product) { // Utilisez l'interface Product
    this.cartService.addToCart(product);
  }

  // --- Méthodes Utilitaires ---
  private getOwnerKey(): string {
    const k = localStorage.getItem('ownerKey');
    if (k) return k;
    const newKey = 'owner-' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem('ownerKey', newKey);
    return newKey;
  }
  
  private addOwnerTag(description: string): string {
    const baseDesc = String(description || '').trim();
    const ownerTag = `[owner:${this.ownerKey}]`;
    return baseDesc.includes(ownerTag) ? baseDesc : `${baseDesc} ${ownerTag}`;
  }
  
  private updateFilteredProductList(list: any[]) {
    this.productlist = list.filter((p: Product) => // Utilisez l'interface Product ici aussi
      typeof p?.productDescription === 'string' &&
      p.productDescription.includes(`[owner:${this.ownerKey}]`)
    );
  }

  // --- Gestion du Panneau Latéral ---
  openSidepannel() { this.isSidepanelVisible = true; }
  
  closeSidepannel() { 
    this.isSidepanelVisible = false;
    this.resetForm();
  }

  openNewProductPanel() {
    this.resetForm();
    this.openSidepannel();
  }
  
  resetForm() {
    this.productForm.reset({
      productId: 0,
      productPrice: 0,
      categoryId: 0
    });
  }
}