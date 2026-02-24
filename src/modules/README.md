# Módulos

Esta carpeta contiene todos los módulos de la aplicación. Cada módulo sigue una estructura consistente.

## Estructura de un Módulo

```
[module-name]/
├── components/    # Componentes específicos del módulo
├── hooks/         # Hooks específicos del módulo
├── models/         # Tipos, interfaces, modelos de datos
├── pages/         # Páginas del módulo
└── index.ts       # Exportaciones centralizadas
```

## Módulo Shared

El módulo `shared` contiene código compartido entre todos los módulos:
- **components/**: Componentes reutilizables
- **hooks/**: Hooks reutilizables
- **models/**: Tipos y modelos compartidos
- **pages/**: Páginas compartidas (login, error, etc.)
- **utils/**: Utilidades y funciones helper

## Crear un Nuevo Módulo

1. Crear la carpeta del módulo en `src/modules/[module-name]/`
2. Crear las subcarpetas: `components/`, `hooks/`, `models/`, `pages/`
3. Crear `index.ts` en cada subcarpeta y en la raíz del módulo
4. Seguir las convenciones de importación desde `@/modules/[module-name]`

## Ejemplo

```tsx
// ✅ Correcto - Importar desde el módulo
import { ExampleItem } from '@/modules/example';
import { Button } from '@/modules/shared';

// ❌ Incorrecto - Importar desde subcarpetas
import { ExampleItem } from '@/modules/example/models';
```
