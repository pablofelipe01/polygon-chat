# Polygon Chat

Chat wallet-to-wallet on-chain sobre la red Polygon. Los mensajes se envian como datos (`data`) en transacciones con 0 POL.

## Stack

- React + Vite
- RainbowKit (UI de conexion)
- wagmi + viem (interaccion con blockchain)
- Phantom Wallet

## Requisitos

- Node.js 18+
- Extension de Phantom instalada en el navegador
- (Opcional) WalletConnect Project ID — obtenerlo en https://cloud.walletconnect.com

## Instalacion

```bash
git clone git@github.com:pablofelipe01/polygon-chat.git
cd polygon-chat
npm install
```

## Configuracion

Crear un archivo `.env` en la raiz del proyecto:

```
VITE_WALLETCONNECT_PROJECT_ID=tu_project_id_aqui
```

> Sin el Project ID la app funciona igual si Phantom esta instalado como extension del navegador.

## Uso

```bash
npm run dev
```

1. Abre `http://localhost:5173` en el navegador
2. Conecta tu wallet Phantom con el boton superior
3. Escribe la direccion de la wallet destino en el campo "Para:"
4. Escribe un mensaje y presiona Enter o click en "Enviar"
5. Confirma la transaccion en Phantom (costo: solo gas, 0 POL de valor)
6. El mensaje queda registrado on-chain — cada burbuja tiene un link a Polygonscan

## Estructura del proyecto

```
src/
  main.jsx      # Providers (Wagmi, QueryClient, RainbowKit)
  wagmi.js      # Configuracion de chains (Polygon) y wallets (Phantom)
  App.jsx       # UI del chat y logica de envio de mensajes
```

## Como funciona

Cada mensaje se codifica como hexadecimal UTF-8 y se envia en el campo `data` de una transaccion con `value: 0`. El destinatario puede ver el mensaje decodificando el input data de la transaccion en Polygonscan.
