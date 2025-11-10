import { Component } from '@angular/core';
import { map, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product/product.service';
@Component({
  selector: 'app-categories',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {
products$: Observable<any>;

constructor(private prodsrv: ProductService){
this.products$= this.prodsrv.getcategory().pipe(
  map((item:any)=> {
    return item.data;
  })
);
}
getAllcategory(){}}
