export const STORE_CONFIG = {
  sections: [
    'hero',
    'catalog',
  ],

  business: {
    name: 'Nordica Home',

    logo:
      'https://firebasestorage.googleapis.com/v0/b/proyecto-base-catalogo.firebasestorage.app/o/631813971_17964851334035181_1875526484002489809_n.jpg?alt=media&token=a1484170-3bf9-4c42-bd51-b9c1cf44b856',

    whatsapp: '543517661740',

    instagram:
      'https://instagram.com/nordica.homee',
  },

  theme: {
    preset: 'nordica',
  },

  navbar: {
    variant: 'glass',

    transparentOnTop: true,

    blur: true,

    showLogo: true,
  },

  hero: {
    eyebrow: 'Nordica Home',

    title:
      'Hacemos de tu casa un hogar',

    description:
      'Objetos decorativos y piezas seleccionadas para transformar tu hogar con una estética nórdica, natural y contemporánea.',

    buttonText: 'Explorar colección',

    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1800&auto=format&fit=crop',

    stats: [
      {
        value: 'Deco',
        label: 'Estilo nórdico',
      },

      {
        value: 'Home',
        label: 'Diseño cálido',
      },
    ],
  },

  catalog: {
    title: 'Colección',

    subtitle:
      'Explorá nuestra selección de productos.',

    emptyState: {
      title:
        'No encontramos productos',

      subtitle:
        'Probá otra búsqueda o categoría.',
    },
  },

  productPage: {
    installmentText:
      '3 cuotas sin interés',

    benefits: [
      'Envíos a todo el país',

      'Medios de pago seguros',

      'Productos seleccionados cuidadosamente',
    ],

    addToCartText:
      'Agregar al carrito',

    outOfStockText:
      'Sin stock',

    viewDetailText:
      'Ver detalle',
  },

  footer: {
    description:
      'Objetos decorativos y piezas seleccionadas para transformar espacios con una estética cálida y contemporánea.',

    copyright:
      'Todos los derechos reservados',
  },
};