import {Component, Inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {TableRow} from '../../manage-users/manage-users.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import {rolesConstantValues} from '../../../../enums/rolesEnum';
import {AsyncPipe, NgClass, NgForOf, NgIf} from '@angular/common';
import {MatOption, MatSelectModule} from '@angular/material/select';
import {MatOptionModule} from '@angular/material/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {MatChipGrid, MatChipInput, MatChipRemove, MatChipRow} from '@angular/material/chips';
import {MatAutocomplete, MatAutocompleteSelectedEvent, MatAutocompleteTrigger} from '@angular/material/autocomplete';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import {MatIconModule} from '@angular/material/icon';
import {map, Observable, startWith} from 'rxjs';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faXmark} from '@fortawesome/free-solid-svg-icons';
import {TokenService} from '../../../../services/token-service';
import {NotificationService} from '../../../../components/notification/notification.service';
import {ApiUrlsService} from '../../../../services/api-urls.service';
import {
  ContainerWithLoaderComponent
} from '../../../../components/container-with-loader/container-with-loader.component';

@Component({
  selector: 'app-user-modification',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatFormFieldModule,
    MatDialogActions,
    NgForOf,
    ReactiveFormsModule,
    MatChipGrid,
    MatChipRemove,
    MatIconModule,
    MatChipRow,
    MatAutocomplete,
    MatOption,
    MatChipInput,
    MatAutocompleteTrigger,
    AsyncPipe,
    FormsModule,
    FaIconComponent,
    NgClass,
    NgIf,
    ContainerWithLoaderComponent,
  ],
  standalone:true,
  templateUrl: './user-modification.component.html',
  styleUrl: './user-modification.component.css'
})
export class UserModificationComponent implements OnInit{
  userInfo!: TableRow
  userInfoForm:FormGroup;
  rolesLabels: Record<string, string> = {
    user: 'Пользователь',
    admin: 'Админ',
    super_admin: 'Супер Админ',
    blogger: 'Блогер',
    moderator: 'Модератор'
  };
  isFormChanged = false;
  lastAddedRole: string | null = null;
  deletedOriginalRole = false;
  loadingModal = false
  rolesConstantValues = rolesConstantValues;
  constructor( private dialogRef: MatDialogRef<UserModificationComponent>,
               @Inject(MAT_DIALOG_DATA) public data: TableRow,
               private fb: FormBuilder,
               private _tokenService:TokenService,
               private notification:NotificationService,
               private _apiUrlService:ApiUrlsService) {
    this.userInfo = data
    this.userInfoForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', Validators.required],
      roles: this.fb.array([],[Validators.required]),
    })
  }

  ngOnInit() {
    if (this.userInfo) {
      this.userInfoForm.patchValue({
        first_name: (this.userInfo.first_name === 'default first name' ? 'Отсутствует' : this.userInfo.first_name),
        last_name: (this.userInfo.last_name === 'default last name' ? 'Отсутствует' : this.userInfo.last_name),
        email: this.userInfo.email
      });
      console.log('userInfo:',this.userInfo)

      const roles = Array.isArray(this.userInfo.roles) ? this.userInfo.roles : [this.userInfo.roles ?? 'user'];
      const decryptedToken = this._tokenService.decryptToken()
      roles.forEach(role => {
          this.roles.push(new FormControl(role))
      });
      if(decryptedToken) {
        if(decryptedToken.roles.includes('admin')) {
          this.rolesConstantValues = this.rolesConstantValues.filter(item => !['admin','super_admin'].includes(item.roleCode))
          return
        }
      }
    }

  }


  get roles() {
    return this.userInfoForm.get('roles') as FormArray;
  }

  addRole(event: Event) {
    const target = event.target as HTMLSelectElement;
    const value = target.value;

    if (value) {
      const currentRoles = this.roles.value as string[];
      const originalRoles = this.userInfo.roles as string[];

      if (!currentRoles.includes(value)) {
        if (currentRoles.length > originalRoles.length) {
          this.roles.removeAt(this.roles.length - 1);
          this.roles.push(new FormControl(value));
        } else {
          this.roles.push(new FormControl(value));
        }

        this.isFormChanged = true;
        this.lastAddedRole = value;
        this.deletedOriginalRole = false;
      }
    }

    target.value = "";
  }

  removeRole(index: number) {
    const removedRole = this.roles.at(index).value;
    this.roles.removeAt(index);
    if (removedRole === this.lastAddedRole) {
      this.lastAddedRole = null;
    } else {
      this.deletedOriginalRole = true;
    }

    this.isFormChanged = this.isRolesArrayDifferent();
  }


  isRolesArrayDifferent():boolean{
    const current = [...(this.roles.value as string[])].sort();
    const original = [...(this.userInfo.roles as string[])].sort();
    return JSON.stringify(current) !== JSON.stringify(original);
  }

  get currentRoles(): string[] {
    return this.roles.value as string[];
  }

  get originalRoles(): string[] {
    return Array.isArray(this.userInfo.roles) ? this.userInfo.roles : [this.userInfo.roles ?? 'user'];
  }

  get addedRoles(): string[] {
    return this.currentRoles.filter(r => !this.originalRoles.includes(r));
  }

  get removedRoles(): string[] {
    return this.originalRoles.filter(r => !this.currentRoles.includes(r));
  }

  canApplyChanges(): boolean {
    return this.addedRoles.length > 0 || this.removedRoles.length > 0;
  }

  applyChanges() {
    if (!this.canApplyChanges()) {
      return; // ничего не делаем, если изменений нет
    }

    const updatedRoles = [
      ...this.originalRoles.filter(r => !this.removedRoles.includes(r)), // убрали лишние
      ...this.addedRoles // добавили новые
    ];

  }

  changeUserInfo() {
    this.loadingModal = true
    const added = this.addedRoles;
    const removed = this.removedRoles;

    if (added.length === 0 && removed.length === 0) {
      this.notification.errorNotif({})
      return;
    }
    const roleData: { add_role?: string; remove_role?: string } = {};

    if (added.length > 0) {
      roleData.add_role = added[0];
    } else if (removed.length > 0) {
      roleData.remove_role = removed[0];
    }
    this._apiUrlService.admin.updateUserRole(this.userInfo.id,roleData).subscribe({
      next:res => {
        if(res.code === 'SUCCESS'){
          this.notification.success({successDescription:'admin.roleSuccessUpdate'})
        }
        this.loadingModal = false
        this.close(true)
      },
      error:(err) => {
        let errorCode = ''
        if(err.error.code === 'ADD_PERMISSION_DENIED'){
          errorCode = 'admin.permissonDenied'
        }
        this.notification.errorNotif({errorDescription:errorCode})
        this.loadingModal = false
        this.close()
      }
    })
  }

  close(successProcess?:boolean){
    this.dialogRef.close(successProcess);
  }

  protected readonly faXmark = faXmark;
  protected readonly HTMLSelectElement = HTMLSelectElement;
}
