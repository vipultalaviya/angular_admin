import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";

@Injectable()
export class CustomerService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    customers() {
        return this.http.get(environment.api + 'customers').map((response) => response.json());
    }

    customer(id) {
        return this.http.get(environment.api + 'customers/' + id + '/view')
            .map((response) => response.json())
            .catch((response: Response) => {
                if (response.status == 404) {
                    this.router.navigate(['/customers']).then(() => {
                        this.toaster.pop('warning', 'Warning !!!', response.json().message);
                    });
                }
                return Observable.empty();
            });
    }
}
