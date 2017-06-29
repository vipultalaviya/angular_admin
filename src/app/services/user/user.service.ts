import {Injectable} from "@angular/core";
import {Response} from "@angular/http";
import {AuthHttp} from "angular2-jwt";
import {BehaviorSubject} from "rxjs";
import {environment} from "../../../environments/environment";

@Injectable()
export class UserService {
    private _user = new BehaviorSubject<Object>({});
    user = this._user.asObservable();

    constructor(private http: AuthHttp) {
    }

    setUser(user) {
        this._user.next(user);
    }

    getUser() {
        return new Promise((resolve) => {
            if (JSON.stringify(this._user.getValue()) == '{}') {
                this.http.get(environment.api + 'user')
                    .map((response: Response) => response.json())
                    .subscribe((response) => {
                        this._user.next(response.user);
                        resolve();
                    });
            } else {
                resolve();
            }
        });
    }

    changePassword(values) {
        return this.http.post(environment.api + 'password/change', values)
            .map((response: Response) => response.json())
    }

    update(values) {
        let response = this.http.patch(environment.api + 'profile/update', values)
            .map((response: Response) => response.json()).share();
        response.subscribe((response) => {
            this._user.next(response.user);
        });
        return response;
    }

    hasPermission(permission) {
        return this._user.getValue()['permissions'].indexOf(permission) != -1;
    }

    hasRole(role) {
        return this._user.getValue()['roles'].indexOf(role) != -1;
    }
}