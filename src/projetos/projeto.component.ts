import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
    templateUrl: './projeto.component.html',
    styleUrls: ['./projeto,component.css'],
})

export class ProjetoComponent{
     projetos: projeto[] = [
        {
            id: 1,
            nome: 'gerador_de_simulado',
            resDescr: 'gerador de simulados usando LLM para geração de json para as pergundas e resposta usando estração de pdf para alimentação da LLM com gelenciamento de arquivo',
            descricao: '',
            img: 'assets/geradorDeSimulado.png',
            url: 'https://github.com/guibr29p/gerador_de_simulado'
        },
        {
            id: 1,
            nome: 'gerador_de_simulado',
            resDescr: 'gerador de simulados usando LLM para geração de json para as pergundas e resposta usando estração de pdf para alimentação da LLM com gelenciamento de arquivo',
            descricao: '',
            img: 'assets/geradorDeSimulado.png',
            url: 'https://github.com/guibr29p/gerador_de_simulado'
        },
        {
            id: 1,
            nome: 'gerador_de_simulado',
            resDescr: 'gerador de simulados usando LLM para geração de json para as pergundas e resposta usando estração de pdf para alimentação da LLM com gelenciamento de arquivo',
            descricao: '',
            img: 'assets/geradorDeSimulado.png',
            url: 'https://github.com/guibr29p/gerador_de_simulado'
        },
        {
            id: 1,
            nome: 'gerador_de_simulado',
            resDescr: 'gerador de simulados usando LLM para geração de json para as pergundas e resposta usando estração de pdf para alimentação da LLM com gelenciamento de arquivo',
            descricao: '',
            img: 'assets/geradorDeSimulado.png',
            url: 'https://github.com/guibr29p/gerador_de_simulado'
        },
    ]
}