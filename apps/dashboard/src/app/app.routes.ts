import { Route } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { TaskListComponent } from './components/task-list.component';
import { authGuard } from './guards/auth.guard';

export const appRoutes: Route[] = [
    { path: 'login', component: LoginComponent },
    {
        path: '',
        component: DashboardComponent,
        canActivate: [authGuard],
        children: [
            { path: '', redirectTo: 'tasks', pathMatch: 'full' },
            { path: 'tasks', component: TaskListComponent },
            // Add AuditLog component path here if implemented
        ],
    },
    { path: '**', redirectTo: '' },
];
