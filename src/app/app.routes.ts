import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: 'mantenimiento',
        loadChildren: () =>
            import('./components/components.routes').then(m => m.ROUTES_COMPONENTS)

    },
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'mantenimiento',
    },
];
