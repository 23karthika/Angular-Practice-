import { HttpErrorResponse, HttpInterceptor, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorsInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      
      switch (error.status){
        case 401:
          console.error('❌ Unauthorized! Redirecting to login...');
          router.navigate(['/login']);
          break;
        case 403:
          console.error('❌ Forbidden! You dont have permission.');
          break;
        case 404:
          console.error('❌ Not Found!');
          break;
        case 500:
          console.error('❌ Server Error!');
          break;
        default:
          console.error(`❌ Error: ${error.message}`);
      }

      return throwError(() => error);
    })
  );
};
