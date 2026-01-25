import { Routes } from '@angular/router';

export const ROUTES_COMPONENTS: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./principal/principal').then(m => m.Principal),
        children: [
            {
                path: 'cliente',
                loadComponent: () =>
                    import('./cliente/cliente').then(m => m.Cliente)
            },
            {
                path: 'cuenta',
                loadComponent: () =>
                    import('./cuenta/cuenta').then(m => m.Cuenta)
            },
            {
                path: 'movimiento',
                loadComponent: () =>
                    import('./movimiento/movimiento').then(m => m.Movimiento)
            },
            {
                path: 'cuenta/:idCliente',
                loadComponent: () =>
                    import('./cuenta/cuenta').then(m => m.Cuenta)
            },
            {
                path: 'movimiento/:idCuenta',
                loadComponent: () =>
                    import('./movimiento/movimiento').then(m => m.Movimiento)
            },
            {
                path: 'reporte',
                loadComponent: () =>
                    import('./reporte/reporte').then(m => m.Reporte)
            }
        ]
    }

];
