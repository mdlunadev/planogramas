# 🚀 Guía Rápida - Sistema de Mocks Planogramas

## ✅ Instalación Completada

Se ha implementado un sistema completo de mocks para la aplicación de planogramas. Ahora puedes trabajar con la aplicación sin necesidad de backend.

## 🎯 ¿Qué se ha implementado?

### ✨ Mocks Creados

1. **Geografías** (`mock-geographies.ts`)

   - 17 Comunidades Autónomas
   - 50 Provincias españolas
   - 8 Bloques Logísticos
   - 15 Zonas Comerciales
   - 20 Centros distribuidos

2. **Productos** (`mock-product-details.ts`)

   - 182 productos con datos realistas
   - Detalles de productos (dimensiones, variables logísticas)
   - Imágenes mock

3. **Operaciones de Planograma** (`mock-planogram-operations.ts`)

   - Guardar planograma
   - Publicar/Despublicar
   - Eliminar
   - Restaurar
   - Refrescar

4. **Familias Ancla** (`mock-families-anchor.ts`)
   - Listado de familias ancla
   - Operaciones de guardado

### 🔄 Interceptor Actualizado

El `MocksInterceptor` ahora maneja **35+ endpoints** con:

- Respuestas estáticas para consultas
- Respuestas dinámicas para operaciones CRUD
- Logging completo de peticiones
- Simulación de latencia (300ms)

## 🏃 Cómo Usar

### 1. Iniciar la Aplicación

```bash
npm start
```

La aplicación arrancará en modo desarrollo con mocks activados automáticamente.

### 2. Verificar que los Mocks Están Activos

Abre la consola del navegador y busca logs con el prefijo `[MOCK]`:

```
[MOCK] POST /cets/restful/planogramas/v1.0/planogramasSummary {...}
[MOCK] GET /cets/restful/planogramas/v1.0/estructuras {...}
```

### 3. Flujo de Creación de Planograma

#### Paso 1: Acceder a Planogramas

- Navega a la sección de planogramas
- Verás el listado mock con diferentes estados (borrador, publicado, etc.)

#### Paso 2: Crear Nuevo Planograma

- Click en "Crear Planograma"
- Selecciona estructura: **ESPAÑA RET**, **NO RET**, o **PORTUGAL**

#### Paso 3: Seleccionar Familias

- Elige entre 377 familias disponibles
- Ejemplos disponibles:
  - Aceites y Vinagres (20002)
  - Aceitunas y Encurtidos (20003)
  - Isla Helados (321)

#### Paso 4: Configurar Geografía

- **Inclusiones**: Selecciona comunidades, provincias, zonas o centros
- **Exclusiones**: Define excepciones geográficas
- Todas las opciones tienen datos mock disponibles

#### Paso 5: Configurar Módulos

- Selecciona número de módulos
- Elige tipo de rack
- Configura tallas (490 disponibles)

#### Paso 6: Asignar Productos

- Busca productos entre 182 disponibles
- Arrastra y suelta en las baldas
- Los detalles de cada producto están mockeados

#### Paso 7: Guardar

- **Guardar como Borrador**: Se generará un código automático (ej: 1001)
- **Publicar**: Cambia el estado a publicado
- **Ver Versiones**: Sistema de versionado completo

## 📊 Datos de Prueba Disponibles

### Estructuras

```
ESPAÑA RET (código: 2)
ESPAÑA NO RET (código: 0)
PORTUGAL (código: 1)
```

### Familias Populares

```
20002 - Aceites y Vinagres
20003 - Aceitunas y Encurtidos
20058 - Afeitado
20064 - Accesorios Cabello
321   - Isla Helados (MMFF)
```

### Productos Ejemplo

```
9004 - PEQUE 2 CONTINUACIÓN
9018 - FRUTA VARIADA 4X130
9031 - JUNIOR CEREALES
9049 - PEQUES 3 CRECIMIENTO
```

### Geografías

```
Comunidades: Andalucía, Madrid, Cataluña, Valencia, Galicia...
Centros: C001-C020 distribuidos por toda España
```

## 🔍 Debug y Troubleshooting

### Ver Peticiones Interceptadas

Abre DevTools → Console y filtra por `[MOCK]`:

```javascript
// En la consola del navegador
// Verás logs como:
[MOCK INTERCEPTED] POST api-dev-base-path/cets/restful/planogramas/v1.0/guardar
[MOCK] POST /cets/restful/planogramas/v1.0/guardar { datos: {...} }
[MOCK] GET /cets/restful/planogramas/v1.0/planograma/1001 { datos: {...} }
```

### Problema: Modal "Se están calculando las UTD..."

Si durante la creación de un planograma aparece el modal:
**"Se están calculando las UTD de las familias del Planograma. Inténtelo de nuevo en unos instantes."**

**Causa**: El endpoint `/familias/ancla/indicador` (POST) no está siendo interceptado.

**Diagnóstico**:

1. Abre DevTools → Console
2. Busca el log: `[MOCK INTERCEPTED] POST ...familias/ancla/indicador`
3. Verifica que la respuesta contenga:
   ```json
   {
     "datos": {
       "anclaCalculada": true,
       "anclaDistinta": false
     }
   }
   ```

**Solución**:

- Si NO ves el log `[MOCK INTERCEPTED]`:
  - ✅ Verifica que estés en modo desarrollo: `ng serve` (NO `--prod`)
  - ✅ Recarga la página con Ctrl+Shift+R (borrar caché)
  - ✅ Verifica que `MocksInterceptor` esté en `core.module.ts`
- Si ves el log pero el modal aparece igual:
  - ✅ Verifica que la respuesta tenga `anclaCalculada: true`
  - ✅ Revisa el archivo `mock-families-check-anchor.ts`

### Si los Mocks No Se Activan

1. **Verifica modo desarrollo**:

   ```bash
   # Asegúrate de estar en modo dev
   npm start
   # NO en producción
   npm run build
   ```

2. **Revisa la consola** en busca de errores en `mocks.interceptor.ts`

3. **Verifica imports** en `core.module.ts`:
   ```typescript
   { provide: HTTP_INTERCEPTORS, useClass: MocksInterceptor, multi: true }
   ```

### Personalizar Respuestas

Para modificar los datos mock, edita los archivos en:

```
src/app/api/mocks/test/
```

Ejemplo - Añadir nueva familia:

```typescript
// En mocks-familias.ts
{
  clave: 999,
  codigoFamilia: 99999,
  descripcionFamilia: "Mi Nueva Familia",
  // ... más propiedades
}
```

## 📝 Operaciones Disponibles

| Operación             | Estado Mock | Descripción                           |
| --------------------- | ----------- | ------------------------------------- |
| ✅ Listar Planogramas | Completo    | Ver todos los planogramas con filtros |
| ✅ Ver Detalle        | Completo    | Consultar planograma específico       |
| ✅ Crear Nuevo        | Completo    | Flujo completo de creación            |
| ✅ Editar             | Completo    | Modificar planograma existente        |
| ✅ Guardar            | Completo    | Guarda con ID generado automático     |
| ✅ Publicar           | Completo    | Cambia estado a publicado             |
| ✅ Despublicar        | Completo    | Revierte publicación                  |
| ✅ Eliminar           | Completo    | Marca como eliminado                  |
| ✅ Restaurar          | Completo    | Recupera eliminados                   |
| ✅ Versiones          | Completo    | Historial de versiones                |
| ✅ Buscar Productos   | Completo    | 182 productos disponibles             |
| ✅ Geografías         | Completo    | Todas las opciones geográficas        |
| ✅ Familias Ancla     | Completo    | Gestión de anclas                     |

## ⚠️ Limitaciones Conocidas

1. **No hay persistencia**: Los datos se pierden al recargar la página
2. **IDs generados**: Son aleatorios y no se guardan
3. **Imágenes**: Son placeholders de 1x1 pixel
4. **Sin validaciones complejas**: Solo validaciones básicas del frontend

## 🎨 Próximos Pasos

Ahora puedes:

1. **Desarrollar nuevas funcionalidades** sin depender del backend
2. **Probar el flujo completo** de creación de planogramas
3. **Hacer demos** con datos realistas
4. **Ejecutar tests E2E** contra los mocks
5. **Desarrollar la UI** con datos coherentes

## 📚 Documentación Completa

Para más detalles técnicos, consulta: [MOCKS_README.md](./MOCKS_README.md)

## 💡 Tips

- Los mocks solo se activan en `isDevMode()`
- Delay de red simulado: 300ms
- Todos los endpoints están documentados en `ENDPOINT` config
- Respuestas dinámicas para operaciones CRUD
- Logging completo para debugging

---

**¡Listo para empezar!** 🚀

Cualquier duda, revisa los logs en consola o consulta la documentación completa.
