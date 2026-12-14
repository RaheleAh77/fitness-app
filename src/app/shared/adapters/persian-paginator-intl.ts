import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { LanguageService } from '../services/language.service';

@Injectable()
export class PersianPaginatorIntl extends MatPaginatorIntl {
  constructor(private readonly languageService: LanguageService) {
    super();
    this.languageService.language$.subscribe(() => this.updateLabels());
  }

  override getRangeLabel = (page: number, pageSize: number, length: number) => {
    const start = page * pageSize + 1;
    const end = Math.min((page + 1) * pageSize, length);
    return `${start} - ${end} ${this.languageService.translate('paginator.of')} ${length}`;
  };

  private updateLabels(): void {
    this.itemsPerPageLabel = this.languageService.translate('paginator.itemsPerPage');
    this.nextPageLabel = this.languageService.translate('paginator.next');
    this.previousPageLabel = this.languageService.translate('paginator.previous');
    this.firstPageLabel = this.languageService.translate('paginator.first');
    this.lastPageLabel = this.languageService.translate('paginator.last');
    this.changes.next();
  }
}
