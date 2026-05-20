const PLANOGRAMS_OPERATIVE = '/cets/restful/planogramas';
const PLANOGRAMS_LOCATION_GEOGRAPHIC_LIMITS = '/cets/restful/ubicacion/limites-geograficos';
const STORE_SPACE = '/cets/restful/construction/store-space/store-space-calculation';
const GEOGRAPHICAL_LIMITS = '/cets/restful/ubicacion/limites-geograficos';
const UCMWL_PRODUCT_IMAGES = '/ucmwl-bucmdm/restful/product/product-images';
const VERSION = 'v1.0';

export const ENDPOINT = {
  familiesSummary: `${PLANOGRAMS_OPERATIVE}/${VERSION}/familias`,
  familiesAnchorSummary: `${PLANOGRAMS_OPERATIVE}/${VERSION}/familias/ancla/`,
  saveFamilyAnchor: `${PLANOGRAMS_OPERATIVE}/${VERSION}/familias/ancla`,
  checkFamiliesAnchor: `${PLANOGRAMS_OPERATIVE}/${VERSION}/familias/ancla/indicador`,
  planogram: `${PLANOGRAMS_OPERATIVE}/${VERSION}/planograma`,
  planogramRefresh: `${PLANOGRAMS_OPERATIVE}/${VERSION}/refrescar`,
  planogramSave: `${PLANOGRAMS_OPERATIVE}/${VERSION}/guardar`,
  planogramPublish: `${PLANOGRAMS_OPERATIVE}/${VERSION}/publicar`,
  planogramUnpublish: `${PLANOGRAMS_OPERATIVE}/${VERSION}/despublicar`,
  planogramRestore: `${PLANOGRAMS_OPERATIVE}/${VERSION}/restaurar`,
  planogramsSummary: `${PLANOGRAMS_OPERATIVE}/${VERSION}/planogramasSummary`,
  structures: `${PLANOGRAMS_OPERATIVE}/${VERSION}/estructuras`,
  centerInfo: `${PLANOGRAMS_LOCATION_GEOGRAPHIC_LIMITS}/${VERSION}/centros`,
  implantationFamilies: `${STORE_SPACE}/v1/implantation/families`,
  planogramsVersions: `${PLANOGRAMS_OPERATIVE}/${VERSION}/versiones`,
  sizeSummary: `${PLANOGRAMS_OPERATIVE}/${VERSION}/tallasSummary`,
  size: `${PLANOGRAMS_OPERATIVE}/${VERSION}/talla`,
  consultCommunities: `${GEOGRAPHICAL_LIMITS}/${VERSION}/comunidades-autonomas`,
  consultProvinces: `${GEOGRAPHICAL_LIMITS}/${VERSION}/provincias`,
  consultLogisticsBlocks: `${GEOGRAPHICAL_LIMITS}/${VERSION}/bloques-logisticos`,
  consultComercialZones: `${GEOGRAPHICAL_LIMITS}/${VERSION}/zonas-comerciales`,
  consultCenters: `${GEOGRAPHICAL_LIMITS}/${VERSION}/centros`,
  planogramRackSummary: `${PLANOGRAMS_OPERATIVE}/${VERSION}/modulos`,
  planogramRackTypes: `${PLANOGRAMS_OPERATIVE}/${VERSION}/tipos`,
  productsByIds: `${PLANOGRAMS_OPERATIVE}/${VERSION}/tornillos`,
  productDetail: `${PLANOGRAMS_OPERATIVE}/${VERSION}/informacionTornillo`,
  products: `${PLANOGRAMS_OPERATIVE}/${VERSION}/tornillosFamilias`,
  productImagesUcml: `${UCMWL_PRODUCT_IMAGES}/v1/product-images`,
  productImages: `${PLANOGRAMS_OPERATIVE}/${VERSION}/imagenTornillo`,
  // print services TODO CARLOS - complete endpoints
  print: '/impresion',
  printById: '/impresion/',
  configurationPrintById: '/impresion/configuracion/'
};
