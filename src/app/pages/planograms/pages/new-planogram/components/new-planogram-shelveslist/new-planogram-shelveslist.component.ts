import { CdkDropList } from '@angular/cdk/drag-drop';
import { AfterViewInit, Component, Input, OnInit, QueryList, ViewChildren } from '@angular/core';
import { DragDropService } from '@pages/planograms/components/drag-drop/drag-drop.service';
import { ConversionPlanogramEnum, ConversionPlanogramType } from '@pages/planograms/config/conversion-planogram-type';
import { RackStateEnum, RACK_STATE } from '@pages/planograms/config/rack-state';
import { HORIZT_SEPARATOR, SUPPORTS, VERTICAL_SEPARATOR } from '@pages/planograms/config/racks-suppoerts';
import { PublicationStatusEnum, PublicationStatusType, RackListItem, RackTypeEnum } from '@pages/planograms/model';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { Agujeros, BaseModulo, Elementos, FamiliasSummary, Modulo } from 'app/api/models';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { Subscription, zip } from 'rxjs';
import { first, map } from 'rxjs/operators';

@Component({
  selector: 'app-new-planogram-shelveslist',
  templateUrl: './new-planogram-shelveslist.component.html',
  styleUrls: ['./new-planogram-shelveslist.component.scss']
})
export class NewPlanogramShelveslistComponent implements OnInit, AfterViewInit {
  @ViewChildren(CdkDropList) dropList: QueryList<CdkDropList>;
  @Input() modulos: Modulo[];
  @Input() hasMmFfModule: boolean;
  @Input() hasDoorModule: boolean;
  @Input() hasIslandModule: boolean;
  @Input() publicationStatus: PublicationStatusType;

  rackList: Modulo[] = [];
  supportsList: Agujeros[] = [];
  familiesSelected: FamiliasSummary[] = [];
  planogramConversionType: ConversionPlanogramType;
  verticlaSeparator: Agujeros[];
  horizontalSeparator: Elementos[];
  rackTypeEnum = RackTypeEnum;
  publicationStatusEnum = PublicationStatusEnum;

  get isFreshFamilies() {
    return this.familiesSelected.length ? this.familiesSelected.some((s) => s.esFamiliaMMFF) : false;
  }

  private subs = new Subscription();

  constructor(
    private dictionaryService: DictionaryService,
    private planogramService: PlanogramService,
    private newPlanogramService: NewPlanogramService,
    public dragDropService: DragDropService
  ) {}

  // ngOnChanges(changes: SimpleChanges): void {
  //   console.log(changes);
  // }

  ngAfterViewInit(): void {
    if (this.dropList) {
      this.dropList.forEach((element) => {
        this.dragDropService.register(element).subscribe();
      });
    }
  }

  ngOnInit(): void {
    this.createStateStream();
  }

  private createStateStream = () => {
    this.subs.add(
      zip(this.planogramService.familiesSelected$, this.newPlanogramService.planogramConversionType$)
        .pipe(
          first(),
          map(([familiesSelected, planogramConversionType]) => ({
            familiesSelected,
            planogramConversionType
          }))
        )
        .subscribe(({ familiesSelected, planogramConversionType }) => {
          this.familiesSelected = familiesSelected;
          this.planogramConversionType = planogramConversionType;
          this.getRacksList(this.familiesSelected);
          this.supportsList = SUPPORTS;
          this.verticlaSeparator = VERTICAL_SEPARATOR;
          this.horizontalSeparator = HORIZT_SEPARATOR;
        })
    );
  };

  getRacksList = (familiesSelected: FamiliasSummary[]) => {
    this.dictionaryService
      .getPlanogramRackList(familiesSelected)
      .pipe(
        map((data: RackListItem[]) =>
          data.map((res: RackListItem) => ({
            codigo: null,
            numeroOrden: 0,
            comentarios: [],
            comentariosBase: [],
            tipo: {
              codigo: res.codigo,
              esEntero: res.esEntero,
              esPaletizado: res.esPaletizado,
              numeroEspacio: res.numeroEspacio,
              descripcionCorta: res.descripcionCorta,
              descripcionLarga: res.descripcionLarga,
              base: res.bases ? res.bases.filter((base: BaseModulo) => base.esPorDefecto)[0] : null,
              bases: res.bases,
              calculatedBases: null
            },
            configuracion: {
              codigo: 1,
              descripcion: ''
            },
            agujeros: [],
            libresConfig: {
              header: [{ id: 1, name: '' }],
              enCentimetros: false,
              multiple: false
            },
            baseConfiguration: null,
            widthState: RACK_STATE.filter((f) => f.state === RackStateEnum.EMPTY)[0]
          }))
        )
      )
      .subscribe((rackList) => {
        this.rackList =
          this.planogramConversionType !== ConversionPlanogramEnum.ESTANTES_ELEVADOS
            ? rackList
            : rackList.filter((f) => !f.tipo.esPaletizado);
      });
  };

  // eslint-disable-next-line complexity
  handledLongDescription = (esEntero: boolean, esPaletizado: boolean): string =>
    esEntero && esPaletizado
      ? 'Módulo paletizado'
      : !esEntero && esPaletizado
      ? 'Medio módulo paletizado'
      : esEntero && !esPaletizado
      ? 'Módulo no paletizado'
      : 'Medio módulo no paletizado';

  trackByFnModule = (index: number, item: Modulo) => item;

  trackByFnBaldas = (index: number, item: Agujeros) => item;

  trackByFnHorztSeparator = (index: number, item: Elementos) => item;
}
