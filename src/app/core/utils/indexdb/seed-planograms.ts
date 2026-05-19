import { PlanogramIndexDbService } from '@app/core/service/planogram-indexdb.service';

// Seed helper para poblar IndexDB con datos tipo mock.
// Se ejecuta desde consola (debug).
//
// NOTA: Este seed asume que el payload guardado en IndexDB es compatible con el modelo `Planograma`.

export function seedPlanogramsFromMock(planogramIndexDbService: PlanogramIndexDbService): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mkFamilia = (f: any) => f;

  // Ejemplo mínimo para que el listado filtre:
  // - estado: 'B'
  // - familia: codigoFamilia 15, versionFamilia 15, codigoEstructura 15, esFamiliaBorrada=true
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const planA: any = {
    action: 'EDIT',
    codigo: 1,
    version: 1,
    estado: 'B',
    esOchoAsterisco: false,
    numeroModulos: 9,
    descripcion: '',
    codigoTalla: null,
    codigoVersionParrilla: null,
    geografia:
      'Comunidades Autónomas de: Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura',
    comentarios: [],
    tipo: { codigo: 1, descripcion: '' },
    familias: [
      mkFamilia({
        codigoFamilia: 15,
        versionFamilia: 15,
        descripcionFamilia: 'Plásticos Limpieza, Palos y Escobas',
        esFamiliaBorrada: true,
        esFamiliaMMFF: true,
        codigoImagenFamilia: 15,
        estructura: {
          codigoEstructura: 15,
          numOrdenEstructura: 2,
          descripcionEstructura: 'ESPAÑA RET',
          descripcionCortaEstructura: 'RET',
          localeEstructura: 'es_ES'
        }
      })
    ],
    reglas: [],
    modulos: []
  };

  const list = [planA];

  return Promise.all(
    list.map((p) => {
      const id = String(p.codigo ?? 'local-planogram');
      return planogramIndexDbService.update(p, id);
    })
  ).then(() => undefined);
}

// =============================================================
// Bootstrap debug para ejecutar desde consola
// =============================================================

declare global {
  interface Window {
    __seedPlanograms?: () => Promise<void>;
  }
}

export function exposeSeedToWindow(planogramIndexDbService: PlanogramIndexDbService) {
  window.__seedPlanograms = async () => {
    // borrado previo: recreamos por “delete + insert” usando keys actuales
    const all = await planogramIndexDbService.getAll();
    await Promise.all(all.map((e) => planogramIndexDbService.delete(String(e.id))));

    await seedPlanogramsFromMock(planogramIndexDbService);
  };
}
