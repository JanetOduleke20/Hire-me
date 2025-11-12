import { Routes } from '@angular/router';
import { Signup } from './signup/signup';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { authGuardGuard } from './auth-guard-guard';
import { SubCategory } from './sub-category/sub-category';

export const routes: Routes = [
    {path: 'signup', component: Signup},
    {path: 'login', component: Login},
    {path: 'dashboard', component: Dashboard, canActivate: [authGuardGuard]},
    {path: 'sub-categories', component: SubCategory}

];
