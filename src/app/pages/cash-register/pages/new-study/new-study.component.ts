import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { addBoldSvg, commonFileDownloadSvg, signBadgeCircleBoldSvg } from '@mercadona/icons/svg';
import { MSnackbarConfig, MSnackbarService } from '@mercadona/components/snackbar';
import { MIconService } from '@mercadona/icons';
import { MTranslateService } from '@mercadona/core/translate';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import {
  CalculationDataProposal,
  RecalculationDataProposal,
  CalculationDataOrder,
  CalculationByCenterRequest,
  CalculationByCodeRequest,
  CalculationInfoResponse,
  RecalculationInfoResponse,
  CalculationPreviousRequest,
  CalculationForSaveRequest,
  CalculationForSaveResponse,
  CalculationDataProposalToSave,
  PetitionMasiveResponse
} from 'app/api/models/calculation.interface';
import { NeedDataDetail, NeedDataSummary } from 'app/api/models/need-data.interface';
import { CenterStructure } from 'app/api/models/center.interface';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { LoadingService } from 'app/core/service/loading/loading.service';
import { NewStudySharedDirective } from './new-study-shared';
import { SendWorksModalComponent } from 'app/pages/cash-register/pages/new-study/modals/send-works-modal/send-works-modal.component';

@Component({
  selector: 'app-new-study',
  templateUrl: './new-study.component.html',
  styleUrls: ['./new-study.component.scss']
})
export class NewStudyComponent extends NewStudySharedDirective implements OnInit {
  userName: string | undefined;
  selectedCenterCode: number = 0;
  historicalCenterCode: number = 0;
  historicalCalculationCode: string | undefined;
  calculationTypeSelected: number = 1;
  calculationRequestCode: number = 0;
  calculationResponseCode: number = 0;
  currentCenterInfoTitle: string = '';
  centerInfoTitle: string = '';
  isPreviousStudy: boolean = false;
  previousStudyRequestParams: CalculationPreviousRequest;
  proposalData: CalculationDataProposal[] = [];
  isProposalSend: boolean | undefined = false;
  reductionOrderData: CalculationDataOrder[] = [];
  isReductionOrderSend: boolean | undefined = false;
  basketOrderData: CalculationDataOrder[] = [];
  isBasketOrderSend: boolean | undefined = false;
  creationDate?: string;
  modificationDate?: string;
  studyStatusCode?: number = -1;
  studyStatusDescription?: string;
  studyCommentForm!: FormGroup;
  studyComment: string = '';
  needDetailData: NeedDataDetail[] = [];
  needSummaryData: NeedDataSummary[] = [];
  startGetCalcDate: Date;
  anchorSelection: boolean;
  selectedTabIndex: number = 0;
  proposalUpdate: boolean;
  reductionOrderUpdate: boolean;
  basketOrderUpdate: boolean;
  editedProposals: CalculationDataProposal[] = [];
  lastProposalEditedUpdated: CalculationDataProposal;
  centerInfoFromHistorical: string;
  showDataContainer: boolean = false;
  sendWorksBtnDisabled: boolean = true;
  saveBtnDisabled: boolean = true;
  isMasivo: boolean = false;
  peticionMasivo: PetitionMasiveResponse;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private formBuilder: FormBuilder,
    private calculationService: CalculationService,
    private iconService: MIconService,
    private dialogService: MDialogService,
    private translateService: MTranslateService,
    private authTokenService: MAuthTokenService,
    private loadingService: LoadingService,
    private mSnackbarService: MSnackbarService
  ) {
    super();
    iconService.registerIcon(commonFileDownloadSvg, addBoldSvg, signBadgeCircleBoldSvg);
    const data = this.router.getCurrentNavigation()?.extras.state;
    this.historicalCalculationCode = data?.code;
    this.historicalCenterCode = data?.centerCode;
    this.centerInfoFromHistorical = `${data?.centerCode} - ${data?.centerName}`;
  }

  ngOnInit(): void {
    this.getUserName();
    this.createStudyCommentForm();
    if (this.historicalCalculationCode !== undefined) {
      const calculationByCodeParams = this.getCalculationParams(
        Number(this.historicalCalculationCode),
        'codigoCalculo'
      );
      this.getPreviousCalculation(calculationByCodeParams, true);
    }
    this.sumTotal([
      this.proposalData.length,
      this.reductionOrderData.length,
      this.basketOrderData.length,
      this.needDetailData.length
    ]);
    this.getMasiveCalculation();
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

  createStudyCommentForm(): void {
    this.studyCommentForm = this.formBuilder.group({
      comment: [{ value: '', disabled: false }, [Validators.maxLength(3000)]]
    });
  }

  changeTab(event: number) {
    if (event === 1) {
      this.reductionOrderUpdate = !this.reductionOrderUpdate;
    } else if (event === 2) {
      this.basketOrderUpdate = !this.basketOrderUpdate;
    } else {
      this.proposalUpdate = !this.proposalUpdate;
    }
  }

  emptyPreviousCalculationResults() {
    this.currentCenterInfoTitle = '';
    this.proposalData = [];
    this.reductionOrderData = [];
    this.basketOrderData = [];
    this.needDetailData = [];
    this.needSummaryData = [];
    this.creationDate = '';
    this.modificationDate = '';
    this.studyStatusCode = 0;
    this.studyStatusDescription = '';
    this.studyCommentForm.controls.comment.setValue('');
  }

  getMasiveCalculation() {
    const params = this.getMasiveCalculationParams();

    this.calculationService.getMasivo(params).subscribe(
      // eslint-disable-next-line
      (response: PetitionMasiveResponse) => {
        if (response.datos.codigoPeticion !== null) {
          this.isMasivo = true;
          this.peticionMasivo = response;
        }
      },
      // eslint-disable-next-line
      (err) => {
        this.showMessage('No ha sido posible visualizar masivos pendientes.');
      }
    );
  }
  getMasiveCalculationParams() {
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCentro: -1
      }
    };
    return params;
  }

  setCalculationInfo(calculationInfoResponse: CalculationInfoResponse, isPrevious: boolean) {
    this.showDataContainer = true;
    const calculationInfo = calculationInfoResponse.datos;
    this.currentCenterInfoTitle = this.centerInfoTitle;
    this.calculationResponseCode = calculationInfo.codigoCalculo;
    this.proposalData = calculationInfo.datosPropuesta;
    this.reductionOrderData = calculationInfo.datosOrdenReduccion;
    this.basketOrderData = calculationInfo.datosOrdenCajaCesta;
    this.needDetailData = calculationInfo.datosNecesidadDetalle;
    this.needSummaryData = calculationInfo.datosNecesidadResumen;
    this.studyComment = calculationInfo.comentarioEstudio;
    this.studyCommentForm.controls.comment.setValue(calculationInfo.comentarioEstudio);
    this.isPreviousStudy = isPrevious;
    this.isProposalSend = calculationInfo.propuestaEnviada;
    this.isReductionOrderSend = calculationInfo.ordenReduccionEnviado;
    this.isBasketOrderSend = calculationInfo.ordenCajaCestaEnviado;
    if (isPrevious) {
      this.creationDate = this.parseDate(calculationInfo.fechaCreacion);
      this.modificationDate = this.parseDate(calculationInfo.fechaModificacion);
      this.studyStatusCode = calculationInfo.numEstadoEstudio;
      this.studyStatusDescription = calculationInfo.descEstadoEstudio;
    } else {
      this.studyStatusCode = 0;
    }
    this.setActionBtnStatus();

    this.sumTotal([
      this.proposalData?.length,
      this.reductionOrderData?.length,
      this.basketOrderData?.length,
      this.needDetailData?.length
    ]);
  }

  setActionBtnStatus() {
    if (this.studyStatusCode === 2) {
      this.sendWorksBtnDisabled = true;
      this.saveBtnDisabled = false;
    } else {
      this.sendWorksBtnDisabled = false;
      this.saveBtnDisabled = false;
    }
  }

  setPreviousStudyRequestParams(calculationInfoResponse: CalculationInfoResponse) {
    const calculationInfo = calculationInfoResponse.datos;
    //Cuando el tipo de cálculo es Apertura(3) se transforma a Salida(1)
    let calculationTypeToSet;
    if (calculationInfo.tipoCalculo === 3) {
      calculationTypeToSet = 2;
    } else {
      calculationTypeToSet = calculationInfo.tipoCalculo;
    }
    const params = {
      codigoCentro: calculationInfo.codigoCentro,
      marcaFechas: calculationInfo.marcaFechas,
      tipoCalculo: calculationTypeToSet,
      diasMasVenta: calculationInfo.diasMasVenta,
      fechas: calculationInfo.fechas,
      variacion: calculationInfo.variacion
    };
    this.previousStudyRequestParams = params;
  }

  getCalculationInfo(requestCode: number) {
    this.selectedTabIndex = 0;
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoPeticion: requestCode
      }
    };
    const errorResponse =
      'Se ha producido un error a la hora de calcular el centro. Contacte con el equipo de Soporte.';
    this.calculationService.getCalculationInfo(params).subscribe(
      // eslint-disable-next-line
      (response: CalculationInfoResponse) => {
        if (response.datos.numEstadoCalculo === 2) {
          this.selectedTabIndex = 0;
          this.setCalculationInfo(response, false);
          this.loadingService.hide();
        } else if (response.datos.numEstadoCalculo === 3) {
          this.loadingService.hide();
          this.openAlertDialog(errorResponse);
        } else {
          const execRefDate = new Date();
          const firstExecDiffDate = execRefDate.getTime() - this.startGetCalcDate.getTime();
          if (firstExecDiffDate < 60000) {
            setTimeout(() => {
              this.getCalculationInfo(this.calculationRequestCode);
            }, 2000);
          } else {
            this.loadingService.hide();
            this.openAlertDialog(errorResponse);
          }
        }
      },
      (err) => {
        this.loadingService.hide();
        if (err.status === 500) {
          this.openAlertDialog(errorResponse);
        }
      }
    );
  }

  onRequestPreviousCalculation(centerInfo: CenterStructure) {
    const calculationByCenterParams = this.getCalculationParams(centerInfo.codigo, 'codigoCentro');
    this.getPreviousCalculation(calculationByCenterParams);
  }

  getCalculationParams(code: number, type: string) {
    let data = {};
    if (type === 'codigoCalculo') {
      data = { codigoCalculo: code };
    } else if (type === 'codigoCentro') {
      data = { codigoCentro: code };
    }
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: data
    };
    return params;
  }

  getPreviousCalculation(params: CalculationByCenterRequest | CalculationByCodeRequest, isFromHistorical?: boolean) {
    this.selectedTabIndex = 0;
    this.calculationService.getPreviousCalculation(params).subscribe(
      (response: CalculationInfoResponse) => {
        if (response.datos.codigoCalculo !== null) {
          this.setPreviousStudyRequestParams(response);
          this.setCalculationInfo(response, true);
        } else {
          this.isPreviousStudy = false;
          this.emptyPreviousCalculationResults();
        }
        if (isFromHistorical) {
          this.currentCenterInfoTitle = this.centerInfoFromHistorical;
        }
      },
      (err) => {
        // eslint-disable-next-line no-prototype-builtins
        if (err.hasOwnProperty('error')) {
          this.openAlertDialog(err.error.error.detalles[0]);
        } else {
          this.openAlertDialog('Se ha producido un error en la obtención del calculo previo');
        }
      }
    );
  }

  setCalculationRequestCode(code: number) {
    this.calculationRequestCode = code;
    this.loadingService.show();
    this.startGetCalcDate = new Date();
    this.getCalculationInfo(code);
  }

  setSelectedCenterInfo(selectedCenterInfo: CenterStructure) {
    this.selectedCenterCode = selectedCenterInfo.codigo;
    this.calculationRequestCode = 0;
    this.centerInfoTitle = `${selectedCenterInfo.codigo} - ${selectedCenterInfo.nombre}`;
  }

  openAlertDialog(msg: string) {
    const dialogConfirmDialogData: MDialogAlertData = {
      message: msg,
      infoLabel: 'Atención',
      buttonLabel: 'Aceptar'
    };
    this.dialogService.openAlert(dialogConfirmDialogData);
  }

  parseDate(stringDate: string | undefined): string {
    const dateParts = stringDate?.split('-');
    let parsedDate = '';
    if (dateParts !== undefined) {
      parsedDate = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
    }
    return parsedDate;
  }

  // eslint-disable-next-line complexity
  onEditedProposal(proposal: CalculationDataProposal) {
    const editedProposalsToRecalculate: RecalculationDataProposal[] = [];
    if (this.editedProposals.length === 0) {
      this.editedProposals.push(proposal);
    } else {
      const proposalCoincidence = this.editedProposals.findIndex(
        (editedProposal) =>
          editedProposal.codigoSalida === proposal.codigoSalida &&
          editedProposal.codigoTipoCaja === proposal.codigoTipoCaja
      );
      //Si se vuelve a editar una propuesta anteriormente editada
      //Debe eliminarse la anterior y sustituir
      if (proposalCoincidence !== -1) {
        this.editedProposals[proposalCoincidence] = proposal;
      } else {
        this.editedProposals.push(proposal);
      }
    }
    this.editedProposals.forEach((editedProposal) => {
      const proposalToSave = {
        codigoSalida: editedProposal.codigoSalida,
        codigoTipoCajaNecesidad: editedProposal.codigoTipoCaja,
        numNecesidad: Number(editedProposal.numPropuesto)
      };
      editedProposalsToRecalculate.push(proposalToSave);
    });
    this.sendProposalToRecalculate(editedProposalsToRecalculate, proposal);
  }

  sendProposalToRecalculate(proposals: RecalculationDataProposal[], lastProposalEdited: CalculationDataProposal) {
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCalculo: this.calculationResponseCode,
        propuestasPorSalida: proposals
      }
    };
    this.calculationService.getRecalculationInfo(params).subscribe(
      (resp: RecalculationInfoResponse) => {
        this.reductionOrderData = resp.datos.datosOrdenReduccion;
        this.basketOrderData = resp.datos.datosOrdenCajaCesta;
        this.checkProposalAsUpdated(lastProposalEdited);
        this.lastProposalEditedUpdated = lastProposalEdited;
      },
      (err) => {
        // eslint-disable-next-line
        console.log(err);
        this.showMessage('No ha sido posible realizar la operación con la propuesta especificada.');
        this.restoreProposal(lastProposalEdited);
      }
    );
  }

  checkProposalAsUpdated(proposalEdited: CalculationDataProposal) {
    const indexFound = this.proposalData.findIndex((proposal) => proposal.id === proposalEdited.id);
    this.proposalData[indexFound].isEdited = true;
  }

  restoreProposal(proposalEdited: CalculationDataProposal) {
    const indexFound = this.proposalData.findIndex((proposal) => proposal.id === proposalEdited.id);
    const previousProposal = Number(proposalEdited.proposal);
    this.proposalData[indexFound].numPropuesto = previousProposal;
  }

  showMessage(messageText: string) {
    const options: MSnackbarConfig = {
      message: messageText,
      action: 'Cerrar'
    };
    this.mSnackbarService.create(options);
  }

  onEditOrder(edited: boolean) {
    if (edited) {
      if (this.studyStatusCode === 1) {
        this.saveBtnDisabled = true;
      }
    }
  }

  // eslint-disable-next-line
  onProposalValueChanged(proposal: CalculationDataProposal) {
    if (this.studyStatusCode === 1) {
      this.saveBtnDisabled = true;
    }
  }

  /*LÓGICA DE GUARDADO DE ESTUDIO */

  onSaveStudy() {
    const errorMsg = this.getOrdersErrors();
    if (errorMsg === '') {
      const editedProposalsToSave = this.getEditedProposalsToSave();
      const saveStudyRequestParams = this.getSaveStudyParams(editedProposalsToSave);
      this.saveStudy(saveStudyRequestParams);
    } else {
      this.openAlertDialog(errorMsg);
    }
  }

  // eslint-disable-next-line complexity
  getOrdersErrors(): string {
    const hasDuplicateReductionOrders = this.hasDuplicateOrders(this.reductionOrderData, 'reduction');
    const hasDuplicateBasketOrders = this.hasDuplicateOrders(this.basketOrderData, 'basket');
    const hasUndefinedReductionOrders = this.hasUndefinedEditedOrders(this.reductionOrderData);
    const hasUndefinedBasketOrders = this.hasUndefinedEditedOrders(this.basketOrderData);
    const hasExceedMaxReductionOrders = this.hasOrderExceedMax(this.reductionOrderData, 'reduction');
    let errorMsg = '';
    if (hasDuplicateReductionOrders) {
      errorMsg += 'El orden de reducción introducido ya está incluido. ';
    }
    if (hasDuplicateBasketOrders) {
      errorMsg += 'El orden de caja cesta introducido ya está incluido. ';
    }
    if (hasExceedMaxReductionOrders) {
      errorMsg += 'El total de cajas del orden de reducción introducido supera la propuesta. ';
    }
    if (hasDuplicateReductionOrders || hasDuplicateBasketOrders || hasExceedMaxReductionOrders) {
      errorMsg += 'Por favor, revise los datos. ';
    }
    if (hasUndefinedReductionOrders) {
      errorMsg += 'Los datos introducidos en orden de reducción no son correctos. Debe incluir valores numéricos. ';
    }
    if (hasUndefinedBasketOrders) {
      errorMsg += 'Los datos introducidos en orden caja cesta no son correctos. Debe incluir valores numéricos. ';
    }
    return errorMsg;
  }

  getEditedProposalsToSave() {
    const editedProposals = this.proposalData.filter((proposal) => proposal.isEdited === true);
    const editedProposalsToSave: CalculationDataProposalToSave[] = [];
    editedProposals.forEach((editedProposal) => {
      const proposalToSave = {
        codigoSalida: editedProposal.codigoSalida,
        codigoTipoCaja: editedProposal.codigoTipoCaja,
        numNecesidad: Number(editedProposal.numPropuesto)
      };
      editedProposalsToSave.push(proposalToSave);
    });
    return editedProposalsToSave;
  }

  hasOrderExceedMax(orders: CalculationDataOrder[], orderType: string) {
    let hasExceed = false;
    const firstOrders = orders.filter((order) => order.numOrden === 1);
    // eslint-disable-next-line complexity
    firstOrders.forEach((order) => {
      const maxExitOrder = orders.find((element) => element.codigoSalida === order.codigoSalida);
      if (
        orderType === 'reduction' &&
        order.numCajasTipo1 !== undefined &&
        order.numCajasTipo2 !== undefined &&
        order.numCajasTipo3 !== undefined
      ) {
        const orderValue = Number(order.numCajasTipo1) + Number(order.numCajasTipo2) + Number(order.numCajasTipo3);
        if (
          maxExitOrder?.numCajasTipo1 !== undefined &&
          maxExitOrder?.numCajasTipo2 !== undefined &&
          maxExitOrder?.numCajasTipo3 !== undefined
        ) {
          const maxExitOrderValue =
            maxExitOrder.numCajasTipo1 + maxExitOrder.numCajasTipo2 + maxExitOrder.numCajasTipo3;
          if (orderValue > maxExitOrderValue) {
            hasExceed = true;
          }
        }
      }
    });
    return hasExceed;
  }

  hasDuplicateOrders(orders: CalculationDataOrder[], orderType: string) {
    // eslint-disable-next-line
    orders.forEach((order) => {
      if (order.numCajasTipo1 === undefined) {
        order.numCajasTipo1 = 0;
      }
      if (order.numCajasTipo2 === undefined) {
        order.numCajasTipo2 = 0;
      }
      if (order.numCajasTipo3 === undefined) {
        order.numCajasTipo3 = 0;
      }
      if (orderType === 'basket') {
        if (order.numCajasTipo4 === undefined) {
          order.numCajasTipo4 = 0;
        }
      }
    });
    // eslint-disable-next-line
    let valueArr: any;
    if (orderType === 'reduction') {
      valueArr = orders.map(
        (item) => `${item.codigoSalida}-${item.numCajasTipo1}-${item.numCajasTipo2}-${item.numCajasTipo3}`
      );
    } else {
      valueArr = orders.map(
        (item) =>
          `${item.codigoSalida}-${item.numCajasTipo1}-${item.numCajasTipo2}-${item.numCajasTipo3}-${item.numCajasTipo4}`
      );
    }
    // eslint-disable-next-line
    const hasDuplicate = valueArr.some((val: any, i: any) => valueArr.indexOf(val) !== i);
    return hasDuplicate;
  }

  hasUndefinedEditedOrders(orders: CalculationDataOrder[]) {
    const editedOrders = orders.filter((order) => order.newRegister === true);
    let hasEmptyOrders = false;
    editedOrders.forEach((editedOrder) => {
      Object.values(editedOrder).forEach((val) => {
        if (val === undefined || val === '') {
          hasEmptyOrders = true;
        }
      });
    });
    return hasEmptyOrders;
  }

  getSaveStudyParams(editedProposalsToSave: CalculationDataProposalToSave[]): CalculationForSaveRequest {
    const studyComment: string = this.studyCommentForm.get('comment')?.value;
    const reductionDataOrderFormatted = this.formatReductionOrderData();
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCalculo: this.calculationResponseCode,
        comentarioEstudio: studyComment,
        datosPropuesta: editedProposalsToSave,
        datosOrdenReduccion: reductionDataOrderFormatted,
        datosOrdenCajaCesta: this.basketOrderData
      }
    };
    return params;
  }

  formatReductionOrderData(): CalculationDataOrder[] {
    this.reductionOrderData.forEach((element) => {
      if (element.isSelected === true) {
        element.marcaEnvioObras = 1;
      } else {
        element.marcaEnvioObras = 0;
      }
    });
    const reductionOrderDataEdited = this.reductionOrderData.map((o) => {
      const reductionOrderFormated = {
        codigoSalida: o.codigoSalida,
        numOrden: o.numOrden,
        codigoTipoCaja1: o.codigoTipoCaja1,
        codigoTipoCaja2: o.codigoTipoCaja2,
        codigoTipoCaja3: o.codigoTipoCaja3,
        numCajasTipo1: o.numCajasTipo1,
        numCajasTipo2: o.numCajasTipo2,
        numCajasTipo3: o.numCajasTipo3,
        codigoTipoReduccion: o.codigoTipoReduccion,
        marcaEnvioObras: o.marcaEnvioObras,
        marcaUsuario: o.marcaUsuario,
        numCmCubas: o.numCmCubas
      };
      return reductionOrderFormated;
    });
    return reductionOrderDataEdited;
  }

  saveStudy(params: CalculationForSaveRequest) {
    this.calculationService.saveCalculation(params).subscribe(
      // eslint-disable-next-line
      (resp: CalculationForSaveResponse) => {
        this.showMessage('El estudio se ha guardado con éxito.');
        this.router.navigate(['/cajas/historico-estudios']);
      },
      // eslint-disable-next-line
      (err) => {
        this.showMessage('No ha sido posible realizar la operación de guardado.');
      }
    );
  }

  /*LÖGICA DE ENVÏO A OBRAS */

  onOpenSendWorksModal() {
    let ordersToSend;
    const selectedReductionOrders = this.reductionOrderData.filter((order) => order.isSelected === true);
    if (this.selectedTabIndex === 2) {
      ordersToSend = this.basketOrderData;
    } else {
      ordersToSend = selectedReductionOrders;
    }
    const datos = {
      selectedTab: this.selectedTabIndex,
      orders: ordersToSend
    };
    const modalConfig = {
      data: datos
    };
    const ref = this.dialogService.open(SendWorksModalComponent, modalConfig);
    ref.afterClosed().subscribe((response) => {
      if (response?.hasToSend === true) {
        this.onSaveAndSendCalculation();
      }
    });
  }

  onSaveAndSendCalculation() {
    const errorMsg = this.getOrdersErrors();
    if (errorMsg === '') {
      const saveAndSendStudyParams = this.getSaveAndSendStudyParams();
      this.saveAndSendStudy(saveAndSendStudyParams);
    } else {
      this.openAlertDialog(errorMsg);
    }
  }

  getSaveAndSendStudyParams(): CalculationForSaveRequest {
    let centerCode;
    if (this.selectedCenterCode === 0) {
      centerCode = this.historicalCenterCode;
    } else {
      centerCode = this.selectedCenterCode;
    }
    const hasSendBasketOrders = this.selectedTabIndex === 2 ? true : false;
    const editedProposalsToSave = this.getEditedProposalsToSave();
    const studyComment: string = this.studyCommentForm.get('comment')?.value;
    const reductionDataOrderFormatted = this.formatReductionOrderData();
    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCalculo: this.calculationResponseCode,
        comentarioEstudio: studyComment,
        datosPropuesta: editedProposalsToSave,
        datosOrdenReduccion: reductionDataOrderFormatted,
        datosOrdenCajaCesta: this.basketOrderData,
        codigoCentro: centerCode,
        marcaEnvioObras: true,
        marcaEnvioPropuesta: true,
        marcaEnvioOrdenReduccion: true,
        marcaEnvioOrdenCajaCesta: hasSendBasketOrders
      }
    };
    return params;
  }

  saveAndSendStudy(params: CalculationForSaveRequest) {
    this.calculationService.saveCalculation(params).subscribe(
      // eslint-disable-next-line
      (resp: CalculationForSaveResponse) => {
        this.showMessage('El estudio se ha enviado a obras con éxito.');
        this.router.navigate(['/cajas/historico-estudios']);
      },
      (err) => {
        // eslint-disable-next-line no-prototype-builtins
        if (err.hasOwnProperty('error')) {
          this.openAlertDialog(err.error.error.detalles[0]);
        } else {
          this.openAlertDialog('Se ha producido un error al enviar el estudio a obras.');
        }
      }
    );
  }
}
