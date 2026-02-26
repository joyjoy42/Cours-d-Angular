import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Appointment, AppointmentStatus, PaginatedResponse } from '../models/appointment.model';

@Injectable({
    providedIn: 'root'
})
export class AppointmentService {
    private appointments: Appointment[] = [
        { id: 1, patientName: 'Jean Dupont', date: '2026-03-01', status: 'En attente', specialty: 'Cardiologie', reason: 'Contrôle annuel' },
        { id: 2, patientName: 'Marie Curie', date: '2026-03-02', status: 'Confirmé', specialty: 'Dermatologie', reason: 'Examen de routine' },
        { id: 3, patientName: 'Albert Einstein', date: '2026-03-03', status: 'Annulé', specialty: 'Neurologie', reason: 'Migraines fréquentes' },
        { id: 4, patientName: 'Isaac Newton', date: '2026-03-04', status: 'Confirmé', specialty: 'Ophtalmologie', reason: 'Correction vision' },
        { id: 5, patientName: 'Charles Darwin', date: '2026-03-05', status: 'En attente', specialty: 'Généraliste', reason: 'Fièvre' },
        { id: 6, patientName: 'Louis Pasteur', date: '2026-03-06', status: 'Confirmé', specialty: 'Cardiologie', reason: 'Essoufflement' },
        { id: 7, patientName: 'Ada Lovelace', date: '2026-03-07', status: 'Terminé', specialty: 'Neurologie', reason: 'Suivi post-op' },
        { id: 8, patientName: 'Alan Turing', date: '2026-03-08', status: 'Confirmé', specialty: 'Généraliste', reason: 'Vaccination' },
        { id: 9, patientName: 'Nikola Tesla', date: '2026-03-09', status: 'En attente', specialty: 'Dermatologie', reason: 'Allergie' },
        { id: 10, patientName: 'Stephen Hawking', date: '2026-03-10', status: 'Confirmé', specialty: 'Neurologie', reason: 'Consultation' },
        { id: 11, patientName: 'Marie Sophie Germain', date: '2026-03-11', status: 'Confirmé', specialty: 'Cardiologie', reason: 'Palpitations' },
        { id: 12, patientName: 'Gregor Mendel', date: '2026-03-12', status: 'En attente', specialty: 'Généraliste', reason: 'Bilan' }
    ];

    getAppointments(
        page: number = 1,
        limit: number = 5,
        status?: AppointmentStatus,
        specialty?: string
    ): Observable<PaginatedResponse<Appointment>> {
        let filteredData = [...this.appointments];

        if (status) {
            filteredData = filteredData.filter(app => app.status === status);
        }

        if (specialty) {
            filteredData = filteredData.filter(app => app.specialty === specialty);
        }

        const startIndex = (page - 1) * limit;
        const paginatedData = filteredData.slice(startIndex, startIndex + limit);

        return of({
            data: paginatedData,
            total: filteredData.length,
            page,
            limit
        }).pipe(delay(800));
    }

    getSpecialties(): Observable<string[]> {
        const specialties = [...new Set(this.appointments.map(a => a.specialty))];
        return of(specialties).pipe(delay(500));
    }

    getStatuses(): AppointmentStatus[] {
        return ['En attente', 'Confirmé', 'Annulé', 'Terminé'];
    }
}
