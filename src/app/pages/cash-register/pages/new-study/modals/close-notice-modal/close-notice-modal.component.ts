import {
  Component,
  OnInit,
  AfterViewInit,
  ViewChild,
  Input,
  EventEmitter,
  Output,
  ElementRef,
  ChangeDetectorRef
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MIconService } from '@mercadona/icons';
import { alertTriangleSvg } from '@mercadona/icons/svg';
import { MDialogRef } from '@mercadona/components/dialog';
import { MPaginatorComponent } from '@mercadona/components/paginator';
import { MTableVirtualScrollDataSource } from '@mercadona/components/table';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { CalculationRequestParams, CalculationResponse } from 'app/api/models/calculation.interface';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { CloseCentersService } from 'app/api/services/close-centers/close-centers.service';
import { CenterService } from 'app/api/services/center/center.service';
import { CenterSummaryResponse } from 'app/api/models/center.interface';
import { CloseCenter, CloseCenterSummaryResponse, CloseCenterRequest } from 'app/api/models/close-center.interface';
import { NewStudySharedDirective } from '../../new-study-shared';
import { MTranslateService } from '@mercadona/core/translate';

@Component({
  selector: 'app-close-notice-modal',
  templateUrl: './close-notice-modal.component.html',
  styleUrls: ['./close-notice-modal.component.scss']
})
export class CloseNoticeModalComponent extends NewStudySharedDirective implements OnInit, AfterViewInit {
  @Input() calculationRequestParams: CalculationRequestParams;
  @Input() closeCenters: CloseCenter[] = [];
  @Input() modalRef: MDialogRef<CloseNoticeModalComponent>;
  @Output() calculationRequestCodeEmitted = new EventEmitter<number>();

  centerSearchForm!: FormGroup;
  centerSelectedCode: number = 0;
  centerSelectedDescription: string = 'No hay resultados';
  isAllItemsSelected = false;
  selectedItemsCount = 0;
  allChildsChecked: boolean;

  displayedColumns: string[] = ['selectable', 'center', 'saleCondition', 'closingDate', 'openingDate', 'distance'];
  dataSource: MTableVirtualScrollDataSource<CloseCenter>;
  @ViewChild(MPaginatorComponent) paginatorComponent!: MPaginatorComponent;
  @ViewChild('tableContentCloseNotice') myIdentifier: ElementRef;

  constructor(
    private iconService: MIconService,
    private calculationService: CalculationService,
    private closeCentersService: CloseCentersService,
    private mSnackbarService: MSnackbarService,
    private changeDetectorRef: ChangeDetectorRef,
    private mTranslateService: MTranslateService,
    private centerService: CenterService,
    private formBuilder: FormBuilder
  ) {
    super();
    iconService.registerIcon(alertTriangleSvg);
  }

  ngOnInit() {
    this.createCenterSearchForm();
    this.dataSource = new MTableVirtualScrollDataSource(this.closeCenters);
    this.centerSearchForm.get('center')?.valueChanges.subscribe((selectedValue) => {
      if (selectedValue.length === 4) {
        this.getCenterInfo(Number(selectedValue));
      } else {
        this.centerSelectedCode = 0;
        this.centerSelectedDescription = 'No hay resultados';
      }
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginatorComponent;
    this.changeDetectorRef.detectChanges();
  }

  createCenterSearchForm(): void {
    this.centerSearchForm = this.formBuilder.group({
      center: [{ value: '', disabled: false }, [Validators.required, Validators.minLength(4), Validators.maxLength(4)]]
    });
  }

  itemSelected(value: boolean, item: CloseCenter): void {
    item.isSelected = value;
    this.checkChildValue();
    this.checkIfSomeItemIsSelected();
  }

  setAllValues(value: boolean): void {
    this.isAllItemsSelected = value;
    this.dataSource.data.forEach((child) => (child.isSelected = value));
    this.checkIfSomeItemIsSelected();
  }

  allChildrenChecked(): void {
    if (this.dataSource.data === null) {
      this.allChildsChecked = false;
    }
    this.selectedItemsCount = this.dataSource.data.filter((child) => child.isSelected).length;
    if (this.selectedItemsCount > 0) {
      this.allChildsChecked = true;
    }
  }

  checkChildValue(): void {
    this.isAllItemsSelected =
      !(this.dataSource.data === null || this.dataSource.data === undefined) &&
      this.dataSource.data.every((item) => item.isSelected);
  }

  checkIfSomeItemIsSelected(): void {
    this.selectedItemsCount = this.dataSource.data.filter((child) => child.isSelected).length;
  }

  close(): void {
    this.modalRef.close();
  }

  showMessage(messageType: string, messageText: string) {
    const options: MSnackbarConfig = {
      message: messageText,
      action: 'Cerrar',
      duration: 4000
    };
    this.mSnackbarService.create(options);
  }

  addSelectedCentersToRequestParams(): void {
    if (this.closeCenters) {
      const closeCentersSelected: CloseCenter[] = [];
      this.closeCenters.forEach((item) => {
        if (item.porcAfeccion === null) {
          item.porcAfeccion = 0;
        }
        if (item.isSelected === true) {
          item.marcaSeleccionado = 1;
        } else {
          item.marcaSeleccionado = 0;
        }
        closeCentersSelected.push(item);
      });
      closeCentersSelected.forEach((center) => delete center.isSelected);
      this.calculationRequestParams.datos.centrosExcep = closeCentersSelected;
    }
    this.postCalculationRequest(this.calculationRequestParams);
  }

  postCalculationRequest(requestParams: CalculationRequestParams) {
    this.calculationService.postCalculationRequest(requestParams).subscribe(
      (resp: CalculationResponse) => {
        const calculationRequestCode = resp.datos.codigoPeticion;
        this.calculationRequestCodeEmitted.emit(calculationRequestCode);
        this.close();
      },
      (err) => {
        this.showMessage('Error:', `Error ${err.status}. ${err.statusText}`);
      }
    );
  }

  onSearchCenter() {
    if (this.centerSelectedCode !== 0) {
      const centerFinded = this.checkCloseCenterList(this.centerSelectedCode);
      if (centerFinded === 1) {
        this.centerSelectedDescription = 'Centro ya incluido';
        this.centerSearchForm.controls.center.setErrors({ incorrect: true });
      } else {
        const params = this.getCloseCenterRequestParams(this.centerSelectedCode);
        this.getCloseCenter(params);
      }
    }
  }

  checkCloseCenterList(centerCode: number): number {
    const closeCenterFinded = this.closeCenters.filter((o) => o.codigoCentro === centerCode);
    return closeCenterFinded.length;
  }

  getCenterInfo(centerCode: number) {
    const centerParams = {
      locale: 'es-ES',
      codigos: [centerCode]
    };
    this.centerService.getCenterInfo(centerParams).subscribe((response: CenterSummaryResponse) => {
      if (response.datos.totalItemsCount !== 0) {
        this.centerSelectedCode = response.datos.items[0].codigo;
        this.centerSelectedDescription = response.datos.items[0].nombre;
      } else {
        this.centerSelectedCode = 0;
        this.centerSelectedDescription = 'No hay resultados';
        this.centerSearchForm.controls.center.setErrors({ incorrect: true });
      }
    });
  }

  getCloseCenterRequestParams(closeCenterCode: number): CloseCenterRequest {
    const params = {
      locale: this.calculationRequestParams.locale,
      codigoUsuarioCreacion: this.calculationRequestParams.codigoUsuarioCreacion,
      datos: {
        codigoCentroCalculo: this.calculationRequestParams.datos.codigoCentro,
        fechas: this.calculationRequestParams.datos.fechas,
        diasMasVenta: this.calculationRequestParams.datos.diasMasVenta,
        codigoCentroCercano: closeCenterCode
      }
    };
    return params;
  }

  addCloseCenter(closeCenter: CloseCenter) {
    if (closeCenter.marcaSeleccionado === 1) {
      closeCenter.isSelected = true;
    } else {
      closeCenter.isSelected = false;
    }
    this.closeCenters.push(closeCenter);
    this.dataSource = new MTableVirtualScrollDataSource(this.closeCenters);
  }

  getCloseCenter(closeCenterParams: CloseCenterRequest) {
    this.closeCentersService.getCloseCenters(closeCenterParams).subscribe(
      (response: CloseCenterSummaryResponse) => {
        const closeCenter = response.datos.centrosCercanos[0];
        if (closeCenter.tipoCierre !== '3') {
          this.addCloseCenter(closeCenter);
        } else {
          this.centerSelectedDescription = 'El centro no afecta';
          this.centerSearchForm.controls.center.setErrors({ incorrect: true });
        }
      },
      // eslint-disable-next-line
      (err) => {
        // eslint-disable-next-line no-prototype-builtins
        // if (err.hasOwnProperty('error')) {
        //   this.openErrorModal(err.error.error.detalles[0]);
        // } else {
        //   this.openErrorModal('Se ha producido un error en la obtención de los Centros Cercanos');
        // }
      }
    );
  }
}
