import { Component, Inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
  ValidatorFn,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MIconService } from '@mercadona/icons';
import { delete1Svg } from '@mercadona/icons/svg';
import {
  M_DIALOG_REF,
  M_DIALOG_DATA,
  MDialogRef,
  MDialogAlertData,
  MDialogService
} from '@mercadona/components/dialog';
import { MTableDataSource } from '@mercadona/components/table';
import { MaintenanceService } from 'app/api/services/maintenance/maintenance.service';
import {
  ProposalGrowth,
  ProposalDialogParams,
  ProposalParamsResponse,
  ProposalNeed,
  ProposalParamsSaveRequest,
  ProposalAddedParam,
  ProposalModifiedParam,
  ProposalDeletedParam,
  ProposalParamsToSave,
  MaintenanceSaveResponse,
  ProposalParamsDelete
} from 'app/api/models/maintenance.interface';

@Component({
  selector: 'app-edit-proposal-modal',
  templateUrl: './edit-proposal-modal.component.html',
  styleUrls: ['./edit-proposal-modal.component.scss']
})
export class EditProposalModalComponent implements OnInit {
  @ViewChild('scrollableCtn') private scrollableCtn: ElementRef;
  userName: string | undefined;
  modalType: string;
  modalTitle: string = '';
  dataSource: MTableDataSource<ProposalGrowth>;
  displayedColumns: string[] = ['growth', 'result', 'delete'];
  proposalParamsForm!: FormGroup;
  needValidators = [
    Validators.required,
    Validators.pattern(/^-?[1-9]+([0-9]+)*$/),
    Validators.min(-98),
    Validators.max(98)
  ];
  limitValidators = [Validators.required, Validators.pattern(/^\d{1,3}$/), Validators.min(0), Validators.max(999)];
  growths: ProposalGrowth[] = [];
  needs: ProposalNeed[] = [];
  possibleResults: number[] = [0];
  deletedGrowths: ProposalGrowth[] = [];
  maxGrowthValue: number = -999;
  maxGrowthElement: ProposalGrowth;
  selectedNeed: number | undefined = undefined;
  selectedLimit: number = -1;
  currentLimit: number = -1;
  limitTooltipMsg: string = '';

  constructor(
    @Inject(M_DIALOG_REF) public ref: MDialogRef<EditProposalModalComponent>,
    @Inject(M_DIALOG_DATA) public data: ProposalDialogParams,
    private formBuilder: FormBuilder,
    private maintenanceService: MaintenanceService,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private dialogService: MDialogService,
    private snackbarService: MSnackbarService,
    private iconService: MIconService
  ) {
    iconService.registerIcon(delete1Svg);
  }

  ngOnInit(): void {
    this.modalType = this.data.modalType;
    this.currentLimit = Number(this.data.limitSelected);
    this.needs = this.data.needs;
    this.getUserName();
    this.setModalTitle();
    this.setTableData(this.data.modalType);
    this.setPossibleResults(this.growths);
    this.createProposalParamsForm(this.growths);
    this.setMaxGrowthValue(this.growths);
    this.getMaxGrowthElement();

    // eslint-disable-next-line
    this.proposalParamsForm.valueChanges.subscribe((value) => {
      this.updateGrowths();
    });

    // eslint-disable-next-line complexity
    this.proposalParamsForm.get('need')?.valueChanges.subscribe((selectedValue) => {
      this.selectedNeed = Number(selectedValue);
      const originalNeed = this.data.needSelected;
      if (!isNaN(this.selectedNeed) && selectedValue !== '' && this.selectedLimit !== -1) {
        if (this.modalType === 'edit' && originalNeed !== this.selectedLimit) {
          this.getProposalParams(this.selectedNeed, this.selectedLimit);
        }
        if (this.modalType === 'add') {
          this.getProposalParams(this.selectedNeed, this.selectedLimit);
        }
      }
    });

    // eslint-disable-next-line complexity
    this.proposalParamsForm.get('limit')?.valueChanges.subscribe((selectedValue) => {
      const needValue = Number(this.proposalParamsForm.controls.need.value);
      const limitValue = Number(this.proposalParamsForm.controls.limit.value);
      this.selectedLimit = Number(selectedValue);
      this.currentLimit = Number(selectedValue);
      const originalLimit = this.data.limitSelected;
      if (
        !isNaN(this.selectedLimit) &&
        selectedValue !== '' &&
        originalLimit !== this.selectedLimit &&
        this.selectedNeed !== undefined
      ) {
        this.getProposalParams(needValue, limitValue);
      } else {
        if (this.modalType === 'edit' && originalLimit === this.selectedLimit) {
          this.limitTooltipMsg = 'La combinación de necesidad y tramo es correcta';
        } else if (this.modalType === 'add') {
          this.getProposalParams(needValue, limitValue);
        } else {
          this.limitTooltipMsg = 'Debe indicar un valor correcto';
        }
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

  isDeleteable(data: ProposalDialogParams) {
    if (this.isEditable(data.modalType) && this.checkValues(data.needSelected)) {
      return true;
    }
    return false;
  }

  isEditable(data: string) {
    if (data === 'edit') {
      return true;
    }
    return false;
  }
  checkValues(data: number) {
    const limit = 99;
    if (data === limit) {
      return false;
    } else if (data === -limit) {
      return false;
    }
    return true;
  }

  setModalTitle() {
    if (this.data.modalType === 'edit') {
      this.selectedNeed = 0;
      this.modalTitle = 'Editar parámetros propuesta';
      this.limitTooltipMsg = 'La combinación de necesidad y tramo es correcta';
    } else {
      this.modalTitle = 'Añadir nuevos parámetros';
      this.limitTooltipMsg = 'Introduce un tramo';
    }
  }

  updateGrowths() {
    const needValue = Number(this.proposalParamsForm.controls.need.value);
    const limitValue = Number(this.proposalParamsForm.controls.limit.value);
    // eslint-disable-next-line
    let growthValue: any;
    // eslint-disable-next-line complexity
    this.growths.forEach((growth: ProposalGrowth) => {
      const growthFormControl = `growth${growth.id}`;
      const resultFormControl = `result${growth.id}`;
      const growthControlValue = this.proposalParamsForm.controls[growthFormControl].value;
      if (growthControlValue !== null && growthControlValue.toString().trim() !== '') {
        const growthToUpdate = growthControlValue.toString().replace(',', '.');
        growthValue = growth.numLimiteCrecimientoEAC !== 999 ? Number(growthToUpdate) : 999;
      } else {
        growthValue = '';
      }
      const resultValue = Number(this.proposalParamsForm.controls[resultFormControl].value);
      growth.numNecesidadEFC = needValue;
      growth.numLimiteTramoEFC = limitValue;
      growth.numLimiteCrecimientoEFC = growthValue;
      growth.numNecesidadResultadoEFC = resultValue;
      const growthDescription = growthValue !== 999 ? growthValue.toString() : growth.descLimiteCrecimientoEAC;
      growth.descLimiteCrecimientoEAC = growthDescription;
    });
    this.setPossibleResults(this.growths);
    this.updateMaxGrowthDescription();
  }

  updateMaxGrowthDescription() {
    this.setMaxGrowthValue(this.growths);
    // Update max value
    const maxGrowthControlName = `growth${this.maxGrowthElement.id}`;
    const maxGrowthValue = this.proposalParamsForm.controls[maxGrowthControlName].value;
    const maxGrowthDescription =
      this.maxGrowthValue !== 999
        ? `> ${this.maxGrowthValue.toString().replace('.', ',')}`
        : `${this.maxGrowthValue.toString().replace('.', ',')}`;
    if (maxGrowthDescription !== maxGrowthValue) {
      this.proposalParamsForm.controls[maxGrowthControlName].setValue(maxGrowthDescription);
    }
  }

  setMaxGrowthValue(growths: ProposalGrowth[]) {
    const justGrowths = growths
      // eslint-disable-next-line complexity
      .filter((o) => {
        const growthDesc = o.descLimiteCrecimientoEAC?.replace(',', '.');
        const growthDescToNumber = Number(growthDesc);
        if (
          growthDesc?.includes('>') ||
          growthDesc?.includes('999') ||
          isNaN(growthDescToNumber) ||
          growthDesc === ''
        ) {
          return false;
        }
        return true;
      })
      .map((o) => Number(o.descLimiteCrecimientoEAC?.replace(',', '.')));
    this.maxGrowthValue = justGrowths.length !== 0 ? Math.max(...justGrowths) : 999;
  }

  getMaxGrowthElement() {
    const maxGrowth = this.growths.find((growth) => growth.numLimiteCrecimientoEAC === 999);
    if (maxGrowth !== undefined) {
      this.maxGrowthElement = maxGrowth;
    }
  }

  setPossibleResults(growths: ProposalGrowth[]) {
    const justResults = growths.map((o) => o.numNecesidadResultadoEFC);
    const uniqueResults = Array.from(new Set(justResults)).sort();
    const firstValue = uniqueResults[0];
    const lastValue = uniqueResults[uniqueResults.length - 1];
    uniqueResults.push(firstValue - 1);
    uniqueResults.push(lastValue + 1);
    this.possibleResults = uniqueResults.sort();
  }

  setTableData(modalType: string) {
    if (modalType === 'edit') {
      this.growths = this.data.growths;
    } else {
      const initialRow = this.getEmptyGrowthParam();
      initialRow.id = 0;
      this.growths.push(initialRow);
      const maxRow = this.getMaxGrowthParam();
      maxRow.id = 1;
      this.growths.push(maxRow);
    }
    this.dataSource = new MTableDataSource(this.growths);
  }

  // eslint-disable-next-line complexity
  createProposalParamsForm(proposalGrowths: ProposalGrowth[]) {
    const disabledNeed = this.data.modalType === 'edit' ? true : false;
    const initNeedValue = this.data.modalType === 'edit' ? this.data.needSelected : undefined;
    const initLimitValue = this.data.modalType === 'edit' ? this.data.limitSelected : undefined;
    this.proposalParamsForm = this.formBuilder.group({
      need: [{ value: initNeedValue, disabled: disabledNeed }, this.checkValidNeed(this.needs)],
      limit: [{ value: initLimitValue, disabled: false }, this.limitValidators]
    });
    // eslint-disable-next-line complexity
    proposalGrowths.forEach((growth: ProposalGrowth) => {
      const growthControlName = `growth${growth.id}`;
      const growthFormControl =
        growth.numLimiteCrecimientoEFC !== 999
          ? new FormControl(growth.numLimiteCrecimientoEFC, this.checkValidGrowth(growth.id, proposalGrowths))
          : new FormControl(growth.descLimiteCrecimientoEAC);
      this.proposalParamsForm.addControl(growthControlName, growthFormControl);
      //Create result form field (EAC) and set value
      const resultControlName = `result${growth.id}`;
      const resultValue = growth.numNecesidadResultadoEFC;
      let resultControlValue;
      if (resultValue > 0) {
        resultControlValue = `+${resultValue}`;
      } else if (resultValue === 0) {
        resultControlValue = '';
      } else {
        resultControlValue = resultValue;
      }
      const resultFormControl = new FormControl(resultControlValue, this.checkValidResult());
      this.proposalParamsForm.addControl(resultControlName, resultFormControl);
    });
  }

  //CUSTOM VALIDATORS FUNCTIONS

  checkValidNeed(needs: ProposalNeed[]): ValidatorFn {
    // eslint-disable-next-line complexity
    return (control: AbstractControl): ValidationErrors | null => {
      const needValue = control.value === '' ? 0 : Number(control.value);
      const filteredNeeds = needs.filter((need) => {
        if (need.numNecesidad === -99 || need.numNecesidad === 99) {
          return false;
        }
        return true;
      });
      // const sameNeed = filteredNeeds.find((need) => need.numNecesidad === needValue);
      const minNeed = filteredNeeds[0].numNecesidad;
      const maxNeed = filteredNeeds[filteredNeeds.length - 1].numNecesidad;
      if (isNaN(needValue) || needValue < minNeed - 1 || needValue > maxNeed + 1) {
        return { checkValidResult: false };
      }
      return null;
    };
  }

  checkValidGrowth(index: number | undefined, growths: ProposalGrowth[]): ValidatorFn {
    // eslint-disable-next-line complexity
    return (control: AbstractControl): ValidationErrors | null => {
      const growthValue = control.value;
      let growthStringValue = '';
      let growthNumberValue = 999;
      if (growthValue !== null) {
        growthNumberValue = Number(growthValue.toString().replace(',', '.'));
        growthStringValue = growthValue.toString().replace(' ', '');
      }
      const test = growths.flatMap((o) => (index !== o.id ? o.numLimiteCrecimientoEFC : []));
      const isGrowthIncluded = test.includes(growthNumberValue);
      if (
        growthNumberValue <= -999 ||
        growthNumberValue >= 999 ||
        growthValue === null ||
        growthStringValue === '' ||
        isGrowthIncluded
      ) {
        return { checkValidResult: false };
      }
      return null;
    };
  }

  checkValidResult(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const resultValue = control.value === '' ? 0 : Number(control.value);

      if (isNaN(resultValue)) {
        return { checkValidResult: false };
      }
      return null;
    };
  }

  checkConsecutiveResults() {
    // Ordenar por numLimiteCrecimientoEFC
    const sortedGrowths = this.growths.sort((a, b) => {
      if (a.numLimiteCrecimientoEFC !== undefined && b.numLimiteCrecimientoEFC !== undefined) {
        return a.numLimiteCrecimientoEFC - b.numLimiteCrecimientoEFC;
      }
      return -1;
    });
    const errorGrowths: string[] = [];
    let isError = false;
    //Obtener valores de resultado de los índices anterior y posterior.
    if (sortedGrowths.length > 1) {
      // eslint-disable-next-line complexity
      sortedGrowths.forEach((growth, idx) => {
        const growthNumber =
          growth.numLimiteCrecimientoEFC !== undefined ? growth.numLimiteCrecimientoEFC.toString() : '';
        const previousResultNumber = idx !== 0 ? this.growths[idx - 1].numNecesidadResultadoEFC : 1000;
        const resultNumber = growth.numNecesidadResultadoEFC;
        const nextResultNumber =
          idx !== sortedGrowths.length - 1 ? this.growths[idx + 1].numNecesidadResultadoEFC : 1000;
        if (idx === 0) {
          // Chequeo de fila inicial;
          if (resultNumber !== nextResultNumber && resultNumber !== nextResultNumber - 1) {
            isError = true;
            errorGrowths.push(growthNumber);
          }
        } else if (idx === sortedGrowths.length - 1) {
          //Chequeo de la última fila
          if (
            Number(resultNumber) < Number(previousResultNumber) ||
            Number(resultNumber) > Number(previousResultNumber + 1)
          ) {
            isError = true;
            errorGrowths.push(growthNumber);
          }
        } else {
          //Chequeo de las filas intermedias
          if (Number(previousResultNumber + 1) === Number(nextResultNumber)) {
            //Consecutivos
            if (
              Number(resultNumber) < Number(previousResultNumber) ||
              Number(resultNumber) > Number(nextResultNumber)
            ) {
              isError = true;
              errorGrowths.push(growthNumber);
            }
          } else if (Number(previousResultNumber) === Number(nextResultNumber)) {
            //Iguales
            if (Number(resultNumber) !== Number(previousResultNumber)) {
              isError = true;
              errorGrowths.push(growthNumber);
            }
          } else {
            //No consecutivos
            if (Number(resultNumber) !== Number(previousResultNumber + 1)) {
              isError = true;
              errorGrowths.push(growthNumber);
            }
          }
        }
      });
    }
    return { isError, errorGrowths };
  }

  getProposalParams(need: number, limit: number) {
    const requestParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        numNecesidad: need,
        numLimiteTramo: limit
      }
    };
    this.maintenanceService.getProposalParams(requestParams).subscribe(
      (response: ProposalParamsResponse) => {
        if (response.datos.datosCrecimientosVentas.length !== 0) {
          this.proposalParamsForm.controls.limit.setErrors({ wrongCombination: true });
          this.limitTooltipMsg = 'La combinación de necesidad y tramo ya existe.';
        } else {
          this.proposalParamsForm.controls.limit.setErrors(null);
          this.limitTooltipMsg = 'La combinación de necesidad y tramo es correcta.';
        }
      },
      (err) => {
        this.showMessage(`Error ${err.status}. ${err.statusText}`);
      }
    );
  }

  //ADD ROW LOGIC

  getEmptyGrowthParam(): ProposalGrowth {
    const emptyGrowthParam = {
      descLimiteCrecimientoEAC: '',
      descNecesidadResultadoEAC: '',
      numLimiteCrecimientoEAC: undefined,
      numLimiteCrecimientoEFC: undefined,
      numLimiteTramoEAC: undefined,
      numLimiteTramoEFC: undefined,
      numNecesidadEAC: undefined,
      numNecesidadEFC: undefined,
      numNecesidadResultadoEAC: 0,
      numNecesidadResultadoEFC: 0
    };
    return emptyGrowthParam;
  }

  getMaxGrowthParam(): ProposalGrowth {
    const maxGrowthParam = {
      descLimiteCrecimientoEAC: '999',
      descNecesidadResultadoEAC: '',
      numLimiteCrecimientoEAC: 999,
      numLimiteCrecimientoEFC: 999,
      numLimiteTramoEAC: undefined,
      numLimiteTramoEFC: undefined,
      numNecesidadEAC: undefined,
      numNecesidadEFC: undefined,
      numNecesidadResultadoEAC: 0,
      numNecesidadResultadoEFC: 0
    };
    return maxGrowthParam;
  }

  addEmptyGrowthRow() {
    const emptyGrowthRow = this.getEmptyGrowthParam();
    const lastId = this.growths[this.growths.length - 1].id;
    if (lastId !== undefined) {
      emptyGrowthRow.id = lastId + 1;
      this.createNewGrowthFormControls(lastId + 1);

      setTimeout(() => {
        this.growths.push(emptyGrowthRow);
        this.dataSource = new MTableDataSource(this.growths);
        this.scrollToEnd();
      }, 100);

      const growthFormControl = `growth${lastId + 1}`;
      this.proposalParamsForm.controls[growthFormControl].setValue(' ');

      this.scrollToEnd();
    }
  }

  createNewGrowthFormControls(rowIndex: number) {
    const growthControlName = `growth${rowIndex}`;
    const growthFormControl = new FormControl(undefined, this.checkValidGrowth(rowIndex, this.growths));
    this.proposalParamsForm.addControl(growthControlName, growthFormControl);
    const resultControlName = `result${rowIndex}`;
    const resultFormControl = new FormControl('', this.checkValidResult());
    this.proposalParamsForm.addControl(resultControlName, resultFormControl);
  }

  scrollToEnd() {
    setTimeout(() => {
      const scrollHeight = this.scrollableCtn.nativeElement.scrollHeight;
      this.scrollableCtn.nativeElement.scroll(0, scrollHeight);
    }, 50);
  }

  //DELETE LOGIC

  // eslint-disable-next-line complexity
  deleteGrowthRow(growth: ProposalGrowth) {
    //Check if deleted row is new
    if (growth.descLimiteCrecimientoEAC !== '' && growth.descNecesidadResultadoEAC !== '') {
      //Add deleted row to global variable if is not new
      this.deletedGrowths.push(growth);
    }
    //Delete row from growths and recreate datasource
    const deletedRowIndex = this.growths.findIndex((element) => element.id === growth.id);
    this.growths.splice(deletedRowIndex, 1);
    this.dataSource = new MTableDataSource(this.growths);
    //Remove form controls from deleted row
    const growthControlName = `growth${growth.id}`;
    this.proposalParamsForm.removeControl(growthControlName);
    const resultControlName = `result${growth.id}`;
    this.proposalParamsForm.removeControl(resultControlName);
    this.setMaxGrowthValue(this.growths);
    // Update max value
    const maxGrowthControlName = `growth${this.maxGrowthElement.id}`;
    const maxGrowthValue = this.proposalParamsForm.controls[maxGrowthControlName].value;
    const maxGrowthDescription =
      this.maxGrowthValue !== 999
        ? `> ${this.maxGrowthValue.toString().replace('.', ',')}`
        : `${this.maxGrowthValue.toString().replace('.', ',')}`;
    if (maxGrowthDescription !== maxGrowthValue) {
      this.proposalParamsForm.controls[maxGrowthControlName].setValue(maxGrowthDescription);
    }
  }

  //DELETE LOGIC

  onDeleteProposalParams() {
    const param: ProposalParamsDelete = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        parametrosEliminar: [
          {
            numNecesidadEAC: this.data.needSelected,
            numLimiteTramoEAC: this.data.limitSelected
          }
        ]
      }
    };
    this.maintenanceService.deleteProposalParams(param).subscribe(
      // eslint-disable-next-line
      (response: ProposalParamsResponse) => {
        setTimeout(() => {
          this.onCloseModal(2);
          this.showMessage('Los parámetros se han borrado con éxito.');
        }, 100);
      },
      // eslint-disable-next-line
      (err) => {
        this.showMessage(`Error ${err.status}. ${err.statusText}`);
        this.onCloseModal(3);
      }
    );
  }

  //SAVE LOGIC

  onSaveProposalParams() {
    const resultsValidator = this.checkConsecutiveResults();
    const modifiedGrowths: ProposalGrowth[] = [];
    const addedGrowths: ProposalGrowth[] = [];
    // eslint-disable-next-line complexity
    this.growths.forEach((growth) => {
      if (
        growth.numLimiteCrecimientoEAC !== growth.numLimiteCrecimientoEFC ||
        growth.numLimiteTramoEAC !== growth.numLimiteTramoEFC ||
        growth.numNecesidadEAC !== growth.numNecesidadEFC ||
        growth.numNecesidadResultadoEAC !== growth.numNecesidadResultadoEFC
      ) {
        if (growth.descNecesidadResultadoEAC === '') {
          addedGrowths.push(growth);
        } else {
          modifiedGrowths.push(growth);
        }
      }
    });
    const modifiedParams = this.getModifiedParams(modifiedGrowths);
    const addedParams = this.getModifiedParams(addedGrowths);
    const deletedParams = this.getDeletedParams(this.deletedGrowths);
    const params = {
      parametrosModificar: modifiedParams,
      parametrosInsertar: addedParams,
      parametrosEliminar: deletedParams
    };
    const paramsToSave = this.getProposalParamsSaveRequest(params);
    if (resultsValidator.isError === true) {
      const errorGrowths = resultsValidator.errorGrowths.join(', ');
      let errorGrowthsParsed;
      if (resultsValidator.errorGrowths.length > 1) {
        const lastCommaIdx = errorGrowths.lastIndexOf(',');
        errorGrowthsParsed = this.replaceChar(errorGrowths, ' y', lastCommaIdx);
      } else {
        errorGrowthsParsed = errorGrowths;
      }
      const msg = `El resultado para los siguientes crecimientos no es consecutivo: ${errorGrowthsParsed}`;
      this.openAlertDialog(msg);
    } else {
      this.saveProposalParams(paramsToSave);
    }
  }

  replaceChar(origString: string, replaceChar: string, index: number) {
    const firstPart = origString.substring(0, index);
    const lastPart = origString.substring(index + 1);
    const newString = firstPart + replaceChar + lastPart;
    return newString;
  }

  getModifiedParams(modifiedGrowths: ProposalGrowth[]) {
    const modifiedParams: ProposalModifiedParam[] = [];
    // eslint-disable-next-line complexity
    modifiedGrowths.forEach((element) => {
      const numNecesidadEAC = element.numNecesidadEAC;
      const numLimiteTramoEAC = element.numLimiteTramoEAC;
      const numLimiteCrecimientoEAC = element.numLimiteCrecimientoEAC;
      const numNecesidadEFC = element.numNecesidadEFC;
      const numLimiteTramoEFC = element.numLimiteTramoEFC;
      const numLimiteCrecimientoEFC = element.numLimiteCrecimientoEFC;
      const numNecesidadResultadoEFC = element.numNecesidadResultadoEFC;

      const data = Object.assign(
        {},
        numNecesidadEAC === undefined ? null : { numNecesidadEAC },
        numLimiteTramoEAC === undefined ? null : { numLimiteTramoEAC },
        numLimiteCrecimientoEAC === undefined ? null : { numLimiteCrecimientoEAC },
        numNecesidadEFC === undefined ? null : { numNecesidadEFC },
        numLimiteTramoEFC === undefined ? null : { numLimiteTramoEFC },
        numLimiteCrecimientoEFC === undefined ? null : { numLimiteCrecimientoEFC },
        numNecesidadResultadoEFC === undefined ? null : { numNecesidadResultadoEFC }
      );
      modifiedParams.push(data);
    });
    return modifiedParams;
  }

  getAddedParams(modifiedGrowths: ProposalGrowth[]) {
    const addedParams: ProposalAddedParam[] = [];
    // eslint-disable-next-line complexity
    modifiedGrowths.forEach((element) => {
      const numNecesidadEFC = element.numNecesidadEFC;
      const numLimiteTramoEFC = element.numLimiteTramoEFC;
      const numLimiteCrecimientoEFC = element.numLimiteCrecimientoEFC;
      const numNecesidadResultadoEFC = element.numNecesidadResultadoEFC;

      const data = Object.assign(
        {},
        numNecesidadEFC === undefined ? null : { numNecesidadEFC },
        numLimiteTramoEFC === undefined ? null : { numLimiteTramoEFC },
        numLimiteCrecimientoEFC === undefined ? null : { numLimiteCrecimientoEFC },
        numNecesidadResultadoEFC === undefined ? null : { numNecesidadResultadoEFC }
      );
      addedParams.push(data);
    });
    return addedParams;
  }

  getDeletedParams(deletedGrowths: ProposalGrowth[]) {
    const deletedParams: ProposalDeletedParam[] = [];
    // eslint-disable-next-line complexity
    deletedGrowths.forEach((element) => {
      const numNecesidadEAC = element.numNecesidadEAC;
      const numLimiteTramoEAC = element.numLimiteTramoEAC;
      const numLimiteCrecimientoEAC = element.numLimiteCrecimientoEAC;
      const data = Object.assign(
        {},
        numNecesidadEAC === undefined ? null : { numNecesidadEAC },
        numLimiteTramoEAC === undefined ? null : { numLimiteTramoEAC },
        numLimiteCrecimientoEAC === undefined ? null : { numLimiteCrecimientoEAC }
      );
      deletedParams.push(data);
    });
    return deletedParams;
  }

  getProposalParamsSaveRequest(paramsToSave: ProposalParamsToSave) {
    const requestParams: ProposalParamsSaveRequest = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: paramsToSave
    };
    return requestParams;
  }

  saveProposalParams(requestParams: ProposalParamsSaveRequest) {
    this.maintenanceService.saveProposalParams(requestParams).subscribe(
      // eslint-disable-next-line
      (response: MaintenanceSaveResponse) => {
        setTimeout(() => {
          this.onCloseModal(1);
          this.showMessage('Los parámetros se han modificado con éxito.');
        }, 100);
      },
      (err) => {
        // eslint-disable-next-line no-prototype-builtins
        if (err.hasOwnProperty('error')) {
          this.openAlertDialog(err.error.error.detalles[0]);
        } else {
          this.showMessage(`Error ${err.status}. ${err.statusText}`);
        }
        this.onCloseModal(3);
      }
    );
  }

  showMessage(messageText: string) {
    const options: MSnackbarConfig = {
      message: messageText,
      action: 'Cerrar'
    };
    this.snackbarService.create(options);
  }

  openAlertDialog(msg: string) {
    const dialogConfirmDialogData: MDialogAlertData = {
      message: msg,
      infoLabel: 'Atención',
      buttonLabel: 'Aceptar'
    };
    this.dialogService.openAlert(dialogConfirmDialogData);
  }

  onCloseModal(hasSaved: number) {
    const needValue = Number(this.proposalParamsForm.controls.need.value);
    const limitValue = Number(this.proposalParamsForm.controls.limit.value);
    this.ref.close({ hasSaved, needValue, limitValue });
  }
}
