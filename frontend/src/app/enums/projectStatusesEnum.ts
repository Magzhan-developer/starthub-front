import {ProjectStatus} from '../interfaces/projectData/projectInfoInterface';

export enum projectStatuses{
  ACTIVE = 'active',
  UNDER_MODERATION = "under_moderation",
  CANCELLED = "cancelled",
  COMPLETED =  'completed',
}

export const projectStatusesLabel:Record<ProjectStatus,string> = {
  active: 'Активный',
  under_moderation: 'На модерации',
  completed: 'Завершен',
  cancelled: 'Отменен',
}
