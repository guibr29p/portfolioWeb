import { AfterViewInit, Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App{
  activeBorder: HTMLAnchorElement | null = null
  items = [
    {
      text: 'sobre',
      path: 'contato'
    },
    {
      text: 'Projetos',
      path: 'contato'
    },
    {
      text: 'Contatos',
      path: 'contato'
    }
  ]

  @ViewChild('header-menu') topMenu!: [ElementRef];

  constructor(){}

  AlterBorder(htmlElement: HTMLAnchorElement): void{
    if (htmlElement != this.activeBorder){
      if (this.activeBorder != null){
        this.activeBorder.style.background = 'none'
      }

      this.activeBorder = htmlElement
      htmlElement.style.backgroundColor = 'red' 
      htmlElement.style.borderRadius = '10px'
      htmlElement.style.padding = '10px'
      htmlElement.style.marginTop = '-3px'
    }
    else{
      return
    }
  }
}
