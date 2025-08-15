import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ButtonModule, CardModule, ColComponent, FormModule, MultiSelectModule, RowComponent } from '@coreui/angular-pro';
import { ReactiveFormsModule,  } from '@angular/forms';
import { IconDirective } from '@coreui/icons-angular';
import { NotificationService } from '../../../core/services/helper-services/notification.service';
import { cilEnvelopeOpen, cilLockLocked, cilPhone, cilSave, cilUser, cilShieldAlt, cilPen} from '@coreui/icons';
import { UsersService } from '../../../core/services/modules-services/users.service';
import { IAddUser } from '../../../core/interfaces/iuser';
@Component({
  selector: 'app-add-user',
  imports: [
    FormModule,
    CardModule,
    ReactiveFormsModule,
    IconDirective,
    RowComponent,
    ColComponent,
    ButtonModule,
    MultiSelectModule
  ],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss',
  standalone: true,
})
export class AddUserComponent {
  private readonly _FormBuilder = inject(FormBuilder);
  private readonly _userService = inject(UsersService);


   ngOnInit(): void {
    this.form = this._FormBuilder.group({
      fullName: [null],
      userName: [null],
      email: [null],
      phone: [null],
      password: [null],
      confirmPassword: [null],
      role: [null]
    });
  }

  form!: FormGroup;
 icons = {
    cilUser,
    cilSave,
    cilLockLocked,
    cilPhone,
    cilEnvelopeOpen,
    cilShieldAlt,
    cilPen
  };
  onSubmit() {
    const data = this.form.value;
    if (data.password !== data.confirmPassword) {
      NotificationService.fireNotification('كلمة المرور غير متطابقة', false);
      return;
    }
    const addUserForm : IAddUser = {
      fullName: data.fullName,
      userName: data.userName,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: data.role
    };
    this._userService.addUser(addUserForm).subscribe({
      next: (res) => {
        NotificationService.fireNotification('تم إضافة المستخدم بنجاح');
      },
      error: (err) => {
      }
    });
  }

}
