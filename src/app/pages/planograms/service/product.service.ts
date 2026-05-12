/* eslint-disable complexity */
import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { GeographicScopeEnum, GeographicScopeTypes } from '@pages/planograms/model';
import {
  Agujeros,
  ExclusionesRequest,
  FamiliasSummary,
  InclusionesRequest,
  Modulo,
  Posiciones,
  ProductDetail,
  ProductImg,
  ProductImgIdData,
  ProductItem,
  RuleRequest,
  Tornillo
} from 'app/api/models';
import { ProductApiService } from 'app/api/services/products/product-api.service';
import { setImage } from 'app/core/store/actions/images.actions';
import { AppState } from 'app/core/store/app.reducer';
import { Observable, of, Subject } from 'rxjs';
import { map, mergeMap, pluck } from 'rxjs/operators';
import { GeographyRule } from '../model';
import { NewPlanogramService } from './new-planogram.service';

const PRODUCT_ID_PREFIX = 100000000000;
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private sendProductsToPalettObserver = new Subject<ProductItem[]>();
  private putProductsToPalettObserver = new Subject<ProductItem[]>();

  get sendProductsToPallet$(): Observable<ProductItem[]> {
    return this.sendProductsToPalettObserver.asObservable();
  }
  get putProductsToPallet$(): Observable<ProductItem[]> {
    return this.putProductsToPalettObserver.asObservable();
  }

  productImg: ProductImg | null;
  constructor(
    private productApiService: ProductApiService,
    private newPlanogramService: NewPlanogramService,
    private store: Store<AppState>
  ) {}

  setSendProductsToPallet(productList: ProductItem[]): void {
    this.sendProductsToPalettObserver.next(productList);
  }
  setPutProductsToPallet(productList: ProductItem[]): void {
    this.putProductsToPalettObserver.next(productList);
  }

  extractProductsFromModule = (modulos: Modulo): ProductItem[] => {
    const product: ProductItem[] = [];
    modulos.agujeros.forEach((agujero) => {
      if (agujero.posiciones) {
        product.push(...this.extractProductsFromPosition(agujero.posiciones));
      }
    });

    return product;
  };

  extractProductsFromSupport = (agujero: Agujeros): ProductItem[] => {
    const product: ProductItem[] = [];
    if (agujero.posiciones) {
      product.push(...this.extractProductsFromPosition(agujero.posiciones));
    }
    return product;
  };

  extractProductsFromPosition = (posiciones: Posiciones[]): ProductItem[] => {
    const product: ProductItem[] = [];
    if (posiciones.length) {
      posiciones.forEach((posicion) => {
        if (posicion.elementos) {
          // eslint-disable-next-line complexity
          posicion.elementos.forEach((e) => {
            if (e.tornillo !== null) {
              product.push({ ...e.tornillo });
            }
            if (e.grupoTornillos !== null) {
              if (e.grupoTornillos.alturas) {
                e.grupoTornillos.alturas.forEach((a) => {
                  if (a.posiciones) {
                    const productGroupe = this.extractProductsFromPosition(a.posiciones);
                    product.push(...productGroupe);
                  }
                });
              }
            }
          });
        }
      });
    }
    return product;
  };

  getTornillosFamilias(
    codPlanograma: number | null,
    esOchoAsterisco: boolean,
    familiesSelected: FamiliasSummary[],
    reglas: GeographyRule[],
    tornillosPl: number[]
  ): Observable<Tornillo[]> {
    const ruleMap = this.rulesMap(reglas);
    return this.productApiService
      .getScrew({
        codPlanograma,
        esOchoAsterisco,
        familias: this.newPlanogramService.saveFamiliasMap(familiesSelected),
        reglas: ruleMap,
        tornillosPl
      })
      .pipe(
        pluck('datos', 'items'),
        map((m) =>
          m.map((t) => ({
            codigo: t.codigo,
            descripcion: t.descripcion,
            descripcionCorta: t.descripcionCorta,
            // duplicado: false,
            estado: t.estado,
            utd: t.utd,
            variablesLogisticas: t.variablesLogisticas || [],
            comentarios: [],
            esDuplicado: t.esDuplicado,
            numApariciones: t.numApariciones
          }))
        )
      );
  }

  getInformacionTornillo(
    codigo: number,
    codPlanograma: number | null,
    esOchoAsterisco: boolean,
    familiesSelected: FamiliasSummary[],
    reglas: GeographyRule[]
  ): Observable<ProductDetail> {
    const ruleMap = this.rulesMap(reglas);
    return this.productApiService
      .getScrewDetail({
        codigo,
        codPlanograma,
        esOchoAsterisco,
        familias: this.newPlanogramService.saveFamiliasMap(familiesSelected),
        reglas: ruleMap
      })
      .pipe(map((m) => m.datos));
  }

  private rulesMap(reglas: GeographyRule[]): RuleRequest[] {
    const ruleRequest: RuleRequest[] = [];
    reglas.forEach((rule) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      const inclusiones: InclusionesRequest[] = [];
      rule.tiposAmbitosInclusion.forEach((tai) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        const inclusion: InclusionesRequest[] =
          tai.esTodo && tai.codigoAmbito !== GeographicScopeEnum.AGRUPADOR
            ? [{ codigo: null, tipoAmbito: tai.codigoAmbito, esTodo: tai.esTodo }]
            : tai.inclusiones.map((i) => {
                const scopeParam = this.getScopeParam(tai.codigoAmbito, i.codigo, tai.agrupadorGeografico);
                return { codigo: null, tipoAmbito: tai.codigoAmbito, esTodo: tai.esTodo, ...scopeParam };
              });
        inclusiones.push(...inclusion);
      });
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      const exclusiones: ExclusionesRequest[] = [];
      if (rule.tiposAmbitosExclusion) {
        rule.tiposAmbitosExclusion.forEach((tae) => {
          const exclusion: ExclusionesRequest[] = tae.exclusiones.map((e) => {
            const scopeParam = this.getScopeParam(tae.codigoAmbito, e.codigo, tae.agrupadorGeografico);
            return { codigo: null, tipoAmbito: tae.codigoAmbito, ...scopeParam };
          });
          exclusiones.push(...exclusion);
        });
      }
      ruleRequest.push({ codigo: rule.codigo, inclusiones, exclusiones });
    });
    // console.log(ruleRequest);
    return ruleRequest;
  }

  // eslint-disable-next-line complexity
  private getScopeParam(
    scope: GeographicScopeTypes,
    scopeValue: number,
    grogrphyGrouper: { codigo: number; descripcion: string } | null
  ) {
    let result = null;
    switch (scope) {
      case GeographicScopeEnum.AGRUPADOR:
        result = { agrupadorGeografico: grogrphyGrouper?.codigo };
        break;
      case GeographicScopeEnum.COMUNIDAD:
        result = { comunidadAutonoma: scopeValue };
        break;
      case GeographicScopeEnum.PROVINCIA:
        result = { provincia: scopeValue };
        break;
      case GeographicScopeEnum.BLOQUE:
        result = { bloqueLogistico: scopeValue };
        break;
      case GeographicScopeEnum.ZONA:
        result = { zonaComercial: scopeValue };
        break;
      case GeographicScopeEnum.CENTRO:
        result = { centro: scopeValue };
        break;
    }
    return result;
  }

  getImagenId = (productId: number): Observable<ProductImg> =>
    this.productApiService.getImagenId(PRODUCT_ID_PREFIX + productId).pipe(pluck('datos'));

  setStorageImg(productId: number, productImg: ProductImg): void {
    localStorage.setItem(`${PRODUCT_ID_PREFIX + productId}`, JSON.stringify(productImg));
  }
  setStoreReduxImg(productId: number, productImg: ProductImg) {
    this.store.dispatch(setImage({ image: { codigo: PRODUCT_ID_PREFIX + productId, img: productImg } }));
  }

  getImagenIdUcml = (
    productId: number
  ): Observable<{
    file: string | null;
    fileName: string | null;
    mimeType: string | null;
  }> =>
    this.productApiService
      .getImagenIdUcml(PRODUCT_ID_PREFIX + productId)
      .pipe(mergeMap((m) => this.handledImageProduct(m.data.images)));

  // eslint-disable-next-line complexity
  handledImageProduct(img: ProductImgIdData[]): Observable<{
    file: string | null;
    fileName: string | null;
    mimeType: string | null;
  }> {
    if (img.length) {
      let imgRequest: ProductImgIdData | null = null;
      const imgFilter =
        img.filter(
          (f) =>
            f.productImageAngleTypeId === 'IA00000004' &&
            f.productImageEnvelopeTypeId === 'EN00000001' &&
            f.productImageSideId === 'CP00000002'
        ) || [];
      if (imgFilter.length) {
        imgRequest = imgFilter[0];
      } else {
        imgRequest = img[0];
      }
      return this.productApiService.getImagenUcml('m', imgRequest.imageId).pipe(pluck('data'));
    }
    return of({ file: null, fileName: null, mimeType: null });
  }
}
