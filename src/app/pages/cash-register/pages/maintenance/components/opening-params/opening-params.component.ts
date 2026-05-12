import { Component, OnInit, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MTableDataSource } from '@mercadona/components/table';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MaintenanceService } from 'app/api/services/maintenance/maintenance.service';
import {
  OpeningParamsResponse,
  OpeningParamsHeaderElement,
  OpeningParamsRow,
  OpeningParam,
  OpeningParamSimple,
  OpeningParamsSaveRequest,
  MaintenanceSaveResponse
} from 'app/api/models/maintenance.interface';

@Component({
  selector: 'app-opening-params',
  templateUrl: './opening-params.component.html',
  styleUrls: ['./opening-params.component.scss']
})
export class OpeningParamsComponent implements OnInit, AfterViewChecked {
  userName: string | undefined;
  parsedOpeningParams: OpeningParam[];
  // eslint-disable-next-line
  columns: Array<any>;
  displayedColumns: string[] = [];
  mainDisplayedColumns: string[] = ['tipo-tienda-header', 'num-cajas-header'];
  // mainDisplayedColumns: string[] = ['num-cajas-header'];
  dataSource: MTableDataSource<OpeningParam>;
  openingParamsForm!: FormGroup;
  validators = [Validators.required, Validators.pattern(/^\d{1,3}([,.]\d{1,2})?$/), Validators.max(100)];

  constructor(
    private formBuilder: FormBuilder,
    private maintenanceService: MaintenanceService,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private dialogService: MDialogService,
    private snackbarService: MSnackbarService,
    private readonly changeDetectorRef: ChangeDetectorRef
  ) {
    this.openingParamsForm = this.formBuilder.group({});
  }

  ngOnInit(): void {
    this.getUserName();
    this.getOpeningParams();
  }

  ngAfterViewChecked(): void {
    this.changeDetectorRef.detectChanges();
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

  createOpeningParamsForm(openingParams: OpeningParam[]) {
    const reductionParamsFormGroup = this.getFormGroup(openingParams);
    this.openingParamsForm = this.formBuilder.group(reductionParamsFormGroup);
  }

  getFormGroup(reductionParams: OpeningParam[]) {
    // eslint-disable-next-line
    const formControls: any = {};
    // eslint-disable-next-line
    reductionParams.forEach((param: any, idx: number) => {
      Object.keys(param).forEach((key) => {
        const paramName = `${key}-${param.codigoTienda}`;
        const paramValue = param[key];
        if (key === 'tipoTienda' || key === 'codigoTienda') {
          formControls[paramName] = new FormControl(paramValue);
        } else {
          const value = this.parseEurosToMillions(paramValue).toString().replace('.', ',');
          formControls[paramName] = new FormControl(value, this.validators);
        }
      });
    });
    return formControls;
  }

  parseEurosToMillions(value: number) {
    const parsedValue = value / 1000000;
    return parsedValue;
  }

  getOpeningParams() {
    const requestParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {}
    };
    this.maintenanceService.getOpeningParams(requestParams).subscribe(
      (response: OpeningParamsResponse) => {
        if ('datosRejilla' in response.datos) {
          this.parsedOpeningParams = this.parseOpeningParams(response.datos.datosRejilla);
          this.createOpeningParamsForm(this.parsedOpeningParams);
          this.getColumns(this.parsedOpeningParams);
        }
      },
      (err) => {
        this.showMessage(`Error ${err.status}. ${err.statusText}`);
      }
    );
  }

  parseOpeningParams(paramRows: OpeningParamsRow[]) {
    const params: OpeningParam[] = [];
    paramRows.forEach((paramRow) => {
      // eslint-disable-next-line
      const param: any = {
        codigoTienda: paramRow.codigoSubtipoTienda,
        tipoTienda: paramRow.descSubtipoTienda
      };
      paramRow.listaColumnas.forEach((paramColumn) => {
        const paramName = paramColumn.numCajas.toString();
        param[paramName] = paramColumn.numVentaEuros;
      });
      params.push(param);
    });
    return params;
  }

  getColumns(openingParams: OpeningParam[]) {
    // Get list of columns by gathering unique keys of objects found in DATA.
    const columnsList = openingParams
      // eslint-disable-next-line
      .reduce((columns: any, row: any) => [...columns, ...Object.keys(row)], [])
      // eslint-disable-next-line
      .reduce((columns: any, column: any) => {
        return columns.includes(column) ? columns : [...columns, column];
      }, []);
    // Describe the columns for <m-table>.
    this.columns = columnsList.map((column: string) => {
      const columnInfo = {
        columnDef: column,
        header: column,
        // eslint-disable-next-line
        formControlName: (element: any) => `${column}-${element.codigoTienda}`
      };
      return columnInfo;
    });
    //Orden Displayed columns
    let columnsToDisplay = this.columns.map((c) => c.columnDef);
    const tipoTiendaIndex = columnsToDisplay.indexOf('tipoTienda');
    columnsToDisplay = this.arraymove(columnsToDisplay, tipoTiendaIndex, 0);
    //Delete codigoTienda from displayed columns
    const codigoTiendaIndex = columnsToDisplay.indexOf('codigoTienda');
    columnsToDisplay.splice(codigoTiendaIndex, 1);
    this.displayedColumns = columnsToDisplay;
    // Set the dataSource for <m-table>.
    this.dataSource = new MTableDataSource(openingParams);
  }

  arraymove(arr: string[], fromIndex: number, toIndex: number) {
    const element = arr[fromIndex];
    arr.splice(fromIndex, 1);
    arr.splice(toIndex, 0, element);
    return arr;
  }

  //LÓGICA DE GUARDADO

  onSaveOpeningParams() {
    const changedParams: OpeningParamSimple[] = this.getChangedFormParams();
    // if (changedParams.length !== 0) {
    //   const paramsToSend = this.getOpeningParamsSaveRequest(changedParams);
    //   this.saveOpeningParams(paramsToSend);
    // }
    const paramsToSend = this.getOpeningParamsSaveRequest(changedParams);
    this.saveOpeningParams(paramsToSend);
  }

  getChangedFormParams(): OpeningParamSimple[] {
    const formValue = this.openingParamsForm.value;
    const touchedParams: OpeningParamSimple[] = [];
    Object.keys(this.openingParamsForm.controls).forEach((key) => {
      const currentControl = this.openingParamsForm.controls[key];
      const valueChanged = formValue[key];
      if (currentControl.dirty) {
        const touchedParam = this.getOpeningParamInfo(key, valueChanged);
        touchedParams.push(touchedParam);
      }
    });
    return touchedParams;
  }

  getOpeningParamInfo(key: string, formValue: string): OpeningParamSimple {
    const dashIndex = key.indexOf('-');
    const cashNumber = key.substring(0, dashIndex);
    const value = Number(formValue.replace(',', '.'));
    const valueParsed = value * 1000000;
    const centerTypeCode = key.substring(dashIndex + 1, key.length);
    const touchedParam = {
      codigoSubtipoTienda: Number(centerTypeCode),
      numCajas: Number(cashNumber),
      numVentaEuros: valueParsed
    };
    return touchedParam;
  }

  getOpeningParamsSaveRequest(changedParams: OpeningParamSimple[]) {
    const requestParams: OpeningParamsSaveRequest = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        parametrosModificar: changedParams
      }
    };
    return requestParams;
  }

  saveOpeningParams(requestParams: OpeningParamsSaveRequest) {
    this.maintenanceService.saveOpeningParams(requestParams).subscribe(
      // eslint-disable-next-line
      (response: MaintenanceSaveResponse) => {
        this.getOpeningParams();
        setTimeout(() => {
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

  trackByParam = (index: number, param: OpeningParamsHeaderElement) => param;
}
