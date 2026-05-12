import { Component, OnInit } from '@angular/core';
import { MDialogAlertData, MDialogService } from '@mercadona/components/dialog';
import { addBoldSvg, commonFileDownloadSvg, signBadgeCircleBoldSvg } from '@mercadona/icons/svg';
import { MIconService } from '@mercadona/icons';
import { MTranslateService } from '@mercadona/core/translate';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { LoadingService } from 'app/core/service/loading/loading.service';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { en, es, MChartData, MChartDataset, MChartGapDivider, pt } from '@mercadona/components/chart';
import { SalesDetailSharedDirective } from './sales-detail-shared';
import {
  SalesDetailRequestParams,
  OutputConsultaVentas,
  OutputConsultaVentasVentaMesSalida
} from '../../../../api/models/sales.interface';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { AuthenticationService } from '../../../../core/service/auth/autentication.service';
import * as d3 from 'd3';

@Component({
  selector: 'app-sales-detail',
  templateUrl: './sales-detail.component.html',
  styleUrls: ['./sales-detail.component.scss']
})
export class SalesDetailComponent extends SalesDetailSharedDirective implements OnInit {
  idColorSalida1Main = '#15612F';
  idColorSalida1Hover = '#144421';
  idColorSalida2Main = '#F1C22C';
  idColorSalida2Hover = '#E6B40F';
  idColorSalida3Main = '#90CB9F';
  idColorSalida3Hover = '#6BB27E';
  idColorVtaAtipicaMain = '#F58484';
  idColorVtaAtipicaHover = '#FC5B5B';
  idColorLblGapDivider = '#696969';

  data: MChartDataset[] = [];
  namespaceData: string[] = [];

  showChartLegend: boolean = true;

  userName: string | undefined;
  centerInfoTitle: string = '';

  showChartData: boolean = false;

  outputConsultaVentas: OutputConsultaVentas;

  chartGapDivider: MChartGapDivider[] = [];

  constructor(
    private calculationService: CalculationService,
    private iconService: MIconService,
    private dialogService: MDialogService,
    protected translateService: MTranslateService,
    private authTokenService: MAuthTokenService,
    private authenticationService: AuthenticationService,
    protected mSnackbarService: MSnackbarService,
    private loadingService: LoadingService
  ) {
    super(translateService, mSnackbarService);
    iconService.registerIcon(commonFileDownloadSvg, addBoldSvg, signBadgeCircleBoldSvg);
  }

  ngOnInit(): void {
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

  setSelectedCenterInfo(selectedCenterInfo: string) {
    this.centerInfoTitle = selectedCenterInfo;
  }

  visualizeData(request: SalesDetailRequestParams) {
    this.showChartData = false;
    this.namespaceData = [];
    request.fechas.forEach((element) => {
      this.namespaceData.push(this.getStringDateDescription(element, true));
    });

    this.data = [];

    this.calculationService.postCalculoConsultaVentas(request.input).subscribe(
      // eslint-disable-next-line complexity
      (resp: OutputConsultaVentas) => {
        this.showChartLegend = false;
        this.outputConsultaVentas = resp;

        if (resp.datos.ventaMes.length !== 0) {
          resp.datos.ventaMes.forEach((ventaMes) => {
            const fecha: string = this.getStringDateDescription(ventaMes.fecha, true);
            ventaMes.listaSalidas.forEach((sal) => {
              if (sal.codigoSalida !== -1) {
                this.showChartLegend = true;
              }
              const mChartData: MChartData = this.getChartData(fecha, sal);

              let mChartDataset: MChartDataset | undefined = this.data.find(
                (ele) => ele.label === this.getLabelSalida(sal)
              );
              if (!mChartDataset) {
                mChartDataset = {
                  label: this.getLabelSalida(sal),
                  mainColor: this.getColorChartMain(sal),
                  hoverColor: this.getColorChartHover(sal),
                  gradientColor: this.getColorChartMain(sal),
                  data: []
                };
                this.data.push(mChartDataset);
              }
              (mChartDataset.data as MChartData[]).push(mChartData);
            });
          });

          if (this.data.length === 1) {
            this.showChartLegend = false;
            const mChartData: MChartData[] = [];
            const chartDataset: MChartDataset = this.data[0];
            const mChartDataset: MChartDataset = {
              label: '',
              data: [],
              mainColor: chartDataset.mainColor,
              hoverColor: chartDataset.hoverColor
            };
            mChartDataset.data = mChartData;
            (chartDataset.data as MChartData[]).forEach((ele) => {
              mChartData.push({ name: ele.fecha, value: 0 });
            });
            this.data.push(mChartDataset);
          }

          //Si solo hay un dataset se mete otro vacío para que pinte la label (con uno solo no la pinta)
          if (this.data.length === 1) {
            const mChartData: MChartData[] = [];
            const chartDataset: MChartDataset = this.data[0];
            const mChartDataset: MChartDataset = { label: '', data: [] };
            mChartDataset.data = mChartData;
            (chartDataset.data as MChartData[]).forEach((ele) => {
              mChartData.push({ name: ele.fecha, value: 0 });
            });
            this.data.push(mChartDataset);
          }

          //Se pintan las lineas de venta punta y media
          // const f = this.getDataFormatter();
          this.chartGapDivider = [];

          const ventaMax = this.parseSaleNumber(resp.datos.ventaMaxima);
          const ventaMed = this.parseSaleNumber(resp.datos.ventaMedia);
          const ventaMaxString = ventaMax.toString().replace('.', ',');
          const ventaMedString = ventaMed.toString().replace('.', ',');

          this.chartGapDivider.push(this.getGapDivider(`Venta Máxima: ${ventaMaxString}M€`, ventaMax));
          this.chartGapDivider.push(this.getGapDivider(`Venta Media: ${ventaMedString}M€`, ventaMed));

          this.showChartData = true;
        } else {
          this.openAlertDialog('Este centro no esta abierto, por lo tanto, no tiene venta.');
        }
      },
      (err) => {
        this.showMessage('Error:', `Error ${err.status}. ${err.statusText}`);
      }
    );
  }

  private parseSaleNumber(value: number) {
    const valueToMillions = value / 1000000;
    const parsedValue = ((valueToMillions * 100) / 100).toFixed(3);
    return Number(parsedValue);
  }

  private getColorChartMain(sal: OutputConsultaVentasVentaMesSalida) {
    return sal.codigoSalida === 2
      ? this.idColorSalida2Main
      : sal.codigoSalida === 3
      ? this.idColorSalida3Main
      : this.idColorSalida1Main;
  }

  private getColorChartHover(sal: OutputConsultaVentasVentaMesSalida) {
    return sal.codigoSalida === 2
      ? this.idColorSalida2Hover
      : sal.codigoSalida === 3
      ? this.idColorSalida3Hover
      : this.idColorSalida1Hover;
  }

  private getDataFormatter() {
    const lang: string = this.translateService.getActiveLang();
    const loc = lang === 'pt' ? d3.formatLocale(pt) : lang === 'en' ? d3.formatLocale(en) : d3.formatLocale(es);
    return loc.format('.4r');
  }

  private getGapDivider(labelValue: string, chartValue: number): MChartGapDivider {
    return {
      value: chartValue,
      label: labelValue,
      color: this.idColorLblGapDivider,
      showLine: true,
      hideLabelBorder: true,
      labelPosition: 'outside'
    };
  }

  // eslint-disable-next-line complexity
  private getChartData(fecha: string, sal: OutputConsultaVentasVentaMesSalida) {
    let ventaMes;
    if (sal.ventaMes !== 0 || sal.ventaMes !== undefined) {
      const venta = sal.ventaMes / 1000000;
      ventaMes = parseFloat(venta.toFixed(3));
    } else {
      ventaMes = sal.ventaMes;
    }
    const mChartData: MChartData = { name: fecha, value: ventaMes };
    mChartData.variacionVentas = sal.variacionVentas;
    mChartData.ventaAtipica = sal.marcaVentaAtipica;
    if (sal.marcaVentaAtipica === 1) {
      //mChartData.mainColor = this.idColorVentaAtipica;
      //mChartData.hoverColor = this.idColorVentaAtipicaHover;
      mChartData.mainColor = this.idColorVtaAtipicaMain;
      mChartData.hoverColor = this.idColorVtaAtipicaHover;
      mChartData.gradientColor = this.getColorChartMain(sal);
    }
    return mChartData;
  }

  // private getColorChart(sal: OutputConsultaVentasVentaMesSalida) {
  //   return (sal.codigoSalida === 2)?this.idColorSalida2:(sal.codigoSalida === 3)?this.idColorSalida3:this.idColorSalida1;
  // }

  private getLabelSalida(sal: OutputConsultaVentasVentaMesSalida): string {
    const label =
      !sal.codigoSalida || sal.codigoSalida === -1 ? this.centerInfoTitle : 'Salida ' + sal.codigoSalida.toString();
    return label;
  }

  private openAlertDialog(msg: string) {
    const dialogConfirmDialogData: MDialogAlertData = {
      message: msg,
      infoLabel: 'Atención',
      buttonLabel: 'Aceptar'
    };
    this.dialogService.openAlert(dialogConfirmDialogData);
  }
}
