import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {AuthService} from "../../services/auth/auth.service";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {Router} from "@angular/router";

@Component({
    templateUrl: 'login.component.html'
})
export class LoginComponent {
    form: FormGroup;
    busy: Subscription;
    errors = {
        username: false
    };

    constructor(private fb: FormBuilder, private router: Router, private authService: AuthService, private toasterService: ToasterService) {
        this.form = fb.group({
            'username': ['', Validators.required],
            'password': ['', Validators.required]
        });
    }

    onSubmit() {
        this.busy = this.authService.attempt(this.form.value)
            .subscribe((response) => {
                localStorage.setItem('token', response.token);
                this.toasterService.pop('success', 'Success !!!', 'Login Successful');
                this.router.navigate(['']).then();
            }, (error) => {
                if (error.status == 422) {
                    this.errors = JSON.parse(error._body.errors);
                } else if (error.status == 401) {
                    this.toasterService.pop('warning', 'Oops !!!', "We couldn't find your account, please try again.");
                }
            });
    }
}