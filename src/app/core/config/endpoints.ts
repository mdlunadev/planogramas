const PLANOGRAMS_OPERATIVE = '/cets/restful/planogramas';
const PLANOGRAMS_LOCATION_GEOGRAPHIC_LIMITS = '/cets/restful/ubicacion/limites-geograficos';
const REGISTER_CASH_OPERATIVE = '/cets/restful/cajas';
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
  calculationRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/peticion`,
  closeCentersRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/consultaCentrosCercanos`,
  calculationInfoRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/consulta`,
  optimalUseInfoRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/consultaDetalleUsoOptimo`,
  previousCalculationRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/consultaEstudioPrevio`,
  recalculationRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/recalcularPropuesta`,
  saveCalculationRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/guardarEstudio`,
  getHistoricalByFilterRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/consultarEstudios`,
  getSalesRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/consultaVentas`,
  getGeneralParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/generales/consultar`,
  saveGeneralParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/generales/modificar`,
  getOpeningParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/apertura/consultar`,
  saveOpeningParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/apertura/modificar`,
  getReductionParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/reduccion/consultar`,
  saveReductionParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/reduccion/modificar`,
  getProposalParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/propuesta/consultar`,
  saveProposalParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/propuesta/modificar`,
  deleteProposalParamsRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/parametros/propuesta/eliminar`,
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
  configurationPrintById: '/impresion/configuracion/',
  getMasivePetitionsByFilterRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/getPeticion`,
  deleteMasivePetitionByFilterRequest: `${REGISTER_CASH_OPERATIVE}/${VERSION}/calculo/deletePeticion`
};
