// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { ModuleConfigurationComponent } from './module-configuration.component';

// describe('ModuleConfigurationComponent', () => {
//   let component: ModuleConfigurationComponent;
//   let fixture: ComponentFixture<ModuleConfigurationComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [ModuleConfigurationComponent]
//     }).compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(ModuleConfigurationComponent);
//     component = fixture.componentInstance;
//     component.modulo = {
//       codigo: 1646266912961,
//       numeroOrden: 0,
//       comentarios: [],
//       tipo: {
//         codigo: 1,
//         esEntero: true,
//         esPaletizado: true,
//         numeroEspacio: 1,
//         descripcionCorta: '1 P',
//         descripcionLarga: 'Paleta',
//         base: {
//           codigo: 2,
//           descripcionCorta: '1/2P - 1/2P',
//           descripcionLarga: 'Media Paleta - Media Paleta',
//           esPorDefecto: true
//         },
//         bases: [
//           {
//             codigo: 1,
//             descripcionCorta: '1P',
//             descripcionLarga: 'Paleta',
//             esPorDefecto: false
//           },
//           {
//             codigo: 2,
//             descripcionCorta: '1/2P - 1/2P',
//             descripcionLarga: 'Media Paleta - Media Paleta',
//             esPorDefecto: true
//           },
//           {
//             codigo: 3,
//             descripcionCorta: '1/4P - 1/4P - 1/4P',
//             descripcionLarga: 'Cuarto de Paleta - Cuarto de Paleta - Cuarto de Paleta',
//             esPorDefecto: false
//           },
//           {
//             codigo: 4,
//             descripcionCorta: '1/2P - 1/4P',
//             descripcionLarga: 'Media Paleta - Cuarto de Paleta',
//             esPorDefecto: false
//           },
//           {
//             codigo: 5,
//             descripcionCorta: '1/4P - 1/2P',
//             descripcionLarga: 'Cuarto de Paleta - Media Paleta',
//             esPorDefecto: false
//           }
//         ],
//         calculatedBases: [
//           {
//             name: ['1/2P', '1/2P'],
//             width: [50, 50],
//             elements: 2
//           }
//         ]
//       },
//       configuracion: {
//         codigo: 1,
//         descripcion: ''
//       },
//       agujeros: [
//         {
//           codigo: 1646266916297,
//           numeroColgadores: 0,
//           numeroOrdenAgujero: 0,
//           esBase: false,
//           esBalda412: false,
//           esInclinada: false,
//           esFuerza: false,
//           descripcion: 'Balda Normal',
//           libres: [
//             {
//               codigo: null,
//               numeroOrdenTipo: 1,
//               descripcion: 'Sin madera',
//               numeroAgujeros: 0,
//               esCentimetros: false,
//               numeroCentimetros: null
//             }
//           ],
//           comentarios: [],
//           posiciones: []
//         },
//         {
//           codigo: 1646266916295,
//           numeroOrdenAgujero: 0,
//           numeroColgadores: 0,
//           esBase: true,
//           esBalda412: false,
//           esInclinada: false,
//           esFuerza: false,
//           descripcion: '',
//           libres: [
//             {
//               codigo: null,
//               numeroOrdenTipo: 0,
//               descripcion: 'Sin madera',
//               numeroAgujeros: 0,
//               esCentimetros: false,
//               numeroCentimetros: null
//             }
//           ],
//           comentarios: [],
//           posiciones: [
//             {
//               codigo: null,
//               numeroOrden: 1,
//               comentarios: [],
//               esBloqueo: false,
//               elementos: []
//             },
//             {
//               codigo: null,
//               numeroOrden: 1,
//               comentarios: [],
//               esBloqueo: false,
//               elementos: []
//             }
//           ]
//         }
//       ],
//       libresConfig: {
//         header: [
//           {
//             id: 1,
//             name: 'Sin madera'
//           }
//         ],
//         enCentimetros: false,
//         multiple: false
//       },
//       baseConfiguration: {
//         name: ['1/2P', '1/2P'],
//         width: [50, 50],
//         elements: 2
//       }
//     };
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
