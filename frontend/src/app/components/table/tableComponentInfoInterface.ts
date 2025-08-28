import {TableRow} from '../../pages/admin/manage-users/manage-users.component';


type buttonTypes = 'edit' | 'delete'
interface buttonInterface{
  type:buttonTypes;
  onClick: (row: TableRow) => void;
}
export interface columnInterface{
  columnCode:string,
  label:string,
  needData:boolean,
  buttonTypes?:buttonInterface[],
  valueFormatter?: (value: any, row: TableRow) => string | string[];
}
