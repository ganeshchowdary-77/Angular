import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {
  activeMenu: 'policyType' | 'policyCategory' | null = null;

  toggleMenu(menu: 'policyType' | 'policyCategory') {
    this.activeMenu = this.activeMenu === menu ? null : menu;
  }

  closeSubNav() {
    this.activeMenu = null;
  }

}
