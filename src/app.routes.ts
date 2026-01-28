import { Routes } from '@angular/router';
import { contatoComponent } from './contato/contato.component';
import { ProjetoComponent } from './projetos/projeto.component';
export const routes: Routes = [
    {
        path: "contato", 
        component: contatoComponent,
        title: "contato"
    },
    {
        path: "projeto",
        component: ProjetoComponent,
        title: "projeto"
    }
];
