import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {UserService} from "../../services/user/user.service";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";

@Component({
    templateUrl: 'profile.component.html'
})
export class ProfileComponent {
    user;

    changePasswordForm: FormGroup;
    changePasswordErrors = {
        oldPassword: false,
        newPassword: false,
    };
    changePasswordBusy: Subscription;

    updateProfileForm: FormGroup;
    updateProfileErrors = {
        firstName: false,
        lastName: false,
        email: false,
        mobile: false
    };
    updateProfileBusy: Subscription;

    constructor(private fb: FormBuilder, private userService: UserService, private toaster: ToasterService) {
        userService.user.subscribe((user) => {
            this.user = user;
            this.updateProfileForm = fb.group({
                'firstName': [
                    this.user.firstName, [
                        Validators.required,
                        Validators.pattern(/^[a-zA-Z ]+$/)
                    ]
                ],
                'lastName': [
                    this.user.lastName, [
                        Validators.required,
                        Validators.pattern(/^[a-zA-Z ]+$/)
                    ]
                ],
                'email': [
                    this.user.email, [
                        Validators.required,
                        Validators.pattern(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)
                    ]
                ],
                'mobile': [
                    this.user.mobile, [
                        Validators.required,
                        Validators.pattern(/^[789][0-9]{9}$/)
                    ]
                ],
            })
        });
        this.changePasswordForm = fb.group({
            'oldPassword': ['', Validators.required],
            'newPassword': ['', Validators.required]
        });
    }

    changePassword() {
        if (this.changePasswordForm.valid) {
            this.changePasswordBusy = this.userService.changePassword(this.changePasswordForm.value)
                .subscribe((response) => {
                    this.toaster.pop('success', 'Success !!!', response.message);
                    this.changePasswordForm.reset();
                }, (error) => {
                    if (error.status == 422) {
                        this.changePasswordErrors = JSON.parse(error._body).errors;
                    }
                })
        }
    }

    updateProfile() {
        if (this.updateProfileForm.valid) {
            this.updateProfileBusy = this.userService.update(this.updateProfileForm.value)
                .subscribe((response) => {
                    this.toaster.pop('success', 'Success !!!', response.message);
                }, (error) => {
                    if (error.status == 422) {
                        this.updateProfileErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    resetUpdateProfileForm() {
        this.updateProfileForm.patchValue(this.user)
    }
}