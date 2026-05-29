# 🛒 Catálogo Online con WhatsApp

Plantilla base de catálogo online con React + Material UI.

## Stack
- React 18 + Vite · Material UI v5 · React Router v6 · Firebase Auth · localStorage

## Instalación

```bash
npm install
cp .env.example .env   # completar con credenciales Firebase
npm run dev
```

## Configuración (3 archivos)

| Archivo | Qué configurar |
|---------|---------------|
| `src/config/store.js` | Nombre del negocio, número WhatsApp, moneda |
| `src/auth/allowedEmails.js` | Emails con acceso al admin |
| `.env` | Credenciales de Firebase |
| `src/theme/theme.js` | Colores de la marca |

## Configurar Firebase

1. Crear proyecto en [console.firebase.google.com](https://console.firebase.google.com)
2. Authentication → Sign-in method → habilitar **Google**
3. Project Settings → Your apps → Web → copiar config al `.env`
4. Authentication → Settings → Authorized domains → agregar tu dominio al desplegar

## Estructura

```
src/
├── auth/           # Firebase Auth, LoginGate, lista de emails
├── components/     # Navbar, ProductCard, CartDrawer, CategoryFilter, Skeleton
├── config/         # store.js — configuración central del negocio
├── context/        # CartContext, ProductContext
├── data/           # products.json (productos iniciales de ejemplo)
├── pages/          # CatalogPage, AdminPage, ProductDetail
├── services/       # productService.js — abstracción del storage
├── theme/          # theme.js — tipografía y colores MUI
└── utils/          # whatsapp.js — generación del link y formato de precios
```
