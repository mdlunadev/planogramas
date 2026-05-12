import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MPaginatorComponent } from '@mercadona/components/paginator';
import { MSortDirective } from '@mercadona/components/sort';
import { MTableDataSource } from '@mercadona/components/table';
import { MTranslateService } from '@mercadona/core/translate';
import { MIconService } from '@mercadona/icons';
import { check1BoldSvg, removeBoldSvg, search1BoldSvg } from '@mercadona/icons/svg';
import { I18N_PAGE } from '@pages/planograms/config/i18n_paginator_override';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { SuitsService } from '@pages/planograms/service/suits.service';
import { FamiliasSummary } from 'app/api/models/familias.interface';
import { Structures } from 'app/api/models/structures.interface';
import { SuitsSummaryItem } from 'app/api/models/suits.interface';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-new-planogram-suits',
  templateUrl: './new-planogram-suits.component.html',
  styleUrls: ['./new-planogram-suits.component.scss']
})
export class NewPlanogramSuitsComponent implements OnInit, AfterViewInit {
  @Output() enabledCreateBtn = new EventEmitter<boolean>();
  @Output() suitIdSelected = new EventEmitter<number>();
  @Output() familiesSelection = new EventEmitter<FamiliasSummary[]>();
  @Input() disabledEdition: boolean;
  @ViewChild('mpaginator') paginatorComponent!: MPaginatorComponent;
  @ViewChild(MSortDirective) sort: MSortDirective;
  filterHeaderForm: FormGroup;
  filterFormControl = new FormControl('', []);
  structurs: number | null = null;
  familiesCode: number | null = null;
  racks: number[] = [];

  structuresList: Structures[] = [];
  familiesList: FamiliasSummary[] = [];
  familiesSelected: FamiliasSummary[] = [];
  racksLits: { id: number; name: string }[] = [];

  dataSourceAll: SuitsSummaryItem[];
  dataSourceFilter: MTableDataSource<SuitsSummaryItem>;
  displayedColumns: string[] = ['selectable', 'descripcion', 'geografia', 'tiendaOcho', 'asignable', 'activa'];

  paginator = {
    pageSize: 6,
    pageSizeOptions: [5, 10, 20],
    pageIndex: 0
  };
  suitSelected: number | null = null;

  private subs = new Subscription();

  constructor(
    iconService: MIconService,
    private formBuilder: FormBuilder,
    private dictionaryService: DictionaryService,
    private planogramService: PlanogramService,
    private suitsService: SuitsService,
    mTranslateService: MTranslateService
  ) {
    mTranslateService.setTranslation('m-paginator', I18N_PAGE);
    iconService.registerIcon(search1BoldSvg, removeBoldSvg, check1BoldSvg);
    this.dataSourceFilter = new MTableDataSource();
  }

  ngOnInit(): void {
    this.dictionaryService.structures$.subscribe((structuresList) => (this.structuresList = structuresList));
    this.filterHeaderForm = this.formBuilder.group({
      structurs: [],
      families: [],
      racks: [],
      radioSelect: []
    });
    this.filterFormControl.valueChanges.subscribe((value) => {
      this.dataSourceFilter.globalFilter = value;

      // Control if you want pageIndex = 0 when search something
      // if (this.dataSource.paginator) {
      //   this.dataSource.paginator.pageIndex = 0;
      // }
    });
    this.filterHeaderForm.get('structurs')?.valueChanges.subscribe((value) => {
      if (value !== null) {
        this.selectEstructuras(value);
      }
    });
    this.filterHeaderForm.get('families')?.valueChanges.subscribe((value) => {
      if (value !== null) {
        this.selectFamilias(value);
      }
    });
    this.filterHeaderForm.get('racks')?.valueChanges.subscribe((value) => {
      this.racks = value;
      this.initDataSource(this.filterDatasourceByModules());
    });

    //TODO: PARA DESAROLLO.BORRA AL TERMINAR LA MAQUETACION
    // this.cargamosDatosMocks();
  }

  private cargamosDatosMocks = () => {
    this.structurs = 2;
    this.familiesCode = 20001;
    this.getSuits();
  };

  ngAfterViewInit() {
    this.dataSourceFilter.paginator = this.paginatorComponent;
    this.dataSourceFilter.sort = this.sort;
  }

  initDataSource(suitsList: SuitsSummaryItem[]) {
    this.dataSourceFilter = new MTableDataSource(suitsList);
    this.dataSourceFilter.paginator = this.paginatorComponent;
    this.dataSourceFilter.sort = this.sort;
  }

  selectedRadio(item: SuitsSummaryItem) {
    this.suitSelected = item.codigo;
    this.suitIdSelected.emit(item.codigo);
    this.enabledCreateBtn.emit(true);
  }

  // eslint-disable-next-line complexity
  selectEstructuras = ($event: number): void => {
    if (this.structurs !== $event) {
      this.structurs = $event;
      this.subs.add(
        this.dictionaryService.getFamilies([this.structurs], false, false, false).subscribe((familiesList) => {
          // if (this.structurs.length < 2) {
          this.initDataSource([]);
          this.familiesList = familiesList;
          this.familiesCode = null;
          this.filterHeaderForm.get('families')?.setValue(this.familiesCode);
          this.familiesSelected = [];
          this.familiesSelection.emit(this.familiesSelected);
          this.getSuits();

          //   this.familiesList = this.planogramService.handledDescriptionFamilies(familiesList);
        })
      );
    }
    // }
  };

  selectFamilias = ($event: number): void => {
    if (this.familiesCode !== $event) {
      this.familiesCode = $event;
      if (this.familiesCode !== null) {
        this.familiesSelected = this.familiesList.filter((f) => this.familiesCode === f.clave);
        this.familiesSelection.emit(this.familiesSelected);
        this.suitSelected = null;
        this.enabledCreateBtn.emit(false);
        this.getSuits();
      }
    }
  };

  private getSuits = (): void => {
    if (this.familiesSelected.length) {
      this.suitsService.getTallasSummary(this.familiesSelected).subscribe((rs: SuitsSummaryItem[]) => {
        this.dataSourceAll = rs;
        this.racksLits = this.buildModulesList(rs);
        this.racks = this.racksLits.map((r) => r.id);
        this.filterHeaderForm.get('racks')?.setValue(this.racks);
        this.builModuleSelected();
      });
    } else {
      this.racksLits = [];
      this.filterHeaderForm.get('racks')?.setValue([]);
      this.dataSourceAll = [];
      this.initDataSource(this.dataSourceAll);
    }
  };

  private buildModulesList = (datasource: SuitsSummaryItem[]) =>
    datasource.length
      ? (this.racksLits = datasource
          .filter((a, i) => datasource.findIndex((s) => a.numeroModulos === s.numeroModulos) === i)
          .map((item) => ({ id: item.numeroModulos, name: `${item.numeroModulos} módulos` }))
          .sort((a, b) => (a.id > b.id ? 1 : -1)))
      : [];

  private builModuleSelected = () => {
    const racks = this.racksLits.map((item) => item.id);
    this.filterHeaderForm.get('racks')?.setValue(racks);
  };

  // eslint-disable-next-line complexity
  private filterDatasourceByModules = () => {
    const datasourceToFilter = this.dataSourceAll;
    const result = this.racks.length
      ? datasourceToFilter.filter((item) => this.racks.includes(item.numeroModulos))
      : [];
    if (result.length) {
      if (!result.filter((item) => item.codigo === this.suitSelected).length) {
        this.suitSelected = null;
        this.enabledCreateBtn.emit(false);
      }
    } else {
      this.suitSelected = null;
      this.enabledCreateBtn.emit(false);
    }
    return result;
  };

  // private checkSelctedModulesIsInModuleList = () =>
  //   this.racksLits.filter((item) => this.racks.includes(item.id)).length ? true : false;
}
