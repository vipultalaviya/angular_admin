import {Injectable} from "@angular/core";
import {Resolve, RouterStateSnapshot, ActivatedRouteSnapshot} from "@angular/router";
import {CustomerService} from "./customer.service";


@Injectable()
export class CustomerDetailResolver implements Resolve<any> {

    constructor(private customerService: CustomerService) {
    }

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        return this.customerService.customer(route.params['id']);
    }
}