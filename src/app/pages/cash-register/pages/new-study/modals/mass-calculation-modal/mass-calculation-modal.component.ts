import { Component, Inject, OnInit, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { M_DIALOG_REF, M_DIALOG_DATA, MDialogRef } from '@mercadona/components/dialog';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MIconService } from '@mercadona/icons';
import { removeBoldSvg, addBoldSvg, arrowDown1BoldSvg, arrowUp1BoldSvg } from '@mercadona/icons/svg';
import { CenterService } from 'app/api/services/center/center.service';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { CenterSummaryResponse, Center } from 'app/api/models/center.interface';
import {
  CalculationRequestParams,
  MassCalculationRequestParams,
  CalculationResponse
} from 'app/api/models/calculation.interface';

@Component({
  selector: 'app-mass-calculation-modal',
  templateUrl: './mass-calculation-modal.component.html',
  styleUrls: ['./mass-calculation-modal.component.scss']
})
export class MassCalculationModalComponent implements OnInit {
  @Output() massCalculationCodeEmitted = new EventEmitter<number>();
  massCalculationSelectionForm: FormGroup;
  searchCenterForm: FormGroup;
  addCentersForm: FormGroup;
  isCentersSelectionActive: boolean = false;
  modalState: number = 1;
  isFilteringCenters: boolean = false;
  isCalculationBtnDisabled: boolean = false;
  isAddCentersTextAreaOpened: boolean = false;
  addCentersBtnText: string = 'Añadir centros';
  defaultMassCalculationType: string = '1';
  allCentersList: Center[];
  referenceCentersToAdd: Center[] = [];
  referenceCentersAdded: Center[] = [];
  centersToAdd: Center[] = [];
  centersAdded: Center[] = [];

  constructor(
    @Inject(M_DIALOG_REF) public ref: MDialogRef<MassCalculationModalComponent>,
    @Inject(M_DIALOG_DATA) public data: CalculationRequestParams,
    private iconService: MIconService,
    private fb: FormBuilder,
    private centerService: CenterService,
    private calculationService: CalculationService,
    private mSnackbarService: MSnackbarService
  ) {
    iconService.registerIcon(removeBoldSvg, addBoldSvg, arrowDown1BoldSvg, arrowUp1BoldSvg);
    this.getAllCentersInfo();
  }

  ngOnInit() {
    this.createMassCalculationSelectionForm();
    this.createCenterSearchForm();
    this.createAddCentersForm();

    this.massCalculationSelectionForm.get('massCalculationType')?.valueChanges.subscribe((selectedValue) => {
      if (selectedValue === '1') {
        this.modalState = 1;
        this.isCentersSelectionActive = false;
        this.isCalculationBtnDisabled = false;
      } else {
        this.modalState = 2;
        this.isCentersSelectionActive = true;
        if (this.centersAdded.length !== 0) {
          this.isCalculationBtnDisabled = false;
        } else {
          this.isCalculationBtnDisabled = true;
        }
      }
    });

    this.searchCenterForm.get('center')?.valueChanges.subscribe((selectedValue) => {
      this.filterCentersByCodeAndDesc(selectedValue);
    });
  }

  createMassCalculationSelectionForm(): void {
    this.massCalculationSelectionForm = this.fb.group({
      massCalculationType: [{ value: this.defaultMassCalculationType, disabled: false }, [Validators.required]]
    });
  }

  createCenterSearchForm(): void {
    this.searchCenterForm = this.fb.group({
      center: [{ value: '', disabled: false }, [Validators.maxLength(30)]]
    });
  }

  createAddCentersForm(): void {
    this.addCentersForm = this.fb.group({
      centers: [{ value: '', disabled: false }, [Validators.maxLength(3000)]]
    });
  }

  getAllCentersInfo() {
    const centerParams = {
      locale: 'es-ES'
    };

    this.centerService.getCenterInfo(centerParams).subscribe((response: CenterSummaryResponse) => {
      this.allCentersList = this.sortCentersByCode(response.datos.items);
      this.centersToAdd = this.sortCentersByCode(response.datos.items);
      this.referenceCentersToAdd = this.sortCentersByCode(response.datos.items);
      this.referenceCentersAdded = [];
    });
  }

  onAddCenterToMassCalculation(value: boolean, center: Center) {
    if (value === true) {
      this.addCenterToMassCalculation(center);
    }
  }

  onDeleteCenterFromMassCalculation(value: boolean, center: Center) {
    if (value === false) {
      this.deleteCenterFromMassCalculation(center);
    }
  }

  addCenterToMassCalculation(centerChecked: Center) {
    const indexFound = this.centersToAdd.findIndex((center) => center.codigo === centerChecked.codigo);
    setTimeout(() => {
      const newData = [...this.centersToAdd.slice(0, indexFound), ...this.centersToAdd.slice(indexFound + 1)];
      this.centersToAdd = newData;
      const idxInReference = this.referenceCentersToAdd.findIndex((center) => center.codigo === centerChecked.codigo);
      this.referenceCentersToAdd.splice(idxInReference, 1);
    }, 120);
    centerChecked.selected = true;
    const newList = [...this.centersAdded];
    newList.push(centerChecked);
    this.centersAdded = this.sortCentersByCode(newList);
    this.isCalculationBtnDisabled = false;
  }

  deleteCenterFromMassCalculation(centerUnchecked: Center) {
    this.centersToAdd = this.referenceCentersToAdd;
    const indexFound = this.centersAdded.findIndex((center) => center.codigo === centerUnchecked.codigo);
    setTimeout(() => {
      const newData = [...this.centersAdded.slice(0, indexFound), ...this.centersAdded.slice(indexFound + 1)];
      this.centersAdded = newData;
    }, 120);
    centerUnchecked.selected = false;
    const newList = [...this.centersToAdd];
    newList.push(centerUnchecked);
    this.centersToAdd = this.sortCentersByCode(newList);
    this.referenceCentersToAdd = this.sortCentersByCode(newList);
    //Empty center search after update lists
    this.searchCenterForm.controls.center.setValue('');
  }

  deleteAllCentersFromMassCalculation(value: boolean) {
    if (value === false) {
      const centersToAddCopy = [...this.centersToAdd];
      this.centersAdded.forEach((center) => {
        const centerToDelete = center;
        centerToDelete.selected = false;
        centersToAddCopy.push(centerToDelete);
      });
      this.centersToAdd = this.sortCentersByCode(centersToAddCopy);
      this.centersAdded = [];
      this.referenceCentersAdded = [];
      this.isCalculationBtnDisabled = true;
    }
  }

  addAllCentersToMassCalculation(value: boolean) {
    if (value === true) {
      const centersAddedCopy = [...this.centersAdded];
      this.centersToAdd.forEach((center) => {
        const centerToAdd = center;
        centerToAdd.selected = true;
        centersAddedCopy.push(centerToAdd);
      });
      this.centersAdded = this.sortCentersByCode(centersAddedCopy);
      this.referenceCentersToAdd = [];
      this.centersToAdd = [];
      this.isCalculationBtnDisabled = false;
    }
  }

  sortCentersByCode(centers: Center[]): Center[] {
    return centers.sort((a, b) => a.codigo - b.codigo);
  }

  filterCentersByCodeAndDesc(search: string) {
    const centers = [...this.referenceCentersToAdd];
    if (search !== '') {
      this.isFilteringCenters = true;
      const filterResults = centers.filter(
        (center) =>
          center.codigo.toString().includes(search) || center.nombre.toLowerCase().includes(search.toLowerCase())
      );
      this.centersToAdd = filterResults;
    } else {
      this.isFilteringCenters = false;
      setTimeout(() => {
        this.centersToAdd = this.sortCentersByCode(centers);
      }, 120);
      if (this.centersAdded.length <= 1) {
        this.isCalculationBtnDisabled = true;
      }
    }
  }

  onCheckTextAreaStatus() {
    this.isAddCentersTextAreaOpened = !this.isAddCentersTextAreaOpened;
    if (this.isAddCentersTextAreaOpened) {
      this.modalState = 3;
      this.addCentersBtnText = 'Confirmar centros';
    } else {
      this.modalState = 2;
      this.addCentersBtnText = 'Añadir centros';
    }
    if (!this.isAddCentersTextAreaOpened) {
      const centersInfo = this.addCentersForm.get('centers')?.value;
      const centersArray = this.parseCentersStringToArray(centersInfo);
      this.checkCenterCodes(centersArray);
      this.addCentersForm.controls.centers.setValue('');
    }
  }

  // eslint-disable-next-line complexity
  getDivisor(centersInfo: string) {
    let divisor;
    const isSpace = centersInfo.indexOf(' ');
    const isTab = centersInfo.indexOf('\t');
    const isNewLine = centersInfo.indexOf('\n');
    const isSemicolon = centersInfo.indexOf(';');
    const isComma = centersInfo.indexOf(',');
    if (isSpace !== -1) {
      divisor = ' ';
    } else if (isTab !== -1) {
      divisor = '\t';
    } else if (isNewLine !== -1) {
      divisor = '\n';
    } else if (isSemicolon !== -1) {
      divisor = ';';
    } else if (isComma !== -1) {
      divisor = ',';
    } else {
      divisor = '';
    }
    return divisor;
  }

  parseCentersStringToArray(centersInfo: string) {
    let centersArray = [];
    if (centersInfo.length > 8) {
      const divisor = this.getDivisor(centersInfo);
      centersArray = centersInfo.split(divisor);
    } else {
      centersArray.push(centersInfo);
    }
    return centersArray;
  }

  // eslint-disable-next-line complexity
  checkCenterCodes(centersCodes: string[]) {
    const centersInfo: Center[] = [];
    const failedCenterCodes: string[] = [];
    centersCodes.forEach((code) => {
      const centerToCheckCode = Number(code);
      const centerInfo = this.allCentersList.find((center) => center.codigo === centerToCheckCode);
      if (centerInfo !== undefined) {
        centersInfo.push(centerInfo);
      } else {
        failedCenterCodes.push(code);
      }
    });
    const failedCentersString = failedCenterCodes.join(', ');
    if (failedCentersString !== '') {
      let failedCentersMessage = '';
      if (failedCenterCodes.length > 1) {
        failedCentersMessage = 'Los centros ' + failedCentersString + ' no son válidos.';
      } else {
        failedCentersMessage = 'El centro ' + failedCentersString + ' no es válido.';
      }
      this.showMessage(failedCentersMessage);
    }
    this.checkAndAddCenters(centersInfo);
  }

  checkAndAddCenters(centersToAddManually: Center[]) {
    const referenceCentersToAddCopy = [...this.referenceCentersToAdd];
    centersToAddManually.forEach((centerToAddManually) => {
      const indexFound = referenceCentersToAddCopy.findIndex(
        (referenceCenterToAdd) => referenceCenterToAdd.codigo === centerToAddManually.codigo
      );
      //Check if center isn't in centersAdded List
      const isIncluded = this.centersAdded.includes(centerToAddManually);
      if (!isIncluded) {
        referenceCentersToAddCopy.splice(indexFound, 1);
        centerToAddManually.selected = true;
        const newList = [...this.centersAdded];
        newList.push(centerToAddManually);
        this.centersAdded = this.sortCentersByCode(newList);
        this.isCalculationBtnDisabled = false;
      }
    });
    this.referenceCentersToAdd = referenceCentersToAddCopy;
    this.centersToAdd = referenceCentersToAddCopy;
  }

  getAddedCenters(): number[] {
    const addedCenters: number[] = [];
    this.centersAdded.forEach((center) => {
      addedCenters.push(center.codigo);
    });
    return addedCenters;
  }

  getMassCalculationParams(): MassCalculationRequestParams {
    const massCalculationTypeSelected = this.massCalculationSelectionForm.get('massCalculationType')?.value;
    let addedCenters: number[] = [];
    if (massCalculationTypeSelected === '2') {
      addedCenters = this.getAddedCenters();
    }
    const params = {
      codigoUsuarioCreacion: this.data.codigoUsuarioCreacion,
      locale: this.data.locale,
      datos: {
        codigosCentrosPicoteo: addedCenters,
        diasMasVenta: this.data.datos.diasMasVenta,
        fechas: this.data.datos.fechas,
        marcaFechas: this.data.datos.marcaFechas,
        tipoCalculo: this.data.datos.tipoCalculo,
        variacion: this.data.datos.variacion
      }
    };
    return params;
  }

  onSaveMassCalculation() {
    const massCalculationParams = this.getMassCalculationParams();
    this.postMassCalculation(massCalculationParams);
  }

  postMassCalculation(requestParams: MassCalculationRequestParams) {
    this.calculationService.postMassCalculationRequest(requestParams).subscribe(
      (resp: CalculationResponse) => {
        const codigoPeticion = resp.datos.codigoPeticion;
        this.showMessage('Ha insertado con éxito la petición de cálculo masivo.');
        this.massCalculationCodeEmitted.emit(codigoPeticion);
        this.ref.close(true);
      },
      (err) => {
        // eslint-disable-next-line
        console.log(err);
        this.showMessage('Error al insertar la petición de cálculo masivo');
      }
    );
  }

  showMessage(messageText: string) {
    const options: MSnackbarConfig = {
      message: messageText,
      action: 'Cerrar'
    };
    this.mSnackbarService.create(options);
  }

  trackBy(item: number) {
    return item;
  }
}
