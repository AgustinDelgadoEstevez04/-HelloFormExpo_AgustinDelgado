# 👋 Saludador Expo

Una aplicación móvil sencilla desarrollada con Expo y React Native en TypeScript que permite al usuario introducir su nombre y recibir un saludo.

## 📱 ¿Qué hace la app?

La aplicación "Saludador Expo" permite:
- Introducir un nombre en un campo de texto
- Validar que el campo no esté vacío
- Mostrar un mensaje de saludo personalizado
- Mostrar un mensaje de error si no se introduce ningún nombre

## 🚀 Cómo ejecutar el proyecto

### Prerequisitos

- Node.js (versión LTS)
- Android Studio con un emulador configurado
- Expo Go (opcional, para dispositivo físico)

### Instalación

1. Clona el repositorio o descarga los archivos del proyecto

2. Navega a la carpeta del proyecto:
```bash
cd HelloFormExpo
```

3. Instala las dependencias:
```bash
npm install
```

### Ejecución

4. Inicia el proyecto:
```bash
npm start
```

5. Para abrir en Android:
    - Presiona `a` en la terminal (si tienes un emulador corriendo)
    - O escanea el código QR con Expo Go en tu dispositivo físico

## 🛠️ Tecnologías utilizadas

- **Expo** - Framework para React Native
- **React Native** - Desarrollo móvil multiplataforma
- **TypeScript** - Tipado estático
- **React Hooks** - useState para manejo de estado
- **StyleSheet** - Estilos nativos de React Native

## 📊 Comparación: Android Clásico / Jetpack Compose vs Expo

### Android Clásico (XML + Java/Kotlin)
**Ventajas:**
- Control total sobre el sistema operativo Android
- Acceso directo a todas las APIs nativas
- Mayor rendimiento en aplicaciones complejas

**Desventajas:**
- Curva de aprendizaje demasiado grande ("te quedas calvo")
- Desarrollo más lento
- Solo para Android (no multiplataforma)

### Jetpack Compose
**Ventajas:**
- Menos código que XML
- Mejor integración con Kotlin

**Desventajas:**
- Solo para Android
- Requiere conocimientos de Kotlin

### Expo / React Native
**Ventajas:**
- Desarrollo rápido
-Mayor cantidad de recursos en internet o al menos mas sencillos.

**Desventajas:**
- Menor rendimiento en apps muy complejas
- Algunas funcionalidades nativas requieren módulos adicionales
- Tamaño de la app puede ser mayor

### Mi experiencia personal

Para este proyecto, Expo resultó mucho más sencillo porque:
No necesité configurar Gradle ni lidiar con versiones de SDK.

La configuracion del proyecto se me hizo menos tediosa


## 📂 Estructura del proyecto

```
HelloFormExpo/
├── App.tsx              # Componente principal
├── app.json             # Configuración de Expo
├── package.json         # Dependencias
├── tsconfig.json        # Configuración TypeScript
└── README.md           # Este archivo
```

## 👨‍💻 Autor

Agustin Delgado Estevez
