import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MTranslateService } from '@mercadona/core/translate';
import { MIconService } from '@mercadona/icons';
import { cogSvg } from '@mercadona/icons/svg';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import {
  CalculationHistoryFilterRequest,
  CalculationHistoryResponse,
  CalculationHistoryInfo
} from 'app/api/models/calculation.interface';

@Component({
  selector: 'app-historical-search',
  templateUrl: './historical-search.component.html',
  styleUrls: ['./historical-search.component.scss']
})
export class HistoricalSearchComponent {
  userName: string | undefined;
  calculationHistoryData: CalculationHistoryInfo[] = [];

  constructor(
    private router: Router,
    private calculationService: CalculationService,
    private authTokenService: MAuthTokenService,
    private translateService: MTranslateService,
    private iconService: MIconService
  ) {
    iconService.registerIcon(cogSvg);
  }

  onGetHistorical(calculationParams: CalculationHistoryFilterRequest) {
    this.getHistoricCalculationByFilter(calculationParams);
  }

  getHistoricCalculationByFilter(calculationParams: CalculationHistoryFilterRequest) {
    this.calculationService.getHistoricCalculation(calculationParams).subscribe(
      (response: CalculationHistoryResponse) => {
        this.calculationHistoryData = response.datos.datosEstudios;
      },
      (err) => {
        // eslint-disable-next-line
        console.log(err);
      }
    );
  }

  redirectToPage($myParam: string = '') {
    const navigationDetails: string[] = [];
    if ($myParam.length) {
      navigationDetails.push($myParam);
    }
    this.router.navigate(navigationDetails);
  }
}
