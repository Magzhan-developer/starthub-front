import { Component, EventEmitter, Input, Output } from "@angular/core";
import { Article } from "../../interfaces/article";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatChipsModule } from "@angular/material/chips";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatButtonModule } from "@angular/material/button";
import { MatTabsModule } from "@angular/material/tabs";
import { MatCardModule } from "@angular/material/card";
import { MatListModule } from "@angular/material/list";

@Component({
  selector: "app-blog-card",
  standalone: true,
  imports: [
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatCardModule,
    MatListModule,
  ],
  templateUrl: "./blog-card.component.html",
  styleUrl: "./blog-card.component.css",
})
export class BlogCardComponent {
  @Input()
  article!: Article;
  @Output() likeClicked = new EventEmitter<string>();

  toggleLike() {
    this.likeClicked.emit(this.article.id.toString());
  }
}
