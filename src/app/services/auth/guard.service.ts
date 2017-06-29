import {Injectable} from "@angular/core";
import {Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot} from "@angular/router";
import {AuthService} from "./auth.service";
import {UserService} from "../user/user.service";
import {ToasterService} from "angular2-toaster";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private router: Router, private auth: AuthService, private userService: UserService, private toaster: ToasterService) {
    }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): any {
        if (this.auth.loggedIn()) {
            return new Promise((resolve) => {
                    this.userService.getUser().then(() => {
                        if (!this.userService.hasRole('admin') && route.data.hasOwnProperty('permission')) {
                            if (!this.userService.hasPermission(route.data['permission'])) {
                                this.router.navigate(['profile']).then(() => {
                                    this.toaster.pop('warning', 'Access Denied !', 'You do not have permission to access ' + route.data['title']);
                                });
                                resolve(false);
                            } else {
                                resolve(true);
                            }
                        } else {
                            resolve(true);
                        }
                    });
                }
            );
        }
        else {
            this.router.navigate(['login']).then();
            return false;
        }
    }

    canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        return this.canActivate(route, state);
    }
}