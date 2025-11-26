import { Routes } from '@angular/router';
import { Signup } from './signup/signup';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { authGuardGuard } from './auth-guard-guard';
import { SubCategory } from './sub-category/sub-category';
import { Services } from './services/services';
import { ArtisanSignup } from './artisan-signup/artisan-signup';
import { ArtisanLogin } from './artisan-login/artisan-login';

export const routes: Routes = [
    {path: 'signup', component: Signup},
    {path: 'login', component: Login},
    {path: 'artisan/signup', component: ArtisanSignup},
    {path: 'artisan/login', component: ArtisanLogin},
    {path: 'dashboard', canActivate: [authGuardGuard], children: [
        {path: '', component: Dashboard},
        {path: 'services', component: Services}
    ]},

    {path: 'sub-categories', component: SubCategory}

];
