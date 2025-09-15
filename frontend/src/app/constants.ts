import {faFolder, faFolderPlus, faNewspaper, faUsersCog} from '@fortawesome/free-solid-svg-icons';

export const catalogConstants = {
  filterItems:{
    categories: [
      { label: 'Технологии', value: 'technology' },
      { label: 'Социальные проекты', value: 'socialProjects' },
      { label: 'Образование', value: 'education' },
      { label: 'Культура', value: 'culture' },
      { label: 'Экология', value: 'ecology' },
      { label: 'Игры', value: 'games' },
      { label: 'Искусство и дизайн', value: 'artAndDesign' },
      { label: 'Музыка', value: 'music' },
      { label: 'Кино и видео', value: 'filmAndVideo' },
      { label: 'Здоровье и спорт', value: 'healthAndSports' },
      { label: 'Путешествия и туризм', value: 'travelAndTourism' },
      { label: 'Мода и стиль', value: 'fashionAndStyle' },
      { label: 'Еда и напитки', value: 'foodAndDrinks' }
    ],
    projectStatuses: [
      { label: 'Активные', value: 'active' },
      { label: 'Завершенные', value: 'completed' },
      { label: 'Черновик', value: 'draft' },
      // { label: 'На модерации', value: 'under_moderation' },
      // { label: 'Идёт сбор средств', value: 'fundraising' },
      { label: 'Приостановлен', value: 'suspended' },
      // { label: 'Отменен', value: 'cancelled' }
    ],
    sortTypes:[
      {label:'Сначала новые',value:'newOnesFirst'},
      {label:'По алфавиту',value:'alphabetically'},
      {label:'По популярности',value:'byPopularity'},
      {label:'По проценту выполнения',value:'byPercentageOfCompletion'},
      {label:'По собранной сумме',value:'byTheAmountCollected'},
      {label:'По количеству поддержавших',value:'byTheNumberOfSupporters'},
    ]
  },

}

export const contactUsInfo = [
  {
    iconPath:'contactUs-mail-icon.svg',
    label:'Электронная почта',
    mainInfo:'support@starthub.kz',
    additionalInfo:'Ответим в течение 24 часов',
    iconBackgroundColor:'#062C25',
    iconBorderColor:'#053F31',
    isBackgroundLinearGradient:false,
  },{
    iconPath:'contactUs-phone-icon.svg',
    label:'Телефон',
    mainInfo:'+7 (777) 123-45-67',
    additionalInfo:'Пн-Пт: 9:00 - 18:00',
    iconBackgroundColor:'#0C2042',
    iconBorderColor:'#0D2858',
    isBackgroundLinearGradient:false,
  },{
    iconPath:'contactUs-map-pin-icon.svg',
    label:'Офис',
    mainInfo:'Адрес: г. Алматы',
    additionalInfo:'Примерная, 123',
    iconBackgroundColor:['#062C30','#06273C'],
    iconBorderColor:'#053F31',
    isBackgroundLinearGradient:true,
  },{
    iconPath:'contactUs-clock-icon.svg',
    label:'Рабочие часы',
    mainInfo:'Пн-Пт: 9:00 - 18:00',
    additionalInfo:'Сб-Вс: Выходные дни',
    iconBackgroundColor:'#0D2858',
    iconBorderColor:'#4580E6',
    isBackgroundLinearGradient:false,
  },

]

export const navigationChildren = [
  {
    isQuitSystem:false,
    iconPath:'profile.svg',
    translationCode:'sidebarTranslations.profile',
    linkToThePage:'/profile',
    isFaIcon:false,
    accessableRoles:['user','blogger','admin','moderator','super_admin']
  },
  {
    isQuitSystem:false,
    iconPath:'mainPanel.svg',
    translationCode:'sidebarTranslations.mainPanel',
    linkToThePage:'/',
    isFaIcon:false,
    accessableRoles:['user','blogger','admin','moderator','super_admin']
  },
  {
    isQuitSystem:false,
    translationCode:'sidebarTranslations.manageUsers',
    linkToThePage:'/admin/manage-users',
    isFaIcon:true,
    faIcon:faUsersCog,
    accessableRoles:['admin','super_admin']
  },
  {
    isQuitSystem:false,
    translationCode:'sidebarTranslations.manageProjects',
    linkToThePage:'/admin/manage-projects',
    isFaIcon:true,
    faIcon:faFolder,
    accessableRoles:['admin','moderator','super_admin']
  },
  {
    isQuitSystem:false,
    iconPath:'projects.svg',
    translationCode:'sidebarTranslations.projects',
    linkToThePage:'/catalog',
    isFaIcon:false,
    accessableRoles:['user','blogger','admin','moderator','super_admin']
  },
  {
    isQuitSystem:false,
    translationCode:'sidebarTranslations.blog',
    linkToThePage:'/blog-catalog',
    isFaIcon:true,
    faIcon:faNewspaper,
    accessableRoles:['user','blogger','admin','moderator','super_admin']
  },
  {
    isQuitSystem:false,
    translationCode:'sidebarTranslations.blog_create',
    linkToThePage:'/blog-create',
    isFaIcon:true,
    faIcon:faFolderPlus,
    accessableRoles:['blogger','admin','super_admin']
  },
  {
    isQuitSystem:false,
    iconPath:'faq.svg',
    translationCode:'sidebarTranslations.faq',
    linkToThePage:'/help',
    isFaIcon:false,
    accessableRoles:['user','blogger','admin','moderator','super_admin']
  },
  {
    isQuitSystem:false,
    iconPath:'contactUs.svg',
    translationCode:'sidebarTranslations.contactUs',
    linkToThePage:'/contact-us',
    isFaIcon:false,
    accessableRoles:['user','blogger','admin','moderator','super_admin']
  },
  // {
  //   isQuitSystem:false,
  //   iconPath:'setting.svg',
  //   translationCode:'sidebarTranslations.settings',
  //   linkToThePage:'/profile',
  //   isFaIcon:false,
  //   accessableRoles:['user','blogger','admin','moderator','super_admin']
  // }
]

export const adminConstants = {
  filterItems:{
    manageUsers:{
      roles: [
        { label: 'Блогер', value: 'blogger' },
        { label: 'Модератор', value: 'moderator' },
        { label: 'Админ', value: 'admin' },
        { label: 'Супер Админ', value: 'super_admin' },
        { label: 'Обычный пользователь', value: 'user' },
      ],
      status: [
        { label: 'Все', value: 'allStatuses' },
        { label: 'Активен', value: 'active' },
        { label: 'Деактивирован', value: 'inactive' },
      ],
    },
    manageProjects:{
      projectStatuses: [
        { label: 'Активные', value: 'active' },
        { label: 'Завершенные', value: 'completed' },
        { label: 'Черновик', value: 'draft' },
        // { label: 'На модерации', value: 'under_moderation' },
        // { label: 'Идёт сбор средств', value: 'fundraising' },
        { label: 'Приостановлен', value: 'suspended' },
        // { label: 'Отменен', value: 'cancelled' }
      ],
    }
  }
}
