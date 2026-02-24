# Arquitectura del Proyecto

Este proyecto sigue las mejores prácticas de React Native según las reglas de Vercel React Native Skills.

## Estructura de Carpetas

```
app-piberio-front/
├── app/                    # Expo Router - File-based routing
│   ├── _layout.tsx         # Root layout con providers
│   └── index.tsx           # Página inicial
│
├── src/
│   └── modules/
│       └── shared/         # Código compartido entre módulos
│           ├── components/ # Componentes compartidos
│           ├── hooks/      # Hooks compartidos
│           ├── models/     # Tipos, interfaces, modelos de datos
│           ├── pages/     # Páginas compartidas
│           └── utils/     # Utilidades compartidas
│
├── assets/                 # Recursos estáticos
├── global.css             # Estilos globales (Uniwind)
└── ...
```

## Módulos

Cada módulo seguirá la misma estructura que `shared`:

```
src/modules/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── models/
│   ├── pages/
│   └── utils/
│
└── [module-name]/
    ├── components/
    ├── hooks/
    ├── models/
    └── pages/
```

## Convenciones

### Importaciones

Seguir la regla `imports-design-system-folder`:
- ✅ Importar desde `src/modules/shared` o `src/modules/[module]`
- ❌ No importar directamente desde subcarpetas

```tsx
// ✅ Correcto
import { Button } from '@/modules/shared';
import { useAuth } from '@/modules/auth';

// ❌ Incorrecto
import { Button } from '@/modules/shared/components/button';
```

### Componentes

- Usar `Pressable` en lugar de `TouchableOpacity` (regla `ui-pressable`)
- Usar `expo-image` para todas las imágenes (regla `ui-expo-image`)
- Usar `StyleSheet.create` o `className` con Uniwind (regla `ui-styling`)

### Listas

- Usar `LegendList` o `FlashList` para cualquier lista (regla `list-performance-virtualize`)
- Pasar primitivos a los items, no objetos inline (regla `list-performance-inline-objects`)
- Memoizar componentes de items (regla `list-performance-item-memo`)

### Animaciones

- Animar solo `transform` y `opacity` (regla `animation-gpu-properties`)
- Usar `useDerivedValue` para valores derivados (regla `animation-derived-value`)
- Usar `GestureDetector` para estados de press animados (regla `animation-gesture-detector-press`)

### Navegación

- Usar navegadores nativos (regla `navigation-native-navigators`)
- Expo Router usa `@react-navigation/native-stack` por defecto

## Configuración

- **Routing**: Expo Router (file-based routing en `app/`)
- **Styling**: Uniwind (Tailwind CSS para React Native)
- **UI Components**: HeroUI Native
- **Animations**: React Native Reanimated
- **Gestures**: React Native Gesture Handler

## Referencias

- [React Native Skills Rules](https://github.com/vercel/react-native-skills)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [Uniwind Documentation](https://docs.uniwind.dev/)
