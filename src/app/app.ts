import { AfterViewInit, Component, ElementRef, Query, QueryList, ViewChild, viewChild } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App{
  itemAtivo: HTMLAnchorElement | null = null
  items = [
    {
      text: 'sobre',
      path: 'contato'
    },
    {
      text: 'Projetos',
      path: 'projeto'
    },
    {
      text: 'Contatos',
      path: 'contato'
    }
  ]

  constructor(){}

  //aterer class id=active
  AlterBorder(htmlElement: HTMLAnchorElement): void{
    if (htmlElement == this.itemAtivo){
      return
    }
    if (this.itemAtivo != null){
      this.itemAtivo.className = "";
    }

    this.itemAtivo = htmlElement;
    htmlElement.className = "active";
  }
}
