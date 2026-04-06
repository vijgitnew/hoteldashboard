import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, RouterLinkWithHref } from '@angular/router';
import { AuthService } from '../../../core/services/auth';


@Component({
  selector: 'app-layout',
   standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
constructor(private auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
