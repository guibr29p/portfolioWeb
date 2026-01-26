import { Component } from "@angular/core";

@Component({
    selector: "contatoComponent",
    templateUrl: "./contato.component.html",
    styleUrls: ["./contato.component.css"]
})

type Contato = {
  redeName: string;
  indentificador: string;
  url: string;
  img: string;
};

export class contatoComponent{
    contatos: Contato[] = [
        {
            redeName: 'Instagram',
            indentificador: "guibr29p",
            url: 'https://www.instagram.com/guibr29p/',
            img: 'https://www.google.com/imgres?q=instagram%20png&imgurl=https%3A%2F%2Fimg.freepik.com%2Fvetores-premium%2Ficone-de-logotipo-de-vetor-do-instagram-logotipo-de-midia-social_901408-392.jpg%3Fsemt%3Dais_user_personalization%26w%3D740%26q%3D80&imgrefurl=https%3A%2F%2Fbr.freepik.com%2Ffotos-vetores-gratis%2Finstagram-png&docid=-LF1OHsnR6qwBM&tbnid=tjSUc61NzUpDQM&vet=12ahUKEwjPmM3jr6KSAxUHqpUCHcKqBjwQM3oECBcQAA..i&w=740&h=740&hcb=2&ved=2ahUKEwjPmM3jr6KSAxUHqpUCHcKqBjwQM3oECBcQAA'
        },
        {
            redeName: 'X',
            indentificador: 'PlaceHoldin',
            url: 'https://x.com/?lang=pt',
            img: ''
        },
        {
            redeName: 'Facebook',
            indentificador: "Guilherme Marques",
            url: 'https://www.facebook.com/profile.php?id=100028434872015',
            img: ''
        },
        {
            redeName: 'Linkedin',
            indentificador: 'Guilherme Cardozo',
            url: 'https://www.linkedin.com/in/guilherme-marques-8049b82b6/',
            img: 'a'
        }
    ]
}