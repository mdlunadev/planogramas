import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MTableDataSource } from '@mercadona/components/table';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MaintenanceService } from 'app/api/services/maintenance/maintenance.service';
import {
  ReductionParamsResponse,
  ReductionParamsHeaderElement,
  ReductionParamsRow,
  ReductionParam,
  ReductionParamSimple,
  ReductionParamsSaveRequest,
  MaintenanceSaveResponse
} from 'app/api/models/maintenance.interface';

@Component({
  selector: 'app-reduction-params',
  templateUrl: './reduction-params.component.html',
  styleUrls: ['./reduction-params.component.scss']
})
export class ReductionParamsComponent implements OnInit {
  @ViewChild('scrollableCtn') private scrollableCtn: ElementRef;

  userName: string | undefined;
  displayedColumns: string[] = [];
  dataSource: MTableDataSource<ReductionParam>;
  headerInfo: ReductionParamsHeaderElement[] = [];
  mainDisplayedColumns: string[] = ['cajas-header', 'lin-ticket-header'];

  // eslint-disable-next-line
  columns: Array<any>;
  parsedReductionParams: ReductionParam[];
  reductionParamsForm!: FormGroup;
  validators = [Validators.required, Validators.pattern(/^\d{1,3}$/), Validators.min(0), Validators.max(99)];
  rowsAdded: number[] = [];

  constructor(
    private elementRef: ElementRef,
    private formBuilder: FormBuilder,
    private maintenanceService: MaintenanceService,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private dialogService: MDialogService,
    private snackbarService: MSnackbarService
  ) {
    this.reductionParamsForm = this.formBuilder.group({});
  }

  ngOnInit(): void {
    this.getUserName();
    this.getReductionParams();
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

  createReductionParamsForm(reductionParams: ReductionParam[]) {
    const reductionParamsFormGroup = this.getFormGroup(reductionParams);
    this.reductionParamsForm = this.formBuilder.group(reductionParamsFormGroup);
  }

  getFormGroup(reductionParams: ReductionParam[]) {
    // eslint-disable-next-line
    const formControls: any = {};
    // eslint-disable-next-line
    reductionParams.forEach((param: any, idx: number) => {
      Object.keys(param).forEach((key) => {
        //Se concatena el nombre del campo(Valor máx) con las cajas
        const paramName = `${key}-${param.cajas}`;
        const paramValue = param[key];
        formControls[paramName] = new FormControl(paramValue, this.validators);
      });
    });
    return formControls;
  }

  getReductionParamsMocky() {
    this.maintenanceService.getReductionParamsMocky().subscribe((response: ReductionParamsResponse) => {
      this.parseReductionParams(response.datos.datosRejilla);
    });
  }

  getReductionParams() {
    const requestParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {}
    };
    this.maintenanceService.getReductionParams(requestParams).subscribe(
      (response: ReductionParamsResponse) => {
        if ('datosRejilla' in response.datos) {
          this.parsedReductionParams = this.parseReductionParams(response.datos.datosRejilla);
          this.createReductionParamsForm(this.parsedReductionParams);
          this.getColumns(this.parsedReductionParams);
        }
      },
      (err) => {
        this.showMessage(`Error ${err.status}. ${err.statusText}`);
      }
    );
  }

  parseReductionParams(paramRows: ReductionParamsRow[]) {
    const params: ReductionParam[] = [];
    paramRows.forEach((paramRow) => {
      // eslint-disable-next-line
      const param: any = {
        cajas: paramRow.numCajas
      };
      paramRow.listaColumnas.forEach((paramColumn) => {
        let paramColumnName;
        const paramName = paramColumn.lineasTicketHasta.toString();
        //PENDIENTE: Calcular val nin y max de las columnas para setear símbolos
        if (paramName === '7') {
          paramColumnName = '<8';
        } else if (paramName === '99') {
          paramColumnName = '>17';
        } else {
          paramColumnName = paramName;
        }
        param[paramColumnName] = paramColumn.numMaxMedias;
      });
      params.push(param);
    });
    return params;
  }

  getColumns(reductionParams: ReductionParam[]) {
    // Get list of columns by gathering unique keys of objects found in DATA.
    const columnsList = reductionParams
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
        formControlName: (element: any) => `${column}-${element.cajas}`
      };
      return columnInfo;
    });
    //Orden Displayed columns
    let columnsToDisplay = this.columns.map((c) => c.columnDef);
    const secondColumnIndex = columnsToDisplay.indexOf('<8');
    columnsToDisplay = this.arraymove(columnsToDisplay, secondColumnIndex, 0);
    const firstColumnIndex = columnsToDisplay.indexOf('cajas');
    columnsToDisplay = this.arraymove(columnsToDisplay, firstColumnIndex, 0);
    this.displayedColumns = columnsToDisplay;
    // Set the dataSource for <m-table>.
    this.dataSource = new MTableDataSource(reductionParams);
  }

  arraymove(arr: string[], fromIndex: number, toIndex: number) {
    const element = arr[fromIndex];
    arr.splice(fromIndex, 1);
    arr.splice(toIndex, 0, element);
    return arr;
  }

  //LÓGICA DE AÑADIDO DE FILA

  onAddRow() {
    //Get last element and create new element from it
    const lastElement = this.parsedReductionParams.slice(-1);
    const lastElementCopy = JSON.parse(JSON.stringify(lastElement[0]));
    const newCashNumber = lastElementCopy.cajas + 1;
    Object.keys(lastElementCopy).forEach((key) => {
      //If property is cajas set its last number +1, rest properties initialice to 0 or null
      const value = key === 'cajas' ? newCashNumber : null;
      lastElementCopy[key] = value;
      const paramName = `${key}-${newCashNumber}`;
      //Create and add new control to form
      const newFormControl = new FormControl(value, this.validators);
      this.reductionParamsForm.addControl(paramName, newFormControl);
    });
    this.rowsAdded.push(newCashNumber);
    this.parsedReductionParams.push(lastElementCopy);
    this.getColumns(this.parsedReductionParams);
    //Set scroll at table end to show element added
    this.scrollToEnd();
  }

  //LÓGICA DE GUARDADO

  onSaveReductionParams() {
    const changedParams = this.getChangedFormParams();
    const paramsToSend = this.getReductionParamsSaveRequest(changedParams);
    this.saveReductionParams(paramsToSend);
  }

  getChangedFormParams(): ReductionParamSimple[] {
    const formValue = this.reductionParamsForm.value;
    const touchedParams: ReductionParamSimple[] = [];
    Object.keys(this.reductionParamsForm.controls).forEach((key) => {
      const currentControl = this.reductionParamsForm.controls[key];
      const valueChanged = formValue[key];
      if (currentControl.dirty) {
        const touchedParam = this.getReductionParam(key, valueChanged);
        touchedParams.push(touchedParam);
      }
    });
    return touchedParams;
  }

  getReductionParam(key: string, formValue: string): ReductionParamSimple {
    const dashIndex = key.indexOf('-');
    const stripe = key.substring(0, dashIndex);
    const cashNumber = key.substring(dashIndex + 1, key.length);
    let lineTicketFrom;
    let lineTicketTo;
    if (stripe.startsWith('<')) {
      lineTicketFrom = 0;
      lineTicketTo = Number(stripe.substring(1, stripe.length)) - 1;
    } else if (stripe.startsWith('>')) {
      lineTicketFrom = Number(stripe.substring(1, stripe.length)) + 1;
      lineTicketTo = 99;
    } else {
      lineTicketFrom = lineTicketTo = stripe;
    }
    const touchedParam = {
      numCajas: Number(cashNumber),
      numMaxMedias: Number(formValue),
      lineasTicketDesde: Number(lineTicketFrom),
      lineasTicketHasta: Number(lineTicketTo)
    };
    return touchedParam;
  }

  getReductionParamsSaveRequest(changedParams: ReductionParamSimple[]) {
    const requestParams: ReductionParamsSaveRequest = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        parametrosModificar: [],
        parametrosInsertar: []
      }
    };
    if (this.rowsAdded.length === 0) {
      requestParams.datos.parametrosModificar = changedParams;
    } else {
      const oldParams: ReductionParamSimple[] = [];
      const newParams: ReductionParamSimple[] = [];
      changedParams.forEach((param) => {
        if (this.rowsAdded.includes(param.numCajas)) {
          newParams.push(param);
        } else {
          oldParams.push(param);
        }
      });
      requestParams.datos.parametrosModificar = oldParams;
      requestParams.datos.parametrosInsertar = newParams;
    }
    return requestParams;
  }

  saveReductionParams(requestParams: ReductionParamsSaveRequest) {
    this.maintenanceService.saveReductionParams(requestParams).subscribe(
      // eslint-disable-next-line
      (response: MaintenanceSaveResponse) => {
        this.getReductionParams();
        // eslint-disable-next-line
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

  scrollToEnd() {
    setTimeout(() => {
      const scrollHeight = this.scrollableCtn.nativeElement.scrollHeight;
      this.scrollableCtn.nativeElement.scroll(0, scrollHeight);
    }, 50);
  }

  trackByParam = (index: number, param: ReductionParamsHeaderElement) => param;
}
