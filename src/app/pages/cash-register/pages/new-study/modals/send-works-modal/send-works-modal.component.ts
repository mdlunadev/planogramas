import { Component, Inject } from '@angular/core';
import { M_DIALOG_REF, M_DIALOG_DATA, MDialogRef } from '@mercadona/components/dialog';
import { MTableDataSource, MTableVirtualScrollDataSource } from '@mercadona/components/table';
import { CalculationDataOrder, CalculationDataOrderToWorks } from 'app/api/models/calculation.interface';

@Component({
  selector: 'app-send-works-modal',
  templateUrl: './send-works-modal.component.html',
  styleUrls: ['./send-works-modal.component.scss']
})
export class SendWorksModalComponent {
  dataSource: MTableDataSource<CalculationDataOrder>;
  displayedColumns: string[];

  constructor(
    @Inject(M_DIALOG_REF) public ref: MDialogRef<SendWorksModalComponent>,
    @Inject(M_DIALOG_DATA) public data: CalculationDataOrderToWorks
  ) {
    if (this.data.orders.length > 0) {
      const exitCode = this.data.orders[0].codigoSalida;
      this.setDisplayedColumns(exitCode, data.selectedTab);
      this.dataSource = new MTableVirtualScrollDataSource(this.data.orders);
    }
  }

  // eslint-disable-next-line complexity
  setDisplayedColumns(exitCode: number, selectedTab: number) {
    if (selectedTab === 2) {
      if (exitCode === -1) {
        this.displayedColumns = ['order', 'simple330', 'simple220', 'mDouble267', 'basket', 'tankSize'];
      } else {
        this.displayedColumns = ['exit', 'order', 'simple330', 'simple220', 'mDouble267', 'basket', 'tankSize'];
      }
    } else {
      if (exitCode === -1) {
        this.displayedColumns = ['order', 'simple330', 'simple220', 'mDouble267', 'tankSize'];
      } else {
        this.displayedColumns = ['exit', 'order', 'simple330', 'simple220', 'mDouble267', 'tankSize'];
      }
    }
  }

  onCloseModal(isSendToWorks: boolean) {
    this.ref.close({ hasToSend: isSendToWorks });
  }
}
