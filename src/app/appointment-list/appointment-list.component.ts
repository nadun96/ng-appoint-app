import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent {
  appointments: Appointment[] = [
    {
      id: 1,
      title: 'Doctor Appointment',
      date: new Date(),
      location: 'Clinic',
      description: 'Annual check-up'
    }
  ];
}
