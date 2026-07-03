  import { Component } from '@angular/core';
  import { FormBuilder, FormGroup, Validators } from '@angular/forms';
  import { HttpClient } from '@angular/common/http';
  import { ReactiveFormsModule, FormsModule } from '@angular/forms';
  import { CommonModule } from '@angular/common';
  import { Router } from '@angular/router';
  import { MusicService } from '../music.service';
  import { SpotifyService, SpotifyTrack } from '../spotify.service';
  import { MatSnackBar } from '@angular/material/snack-bar'
  import { MatFormFieldModule } from '@angular/material/form-field';
  import { MatInputModule } from '@angular/material/input';

  @Component({
    selector: 'app-news',
    standalone: true,
    imports: [ReactiveFormsModule, FormsModule, CommonModule, MatFormFieldModule, MatInputModule],
    templateUrl: './news.component.html',
    styleUrl: './news.component.css'
  })
  export class NewsComponent {
    musicForm: FormGroup;
    spotifyQuery = '';
    spotifyResults: SpotifyTrack[] = [];
    searchingSpotify = false;
    searchedSpotify = false;
    selectedCover: string | null = null;
    selectedSpotifyUrl: string | null = null;

    constructor(
      private formBuilder: FormBuilder,
      private http: HttpClient,
      private musicService: MusicService,
      private spotifyService: SpotifyService,
      private router: Router,
      private snackBar: MatSnackBar
    ) {
      this.musicForm = this.formBuilder.group({
        singer: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        song: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        genre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
        registrationDate: ['', Validators.required],
      });
    }

    // Busca músicas no Spotify pelo nome digitado
    searchSpotify(): void {
      if (!this.spotifyQuery.trim()) return;

      this.searchingSpotify = true;
      this.searchedSpotify = false;
      this.spotifyService.search(this.spotifyQuery).subscribe({
        next: (results) => {
          this.spotifyResults = results;
          this.searchingSpotify = false;
          this.searchedSpotify = true;
        },
        error: (error) => {
          console.error('Erro ao buscar no Spotify', error);
          this.snackBar.open('Erro ao buscar no Spotify. Tente novamente.', 'Fechar', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
          });
          this.searchingSpotify = false;
          this.searchedSpotify = true;
        }
      });
    }

    // Preenche o formulário automaticamente com os dados da música escolhida
    selectTrack(track: SpotifyTrack): void {
      this.musicForm.patchValue({
        singer: track.singer,
        song: track.song
      });
      this.selectedCover = track.albumCover;
      this.selectedSpotifyUrl = track.spotifyUrl;
      this.spotifyResults = [];
      this.spotifyQuery = '';
      this.searchedSpotify = false;

      if (track.artistId) {
        this.spotifyService.getArtistGenre(track.artistId).subscribe({
          next: (data) => {
            if (data.genre) {
              this.musicForm.patchValue({ genre: data.genre });
            }
          },
          error: (error) => console.error('Erro ao buscar gênero no Spotify', error)
        });
      }
    }

    onSubmit() {
      if (this.musicForm.valid) {
        const newMusic = { ...this.musicForm.value, albumCover: this.selectedCover, spotifyUrl: this.selectedSpotifyUrl };
        this.musicService.createMusic(newMusic).subscribe({
          next: (response) => {
            console.log('Música cadastrada com sucesso!', response);
            this.snackBar.open('Música cadastrada com sucesso!', 'Fechar', {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top',
            });
            this.musicForm.reset();
            this.selectedCover = null;
            this.selectedSpotifyUrl = null;
            this.router.navigate(['/list']);
          },
          error: (error) => {
            console.error('Erro ao cadastrar a música:', error);
            this.snackBar.open('Erro ao cadastrar a música. Tente novamente.', 'Fechar', {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top',
            });
          },
          complete: () => {
            console.info('Cadastro de música completo');
          }
        });
      } else {
        // Marca todos os campos como tocados para ativar a validação
        this.musicForm.markAllAsTouched();
        console.log('Formulário inválido');
      }
    }    

    listMusics(): void {
      this.router.navigate(['/list']); // Redireciona para a rota /list
  }
  
  getErrorMessage(controlName: string): string {
    const control = this.musicForm.get(controlName);
    if (control?.hasError('required')) {
      return 'Este campo é obrigatório.';
    }
    if (control?.hasError('minlength')) {
      return `O mínimo de caracteres é ${control.errors?.['minlength'].requiredLength}.`;
    }
    if (control?.hasError('maxlength')) {
      return `O máximo de caracteres é ${control.errors?.['maxlength'].requiredLength}.`;
    }
    return '';
  }
}