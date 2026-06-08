import { Routes } from '@angular/router';
import { UserList } from './user-list/user-list';
import { Bindings } from './bindings/bindings';
import { Component1 } from './component1/component1';

export const routes: Routes = [
    {
        path:'users',
        component: UserList
    },
    {
        path:'bindings',
        component: Bindings
    },
    {
        path:'my-service',
        component: Component1
    }
];
