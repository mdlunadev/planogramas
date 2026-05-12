import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { MIconService } from '@mercadona/icons';
import { search1BoldSvg } from '@mercadona/icons/svg';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MDatepickerWeekdaysFormat, MMonthYearPickerSelection } from '@mercadona/components/datepicker';
import { CenterService } from 'app/api/services/center/center.service';
import { CenterSummaryResponse } from 'app/api/models/center.interface';
import { CalculationHistoryFilterRequest } from 'app/api/models/calculation.interface';

interface DateSelectionOption {
  date: string;
  description: string;
}

@Component({
  selector: 'app-historical-filter-form',
  templateUrl: './historical-filter-form.component.html',
  styleUrls: ['./historical-filter-form.component.scss']
})
export class HistoricalFilterFormComponent implements OnInit {
  @Output()
  filteringParams = new EventEmitter<CalculationHistoryFilterRequest>();
  isFilterBtnDisabled: boolean = true;
  userName: string | undefined;
  historicalSearchForm!: FormGroup;
  searchedCenterCode: number = 0;
  searchedCenterDescription: string = 'No hay resultados';
  calculationType = [
    { id: 0, name: 'Todos' },
    { id: 1, name: 'Salida' },
    { id: 2, name: 'Centro' }
  ];
  calculationStatus = [
    { id: -1, name: 'Todos' },
    { id: 0, name: 'No enviado' },
    { id: 1, name: 'Enviado' },
    { id: 2, name: 'Ejecutado' }
  ];
  dateFromOptions: DateSelectionOption[];
  dateToOptions: DateSelectionOption[];
  startToDate = new Date();
  startFromDate = new Date();

  //Datepicker variables
  today: Date = new Date();
  disabled: boolean = false;
  visibleDate!: Date;
  showToday: boolean = false;
  weekdayFormat: MDatepickerWeekdaysFormat = 'narrow';
  hideNavigation: boolean = false;

  //MonthYearPicker variables
  isValidPeriod: boolean = true;
  // monthYearFromSelection: MMonthYearPickerSelection = { month: 1, year: 2020 };

  constructor(
    private formBuilder: FormBuilder,
    private dialogService: MDialogService,
    private iconService: MIconService,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private centerService: CenterService
  ) {
    iconService.registerIcon(search1BoldSvg);
  }

  ngOnInit(): void {
    this.getUserName();
    this.createHistoricalSearchForm();

    this.historicalSearchForm.get('center')?.valueChanges.subscribe((selectedValue) => {
      if (selectedValue.length === 4) {
        this.getCenterInfo(Number(selectedValue));
      } else {
        this.searchedCenterCode = 0;
        this.searchedCenterDescription = 'No hay resultados';
        this.isFilterBtnDisabled = true;
      }
    });
  }

  getUserName() {
    this.authTokenService.user$.subscribe((res) => {
      const userName = res?.username || '';
      const index = userName.indexOf('\\');
      if (index !== -1) {
        this.userName = userName.substring(index + 1);
      } else {
        this.userName = userName;
      }
    });
  }

  createHistoricalSearchForm(): void {
    this.historicalSearchForm = this.formBuilder.group({
      center: [{ value: '', disabled: false }, [Validators.minLength(4), Validators.maxLength(4), Validators.required]],
      calculationType: [{ value: '', disabled: false }],
      calculationStatus: [{ value: '', disabled: false }],
      dateRangeFrom: [{ value: {}, disabled: false }],
      dateRangeTo: [{ value: {}, disabled: false }]
    });
  }

  getCenterInfo(centerCode: number) {
    const centerParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigos: [centerCode]
    };
    this.centerService.getCenterInfo(centerParams).subscribe((response: CenterSummaryResponse) => {
      if (response.datos.totalItemsCount !== 0) {
        this.searchedCenterCode = response.datos.items[0].codigo;
        this.searchedCenterDescription = response.datos.items[0].nombre;
        this.isFilterBtnDisabled = false;
      } else {
        this.searchedCenterCode = 0;
        this.searchedCenterDescription = 'No hay resultados';
        this.historicalSearchForm.controls.center.setErrors({ incorrect: true });
        this.isFilterBtnDisabled = false;
      }
    });
  }

  // eslint-disable-next-line complexity
  sendSearchParamsToHistorical() {
    const searchValues = this.historicalSearchForm.value;
    const codigoCentro = Number(searchValues.center);
    const tipoCalculo = searchValues.calculationType;
    const numEstadoEstudio = searchValues.calculationStatus;
    const fechaDesde = this.getStringDate(searchValues.dateRangeFrom, 'from');
    const fechaHasta = this.getStringDate(searchValues.dateRangeTo, 'to');
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {}
    };
    const data = Object.assign(
      {},
      codigoCentro === 0 ? null : { codigoCentro },
      tipoCalculo === '' || tipoCalculo === 0 ? null : { tipoCalculo },
      numEstadoEstudio === '' || numEstadoEstudio === -1 ? null : { numEstadoEstudio },
      fechaDesde === '' ? null : { fechaDesde },
      fechaHasta === '' ? null : { fechaHasta }
    );
    params.datos = data;
    if (this.isValidPeriod) {
      this.filteringParams.emit(params);
    } else {
      this.openErrorModal('El intervalo de fechas seleccionado no es correcto.');
    }
  }

  // eslint-disable-next-line
  monthYearSelectionChange() {
    const searchValues = this.historicalSearchForm.value;
    this.isValidPeriod = this.checkDatePeriod(searchValues.dateRangeFrom, searchValues.dateRangeTo);
  }

  daysInMonth(month: number, year: number) {
    // Use 1 for January, 2 for February, etc.
    return new Date(year, month, 0).getDate();
  }

  // eslint-disable-next-line
  getStringDate(dateSelection: MMonthYearPickerSelection, intervalType: string): string {
    let dateString;
    if (Object.keys(dateSelection).length === 0 && dateSelection.constructor === Object) {
      dateString = '';
    } else {
      const monthNumber = dateSelection.month + 1;
      const month = monthNumber < 10 ? `0${monthNumber}` : monthNumber;
      const year = dateSelection.year;
      const day = intervalType === 'from' ? '01' : this.daysInMonth(monthNumber, year);
      dateString = `${year}-${month}-${day}`;
    }
    return dateString;
  }

  // eslint-disable-next-line
  checkDatePeriod(from: MMonthYearPickerSelection, to: MMonthYearPickerSelection): boolean {
    let fromDate;
    let isValidPeriod = true;
    if (Object.keys(from).length === 0 && from.constructor === Object) {
      fromDate = '';
    } else {
      fromDate = new Date(from.year, from.month);
    }
    let toDate;
    if (Object.keys(to).length === 0 && to.constructor === Object) {
      toDate = '';
    } else {
      toDate = new Date(to.year, to.month);
    }
    if (fromDate !== '' && toDate !== '') {
      isValidPeriod = toDate < fromDate ? false : true;
    }
    return isValidPeriod;
  }

  openErrorModal(messageString: string) {
    const dialogConfirmDialogData: MDialogAlertData = {
      message: messageString,
      infoLabel: 'Atención',
      buttonLabel: 'Aceptar'
    };
    this.dialogService.openAlert(dialogConfirmDialogData);
  }
}
