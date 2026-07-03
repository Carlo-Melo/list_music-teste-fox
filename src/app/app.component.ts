import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'music-crud';

  constructor(public authService: AuthService, private router: Router) {}

  logout(): void {
    this.authService.logout();
    // Recarrega a página inteira (não só navega) — garante que nenhum dado do
    // usuário anterior (ex: lista de músicas já carregada em memória) continue na tela.
    window.location.href = '/list';
  }
}
