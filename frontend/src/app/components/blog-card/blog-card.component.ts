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
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faArrowLeft, faArrowRight} from '@fortawesome/free-solid-svg-icons';
import {StaticMethodsService} from '../../utils/static-methods.service';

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
    FaIconComponent,
  ],
  templateUrl: "./blog-card.component.html",
  styleUrl: "./blog-card.component.css",
})
export class BlogCardComponent {
  @Input() article!: Article;
  @Output() likeClicked = new EventEmitter<string>();

  constructor(private staticMethods:StaticMethodsService) {
  }

  goToTheBlogPage(){
    this.staticMethods.saveNavigate('/blog/readArticle', {articleBlogData:this.article})
  }

  toggleLike() {
    this.likeClicked.emit(this.article.id.toString());
  }

  protected readonly faArrowLeft = faArrowLeft;
  protected readonly faArrowRight = faArrowRight;
}
