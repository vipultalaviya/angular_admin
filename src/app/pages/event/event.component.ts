import {Component, OnInit} from "@angular/core";
import {Subscription} from "rxjs";
import {FormGroup, FormBuilder} from "@angular/forms";
import {EventService} from "../../services/event/event.service";

@Component({
    templateUrl: 'event.component.html',
})
export class EventComponent implements OnInit {
    currentPage = 1;
    total;
    events;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private eventService: EventService, private fb: FormBuilder) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getEvents(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getEvents(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getEvents(1);
    }

    getEvents(page: number) {
        return this.busy = this.eventService.events(page, this.itemsPerPage, this.form.get('search').value)
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.events = res.data
            });
    }
}