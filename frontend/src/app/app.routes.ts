import { Routes } from '@angular/router';
import {LayoutComponent} from './layout/layout.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import {NoAuthGuard} from './auth/guards/noAuth.guard';
import {AuthGuard} from './auth/guards/auth.guard';
import {AccessDeniedComponent} from './pages/access-denied/access-denied.component';
import {accessDeniedGuard} from './auth/guards/access-denied.guard';
import {blogPageGuard} from './auth/guards/blogPage.guard';


export const routes: Routes = [
  {
    path: 'login',
    loadComponent : () => import('./pages/login-page/login-page.component').then((m) => m.LoginPageComponent),
    canActivate: [NoAuthGuard]
  },{
    path: 'password-forget',
    loadComponent : () => import('./pages/login-page/password-forget/password-forget.component').then((m) => m.PasswordForgetComponent),
    canActivate: [NoAuthGuard]
  },{
    path: 'register',
    loadComponent : () => import('./pages/login-page/register/register.component').then((m) => m.RegisterComponent),
    canActivate: [NoAuthGuard]
  },
  {
    path: 'sign-out',
    loadComponent : () => import('./pages/sign-out/sign-out.component').then((m) => m.SignOutComponent),
    canActivate: [AuthGuard]
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
            {path: '', loadComponent : () => import('./pages/home/home.component').then((m) => m.HomeComponent)},
            {path: 'help',loadComponent : () => import('./pages/help/help.component').then((m) => m.HelpComponent)},
            {path: 'blog-catalog', loadComponent : () => import('./pages/blog/blog-catalog.component').then((m) => m.BlogCatalogComponent)},
            {path: 'blog/:mode', loadComponent : () => import('./pages/blog/blog/blog.component').then((m) => m.BlogComponent),canActivate:[blogPageGuard]},
            {path: 'contact-us', loadComponent : () => import('./pages/contact-us/contact-us.component').then((m) => m.ContactUsComponent)},
    ],

  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'profile', loadComponent : () => import('./pages/profile/profile.component').then((m) => m.ProfileComponent)},
      { path: 'create-project', loadComponent : () => import('./pages/project-create/project-create.component').then((m) => m.ProjectCreateComponent) },
      { path: 'project/:id', loadComponent : () => import('./pages/project/project.component').then((m) => m.ProjectComponent)},
      { path: 'catalog', loadComponent : () => import('./pages/project-catalog/project-catalog.component').then((m) => m.ProjectCatalogComponent)},
      {
        path: 'admin',
        children: [
          {
            path: 'manage-users',
            loadComponent: () =>
              import('./pages/admin/manage-users/manage-users.component').then(
                (m) => m.ManageUsersComponent
              ),
          },
          {
            path: 'manage-projects',
            loadComponent: () =>
              import('./pages/admin/manage-projects/manage-projects.component').then(
                (m) => m.ManageProjectsComponent
              ),
          },
        ],
      },
      {path: 'blog-create', loadComponent : () => import('./pages/blog/blog-create/blog-create.component').then((m) => m.BlogCreateComponent)},
    ],

  },
  { path:'access-denied',component:AccessDeniedComponent,canActivate:[accessDeniedGuard]},
  { path: '**', component: NotFoundComponent }
];
