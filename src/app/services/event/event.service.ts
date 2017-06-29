import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";
import {environment} from "../../../environments/environment";

@Injectable()
export class EventService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    categories() {
        return this.http.get(environment.api + 'eventCategoryLists').map(res => res.json());
    }
    events(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'events?page=' + page + '&perPage=' + perPage + '&search=' + search)
            .map(response => response.json());
    }

    create(data, fileName) {
        return this.http.post(environment.api + 'event/create', {
            name: data.name,
            categoryId: data.categoryId,
            organizer: data.organizer,
            webSite: data.webSite,
            price: data.price,
            startDate: data.startDate.formatted,
            startTime: data.startTime,
            endDate: data.endDate.formatted,
            endTime: data.endTime,
            lat: data.lat,
            lng: data.lng,
            street: data.street,
            city: data.city,
            venue: data.venue,
            description: data.description,
            mobile: data.mobile,
            image: fileName
        }).map((res) => res.json());
    }

    update(id, data, fileName) {
        return this.http.post(environment.api + 'event/' + id + '/update', {
            name: data.name,
            categoryId: data.categoryId,
            organizer: data.organizer,
            webSite: data.webSite,
            price: data.price,
            startDate: data.startDate,
            startTime: data.startTime,
            endDate: data.endDate,
            endTime: data.endTime,
            lat: data.lat,
            lng: data.lng,
            street: data.street,
            city: data.city,
            venue: data.venue,
            description: data.description,
            mobile: data.mobile,
            image: fileName
        }).map((res) => res.json());
    }
}
