import { AfterViewInit, Component, ElementRef, Query, QueryList, ViewChild, viewChild } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements AfterViewInit{
  itemAtivo: HTMLAnchorElement | null = null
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

  constructor(){}

  @ViewChild('link', { read: ElementRef })
  links!: QueryList<ElementRef<HTMLAnchorElement>>;

  ngAfterViewInit(): void {
    const first = this.links && this.links.first;
    console.log(this.links.first)
    if (!first) {
      return
    }
    this.AlterBorder(first.nativeElement);
  }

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
