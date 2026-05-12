import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { MTranslateService } from '@mercadona/core/translate';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MIconService } from '@mercadona/icons';
import { search1BoldSvg, removeBoldSvg } from '@mercadona/icons/svg';
import { CenterService } from 'app/api/services/center/center.service';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';
import { CenterSummaryResponse } from 'app/api/models/center.interface';
import { SalesDetailRequestParams } from 'app/api/models/sales.interface';
import { MSnackbarService } from '@mercadona/components/snackbar';

interface DateSelectionOption {
  date: string;
  description: string;
}

@Component({
  selector: 'app-sales-detail-search',
  templateUrl: './sales-detail-search.component.html',
  styleUrls: ['./sales-detail-search.component.scss']
})
export class SalesDetailSearchComponent implements OnInit {
  salesDetailSearchForm!: FormGroup;
  userName: string;

  @Output()
  selectedCenterInfo = new EventEmitter<string>();

  @Output()
  visualizeData = new EventEmitter<SalesDetailRequestParams>();

  searchedCenterCode: number = 0;

  detailType = [
    { id: 1, name: 'Salida' },
    { id: 2, name: 'Centro' }
  ];

  centerSelectedDescription: string = 'No hay resultados';

  dateFromOptions: DateSelectionOption[];
  dateToOptions: DateSelectionOption[];
  startToDate = new Date();
  startFromDate = new Date();
  endFromDate = new Date();
  endToDate = new Date();
  referenceEndAnchor = new Date();

  constructor(
    private formBuilder: FormBuilder,
    private dialogService: MDialogService,
    private iconService: MIconService,
    private authService: AuthenticationService,
    private authTokenService: MAuthTokenService,
    protected translateService: MTranslateService,
    protected mSnackbarService: MSnackbarService,
    private centerService: CenterService
  ) {
    iconService.registerIcon(search1BoldSvg, removeBoldSvg);
  }

  ngOnInit() {
    this.getUserName();
    this.setInitStateDateCombos();
    this.createSearchForm();

    this.salesDetailSearchForm.get('center')?.valueChanges.subscribe((selectedValue) => {
      if (selectedValue.length === 4) {
        this.getCenterInfo(Number(selectedValue));
      } else {
        this.searchedCenterCode = 0;
        this.centerSelectedDescription = 'No hay resultados';
      }
    });

    this.salesDetailSearchForm.get('from')?.valueChanges.subscribe((selectedValue) => {
      const dateParts = selectedValue.split('-');
      const dateFrom = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
      dateFrom.setMonth(dateFrom.getMonth() + 1, 1);
      const dateTo = new Date();
      dateTo.setMonth(dateTo.getMonth() - 1, 1);
      this.dateToOptions = this.createSelectOptions(dateFrom, dateTo);
    });

    this.salesDetailSearchForm.get('to')?.valueChanges.subscribe((selectedValue) => {
      const dateParts = selectedValue.split('-');
      const dateTo = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
      const dateFrom = new Date();
      dateFrom.setMonth(dateFrom.getMonth() - 24, 1);
      this.dateFromOptions = this.createSelectOptions(dateFrom, dateTo);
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

  createSearchForm(): void {
    const dateFrom = new Date();
    dateFrom.setMonth(dateFrom.getMonth() - 12, 1);
    const dateFromString = this.formatDate(dateFrom);
    const dateTo = new Date();
    dateTo.setMonth(dateTo.getMonth() - 1, 1);
    const dateToString = this.formatDate(dateTo);

    this.salesDetailSearchForm = this.formBuilder.group({
      center: [{ value: '', disabled: false }, [Validators.required, Validators.minLength(4), Validators.maxLength(4)]],
      detailType: [{ value: 2, disabled: false }, [Validators.required]],
      from: [dateFromString, [Validators.required]],
      to: [dateToString, [Validators.required]]
    });
  }

  setInitStateDateCombos(): void {
    this.startToDate.setMonth(this.startToDate.getMonth() - 13, 1);
    this.startFromDate.setMonth(this.startFromDate.getMonth() - 24, 1);
    const endFromDate = new Date();
    endFromDate.setMonth(endFromDate.getMonth() - 2, 1);
    const endToDate = new Date();
    endToDate.setMonth(endToDate.getMonth() - 1, 1);
    this.dateFromOptions = this.createSelectOptions(this.startFromDate, endFromDate);
    this.dateToOptions = this.createSelectOptions(this.startToDate, endToDate);
  }

  getCenterInfo(centerCode: number) {
    const centerParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigos: [centerCode]
    };
    // eslint-disable-next-line
    this.centerService.getCenterInfo(centerParams).subscribe((response: CenterSummaryResponse) => {
      if (response.datos.totalItemsCount !== 0) {
        this.searchedCenterCode = response.datos.items[0].codigo;
        this.centerSelectedDescription = response.datos.items[0].nombre;
        const centerTitle = `${response.datos.items[0].codigo} - ${response.datos.items[0].nombre}`;
        this.selectedCenterInfo.emit(centerTitle);
      } else {
        this.searchedCenterCode = 0;
        this.selectedCenterInfo.emit('');
        this.centerSelectedDescription = 'No hay resultados';
        this.salesDetailSearchForm.controls.center.setErrors({ incorrect: true });
      }
    });
  }

  getFormData(): SalesDetailRequestParams {
    const searchValues = this.salesDetailSearchForm.value;
    const period = this.getPeriodDates(searchValues.from, searchValues.to);

    const centerCode = Number(searchValues.center);
    const localeCode = this.translateService.getActiveLocale().replace('-', '_');
    const data: SalesDetailRequestParams = {
      input: {
        locale: localeCode,
        codigoUsuarioCreacion: this.userName,
        datos: {
          codigoCentro: centerCode,
          fechaDesde: searchValues.from,
          fechaHasta: searchValues.to,
          tipoEstudio: searchValues.detailType
        }
      },
      fechas: period
    };
    return data;
  }

  getPeriodDates(dateFrom: string, dateTo: string): string[] {
    const period: string[] = [];
    const stringDateFrom = new Date(dateFrom);
    const stringDateTo = new Date(dateTo);
    const referenceDate = new Date(stringDateFrom.getFullYear(), stringDateFrom.getMonth(), 1);
    const endDate = new Date(stringDateTo.getFullYear(), stringDateTo.getMonth(), 1);
    while (referenceDate <= endDate) {
      period.push(this.formatDate(referenceDate));
      referenceDate.setMonth(referenceDate.getMonth() + 1);
    }
    return period;
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    const monthNumber = d.getMonth() + 1;
    let monthString = monthNumber.toString();
    let day = d.getDate().toString();
    const year = d.getFullYear().toString();
    if (monthString.length < 2) monthString = '0' + monthString;
    if (day.length < 2) day = '0' + day;
    return `${year}-${monthString}-${day}`;
  }

  //jab
  openErrorModal(messageString: string) {
    const dialogConfirmDialogData: MDialogAlertData = {
      message: messageString,
      infoLabel: 'Atención',
      buttonLabel: 'Aceptar'
    };
    this.dialogService.openAlert(dialogConfirmDialogData);
  }

  visualizeDataEmit() {
    //jab
    if (this.salesDetailSearchForm.get('to')?.value < this.salesDetailSearchForm.get('from')?.value) {
      this.openErrorModal('La selección de fechas introducida es incoherente');
    } else {
      if (this.salesDetailSearchForm.valid) {
        this.visualizeData.emit(this.getFormData());
      }
    }
  }

  createSelectOptions(startDate: Date, endDate: Date) {
    const monthNames = [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre'
    ];
    const resultList = [];
    const initialDate = startDate;
    while (initialDate < endDate) {
      const descriptionDate = monthNames[startDate.getMonth()] + ' ' + startDate.getFullYear();
      const dateString = this.formatDate(startDate);
      resultList.push({
        date: dateString,
        description: descriptionDate
      });
      initialDate.setMonth(initialDate.getMonth() + 1);
    }
    return resultList.reverse();
  }

  // eslint-disable-next-line
  onEnter(event: any) {
    const centerCode = this.salesDetailSearchForm.get('center')?.value;
    this.getCenterInfo(Number(centerCode));
  }
}
