import { Component, Inject, Input, OnDestroy, OnInit } from '@angular/core';
import { M_DIALOG_DATA } from '@mercadona/components/dialog';
import { GeographyRule } from '@pages/planograms/model';
import { TornilloDetalle } from '@pages/planograms/pages/new-planogram/models/tornillo-detalle.class';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { ProductService } from '@pages/planograms/service/product.service';
import { FamiliasSummary, LogisticVariableDetail, ProductDetail, Tornillo } from 'app/api/models';
import { Subscription, zip } from 'rxjs';
import { first, map } from 'rxjs/operators';
import { MIconService } from '@mercadona/icons';
import { removeBoldSvg } from '@mercadona/icons/svg';

@Component({
  selector: 'app-modal-product-item-detail',
  templateUrl: './modal-product-item-detail.component.html',
  styleUrls: ['./modal-product-item-detail.component.scss']
})
export class ModalProductItemDetailComponent implements OnInit, OnDestroy {
  @Input() codPlanogram: number | null = null;

  constructor(
    @Inject(M_DIALOG_DATA) public tornilloSeleccionado: Tornillo,
    private productService: ProductService,
    private planogramService: PlanogramService,
    private newPlanogramService: NewPlanogramService,
    mIconService: MIconService
  ) {
    mIconService.registerIcon(removeBoldSvg);
  }

  familiesCode: number[] = [];
  geographicRules: GeographyRule[] = [];
  typeEightStore: boolean = false;
  familiesSelected: FamiliasSummary[] = [];

  private subscriptions: Subscription[] = [];

  public tornilloDetalle: TornilloDetalle;

  ngOnInit(): void {
    this.createStateStream();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((s) => s.unsubscribe());
  }

  trackByFn = (index: number, item: LogisticVariableDetail) => item;

  private createStateStream = () => {
    zip(
      this.planogramService.structurs$,
      this.planogramService.familiesSelected$,
      this.newPlanogramService.geographicRules$,
      this.newPlanogramService.typeEightStore$
    )
      .pipe(
        first(),
        map(([structurs, families, geographicRules, typeEightStore]) => ({
          structurs,
          families,
          geographicRules,
          typeEightStore
        }))
      )
      .subscribe(({ families, geographicRules, typeEightStore }) => {
        this.familiesSelected = families;
        this.familiesCode = families.map((f) => f.clave);
        this.geographicRules = geographicRules;
        this.typeEightStore = typeEightStore;
        this.getInformacionTornillo(
          this.tornilloSeleccionado.codigo,
          this.codPlanogram,
          this.typeEightStore,
          this.familiesSelected,
          this.geographicRules
        );
      });
  };

  private getInformacionTornillo = (
    codigo: number,
    codPlanogram: number | null,
    typeEightStore: boolean,
    families: FamiliasSummary[],
    geographicRules: GeographyRule[]
  ) => {
    this.subscriptions.push(
      this.productService
        .getInformacionTornillo(codigo, codPlanogram, typeEightStore, families, geographicRules)
        .subscribe((productDetail: ProductDetail) => {
          this.tornilloDetalle = new TornilloDetalle(productDetail, this.tornilloSeleccionado);
          this.tornilloDetalle.variablesLogisticas.forEach(this.sort);
        })
    );
  };

  trackBy(item: number) {
    return item;
  }
  sort(datos: LogisticVariableDetail) {
    return datos.unidadesFormato.sort();
  }
}
