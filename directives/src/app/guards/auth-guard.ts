import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

// export const authGuard  →  name of the guard
//                            this is what you use in routes array
//                            canActivate: [authGuard]

// CanActivateFn           →  this guard is a simple FUNCTION
//                            not a class! (modern Angular way)

// (route, state)          →  two parameters Angular passes automatically
//   route                 →  info about current route
//   state                 →  info about router state (current URL)

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(Auth);
  const router = inject(Router);

  if(authService.isAuthenticated()){
    return true;
  }
  else{
    router.navigate(['/login']);
    return false;
  }
};
