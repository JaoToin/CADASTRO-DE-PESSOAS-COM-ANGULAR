import { Routes } from '@angular/router';
import { CadastroPessoa } from './components/cadastro-pessoa/cadastro-pessoa';
import { Consulta } from './components/consulta/consulta';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'cadastropessoa',
        pathMatch: 'full'
    },



    {
        path: 'cadastropessoa',
        component: CadastroPessoa
    },

    {
        path: 'cadastropessoa/:id',
        component: CadastroPessoa
    },

    {
        path: 'consulta',
        component: Consulta
    }
];
