/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit, OnChanges, Inject } from '@angular/core';
import { M_DIALOG_DATA } from '@mercadona/components/dialog';
import { CenterDescription } from 'app/api/models/center.interface';

@Component({
  selector: 'app-info-masivo',
  templateUrl: './info-masivo.component.html',
  styleUrls: ['./info-masivo.component.scss']
})
export class InfoMasivoComponent implements OnInit, OnChanges {
  isPicoteo: boolean = false;
  dates: string[] = [];
  dataSource = [];
  displayedColumns: string[] = [];
  isPicoteoCentros: boolean = false;
  centers: CenterDescription[] = [];

  constructor(@Inject(M_DIALOG_DATA) public data: any) {}

  ngOnInit() {
    this.dates = this.transformDates(this.data);
    if (this.data.peticion.datos.marcaFechas === 'P') {
      this.isPicoteo = true;
    }
    if (this.data.peticion.datos.marcaMasivo === 'P') {
      this.isPicoteoCentros = true;
    }
    this.centers = this.data.peticion.datos.codigosCentrosPicoteo;
    this.displayedColumns[0] = 'Centro';
  }
  ngOnChanges() {
    this.dates = this.transformDates(this.data);
  }
  transformDates(data: any) {
    const codFechas = data.peticion.datos.codigoFechas;
    const fechas = [];
    const fechasFormat = [];
    let i = 0;
    while (i < codFechas.length) {
      const initIndex = i;
      const endIndex = i + 4;
      fechas.push(codFechas.substring(initIndex, endIndex));
      i = endIndex;
    }
    return this.formatDates(fechas);
  }

  formatDates(fechas: any) {
    const fechasFormat = [];
    for (const fecha of fechas) {
      const date = fecha.match(/.{1,2}(.$)?/g);
      let [month, year] = date;
      month = this.transformMonth(Number(month));
      year = this.transformYear(Number(year));
      fechasFormat.push(month + ' ' + year);
    }
    return fechasFormat;
  }

  transformMonth(month: number): string {
    const meses = [
      '',
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre'
    ];
    return meses[month];
  }
  transformYear(year: number): number {
    return year + 2000;
  }
}
