import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  toggleTheme() {
    document.body.classList.toggle('bg-dark');
    document.body.classList.toggle('text-white');
  }
  toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.classList.toggle('active');
    }
  }  
  constructor(private router: Router) {}

  isActivated(route: string): boolean {
    return this.router.url === route;
  }
}
