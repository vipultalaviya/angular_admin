import {Injectable} from "@angular/core";
import {Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Router} from "@angular/router";
import {environment} from "../../../environments/environment";
import {Observable} from "rxjs";
import {AuthHttp} from "angular2-jwt";
import {ToasterService} from "angular2-toaster";
import {Response} from "@angular/http";

@Injectable()
export class MovieLanguageResolver implements Resolve<any> {

    constructor(private http: AuthHttp, private toaster: ToasterService, private router: Router) {
    }

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot,) {

        return this.http.get(environment.api + 'movieLanguage/' + route.params['id'] + '/view')
            .map((response) => response.json())
            .catch((response: Response) => {
                if (response.status == 404) {
                    this.router.navigate(['movielanguages']).then(() => {
                        this.toaster.pop('warning', 'Warning !!!', response.json().message);
                    });
                }
                return Observable.empty();
            });
    }

}