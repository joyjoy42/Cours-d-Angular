export type AppointmentStatus = 'En attente' | 'Confirmé' | 'Annulé' | 'Terminé';

export interface Appointment {
    id: number;
    patientName: string;
    date: string;
    status: AppointmentStatus;
    specialty: string;
    reason: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
}
