import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import { Router } from '@angular/router';
import { MIconService } from '@mercadona/icons';
import { addCircleSvg, commonFileDownloadSvg, layoutModule1Svg, listBulletsSvg } from '@mercadona/icons/svg';
import { PlanogramRoleEnum, PlanogramRoleType } from '@pages/planograms/config/planogram-role';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model/publication-status';
import { ShowStructure, ShowStructureType } from '@pages/planograms/model/show-structure';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { FamiliasSummary, Planograma } from 'app/api/models';
import { Structures } from 'app/api/models/structures.interface';
import { RouterMenu } from 'app/core/config/router';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { PLANOGRAM_DB_STORES, PlanogramIndexDbService } from 'app/core/service/planogram-indexdb.service';
import { of, Subscription, zip } from 'rxjs';
import { filter, first, map, mergeMap, pluck, tap } from 'rxjs/operators';

@Component({
  selector: 'app-planogram-menu',
  templateUrl: './planogram-menu.component.html',
  styleUrls: ['./planogram-menu.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlanogramMenuComponent implements OnInit, OnChanges, OnDestroy {
  @Input() modulesLits: { id: number; name: string }[] = [];
  @Input() role: PlanogramRoleType | string;
  @Output() openTemplatesDialog = new EventEmitter();

  showStructureList = ShowStructure;
  showStructure!: ShowStructureType;
  publicationStatusList = PublicationStatusEnum;
  publicationStatus: PublicationStatusType | null = null;
  structurs: number[] = [];
  familiesCode: number[] = [];
  modulos: number[] = [];
  structuresList: Structures[] = [];
  familiesList: FamiliasSummary[] = [];
  familiesSelected: FamiliasSummary[] = [];

  private subs = new Subscription();
  families: FamiliasSummary[];
  planogramRoleEnum = PlanogramRoleEnum;
  public isReader = false;
  constructor(
    iconService: MIconService,
    private planogramaService: PlanogramService,
    private dictionaryService: DictionaryService,
    private planogramService: PlanogramService,
    private router: Router,
    private planogramIndexDbService: PlanogramIndexDbService
  ) {
    iconService.registerIcon(addCircleSvg, commonFileDownloadSvg, listBulletsSvg, layoutModule1Svg);
  }

  // eslint-disable-next-line complexity
  ngOnChanges(changes: SimpleChanges): void {
    const modulesLits = (changes?.modulesLits.currentValue as { id: number; name: string }[]) || [];
    const availableModules = modulesLits.map((item) => item.id);
    const selectedModules = this.modulos.filter((moduleId) => availableModules.includes(moduleId));
    const nextModules = selectedModules.length || !availableModules.length ? selectedModules : availableModules;

    if (!this.sameNumberArray(this.modulos, nextModules)) {
      this.modulos = nextModules;
      this.selectModulos(this.modulos);
    }
  }

  ngOnInit(): void {
    this.getStructuresAndReaderFamilies();
    this.getPlanogramContext();
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  private getStructuresAndReaderFamilies() {
    this.subs.add(
      this.dictionaryService.structures$
        .pipe(
          filter((structuresList) => structuresList.length > 0),
          tap((structuresList) => {
            this.structuresList = structuresList;
          }),
          mergeMap((structuresList) => of({ role: this.role, codes: structuresList.map((s) => s.codigoEstructura) })),
          filter((obj) => obj.role === this.planogramRoleEnum.READER),
          pluck('codes'),
          tap((codes) => {
            this.isReader = true;
            this.selectEstructuras(codes);
          })
        )
        .subscribe()
    );
  }

  private getPlanogramContext() {
    this.planogramService.setPalongramSelected(null);
    this.subs.add(
      zip(this.planogramaService.showStruture$, this.planogramaService.publicationStatus$)
        .pipe(
          first(),
          map(([showStruture, publicationStatus]) => ({ showStruture, publicationStatus }))
        )
        .subscribe(({ showStruture, publicationStatus }) => {
          this.showStructure = showStruture;
          this.publicationStatus = publicationStatus;
          this.refreshFamiliesList();
        })
    );
    this.subs.add(
      this.planogramaService.publicationStatus$
        .pipe(tap((publicationStatus) => (this.publicationStatus = publicationStatus)))
        .subscribe(() => this.refreshFamiliesList())
    );
    this.subs.add(
      zip(this.planogramaService.structurs$, this.planogramaService.familiesSelected$)
        .pipe(
          first(),
          map(([structurs, families]) => ({ structurs, families }))
        )
        .subscribe(({ structurs, families }) => {
          this.structurs = structurs;
          this.families = families;
          this.familiesCode = families.map((m) => m.clave);
          this.refreshFamiliesList();
        })
    );
  }

  changeShowStructure(structure: ShowStructureType) {
    this.showStructure = structure;
    this.planogramaService.setShowStruture(this.showStructure);
  }

  changePublicationStatus(publicationStatus: PublicationStatusType) {
    this.publicationStatus = publicationStatus;
    this.planogramaService.setPublicationStatus(this.publicationStatus);
  }

  selectEstructuras = ($event: number[]): void => {
    this.structurs = $event || [];
    this.planogramaService.setStructurs($event);
  };

  private refreshFamiliesList = (): void => {
    this.getFamiliesFromPlanograms()
      .then((familiesList) => {
        const isMultiStructure =
          new Set(
            familiesList.map((family) => family.estructura?.codigoEstructura).filter((code) => code !== undefined)
          ).size > 1;

        this.familiesList = this.planogramService.handledDescriptionFamilies(familiesList, isMultiStructure);
        this.familiesSelected = this.familiesList.filter((family) =>
          this.familiesSelected.some(
            (selectedFamily) => this.buildFamilyKey(selectedFamily) === this.buildFamilyKey(family)
          )
        );

        if (this.familiesSelected.length) {
          this.familiesCode = this.familiesSelected.map((family) => family.clave);
        } else {
          this.familiesCode = [];
          this.familiesSelected = [];
          this.modulos = [];
          this.modulesLits = [];
          this.planogramaService.setRacks(this.modulos);
        }

        this.planogramService.setFamilies(this.familiesSelected);
        this.planogramService.setFamiliesList(this.familiesList);
      })
      .catch(() => {
        this.familiesList = [];
        this.familiesCode = [];
        this.familiesSelected = [];
        this.planogramService.setFamilies(this.familiesSelected);
        this.planogramService.setFamiliesList(this.familiesList);
      });
  };

  private getFamiliesFromPlanograms = (): Promise<FamiliasSummary[]> => {
    return this.planogramIndexDbService.getAll(PLANOGRAM_DB_STORES.planograms).then((allPlanograms) => {
      const familiesMap = new Map<string, FamiliasSummary>();

      allPlanograms.forEach((entity) => {
        const planogram = entity.payload as Planograma;

        if (this.publicationStatus !== null && planogram.estado !== this.publicationStatus) {
          return;
        }

        if (!planogram.familias || !Array.isArray(planogram.familias)) {
          return;
        }

        planogram.familias.forEach((familia) => {
          const normalizedFamily: FamiliasSummary = {
            ...familia,
            descripcionFamiliaOriginal: familia.descripcionFamiliaOriginal || familia.descripcionFamilia
          };

          familiesMap.set(this.buildFamilyKey(normalizedFamily), normalizedFamily);
        });
      });

      return Array.from(familiesMap.values()).sort((leftFamily, rightFamily) =>
        leftFamily.descripcionFamiliaOriginal.localeCompare(rightFamily.descripcionFamiliaOriginal)
      );
    });
  };

  private buildFamilyKey = (family: FamiliasSummary): string =>
    [
      family.codigoFamilia,
      family.versionFamilia,
      family.estructura?.codigoEstructura,
      family.esFamiliaBorrada,
      family.esFamiliaMMFF
    ].join('-');

  selectFamilias = ($event: number[]): void => {
    if (!$event?.length) {
      this.modulos = [];
      this.modulesLits = [];
      this.planogramaService.setRacks(this.modulos);
    }
    this.familiesSelected = this.familiesList.filter((f) => $event.includes(f.clave));
    this.planogramaService.setFamilies(this.familiesSelected);
  };

  selectModulos = ($event: number[]): void => this.planogramaService.setRacks($event);

  private sameNumberArray = (left: number[] = [], right: number[] = []): boolean =>
    left.length === right.length && left.every((value, index) => value === right[index]);

  goToNewPlanogram = () => this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS]);

  goToWorkTable = () => this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.WORK_TABLE]);
}
