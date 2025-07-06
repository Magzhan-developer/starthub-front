# Security Issues Full Report

## 1. [constants.ts]

**Проблема:**
Файл содержит статические константы, которые могут использоваться в UI напрямую. Нет угроз, если данные не приходят от пользователя.

**Риск:**
Низкий риск, только если значения будут использоваться небезопасно (например, во внутреннем HTML).

**Решение:**
```ts
// Наблюдать за использованием — если вставляется в DOM через [innerHTML], очищать значения.
```

---

## 2. [app.routes.ts]

**Проблема:**
Публичные и защищённые маршруты определены корректно. Но `path: '**'` не фильтрует попытки перехода на внешние URL.

**Риск:**
Может быть использован для обхода навигации, если значения маршрутов подставляются извне (в будущем).

**Решение:**
```ts
// Убедиться, что значения маршрутов никогда не приходят из пользовательского ввода.
```

---

## 3. [app.config.ts]

**Проблема:**
Модуль конфигурации безопасен, но отсутствует глобальный HTTP-интерцептор для обработки ошибок безопасности.

**Риск:**
Нет централизованной защиты от CSRF / session hijack при ошибках API.

**Решение:**
```ts
// Добавить глобальный интерцептор и обрабатывать 401/403 ошибки централизованно.
```

---

## 4. [app.components.ts]

**Проблема:**
В переменную `userFullName` сохраняется значение из API без фильтрации.

**Риск:**
Если в будущем имя будет выводиться через [innerHTML] — XSS.

**Решение:**
```ts
sanitizeString(value: string) { return value.replace(/[<>]/g, ''); }
```

---

## 5. [app.components.spec.ts]

**Проблема:**
Тест проверяет рендеринг `Hello, frontend`, но не является актуальным с текущей структурой приложения.

**Риск:**
Ложные срабатывания тестов, не отражающие текущее поведение.

**Решение:**
```ts
// Обновить или удалить неиспользуемые тесты.
```

---

## 6. [auth.utils.ts]

**Проблема:**
Функция `_decodeToken` не проверяет структуру токена и работает без try-catch.

**Риск:**
Token parsing error может уронить приложение.

**Решение:**
```ts
try { const parts = token.split('.'); ... } catch (err) { return null; }
```

---

## 7. [auth.service.ts]

**Проблема:**
Запрос к `/verify-access/` не проверяет структуру ответа.

**Риск:**
Если API меняется, приложение может считать неавторизованного пользователя авторизованным.

**Решение:**
```ts
// Проверять тип и структуру ответа в pipe(map(...))
```

---

## 8. [noAuth.guard.ts]

**Проблема:**
Логика безопасная, но повторяется в `auth.guard.ts` — дублирование.

**Риск:**
Расхождение логики при обновлениях.

**Решение:**
```ts
// Вынести общую проверку в shared функцию (например, auth-utils.ts)
```

---

## 9. [auth.guard.ts]

**Проблема:**
Как и выше — отсутствие кэширования результата `checkAuth()` при множественных переходах.

**Риск:**
Нагрузка на API и лишние запросы.

**Решение:**
```ts
// Добавить кэширование или debounce в AuthService
```

---

## 10. [chatbot.component.html]

**Проблема:**
Сообщения из формы напрямую рендерятся через `{{message.title}}`.

**Риск:**
XSS при использовании `[innerHTML]` в будущем.

**Решение:**
```ts
// Очищать текст до добавления в messages[]
```

---

## 11. [chatbot.component.ts]

**Проблема:**
Нет очистки пользовательского ввода перед сохранением.

**Риск:**
XSS при вставке в DOM.

**Решение:**
```ts
sanitizeInput(input: string) { return input.replace(/[<>]/g, ''); }
```

---

## 12. [container-with-loader.component.html]

**Проблема:**
Нет проблемы безопасности. Чистая визуализация анимации.

**Риск:**
Нет.

**Решение:**
```ts
// Безопасно
```

---

## 13. [container-with-loader.component.ts]

**Проблема:**
loading может прийти как строка `'true'`, что интерпретируется как true.

**Риск:**
Логическая ошибка активации лоадера.

**Решение:**
```ts
@Input() set loading(val: boolean | string) { this._loading = val === true || val === 'true'; }
```

---

## 14. [footer.component.html]

**Проблема:**
[src] и [href] формируются на лету без фильтрации.

**Риск:**
XSS / загрузка вредоносных ресурсов.

**Решение:**
```ts
Применить белый список имён и isSafeUrl()
```

---

## 15. [footer.component.ts]

**Проблема:**
navigateByUrl открывает URL без фильтрации.

**Риск:**
Phishing / XSS через внешний переход.

**Решение:**
```ts
if (!url.startsWith('/')) return;
```

---

## 16. [footer.component.spec.ts]

**Проблема:**
Тесты не покрывают логику навигации и безопасности.

**Риск:**
Недостаточное покрытие функционала.

**Решение:**
```ts
// Добавить unit-тесты на navigateByUrl
```

---

## 17. [header.component.html]

**Проблема:**
Используется `[href]` и `[id]` без фильтрации.

**Риск:**
Phishing / DOM-конфликты.

**Решение:**
```ts
Добавить фильтрацию через isSafeUrl и sanitizeId
```

---

## 18. [header.component.ts]

**Проблема:**
navigateByUrl и id не фильтруются.

**Риск:**
Phishing / DOM-manipulation.

**Решение:**
```ts
sanitize id и путь перед использованием.
```

---

## 19. [notification.component.ts]

**Проблема:**
@Component у сервиса, нет валидации ключей перевода.

**Риск:**
Ненужная загрузка и фальшивые уведомления.

**Решение:**
```ts
Удалить @Component и проверять ключи regex-ом.
```





## ТУТ НАЧИНАЕТСЯ ПАПКА frontend/src/app/core




## 20. [environment.prod.ts and enviroment.ts]

**Проблема:**
`apiUrl` указывает на `localhost`

**Риск:**
В продакшене такой URL недоступен, все API-запросы будут падать. Это также нарушает политики безопасности (CORS, CSP) и мешает отладке.

**Решение:**
```ts
Указать реальный адрес
apiUrl: 'https://api.starthub.kz/' 
```
**Проблема 2**
Отсутствует version и buildTime

**Риск:**
Нельзя определить, какая версия фронтенда задеплоена. Это усложняет техподдержку и откат версий.

**Решение:**
Добавить поля:
```ts
version: '1.0.0',
buildTime: new Date().toISOString()
```

**Проблема 3**
Нет флага debug

**Решение:**
Добавить флаг:

```ts
debug: false
```
И использовать в коде:
```ts
if (environment.debug) console.log('Debug info');
```

## 21. [customMissingHandler.ts]

### Проблема: Возврат ключа перевода без маркировки или логирования

**Риск**
Пользователь увидит внутренние ключи вместо текста → утечка структуры, неудобство в UI.

**Решение:**
Добавить маркировку и лог

```ts
handle(key: string): string {
  console.warn(`[i18n] Missing translation key: ${key}`);
  return `[missing]:${key}`;
}
```

## 22. [transloco.config.ts]

### Проблема: `prodMode: false` в боевом окружении

**Риск:**
Transloco будет логировать лишнюю отладочную информацию и отключит оптимизации. Это может раскрыть внутренние данные и замедлить работу приложения.

**Решение:**
Включить prodMode на основе окружения:

```ts
import { environment } from '../core/environments/environment';

export const translocoConfigOptions: TranslocoConfig = translocoConfig({
  availableLangs: ['kz', 'ru'],
  defaultLang: 'ru',
  fallbackLang: 'ru',
  reRenderOnLangChange: true,
  prodMode: environment.production,
});
```
## 23. [transloco.loader.ts]

### Проблема: Остался `console.log` в продакшене

**Риск:**
Может раскрыть структуру локалей и мешает производительности в production.

**Решение:**
Удалить или обернуть в условие:

```ts
if (!environment.production) {
  console.log(`📥 Вызван getTranslation() для: ${lang}`);
}
```
### Проблема 2: Нет обработки ошибок при загрузке перевода

**Риск:**
Если файл не найден, приложение может упасть или остаться без текста.

**Решение:**
Добавить .pipe(catchError(...)):

```ts
import { catchError, of } from 'rxjs';

getTranslation(lang: string): Observable<any> {
  return this._httpClient.get(`/i18n/${lang}.json`).pipe(
    catchError(err => {
      console.error(`❌ Не удалось загрузить ${lang}.json`, err);
      return of({});
    })
  );
}
```

## НА ЭТОМ ПАПКА frontend/src/app/core ЗАКАНЧИВАТЕТСЯ




## НАЧИНАЕТСЯ interceptors 


## 23. [RequestHeadersInterceptor.ts]

### Проблема: Токен читается из `localStorage` напрямую

**Риск:**
localStorage уязвим к XSS — при атаке токен может быть украден. Также нельзя задать срок жизни или политику удаления.

**Решение:**
Перенести хранение токена в HttpOnly-куки (со стороны backend) или внедрить безопасный TokenService с дополнительной валидацией.

### Проблема 2: Нет обработки ошибки при отсутствии токена

**Риск:**
Если accessToken повреждён или невалиден, запрос пойдёт без авторизации — это может вызвать баг или утечку прав доступа.

**Решение:**
Логировать или возвращать ошибку явно:

```ts
if (!token) {
  console.warn('⚠️ AccessToken отсутствует');
  return next(req);
}
```

### Проблема 3: Проверка req.method === 'GET' может ограничить авторизацию

**Риск:**
Если API изменится и начнёт требовать токен на POST/PUT, запросы пойдут неавторизованными.

**Решение:**
Добавить более гибкий фильтр или использовать список маршрутов:

```ts
const isAuthRoute = ['/user-info', '/user-info/get-user-projects'].some(path => req.url.includes(path));
if (isAuthRoute && token) { ... }
```

## ПАПКА interceptors ЗАКАНЧИВАЕТСЯ






## НАЧИНАЕТСЯ ПАПКА interfaces

## 25. [authBodyInterface.ts]

### Проблема: Нет ограничений или валидаторов на поля интерфейсов

**Риск:**
Если поля отправляются напрямую в API без проверки длины, формата или наличия XSS-подобных символов — возможны атаки через тело запроса.

**Решение:**
На клиенте использовать строгие Angular-валидаторы перед отправкой:

```ts
this.fb.group({
  username: ['', [Validators.required, Validators.minLength(4)]],
  password: ['', [Validators.required, Validators.minLength(6)]],
  auth_mode: ['standard', [Validators.required]],
});
```

### Проблема: Поля registerBodyInterface не покрыты валидацией email

**Риск:**
Можно отправить невалидный email, что создаёт спам и мусор в базе.

**Решение:**

```ts
email: ['', [Validators.required, Validators.email]],
```


## 26. [authResponseInterface.ts]


### Проблема: Не указаны типы форматов токена и статус-кодов

```ts
access_token: string;
code: string;
```

**Риск:**
Если интерфейс используется без дополнительных проверок, можно принять некорректный access_token (например, пустой, просроченный или не JWT), что откроет путь к ошибкам авторизации.

**Решение:**
Уточнить типизацию и валидировать значение на стороне клиента:

```ts
access_token: string; // validate via regex or token decoding
```

**Дополнительно — использовать enum для AUTH_STATUS и code, чтобы исключить опечатки и непредусмотренные значения:**

```ts
export enum AuthStatusEnum {
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}
```
### AND 

```ts
AUTH_STATUS: AuthStatusEnum;
```

### Проблема: detail может быть показан пользователю напрямую

**Риск:**
Если detail прокидывается в UI, он может содержать внутренние ошибки сервера (stack traces, SQL info и т.д.).

**Решение:**
Очищать или маппить detail на безопасные и понятные пользователю сообщения на клиенте:

```ts
const uiMessage = this.translateBackendError(response.detail);
```


## 27. [basicResponse.ts]

### Проблема: `code` и `message` заданы как `string` без enum или контракта

```ts
export interface BasicResponse {
  code: string,
  message: string
}
```

**Риск:**
Невозможно централизованно обрабатывать коды ответа, возрастает риск багов из-за опечаток.

**Решение:**
Добавить enum:

```ts
export enum ResponseCode {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface BasicResponse {
  code: ResponseCode,
  message: string
}
```

## 28. [profileInfoResponse.ts]

### Проблема: Все поля внутри `data` заданы как `string`, нет проверки форматов

```ts
user_phoneNumber?: string
user_description?: string
```

**Риск:**
Поле может быть null или undefined, а UI ожидает строку → баг или крэш.

**Решение:**
Добавить null safety:

```ts
user_phoneNumber?: string | null
```

**И при выводе:**

```ts
profile?.user_phoneNumber ?? '—'
```

### Проблема: response_code без enum

```ts
response_code: string
```

**Решение:**

```ts
export enum ResponseCode {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

response_code: ResponseCode;
```


## 29. [settedUserInfoResponse.ts]

### Проблема: Нет типизации кода через enum

```ts
export interface SettedUserInfoResponse {
  code: string,
  info: string
}
```

**Риск:**
Клиент не может надёжно различать успешные и ошибочные ответы, если code приходит как строка без контракта.

**Решение:**

```ts
code: ResponseCode // enum, как указано выше
```


## 30. [userProjectsResponse.ts]

### Проблема: Строковые даты и суммы

```ts
created_at: string
current_funds: string
target_funds: string
```

**Риск:**
Ошибки при арифметике и сортировке — строки сравниваются не по числам.

**Решение:**
Парсить значения при получении:

```ts
Number(project.current_funds)
new Date(project.created_at)
```

### Проблема 2: status — обычная строка без enum

```ts
status: string
```

**Риск:**
UI не сможет надёжно интерпретировать статус (например, Cancelled vs canceled vs CANCELLED).

**Решение:**

```ts
export enum ProjectStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  // ...
}

status: ProjectStatus
```

### Проблема 3: uid? не описан по формату

```ts
uid?: string
```

**Риск:**
UID может быть email, UUID или hash — без описания формат невозможно валидировать.

**Решение:**
Уточнить формат uid (например, UUID v4) и валидировать при отображении/отправке:

```ts
const isValid = /^[0-9a-f]{8}-[0-9a-f]{4}-[4][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(uid);
```

## ЗДЕСЬ НАЧИНАЕТСЯ ПАПКА layout


## 31. [layout.component.html]

### Проблема : Использование [href] без валидации

```html
<a [href]="navchild.linkToThePage">
```

**Риск:**
если linkToThePage содержит внешний URL или javascript:, возможен переход на фишинговые или вредоносные ресурсы.

**Решение:**
фильтровать допустимые значения в компоненте:

```ts
isSafeLink(url: string): boolean {
  return url.startsWith('/') || url.startsWith('../') || url.startsWith('https://starthub.kz');
}
```

**В шаблоне:**

```html
<a *ngIf="isSafeLink(navchild.linkToThePage)" [href]="navchild.linkToThePage">
```

### Проблема 2: Возможный доступ к скрытому компоненту через закомментированный блок

```html
<!--
  <div class="pos-fixed chatbot-positioning">
    <app-chatbot></app-chatbot>
  </div>
-->
```

**Риск:** 
если блок раскомментирован без дополнительной проверки доступа или маршрута, компонент чата будет подгружаться во всех страницах.

**Решение:**
подключать компонент <app-chatbot> динамически, только при необходимости, с проверкой условия через *ngIf или ngComponentOutlet.

### Проблема 3: Отсутствует контроль над содержимым <router-outlet>

```html
<router-outlet></router-outlet>
```


## 31 - [layout.component.ts]

### Проблема : Значения ссылок задаются через относительные пути без фильтрации

```ts
linkToThePage: '../catalog'
```

**Риск:** 
если linkToThePage подменяется или формируется динамически в будущем, это может привести к открытию внешних или вредоносных ссылок через <a [href]>.

**Решение:**
задать абсолютные пути и добавить проверку безопасности на уровне компонента, например через startsWith('/').

### Проблема 2: Нет ограничения по доступу к маршрутам из navigationChildren

**Риск:**
список navigationChildren используется напрямую в шаблоне. В будущем, если данные будут приходить с сервера или из внешнего источника, это станет вектором внедрения небезопасных ссылок или XSS.

**Решение:**
сделать список неизменяемым (readonly) и статическим, не подгружать извне.

### Проблема 3: Отсутствие защиты при вычислении footerIsNotNeededRoutes

```ts
const pathname = event.urlAfterRedirects.split('/')
```

**Риск:**
если URL содержит неожиданные символы или паттерны (//, ../, пустые сегменты), это может сломать логику показа футера.

**Решение:**
добавить фильтрацию и нормализацию пути:

```ts
const pathname = event.urlAfterRedirects.split('/').filter(Boolean);
```

### Проблема 4: Нет debounce на @HostListener resize

**Риск:**
при быстром ресайзе окна onResize срабатывает десятки раз, что может вызывать лишние перерисовки и лаги.

**Решение:**
использовать setTimeout или RxJS debounceTime:

```ts
let resizeTimeout;
@HostListener('window:resize', ['$event'])
onResize(event: Event) {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    if (window.innerWidth >= 768) {
      this.isBurgerMenuOpened = false;
    }
  }, 200);
}
```

## ТУТ ПАПКА layout ЗАКАНЧИВАЕТСЯ


## НАЧИНАЕТСЯ ПАПКА pages


## 32 - [blog.component.html]

### Проблема: Динамический вывод изображения без проверки

```html
<img mat-card-image [src]="!!article.image ? article.image : 'assets/images/404.jpg'" [alt]="t(article.title)">
```

**Риск:** 
если article.image содержит ссылку на внешний или вредоносный ресурс, может быть выполнена загрузка вредоносного изображения или трекинг.

**Решение:**
разрешать только локальные пути или whitelisted-домены. Пример в компоненте:

```ts
isSafeImage(url: string): boolean {
  return url.startsWith('assets/') || url.startsWith('https://trusted.cdn/');
}
```

**И в шаблоне:**

```html
<img *ngIf="isSafeImage(article.image)" [src]="article.image">
```

### Проблема 2: t(article.title) и t(tag) вызываются на непроверенных данных

**Риск:**
если ключи article.title или tag приходят из внешнего источника (например, API), их отсутствие в словаре может вызвать ошибку или отобразить технический ключ на странице.

**Решение:**
использовать безопасную обработку отсутствующих ключей (например, обёртку-функцию с fallback), либо предварительную проверку наличия ключа.

### Проблема 3: Поле email в форме подписки не проверяется

```html
<input matInput type="email" [placeholder]="t('enter_email')">
```

**Риск:** 
без валидации на клиенте возможно отправить невалидный email или пустое значение.

**Решение: добавить Angular-валидацию:**

```html
<input matInput type="email" [formControl]="emailControl">
```

**И в компоненте:**

```ts
emailControl = new FormControl('', [Validators.required, Validators.email]);
```

### Проблема 4: Отсутствует защита от повторного сабмита формы подписки

**Риск:** 
без контроля пользователь может нажимать кнопку "Subscribe" неограниченно, вызывая множественные запросы (DoS по API).

**Решение:** 
отключить кнопку при отправке:

```html
<button mat-raised-button [disabled]="emailControl.invalid || isSubmitting">
```

### Проблема 5: Социальные кнопки без привязки к URL

```html
<button mat-icon-button color="primary">
  <mat-icon>facebook</mat-icon>
</button>
```

**Риск:** 
кнопки рендерятся, но не содержат действий или ссылок, что может вводить в заблуждение пользователя. В будущем, если будет добавлен window.open или редирект, важно валидировать URL.

**Решение:** 
заранее предусмотреть статические безопасные ссылки и только затем активировать кнопку:

```html
<button mat-icon-button [disabled]="!isShareEnabled" (click)="share('facebook')">
```

```ts
share(platform: string) {
  const urls = {
    facebook: 'https://facebook.com/sharer.php?...',
    twitter: 'https://twitter.com/share?...'
  };
  const url = urls[platform];
  if (url) window.open(url, '_blank');
}
```

## 33 - [blog.component.spec.ts]

### Проблема: Отсутствие проверки безопасности поведения компонента

**Риск:**
компонент тестируется только на факт создания (`toBeTruthy()`), но не проверяется поведение, связанное с:

- загрузкой внешних данных (например, изображений или переводов),
- безопасностью вывода ключей перевода,
- работой формы подписки или фильтрации.

**Решение:**
Добавить тест на корректность отображения контента с заглушками данных:

```ts
it('should render article title safely', () => {
  component.articles = [{ title: 'test-title', description: '...', tags: [] }];
  fixture.detectChanges();
  const compiled = fixture.nativeElement as HTMLElement;
  expect(compiled.querySelector('.article-card h2')?.textContent).toContain('test-title');
});
```

**Решение 2:**
Проверять наличие fallback для отсутствующих переводов:

```ts
it('should fallback when translation key is missing', () => {
  const result = component.t('nonexistent_key');
  expect(result).toContain('nonexistent_key');
});
```

**Решение 3:**
Проверить наличие email-поля и его валидации, если используется FormControl:

```ts
it('should invalidate empty email', () => {
  const emailControl = component.emailControl;
  emailControl.setValue('');
  expect(emailControl.invalid).toBeTrue();
});
```

## 34 - [blog.component.ts]

### Проблема: Отсутствие валидации и нормализации полученных данных из API

```ts
this.apiUrlsService.getNews().subscribe({
  next: (data) => {
    this.articles = data;
```

**Риск:**
если сервер вернёт некорректный формат, это может вызвать ошибку рендера или XSS при выводе в шаблоне.

**Решение:**
добавить проверку полей:

```ts
this.articles = Array.isArray(data)
  ? data.filter(article => typeof article.title === 'string' && typeof article.description === 'string')
  : [];
```

### Проблема 2: Вывод данных из внешнего источника без ограничения по длине и содержимому

```ts
title: string;
description: string;
```

**Риск:**
возможно отображение слишком длинных строк, HTML-тегов или потенциально вредоносного контента.

**Решение:**
на клиенте использовать пайпы (truncate) и автоэкранирование. Также можно проверять на наличие <script>:

```ts
sanitize(text: string): string {
  return text.replace(/<[^>]*>?/gm, '');
}
```
### Проблема 3: Остался console.log в продакшене

```ts
console.log('articles', this.articles);
```

**Риск:**
при деплое может раскрыть структуру данных и API-ответов.

**Решение:**
удалить или обернуть в условие:

```ts
if (!environment.production) {
  console.log('articles', this.articles);
}
```

### Проблема 4: Изображения авторов заданы как строки без проверки

```ts
image: 'assets/images/blog/author1.jpg'
```

**Риск:** 
при рефакторинге или смене CDN путь может стать внешним. Если URL не проверяется, возможна подгрузка вредоносного изображения.

**Решение:** 
ограничить допустимые пути:

```ts
if (!img.startsWith('assets/images/blog/')) {
  return 'assets/images/default.jpg';
}
```

## 35 - [truncate.pipe.ts]

### Проблема: Нет проверки входных данных в пайпе

```ts
transform(value: string, limit: number): string {
  return value.length > limit ? value.substring(0, limit) + '…' : value;
}
```

**Риск:** 
если value не строка или limit не число, метод вызовет исключение или сломает отображение UI.

**Решение:**
добавить проверки типов и дефолтные значения:

```ts
transform(value: any, limit: number = 50): string {
  if (typeof value !== 'string') return '';
  if (typeof limit !== 'number' || limit <= 0) limit = 50;
  return value.length > limit ? value.substring(0, limit) + '…' : value;
}
```

## 36 - [filter-by-category.pipe.ts]

### Проблема: Отсутствие проверки входных аргументов

```ts
transform(items: FAQItem[], category: string): FAQItem[]
```

**Риск:**
если items будет null, undefined или не массив — метод filter вызовет исключение. То же касается category, если он не строка.

**Решение:**
добавить защиту:

```ts
transform(items: FAQItem[] | null | undefined, category: string): FAQItem[] {
  if (!Array.isArray(items) || typeof category !== 'string') {
    return [];
  }
  return items.filter(item => item.category === category);
}
```

**Также можно логировать предупреждение для отладки:**

```ts
console.warn('FilterByCategoryPipe: некорректные входные данные');
```

## 37 - [help.component.html]

### Проблема: Использование [href] для якорей без проверки значений

```html
<a [href]="'#' + category">...</a>
```

**Риск:**
если category содержит пробелы, спецсимволы или XSS-инъекцию, это может сломать навигацию или повлиять на структуру DOM.

**Решение:**
предварительно очищать или кодировать category, либо использовать привязку через id и прокрутку с безопасным API:

```ts
scrollToCategory(category: string) {
  const el = document.getElementById(this.sanitize(category));
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
```

### Проблема 2: Вывод ключей перевода, зависящих от category в тернарном выражении

```html
{{t(category === '...' ? 'project_creation' : ...)}}
```

**Риск:**
тернарные выражения с жёсткими строками не масштабируемы, нарушают читаемость и затрудняют отладку.

**Решение:** 
выделить функцию getCategoryTranslationKey(category: string) и вызывать её в шаблоне:

```ts
getCategoryTranslationKey(category: string): string {
  const map = {
    'Создание проектов': 'project_creation',
    'Поддержка и инвестиции': 'support_and_investment',
    'Платежи и безопасность': 'payments_and_security',
    'Профиль и настройки': 'profile_and_settings',
    'default': 'technical_issues'
  };
  return map[category] || map['default'];
}
```

**И использовать:**

```html
{{ t(getCategoryTranslationKey(category)) }}
```

### Проблема 3: Нет обработки ошибок при попытке оценки полезности ответа

```html
(click)="markAsHelpful(item, true)"
```

**Риск:**
если markAsHelpful делает HTTP-запрос или модифицирует данные, отсутствие try/catch или .catchError() может привести к падению UI.

**Решение:**
использовать блокировку кнопки при отправке и обработку ответа:

```ts
markAsHelpful(item: FAQItem, isHelpful: boolean): void {
  this.feedbackService.send(item.id, isHelpful).subscribe({
    next: () => this.toast.success('Спасибо за отзыв!'),
    error: () => this.toast.error('Не удалось отправить отзыв.')
  });
}
```

### Проблема 4: Формат даты зависит от локали, но жёстко задан

```html
{{ item.lastUpdated | date:'dd.MM.yyyy' }}
```

**Риск:** 
формат может быть некорректен для языков, отличных от русского.

**Решение:**
использовать динамический формат через LOCALE_ID или выносить шаблон форматирования в настройки i18n:

```html
{{ item.lastUpdated | date:localeDateFormat }}
```

```ts
localeDateFormat = this.locale === 'en' ? 'MM/dd/yyyy' : 'dd.MM.yyyy';
```

## 38 - [help.component.spec.ts]

### Проблема: Только базовый smoke-тест без проверки логики

Тест проверяет лишь факт создания компонента (`toBeTruthy()`), без проверки:

- правильности фильтрации FAQ по категории;
- работы методов `getQuestionTranslationKey`, `getAnswerTranslationKey`;
- функции `markAsHelpful`;
- корректной реакции на `searchQuery`.

**Решение:**

1. **Добавить тест на фильтрацию:**
```ts
it('should filter FAQ items by category', () => {
  component.filteredFAQItems = [
    { category: 'Платежи и безопасность', questionKey: 'q1', answerKey: 'a1' },
    { category: 'Профиль и настройки', questionKey: 'q2', answerKey: 'a2' }
  ];
  const filtered = component.filteredFAQItems.filter(i => i.category === 'Платежи и безопасность');
  expect(filtered.length).toBe(1);
});
```

2. **Проверить вызов метода при клике:**

```ts
it('should call markAsHelpful when clicked', () => {
  spyOn(component, 'markAsHelpful');
  const item = { id: 'test', questionKey: 'q', answerKey: 'a', category: 'X' };
  component.markAsHelpful(item, true);
  expect(component.markAsHelpful).toHaveBeenCalledWith(item, true);
});
```

## 39 - [help.component.ts]

### Проблема: Отсутствие защиты от XSS в searchQuery

**Риск:**
поле `searchQuery` используется для фильтрации и может быть легко расширено в будущем до использования в DOM (например, при подсветке совпадений или передаче на сервер).

**Решение:** 
убедиться, что любые значения из `searchQuery` не попадают в DOM напрямую без очистки или экранирования. Также можно явно фильтровать запрещённые символы:

```ts
this.searchQuery = this.searchQuery.replace(/[<>]/g, '');
```

### Проблема 2: Нет контроля длины или спецсимволов при поиске

**Риск:**
при вводе большого объёма текста или спецсимволов возможно ухудшение производительности или попытка вызвать ошибку фильтрации.

**Решение:**
ограничить длину запроса на уровне компонента:

```ts
if (this.searchQuery.length > 200) return;
```

### Проблема 3: Метод markAsHelpful не сохраняет данные

```ts
item.isHelpful = isHelpful;
```

**Риск:** 
если функционал "полезно/не полезно" предполагает серверную статистику, отсутствие запроса означает недостоверные данные и потенциальную уязвимость для манипуляции фидбеком.

**Решение:**
отправлять значение на сервер:

```ts
this.feedbackService.mark(item.translationKey, isHelpful).subscribe();
```

### Проблема 4: Использование new Date() в данных

```ts
lastUpdated: new Date()
```

**Риск:**
фиктивные одинаковые даты для всех записей, отсутствие достоверности в отображении обновлений.

**Решение:**
подгружать lastUpdated с сервера или сохранять реальную дату последнего редактирования FAQ.

### Проблема 5: Нет сортировки FAQ по дате
**Риск:**
пользователь может видеть неактуальные ответы выше новых, особенно при большом количестве записей.

**Решение:** 
отсортировать при отображении:

```ts
this.filteredFAQItems = [...this.faqItems]
  .filter(...)
  .sort((a, b) => b.lastUpdated.getTime() - a.lastUpdated.getTime());
```


## 40 - [home.component.html]

### Проблема 1: Использование относительных ссылок без проверки

```html
<a href="../catalog" class="btn btn-primary">{{t('explore')}}</a>
<a href="../about" class="btn btn-secondary">{{t('learn_more')}}</a>
<a href="../create-project" class="btn btn-primary">{{t('create_project_btn')}}</a>
```

**Риск:** 
отсутствие проверки приводит к уязвимости при динамической генерации ссылок (например, если href будет параметром). Это может привести к переходам на небезопасные URL или javascript:-вызовам.

**Решение:** 
использовать Angular Router ([routerLink]) вместо href:

```html
<a [routerLink]="['/catalog']" class="btn btn-primary">{{t('explore')}}</a>
```

### Проблема 2: Вывод иконок и путей к изображениям из переменных

```html
<img [src]="'assets/icons/' + ourMissionIcons.iconPath" ...>
<img [src]="'assets/icons/' + img.categoryIconPath" ...>
<img [src]="'assets/icons/' + wealthItem.wealthIconPath" ...>
```

**Риск:**
при неправильных или внешне внедрённых значениях возможна подмена изображения, XSS или загрузка внешних ресурсов.

**Решение:**

Ограничить значения iconPath и categoryIconPath whitelisted-массивом.

Добавить метод isSafeAssetPath():

```ts
isSafeAssetPath(path: string): boolean {
  return path && !path.includes('..') && path.endsWith('.svg');
}
```

3. Использовать *ngIf="isSafeAssetPath(...)" перед <img>:

```html
<img *ngIf="isSafeAssetPath(ourMissionIcons.iconPath)" [src]="'assets/icons/' + ourMissionIcons.iconPath">
```

### Проблема 3: Нет обработки пустых или невалидных данных

```html
<span>{{t(category.categoryDesc)}}</span>
```

**Риск:**
если categoryDesc отсутствует или является техническим ключом, на экране отобразится нечитабельная строка.

**Решение:**
добавить проверку существования ключа и fallback:

```html
<span *ngIf="category.categoryDesc">{{ t(category.categoryDesc) }}</span>
```

### Проблема 4: innerWidth используется в шаблоне без защиты от SSR и безопасного определения

```html
[ngStyle]="(innerWidth <= 992 && ...)"
```

**Риск:**
при server-side rendering (SSR) переменная innerWidth может отсутствовать или не иметь значения — это вызовет ошибку рендеринга.

**Решение:**

1. Проверять наличие значения:

```ts
innerWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
```

2. Или использовать Angular Renderer2 для получения размеров безопасно в ngOnInit.


### Проблема 5: Отсутствует alt-текст у значимых изображений

```html
<img src="assets/icons/light-lamp.svg" alt="">
```

**Риск:**
проблемы с доступностью (a11y) и SEO.

**Решение:**
использовать семантически корректный alt, или хотя бы описательный текст:

```html
<img src="assets/icons/light-lamp.svg" alt="Лампочка - символ идеи">
```


## 41 - [home.component.ts]

### Проблема: Использование `window.innerWidth` напрямую

```ts
innerWidth: number = window.innerWidth;
```

**Риск:**
1. Код не будет работать на сервере при SSR (server-side rendering), где window отсутствует.

2. Это может вызвать ошибку рендера или краш на этапе компиляции.

**Решение:**

```ts
innerWidth: number = typeof window !== 'undefined' ? window.innerWidth : 1200;
```

### Проблема 2: Использование wealthIconPath, iconPath и т. п. из необработанных данных

```ts
wealthIconPath:'support-icon.svg',
categoryIconPath:'homepage-phone-icon1.svg',
```

**Риск:**
При подмене или ошибке данных с сервера возможно внедрение ссылок на внешние или вредоносные ресурсы (XSS через img[src]).

**Решение:**
Добавить проверку "безопасности" пути перед использованием:

```ts
isSafeIconPath(path: string): boolean {
  return typeof path === 'string' &&
         path.startsWith('homepage-') || path.endsWith('-icon.svg');
}
```

**В HTML использовать:**

```html
<img *ngIf="isSafeIconPath(wealthItem.wealthIconPath)" [src]="'assets/icons/' + wealthItem.wealthIconPath">
```

### Проблема 3: t(key: string) используется без проверки наличия ключа

**Риск:**

1. При отсутствии перевода будет выведен технический ключ (например, impact_description).

2. Это ухудшает UX и делает сайт неготовым к частичным локализациям.

**Решение:**
Реализовать метод с fallback:

```ts
t = (key: string) => this.translocoService.translate(key) || '[нет перевода]';
```

### Проблема 4: Использование document напрямую в компоненте

```ts
protected readonly document = document;
```

**Риск:**
Как и с window, это нарушит SSR (если он будет добавлен).

Прямая работа с DOM считается bad practice в Angular.

**Решение:**
Использовать @Inject(DOCUMENT) из @angular/common:

```ts
import { DOCUMENT } from '@angular/common';
constructor(@Inject(DOCUMENT) private document: Document) {}
```

### Проблема 5: Данные в categoriesList, wealthList, ourMissionIcons не валидируются

**Риск:**
Один неверный ключ, неправильный формат — и в шаблоне произойдёт ошибка.

**Решение:**
В ngOnInit или при получении данных выполнять валидацию:

```ts
this.categoriesList = this.categoriesList.filter(c => this.isValidCategory(c));

isValidCategory(cat: any): boolean {
  return cat && typeof cat.categoryName === 'string' && Array.isArray(cat.categoryIconPathArray);
}
```

## 42 - sign-out.component.html

### Проблема 1: Текстовые значения напрямую в шаблоне без перевода

```html
<span class="starthubTitle">{{'Start\nhub'}}</span>
<h1>{{'Вы вышли из\nсистемы!'}}</h1>
<span>{{'Перенаправление через ' + seconds}}</span>
<button (click)="navigateToLogin()">{{'Войти'}}</button>
```

**Риск:**
Нарушение локализации и масштабируемости: строки не обрабатываются системой перевода (TranslocoService).

Проблемы с интернационализацией при поддержке других языков.

**Решение:**
Использовать переводы:

```html
<span class="starthubTitle">{{ t('signout_title') }}</span>
<h1>{{ t('signout_message') }}</h1>
<span>{{ t('redirecting_in') }} {{ seconds }}</span>
<button (click)="navigateToLogin()">{{ t('login') }}</button>
```

### Проблема 2: Отсутствие экранирования HTML в переводах
**Риск:**

Если строки перевода включают HTML или пользовательские данные, это создаёт риск XSS.

**Решение:**

Убедиться, что все ключи в JSON — только текст (без HTML).

### Проблема 3: Переносы строк через \n не интерпретируются в HTML

```html
<h1>{{'Вы вышли из\nсистемы!'}}</h1>
```

**Риск:**

В HTML \n не обрабатывается как перенос. Это приведёт к отображению строки как есть.

**Решение:**

Либо использовать <br>, либо использовать CSS (white-space: pre-line) и оставить \n в переводах:

```html
<h1 [style.white-space]="'pre-line'">{{ t('signout_message') }}</h1>
```

```java
"signout_message": "Вы вышли из\nсистемы!"
```

## 43 - sign-out.component.ts

### Проблема 1: Уязвимость — отсутствие проверки `res.detail`

```ts
if (res.detail === 'SUCCESS') {
  this.staticMethods.saveNavigate('/login')
}
```

**Риск:**

При изменении ответа сервера (например, res.detail = null) перенаправление может не произойти.

Нет fallback'а, нет логирования/уведомления об ошибке.

**Решение:**

```ts
if (res?.detail === 'SUCCESS') {
  this.staticMethods.saveNavigate('/login');
} else {
  this.notification.errorNotif({ errorDescription: 'logout_failed' });
}
```

### Проблема 2: Метод logout() вызывается после отображения "Вы вышли"
**Риск:**

Пользователь видит сообщение о выходе, но запрос logout() может упасть (например, из-за потери сессии), и пользователь не будет разлогинен на сервере.

**Решение:**
Переместить вызов logout() в ngOnInit(), до запуска таймера:

```ts
ngOnInit() {
  this.apiUrlService.authApi.logout().subscribe({
    next: (res) => {
      if (res?.detail === 'SUCCESS') {
        this.secondTaker();
      } else {
        this.notification.errorNotif({ errorDescription: 'logout_failed' });
      }
    },
    error: () => {
      this.notification.errorNotif({});
    }
  });
}
```

### Проблема 3: Нет обработки ошибок при вызове logout()

```ts
error:(err) => {
  this.notification.errorNotif({})
}
```

**Риск:**

Не показывается, что именно пошло не так.

Нет логирования или retry.

**Решение:**
Уточнить причину ошибки:

```ts
error: (err) => {
  console.error('Ошибка при выходе:', err);
  this.notification.errorNotif({
    errorTitle: 'logout_error_title',
    errorDescription: 'logout_error_desc'
  });
}
```

### Проблема 4: Отсутствие очистки токена и сессионных данных
**Риск:**

После logout() access token остаётся в localStorage, если сервер не принудительно инвалидирует токен.

**Решение:**
Добавить очистку:

```ts
localStorage.removeItem('accessToken');
sessionStorage.clear();
```

### Проблема 5: Потенциальная XSS/DOM access через TranslocoService.translate()
**Риск:**

Если ключ перевода или содержимое строк не экранируется при выводе (см. .html), это может быть использовано как вектор XSS, особенно при асинхронной подгрузке переводов с сервера.

**Решение:**

Никогда не использовать .translate() для вставки HTML без явного DomSanitizer.

Предпочтительно использовать selectTranslate() + async.

## 44 - api-urls.service.ts

### Проблема 1: Потенциальная утечка токена через заголовки

```ts
getBasicHeader(): HttpHeaders {
  return new HttpHeaders({
    'Authorization': `Bearer ${this.tokenService.getToken()}`
  });
}
```

**Риск:**

Если tokenService.getToken() возвращает null, в заголовке может появиться Authorization: Bearer null, что даст злоумышленнику возможность угадывать поведение API.

**Решение:**
Добавить проверку:

```ts
getBasicHeader(): HttpHeaders {
  const token = this.tokenService.getToken();
  return token
    ? new HttpHeaders({ 'Authorization': `Bearer ${token}` })
    : new HttpHeaders();
}
```

### Проблема 2: Нет обработки ошибки на стороне клиента в createProject, getProjects, getProjectDetail, getNews

**Риск:**

Если сервер упадет или вернёт 500, подписчик останется без обработки ошибки.

**Решение:**
Добавить catchError:

```ts
getNews(): Observable<any> {
  return this._httpClient.get<any>(`${this.BASIC_URL}blog/get_news`)
    .pipe(
      catchError((error) => {
        console.error('Ошибка при загрузке новостей:', error);
        return of([]);
      })
    );
}
```

### Проблема 3: Небезопасное использование withCredentials

```ts
reissueAccess: () => {
  return this._httpClient.post<authResponseInterface>(`${this.AUTH_URL}reissue-access/`, {}, { withCredentials: true })
}
```

**Риск:**

Без строгой настройки CORS сервер может обработать чужой cookie, что создаёт угрозу CSRF.

**Решение:**

На сервере настроить строгий CORS и удостовериться, что только проверенные Origin могут использовать withCredentials.

На клиенте: использовать sameSite: 'strict' cookies, если возможно.

### роблема 4: Возможность SSR/XSS при возврате error.error в checkAuth

```ts
catchError((err) => {
  return of({...err.error, isAuthenticated:false});
})
```

**Риск:**

Если сервер в ответе отдаёт данные с потенциально вредоносными полями (<script> и т.д.), они напрямую попадают в клиентский код.

**Решение:**
Ограничить поля ответа:

```ts
catchError(() => {
  return of({
    sub: '',
    email: '',
    iat: BigInt(0),
    exp: BigInt(0),
    type: '',
    isAuthenticated: false
  });
});
```

## 45 - token-service.ts

### Проблема 1: Токен хранится только в оперативной памяти (BehaviorSubject)

```ts
private tokenSubject = new BehaviorSubject<string | null>(null);
```

**Риск:**

После перезагрузки страницы или закрытия вкладки пользовательская сессия сбрасывается.

Это снижает UX и требует повторной авторизации даже при валидном accessToken в localStorage или cookie.

**Решение:**

Добавить поддержку localStorage или sessionStorage при установке/получении токена:

```ts
constructor() {
  const storedToken = localStorage.getItem('accessToken');
  if (storedToken) {
    this.tokenSubject.next(storedToken);
  }
}

setToken(token: string): void {
  localStorage.setItem('accessToken', token);
  this.tokenSubject.next(token);
}

getToken(): string | null {
  return this.tokenSubject.getValue() || localStorage.getItem('accessToken');
}

clearToken(): void {
  localStorage.removeItem('accessToken');
  this.tokenSubject.next(null);
}
```

### Проблема 2: Отсутствие валидации токена
**Риск:**

В setToken() можно записать пустую строку или заведомо невалидный токен.

**Решение:**
Добавить валидацию:

```ts
setToken(token: string): void {
  if (!token || token.trim().length < 10) {
    console.warn('Пустой или подозрительно короткий токен. Запись отменена.');
    return;
  }
  localStorage.setItem('accessToken', token);
  this.tokenSubject.next(token);
}
```







