import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormGroup, FormBuilder} from "@angular/forms";

@Component({
    templateUrl: 'customer-view.component.html'
})
export class CustomerViewComponent implements OnInit {
    id;
    customer;
    updateCustomerForm: FormGroup;

    constructor(private route: ActivatedRoute, private router: Router, private fb: FormBuilder) {
    }

    ngOnInit() {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });

        this.route.data.subscribe((data) => {
            this.customer = data['customer'];
            this.updateCustomerForm = this.fb.group({
                'firstName': [this.customer.firstName],
                'lastName': [this.customer.lastName],
                'email': [this.customer.email],
                'mobile': [this.customer.mobile],
            });
        });
    }

    resetUpdateCustomerForm() {
        this.updateCustomerForm.patchValue(this.customer);
    }
}