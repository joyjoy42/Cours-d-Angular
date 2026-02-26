import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../../core/services/appointment.service';
import { Appointment, AppointmentStatus } from '../../../core/models/appointment.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit {
  appointments: Appointment[] = [];
  loading: boolean = false;
  totalItems: number = 0;
  currentPage: number = 1;
  itemsPerPage: number = 5;

  selectedStatus?: AppointmentStatus;
  selectedSpecialty?: string;

  statuses: AppointmentStatus[] = [];
  specialties: string[] = [];

  constructor(private appointmentService: AppointmentService) { }

  ngOnInit(): void {
    this.statuses = this.appointmentService.getStatuses();
    this.appointmentService.getSpecialties().subscribe(s => this.specialties = s);
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.loading = true;
    this.appointmentService.getAppointments(
      this.currentPage,
      this.itemsPerPage,
      this.selectedStatus,
      this.selectedSpecialty
    ).subscribe(response => {
      this.appointments = response.data;
      this.totalItems = response.total;
      this.loading = false;
    });
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadAppointments();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadAppointments();
  }
}
