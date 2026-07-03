import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { Music, MusicService } from '../music.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule} from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuthService } from '../../auth/auth.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatDialogModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  musicList: Music[] = [];
  displayedColumns: string[] = ['albumCover', 'singer', 'song', 'genre', 'registrationDate', 'createdByName'];
  viewMode: 'cards' | 'table' = 'cards';
  loading = true;

  constructor(
    private http: HttpClient,
    private router: Router,
    private musicService: MusicService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    console.log('ListComponent inicializado');
    this.fetchMusic();
  }

  fetchMusic(): void {
    console.log('Iniciando a busca de músicas...');
    this.loading = true;
    this.musicService.getMusics().subscribe({
      next: (data) => {
        this.musicList = data;
      },
      error: (error) => {
        console.error('Erro ao buscar as músicas', error);
        this.snackBar.open('Erro ao buscar as músicas!', 'Fechar', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
        this.loading = false;
      },
      complete: () => {
        console.info('Busca de músicas concluída');
        this.loading = false;
      }
    });
  }

  // Função para confirmar e excluir música (modal customizado, no lugar do window.confirm nativo)
  confirmDelete(musicId: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Excluir música',
        message: 'Tem certeza de que deseja excluir esta música? Essa ação não pode ser desfeita.',
        confirmText: 'Excluir',
        cancelText: 'Cancelar'
      }
    });
    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.deleteMusic(musicId);
      }
    });
  }

  // Função para excluir música
  deleteMusic(musicId: string): void {
    this.musicService.deleteMusic(musicId).subscribe({
      next: () => {
        // Atualiza a lista após a exclusão
        this.musicList = this.musicList.filter(music => music._id !== musicId);
        this.snackBar.open('Música excluída com sucesso!', 'Fechar', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      },
      error: (error) => {
        console.error('Erro ao excluir a música', error);
        this.snackBar.open('Erro ao excluir a música!', 'Fechar', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      },
      complete: () => {
        console.info('Exclusão de música completa');
      }
    });
  }

  viewDetails(musicId: string): void {
    this.router.navigate(['/details', musicId]); // Navega para o componente de detalhes
  }

  // Só quem cadastrou a música pode editar/excluir ela
  isOwner(music: Music): boolean {
    const user = this.authService.getUser();
    return !!user && !!music.createdBy && user.id === music.createdBy;
  }

  addNewMusic(): void {
    this.router.navigate(['/new']); // Redireciona para a rota /new
  }
}

