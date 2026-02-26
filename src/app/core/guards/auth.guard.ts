import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { SecurityService } from '../services/security.service';

export const authGuard: CanActivateChildFn = (childRoute, state) => {
    const securityService = inject(SecurityService);
    const router = inject(Router);

    if (securityService.isAuthenticated()) {
        return true;
    }

    // Redirect to the login page
    router.navigate(['/login']);
    return false;
};
