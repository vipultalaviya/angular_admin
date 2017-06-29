import {Injectable} from "@angular/core";
import {Resolve, RouterStateSnapshot, ActivatedRouteSnapshot} from "@angular/router";
import {PermissionService} from "./permission.service";

@Injectable()
export class PermissionResolver implements Resolve<any> {

    constructor(private permissionService: PermissionService) {
    }

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        return this.permissionService.permissions();
    }
}