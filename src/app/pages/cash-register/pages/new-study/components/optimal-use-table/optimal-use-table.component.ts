import {
  Component,
  Input,
  ViewChild,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  ChangeDetectorRef,
  ElementRef
} from '@angular/core';
import { MPaginatorComponent } from '@mercadona/components/paginator';
import { MTableDataSource, MTableVirtualScrollDataSource } from '@mercadona/components/table';
import { MTranslateService } from '@mercadona/core/translate';
import { NeedOptimalUse } from 'app/api/models/need-data.interface';
import { NewStudySharedDirective } from '../../new-study-shared';

@Component({
  selector: 'app-optimal-use-table',
  templateUrl: './optimal-use-table.component.html',
  styleUrls: ['./optimal-use-table.component.scss']
})
export class OptimalUseTableComponent extends NewStudySharedDirective implements OnChanges, AfterViewInit {
  @Input()
  tableData: NeedOptimalUse[] = [];
  @Input()
  dataType: string;

  dataSource: MTableDataSource<NeedOptimalUse>;
  selectedElement: NeedOptimalUse | undefined;
  headerDisplayedColumns: string[] = ['toggle-extended', 'caja', 'tipoMueble', 'usoOptimo', 'abre'];
  negativeHeaderDisplayedColumns: string[] = ['toggle-extended', 'caja', 'tickets', 'tickets12Meses'];
  mainDisplayedColumns: string[] = ['toggle', 'necesidad', 'tramos'];
  resetVirtualScroll: boolean;

  paginator = {
    pageSize: 4,
    pageIndex: 1
  };

  @ViewChild(MPaginatorComponent) paginatorComponent: MPaginatorComponent;
  @ViewChild('tableContentOptimal') myIdentifier: ElementRef;

  constructor(private changeDetectorRef: ChangeDetectorRef, private mTranslateService: MTranslateService) {
    super();
    this.dataSource = new MTableDataSource();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.tableData.currentValue.lenght !== 0) {
      this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
      this.dataSource.paginator = this.paginatorComponent;
    }
    this.changeDetectorRef.detectChanges();
    this.resetStyleVirtualScroll();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginatorComponent;
  }

  resetStyleVirtualScroll() {
    this.resetVirtualScroll = true;
    setTimeout(() => {
      this.resetVirtualScroll = false;
    }, 250);
  }

  trackBy(item: number) {
    return item;
  }

  toggleSelectedElement(element: NeedOptimalUse) {
    this.selectedElement = this.selectedElement === element ? undefined : element;
  }
}
