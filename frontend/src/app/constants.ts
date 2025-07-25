export const catalogConstants = {
  filterItems:{
    categories: [
      { label: 'AI Tech', value: 'aiTech',slug:'ai-tech'},
      { label: 'Smart City Tech', value: 'smartCityTech',slug:'smart-city-tech'},
      { label: 'Green Tech', value: 'greenTech',slug:'green-tech'},
      { label: 'Industry 4.0', value: 'industry4.0',slug:'industry-40'},
      { label: 'FinTech', value: 'finTech',slug:'fintech'}
      // { label: 'Технологии', value: 'technology' },
      // { label: 'Социальные проекты', value: 'socialProjects' },
      // { label: 'Образование', value: 'education' },
      // { label: 'Культура', value: 'culture' },
      // { label: 'Экология', value: 'ecology' },
      // { label: 'Игры', value: 'games' },
      // { label: 'Искусство и дизайн', value: 'artAndDesign' },
      // { label: 'Музыка', value: 'music' },
      // { label: 'Кино и видео', value: 'filmAndVideo' },
      // { label: 'Здоровье и спорт', value: 'healthAndSports' },
      // { label: 'Путешествия и туризм', value: 'travelAndTourism' },
      // { label: 'Мода и стиль', value: 'fashionAndStyle' },
      // { label: 'Еда и напитки', value: 'foodAndDrinks' }
    ],
    projectStatuses: [
      { label: 'Активные', value: 'active' },
      { label: 'Завершенные', value: 'completed' },
      { label: 'Черновик', value: 'draft' },
      { label: 'На модерации', value: 'underModeration' },
      { label: 'Идёт сбор средств', value: 'fundraising' },
      { label: 'Приостановлен', value: 'suspended' },
      { label: 'Отменен', value: 'cancelled' }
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
