import {
  AfterViewChecked,
  ChangeDetectorRef,
  Component,
  Input,
  EventEmitter,
  Output,
  ViewChild,
  OnChanges,
  SimpleChanges,
  ElementRef
} from '@angular/core';
import {
  MCellEditableInitialValue,
  MTableDataSource,
  MTableVirtualScrollDataSource
} from '@mercadona/components/table';
import { MDialogService, MDialogConfirmData } from '@mercadona/components/dialog';
import { MIconService } from '@mercadona/icons';
import { signBadgeCircleBoldSvg } from '@mercadona/icons/svg';
import { MPaginatorComponent } from '@mercadona/components/paginator';
import { CalculationDataProposal } from 'app/api/models/calculation.interface';

export interface OriginalElementWithDirtyColumns {
  originalElement: CalculationDataProposal;
  dirtyColumns: string[];
}

@Component({
  selector: 'app-proposal-table',
  templateUrl: './proposal-table.component.html',
  styleUrls: ['./proposal-table.component.scss']
})
export class ProposalTableComponent implements AfterViewChecked, OnChanges {
  @Input()
  tableData: CalculationDataProposal[] = [];
  @Input()
  currentTable: boolean;
  @Input()
  isPreviousCalculation: boolean;
  @Input()
  proposalToRestore: CalculationDataProposal;
  @Input()
  studyStatus: number | undefined;
  @Output()
  editedProposal = new EventEmitter<CalculationDataProposal>();
  @Output()
  proposalValueChanged = new EventEmitter<CalculationDataProposal>();

  resetVirtualScroll: boolean;

  isTableStyleFlat = false;
  displayedColumns: string[];
  dataSource: MTableDataSource<CalculationDataProposal>;
  originalProposalData: CalculationDataProposal[];
  datasourceInitialValues = new Map();

  @ViewChild(MPaginatorComponent) paginatorComponent!: MPaginatorComponent;
  @ViewChild('tableContentProposal') myIdentifier: ElementRef;

  constructor(
    private dialogService: MDialogService,
    private iconService: MIconService,
    private changeDetectorRef: ChangeDetectorRef
  ) {
    iconService.registerIcon(signBadgeCircleBoldSvg);
  }

  // eslint-disable-next-line complexity
  ngOnChanges(changes: SimpleChanges) {
    this.resetStyleVirtualScroll();
    this.tableData.forEach((proposalElement) => {
      proposalElement.id = proposalElement.codigoSalida + '-' + proposalElement.codigoTipoCaja;
      proposalElement.dirty = false;
    });
    this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
    if (changes.tableData && changes.tableData.currentValue.lenght !== 0) {
      if (changes.tableData.currentValue[0] !== undefined) {
        const exitCode = changes.tableData.currentValue[0].codigoSalida;
        this.setDisplayedColumns(exitCode);
      }
      this.changeDetectorRef.detectChanges();
    }

    if (changes.proposalToRestore && changes.proposalToRestore.currentValue !== undefined) {
      this.updateProposalValues(changes.proposalToRestore.currentValue);
    }
  }

  onChangeProposalValue(proposal: CalculationDataProposal) {
    this.proposalValueChanged.emit(proposal);
  }

  resetStyleVirtualScroll() {
    this.resetVirtualScroll = true;
    setTimeout(() => {
      this.resetVirtualScroll = false;
    }, 250);
  }

  // eslint-disable-next-line
  setDisplayedColumns(exitCode: number) {
    if (this.isPreviousCalculation) {
      if (exitCode === -1) {
        this.displayedColumns = ['furnitureType', 'eac', 'proposal', 'efc'];
      } else {
        this.displayedColumns = ['exit', 'furnitureType', 'eac', 'proposal', 'efc'];
      }
    } else {
      if (exitCode === -1) {
        this.displayedColumns = ['furnitureType', 'eac', 'proposal'];
      } else {
        this.displayedColumns = ['exit', 'furnitureType', 'eac', 'proposal'];
      }
    }
  }

  // ngOnDestroy(): void {
  //   this.cancelEditCells();
  // }

  ngAfterViewChecked(): void {
    // TODO Change this and resolve error: Expression has changed after it was checked
    this.changeDetectorRef.detectChanges();
  }

  // eslint-disable-next-line
  initEditCell(event: MCellEditableInitialValue, columnName: string, element: any) {
    if (event.dirty) {
      if (!this.datasourceInitialValues.has(element.id)) {
        const originalElement = Object.assign({}, element);
        element.dirty = true;
        originalElement[columnName] = event.initialValue;
        this.datasourceInitialValues.set(element.id, { originalElement, dirtyColumns: [columnName] });
      } else {
        this.handleDirtyColumns(columnName, this.datasourceInitialValues.get(element.id).dirtyColumns);
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  checkIfColumnIsDirty(element: any, columnName: string) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const item: any = this.datasourceInitialValues.get(element.id);
    return element.dirty && item.dirtyColumns.indexOf(columnName) !== -1;
  }

  handleDirtyColumns(columnName: string, dirtyColumns: string[]) {
    if (dirtyColumns.find((element) => element === columnName) === undefined) {
      dirtyColumns.push(columnName);
    }
  }

  checkAndRecalculateProposal(proposal: CalculationDataProposal) {
    const proposalToNumber = Number(proposal.numPropuesto);
    const isNumberProposal = !isNaN(proposal.numPropuesto);
    // eslint-disable-next-line
    this.datasourceInitialValues.forEach((value, key) => {
      const indexFound = this.dataSource.data.findIndex((element) => element.id === key);
      if (
        proposal.codigoSalida === value.originalElement.codigoSalida &&
        proposal.codigoTipoCaja === value.originalElement.codigoTipoCaja
      ) {
        if (isNumberProposal && proposalToNumber !== 0) {
          if (proposal.numPropuesto !== value.originalElement.proposal) {
            proposal.proposal = value.originalElement.proposal;
            if (proposal.numPropuesto >= 40) {
              this.openConfirmDialog(proposal, indexFound, value);
            } else {
              this.editedProposal.emit(proposal);
            }
          } else {
            value.originalElement.proposal = proposal.numPropuesto;
          }
        } else {
          this.dataSource.data[indexFound].numPropuesto = value.originalElement.proposal;
        }
      }
    });
  }

  onFocusOutEditableProposal(proposal: CalculationDataProposal) {
    setTimeout(() => {
      this.checkAndRecalculateProposal(proposal);
    }, 150);
  }

  cancelEditCells() {
    this.datasourceInitialValues.forEach((value, key) => {
      const indexFound = this.dataSource.data.findIndex((element) => element.id === key);
      if (indexFound !== -1) {
        this.dataSource.data[indexFound] = value.originalElement;
      }
    });

    this.datasourceInitialValues.clear();
    this.dataSource.data = [...this.dataSource.data];
  }

  openConfirmDialog(
    proposalToEmit: CalculationDataProposal,
    elementIndex: number,
    originalValue: OriginalElementWithDirtyColumns
  ) {
    const dialogConfirmDialogData: MDialogConfirmData = {
      message: '¿Estás seguro de introducir ' + proposalToEmit.numPropuesto + ' cajas?',
      infoLabel: 'Confirmación',
      confirmButtonLabel: 'Confirmar',
      cancelButtonLabel: 'Cancelar',
      state: 'destructive'
    };

    this.dialogService
      .openConfirm(dialogConfirmDialogData)
      .afterClosed()
      .subscribe((response) => {
        if (response) {
          this.editedProposal.emit(proposalToEmit);
        } else {
          const previousProposalValue = Number(originalValue.originalElement?.proposal);
          this.dataSource.data[elementIndex].numPropuesto = previousProposalValue;
          this.updateProposalValues(proposalToEmit);
        }
      });
  }

  updateProposalValues(proposal: CalculationDataProposal) {
    this.datasourceInitialValues.forEach((value) => {
      if (
        proposal.codigoSalida === value.originalElement.codigoSalida &&
        proposal.codigoTipoCaja === value.originalElement.codigoTipoCaja
      ) {
        value.originalElement.proposal = proposal.numPropuesto;
      }
    });
  }
}
