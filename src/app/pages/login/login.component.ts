import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Assurez-vous que c'est bien ici

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule], // C'est cette ligne qui permet à [(ngModel)] et ngForm de fonctionner
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginObj: any = {
    username: '',
    password: ''
  };

  constructor(private router: Router) {}

  onlogin() {
    // Cette logique reste inchangée et est correcte
    if (this.loginObj.username === 'admin' && this.loginObj.password === '2222') {
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigateByUrl('/admin/products');
    } else {
      alert('Invalid credentials');
    }
  }
}