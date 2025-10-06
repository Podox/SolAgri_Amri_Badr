import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  loggedIn = false;
  isAdmin = false;
  currentPath = '';
  isMobileMenuOpen = false;
  private destroy$ = new Subject<void>();

  constructor(private authService: AuthService, private router: Router) {
    // Initialize currentPath with the current route
    this.currentPath = this.router.url;
  }

  ngOnInit(): void {
    this.updateAuthStatus();
    
    // Subscribe to route changes
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      takeUntil(this.destroy$)
    ).subscribe((event: NavigationEnd) => {
      this.currentPath = event.urlAfterRedirects;
      // Close mobile menu on navigation
      this.isMobileMenuOpen = false;
    });

    // Subscribe to auth changes
    this.authService.authStateChanged.pipe(
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.updateAuthStatus();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateAuthStatus(): void {
    this.loggedIn = this.authService.isLoggedIn();
    const user = this.authService.getUser();
    this.isAdmin = user?.username === 'admin';
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        localStorage.removeItem('user');
        this.loggedIn = false;
        this.isAdmin = false;
        this.isMobileMenuOpen = false;
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout failed:', error);
        // Handle error appropriately
      }
    });
  }
}
