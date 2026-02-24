# App Piberio Front

Proyecto React Native con Expo y HeroUI Native.

## Instalación

Las dependencias ya están instaladas. Si necesitas reinstalar:

```bash
npm install
```

## Configuración

El proyecto está configurado con:
- **HeroUI Native** - Biblioteca de componentes UI
- **Uniwind** - Tailwind CSS para React Native
- **React Native Reanimated** - Animaciones
- **React Native Gesture Handler** - Manejo de gestos

## Estructura

- `App.tsx` - Componente principal con Provider configurado
- `global.css` - Estilos globales con imports de HeroUI Native
- `tailwind.config.js` - Configuración de Tailwind CSS
- `babel.config.js` - Configuración de Babel con plugins necesarios

## Ejecutar el proyecto

```bash
# Iniciar el servidor de desarrollo
npm start

# Ejecutar en Android
npm run android

# Ejecutar en iOS (requiere macOS)
npm run ios

# Ejecutar en web
npm run web
```

## Componentes HeroUI Native

El proyecto está listo para usar componentes de HeroUI Native. Ejemplo:

```tsx
import { Button } from 'heroui-native';

<Button onPress={() => console.log('Pressed!')}>
  Get Started
</Button>
```

Para más información, consulta la [documentación de HeroUI Native](https://v3.heroui.com/docs/native/getting-started/quick-start).
