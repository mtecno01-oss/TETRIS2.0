# Cyber Tetris 2.0 — Android

Versión móvil del juego Cyber Tetris 2.0. La lógica es JavaScript y se empaqueta para Android con Capacitor.

## Funciones

- Tres dificultades: **Tranqui**, **Normal** y **Experto**, con velocidad y puntuación distintas.
- Tabla local con las diez mejores partidas, mostrando dificultad, nivel y líneas. Los récords se guardan en el dispositivo.
- Nuevos sonidos de combo y récord, además de un destello de celebración al hacer un Tetris o superar el récord.
- Gestos en el tablero: tocar para rotar; deslizar a izquierda o derecha para mover; deslizar hacia abajo para caída suave y hacia arriba para caída instantánea.
- Pausa automática al cambiar de aplicación o bloquear el teléfono.
- Récord actualizado en tiempo real y botones táctiles adaptados a móviles.
- Resumen de fin de partida ajustado para que los valores largos y el botón de reinicio no se recorten en pantallas pequeñas.

## Actualizar la app ya instalada

La APK `dist/Cyber-Tetris-2.0.apk` (versión 2.1.1) conserva el mismo identificador de Android y se firma con la misma clave de depuración que las versiones anteriores, con un número de versión superior. Descárgala en el teléfono y ábrela: Android debería ofrecer **Actualizar** en lugar de instalar una segunda app. No desinstales la versión anterior, porque eso podría borrar los récords locales.

## Compilar

Se requiere Node.js 22 o superior, Java/JDK 21 y Android SDK con plataforma 36 y Build Tools 36.0.0.

```bash
npm install
npm run apk:debug
```

La salida de compilación queda en `android/app/build/outputs/apk/debug/app-debug.apk`. La clave de depuración permite instalar para pruebas; para distribución pública se debe generar una firma de publicación propia.
