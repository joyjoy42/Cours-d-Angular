import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-pagination',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './pagination.component.html',
    styleUrl: './pagination.component.css'
})
export class PaginationComponent implements OnChanges {
    @Input() totalItems: number = 0;
    @Input() itemsPerPage: number = 5;
    @Input() currentPage: number = 1;

    @Output() pageChange = new EventEmitter<number>();

    totalPages: number = 0;
    pages: number[] = [];

    ngOnChanges(changes: SimpleChanges): void {
        this.calculatePages();
    }

    private calculatePages(): void {
        this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    }

    onPageClick(page: number): void {
        if (page !== this.currentPage && page >= 1 && page <= this.totalPages) {
            this.pageChange.emit(page);
        }
    }

    onPrevious(): void {
        if (this.currentPage > 1) {
            this.pageChange.emit(this.currentPage - 1);
        }
    }

    onNext(): void {
        if (this.currentPage < this.totalPages) {
            this.pageChange.emit(this.currentPage + 1);
        }
    }
}
