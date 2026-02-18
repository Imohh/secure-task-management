import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LucideAngularModule, LogOut, LayoutDashboard, Database, ClipboardList } from 'lucide-angular';
import { UserRole } from '@achallenge/data';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterLink, LucideAngularModule],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
    authService = inject(AuthService);

    readonly LogOut = LogOut;
    readonly LayoutDashboard = LayoutDashboard;
    readonly Database = Database;
    readonly ClipboardList = ClipboardList;

    UserRole = UserRole;

    ngOnInit() {
        // Initialization logic
    }

    onLogout() {
        this.authService.logout();
    }
}
