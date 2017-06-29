import {Component} from "@angular/core";
import {CustomerService} from "../../services/customer/customer.service";
import {FormGroup, FormBuilder} from "@angular/forms";

@Component({
    templateUrl: 'customer.component.html'
})
export class CustomerComponent {
    customers;
    form: FormGroup;

    constructor(private customerService: CustomerService, private fb: FormBuilder) {
        customerService.customers().subscribe((customers) => {
            this.customers = customers;
        });
        this.form = fb.group({
            'search': [],
        });
    }

    onSubmit() {
        console.log(this.form.value);
    }
}