# Shared Hooks

Hooks compartidos entre módulos.

## Convenciones

- Minimizar suscripciones de estado (regla `react-state-minimize`)
- Usar patrón dispatcher para callbacks (regla `react-state-dispatcher`)
- Usar fallback state en lugar de initialState (regla `react-state-fallback`)

## Ejemplo

```tsx
import { useState } from 'react';

export function useToggle(fallbackValue: boolean) {
  const [_value, setValue] = useState<boolean | undefined>(undefined);
  const value = _value ?? fallbackValue;
  
  return [value, setValue] as const;
}
```
