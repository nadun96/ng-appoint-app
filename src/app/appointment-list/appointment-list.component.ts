import { Component, OnInit } from '@angular/core';
import { Appointment } from '../models/appointment';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {
  appointments: Appointment[] = [];

  appointment: Appointment = { id: 0, title: '', date: new Date(), location: '', description: '' };

  addAppointment() {
    const newAppointment: Appointment = {
      id: this.appointments.length + 1,
      title: this.appointment.title.trim(),
      date: this.appointment.date,
      location: this.appointment.location.trim(),
      description: this.appointment.description ? this.appointment.description.trim() : '',
    };
    this.appointments.push(newAppointment);
    this.appointment = { id: 0, title: '', date: new Date(), location: '', description: '' };
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }

  deleteAppointment(id: number) {
    this.appointments = this.appointments.filter(appointment => appointment.id !== id);
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }

  // Load appointments from local storage on component initialization
  ngOnInit(): void {
    const storedAppointments = localStorage.getItem('appointments');
    this.appointments = storedAppointments ? JSON.parse(storedAppointments) : [];
  }
}
