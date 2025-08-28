export enum Roles{
  USER = 'user',
  ADMIN = "admin",
  MODERATOR = "moderator",
  BLOGGER = "blogger",
  SUPER_ADMIN = "super_admin",
}

export const rolesConstantValues = [
  {
    roleCode:Roles.ADMIN,
    roleLabel:'Админ'
  },{
    roleCode:Roles.MODERATOR,
    roleLabel:'Модератор'
  },{
    roleCode:Roles.BLOGGER,
    roleLabel:'Блогер'
  },{
    roleCode:Roles.SUPER_ADMIN,
    roleLabel:'Супер Админ'
  },
]
