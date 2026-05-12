import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MaintenanceService } from 'app/api/services/maintenance/maintenance.service';
import {
  GeneralParamsResponse,
  GeneralParamsSaveRequest,
  GeneralParam,
  GeneralParamSimple,
  GeneralParamsSaveResponse
} from 'app/api/models/maintenance.interface';

@Component({
  selector: 'app-general-params',
  templateUrl: './general-params.component.html',
  styleUrls: ['./general-params.component.scss']
})
export class GeneralParamsComponent implements OnInit {
  userName: string | undefined;
  generalParamsForm!: FormGroup;
  generalParams: GeneralParam[] = [];
  generalParamsLeftList: GeneralParam[] = [];
  generalParamsRightList: GeneralParam[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private maintenanceService: MaintenanceService,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private dialogService: MDialogService,
    private snackbarService: MSnackbarService
  ) {
    this.generalParamsForm = this.formBuilder.group({});
  }

  ngOnInit(): void {
    this.getUserName();
    this.getGeneralParams();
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

  createGeneralParamsForm() {
    const generalParamsFormGroup = this.getFormGroup();
    this.generalParamsForm = this.formBuilder.group(generalParamsFormGroup);
  }

  getGeneralParams() {
    const requestParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {}
    };
    this.maintenanceService.getGeneralParams(requestParams).subscribe(
      (response: GeneralParamsResponse) => {
        this.generalParams = response.datos.datosParametros;
        this.setGeneralParams();
        this.createGeneralParamsForm();
      },
      (err) => {
        this.showMessage(`Error ${err.status}. ${err.statusText}`);
      }
    );
  }

  getGeneralParamsMocky() {
    this.maintenanceService.getGeneralParamsMocky().subscribe((response: GeneralParamsResponse) => {
      this.generalParams = response.datos.datosParametros;

      this.setGeneralParams();
      this.createGeneralParamsForm();
    });
  }

  onSaveGeneralParams() {
    const changedParams = this.getChangedFormParams();
    const saveGeneralParamsRequest = this.getGeneralParamsSaveRequest(changedParams);
    this.saveGeneralParams(saveGeneralParamsRequest);
  }

  saveGeneralParams(requestParams: GeneralParamsSaveRequest) {
    this.maintenanceService.saveGeneralParams(requestParams).subscribe(
      // eslint-disable-next-line
      (response: GeneralParamsSaveResponse) => {
        this.getGeneralParams();
        this.showMessage('Los parámetros se han modificado con éxito.');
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

  getFormParams(): GeneralParamSimple[] {
    const params: GeneralParamSimple[] = [];
    const formValue = this.generalParamsForm.value;
    Object.keys(formValue).forEach((key) => {
      const value = formValue[key].replace(',', '.');
      const param = {
        codigoParametro: key,
        valor: value
      };
      params.push(param);
    });
    return params;
  }

  getChangedFormParams(): GeneralParamSimple[] {
    const formValue = this.generalParamsForm.value;
    const touchedParams: GeneralParamSimple[] = [];
    Object.keys(this.generalParamsForm.controls).forEach((key) => {
      const currentControl = this.generalParamsForm.controls[key];
      if (currentControl.dirty) {
        const touchedParam = {
          codigoParametro: this.fromCamelCaseToUpperCaseSeparator(key, '_'),
          // valor: formValue[key],
          valor: this.parseDecimalStringToNumber(formValue[key])
        };
        touchedParams.push(touchedParam);
      }
    });
    return touchedParams;
  }

  getGeneralParamsSaveRequest(changedParams: GeneralParamSimple[]): GeneralParamsSaveRequest {
    const requestParams = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        parametros: changedParams
      }
    };
    return requestParams;
  }

  parseDecimalStringToNumber(value: string) {
    return value.replace(',', '.');
  }

  fromCamelCaseToUpperCaseSeparator(inputString: string, separator: string): string {
    const rex = /[A-Z]/g;
    const stringParts: string[] = [];
    let prevIndex: number = 0;
    const matches = [...inputString.matchAll(rex)];
    matches.forEach((match) => {
      stringParts.push(inputString.substring(prevIndex, match.index));
      if (match.index !== undefined) prevIndex = match.index;
    });
    stringParts.push(inputString.substring(prevIndex, inputString.length));
    const stringOutput = stringParts.join(separator).toUpperCase();
    return stringOutput;
  }

  getFormGroup() {
    // eslint-disable-next-line
    const formControls: any = {};
    this.generalParams.forEach((param) => {
      const validators = this.getValidators(param);
      formControls[param.nombre] = new FormControl(param.valor, validators);
    });
    return formControls;
  }

  setGeneralParams() {
    this.generalParamsLeftList = [];
    this.generalParamsRightList = [];
    this.generalParams.forEach((param, idx) => {
      param.mask = this.getMaskText(param);
      param.nombre = this.toCamelCase(param.codigoParametro);
      param.valor = param.valor.replace('.', ',');
      if (idx % 2 === 0) this.generalParamsLeftList.push(param);
      else this.generalParamsRightList.push(param);
    });
  }

  // eslint-disable-next-line complexity
  getMaskText(param: GeneralParam): string {
    switch (param.codigoParametro) {
      case 'TIPO_VENTA_MIN':
      case 'TIPO_VENTA_MAX':
        return 'LT';
      case 'FMAG_TIEMPO_LINEA':
      case 'FMAG_TIEMPO_TICKET':
        return 'SG';
      case 'DISTANCIA_MAX_CENTRO':
        return 'KM';
      case 'NUM_MIN_TICKET_PROP':
        return 'T';
      case 'PORC_VENTAS_APERTURA':
      case 'PORC_VENTAS_CIERRE':
      case 'USOPT_AJUSTE':
      case 'TENDENCIA_APERTURA':
        return '%';
      case 'FMAG_AJUSTE':
        return 'C';
      case 'DIAS_MIN_MAS_VENTA':
      case 'DIAS_VENTA':
        return 'Días';
      default:
        return '';
    }
  }

  // eslint-disable-next-line complexity
  getValidators(param: GeneralParam) {
    const validators = [Validators.required, Validators.min(0), Validators.max(500)];
    switch (param.codigoParametro) {
      case 'TIPO_VENTA_MIN':
      case 'TIPO_VENTA_MAX':
      case 'FMAG_TIEMPO_LINEA':
      case 'FMAG_TIEMPO_TICKET':
      case 'PORC_VENTAS_APERTURA':
      case 'PORC_VENTAS_CIERRE':
      case 'DISTANCIA_MAX_CENTRO':
      case 'FMAG_AJUSTE':
      case 'USOPT_AJUSTE':
        validators.push(Validators.pattern(/^\d{1,3}([,.]\d{1,2})?$/));
        break;
      case 'NUM_MIN_TICKET_PROP':
      case 'DIAS_MIN_MAS_VENTA':
      case 'TENDENCIA_APERTURA':
      case 'DIAS_VENTA':
        validators.push(Validators.pattern(/^\d{1,3}$/));
        break;
      default:
        validators.push(Validators.pattern(/^\d{1,3}([,.]\d{1,2})?$/));
        break;
    }
    return validators;
  }

  // eslint-disable-next-line
  toCamelCase(str: any) {
    const arr = str.match(/[a-z]+|\d+/gi);
    // eslint-disable-next-line
    return arr.map((m: any, i: any) => {
      let low = m.toLowerCase();
      if (i !== 0) {
        // eslint-disable-next-line
        low = low.split('').map((s: any, k: any) => (k === 0 ? s.toUpperCase() : s)).join``;
      }
      return low;
    }).join``;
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

  trackByParam = (index: number, param: GeneralParam) => param;
}
