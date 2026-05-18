# Sistema de Mocks para Planogramas

Este documento describe el sistema completo de mocks implementado para la aplicación de planogramas de Mercadona.

## 📋 Descripción General

El sistema de mocks permite ejecutar la aplicación de planogramas sin necesidad de un backend real. Todos los endpoints de la API están mockeados con datos dummy realistas que permiten probar el flujo completo de creación, edición y gestión de planogramas.

## 🔧 Configuración

### Activación de Mocks

Los mocks se activan automáticamente en modo desarrollo (`isDevMode()`). El interceptor `MocksInterceptor` está configurado en `core.module.ts`:

```typescript
{ provide: HTTP_INTERCEPTORS, useClass: MocksInterceptor, multi: true }
```

### Estructura de Archivos

```
src/app/api/mocks/test/
├── mock-geographies.ts              # Mocks de geografías (provincias, comunidades, etc.)
├── mock-product-details.ts          # Mocks de detalles de productos e imágenes
├── mock-planogram-operations.ts     # Mocks de operaciones de planogramas
├── mock-families-anchor.ts          # Mocks de familias ancla
├── mock-tallas.ts                   # Mocks de tallas (existente)
├── mock-tornillos-familias.ts       # Mocks de productos/tornillos (existente)
├── mocks-familias.ts                # Mocks de familias (existente)
├── mocks-planagramas.ts             # Mocks de listado de planogramas (existente)
└── mocks-planogrma.ts               # Mock de planograma individual (existente)
```

## 🎯 Endpoints Mockeados

### Planogramas

| Endpoint              | Método | Descripción             | Archivo Mock                   |
| --------------------- | ------ | ----------------------- | ------------------------------ |
| `/planogramasSummary` | POST   | Listado de planogramas  | `mocks-planagramas.ts`         |
| `/planograma/{id}`    | GET    | Consulta de planograma  | `mocks-planogrma.ts`           |
| `/guardar`            | POST   | Guardar planograma      | `mock-planogram-operations.ts` |
| `/publicar/{id}`      | POST   | Publicar planograma     | `mock-planogram-operations.ts` |
| `/despublicar/{id}`   | PUT    | Despublicar planograma  | `mock-planogram-operations.ts` |
| `/restaurar/{id}`     | PUT    | Restaurar planograma    | `mock-planogram-operations.ts` |
| `/planograma/{id}`    | DELETE | Eliminar planograma     | `mock-planogram-operations.ts` |
| `/refrescar`          | PUT    | Refrescar planograma    | `mock-planogram-operations.ts` |
| `/versiones/{id}`     | GET    | Versiones de planograma | `mocks-planagramas.ts`         |
| `/tipos`              | GET    | Tipos de conversión     | `mocks-planagramas.ts`         |

### Estructuras y Módulos

| Endpoint         | Método | Descripción              | Archivo Mock        |
| ---------------- | ------ | ------------------------ | ------------------- |
| `/estructuras`   | GET    | Listado de estructuras   | `mocks-familias.ts` |
| `/tallasSummary` | GET    | Listado de tallas        | `mock-tallas.ts`    |
| `/modulos`       | POST   | Resumen de módulos/racks | Config de racks     |

### Familias

| Endpoint                    | Método | Descripción           | Archivo Mock                    |
| --------------------------- | ------ | --------------------- | ------------------------------- |
| `/familias`                 | POST   | Listado de familias   | `mocks-familias.ts`             |
| `/familias/ancla/{id}`      | GET    | Familias ancla        | `mock-families-anchor.ts`       |
| `/familias/ancla`           | POST   | Guardar familia ancla | `mock-families-anchor.ts`       |
| `/familias/ancla/indicador` | POST   | Verificar ancla (UTD) | `mock-families-check-anchor.ts` |

### Productos (Tornillos)

| Endpoint               | Método | Descripción          | Archivo Mock                 |
| ---------------------- | ------ | -------------------- | ---------------------------- |
| `/tornillosFamilias`   | POST   | Listado de productos | `mock-tornillos-familias.ts` |
| `/tornillos`           | POST   | Productos por IDs    | `mock-tornillos-familias.ts` |
| `/informacionTornillo` | POST   | Detalle de producto  | `mock-product-details.ts`    |
| `/imagenTornillo/{id}` | GET    | Imagen de producto   | `mocks-familias.ts`          |
| `/product-images`      | GET    | IDs de imágenes UCML | `mock-product-details.ts`    |

### Geografías

| Endpoint                 | Método | Descripción           | Archivo Mock          |
| ------------------------ | ------ | --------------------- | --------------------- |
| `/comunidades-autonomas` | POST   | Comunidades autónomas | `mock-geographies.ts` |
| `/provincias`            | POST   | Provincias            | `mock-geographies.ts` |
| `/bloques-logisticos`    | POST   | Bloques logísticos    | `mock-geographies.ts` |
| `/zonas-comerciales`     | POST   | Zonas comerciales     | `mock-geographies.ts` |
| `/centros`               | POST   | Centros               | `mock-geographies.ts` |

## 🚀 Flujo de Creación de Planograma

El sistema de mocks soporta el flujo completo de creación de planogramas:

### 1. Inicio

- **Selección de Estructura**: Mock de estructuras (RET, NO RET, PT)
- **Listado de Familias**: Mock con 377 familias de diferentes categorías

### 2. Configuración Inicial

- **Selección de Familias**: Familias disponibles por estructura
- **Verificación de Ancla**: Respuesta automática (anclaCalculada: true)
- **Número de Módulos**: Configuración libre

### 3. Configuración Geográfica

- **Comunidades Autónomas**: 17 comunidades mockeadas
- **Provincias**: 50 provincias españolas
- **Bloques Logísticos**: 8 bloques diferentes
- **Zonas Comerciales**: 15 zonas comerciales
- **Centros**: 20 centros de ejemplo

### 4. Configuración de Módulos

- **Tipos de Rack**: Múltiples tipos disponibles
- **Tallas**: 490 tallas diferentes mockeadas
- **Configuraciones**: Bases, paletas, soportes

### 5. Asignación de Productos

- **Búsqueda de Productos**: 182 productos dummy disponibles
- **Detalle de Productos**: Dimensiones y variables logísticas
- **Imágenes**: Mock de imágenes base64

### 6. Guardado y Publicación

- **Guardar Borrador**: Genera código y versión automáticamente
- **Publicar**: Cambia estado a publicado
- **Versiones**: Sistema de versionado completo

## 💡 Características Avanzadas

### Respuestas Dinámicas

El interceptor soporta respuestas dinámicas que se generan basadas en el contenido de la petición:

- **Guardar Planograma**: Devuelve el planograma con el código generado
- **Operaciones con ID**: Extrae el ID de la URL y lo incluye en la respuesta
- **Detalle de Producto**: Busca el producto específico o devuelve uno genérico

### Logging

Todas las peticiones mockeadas se registran en la consola en modo debug:

```
[MOCK] POST /cets/restful/planogramas/v1.0/guardar {...}
```

### Delay Simulado

Las respuestas tienen un delay de 300ms para simular latencia de red real:

```typescript
.pipe(delay(300))
```

## 📝 Datos de Ejemplo

### Estructuras Disponibles

- **ESPAÑA RET** (código: 2)
- **ESPAÑA NO RET** (código: 0)
- **PORTUGAL** (código: 1)

### Familias de Ejemplo

- Accesorios Cabello (20064)
- Aceites y Vinagres (20002)
- Aceitunas y Encurtidos (20003)
- Afeitado (20058)
- Isla Helados (321) - MMFF

### Productos de Ejemplo

- PEQUE 2 CONTINUACIÓN (9004)
- FRUTA VARIADA 4X130 (9018)
- JUNIOR CEREALES (9031)
- PEQUES 3 CRECIMIENTO (9049)

### Geografías de Ejemplo

- Comunidades: Andalucía, Madrid, Cataluña, Valencia, etc.
- Provincias: Todas las provincias españolas
- Centros: 20 centros distribuidos por España

## 🔍 Testing

Para probar el sistema de mocks:

1. **Iniciar en modo desarrollo**:

   ```bash
   npm start
   ```

2. **Verificar mocks activos**: Buscar en consola logs con prefijo `[MOCK]`

3. **Flujo de creación**:
   - Acceder a lista de planogramas
   - Crear nuevo planograma
   - Seleccionar familias
   - Configurar geografía
   - Añadir módulos
   - Guardar planograma

## 🛠️ Extensión del Sistema

### Añadir Nuevo Endpoint

1. Crear archivo de mock en `src/app/api/mocks/test/`:

   ```typescript
   export const MockNuevoEndpoint = { ... };
   ```

2. Importar en `mocks.interceptor.ts`:

   ```typescript
   import { MockNuevoEndpoint } from 'app/api/mocks/test/mock-nuevo';
   ```

3. Añadir al array de endpoints:
   ```typescript
   {
     url: ENDPOINT.nuevoEndpoint,
     method: 'POST',
     response: MockNuevoEndpoint
   }
   ```

### Añadir Respuesta Dinámica

1. Marcar endpoint como dinámico:

   ```typescript
   {
     url: ENDPOINT.miEndpoint,
     method: 'POST',
     response: MockDefault,
     isDynamic: true
   }
   ```

2. Añadir lógica en método `getResponse`:
   ```typescript
   case ENDPOINT.miEndpoint:
     response = generarRespuesta(request.body);
     break;
   ```

## 📚 Referencias

- **Interceptor Principal**: `src/app/core/interceptor/mocks.interceptor.ts`
- **Endpoints**: `src/app/core/config/endpoints.ts`
- **Modelos**: `src/app/api/models/`
- **Servicios API**: `src/app/api/services/`

## ⚠️ Notas Importantes

1. Los mocks solo se activan en modo desarrollo (`isDevMode()`)
2. Los IDs generados son ficticios y se resetean con cada recarga
3. No hay persistencia de datos entre recargas
4. Las imágenes de productos son placeholders de 1x1 pixel
5. Los datos de familias y productos son representativos pero no reales

## ✅ Estado Actual

- ✅ Listado de planogramas
- ✅ Consulta de planograma individual
- ✅ Creación de nuevo planograma
- ✅ Guardado y edición
- ✅ Publicación/Despublicación
- ✅ Gestión de versiones
- ✅ Selección de geografías completa
- ✅ Gestión de familias y anclas
- ✅ Catálogo de productos completo
- ✅ Configuración de módulos y racks
- ✅ Sistema de tallas

## 🎉 Conclusión

El sistema de mocks está completamente funcional y permite trabajar con la aplicación de planogramas sin necesidad de backend. Todos los flujos principales están cubiertos con datos realistas que facilitan el desarrollo y testing.
