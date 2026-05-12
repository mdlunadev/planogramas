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
import { FamiliasSummary } from 'app/api/models';
import { Structures } from 'app/api/models/structures.interface';
import { RouterMenu } from 'app/core/config/router';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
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
  publicationStatus!: PublicationStatusType;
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
    private router: Router
  ) {
    iconService.registerIcon(addCircleSvg, commonFileDownloadSvg, listBulletsSvg, layoutModule1Svg);
  }

  // eslint-disable-next-line complexity
  ngOnChanges(changes: SimpleChanges): void {
    const modulesLits = (changes?.modulesLits.currentValue as { id: number; name: string }[]) || [];
    this.modulos = modulesLits.map((item) => item.id);
    this.selectModulos(this.modulos);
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
        })
    );
    this.subs.add(
      zip(this.planogramaService.structurs$, this.planogramaService.familiesSelected$)
        .pipe(
          first(),
          map(([structurs, families]) => ({ structurs, families }))
        )
        .subscribe(({ structurs, families }) => {
          if (structurs.length) {
            this.structurs = structurs;
            this.families = families;
            this.familiesCode = families.map((m) => m.clave);
            this.dictionaryService.getFamilies(structurs, true, true).subscribe((familiesList) => {
              if (this.structurs.length < 2) {
                this.familiesList = this.planogramService.handledDescriptionFamilies(familiesList, false);
              } else {
                this.familiesList = this.planogramService.handledDescriptionFamilies(familiesList, true);
              }
            });
          }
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
    if ($event?.length) {
      this.getFamilesList($event);
    } else {
      this.familiesCode = [];
      this.familiesSelected = [];
      this.modulos = [];
      this.familiesList = [];
      this.modulesLits = [];

      this.planogramaService.setFamilies(this.familiesSelected);
      this.planogramaService.setRacks(this.modulos);
      this.planogramaService.setFamiliesList(this.familiesList);
    }
    this.planogramaService.setStructurs($event);
  };

  private getFamilesList = (structures: number[]) => {
    // eslint-disable-next-line complexity
    this.subs.add(
      this.dictionaryService.getFamilies(structures, true, true).subscribe((familiesList) => {
        const isMultiStructure = this.structurs.length > 1;
        this.familiesList = this.planogramService.handledDescriptionFamilies(familiesList, isMultiStructure);
        this.familiesSelected = familiesList.filter((f) => this.familiesCode.includes(f.clave));
        if (this.familiesSelected.length) {
          this.familiesCode = this.familiesSelected.map((m) => m.clave);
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
    );
  };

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

  goToNewPlanogram = () => this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.NEW_PLANOGRAMS]);

  goToWorkTable = () => this.router.navigate([RouterMenu.PLANOGRAMS, RouterMenu.WORK_TABLE]);
}
