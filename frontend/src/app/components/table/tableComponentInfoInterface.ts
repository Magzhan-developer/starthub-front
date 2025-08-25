type buttonTypes = 'edit' | 'delete'
export interface columnInterface{
  columnCode:string,
  label:string,
  needData:boolean,
  buttonTypes?:buttonTypes[]
}

export interface tableDataItemInterface{

}
