import { Routes } from '@angular/router';
import { UsersListComponent } from '../compopents/users-list/users-list.component';
import { HeaderComponent } from '../compopents/header/header.component';

export const routes: Routes = [

{path: '', redirectTo: 'users', pathMatch: 'full'},
{path: 'users', component: UsersListComponent},

]