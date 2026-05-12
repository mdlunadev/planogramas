import { formatDate } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MMonthYearPickerSelection } from '@mercadona/components/datepicker';
import { FamiliasAnclaSummaryBase, SaveFamilyAnchorRequest } from 'app/api/models/familias.interface';
import { Structures } from 'app/api/models/structures.interface';
import { FamiliesApiService } from 'app/api/services/families/families-api.service';
import { RouterMenu } from 'app/core/config/router';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-work-filter',
  templateUrl: './work-filter.component.html',
  styleUrls: ['./work-filter.component.scss']
})
export class WorkFilterComponent implements OnInit, OnDestroy {
  structuresList: Structures[] = [];
  familiesAnchorList: FamiliasAnclaSummaryBase[] = [];
  families: FamiliasAnclaSummaryBase[] = [];
  familyCode: number | null;
  structur: number | null;
  fromDate: string = '';
  toDate: string = '';
  anchorFromLoaded: MMonthYearPickerSelection;
  anchorToLoaded: MMonthYearPickerSelection;
  anchorFrom: MMonthYearPickerSelection;
  anchorTo: MMonthYearPickerSelection;
  canSave: boolean = false;
  familyAnchor: SaveFamilyAnchorRequest;
  esFamiliaMMFF: boolean = false;
  codigoFamilia: number;
  currentMonth: number;
  currentYear: number;

  private subs = new Subscription();

  constructor(
    private router: Router,

    private dictionaryService: DictionaryService,
    private familiesApiService: FamiliesApiService
  ) {}

  ngOnInit(): void {
    this.getStructurs();
    this.currentMonth = Number(formatDate(new Date(), 'MM', 'es'));
    this.currentYear = Number(formatDate(new Date(), 'yyyy', 'es'));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  goToInicio = () => this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.PLANOGRAMS_LIST]);

  getStructurs = () => {
    this.subs.add(
      this.dictionaryService.structures$.subscribe((structuresList) => {
        this.structuresList = structuresList;
      })
    );
  };
  selectEstructuras = ($event: number): void => {
    this.subs.add(
      this.dictionaryService.getFamiliesAnchor($event).subscribe((familiesAnchorList) => {
        this.familiesAnchorList = familiesAnchorList;
      })
    );
    this.familyCode = null;
  };

  selectFamilias = ($event: number): void => {
    if (!$event) {
      this.familyCode = null;
      this.families = [];
    } else {
      this.families = this.familiesAnchorList.filter((f) => f.clave === this.familyCode);
      this.anchorFromLoaded = {
        month: this.getMonthNumber(this.families[0].fechaDesde),
        year: this.getyearNumber(this.families[0].fechaDesde)
      };
      this.anchorToLoaded = {
        month: this.getMonthNumber(this.families[0].fechaHasta),
        year: this.getyearNumber(this.families[0].fechaHasta)
      };
      this.codigoFamilia = this.families[0].codigoFamilia;
      this.esFamiliaMMFF = this.families[0].esFamiliaMMFF;
      this.anchorFrom = this.anchorFromLoaded;
      this.anchorTo = this.anchorToLoaded;
      this.fromDate = this.setStringDate(this.anchorFrom);
      this.toDate = this.setStringDate(this.anchorTo);
      this.habilitarGuardar();
    }
  };

  setStringDate(dateSelection: MMonthYearPickerSelection): string {
    let dateString: string = '';

    const monthNumber = dateSelection.month + 1;
    const month = monthNumber < 10 ? `0${monthNumber}` : monthNumber;
    const year = dateSelection.year;
    dateString = `${year}-${month}-01 00:00:00`;
    return dateString;
  }

  getMonthNumber(familyDate: string): number {
    const month: number = Number(familyDate.substring(5, 7)) - 1;

    return month;
  }

  getyearNumber(familyDate: string): number {
    const year: number = Number(familyDate.substring(0, 4));

    return year;
  }

  fromMonthYearSelectionChange = ($event: MMonthYearPickerSelection): void => {
    this.fromDate = this.setStringDate($event);
    this.habilitarGuardar();
  };

  toMonthYearSelectionChange = ($event: MMonthYearPickerSelection): void => {
    this.toDate = this.setStringDate($event);
    this.habilitarGuardar();
  };

  saveFamilyAnchor(familyAnchor: SaveFamilyAnchorRequest): void {
    this.subs.add(
      this.familiesApiService.saveFamilyAnchor(familyAnchor).subscribe(() => {
        const index: number = this.familiesAnchorList.indexOf(
          this.familiesAnchorList.filter(
            (f) => f.codigoFamilia === this.codigoFamilia && f.codigoEstructura === this.structur
          )[0]
        );

        this.familiesAnchorList[index].fechaDesde = this.fromDate;
        this.familiesAnchorList[index].fechaHasta = this.toDate;
      })
    );
  }

  onSaveFamilyAnchor = () => {
    this.familyAnchor = {
      codigoFamilia: this.codigoFamilia,
      codigoEstructura: this.structur,
      esFamiliaMMFF: this.esFamiliaMMFF,
      fechaDesde: this.fromDate,
      fechaHasta: this.toDate
    };
    this.saveFamilyAnchor(this.familyAnchor);
    this.anchorFromLoaded = this.anchorFrom;
    this.anchorToLoaded = this.anchorTo;
    this.habilitarGuardar();
  };

  comprobarDesdeMenorHasta = (): boolean => {
    if (this.compararMesesMismoAnyo() || this.compararMesesOtroAnyo()) return true;
    return false;
  };
  comprobarCambioFecha = (): boolean => {
    if (this.comprobarCambioMes() || this.comprobarCambioAnyo()) return true;
    return false;
  };
  compararMesesMismoAnyo = (): boolean => {
    if (this.anchorFrom.year === this.anchorTo.year && this.anchorFrom.month <= this.anchorTo.month) return true;
    return false;
  };
  compararMesesOtroAnyo = (): boolean => {
    if (this.anchorFrom.year < this.anchorTo.year) return true;
    return false;
  };
  comprobarCambioMes = (): boolean => {
    if (this.anchorFrom.month !== this.anchorFromLoaded.month || this.anchorTo.month !== this.anchorToLoaded.month)
      return true;
    return false;
  };
  comprobarCambioAnyo = (): boolean => {
    if (this.anchorFrom.year !== this.anchorFromLoaded.year || this.anchorTo.year !== this.anchorToLoaded.year)
      return true;
    return false;
  };

  // eslint-disable-next-line complexity
  comprobarLimitesFecha = (month: number, year: number): boolean => {
    if (year === this.currentYear - 2 && month >= this.currentMonth) {
      return true;
    } else if (year === this.currentYear - 1) {
      return true;
    } else if (year === this.currentYear && month < this.currentMonth) {
      return true;
    }
    return false;
  };

  comprobarLimitesAncla = (): boolean =>
    this.comprobarLimitesFecha(this.anchorFrom.month + 1, this.anchorFrom.year) &&
    this.comprobarLimitesFecha(this.anchorTo.month + 1, this.anchorTo.year);

  comprobacionesAncla = (): boolean =>
    this.comprobarDesdeMenorHasta() && this.comprobarCambioFecha() && this.comprobarLimitesAncla();

  habilitarGuardar = () => {
    this.canSave = Boolean(this.familyCode) && this.comprobacionesAncla();
  };
}
