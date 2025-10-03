import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { CarComponent } from './car/car.component';
import { DragonComponent } from './pages/dragonball/dragon.component';
import { DragonComponent as DragonsuperComponent } from './pages/dragonball super/dragonsuper.component'

export const routes: Routes = [
    {   
        path: '',
        component: CounterPageComponent
        
    },
    {
        path: 'car',
        component: CarComponent
    },
    {
        path: 'dragonball',
        component: DragonComponent
    },
    {
        path: 'dragonballsuper',
        component: DragonsuperComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];

