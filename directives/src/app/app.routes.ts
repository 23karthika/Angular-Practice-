import { Routes } from '@angular/router';

// Components
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { StructuralDirectives } from './structural-directives/structural-directives';
import { AttributeDirectives } from './attribute-directives/attribute-directives';
import { StudentList } from './student-list/student-list';
import { StudentSummary } from './student-summary/student-summary';
import { Users } from './users/users';
import { PipesDemo } from './pipes-demo/pipes-demo';

// Guards
import { authGuard } from './guards/auth-guard';
import { LoginForm } from './auth/login-form/login-form';
import { SignupForm } from './auth/signup-form/signup-form';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';

export const routes: Routes = [

  // ─── Default ───────────────────────────────────────
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // ─── Public Routes ─────────────────────────────────
  {
    path: 'login',
    component: Login
  },

  {
    path: 'login-form',
    component: LoginForm
  },

  {
    path: 'signup',
    component: SignupForm
  },

  // ─── Protected Routes ──────────────────────────────
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  
  {
    path: 'students',
    component: StudentList,
    canActivate: [authGuard]
  },

  {
    path:'rxjs-demo',
    component: RxjsDemo
  },

  // ─── Feature Routes ────────────────────────────────
  {
    path: 'structural-directives',
    component: StructuralDirectives
  },
  {
    path: 'attribute-directives',
    component: AttributeDirectives
  },
  {
    path: 'studentresult',
    component: StudentList
  },
  {
    path: 'studentsummary',
    component: StudentSummary
  },
  {
    path: 'apiUrl',
    component: Users
  },
  {
    path: 'pipes-demo',
    component: PipesDemo
  },

  // ─── Wildcard ──────────────────────────────────────
  {
    path: '**',
    redirectTo: 'login'
  },

  

];