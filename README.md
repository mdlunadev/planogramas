# Gestor de Planogramas

Aplicación web Angular para la gestión visual de planogramas, con flujos orientados a:

- Listar planogramas con filtros por estructura, familia, módulos y estado.
- Crear y editar planogramas mediante asistente y editor visual.
- Gestionar cambios de ancla en familias.

La ruta de entrada redirige al módulo de planogramas y la aplicación trabaja con una combinación de datos locales (IndexedDB) y servicios API para operaciones específicas.

## Qué hace la aplicación

### 1) Gestión de planogramas

- Búsqueda y filtrado avanzado.
- Visualización en tabla o tarjetas.
- Acciones de edición, duplicado y gestión de estado.

### 2) Creación y edición visual

- Asistente paso a paso para configurar un planograma.
- Editor visual con interacciones de drag and drop.
- Configuración de módulos, soportes, productos y parámetros de diseño.

### 3) Cambio de ancla

- Flujo específico para actualizar periodos y contexto de familias ancla.

## Stack técnico

- Angular 12
- TypeScript
- NgRx (estado global)
- SCSS
- Service Worker (PWA)
- Karma + Jasmine (tests)
- ESLint + Prettier

## Requisitos

- Node.js `12.16.3`
- npm `6.14.4`

## Arranque rápido

```bash
npm install
npm run start
```

App local: [http://localhost:4200](http://localhost:4200)

## Scripts más usados

### Desarrollo

```bash
npm run start        # Desarrollo
npm run start:dev    # Configuración development
npm run start:itg    # Configuración integration
npm run start:pre    # Configuración preproduction
npm run start:pro    # Configuración production
npm run start:hmr    # Hot Module Replacement
```

### Build

```bash
npm run build        # Build estándar
npm run build:pre    # Build preproduction
npm run build:itg    # Build integration
npm run build:pro    # Build con sourcemap + stats
```

### Calidad y pruebas

```bash
npm run lint         # Lint
npm run lint:fix     # Lint + auto-fix
npm run test         # Unit tests (Chrome)
npm run test:safari  # Unit tests (Safari)
npm run test:coverage
npm run test:ci      # Unit tests CI
npm run e2e          # End-to-end
npm run audit        # Auditoría de dependencias
```

### Documentación y análisis

```bash
npm run build:doc              # Genera documentación técnica
npm run start:doc              # Sirve documentación local
npm run analyze:source-map     # Análisis por sourcemap
npm run analyze:webpack-bundle # Análisis de bundles
```

### API

```bash
npm run build:api  # Genera cliente/servicios desde swagger
```

## Estructura principal

```text
src/
	app/
		core/                  # Infraestructura, guards, interceptores, store, utilidades
		pages/
			planograms/          # Listado, alta/edición visual y servicios de dominio
			cash-register/       # Segundo dominio funcional
	assets/
	environments/
	scss/
swagger/
docs/
```

## Internacionalización

Idiomas disponibles:

- Español (`es`)
- Portugués (`pt`)

## PWA

La aplicación registra Service Worker para mejorar tiempos de carga y soporte de caché en escenarios compatibles.

## Notas de desarrollo

- El dominio de planogramas contiene la mayor parte de la lógica funcional.
- Parte de los flujos utiliza persistencia local para acelerar carga y edición.
- Para cambios de contrato API, actualizar [swagger/openapi-spec.yaml](swagger/openapi-spec.yaml) y regenerar con `npm run build:api`.
