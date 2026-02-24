# Shared Components

Componentes reutilizables compartidos entre módulos.

## Convenciones

- Usar `Pressable` en lugar de `TouchableOpacity` (regla `ui-pressable`)
- Usar `expo-image` para todas las imágenes (regla `ui-expo-image`)
- Usar `className` con Uniwind o `StyleSheet.create` (regla `ui-styling`)
- Usar componentes compuestos en lugar de children polimórficos (regla `design-system-compound-components`)

## Ejemplo

```tsx
import { Pressable, Text } from 'react-native';

export function Button({ children }: { children: React.ReactNode }) {
  return <Pressable>{children}</Pressable>;
}

export function ButtonText({ children }: { children: React.ReactNode }) {
  return <Text>{children}</Text>;
}
```
