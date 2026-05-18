import { GeographicalLimitsResponse, ProvinceResponse } from 'app/api/models/geographies.interface';

export const MockProvincesResponse: ProvinceResponse = {
  datos: {
    totalItemsCount: 50,
    items: [
      { codigoPais: 34, codigo: 1, nombre: 'Álava', comunidadAutonoma: { codigo: 16, nombre: 'País Vasco', nombreCorto: 'País Vasco' }, codigoProvinciaPais: 1 },
      { codigoPais: 34, codigo: 2, nombre: 'Albacete', comunidadAutonoma: { codigo: 8, nombre: 'Castilla-La Mancha', nombreCorto: 'Castilla-La Mancha' }, codigoProvinciaPais: 2 },
      { codigoPais: 34, codigo: 3, nombre: 'Alicante', comunidadAutonoma: { codigo: 10, nombre: 'Comunidad Valenciana', nombreCorto: 'C. Valenciana' }, codigoProvinciaPais: 3 },
      { codigoPais: 34, codigo: 4, nombre: 'Almería', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 4 },
      { codigoPais: 34, codigo: 5, nombre: 'Ávila', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 5 },
      { codigoPais: 34, codigo: 6, nombre: 'Badajoz', comunidadAutonoma: { codigo: 11, nombre: 'Extremadura', nombreCorto: 'Extremadura' }, codigoProvinciaPais: 6 },
      { codigoPais: 34, codigo: 7, nombre: 'Baleares', comunidadAutonoma: { codigo: 4, nombre: 'Islas Baleares', nombreCorto: 'Baleares' }, codigoProvinciaPais: 7 },
      { codigoPais: 34, codigo: 8, nombre: 'Barcelona', comunidadAutonoma: { codigo: 9, nombre: 'Cataluña', nombreCorto: 'Catalunya' }, codigoProvinciaPais: 8 },
      { codigoPais: 34, codigo: 9, nombre: 'Burgos', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 9 },
      { codigoPais: 34, codigo: 10, nombre: 'Cáceres', comunidadAutonoma: { codigo: 11, nombre: 'Extremadura', nombreCorto: 'Extremadura' }, codigoProvinciaPais: 10 },
      { codigoPais: 34, codigo: 11, nombre: 'Cádiz', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 11 },
      { codigoPais: 34, codigo: 12, nombre: 'Castellón', comunidadAutonoma: { codigo: 10, nombre: 'Comunidad Valenciana', nombreCorto: 'C. Valenciana' }, codigoProvinciaPais: 12 },
      { codigoPais: 34, codigo: 13, nombre: 'Ciudad Real', comunidadAutonoma: { codigo: 8, nombre: 'Castilla-La Mancha', nombreCorto: 'Castilla-La Mancha' }, codigoProvinciaPais: 13 },
      { codigoPais: 34, codigo: 14, nombre: 'Córdoba', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 14 },
      { codigoPais: 34, codigo: 15, nombre: 'La Coruña', comunidadAutonoma: { codigo: 12, nombre: 'Galicia', nombreCorto: 'Galicia' }, codigoProvinciaPais: 15 },
      { codigoPais: 34, codigo: 16, nombre: 'Cuenca', comunidadAutonoma: { codigo: 8, nombre: 'Castilla-La Mancha', nombreCorto: 'Castilla-La Mancha' }, codigoProvinciaPais: 16 },
      { codigoPais: 34, codigo: 17, nombre: 'Gerona', comunidadAutonoma: { codigo: 9, nombre: 'Cataluña', nombreCorto: 'Catalunya' }, codigoProvinciaPais: 17 },
      { codigoPais: 34, codigo: 18, nombre: 'Granada', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 18 },
      { codigoPais: 34, codigo: 19, nombre: 'Guadalajara', comunidadAutonoma: { codigo: 8, nombre: 'Castilla-La Mancha', nombreCorto: 'Castilla-La Mancha' }, codigoProvinciaPais: 19 },
      { codigoPais: 34, codigo: 20, nombre: 'Guipúzcoa', comunidadAutonoma: { codigo: 16, nombre: 'País Vasco', nombreCorto: 'País Vasco' }, codigoProvinciaPais: 20 },
      { codigoPais: 34, codigo: 21, nombre: 'Huelva', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 21 },
      { codigoPais: 34, codigo: 22, nombre: 'Huesca', comunidadAutonoma: { codigo: 2, nombre: 'Aragón', nombreCorto: 'Aragón' }, codigoProvinciaPais: 22 },
      { codigoPais: 34, codigo: 23, nombre: 'Jaén', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 23 },
      { codigoPais: 34, codigo: 24, nombre: 'León', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 24 },
      { codigoPais: 34, codigo: 25, nombre: 'Lérida', comunidadAutonoma: { codigo: 9, nombre: 'Cataluña', nombreCorto: 'Catalunya' }, codigoProvinciaPais: 25 },
      { codigoPais: 34, codigo: 26, nombre: 'La Rioja', comunidadAutonoma: { codigo: 17, nombre: 'La Rioja', nombreCorto: 'La Rioja' }, codigoProvinciaPais: 26 },
      { codigoPais: 34, codigo: 27, nombre: 'Lugo', comunidadAutonoma: { codigo: 12, nombre: 'Galicia', nombreCorto: 'Galicia' }, codigoProvinciaPais: 27 },
      { codigoPais: 34, codigo: 28, nombre: 'Madrid', comunidadAutonoma: { codigo: 13, nombre: 'Comunidad de Madrid', nombreCorto: 'C. Madrid' }, codigoProvinciaPais: 28 },
      { codigoPais: 34, codigo: 29, nombre: 'Málaga', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 29 },
      { codigoPais: 34, codigo: 30, nombre: 'Murcia', comunidadAutonoma: { codigo: 14, nombre: 'Región de Murcia', nombreCorto: 'Murcia' }, codigoProvinciaPais: 30 },
      { codigoPais: 34, codigo: 31, nombre: 'Navarra', comunidadAutonoma: { codigo: 15, nombre: 'Comunidad Foral de Navarra', nombreCorto: 'Navarra' }, codigoProvinciaPais: 31 },
      { codigoPais: 34, codigo: 32, nombre: 'Orense', comunidadAutonoma: { codigo: 12, nombre: 'Galicia', nombreCorto: 'Galicia' }, codigoProvinciaPais: 32 },
      { codigoPais: 34, codigo: 33, nombre: 'Asturias', comunidadAutonoma: { codigo: 3, nombre: 'Principado de Asturias', nombreCorto: 'Asturias' }, codigoProvinciaPais: 33 },
      { codigoPais: 34, codigo: 34, nombre: 'Palencia', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 34 },
      { codigoPais: 34, codigo: 35, nombre: 'Las Palmas', comunidadAutonoma: { codigo: 5, nombre: 'Islas Canarias', nombreCorto: 'Canarias' }, codigoProvinciaPais: 35 },
      { codigoPais: 34, codigo: 36, nombre: 'Pontevedra', comunidadAutonoma: { codigo: 12, nombre: 'Galicia', nombreCorto: 'Galicia' }, codigoProvinciaPais: 36 },
      { codigoPais: 34, codigo: 37, nombre: 'Salamanca', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 37 },
      { codigoPais: 34, codigo: 38, nombre: 'Santa Cruz de Tenerife', comunidadAutonoma: { codigo: 5, nombre: 'Islas Canarias', nombreCorto: 'Canarias' }, codigoProvinciaPais: 38 },
      { codigoPais: 34, codigo: 39, nombre: 'Cantabria', comunidadAutonoma: { codigo: 6, nombre: 'Cantabria', nombreCorto: 'Cantabria' }, codigoProvinciaPais: 39 },
      { codigoPais: 34, codigo: 40, nombre: 'Segovia', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 40 },
      { codigoPais: 34, codigo: 41, nombre: 'Sevilla', comunidadAutonoma: { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' }, codigoProvinciaPais: 41 },
      { codigoPais: 34, codigo: 42, nombre: 'Soria', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 42 },
      { codigoPais: 34, codigo: 43, nombre: 'Tarragona', comunidadAutonoma: { codigo: 9, nombre: 'Cataluña', nombreCorto: 'Catalunya' }, codigoProvinciaPais: 43 },
      { codigoPais: 34, codigo: 44, nombre: 'Teruel', comunidadAutonoma: { codigo: 2, nombre: 'Aragón', nombreCorto: 'Aragón' }, codigoProvinciaPais: 44 },
      { codigoPais: 34, codigo: 45, nombre: 'Toledo', comunidadAutonoma: { codigo: 8, nombre: 'Castilla-La Mancha', nombreCorto: 'Castilla-La Mancha' }, codigoProvinciaPais: 45 },
      { codigoPais: 34, codigo: 46, nombre: 'Valencia', comunidadAutonoma: { codigo: 10, nombre: 'Comunidad Valenciana', nombreCorto: 'C. Valenciana' }, codigoProvinciaPais: 46 },
      { codigoPais: 34, codigo: 47, nombre: 'Valladolid', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 47 },
      { codigoPais: 34, codigo: 48, nombre: 'Vizcaya', comunidadAutonoma: { codigo: 16, nombre: 'País Vasco', nombreCorto: 'País Vasco' }, codigoProvinciaPais: 48 },
      { codigoPais: 34, codigo: 49, nombre: 'Zamora', comunidadAutonoma: { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' }, codigoProvinciaPais: 49 },
      { codigoPais: 34, codigo: 50, nombre: 'Zaragoza', comunidadAutonoma: { codigo: 2, nombre: 'Aragón', nombreCorto: 'Aragón' }, codigoProvinciaPais: 50 }
    ]
  }
};

export const MockCommunitiesResponse: GeographicalLimitsResponse = {
  datos: {
    totalItemsCount: 17,
    items: [
      { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' },
      { codigo: 2, nombre: 'Aragón', nombreCorto: 'Aragón' },
      { codigo: 3, nombre: 'Principado de Asturias', nombreCorto: 'Asturias' },
      { codigo: 4, nombre: 'Islas Baleares', nombreCorto: 'Baleares' },
      { codigo: 5, nombre: 'Islas Canarias', nombreCorto: 'Canarias' },
      { codigo: 6, nombre: 'Cantabria', nombreCorto: 'Cantabria' },
      { codigo: 7, nombre: 'Castilla y León', nombreCorto: 'Castilla y León' },
      { codigo: 8, nombre: 'Castilla-La Mancha', nombreCorto: 'Castilla-La Mancha' },
      { codigo: 9, nombre: 'Cataluña', nombreCorto: 'Catalunya' },
      { codigo: 10, nombre: 'Comunidad Valenciana', nombreCorto: 'C. Valenciana' },
      { codigo: 11, nombre: 'Extremadura', nombreCorto: 'Extremadura' },
      { codigo: 12, nombre: 'Galicia', nombreCorto: 'Galicia' },
      { codigo: 13, nombre: 'Comunidad de Madrid', nombreCorto: 'C. Madrid' },
      { codigo: 14, nombre: 'Región de Murcia', nombreCorto: 'Murcia' },
      { codigo: 15, nombre: 'Comunidad Foral de Navarra', nombreCorto: 'Navarra' },
      { codigo: 16, nombre: 'País Vasco', nombreCorto: 'País Vasco' },
      { codigo: 17, nombre: 'La Rioja', nombreCorto: 'La Rioja' }
    ]
  }
};

export const MockLogisticsBlocksResponse: GeographicalLimitsResponse = {
  datos: {
    totalItemsCount: 8,
    items: [
      { codigo: 1, nombre: 'Bloque Logístico Norte', nombreCorto: 'BL Norte' },
      { codigo: 2, nombre: 'Bloque Logístico Sur', nombreCorto: 'BL Sur' },
      { codigo: 3, nombre: 'Bloque Logístico Este', nombreCorto: 'BL Este' },
      { codigo: 4, nombre: 'Bloque Logístico Centro', nombreCorto: 'BL Centro' },
      { codigo: 5, nombre: 'Bloque Logístico Noroeste', nombreCorto: 'BL Noroeste' },
      { codigo: 6, nombre: 'Bloque Logístico Levante', nombreCorto: 'BL Levante' },
      { codigo: 7, nombre: 'Bloque Logístico Andalucía', nombreCorto: 'BL Andalucía' },
      { codigo: 8, nombre: 'Bloque Logístico Cataluña', nombreCorto: 'BL Cataluña' }
    ]
  }
};

export const MockComercialZonesResponse: GeographicalLimitsResponse = {
  datos: {
    totalItemsCount: 15,
    items: [
      { codigo: 1, nombre: 'Zona Comercial Madrid Centro', nombreCorto: 'ZC Madrid Centro' },
      { codigo: 2, nombre: 'Zona Comercial Madrid Norte', nombreCorto: 'ZC Madrid Norte' },
      { codigo: 3, nombre: 'Zona Comercial Madrid Sur', nombreCorto: 'ZC Madrid Sur' },
      { codigo: 4, nombre: 'Zona Comercial Barcelona Centro', nombreCorto: 'ZC Barcelona Centro' },
      { codigo: 5, nombre: 'Zona Comercial Barcelona Norte', nombreCorto: 'ZC Barcelona Norte' },
      { codigo: 6, nombre: 'Zona Comercial Valencia', nombreCorto: 'ZC Valencia' },
      { codigo: 7, nombre: 'Zona Comercial Sevilla', nombreCorto: 'ZC Sevilla' },
      { codigo: 8, nombre: 'Zona Comercial Málaga', nombreCorto: 'ZC Málaga' },
      { codigo: 9, nombre: 'Zona Comercial Bilbao', nombreCorto: 'ZC Bilbao' },
      { codigo: 10, nombre: 'Zona Comercial Zaragoza', nombreCorto: 'ZC Zaragoza' },
      { codigo: 11, nombre: 'Zona Comercial Murcia', nombreCorto: 'ZC Murcia' },
      { codigo: 12, nombre: 'Zona Comercial Alicante', nombreCorto: 'ZC Alicante' },
      { codigo: 13, nombre: 'Zona Comercial Granada', nombreCorto: 'ZC Granada' },
      { codigo: 14, nombre: 'Zona Comercial Vigo', nombreCorto: 'ZC Vigo' },
      { codigo: 15, nombre: 'Zona Comercial A Coruña', nombreCorto: 'ZC A Coruña' }
    ]
  }
};

export const MockCentersResponse: GeographicalLimitsResponse = {
  datos: {
    totalItemsCount: 20,
    items: [
      { codigo: 1, nombre: 'Centro 001 - Madrid Alcalá', nombreCorto: 'C001 Madrid Alcalá' },
      { codigo: 2, nombre: 'Centro 002 - Madrid Arturo Soria', nombreCorto: 'C002 Madrid A.Soria' },
      { codigo: 3, nombre: 'Centro 003 - Madrid Gran Vía', nombreCorto: 'C003 Madrid Gran Vía' },
      { codigo: 4, nombre: 'Centro 004 - Barcelona Diagonal', nombreCorto: 'C004 Barcelona Diagonal' },
      { codigo: 5, nombre: 'Centro 005 - Barcelona Gràcia', nombreCorto: 'C005 Barcelona Gràcia' },
      { codigo: 6, nombre: 'Centro 006 - Valencia Colón', nombreCorto: 'C006 Valencia Colón' },
      { codigo: 7, nombre: 'Centro 007 - Valencia Avenida del Puerto', nombreCorto: 'C007 Valencia Puerto' },
      { codigo: 8, nombre: 'Centro 008 - Sevilla Nervión', nombreCorto: 'C008 Sevilla Nervión' },
      { codigo: 9, nombre: 'Centro 009 - Málaga Centro', nombreCorto: 'C009 Málaga Centro' },
      { codigo: 10, nombre: 'Centro 010 - Bilbao Gran Vía', nombreCorto: 'C010 Bilbao G.Vía' },
      { codigo: 11, nombre: 'Centro 011 - Zaragoza Tenor Fleta', nombreCorto: 'C011 Zaragoza T.Fleta' },
      { codigo: 12, nombre: 'Centro 012 - Murcia Gran Vía', nombreCorto: 'C012 Murcia G.Vía' },
      { codigo: 13, nombre: 'Centro 013 - Alicante Maisonnave', nombreCorto: 'C013 Alicante Maisonnave' },
      { codigo: 14, nombre: 'Centro 014 - Granada Camino de Ronda', nombreCorto: 'C014 Granada C.Ronda' },
      { codigo: 15, nombre: 'Centro 015 - Vigo Gran Vía', nombreCorto: 'C015 Vigo G.Vía' },
      { codigo: 16, nombre: 'Centro 016 - A Coruña Juan Flórez', nombreCorto: 'C016 Coruña J.Flórez' },
      { codigo: 17, nombre: 'Centro 017 - Madrid Príncipe de Vergara', nombreCorto: 'C017 Madrid P.Vergara' },
      { codigo: 18, nombre: 'Centro 018 - Barcelona Paseo de Gracia', nombreCorto: 'C018 Barcelona P.Gracia' },
      { codigo: 19, nombre: 'Centro 019 - Madrid Goya', nombreCorto: 'C019 Madrid Goya' },
      { codigo: 20, nombre: 'Centro 020 - Sevilla San Jacinto', nombreCorto: 'C020 Sevilla S.Jacinto' }
    ]
  }
};
