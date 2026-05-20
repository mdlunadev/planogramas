import { CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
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
  ViewChild
} from '@angular/core';
import { MDialogConfig, MDialogService } from '@mercadona/components/dialog';
import { MIconService } from '@mercadona/icons';
import { binSvg, commonFileDouble2Svg, informationCircleSvg, removeBoldSvg } from '@mercadona/icons/svg';
import { DragDropService } from '@pages/planograms/components/drag-drop/drag-drop.service';
import { ProductStatusEnum } from '@pages/planograms/config/conversion-planogram-type';
import { ProductService } from '@pages/planograms/service/product.service';
import { Comentario, ProductItem, Tornillo } from 'app/api/models';
import { Observable, of, Subscription } from 'rxjs';
import { catchError, first, map, tap } from 'rxjs/operators';
import { ModalProductItemDetailComponent } from '../modal-product-item-detail/modal-product-item-detail.component';
@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductItemComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild(CdkDropList) dropList?: CdkDropList;
  @Input() product: Tornillo;
  @Output() productChange = new EventEmitter<Tornillo>();
  @Input() idxModulo: number;
  @Input() isGroup: boolean = false;
  @Input() esFuerza: boolean = false;
  @Input() idxSupport: number;
  @Input() idxPosition: number;
  @Input() idxProduct: number;
  @Input() connectedToComments: string[];
  @Output() deleteProduct = new EventEmitter<ProductItem>();
  @Output() duplicateProduct = new EventEmitter<ProductItem>();
  @Output() deleteComment = new EventEmitter<number>();
  @Output() dropEventProduct = new EventEmitter();
  comentarios: Comentario[] = [];
  @Input() indices: number[];
  conectedToProducts: string[];
  showComment = false;
  productStatusEnum = ProductStatusEnum;
  // productImg: string | null;
  private subs = new Subscription();

  constructor(
    public mIconService: MIconService,
    private changeDetectorRef: ChangeDetectorRef,
    public dragDropService: DragDropService,
    private productService: ProductService,
    private dialogService: MDialogService
  ) {
    mIconService.registerIcon(removeBoldSvg, binSvg, commonFileDouble2Svg, informationCircleSvg);
    // this.productImg = null;
  }
  ngOnDestroy(): void {
    if (this.dropList) {
      this.dragDropService.unregister(this.dropList.id);
    }
    this.subs.unsubscribe();
  }
  ngOnInit(): void {
    this.showComment = this.product.comentarios.length > 0;

    // Keep API thumbnail URL references already stored in the planogram object.
    if (this.product.imgFile) {
      return;
    }

    this.subs.add(
      this.getImagesProducts$().subscribe((img) => {
        this.product.imgFile = img;
        this.changeDetectorRef.detectChanges();
      })
    );
  }

  ngAfterViewInit(): void {
    if (this.dropList) {
      this.dragDropService.register(this.dropList).subscribe();
    }
  }

  trackByFn = (index: number, item: unknown) => item;

  getImagesProducts$ = (): Observable<string | null> =>
    this.productService.getImagenId(this.product.codigo).pipe(
      first(),
      catchError(() => of({ file: null, fileName: null, mimeType: null })),
      tap((img) => this.productChange.emit({ ...this.product, imgFile: img.file })),
      map((m) => m.file)
    );

  dropProductComment = (event: CdkDragDrop<Comentario[]>) => {
    if (event.previousContainer.id === 'commentFrom') {
      this.product.comentarios = [{ codigo: new Date().getTime(), comentario: '' }];
    } else {
      this.product.comentarios = [];
    }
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
