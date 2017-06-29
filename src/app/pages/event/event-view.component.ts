import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {EventService} from "../../services/event/event.service";

@Component({
    templateUrl: 'event-view.component.html'
})
export class EventViewComponent implements OnInit {

    id;
    event;
    updateForm: FormGroup;
    updateErrors = {
        name: false,
        categoryId: false,
        organizer: false,
        webSite: false,
        price: false,
        startDate: false,
        startTime: false,
        endDate: false,
        endTime: false,
        lat: false,
        lng: false,
        description: false,
        mobile: false,
        image: false,
        street: false,
        city: false,
        venue: false
    };
    date: any;
    updateBusy: Subscription;
    updateDetail = false;
    viewDetail = true;
    location = true;
    categories;
    fileName: any;
    edDate: any;
    constructor(private route: ActivatedRoute, private fb: FormBuilder, private eventService: EventService, private toaster: ToasterService, private router: Router) {
        this.date = new Date();
        this.edDate = this.date.setDate(this.date.getDate()+1);
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });

        this.eventService.categories().subscribe(categories => {
            this.categories = categories;
        });
    }

    ngOnInit() {
        this.route.data.subscribe((res) => {
            this.event = res['event'];
            this.updateForm = this.fb.group({
                'name': [this.event.name, Validators.required],
                'categoryId': [this.event.categoryId, Validators.required],
                'organizer': [this.event.organizer, Validators.required],
                'mobile': [this.event.mobile, Validators.required],
                'webSite': [this.event.webSite],
                'price': [this.event.price, Validators.required],
                'startDate': [this.event.startDate, Validators.required],
                'startTime': [this.event.startTime, Validators.required],
                'endDate': [this.event.endDate, Validators.required],
                'endTime': [this.event.endTime, Validators.required],
                'lat': [this.event.lat, Validators.required],
                'lng': [this.event.lng, Validators.required],
                'street': [this.event.street, Validators.required],
                'city': [this.event.city, Validators.required],
                'venue': [this.event.venue, Validators.required],
                'description': [this.event.description, Validators.required],
                'image': []
            });
        });
    }

    updateData() {
        if (this.updateForm.valid) {
            this.updateErrors = {
                name: false,
                categoryId: false,
                organizer: false,
                webSite: false,
                price: false,
                startDate: false,
                startTime: false,
                endDate: false,
                endTime: false,
                lat: false,
                lng: false,
                description: false,
                mobile: false,
                image: false,
                street: false,
                city: false,
                venue: false
            };
            this.updateBusy = this.eventService.update(this.id, this.updateForm.value, this.fileName)
                .subscribe((response) => {
                    this.router.navigate(['events']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.updateErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    fileEvent(fileInput: any) {
        let fileReader = new FileReader;

        fileReader.onloadend = (e) => {
            this.fileName = fileReader.result;
        };
        fileReader.readAsDataURL(fileInput.target.files[0]);
    }

    editValue() {
        this.updateDetail = true;
        this.viewDetail = false;
        this.location = false;
    }

    back() {
        this.location = true;
        this.updateDetail = false;
        this.viewDetail = true;
    }

    resetUpdateForm() {
        this.updateForm.patchValue(this.event);
    }

    viewList() {
        this.router.navigate(['/events']).then(() => {
        });
    }
}