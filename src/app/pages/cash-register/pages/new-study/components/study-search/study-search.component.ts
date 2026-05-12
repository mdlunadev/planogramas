import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MIconService } from '@mercadona/icons';
import { removeBoldSvg, search1BoldSvg } from '@mercadona/icons/svg';
import { CalculationPreviousRequest, CalculationRequestParams } from 'app/api/models/calculation.interface';
import { CenterStructure, CenterSummaryResponse } from 'app/api/models/center.interface';
import { CloseCenter, CloseCenterRequest, CloseCenterSummaryResponse } from 'app/api/models/close-center.interface';
import { CenterService } from 'app/api/services/center/center.service';
import { CloseCentersService } from 'app/api/services/close-centers/close-centers.service';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';
import { MassCalculationModalComponent } from 'app/pages/cash-register/pages/new-study/modals/mass-calculation-modal/mass-calculation-modal.component';
import { CloseNoticeModalComponent } from './../../modals/close-notice-modal/close-notice-modal.component';

interface DateSelectionOption {
  date: string;
  description: string;
}

@Component({
  selector: 'app-study-search',
  templateUrl: './study-search.component.html',
  styleUrls: ['./study-search.component.scss']
})
export class StudySearchComponent implements OnInit, OnChanges {
  studySearchForm!: FormGroup;
  userName: string | undefined;
  loggedUserName?: string;

  @Input()
  previousCalculationParams: CalculationPreviousRequest;
  @Output()
  calculationTypeChanged = new EventEmitter<number>();
  @Output()
  calculationRequestCode = new EventEmitter<number>();
  @Output()
  selectedCenterInfo = new EventEmitter<CenterStructure>();
  @Output()
  onSearchPreviousCalculation = new EventEmitter<CenterStructure>();
  @Output()
  emitirRefreshMasivePetition = new EventEmitter();

  anchorSelection = true;
  calculateButtonDisabled = false;
  searchedCenterCode: number = 0;

  calculationType = [
    { id: 1, name: 'Salida' },
    { id: 2, name: 'Centro' }
  ];

  formSelection: CalculationRequestParams;
  closeCenters: CloseCenter[] = [];
  centerSelectedDescription: string = 'No hay resultados';
  bestSellingDays = [10, 25, 50];
  dateSelectionOptions: DateSelectionOption[];
  dateFromOptions: DateSelectionOption[];
  dateToOptions: DateSelectionOption[];
  startToDate = new Date();
  startFromDate = new Date();
  startSelectionDate = new Date();
  referenceEndAnchor = new Date();
  defaultFromDate: string;
  defaultToDate: string;
  defaultSelectionType: string | undefined = 'A';
  defaultCalculationType: number = 1;
  defaultBestSellingDays: number = 10;
  defaultDates: string[];
  filteredSimpleOptions!: string[];
  isOpenPanelAuto = true;
  disabledCalculate = true;
  refreshMasivePetition: boolean;

  public isEmptyVar: boolean = true;

  constructor(
    private formBuilder: FormBuilder,
    private dialogService: MDialogService,
    private iconService: MIconService,
    private authService: AuthenticationService,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private centerService: CenterService,
    private closeCentersService: CloseCentersService
  ) {
    iconService.registerIcon(search1BoldSvg, removeBoldSvg);
  }

  ngOnInit() {
    this.getUserName();
    this.setInitStateDateCombos();
    this.createStudySearchForm();

    this.studySearchForm.valueChanges.subscribe((value) => {
      this.isEmptyVar = !value.center;
    });

    this.studySearchForm.get('center')?.valueChanges.subscribe((selectedValue) => {
      if (selectedValue.length === 4) {
        this.getCenterInfo(Number(selectedValue));
      } else {
        this.searchedCenterCode = 0;
        this.centerSelectedDescription = 'No hay resultados';
      }
    });

    this.studySearchForm.get('selectionType')?.valueChanges.subscribe((selectedValue) => {
      if (selectedValue === 'A') {
        this.anchorSelection = true;
      } else {
        this.anchorSelection = false;
        if (this.studySearchForm.get('dates')?.value !== null) {
          this.calculateButtonDisabled = false;
        } else {
          this.calculateButtonDisabled = true;
        }
      }
    });

    this.studySearchForm.get('calculationType')?.valueChanges.subscribe((selectedValue) => {
      this.calculationTypeChanged.emit(selectedValue);
    });

    this.studySearchForm.get('from')?.valueChanges.subscribe((selectedValue) => {
      const dateParts = selectedValue.split('-');
      const dateFrom = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
      dateFrom.setMonth(dateFrom.getMonth() + 1, 1);
      const dateTo = new Date();
      dateTo.setMonth(dateTo.getMonth() - 1, 1);
      this.dateToOptions = this.createSelectOptions(dateFrom, dateTo);
    });

    this.studySearchForm.get('to')?.valueChanges.subscribe((selectedValue) => {
      const dateParts = selectedValue.split('-');
      const dateTo = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
      const dateFrom = new Date();
      dateFrom.setMonth(dateFrom.getMonth() - 24, 1);
      this.dateFromOptions = this.createSelectOptions(dateFrom, dateTo);
    });

    this.studySearchForm.get('increase')?.valueChanges.subscribe(() => {
      if (this.studySearchForm.controls.increase.valid) {
        this.calculateButtonDisabled = false;
      } else {
        this.calculateButtonDisabled = true;
      }
    });

    this.studySearchForm.get('dates')?.valueChanges.subscribe(() => {
      if (this.studySearchForm.controls.dates.valid) {
        this.calculateButtonDisabled = false;
      } else {
        this.calculateButtonDisabled = true;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.previousCalculationParams.currentValue !== undefined) {
      const inputCenterValue = this.studySearchForm.controls.center.value;
      if (inputCenterValue === '') {
        this.studySearchForm.controls.center.setValue(this.previousCalculationParams.codigoCentro);
        this.getCenterInfo(Number(this.previousCalculationParams.codigoCentro));
      }
      this.setPreviousCalculationRequestParams();
    }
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

  createStudySearchForm(): void {
    const dateFrom = new Date();
    dateFrom.setMonth(dateFrom.getMonth() - 12, 1);
    const dateFromString = this.formatDate(dateFrom);
    const dateTo = new Date();
    dateTo.setMonth(dateTo.getMonth() - 1, 1);
    const dateToString = this.formatDate(dateTo);

    this.studySearchForm = this.formBuilder.group({
      selectionType: [{ value: this.defaultSelectionType, disabled: false }, [Validators.required]],
      center: [{ value: '', disabled: false }, [Validators.minLength(4), Validators.maxLength(4)]],
      calculationType: [{ value: this.defaultCalculationType, disabled: false }, [Validators.required]],
      bestSellingDays: [{ value: this.defaultBestSellingDays, disabled: false }, [Validators.required]],
      increase: [
        { value: '', disabled: false },
        [Validators.min(0), Validators.max(999.99), Validators.pattern(/^[0-9]+([,.][0-9]+)?$/)]
      ],
      from: [dateFromString, [Validators.required]],
      to: [dateToString, [Validators.required]],
      dates: [{ value: null, disabled: false }, [Validators.required]]
    });
  }

  setPreviousCalculationRequestParams() {
    this.studySearchForm.controls.selectionType.setValue(this.previousCalculationParams.marcaFechas);
    this.studySearchForm.controls.calculationType.setValue(this.previousCalculationParams.tipoCalculo);
    this.studySearchForm.controls.bestSellingDays.setValue(this.previousCalculationParams.diasMasVenta);
    this.studySearchForm.controls.increase.setValue(this.previousCalculationParams.variacion);
    if (this.previousCalculationParams.marcaFechas === 'P') {
      this.studySearchForm.controls.dates.setValue(this.previousCalculationParams.fechas);
    } else {
      if (this.previousCalculationParams.fechas !== undefined) {
        const datesNumber = this.previousCalculationParams.fechas.length;
        this.studySearchForm.controls.from.setValue(this.previousCalculationParams.fechas[0]);
        this.studySearchForm.controls.to.setValue(this.previousCalculationParams.fechas[datesNumber - 1]);
      }
    }
  }

  setInitStateDateCombos(): void {
    this.startToDate.setMonth(this.startToDate.getMonth() - 13, 1);
    this.startSelectionDate.setMonth(this.startSelectionDate.getMonth() - 24, 1);
    this.startFromDate.setMonth(this.startFromDate.getMonth() - 24, 1);
    const endFromDate = new Date();
    endFromDate.setMonth(endFromDate.getMonth() - 2, 1);
    const endToDate = new Date();
    endToDate.setMonth(endToDate.getMonth() - 1, 1);
    const endSelectionDate = new Date();
    this.dateSelectionOptions = this.createSelectOptions(this.startSelectionDate, endSelectionDate);
    this.dateFromOptions = this.createSelectOptions(this.startFromDate, endFromDate);
    this.dateToOptions = this.createSelectOptions(this.startToDate, endToDate);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  changePanel(event: any) {
    // eslint-disable-next-line no-console
    console.log(event);
  }

  resetForm() {
    this.studySearchForm.get('center')?.setValue('');
    this.filteredSimpleOptions = [];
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
        const centerInfo = {
          codigo: this.searchedCenterCode,
          nombre: this.centerSelectedDescription
        };
        this.selectedCenterInfo.emit(centerInfo);
        if (this.studySearchForm.controls.increase.valid) {
          this.calculateButtonDisabled = false;
        } else {
          this.calculateButtonDisabled = true;
        }
      } else {
        const centerInfo = {
          codigo: 0,
          nombre: ''
        };
        this.searchedCenterCode = 0;
        this.selectedCenterInfo.emit(centerInfo);
        this.centerSelectedDescription = 'No hay resultados';
        this.studySearchForm.controls.center.setErrors({ incorrect: true });
        this.calculateButtonDisabled = true;
      }
    });
  }

  getFormData() {
    const searchValues = this.studySearchForm.value;
    let period;
    // let variation;
    if (searchValues.selectionType === 'A') {
      period = this.getPeriodDates(searchValues.from, searchValues.to);
    } else {
      period = searchValues.dates;
    }
    const variation = Number(searchValues.increase.toString().replace(',', '.'));
    const centerCode = Number(searchValues.center);
    const localeCode = this.translateService.getActiveLocale().replace('-', '_');
    const data = {
      locale: localeCode,
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCentro: centerCode,
        tipoCalculo: searchValues.calculationType,
        diasMasVenta: searchValues.bestSellingDays,
        marcaFechas: searchValues.selectionType,
        variacion: variation,
        fechas: period
      }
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

  getCloseCentersRequestParams(): CloseCenterRequest {
    const searchValues = this.studySearchForm.value;
    let period;
    if (searchValues.selectionType === 'A') {
      period = this.getPeriodDates(searchValues.from, searchValues.to);
    } else {
      period = searchValues.dates;
    }
    const centerCode = Number(searchValues.center);
    const localeCode = this.translateService.getActiveLocale().replace('-', '_');
    const data = {
      locale: localeCode,
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCentroCalculo: centerCode,
        diasMasVenta: searchValues.bestSellingDays,
        fechas: period,
        marcaFechas: searchValues.selectionType
      }
    };
    return data;
  }

  getCloseCenters(template: TemplateRef<CloseNoticeModalComponent>) {
    const params = this.getCloseCentersRequestParams();

    this.closeCentersService.getCloseCenters(params).subscribe(
      (response: CloseCenterSummaryResponse) => {
        this.closeCenters = response.datos.centrosCercanos;
        if (this.closeCenters.length !== 0) {
          this.closeCenters.forEach((item) => {
            if (item.marcaSeleccionado === 1) {
              item.isSelected = true;
            } else {
              item.isSelected = false;
            }
          });
        }
        this.openTemplatesDialog(template);
      },
      (err) => {
        // eslint-disable-next-line no-prototype-builtins
        if (err.hasOwnProperty('error')) {
          this.openErrorModal(err.error.error.detalles[0]);
        } else {
          this.openErrorModal('Se ha producido un error en la obtención de los Centros Cercanos');
        }
      }
    );
  }

  openErrorModal(messageString: string) {
    const dialogConfirmDialogData: MDialogAlertData = {
      message: messageString,
      infoLabel: 'Atención',
      buttonLabel: 'Aceptar'
    };
    this.dialogService.openAlert(dialogConfirmDialogData);
  }

  onOpenCloseCentersModal(template: TemplateRef<CloseNoticeModalComponent>) {
    const searchValues = this.studySearchForm.value;
    const codigoCentro = Number(searchValues.center);
    this.formSelection = this.getFormData();
    if (codigoCentro !== 0) {
      this.getCloseCenters(template);
    } else {
      this.openMassCalculationModal();
    }
  }

  openTemplatesDialog(template: TemplateRef<CloseNoticeModalComponent>) {
    this.dialogService.open(template, {
      width: '100%',
      height: 'auto',
      minWidth: 600,
      maxWidth: 877
    });
  }

  openMassCalculationModal() {
    const params = this.getFormData();
    const modalConfig = {
      data: params
    };
    const ref = this.dialogService.open(MassCalculationModalComponent, modalConfig);
    ref.afterClosed().subscribe((event) => {
      if (event) {
        this.emitirRefreshMasivePetition.emit();
      }
    });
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

  setCalculationRequestCode(code: number) {
    this.calculationRequestCode.emit(code);
  }

  onRequestPreviousStudy() {
    if (this.searchedCenterCode !== 0) {
      const centerInfo = {
        codigo: this.searchedCenterCode,
        nombre: this.centerSelectedDescription
      };
      this.onSearchPreviousCalculation.emit(centerInfo);
    }
  }
}
