import { PlanogramaGenericResponse, PlanogramaResponse } from 'app/api/models/planograms.interface';

// Mock para guardar planograma - devuelve el código y versión del planograma guardado
export const MockSavePlanogramResponse: PlanogramaResponse = {
  datos: {
    codigo: 1001,
    version: 1,
    estado: 'B', // Borrador
    esOchoAsterisco: false,
    numeroModulos: 0,
    descripcion: 'Planograma Guardado',
    codigoTalla: null,
    codigoVersionParrilla: null,
    geografia: 'Todas las Comunidades Autónomas',
    comentarios: null,
    tipo: {
      codigo: 1,
      descripcion: 'Normal'
    },
    familias: [],
    reglas: [],
    modulos: []
  }
};

// Mock para publicar planograma
export const MockPublishPlanogramResponse: PlanogramaGenericResponse = {
  datos: {
    codigo: 1001,
    version: 1
  }
};

// Mock para despublicar planograma
export const MockUnpublishPlanogramResponse: PlanogramaGenericResponse = {
  datos: {
    codigo: 1001,
    version: 1
  }
};

// Mock para restaurar planograma
export const MockRestorePlanogramResponse: PlanogramaGenericResponse = {
  datos: {
    codigo: 1001,
    version: 1
  }
};

// Mock para eliminar planograma
export const MockDeletePlanogramResponse: PlanogramaGenericResponse = {
  datos: {
    codigo: 1001,
    version: 1
  }
};

// Mock para refrescar planograma
export const MockRefreshPlanogramResponse: PlanogramaResponse = {
  datos: {
    codigo: 1001,
    version: 2,
    estado: 'B',
    esOchoAsterisco: false,
    numeroModulos: 0,
    descripcion: 'Planograma Refrescado',
    codigoTalla: null,
    codigoVersionParrilla: null,
    geografia: 'Todas las Comunidades Autónomas',
    comentarios: null,
    tipo: {
      codigo: 1,
      descripcion: 'Normal'
    },
    familias: [],
    reglas: [],
    modulos: []
  }
};

// Función helper para generar respuestas dinámicas basadas en el request
export const generateSavePlanogramResponse = (requestBody: any): PlanogramaResponse => {
  const codigo = requestBody?.codigo || Math.floor(Math.random() * 10000) + 1000;
  const version = requestBody?.version ? requestBody.version + 1 : 1;

  return {
    datos: {
      codigo: codigo,
      version: version,
      estado: requestBody?.estado || 'B',
      esOchoAsterisco: requestBody?.esOchoAsterisco || false,
      numeroModulos: requestBody?.numeroModulos || 0,
      descripcion: requestBody?.descripcion || 'Planograma Guardado',
      codigoTalla: requestBody?.codigoTalla || null,
      codigoVersionParrilla: requestBody?.codigoVersionParrilla || null,
      geografia: requestBody?.geografia || 'Todas las Comunidades Autónomas',
      comentarios: requestBody?.comentarios || null,
      tipo: requestBody?.tipo || {
        codigo: 1,
        descripcion: 'Normal'
      },
      familias: requestBody?.familias || [],
      reglas: requestBody?.reglas || [],
      modulos: requestBody?.modulos || []
    }
  };
};

// Función helper para generar respuestas de operaciones genéricas
export const generateGenericPlanogramResponse = (codigo: number, version: number = 1): PlanogramaGenericResponse => {
  return {
    datos: {
      codigo: codigo,
      version: version
    }
  };
};
