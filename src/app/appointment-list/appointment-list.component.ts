import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent {
  appointments: Appointment[] = [];

  appointment: Appointment = { id: 0, title: '', date: new Date(), location: '', description: '' };

  addAppointment() {
    const newAppointment: Appointment = {
      id: this.appointments.length + 1,
      title: this.appointment.title,
      date: this.appointment.date,
      location: this.appointment.location,
      description: this.appointment.description
    };
    this.appointments.push(newAppointment);
  }

  deleteAppointment(id: number) {
    this.appointments = this.appointments.filter(appointment => appointment.id !== id);
  }
}
