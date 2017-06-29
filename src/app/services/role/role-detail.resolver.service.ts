import {Injectable} from "@angular/core";
import {Resolve, RouterStateSnapshot, ActivatedRouteSnapshot} from "@angular/router";
import {RoleService} from "./role.service";

@Injectable()
export class RoleDetailResolver implements Resolve<any> {

    constructor(private roleService: RoleService) {
    }

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        return this.roleService.role(route.params['id']);
    }
}