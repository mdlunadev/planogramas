import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output
} from '@angular/core';
import { MIconService } from '@mercadona/icons';
import { delete2BoldSvg, removeBoldSvg } from '@mercadona/icons/svg';
import {
  ChipsItem,
  ExclusionesItem,
  ExclusionScopeType,
  GeographicGrouperTypes,
  GeographicScopeEnum,
  GeographicScopeTypes,
  InclusionesItem,
  InclusionScopeType
} from '@pages/planograms/model';

@Component({
  selector: 'app-chips-box',
  templateUrl: './chips-box.component.html',
  styleUrls: ['./chips-box.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChipsBoxComponent implements OnInit, AfterViewInit {
  tipoAmbito = GeographicScopeEnum;

  @Input() inclusionScopeType: InclusionScopeType | null = null;
  @Input() exclusionScopeType: ExclusionScopeType | null = null;
  @Input() hasExclusion?: number | undefined;
  @Input() ruleType: 'I' | 'E';
  @Output() editRule = new EventEmitter<boolean>();
  @Output() deleteTag = new EventEmitter<{ ruleType: 'I' | 'E'; item: ChipsItem; isLink: boolean; idxLink: number }>();
  itemMap: ChipsItem;

  constructor(public mIconService: MIconService, private changeDetectorRef: ChangeDetectorRef) {
    mIconService.registerIcon(removeBoldSvg, delete2BoldSvg);
  }
  ngAfterViewInit(): void {
    this.changeDetectorRef.detectChanges();
  }

  ngOnInit(): void {
    if (this.ruleType === 'I') {
      this.mapDataInclusiones(this.inclusionScopeType);
    } else {
      this.mapDataExclusiones(this.exclusionScopeType);
    }
  }

  // eslint-disable-next-line complexity
  mapDataInclusiones = (inclusionScopeType: InclusionScopeType | null) => {
    if (inclusionScopeType !== null) {
      const isGographicGroper = inclusionScopeType.codigoAmbito === GeographicScopeEnum.AGRUPADOR;
      const agrupadorGeografico = inclusionScopeType.agrupadorGeografico || null;
      if (inclusionScopeType.esTodo) {
        inclusionScopeType.inclusiones[0].nombre = this.calculateName(inclusionScopeType.codigoAmbito);
      }
      this.itemMap = this.inclusionMapItem(
        inclusionScopeType.descripcion,
        inclusionScopeType.codigoAmbito,
        inclusionScopeType.inclusiones,
        isGographicGroper,
        agrupadorGeografico,
        inclusionScopeType.esTodo
      );
    }
  };

  calculateName(codigoAmbito: GeographicScopeTypes) {
    if (codigoAmbito === GeographicScopeEnum.BLOQUE || codigoAmbito === GeographicScopeEnum.CENTRO) {
      return 'Todos';
    }
    return 'Todas';
  }

  // eslint-disable-next-line complexity
  mapDataExclusiones(exclusionScopeType: ExclusionScopeType | null) {
    if (exclusionScopeType !== null) {
      const isGographicGroper = exclusionScopeType.codigoAmbito === GeographicScopeEnum.AGRUPADOR;
      const agrupadorGeografico = exclusionScopeType.agrupadorGeografico || null;
      this.itemMap = this.exclusionMapItem(
        exclusionScopeType.descripcion,
        exclusionScopeType.codigoAmbito,
        exclusionScopeType.exclusiones,
        isGographicGroper,
        agrupadorGeografico,
        false
      );
    }
  }

  inclusionMapItem = (
    descripcion: string,
    codigo: GeographicScopeTypes | null,
    inclusiones: InclusionesItem[],
    esAgrupadorGeografico: boolean,
    agrupadorGeografico: { codigo: GeographicGrouperTypes; descripcion: string } | null,
    esTodo: boolean
  ) => ({
    descripcion,
    codigo,
    esAgrupadorGeografico,
    agrupadorGeografico,
    items: inclusiones.length
      ? // eslint-disable-next-line complexity
        inclusiones.map((i) => ({
          codigo: i.codigo,
          nombre:
            codigo === GeographicScopeEnum.CENTRO && i.codigo !== null && i.codigo !== 0
              ? i.codigo.toString()
              : i.nombre
        }))
      : [],
    esTodo
  });

  exclusionMapItem = (
    descripcion: string,
    codigo: GeographicScopeTypes | null,
    exclusiones: ExclusionesItem[],
    esAgrupadorGeografico: boolean,
    agrupadorGeografico: { codigo: GeographicGrouperTypes; descripcion: string } | null,
    esTodo: boolean
  ) => ({
    descripcion,
    codigo,
    esAgrupadorGeografico,
    agrupadorGeografico,
    items: exclusiones.length
      ? exclusiones.map((e) => ({
          codigo: e.codigo,
          nombre: codigo === GeographicScopeEnum.CENTRO && e.codigo !== 0 ? e.codigo.toString() : e.nombre
        }))
      : [],
    esTodo
  });

  trackByFn = () => (index: number, item: unknown) => item;

  delete = (ruleType: 'I' | 'E', item: ChipsItem, isLink: boolean, idxLink: number) => {
    this.deleteTag.emit({ ruleType, item, isLink, idxLink });
  };
}
