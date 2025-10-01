import {
  Component,
  ElementRef,
  inject,
  QueryList,
  ViewChildren,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import {
  MatExpansionModule,
  MatExpansionPanel,
} from "@angular/material/expansion";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { FilterByCategoryPipe } from "./filter-by-category.pipe";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { Router } from "@angular/router";

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
  lastUpdated: Date;
  isHelpful?: boolean;
  translationKey: string;
}

export interface NavLink {
    label: string;
    defaultIcon: string;
    hoverIcon: string;
}

export type { FAQItem as glFAQItem };

@Component({
  selector: "app-help",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatExpansionModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    FilterByCategoryPipe,
    TranslocoModule,
  ],
  templateUrl: "./help.component.html",
  styleUrl: "./help.component.css",
})
export class HelpComponent {
  expansionPanels: any;
  isFirstInCategory(item: FAQItem, category: string): boolean {
    if (!this.selectedCategory || this.selectedCategory !== category)
      return false;

    const itemsInCategory = this.filteredFAQItems.filter(
      (i) => i.category === category
    );
    return itemsInCategory.length > 0 && itemsInCategory[0] === item;
  }

  private translocoService = inject(TranslocoService);
  private router = inject(Router);
  t = (key: string) => this.translocoService.translate(key);

  searchQuery: string = "";
  selectedCategory: string | null = null;

  categories: string[] = [
    "Создание проектов",
    "Поддержка и инвестиции",
    "Платежи и безопасность",
    "Технические вопросы",
    "Профиль и настройки",
  ];

  navLinks: NavLink[] = [
    {
      label: 'project_creation',
      defaultIcon: '/assets/icons/projectsr.svg',
      hoverIcon: '/assets/icons/projects_active.svg'
    },
    {
      label: 'support_and_investment',
      defaultIcon: '/assets/icons/support_invest.svg',
      hoverIcon: '/assets/icons/support_invest_active.svg'
    },
    {
      label: 'payments_and_security',
      defaultIcon: 'assets/icons/payments_security.svg',
      hoverIcon: 'assets/icons/payments_security_active.svg'
    },
    {
      label: 'profile_and_settings',
      defaultIcon: 'assets/icons/settings.svg',
      hoverIcon: 'assets/icons/settings_active.svg'
    },
    {
      label: 'technical_issues',
      defaultIcon: 'assets/icons/tech_questions.svg',
      hoverIcon: 'assets/icons/tech_questions_active.svg'
    }
  ];

  faqItems: FAQItem[] = [
    {
      category: "Создание проектов",
      question: "Как создать новый проект?",
      answer:
        'Для создания нового проекта нажмите кнопку "Создать проект" в верхнем меню и следуйте пошаговой инструкции. Вам нужно будет заполнить основную информацию о проекте, описать его цели и преимущества, а также установить необходимые параметры финансирования.',
      lastUpdated: new Date(),
      translationKey: "create_project",
    },
    {
      category: "Создание проектов",
      question: "Какие документы нужны для создания проекта?",
      answer:
        "Для создания проекта вам потребуется: паспорт или удостоверение личности, документы, подтверждающие право на интеллектуальную собственность (если есть), а также документы, подтверждающие юридический статус (для юридических лиц).",
      lastUpdated: new Date(),
      translationKey: "documents",
    },
    {
      category: "Поддержка и инвестиции",
      question: "Как работает система инвестирования?",
      answer:
        "Система инвестирования работает следующим образом: инвесторы могут просматривать проекты, выбирать интересующие их и инвестировать средства. Минимальная сумма инвестиций устанавливается создателем проекта. Все транзакции проводятся через безопасную платежную систему.",
      lastUpdated: new Date(),
      translationKey: "investment",
    },
    {
      category: "Платежи и безопасность",
      question: "Как обеспечивается безопасность платежей?",
      answer:
        "Мы используем современные системы шифрования и работаем только с проверенными платежными системами. Все транзакции защищены и проводятся через безопасные каналы связи. Дополнительно мы предлагаем страхование транзакций для большей безопасности.",
      lastUpdated: new Date(),
      translationKey: "security",
    },
    {
      category: "Профиль и настройки",
      question: "Как изменить данные профиля?",
      answer:
        'Для изменения данных профиля перейдите в раздел "Настройки профиля" в личном кабинете. Там вы сможете обновить личную информацию, контактные данные и настройки уведомлений.',
      lastUpdated: new Date(),
      translationKey: "profile",
    },
    {
      category: "Технические вопросы",
      question: "Что делать, если сайт не загружается?",
      answer:
        "Если сайт не загружается, попробуйте очистить кэш браузера, проверить подключение к интернету или использовать другой браузер. Если проблема сохраняется, обратитесь в службу поддержки.",
      lastUpdated: new Date(),
      translationKey: "technical",
    },
  ];

  filteredFAQItems: FAQItem[] = this.faqItems;

  @ViewChildren("faqPanel") faqPanels!: QueryList<ElementRef>;

  ngAfterViewInit(): void {
    this.tryOpenFirstPanel();
  }

  onCategoryClick(category: string): void {
    this.selectedCategory = category;

    const target = document.getElementById(category);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  private tryOpenFirstPanel(): void {
    if (!this.selectedCategory || !this.expansionPanels) return;

    const firstPanel = this.expansionPanels.find(
      (panel: { _elementRef: { nativeElement: any } }) => {
        const panelElement = panel._elementRef.nativeElement;
        const section = panelElement.closest(".category-section");
        return section?.id === this.selectedCategory;
      }
    );

    firstPanel?.open();
  }

  searchFAQ(): void {
    if (!this.searchQuery.trim()) {
      this.filteredFAQItems = this.faqItems;
      return;
    }

    const query = this.searchQuery.toLowerCase();
    this.filteredFAQItems = this.faqItems.filter(
      (item) =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query)
    );
  }

  markAsHelpful(item: FAQItem, isHelpful: boolean): void {
    item.isHelpful = isHelpful;
    // Здесь можно добавить логику для сохранения отзыва
  }

  getQuestionTranslationKey(item: FAQItem): string {
    return `faq_${item.translationKey}_question`;
  }

  getAnswerTranslationKey(item: FAQItem): string {
    return `faq_${item.translationKey}_answer`;
  }

  navigateToContact(): void {
    this.router.navigate(["/contact"]);
  }
}
