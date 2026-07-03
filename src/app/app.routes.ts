import { Routes } from '@angular/router';
import { MusicComponent } from './music/music.component';
import { NewsComponent } from './music/news/news.component';
import { DetailsComponent } from './music/details/details.component';
import { ListComponent } from './music/list/list.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full',
    },
    {
        path: 'login',
        component: LoginComponent,
    },
    {
        path: 'register',
        component: RegisterComponent,
    },
    {
        path: '',
        component: MusicComponent,
        children: [
            {
                path: 'new',
                component: NewsComponent,
                canActivate: [authGuard],
            },
            {
                path: 'details/:id',
                component: DetailsComponent,
            },
            {
                path: 'list',
                component: ListComponent,
            }
        ]
    },

    {
        path: 'list',
        component: ListComponent,
    }
];
