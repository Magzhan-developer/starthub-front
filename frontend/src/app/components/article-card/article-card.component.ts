import { Component, Input } from "@angular/core";

@Component({
  selector: "app-article-card",
  imports: [],
  templateUrl: "./article-card.component.html",
  styleUrl: "./article-card.component.css",
  standalone: true
})
export class ArticleCardComponent {
  @Input() article: any;
}
