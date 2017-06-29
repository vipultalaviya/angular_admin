import {Injectable} from "@angular/core";
import {Resolve, RouterStateSnapshot, ActivatedRouteSnapshot} from "@angular/router";
import {AdminService} from "./admin.service";

@Injectable()
export class AdminDetailResolver implements Resolve<any> {

    constructor(private adminService: AdminService) {
    }

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        return this.adminService.admin(route.params['id']);
    }
}