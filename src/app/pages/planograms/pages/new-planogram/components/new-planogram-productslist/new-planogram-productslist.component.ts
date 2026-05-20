import { CdkDropList } from '@angular/cdk/drag-drop';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  ViewChildren
} from '@angular/core';
import { MDialogConfig, MDialogService } from '@mercadona/components/dialog';
import { DragDropService } from '@pages/planograms/components/drag-drop/drag-drop.service';
import { ProductStatusEnum } from '@pages/planograms/config/conversion-planogram-type';
import { GeographyRule } from '@pages/planograms/model';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { ProductService } from '@pages/planograms/service/product.service';
import { Comentario, FamiliasSummary, Tornillo } from 'app/api/models';
import { LogisticVariableItem } from 'app/api/models/product.interface';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { UtilsService } from 'app/core/service/utils/utils.service';
import { of, Subscription, zip } from 'rxjs';
import { catchError, first, map } from 'rxjs/operators';
import { ModalProductItemDetailComponent } from '../new-planogram/components/modal-product-item-detail/modal-product-item-detail.component';

type CategoryOption = {
  id: number;
  familyId: number;
  name: string;
};

@Component({
  selector: 'app-new-planogram-productslist',
  templateUrl: './new-planogram-productslist.component.html',
  styleUrls: ['./new-planogram-productslist.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NewPlanogramProductslistComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChildren(CdkDropList) dropList: QueryList<CdkDropList>;

  @Input() codPlanogram: number | null = null;
  @Output() loadProductList = new EventEmitter<boolean>();
  @Input() familiesList: FamiliasSummary[];
  @Input() tornillosPl: number[] = [];
  @Input() hasIslandModule: boolean;

  familiesCode: number[] = [];
  familiesSelected: FamiliasSummary[] = [];

  structurs: number[] = [];
  geographicRules: GeographyRule[] = [];
  typeEightStore: boolean;
  searchText: string = '';
  searchVlogistic: number[] = [];
  productsList: Tornillo[] = [];
  vLogisticList: LogisticVariableItem[] = [];
  vLogistic: number[] = [];
  categoryOptions: CategoryOption[] = [];
  selectedCategoryId: number | null = null;
  comment: string = '';
  defaultComment: Comentario[] = [{ codigo: null, comentario: '' }];
  productStatusEnum = ProductStatusEnum;
  private subs = new Subscription();
  isMMFF: boolean;

  get showFamiliesList() {
    return this.familiesSelected.filter((f) => f.esFamiliaBorrada === true).length;
  }

  constructor(
    private changeDetectorRef: ChangeDetectorRef,
    private dictionaryService: DictionaryService,
    private planogramService: PlanogramService,
    private productService: ProductService,
    private newPlanogramService: NewPlanogramService,
    private utilsService: UtilsService,
    public dragDropService: DragDropService,
    private dialogService: MDialogService
  ) {}

  ngAfterViewInit(): void {
    if (this.dropList) {
      this.dropList.forEach((element) => {
        this.subs.add(this.dragDropService.register(element).subscribe());
      });
    }
  }

  clearComment() {
    this.comment = '';
  }

  cdkDragStarted() {
    // if (!this.hasIslandModule) {
    //   this.dragDropService.changeWidthElements(true);
    // } else {
    //   this.dragDropService.changeHeightElements(true);
    // }
  }

  cdkDragEnded() {
    // if (!this.hasIslandModule) {
    //   this.dragDropService.changeWidthElements(false);
    // } else {
    //   this.dragDropService.changeHeightElements(false);
    // }
  }

  addComment(comment: string) {
    this.defaultComment[0].comentario = comment;
  }

  ngOnInit(): void {
    this.createStateStream();
    this.subs.add(
      this.productService.sendProductsToPallet$.subscribe((productList) => {
        // eslint-disable-next-line complexity
        const productsListTemp: Tornillo[] = [];
        // eslint-disable-next-line complexity
        productList.forEach((product) => {
          if (product.comentarios.length) {
            product.comentarios = [];
          }
          if (product.estado === 'A' || product.estado === 'R') {
            productsListTemp.push(product);
          }
        });
        this.productsList = [...this.sortProductList([...productsListTemp, ...this.productsList])];
        this.getListVlogistic();
        this.changeDetectorRef.detectChanges();
      })
    );
    this.subs.add(
      this.productService.putProductsToPallet$.subscribe((productList) => {
        const productArrayCode = productList.map((m) => m.codigo);
        this.productsList = [...this.productsList.filter((p) => !productArrayCode.includes(p.codigo))];
        this.getListVlogistic();
        this.changeDetectorRef.detectChanges();
      })
    );
  }
  //CRITERIO DE ORDENACION:
  //- ESTADO NUEVO
  //- CODIGO DE PRODUCTO DESC
  sortProductList(productsListFilter: Tornillo[]): Tornillo[] {
    const orderByCode = productsListFilter
      .filter((p) => p.estado !== 'R')
      .sort((a, b) => (a.codigo < b.codigo ? -1 : 1));
    const newsByOrder = productsListFilter
      .filter((p) => p.estado === 'R')
      .sort((a, b) => (a.codigo > b.codigo ? 1 : -1));

    return [...newsByOrder, ...orderByCode];
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  selectFamilias = ($event: number[]): void => {
    if (!$event?.length) {
      this.familiesCode = [];
      this.familiesSelected = [];
      this.categoryOptions = [];
      this.selectedCategoryId = null;
      this.productsList = [];
    } else {
      this.familiesCode = [...$event];
      this.subs.add(
        this.dictionaryService
          .getFamilies(this.structurs)
          .subscribe((familiesList) => (this.familiesList = familiesList))
      );

      this.familiesSelected = (this.familiesList || []).filter((family) => this.familiesCode.includes(family.clave));
      this.loadCategoriesAndProducts();
    }
  };

  selectCategory = ($event: number): void => {
    this.selectedCategoryId = $event;
    this.getProductsList(
      this.codPlanogram,
      this.typeEightStore,
      this.familiesSelected,
      this.geographicRules,
      this.tornillosPl,
      this.selectedCategoryId
    );
  };

  selectVLogistic = ($event: number[]): void => {
    this.searchVlogistic = [...$event];
  };

  trackByFnProducts = (index: number, item: unknown) => item;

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
      .subscribe(({ structurs, families, geographicRules, typeEightStore }) => {
        this.structurs = structurs;
        this.familiesSelected = families;
        this.familiesCode = families.map((f) => f.clave);
        this.geographicRules = geographicRules;
        this.typeEightStore = typeEightStore;
        this.loadCategoriesAndProducts();
        this.isMMFF = this.familiesSelected.some((s) => s.esFamiliaMMFF === true);
      });
  };

  private loadCategoriesAndProducts = () => {
    const selectedFamilyCode = this.familiesSelected?.[0]?.codigoFamilia;

    if (!selectedFamilyCode) {
      this.categoryOptions = [];
      this.selectedCategoryId = null;
      this.getProductsList(
        this.codPlanogram,
        this.typeEightStore,
        this.familiesSelected,
        this.geographicRules,
        this.tornillosPl,
        null
      );
      return;
    }

    this.subs.add(
      this.productService
        .getStoreCategoriesByFamily(selectedFamilyCode)
        .pipe(first())
        .subscribe((categories) => {
          this.categoryOptions = categories;
          this.selectedCategoryId = categories.length ? categories[0].id : null;
          this.getProductsList(
            this.codPlanogram,
            this.typeEightStore,
            this.familiesSelected,
            this.geographicRules,
            this.tornillosPl,
            this.selectedCategoryId
          );
        })
    );
  };

  private getProductsList = (
    codPlanogram: number | null,
    typeEightStore: boolean,
    families: FamiliasSummary[],
    geographicRules: GeographyRule[],
    tornillosModulos: number[],
    categoryId: number | null
  ) => {
    this.subs.add(
      this.productService
        .getTornillosFamilias(codPlanogram, typeEightStore, families, geographicRules, tornillosModulos, categoryId)
        .pipe(
          first(),
          map((m) => m.map((p) => ({ ...p, imgFile: p.imgFile || null, comentarios: [] })))
        )
        .subscribe((productsList) => {
          this.productsList = productsList;
          this.getImagesProducts();
          if (!this.isMMFF) {
            this.getListVlogistic();
          }
          this.loadProductList.emit(true);
          this.changeDetectorRef.detectChanges();
        })
    );
  };

  // eslint-disable-next-line complexity
  private getListVlogistic = () => {
    const logisticVariables: LogisticVariableItem[] = this.productsList
      .filter((f) => f.variablesLogisticas !== null)
      .map((m) => m.variablesLogisticas)
      .flat();
    this.vLogisticList = logisticVariables.length
      ? [...new Map(logisticVariables.map((item) => [item.codigoVariableLogistica, item])).values()]
      : [];
    if (
      !this.vLogistic.length &&
      this.vLogisticList.map((m) => this.vLogistic.includes(m.codigoVariableLogistica)).length
    ) {
      this.vLogistic = this.vLogisticList.map((m) => m.codigoVariableLogistica);
    }
    this.selectVLogistic(this.vLogistic);
  };

  trackByFn = (index: number, item: LogisticVariableItem) => item;

  getImagesProducts = () => {
    this.productsList.forEach((product, idx) => {
      // Keep thumbnail coming from store category API and avoid overriding it with mock fallback images.
      if (product.imgFile) {
        return;
      }

      this.subs.add(
        this.productService
          .getImagenId(product.codigo)
          .pipe(
            first(),
            catchError(() => of({ file: null, fileName: null, mimeType: null }))
          )
          .subscribe((img) => {
            if (img.file !== null) {
              this.productsList[idx].imgFile = img.file;
              this.changeDetectorRef.detectChanges();
            }
          })
      );
    });
  };

  showProductDetailDialog(product: Tornillo): void {
    const config: MDialogConfig = {
      closeOnBackdropClick: true,
      data: product,
      closeOnEsc: true
    };
    this.dialogService.open(ModalProductItemDetailComponent, config);
  }
}
