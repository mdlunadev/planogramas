import {
  Component,
  Input,
  EventEmitter,
  Output,
  ViewChild,
  OnChanges,
  SimpleChanges,
  ElementRef,
  ChangeDetectorRef
} from '@angular/core';
import { MTableDataSource, MTableVirtualScrollDataSource } from '@mercadona/components/table';
import { MPaginatorComponent } from '@mercadona/components/paginator';
import { CalculationDataOrder } from 'app/api/models/calculation.interface';
import { MTableVirtualScrollStrategyService } from '@mercadona/components/table/services/table-virtual-scroll/table-virtual-scroll-strategy.service';

export interface Exit {
  id: number;
  name: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-reduction-order-table',
  templateUrl: './reduction-order-table.component.html',
  styleUrls: ['./reduction-order-table.component.scss']
})
export class ReductionOrderTableComponent implements OnChanges {
  @Input()
  tableData: CalculationDataOrder[];
  @Input()
  currentTable: boolean;
  @Input()
  studyStatus: number | undefined;
  @Output()
  editedReductionOrder = new EventEmitter<boolean>();

  resetVirtualScroll: boolean;

  centerExits: number[];
  exitsPendingEdition: number[];
  exitOptions: Exit[];
  isAddRowDisabled = false;

  isAllItemsSelected = false;
  selectedItemsCount = 0;
  allChildsChecked: boolean;
  sendToWorksDescription = 'Envío a obras';

  isTableStyleFlat = false;
  displayedColumns: string[];
  dataSource: MTableDataSource<CalculationDataOrder>;

  @ViewChild(MPaginatorComponent) paginatorComponent!: MPaginatorComponent;
  @ViewChild('tableContentReduction') myIdentifier: ElementRef;
  @ViewChild('virtual') virtual: MTableVirtualScrollStrategyService;

  constructor(private changeDetectorRef: ChangeDetectorRef) {}

  // eslint-disable-next-line complexity
  ngOnChanges(changes: SimpleChanges): void {
    this.resetStyleVirtualScroll();
    this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
    if (changes.tableData && changes.tableData.currentValue.lenght !== 0) {
      //A. Checkear cuántas salidas tiene el centro y crear opciones de selección
      this.getCenterExits();
      this.exitOptions = this.createExitSelectOptions(this.centerExits);
      this.setAddRowButtonStatus();
      this.tableData.forEach((item) => {
        item.isSelected = item.marcaEnvioObras === 1 ? true : false;
        item.newRegister = item.marcaUsuario === 'S' ? true : false;
      });

      this.exitsPendingEdition = this.checkExitsPendingEdition();
      this.isAddRowDisabled = this.exitsPendingEdition.length === 0 ? true : false;

      if (changes.tableData.currentValue[0] !== undefined) {
        const exitCode = changes.tableData.currentValue[0].codigoSalida;
        this.setDisplayedColumns(exitCode);
      }
      this.allChildrenChecked();
      this.changeDetectorRef.detectChanges();
    }
  }

  resetStyleVirtualScroll() {
    this.resetVirtualScroll = true;
    setTimeout(() => {
      this.resetVirtualScroll = false;
    }, 250);
  }

  setDisplayedColumns(exitCode: number) {
    if (exitCode === -1) {
      this.displayedColumns = ['selectable', 'order', 'simple330', 'simple220', 'mDouble267', 'tankSize'];
    } else {
      this.displayedColumns = ['selectable', 'exit', 'order', 'simple330', 'simple220', 'mDouble267', 'tankSize'];
    }
  }

  itemSelected(value: boolean, item: CalculationDataOrder): void {
    this.editedReductionOrder.emit(true);
    item.isSelected = value;
    this.checkChildValue();
    this.checkIfSomeItemIsSelected();
  }

  setAllValues(value: boolean): void {
    this.editedReductionOrder.emit(true);
    this.isAllItemsSelected = value;
    //Al seleccionar y deseleccionar todos no se tienen en cuenta los öptimos
    this.dataSource.data.forEach((child) => {
      if (child.numOrden !== 0) {
        child.isSelected = value;
      }
    });
    this.checkIfSomeItemIsSelected();
  }

  allChildrenChecked(): void {
    if (this.dataSource.data === null) {
      this.allChildsChecked = false;
    }
    this.selectedItemsCount = this.dataSource.data.filter((child) => child.isSelected).length;
    if (this.selectedItemsCount > 0) {
      this.allChildsChecked = true;
    }
  }

  checkChildValue(): void {
    this.isAllItemsSelected =
      !(this.dataSource.data === null || this.dataSource.data === undefined) &&
      this.dataSource.data.every((item) => item.isSelected);
  }

  checkIfSomeItemIsSelected(): void {
    this.selectedItemsCount = this.dataSource.data.filter((child) => child.isSelected).length;
  }

  getCenterExits() {
    const justExits = this.tableData.map((o) => o.codigoSalida);
    const exits = Array.from(new Set(justExits));
    this.centerExits = exits;
  }

  checkExitsPendingEdition(): number[] {
    const newRows = this.tableData.filter((data) => data.newRegister === true);
    // console.log(newRows);
    const centerExits = [...this.centerExits];
    newRows.forEach((row) => {
      if (centerExits.includes(row.codigoSalida)) {
        const index = centerExits.indexOf(row.codigoSalida);
        if (index !== -1) {
          centerExits.splice(index, 1);
        }
      }
    });
    return centerExits;
  }

  addRow() {
    //1. Si el array de salidas de un centro no contiene un valor único que sea -1 (centro)
    //creamos las opciones del combo en función de la cantidad de salidas
    //Si el centro tiene solo tiene una salida no se crea combo.
    if (this.centerExits[0] !== -1) {
      this.exitOptions = this.createExitSelectOptions(this.centerExits);
    }
    //2. En función de las salidas que ya cuenten con newRegister a true,
    //Seteamos valor por defecto de la salida con la que trabajar
    this.exitsPendingEdition = this.checkExitsPendingEdition();
    const defaultExitCode = this.exitsPendingEdition[0];
    //3. Antes de añadir la nueva orden se incrementan en uno las ordenes
    //distintas de 0(Óptimo) correspondientes a la misma salida.
    // eslint-disable-next-line complexity
    this.tableData.forEach((data) => {
      if (data.numOrden !== 0 && data.codigoSalida === defaultExitCode) {
        data.numOrden = data.numOrden ? data.numOrden + 1 : 0;
      }
    });
    //4. Añadido de una orden para la salida correspondiente(-1, 1, 2 o 3)
    const orderStructure = this.getOrderStructureToInsert(defaultExitCode);
    this.tableData.push(orderStructure);
    //5. Se ordenan los resultados y se recrea el datasource
    this.tableData
      .sort((a, b) => (a.numOrden < b.numOrden ? -1 : 1))
      .sort((a, b) => (a.codigoSalida < b.codigoSalida ? -1 : 1));
    this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
    //5.2. Se busca el índice del elemento añadido y se sitúa el scroll
    const addedRowIndex = this.dataSource.data.findIndex(
      (order) => order.numOrden === 1 && order.codigoSalida === defaultExitCode
    );
    this.virtual.scrollToIndex(addedRowIndex - 1);
    //6. Se chequea si hay salidas pendientes de edición
    //Si no las hay se desabilita el botón de añadir filas
    this.exitsPendingEdition = this.checkExitsPendingEdition();
    if (this.exitsPendingEdition.length === 0) {
      this.isAddRowDisabled = true;
    } else {
      this.isAddRowDisabled = false;
    }
    this.editedReductionOrder.emit(true);
  }

  createExitSelectOptions(exits: number[]) {
    const exitOptions: Exit[] = [];
    exits.forEach((exit, idx) => {
      const exitOption = {
        id: (idx += 1),
        name: 'Salida ' + exit,
        disabled: true
      };
      exitOptions.push(exitOption);
    });
    return exitOptions;
  }

  getOrderStructureToInsert(exitCode: number): CalculationDataOrder {
    const order = {
      codigoSalida: exitCode,
      codigoTipoReduccion: 1,
      numOrden: 1,
      codigoTipoCaja1: 1,
      numCajasTipo1: undefined,
      codigoTipoCaja2: 2,
      numCajasTipo2: undefined,
      codigoTipoCaja3: 3,
      numCajasTipo3: undefined,
      numCmCubas: undefined,
      marcaEnvioObras: 1,
      marcaUsuario: 'S',
      isSelected: true,
      newRegister: true
    };
    return order;
  }

  // eslint-disable-next-line complexity
  onChangeOrderData(dataIndex: number, orderEdited: CalculationDataOrder) {
    const cmCubaTipo1 = 2.58;
    const cmCubaTipo2 = 1.34;
    const cmCubaTipo3 = 1.2;
    const numCajasTipo1 = orderEdited.numCajasTipo1 !== undefined ? Number(orderEdited.numCajasTipo1) : 0;
    const numCajasTipo2 = orderEdited.numCajasTipo2 !== undefined ? Number(orderEdited.numCajasTipo2) : 0;
    const numCajasTipo3 = orderEdited.numCajasTipo3 !== undefined ? Number(orderEdited.numCajasTipo3) : 0;
    //Search index of orderEdited in tableData
    const changedOrderIdx = this.tableData.findIndex(
      (order) => order.numOrden === orderEdited.numOrden && order.codigoSalida === orderEdited.codigoSalida
    );
    if (numCajasTipo1 !== 0 || numCajasTipo2 !== 0 || numCajasTipo3 !== 0) {
      const totalCmCuba = numCajasTipo1 * cmCubaTipo1 + numCajasTipo2 * cmCubaTipo2 + numCajasTipo3 * cmCubaTipo3;
      if (isNaN(totalCmCuba)) {
        this.tableData[changedOrderIdx].numCmCubas = undefined;
      } else {
        this.tableData[changedOrderIdx].numCmCubas = this.truncateDecimal(totalCmCuba, 2);
      }
      this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
    } else {
      this.tableData[changedOrderIdx].numCmCubas = undefined;
      this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
    }
  }

  truncateDecimal(x: number, posiciones = 0) {
    const s = x.toString();
    const decimalLength = s.indexOf('.') + 1;
    const numStr = s.substring(0, decimalLength + posiciones);
    return Number(numStr);
  }

  // eslint-disable-next-line
  onChangeExitSelection(value: number, icx: number, element: any) {
    const filterResults = this.tableData.filter((order) => order.newRegister === true && order.codigoSalida === value);
    const index = this.tableData.findIndex(
      (order) =>
        order.numCajasTipo1 === element.numnCajasTipo1 &&
        order.numCajasTipo2 === element.numnCajasTipo2 &&
        order.numCajasTipo3 === element.numnCajasTipo3
    );
    const previousExit = this.tableData[index - 1].codigoSalida;
    if (previousExit !== value) {
      if (filterResults.length > 1) {
        //Elimina la fila editable anterior si ya existe una para la misma salida
        this.tableData.splice(index, 1);
        this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
      } else {
        //Se suma 1 al orden todas las salidas no editables de la salida a la que se setea el combo
        // eslint-disable-next-line complexity
        this.tableData.forEach((data) => {
          if (data.numOrden !== 0 && data.codigoSalida === value) {
            if (data.marcaUsuario === 'N') {
              data.numOrden = data.numOrden + 1;
            }
          }
        });
        this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
      }
      //Se resta 1 al orden de las salidas
      // eslint-disable-next-line complexity
      this.tableData.forEach((data) => {
        if (data.numOrden !== 0 && data.codigoSalida === previousExit) {
          data.numOrden = data.numOrden ? data.numOrden - 1 : 0;
        }
      });
      //Se ordenan los datos y se vuelve a cargar el datasource
      this.tableData
        .sort((a, b) => (a.numOrden < b.numOrden ? -1 : 1))
        .sort((a, b) => (a.codigoSalida < b.codigoSalida ? -1 : 1));
      this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
      //Se obtiene índice de del registro editable de la salida para hacer scroll
      const lastOrderSelectedIdx = this.tableData.findIndex(
        (order) => order.numOrden === 1 && order.codigoSalida === value && 'newRegister' in order
      );
      this.virtual.scrollToIndex(lastOrderSelectedIdx - 3);
      //Se chequea si hay salidas pendientes de edición para controlar si el botón se deshabilita o no
      this.exitsPendingEdition = this.checkExitsPendingEdition();
      if (this.exitsPendingEdition.length === 0) {
        this.isAddRowDisabled = true;
      } else {
        this.isAddRowDisabled = false;
      }
    }
  }

  setAddRowButtonStatus() {
    this.exitsPendingEdition = this.checkExitsPendingEdition();
    if (this.exitsPendingEdition.length === 0) {
      this.isAddRowDisabled = true;
    } else {
      this.isAddRowDisabled = false;
    }
  }
}
