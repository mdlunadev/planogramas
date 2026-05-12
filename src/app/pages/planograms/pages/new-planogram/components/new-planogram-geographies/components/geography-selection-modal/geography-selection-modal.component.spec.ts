// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { GeographicActionEnum } from '@pages/planograms/model';
// import { FilterSearchPipe } from '@pages/planograms/pipes/filter-search/filter-search.pipe';
// import { GeographicalLimitsService } from '@pages/planograms/service/geographical-limits.service';
// import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
// import { PlanogramService } from '@pages/planograms/service/planogram.service';
// import { MockCommunities } from 'app/api/mocks/test/mock-communities';
// import { MockProvinces } from 'app/api/mocks/test/mock-provinces';
// import {
//   geographicScope,
//   geographicScopeAgrupador,
//   geographyRuleSelected,
//   geographyRuleSelectedBloque,
//   geographyRuleSelectedCentros,
//   geographyRuleSelectedforDiferentCode,
//   geographyRuleSelectedforGetPayloadByType,
//   geographyRuleSelectedforSameCode,
//   geographyRuleSelectedProvincias,
//   geographyRuleSelectedZona
// } from 'app/api/mocks/test/mocks-geography-selection-modal';
// import { GeographicalLimitsItem } from 'app/api/models/geographies.interface';
// import { GeographiesApiService } from 'app/api/services/geographies/geographies-api.service';
// import { CommonTranslateTestingModule } from 'app/core/testing-utils/common-translate-testing.module';
// import { of } from 'rxjs';
// import { GeographySelectionModalComponent } from './geography-selection-modal.component';

// describe('GeographySelectionModalComponent', () => {
//   let component: GeographySelectionModalComponent;
//   let fixture: ComponentFixture<GeographySelectionModalComponent>;
//   let planogramService: PlanogramService;
//   let newPlanogramService: NewPlanogramService;
//   let geographicalLimitsService: GeographicalLimitsService;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [HttpClientTestingModule, CommonTranslateTestingModule],
//       declarations: [GeographySelectionModalComponent, FilterSearchPipe],
//       providers: [GeographiesApiService],
//       teardown: { destroyAfterEach: true }
//     }).compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(GeographySelectionModalComponent);
//     component = fixture.componentInstance;
//     planogramService = TestBed.inject(PlanogramService);
//     newPlanogramService = TestBed.inject(NewPlanogramService);
//     geographicalLimitsService = TestBed.inject(GeographicalLimitsService);
//     fixture.detectChanges();
//   });

//   afterEach(() => {
//     component.structurs = [];
//     component.geographicGrouperSelected = null;
//     component.advancedList = [];
//     fixture.destroy();
//   });

//   // TODO: Los tests getProvincias y similares están generando errores aleatorios. Revisar.
//   // TypeError: You provided 'undefined' where a stream was expected. You can provide an Observable, Promise, Array, or Iterable.

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

//   it('call oninit with inclusionEdit and method initListInclusion', () => {
//     const mock = [1, 2, 3];
//     component.action = GeographicActionEnum.INCLUSION_EDIT;
//     const spy = spyOn(component, 'initListInclusion');
//     spyOn(newPlanogramService, 'filterScope').and.returnValues(mock);
//     component.ngOnInit();
//     expect(component.filterScopeList).toEqual(mock);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call oninit with exclusionEdit and method initListExclusion', () => {
//     const mock = [1, 2, 3];
//     component.action = GeographicActionEnum.EXCLUSION_EDIT;
//     const spy = spyOn(component, 'initListExclusion');
//     spyOn(newPlanogramService, 'filterScope').and.returnValues(mock);
//     planogramService.setStructurs([2]);
//     planogramService.setFamilies([20003]);
//     component.ngOnInit();
//     expect(component.filterScopeList).toEqual(mock);
//     expect(spy).toHaveBeenCalled();
//     expect(component.structurs).toEqual([2]);
//     expect(component.families).toEqual([20003]);
//   });

//   it('call initListInclusion method when geographicScope.codigoTipoAmbito !== geographicScopeTypes.AGRUPADOR', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     const advancedList = spyOn(component, 'loadAdvancedList').and.callFake(() => true);
//     spyOn(newPlanogramService, 'getGeographicScopeByOrderScopeType').and.returnValues(geographicScope);
//     component.initListInclusion();
//     expect(advancedList).toHaveBeenCalledWith(component.geographicScope);
//     expect(component.geographicOrderScopeSelected).toEqual(component.geographicScope.codigoOrdenAmbito);
//     expect(component.geographicGrouperSelected).toBeNull();
//   });

//   it('call initListInclusion', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     spyOn(newPlanogramService, 'getGeographicScopeByOrderScopeType').and.returnValues({
//       ...geographicScope,
//       codigoTipoAmbito: 1
//     });
//     component.initListInclusion();
//     const mock = [
//       {
//         ...geographicScope,
//         codigoTipoAmbito: 1
//       }
//     ];
//     expect(component.advancedList).toBeTruthy(mock);
//   });

//   it('call initListInclusion method when geographicScope', () => {
//     component.exclusionIndex = 0;
//     component.geographyRuleSelected = geographyRuleSelected;
//     const advancedList = spyOn(component, 'loadAdvancedList').and.callFake(() => true);
//     spyOn(newPlanogramService, 'getGeographicScopeByOrderScopeType').and.returnValues({
//       codigoOrdenAmbito: 4,
//       codigoTipoAmbito: 4,
//       esAgrupadorGeografico: false,
//       codigoAgrupadorGeografico: null,
//       codigoPais: 34,
//       descripcion: 'Provincia',
//       descripcionPlurales: 'Provincias'
//     });
//     component.initListExclusion();

//     expect(advancedList).toHaveBeenCalledWith(component.geographicScope);
//     expect(component.geographicOrderScopeSelected).toEqual(component.geographicScope.codigoOrdenAmbito);
//     expect(component.geographicGrouperSelected).toBeNull();
//   });

//   it('call initListExclusion method when geographicScope.codigoTipoAmbito !== geographicScopeTypes.AGRUPADOR', () => {
//     component.exclusionIndex = 0;
//     component.geographyRuleSelected = geographyRuleSelected;
//     component.geographicScope = geographicScope;
//     spyOn(newPlanogramService, 'getGeographicScopeByOrderScopeType').and.returnValues({
//       ...geographicScope,
//       codigoTipoAmbito: 1
//     });
//     component.initListExclusion();
//     const mock = [
//       {
//         ...geographicScope,
//         codigoTipoAmbito: 1
//       }
//     ];

//     expect(component.advancedList).toBeTruthy(mock);
//   });

//   it('call getListScopes without agrupadorGeografico', () => {
//     component.geographicScope = geographicScope;
//     const advancedList = spyOn(component, 'loadAdvancedList').and.callFake(() => true);

//     component.getListScopes({ geographicScope });

//     expect(advancedList).toHaveBeenCalledWith(component.geographicScope);
//     expect(component.geographicGrouperSelected).toBeNull();
//   });

//   it('call getListScopes with agrupadorGeografico', () => {
//     const d = { geographicScope: geographicScopeAgrupador };
//     component.geographicScope = geographicScopeAgrupador;
//     component.getListScopes(d);
//     expect(component.advancedList).toEqual([
//       {
//         codigoOrderAmbito: 3,
//         codigoTipoAmbito: 2,
//         esAgrupadorGeografico: true,
//         codigoAgrupadorGeografico: null,
//         checked: false,
//         descripcion: 'Comunidad Autónoma'
//       }
//     ]);
//   });

//   it('call loadAdvancedList getCommunities', () => {
//     component.structurs = [2];
//     const spy = spyOn(component, 'getCommunities').and.callThrough();
//     component.geographicScope = { ...geographicScope, codigoTipoAmbito: 2 };
//     component.loadAdvancedList(component.geographicScope);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call loadAdvancedList getLogisticsBlocks', () => {
//     component.structurs = [2];
//     const spy = spyOn(component, 'getLogisticsBlocks').and.callThrough();
//     component.geographicScope = { ...geographicScope, codigoTipoAmbito: 3 };
//     component.loadAdvancedList(component.geographicScope);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call loadAdvancedList getProvinces', () => {
//     component.structurs = [2];
//     const spy = spyOn(component, 'getProvinces').and.callThrough();
//     component.geographicScope = { ...geographicScope, codigoTipoAmbito: 4 };
//     component.loadAdvancedList(component.geographicScope);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call loadAdvancedList getComercialZones', () => {
//     component.structurs = [2];
//     const spy = spyOn(component, 'getComercialZones').and.callThrough();
//     component.geographicScope = { ...geographicScope, codigoTipoAmbito: 5 };
//     component.loadAdvancedList(component.geographicScope);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call loadAdvancedList getCenters', () => {
//     component.structurs = [2];
//     const spy = spyOn(component, 'getCenters').and.callThrough();
//     component.geographicScope = { ...geographicScope, codigoTipoAmbito: 6 };
//     component.loadAdvancedList(component.geographicScope);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call getPayload', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     component.geographicScope = { ...geographicScope };
//     component.action = GeographicActionEnum.EXCLUSION_ADD;
//     const spy = spyOn(component, 'getPayloadByType').and.callThrough();
//     const payload = component.getPayload([2]);
//     expect(payload).toEqual({
//       codigoEstructura: [2],
//       codigoTipo: 1,
//       esMntoTallas: true,
//       codigos: [7]
//     });
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call getPayloadByOrdenScope COMUNIDAD', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     const payload = component.getPayloadByOrdenScope([4]);
//     expect(payload).toEqual({
//       codigosComunidades: [4]
//     });
//   });

//   it('call getPayloadByOrdenScope PROVINCIAS', () => {
//     component.geographyRuleSelected = geographyRuleSelectedProvincias;
//     const payload = component.getPayloadByOrdenScope([4]);
//     expect(payload).toEqual({
//       codigosProvincias: [4]
//     });
//   });

//   it('call getPayloadByOrdenScope BLOQUES', () => {
//     component.geographyRuleSelected = geographyRuleSelectedBloque;
//     const payload = component.getPayloadByOrdenScope([5]);
//     expect(payload).toEqual({
//       codigosBloques: [5]
//     });
//   });

//   it('call getPayloadByOrdenScope CENTROS', () => {
//     component.geographyRuleSelected = geographyRuleSelectedCentros;
//     const payload = component.getPayloadByOrdenScope([6]);
//     expect(payload).toEqual({
//       codigosCentros: [6]
//     });
//   });

//   it('call getPayloadByOrdenScope ZONAS', () => {
//     component.geographyRuleSelected = geographyRuleSelectedZona;
//     const payload = component.getPayloadByOrdenScope([7]);
//     expect(payload).toEqual({
//       codigosZonas: [7]
//     });
//   });

//   it('call getPayloadByType when tipoAmbitoInclusiones.codigo === GeographicScopeEnum.AGRUPADOR', () => {
//     component.geographyRuleSelected = geographyRuleSelectedforGetPayloadByType;
//     const getPayloadByType = component.getPayloadByType([2]);
//     expect(getPayloadByType).toEqual({ codigoAgrupador: 2 });
//   });

//   it('call getPayloadByType when geographicScope.codigoOrdenAmbito === this.geographyRuleSelected.tipoAmbitoInclusiones[0].codigoOrdenAmbito', () => {
//     component.geographicScope = geographicScope;
//     component.geographyRuleSelected = geographyRuleSelectedforSameCode;
//     const getPayloadByType = component.getPayloadByType([3]);
//     expect(getPayloadByType).toEqual({ codigos: [3] });
//   });

//   it('call getPayloadByType when geographicScope.codigoOrdenAmbito !== this.geographyRuleSelected.tipoAmbitoInclusiones[0].codigoOrdenAmbito', () => {
//     component.geographicScope = geographicScope;
//     component.geographyRuleSelected = geographyRuleSelectedforDiferentCode;
//     const spy = spyOn(component, 'getPayloadByOrdenScope').and.callThrough();
//     component.getPayloadByType([3]);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call codeOrdenScope', () => {
//     component.geographyRuleSelected = geographyRuleSelectedforDiferentCode;
//     const codeOrdenScope = component.codeOrdenScope();
//     expect(codeOrdenScope).toEqual(geographyRuleSelectedforDiferentCode.tipoAmbitoInclusiones[0].codigoOrdenAmbito);
//   });

//   it('call getCommunities', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     const structurs: number[] = [1, 2, 3, 4];
//     component.structurs = structurs;
//     // @ts-ignore
//     const spy = spyOn(component, 'handledMap').and.callFake(() => '');
//     spyOn(geographicalLimitsService, 'getCommunities').and.returnValues(of(MockCommunities.datos.items));
//     component.getCommunities();
//     expect(spy).toHaveBeenCalled();
//     expect(component.advancedList).not.toEqual([]);
//   });

//   it('call getProvinces', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     const structurs: number[] = [1, 2, 3, 4];
//     component.structurs = structurs;
//     // @ts-ignore
//     const spy = spyOn(component, 'handledMap').and.callFake(() => '');
//     spyOn(geographicalLimitsService, 'getProvinces').and.returnValues(of(MockProvinces.datos.items));
//     component.getProvinces();
//     expect(spy).toHaveBeenCalled();
//     expect(component.advancedList).not.toEqual([]);
//   });

//   it('call getComercialZones', () => {
//     const mock: GeographicalLimitsItem[] = [
//       {
//         codigo: 3,
//         nombre: 'Andalucia',
//         nombreCorto: 'AN'
//       }
//     ];
//     component.geographyRuleSelected = geographyRuleSelected;
//     const structurs: number[] = [1, 2, 3, 4];
//     component.structurs = structurs;
//     // @ts-ignore
//     spyOn(component, 'handledMap').and.callFake(() => '');
//     spyOn(geographicalLimitsService, 'getComercialZones').and.returnValues(of(mock));
//     component.getComercialZones();
//     expect(component.advancedList).not.toEqual([]);
//   });

//   it('call getLogisticsBlocks', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     const structurs: number[] = [1, 2, 3, 4];
//     component.structurs = structurs;
//     // @ts-ignore
//     const spy = spyOn(component, 'handledMap').and.callFake(() => '');
//     spyOn(geographicalLimitsService, 'getLogisticsBlocks').and.returnValues(of(MockProvinces.datos.items));
//     component.getLogisticsBlocks();
//     expect(spy).toHaveBeenCalled();
//     expect(component.advancedList).not.toEqual([]);
//   });

//   it('call getCenters', () => {
//     component.geographyRuleSelected = geographyRuleSelected;
//     const structurs: number[] = [1, 2, 3, 4];
//     component.structurs = structurs;
//     // @ts-ignore
//     const spy = spyOn(component, 'handledMap').and.callFake(() => '');
//     spyOn(geographicalLimitsService, 'getCenters').and.returnValues(of(MockProvinces.datos.items));
//     component.getCenters();
//     expect(spy).toHaveBeenCalled();
//     expect(component.advancedList).not.toEqual([]);
//   });

//   it('call handledMap', () => {
//     component.action = 1;
//     const mock = {
//       codigo: 1,
//       nombre: 'string',
//       nombreCorto: 'str',
//       checked: true
//     };
//     // @ts-ignore
//     const spy = spyOn(component, 'handledMapInclusionesDefault');
//     // @ts-ignore
//     component.handledMap(mock, geographyRuleSelected);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call handledMap inclusion edit', () => {
//     component.action = 4;
//     const mock = {
//       codigo: 1,
//       nombre: 'string',
//       nombreCorto: 'str',
//       checked: true
//     };
//     // @ts-ignore
//     const spy = spyOn(component, 'handledMapInclusiones');
//     // @ts-ignore
//     component.handledMap(mock, geographyRuleSelected);
//     expect(spy).toHaveBeenCalled();
//   });

//   it('call handledMap exclusion edit', () => {
//     component.action = 5;
//     const mock = {
//       codigo: 1,
//       nombre: 'string',
//       nombreCorto: 'str',
//       checked: true
//     };
//     // @ts-ignore
//     const spy = spyOn(component, 'handledMapExclusiones');
//     // @ts-ignore
//     component.handledMap(mock, geographyRuleSelected);
//     expect(spy).toHaveBeenCalled();
//   });

//   // it('call handledMapInclusiones', () => {
//   //   const advancedListItem = {
//   //     "codigo": 14,
//   //     "nombre": "Region De Murcia",
//   //     "nombreCorto": "MU"
//   //   }

//   //   const dataCompare = [
//   //     {
//   //         "esTodo": false,
//   //         "codigo": 2,
//   //         "codigoOrdenAmbito": 3,
//   //         "agrupadorGeografico": null,
//   //         "descripcion": "Comunidad Autónoma",
//   //         "descripcionCorta": "Comunidad Autónoma",
//   //         "inclusiones": [
//   //             {
//   //                 "codigoInclusion": null,
//   //                 "codigo": 2,
//   //                 "descripcion": "Aragon"
//   //             }
//   //         ]
//   //     }
//   //   ]
//   //   component.geographicOrderScopeSelected = 3;
//   //   // @ts-ignore
//   //   const hmi = component.handledMapInclusiones(advancedListItem, dataCompare);
//   //   console.log('hmi: ', hmi)
//   //   expect(hmi).toEqual({
//   //     checked: true,
//   //     codigoAgrupadorGeografico: null,
//   //     codigoOrderAmbito: 3,
//   //     codigoTipoAmbito: 14,
//   //     descripcion: "Region De Murcia",
//   //     esAgrupadorGeografico: false
//   //   })
//   // });
// });
