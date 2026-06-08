import { Routes } from '@angular/router';
import { Userlist } from './userlist/userlist';

export const routes: Routes = [
    {
        path: 'userlist',
        component: Userlist
    },
    {
        path:'',
        redirectTo: 'userlist',
        pathMatch: 'full'
    }
];
