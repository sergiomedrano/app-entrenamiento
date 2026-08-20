// 1. Creamos la clase base de reemplazo
const DOMExceptionPolyfill = class DOMException extends Error {
  constructor(message, name) {
    super(message);
    this.name = name || 'DOMException';
  }
};

// 2. Inyectamos el parche (al no usar 'import', nadie moverá este bloque)
if (typeof global.DOMException === 'undefined') {
  global.DOMException = DOMExceptionPolyfill;
}
if (typeof globalThis !== 'undefined' && typeof globalThis.DOMException === 'undefined') {
  globalThis.DOMException = DOMExceptionPolyfill;
}

// 3. RECIÉN AHORA, usamos 'require' para cargar la app.
// Drizzle no despertará hasta que las líneas de arriba ya estén totalmente ejecutadas.
const { registerRootComponent } = require('expo');
const App = require('./App').default;

// 4. Encendemos el motor
registerRootComponent(App);