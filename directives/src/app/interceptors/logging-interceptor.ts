import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  const startTime = Date.now();

  console.log(`🚀 Request -> ${req.method} ${req.url}`);

  return next(req).pipe(
    tap({
      next: (response) => {
        const duration = Date.now() - startTime;
        console.log(`✅ Response → ${req.url} (${duration}ms)`);
      },
      error: (error) => {
        console.log(`❌ Error    → ${req.url} ${error.status}`);
      }
    })
  );
};
