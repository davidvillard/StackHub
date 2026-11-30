// Fuente de verdad de los recursos de StackHub.
// Cada recurso: { id, title, description, url, tags, pricing: "free" | "freemium" | "paid", addedAt? }
// La imagen se deriva del id: public/images/resources/<id>.webp (npm run capture-images).

const resources = {
  "icons": [
    {
      "id": "feather-icons",
      "title": "Feather Icons",
      "description": "Feather Icons es una colección de iconos SVG minimalistas y ligeros, diseñados con líneas finas y elegantes. Con más de 280 iconos disponibles, es perfecto para interfaces modernas que buscan un estilo limpio y profesional. Los iconos son de código abierto y completamente personalizables.",
      "url": "https://feathericons.com/",
      "tags": [
        "Icons",
        "SVG",
        "Minimal"
      ],
      "pricing": "free"
    },
    {
      "id": "font-awesome",
      "title": "Font Awesome",
      "description": "Font Awesome es una de las bibliotecas de iconos más populares del mundo, con más de 10,000 iconos disponibles. Ofrece versiones gratuitas y premium, con múltiples estilos como solid, regular, light y duotone. Es ampliamente utilizado en desarrollo web y aplicaciones.",
      "url": "https://fontawesome.com/",
      "tags": [
        "Icons",
        "Web",
        "Popular"
      ],
      "pricing": "freemium"
    },
    {
      "id": "bootstrap-icons",
      "title": "Bootstrap Icons",
      "description": "Bootstrap Icons es la biblioteca oficial de iconos de Bootstrap, diseñada para integrarse perfectamente con el framework. Cuenta con más de 1,800 iconos SVG de alta calidad, optimizados para uso web y completamente gratuitos.",
      "url": "https://icons.getbootstrap.com/",
      "tags": [
        "Icons",
        "Bootstrap",
        "SVG"
      ],
      "pricing": "free"
    },
    {
      "id": "ionicons",
      "title": "Ionicons",
      "description": "Ionicons es una biblioteca de iconos premium diseñada específicamente para aplicaciones móviles y web. Creada por el equipo de Ionic Framework, ofrece más de 1,300 iconos en estilos outline, filled y sharp, perfectos para interfaces modernas.",
      "url": "https://ionic.io/ionicons",
      "tags": [
        "Icons",
        "Mobile",
        "Premium"
      ],
      "pricing": "free"
    },
    {
      "id": "simple-icons",
      "title": "Simple Icons",
      "description": "Simple Icons ofrece más de 2,800 iconos SVG de marcas populares con sus colores oficiales. Es ideal para proyectos que necesitan logos de redes sociales, plataformas tecnológicas y servicios web reconocidos.",
      "url": "https://simpleicons.org/",
      "tags": [
        "Icons",
        "Brands",
        "SVG"
      ],
      "pricing": "free"
    },
    {
      "id": "lordicon",
      "title": "Lordicon",
      "description": "Lordicon es una biblioteca premium de iconos animados que ofrece más de 8,000 iconos interactivos. Los iconos incluyen animaciones fluidas y transiciones suaves, perfectos para mejorar la experiencia de usuario en aplicaciones web modernas.",
      "url": "https://lordicon.com/",
      "tags": [
        "Icons",
        "Animated",
        "Premium"
      ],
      "pricing": "freemium"
    },
    {
      "id": "eva-icons",
      "title": "Eva Icons",
      "description": "Eva Icons es una colección de más de 480 iconos elegantes disponibles en dos estilos: outline y fill. Diseñados con un enfoque en la simplicidad y la funcionalidad, son perfectos para aplicaciones empresariales y dashboards.",
      "url": "https://akveo.github.io/eva-icons/",
      "tags": [
        "Icons",
        "UI",
        "Enterprise"
      ],
      "pricing": "free"
    },
    {
      "id": "lucide",
      "title": "Lucide",
      "description": "Lucide es un fork comunitario de Feather Icons con más iconos y mejor mantenimiento. Ofrece una colección en constante crecimiento de iconos SVG minimalistas, perfectos para interfaces modernas y limpias.",
      "url": "https://lucide.dev/",
      "tags": [
        "Icons",
        "Open Source",
        "Community"
      ],
      "pricing": "free"
    },
    {
      "id": "ant-design-icons",
      "title": "Ant Design Icons",
      "description": "Ant Design Icons es la biblioteca oficial de iconos del framework Ant Design. Ofrece más de 700 iconos en múltiples estilos, optimizados para aplicaciones empresariales y sistemas de diseño corporativos.",
      "url": "https://ant.design/components/icon/",
      "tags": [
        "Icons",
        "Enterprise",
        "React"
      ],
      "pricing": "free"
    },
    {
      "id": "zondicons",
      "title": "Zondicons",
      "description": "Zondicons es una colección de iconos SVG simples y elegantes creada por Steve Schoger. Con un estilo consistente y minimalista, incluye más de 300 iconos perfectos para interfaces web modernas.",
      "url": "https://www.zondicons.com/",
      "tags": [
        "Icons",
        "Minimal",
        "SVG"
      ],
      "pricing": "free"
    },
    {
      "id": "coreui-icons",
      "title": "CoreUI Icons",
      "description": "CoreUI Icons ofrece más de 1,500 iconos gratuitos en múltiples estilos. Diseñados para integrarse perfectamente con el framework CoreUI, son ideales para dashboards y aplicaciones administrativas.",
      "url": "https://icons.coreui.io/",
      "tags": [
        "Icons",
        "Dashboard",
        "Admin"
      ],
      "pricing": "freemium"
    },
    {
      "id": "ikonate",
      "title": "Ikonate",
      "description": "Ikonate es una colección de iconos totalmente personalizables mediante CSS. Permite ajustar grosor de líneas, tamaños y colores sin necesidad de editar archivos SVG, ofreciendo máxima flexibilidad.",
      "url": "https://ikonate.com/",
      "tags": [
        "Icons",
        "Customizable",
        "CSS"
      ],
      "pricing": "free"
    },
    {
      "id": "nucleo",
      "title": "Nucleo",
      "description": "Nucleo es una biblioteca premium de más de 30,000 iconos en múltiples estilos. Ofrece una aplicación de escritorio para gestionar y exportar iconos, siendo ideal para proyectos grandes que requieren consistencia visual.",
      "url": "https://nucleoapp.com/",
      "tags": [
        "Icons",
        "Premium",
        "Professional"
      ],
      "pricing": "freemium"
    },
    {
      "id": "heroicons",
      "title": "Heroicons",
      "description": "Iconos SVG dibujados a mano por el equipo de Tailwind CSS. Más de 300 iconos en estilos outline, solid, mini y micro, con paquetes oficiales para React y Vue.",
      "url": "https://heroicons.com/",
      "tags": [
        "Icons",
        "SVG",
        "Tailwind"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "phosphor-icons",
      "title": "Phosphor Icons",
      "description": "Familia de más de 9.000 iconos en seis pesos (thin, light, regular, bold, fill y duotone). Disponible para React, Vue, Figma y como fuente web.",
      "url": "https://phosphoricons.com/",
      "tags": [
        "Icons",
        "SVG",
        "Flexible"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "tabler-icons",
      "title": "Tabler Icons",
      "description": "Más de 5.000 iconos SVG de trazo consistente sobre una cuadrícula de 24px. Open source con licencia MIT y paquetes para la mayoría de frameworks.",
      "url": "https://tabler.io/icons",
      "tags": [
        "Icons",
        "SVG",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "remix-icon",
      "title": "Remix Icon",
      "description": "Sistema de iconos neutro con más de 2.800 iconos en versiones línea y relleno. Se puede usar como fuente, SVG o paquete de React.",
      "url": "https://remixicon.com/",
      "tags": [
        "Icons",
        "SVG",
        "Neutral"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "iconoir",
      "title": "Iconoir",
      "description": "Biblioteca open source con más de 1.500 iconos de línea fina. Sin registro ni atribución, con soporte para React, Vue, Flutter y Figma.",
      "url": "https://iconoir.com/",
      "tags": [
        "Icons",
        "SVG",
        "Minimal"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "boxicons",
      "title": "Boxicons",
      "description": "Colección de iconos web en estilos regular, solid y logos. Se usa como fuente web, web component o SVG suelto.",
      "url": "https://boxicons.com/",
      "tags": [
        "Icons",
        "Web Font",
        "SVG"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "3dicons",
      "title": "3dicons",
      "description": "Iconos en 3D con licencia CC0, listos en varios ángulos y acabados (color, clay, gradient). Ideales para landings e ilustración de producto.",
      "url": "https://3dicons.co/",
      "tags": [
        "Icons",
        "3D",
        "CC0"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "octicons",
      "title": "Octicons",
      "description": "Los iconos de GitHub, pensados para interfaces de desarrollo. Disponibles en 16px y 24px con paquetes para React y Rails.",
      "url": "https://primer.style/foundations/icons",
      "tags": [
        "Icons",
        "GitHub",
        "SVG"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "majesticons",
      "title": "Majesticons",
      "description": "Iconos SVG en estilos línea y sólido con un set gratuito amplio y una versión pro. Diseñados para combinar bien en interfaces densas.",
      "url": "https://www.majesticons.com/",
      "tags": [
        "Icons",
        "SVG",
        "Line"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "hugeicons",
      "title": "Hugeicons",
      "description": "Una de las mayores colecciones de iconos de interfaz, con más de 4.000 iconos gratuitos en estilo stroke y miles más en la versión pro.",
      "url": "https://hugeicons.com/",
      "tags": [
        "Icons",
        "SVG",
        "Large Set"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "icones",
      "title": "Icônes",
      "description": "Buscador de iconos basado en Iconify que reúne más de 150 sets open source en una sola interfaz. Copia el SVG o el componente para tu framework.",
      "url": "https://icones.js.org/",
      "tags": [
        "Icons",
        "Search",
        "Iconify"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "material-symbols",
      "title": "Material Symbols",
      "description": "La librería de iconos de Google como fuente variable: ajusta relleno, peso, grado y tamaño óptico. Más de 3.000 símbolos.",
      "url": "https://fonts.google.com/icons",
      "tags": [
        "Icons",
        "Google",
        "Variable"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "react-icons",
      "title": "React Icons",
      "description": "Paquete de React que agrupa los sets de iconos más populares (Font Awesome, Material, Feather, Heroicons…) con imports ES6 que solo incluyen lo que usas.",
      "url": "https://react-icons.github.io/react-icons/",
      "tags": [
        "Icons",
        "React",
        "Library"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    }
  ],
  "logos": [
    {
      "id": "brandfetch",
      "title": "Brandfetch",
      "description": "Brandfetch es una plataforma que permite buscar y descargar logos de marcas de alta calidad en múltiples formatos. Ofrece acceso a logos vectoriales, guías de marca y paletas de colores oficiales de miles de empresas.",
      "url": "https://brandfetch.com/",
      "tags": [
        "Logos",
        "Brands",
        "API"
      ],
      "pricing": "freemium"
    },
    {
      "id": "namecheap-logo-maker",
      "title": "Namecheap Logo Maker",
      "description": "Namecheap Logo Maker es una herramienta gratuita que permite crear logos profesionales en minutos. Integrada con el ecosistema Namecheap, facilita la creación de identidad visual para nuevos proyectos.",
      "url": "https://www.namecheap.com/logo-maker/",
      "tags": [
        "Logos",
        "Free",
        "Generator"
      ],
      "pricing": "free"
    },
    {
      "id": "logomakr",
      "title": "LogoMakr",
      "description": "LogoMakr es un editor de logos online gratuito que ofrece una interfaz de arrastrar y soltar. Con miles de gráficos y fuentes, permite crear logos personalizados sin costos iniciales.",
      "url": "https://logomakr.com/",
      "tags": [
        "Logos",
        "Free",
        "Editor"
      ],
      "pricing": "freemium"
    },
    {
      "id": "designevo",
      "title": "DesignEvo",
      "description": "DesignEvo es un creador de logos online que ofrece más de 10,000 plantillas profesionales. Su interfaz sencilla permite personalizar logos en minutos y descargarlos en alta resolución.",
      "url": "https://www.designevo.com/",
      "tags": [
        "Logos",
        "Templates",
        "Design"
      ],
      "pricing": "freemium"
    },
    {
      "id": "svgl",
      "title": "svgl",
      "description": "Colección de logos SVG de marcas tecnológicas con versiones clara y oscura. Copia el SVG o el componente directamente desde la web.",
      "url": "https://svgl.app/",
      "tags": [
        "Logos",
        "SVG",
        "Brands"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "svg-logos",
      "title": "SVG Logos",
      "description": "Más de 1.800 logos SVG optimizados de herramientas y empresas de desarrollo. Proyecto open source con licencia CC0.",
      "url": "https://svgporn.com/",
      "tags": [
        "Logos",
        "SVG",
        "Developers"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "world-vector-logo",
      "title": "World Vector Logo",
      "description": "Biblioteca enorme de logos de marcas en formato vectorial, descargables en SVG. Útil para presentaciones, mockups y secciones de clientes.",
      "url": "https://worldvectorlogo.com/",
      "tags": [
        "Logos",
        "SVG",
        "Brands"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "logo-dev",
      "title": "Logo.dev",
      "description": "API que devuelve el logo de cualquier empresa a partir de su dominio. Tiene plan gratuito y es la alternativa al antiguo Clearbit Logo API.",
      "url": "https://www.logo.dev/",
      "tags": [
        "Logos",
        "API",
        "Brands"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "seeklogo",
      "title": "Seeklogo",
      "description": "Buscador de logos vectoriales de marcas de todo el mundo en SVG, EPS y PNG.",
      "url": "https://seeklogo.com/",
      "tags": [
        "Logos",
        "Vector",
        "Brands"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "looka",
      "title": "Looka",
      "description": "Generador de logos e identidad de marca con IA. Puedes diseñar y previsualizar gratis; la descarga de archivos es de pago.",
      "url": "https://looka.com/",
      "tags": [
        "Logos",
        "AI",
        "Branding"
      ],
      "pricing": "paid",
      "addedAt": "2026-11-29"
    },
    {
      "id": "logoipsum",
      "title": "Logoipsum",
      "description": "Logos de relleno gratuitos y realistas para maquetas, landings y presentaciones antes de tener las marcas reales.",
      "url": "https://logoipsum.com/",
      "tags": [
        "Logos",
        "Placeholder",
        "SVG"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "brands-of-the-world",
      "title": "Brands of the World",
      "description": "Gran archivo comunitario de logos vectoriales de marcas, descargables en AI, EPS, SVG y PDF.",
      "url": "https://www.brandsoftheworld.com/",
      "tags": [
        "Logos",
        "Vector",
        "Brands"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "vectorlogozone",
      "title": "VectorLogoZone",
      "description": "Logos SVG de marcas tecnológicas en formatos consistentes (icono, horizontal, apilado), listos para usar.",
      "url": "https://www.vectorlogo.zone/",
      "tags": [
        "Logos",
        "SVG",
        "Consistent"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "logobook",
      "title": "Logobook",
      "description": "Archivo de logos y marcas clásicas y contemporáneas organizado por forma, objeto y diseñador. Ideal como inspiración.",
      "url": "https://www.logobook.com/",
      "tags": [
        "Logos",
        "Inspiration",
        "Archive"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "logo-systems",
      "title": "Logo Systems",
      "description": "Galería curada de sistemas de identidad: logos y sus variantes en aplicaciones reales.",
      "url": "https://logosystem.co/",
      "tags": [
        "Logos",
        "Inspiration",
        "Systems"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    }
  ],
  "illustrations": [
    {
      "id": "undraw",
      "title": "unDraw",
      "description": "unDraw es una colección de ilustraciones SVG de código abierto que se pueden personalizar al instante cambiando el color principal. Con más de 1,000 ilustraciones, es perfecta para landing pages y aplicaciones.",
      "url": "https://undraw.co/",
      "tags": [
        "Illustrations",
        "SVG",
        "Open Source"
      ],
      "pricing": "free"
    },
    {
      "id": "storyset",
      "title": "Storyset",
      "description": "Storyset de Freepik ofrece ilustraciones animadas gratuitas y personalizables. Permite editar colores, eliminar elementos y animar las ilustraciones para darles vida en proyectos web.",
      "url": "https://storyset.com/",
      "tags": [
        "Illustrations",
        "Animated",
        "Freepik"
      ],
      "pricing": "freemium"
    },
    {
      "id": "manypixels",
      "title": "ManyPixels",
      "description": "ManyPixels ofrece una galería de ilustraciones gratuitas descargables en formato SVG. La colección se actualiza semanalmente y permite personalizar colores para adaptarse a cualquier proyecto.",
      "url": "https://www.manypixels.co/gallery",
      "tags": [
        "Illustrations",
        "Free",
        "SVG"
      ],
      "pricing": "freemium"
    },
    {
      "id": "absurd-design",
      "title": "Absurd Design",
      "description": "Absurd Design ofrece ilustraciones surrealistas y únicas que destacan por su originalidad. Perfectas para proyectos que buscan un toque creativo y diferente del estilo corporativo tradicional.",
      "url": "https://absurd.design/",
      "tags": [
        "Illustrations",
        "Creative",
        "Unique"
      ],
      "pricing": "free"
    },
    {
      "id": "ouch",
      "title": "Ouch!",
      "description": "Ouch! de Icons8 es una plataforma que ofrece ilustraciones gratuitas y premium en múltiples estilos. Ideal para diseñadores que buscan consistencia visual en sus proyectos.",
      "url": "https://icons8.com/illustrations",
      "tags": [
        "Illustrations",
        "Premium",
        "Variety"
      ],
      "pricing": "free"
    },
    {
      "id": "ira-design",
      "title": "IRA Design",
      "description": "IRA Design permite crear ilustraciones personalizadas combinando gradientes y colores personalizados. Ofrece componentes modulares que se pueden mezclar para crear escenas únicas.",
      "url": "https://iradesign.io/",
      "tags": [
        "Illustrations",
        "Customizable",
        "Gradients"
      ],
      "pricing": "free"
    },
    {
      "id": "sapiens",
      "title": "Sapiens",
      "description": "Sapiens de UI8 es una biblioteca de personajes ilustrados con poses y expresiones variadas. Permite crear escenas personalizadas combinando diferentes elementos y estilos.",
      "url": "https://sapiens.ui8.net/",
      "tags": [
        "Illustrations",
        "Characters",
        "UI8"
      ],
      "pricing": "free"
    },
    {
      "id": "streamline-hq",
      "title": "Streamline HQ",
      "description": "Streamline HQ ofrece más de 100,000 ilustraciones en múltiples estilos. Su plataforma premium incluye herramientas de personalización avanzadas y exportación en múltiples formatos.",
      "url": "https://www.streamlinehq.com/illustrations",
      "tags": [
        "Illustrations",
        "Premium",
        "Extensive"
      ],
      "pricing": "freemium"
    },
    {
      "id": "pixeltrue",
      "title": "Pixeltrue",
      "description": "Pixeltrue ofrece ilustraciones animadas en formato Lottie y GIF. Perfectas para añadir movimiento y vida a interfaces web y aplicaciones móviles con animaciones fluidas.",
      "url": "https://www.pixeltrue.com/free-illustrations",
      "tags": [
        "Illustrations",
        "Animated",
        "Lottie"
      ],
      "pricing": "freemium"
    },
    {
      "id": "fresh-folk",
      "title": "Fresh Folk",
      "description": "Fresh Folk permite crear y personalizar ilustraciones de personas con diferentes estilos, poses y accesorios. Ideal para representar diversidad e inclusión en proyectos digitales.",
      "url": "https://fresh-folk.com/",
      "tags": [
        "Illustrations",
        "People",
        "Diversity"
      ],
      "pricing": "free"
    },
    {
      "id": "humaaans",
      "title": "Humaaans",
      "description": "Librería de personas ilustradas que se combinan por partes: poses, peinados y ropa. Licencia CC0 y archivos para Figma y Sketch.",
      "url": "https://www.humaaans.com/",
      "tags": [
        "Illustrations",
        "People",
        "Mix & Match"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "open-doodles",
      "title": "Open Doodles",
      "description": "Ilustraciones de estilo garabato con licencia CC0. Descargables en SVG, PNG o GIF animado.",
      "url": "https://www.opendoodles.com/",
      "tags": [
        "Illustrations",
        "Doodles",
        "CC0"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "blush",
      "title": "Blush",
      "description": "Ilustraciones personalizables de distintos artistas: cambia personajes, colores y poses y exporta en PNG o SVG.",
      "url": "https://blush.design/",
      "tags": [
        "Illustrations",
        "Customizable",
        "Figma"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "drawkit",
      "title": "DrawKit",
      "description": "Packs de ilustraciones e iconos vectoriales con estilo consistente. Muchos son gratuitos para uso personal y comercial.",
      "url": "https://www.drawkit.com/",
      "tags": [
        "Illustrations",
        "SVG",
        "Packs"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "transhumans",
      "title": "Transhumans",
      "description": "Ilustraciones de personas diversas en situaciones cotidianas, creadas por Pablo Stanley. Uso libre.",
      "url": "https://www.transhumans.xyz/",
      "tags": [
        "Illustrations",
        "People",
        "Diverse"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "flowbite-illustrations",
      "title": "Flowbite Illustrations",
      "description": "Ilustraciones SVG con versión clara y oscura, pensadas para estados vacíos, errores y landings.",
      "url": "https://flowbite.com/illustrations/",
      "tags": [
        "Illustrations",
        "SVG",
        "Light/Dark"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "lukasz-adam",
      "title": "Lukasz Adam",
      "description": "Ilustraciones e iconos gratuitos en SVG de estilo plano, de uso libre en proyectos comerciales.",
      "url": "https://lukaszadam.com/illustrations",
      "tags": [
        "Illustrations",
        "SVG",
        "Flat"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    }
  ],
  "images": [
    {
      "id": "pixabay",
      "title": "Pixabay",
      "description": "Pixabay ofrece más de 2.5 millones de imágenes y videos libres de derechos. Su colección incluye fotografías, ilustraciones y videos de alta calidad para uso comercial y personal.",
      "url": "https://pixabay.com/",
      "tags": [
        "Images",
        "Stock",
        "Free"
      ],
      "pricing": "free"
    },
    {
      "id": "freepik",
      "title": "Freepik",
      "description": "Freepik es una plataforma líder que ofrece millones de recursos gráficos incluyendo fotos, vectores, PSD e ilustraciones. Perfecta para diseñadores que buscan variedad y calidad.",
      "url": "https://www.freepik.com/",
      "tags": [
        "Images",
        "Vectors",
        "Premium"
      ],
      "pricing": "freemium"
    },
    {
      "id": "stocksnap",
      "title": "StockSnap",
      "description": "StockSnap ofrece cientos de imágenes de alta resolución añadidas semanalmente. Todas las fotos son libres de derechos de autor y perfectas para uso comercial.",
      "url": "https://stocksnap.io/",
      "tags": [
        "Images",
        "Stock",
        "Weekly"
      ],
      "pricing": "free"
    },
    {
      "id": "kaboompics",
      "title": "Kaboompics",
      "description": "Kaboompics ofrece imágenes de stock gratuitas con un enfoque en fotografía lifestyle y escenas cotidianas. Incluye una paleta de colores para cada imagen facilitando la coordinación de diseños.",
      "url": "https://kaboompics.com/",
      "tags": [
        "Images",
        "Lifestyle",
        "Colors"
      ],
      "pricing": "free"
    },
    {
      "id": "reshot",
      "title": "Reshot",
      "description": "Reshot ofrece fotografías e iconos SVG gratuitos diseñados para verse más auténticos y menos stock. Perfecta para proyectos que buscan un toque más genuino.",
      "url": "https://www.reshot.com/",
      "tags": [
        "Images",
        "Authentic",
        "SVG"
      ],
      "pricing": "free"
    },
    {
      "id": "picjumbo",
      "title": "Picjumbo",
      "description": "Picjumbo ofrece imágenes de stock gratuitas de alta calidad para uso comercial. Su colección se actualiza regularmente con fotografías únicas y profesionales.",
      "url": "https://picjumbo.com/",
      "tags": [
        "Images",
        "Commercial",
        "Quality"
      ],
      "pricing": "freemium"
    },
    {
      "id": "iso-republic",
      "title": "ISO Republic",
      "description": "ISO Republic proporciona imágenes y videos de stock gratuitos de alta resolución. Ideal para diseñadores y creadores de contenido que buscan recursos visuales premium sin costo.",
      "url": "https://isorepublic.com/",
      "tags": [
        "Images",
        "Videos",
        "Premium"
      ],
      "pricing": "free"
    },
    {
      "id": "gratisography",
      "title": "Gratisography",
      "description": "Gratisography ofrece fotografías de stock gratuitas y creativas con un toque único y artístico. Perfecta para proyectos que buscan destacar con imágenes poco convencionales.",
      "url": "https://gratisography.com/",
      "tags": [
        "Images",
        "Creative",
        "Unique"
      ],
      "pricing": "free"
    },
    {
      "id": "life-of-pix",
      "title": "Life of Pix",
      "description": "Life of Pix ofrece fotografías de alta resolución gratuitas sin restricciones de copyright. Su colección incluye imágenes artísticas y profesionales para diversos usos.",
      "url": "https://www.lifeofpix.com/",
      "tags": [
        "Images",
        "Artistic",
        "Free"
      ],
      "pricing": "free"
    },
    {
      "id": "foodiesfeed",
      "title": "Foodiesfeed",
      "description": "Foodiesfeed es la mejor fuente de imágenes gastronómicas gratuitas. Perfecta para restaurantes, blogs de cocina y proyectos relacionados con alimentos.",
      "url": "https://www.foodiesfeed.com/",
      "tags": [
        "Images",
        "Food",
        "Photography"
      ],
      "pricing": "free"
    },
    {
      "id": "splitshire",
      "title": "Splitshire",
      "description": "Splitshire ofrece fotografías de stock gratuitas de alta resolución tomadas por Daniel Nanescu. La colección incluye imágenes únicas y de calidad profesional.",
      "url": "https://www.splitshire.com/",
      "tags": [
        "Images",
        "Professional",
        "Unique"
      ],
      "pricing": "free"
    },
    {
      "id": "negative-space",
      "title": "Negative Space",
      "description": "Negative Space ofrece 20 nuevas fotos de stock semanalmente, todas en alta resolución y libres para uso comercial. Organizada por categorías y colores para fácil navegación.",
      "url": "https://negativespace.co/",
      "tags": [
        "Images",
        "Weekly",
        "Organized"
      ],
      "pricing": "free"
    },
    {
      "id": "unsplash",
      "title": "Unsplash",
      "description": "El banco de fotos gratuitas de referencia: millones de imágenes de alta resolución con licencia libre para uso comercial.",
      "url": "https://unsplash.com/",
      "tags": [
        "Photos",
        "Stock",
        "High Quality"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "pexels",
      "title": "Pexels",
      "description": "Fotos y vídeos de stock gratuitos compartidos por la comunidad. Sin atribución obligatoria y con buscador por color y orientación.",
      "url": "https://www.pexels.com/",
      "tags": [
        "Photos",
        "Stock",
        "Videos"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "burst",
      "title": "Burst",
      "description": "Banco de imágenes gratuito de Shopify, orientado a tiendas online, productos y emprendimiento.",
      "url": "https://burst.shopify.com/",
      "tags": [
        "Photos",
        "Stock",
        "E-commerce"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    }
  ],
  "videos": [
    {
      "id": "videvo",
      "title": "Videvo",
      "description": "Videvo ofrece miles de videos stock y motion graphics gratuitos. Su biblioteca incluye clips en 4K y HD perfectos para proyectos profesionales.",
      "url": "https://www.videvo.net/",
      "tags": [
        "Videos",
        "Stock",
        "4K"
      ],
      "pricing": "freemium"
    },
    {
      "id": "videezy",
      "title": "Videezy",
      "description": "Videezy es una comunidad de videógrafos que comparten clips de video gratuitos. Ofrece tanto contenido gratuito como premium en alta definición.",
      "url": "https://www.videezy.com/",
      "tags": [
        "Videos",
        "Community",
        "HD"
      ],
      "pricing": "freemium"
    },
    {
      "id": "mixkit",
      "title": "Mixkit",
      "description": "Mixkit ofrece videos stock, música y plantillas de efectos gratuitos. Todos los recursos son de alta calidad y listos para uso comercial sin atribución.",
      "url": "https://mixkit.co/",
      "tags": [
        "Videos",
        "Music",
        "Templates"
      ],
      "pricing": "free"
    },
    {
      "id": "motion-places",
      "title": "Motion Places",
      "description": "Motion Places ofrece videos de paisajes y lugares de todo el mundo en resolución 4K. Perfecto para fondos de video y contenido cinematográfico.",
      "url": "https://www.motionplaces.com/",
      "tags": [
        "Videos",
        "4K",
        "Landscapes"
      ],
      "pricing": "free"
    },
    {
      "id": "freepik-videos",
      "title": "Freepik Videos",
      "description": "Freepik videos ofrece videos cinematográficos gratuitos en alta definición. Su colección curada incluye clips artísticos perfectos para proyectos creativos.",
      "url": "https://www.freepik.com/videos",
      "tags": [
        "Videos",
        "Cinematic",
        "Artistic"
      ],
      "pricing": "freemium"
    },
    {
      "id": "clipstill",
      "title": "Clipstill",
      "description": "Clipstill ofrece videos de fondo gratuitos perfectos para sitios web y presentaciones. Su colección incluye loops perfectos y clips en alta calidad.",
      "url": "https://www.clipstill.com/",
      "tags": [
        "Videos",
        "Backgrounds",
        "Loops"
      ],
      "pricing": "free"
    },
    {
      "id": "dareful",
      "title": "Dareful",
      "description": "Dareful ofrece videos aéreos gratuitos capturados con drones. Perfecto para proyectos que necesitan perspectivas únicas y cinematográficas.",
      "url": "https://dareful.com/",
      "tags": [
        "Videos",
        "Aerial",
        "Drone"
      ],
      "pricing": "free"
    },
    {
      "id": "ignite-motion",
      "title": "Ignite Motion",
      "description": "Ignite Motion ofrece fondos de video gratuitos y loops perfectos. Su colección incluye efectos visuales y transiciones para proyectos creativos.",
      "url": "https://www.ignitemotion.com/",
      "tags": [
        "Videos",
        "Loops",
        "Effects"
      ],
      "pricing": "free"
    },
    {
      "id": "motion-array",
      "title": "Motion Array",
      "description": "Motion Array ofrece videos stock, plantillas y efectos para editores de video. Aunque es premium, ofrece recursos gratuitos semanalmente.",
      "url": "https://motionarray.com/",
      "tags": [
        "Videos",
        "Templates",
        "Premium"
      ],
      "pricing": "paid"
    },
    {
      "id": "splitshire-videos",
      "title": "SplitShire Videos",
      "description": "SplitShire Videos ofrece clips de video gratuitos en alta resolución. Extensión de la popular plataforma de fotos con contenido cinematográfico.",
      "url": "https://www.splitshire.com/videos/",
      "tags": [
        "Videos",
        "Cinematic",
        "Free"
      ],
      "pricing": "free"
    },
    {
      "id": "pexels-videos",
      "title": "Pexels Videos",
      "description": "Vídeos de stock gratuitos en HD y 4K, con la misma licencia libre que las fotos de Pexels.",
      "url": "https://www.pexels.com/videos/",
      "tags": [
        "Videos",
        "Stock",
        "4K"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "coverr",
      "title": "Coverr",
      "description": "Vídeos gratuitos pensados para fondos de web y héroes de landing. Clips cortos y en bucle.",
      "url": "https://coverr.co/",
      "tags": [
        "Videos",
        "Backgrounds",
        "Stock"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "pixabay-videos",
      "title": "Pixabay Videos",
      "description": "Miles de vídeos de stock gratuitos en HD y 4K con la licencia libre de Pixabay.",
      "url": "https://pixabay.com/videos/",
      "tags": [
        "Videos",
        "Stock",
        "4K"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "vidsplay",
      "title": "Vidsplay",
      "description": "Vídeos de stock HD gratuitos para proyectos personales y comerciales con atribución.",
      "url": "https://www.vidsplay.com/",
      "tags": [
        "Videos",
        "Stock",
        "HD"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "vecteezy-videos",
      "title": "Vecteezy Videos",
      "description": "Miles de vídeos y clips gratuitos en HD y 4K, con licencia libre y opción premium.",
      "url": "https://www.vecteezy.com/free-videos",
      "tags": [
        "Videos",
        "Stock",
        "4K"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    }
  ],
  "fonts": [
    {
      "id": "google-fonts",
      "title": "Google Fonts",
      "description": "Google Fonts es la biblioteca de fuentes web más popular con más de 1,400 familias tipográficas gratuitas. Fácil de implementar y optimizada para rendimiento web.",
      "url": "https://fonts.google.com/",
      "tags": [
        "Fonts",
        "Web",
        "Free"
      ],
      "pricing": "free"
    },
    {
      "id": "font-squirrel",
      "title": "Font Squirrel",
      "description": "Font Squirrel ofrece fuentes comerciales gratuitas cuidadosamente seleccionadas. Incluye un generador de @font-face para conversión de formatos web.",
      "url": "https://www.fontsquirrel.com/",
      "tags": [
        "Fonts",
        "Commercial",
        "Generator"
      ],
      "pricing": "free"
    },
    {
      "id": "dafont",
      "title": "DaFont",
      "description": "DaFont es una de las mayores bibliotecas de fuentes gratuitas con miles de opciones organizadas por categorías. Perfecta para encontrar fuentes creativas y decorativas.",
      "url": "https://www.dafont.com/",
      "tags": [
        "Fonts",
        "Creative",
        "Large"
      ],
      "pricing": "free"
    },
    {
      "id": "1001-fonts",
      "title": "1001 Fonts",
      "description": "1001 Fonts ofrece más de 10,000 fuentes gratuitas descargables. Su colección incluye tanto fuentes gratuitas como premium organizadas por categorías.",
      "url": "https://www.1001fonts.com/",
      "tags": [
        "Fonts",
        "Extensive",
        "Categorized"
      ],
      "pricing": "free"
    },
    {
      "id": "font-library",
      "title": "Font Library",
      "description": "Font Library es una colección de fuentes de código abierto perfecta para diseñadores que buscan tipografías de alta calidad sin restricciones de licencia.",
      "url": "https://fontlibrary.org/",
      "tags": [
        "Fonts",
        "Open Source",
        "Quality"
      ],
      "pricing": "free"
    },
    {
      "id": "fontspace",
      "title": "Fontspace",
      "description": "Fontspace ofrece más de 90,000 fuentes gratuitas descargables. Su comunidad activa sube constantemente nuevas tipografías creativas.",
      "url": "https://www.fontspace.com/",
      "tags": [
        "Fonts",
        "Community",
        "Creative"
      ],
      "pricing": "free"
    },
    {
      "id": "abstract-fonts",
      "title": "Abstract Fonts",
      "description": "Abstract Fonts ofrece miles de fuentes gratuitas organizadas por estilo. Perfecta para diseñadores que buscan tipografías únicas y poco convencionales.",
      "url": "https://www.abstractfonts.com/",
      "tags": [
        "Fonts",
        "Unique",
        "Styled"
      ],
      "pricing": "free"
    },
    {
      "id": "ffonts",
      "title": "FFonts",
      "description": "FFonts es una biblioteca simple de fuentes gratuitas con una interfaz limpia. Ofrece descarga directa sin complicaciones de miles de tipografías.",
      "url": "https://www.ffonts.net/",
      "tags": [
        "Fonts",
        "Simple",
        "Direct"
      ],
      "pricing": "free"
    },
    {
      "id": "urban-fonts",
      "title": "Urban Fonts",
      "description": "Urban Fonts ofrece más de 8,000 fuentes gratuitas para descargar. Su colección incluye tipografías modernas y clásicas para todo tipo de proyectos.",
      "url": "https://www.urbanfonts.com/",
      "tags": [
        "Fonts",
        "Modern",
        "Classic"
      ],
      "pricing": "free"
    },
    {
      "id": "fontasy",
      "title": "Fontasy",
      "description": "Fontasy ofrece una selección curada de fuentes comerciales gratuitas. Perfecta para diseñadores que buscan tipografías de calidad profesional.",
      "url": "https://fontasy.com/",
      "tags": [
        "Fonts",
        "Curated",
        "Professional"
      ],
      "pricing": "free"
    },
    {
      "id": "befonts",
      "title": "Befonts",
      "description": "Befonts ofrece fuentes gratuitas de alta calidad seleccionadas cuidadosamente. Su colección incluye tipografías modernas perfectas para diseño contemporáneo.",
      "url": "https://befonts.com/",
      "tags": [
        "Fonts",
        "Quality",
        "Modern"
      ],
      "pricing": "free"
    },
    {
      "id": "font-fabric",
      "title": "Font Fabric",
      "description": "Font Fabric es un estudio tipográfico que ofrece fuentes gratuitas de alta calidad junto con opciones premium. Conocido por sus diseños elegantes y modernos.",
      "url": "https://www.fontfabric.com/",
      "tags": [
        "Fonts",
        "Studio",
        "Elegant"
      ],
      "pricing": "freemium"
    },
    {
      "id": "fontshare",
      "title": "Fontshare",
      "description": "Fuentes de calidad profesional de Indian Type Foundry, gratuitas para uso personal y comercial. Incluye Satoshi, General Sans y Clash Display.",
      "url": "https://www.fontshare.com/",
      "tags": [
        "Fonts",
        "Premium Quality",
        "Commercial"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "fontsource",
      "title": "Fontsource",
      "description": "Fuentes open source empaquetadas en npm para alojarlas tú mismo. Incluye todo Google Fonts y fuentes variables.",
      "url": "https://fontsource.org/",
      "tags": [
        "Fonts",
        "NPM",
        "Self-hosted"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "uncut",
      "title": "Uncut",
      "description": "Catálogo curado de tipografías contemporáneas gratuitas, muchas con licencia open source.",
      "url": "https://uncut.wtf/",
      "tags": [
        "Fonts",
        "Display",
        "Curated"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "velvetyne",
      "title": "Velvetyne",
      "description": "Fundición tipográfica libre con fuentes experimentales y de display bajo licencia OFL.",
      "url": "https://velvetyne.fr/",
      "tags": [
        "Fonts",
        "Experimental",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "typescale",
      "title": "Typescale",
      "description": "Calculadora de escalas tipográficas: elige base y ratio, previsualiza la jerarquía y copia el CSS.",
      "url": "https://typescale.com/",
      "tags": [
        "Typography",
        "Scale",
        "Tool"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    }
  ],
  "colors": [
    {
      "id": "adobe-color",
      "title": "Adobe Color",
      "description": "Adobe Color es una herramienta profesional para crear paletas de colores armoniosas. Integrada con Adobe Creative Cloud, permite explorar tendencias y crear esquemas personalizados.",
      "url": "https://color.adobe.com/",
      "tags": [
        "Colors",
        "Professional",
        "Adobe"
      ],
      "pricing": "free"
    },
    {
      "id": "paletton",
      "title": "Paletton",
      "description": "Paletton es un diseñador de esquemas de color que muestra combinaciones de colores en visualizaciones en vivo. Perfecto para encontrar paletas armoniosas basadas en teoría del color.",
      "url": "https://paletton.com/",
      "tags": [
        "Colors",
        "Theory",
        "Live Preview"
      ],
      "pricing": "free"
    },
    {
      "id": "material-palette",
      "title": "Material Palette",
      "description": "Material Palette genera paletas de colores basadas en Material Design de Google. Permite crear combinaciones de colores consistentes con las guías de diseño de Material.",
      "url": "https://www.materialpalette.com/",
      "tags": [
        "Colors",
        "Material Design",
        "Google"
      ],
      "pricing": "free"
    },
    {
      "id": "flat-ui-colors",
      "title": "Flat UI Colors",
      "description": "Flat UI Colors ofrece paletas de colores populares para diseño plano. Incluye colores de diferentes países y estilos de diseño modernos.",
      "url": "https://flatuicolors.com/",
      "tags": [
        "Colors",
        "Flat Design",
        "Modern"
      ],
      "pricing": "free"
    },
    {
      "id": "khroma",
      "title": "Khroma",
      "description": "Khroma usa IA para aprender tus preferencias de color y genera paletas personalizadas. Ofrece combinaciones ilimitadas basadas en tus gustos.",
      "url": "https://www.khroma.co/",
      "tags": [
        "Colors",
        "AI",
        "Personalized"
      ],
      "pricing": "free"
    },
    {
      "id": "colorable",
      "title": "Colorable",
      "description": "Colorable es un generador de combinaciones de colores que verifica el contraste de accesibilidad. Perfecto para asegurar que los diseños cumplan con estándares WCAG.",
      "url": "https://colorable.jxnblk.com/",
      "tags": [
        "Colors",
        "Accessibility",
        "Contrast"
      ],
      "pricing": "free"
    },
    {
      "id": "brandcolors",
      "title": "BrandColors",
      "description": "BrandColors ofrece los colores oficiales de las marcas más famosas del mundo. Perfecto para mantener consistencia al usar colores de marca en proyectos.",
      "url": "https://brandcolors.net/",
      "tags": [
        "Colors",
        "Brands",
        "Official"
      ],
      "pricing": "free"
    },
    {
      "id": "gradient-hunt",
      "title": "Gradient Hunt",
      "description": "Gradient Hunt es una plataforma que ofrece miles de gradientes hermosos creados por la comunidad. Perfecta para encontrar degradados modernos y vibrantes.",
      "url": "https://gradienthunt.com/",
      "tags": [
        "Colors",
        "Gradients",
        "Community"
      ],
      "pricing": "free"
    },
    {
      "id": "webgradients",
      "title": "WebGradients",
      "description": "WebGradients ofrece 180 gradientes lineales gratuitos listos para usar en CSS. Descargables en múltiples formatos incluyendo PNG, Sketch y Photoshop.",
      "url": "https://webgradients.com/",
      "tags": [
        "Colors",
        "Gradients",
        "CSS"
      ],
      "pricing": "free"
    },
    {
      "id": "uigradients",
      "title": "uiGradients",
      "description": "uiGradients ofrece una colección hermosa de gradientes de color con vista previa en vivo. Incluye códigos CSS copiables para implementación rápida.",
      "url": "https://uigradients.com/",
      "tags": [
        "Colors",
        "Gradients",
        "UI"
      ],
      "pricing": "free"
    },
    {
      "id": "picular",
      "title": "Picular",
      "description": "Picular es el motor de búsqueda de colores de Google. Busca cualquier término y obtén los colores más asociados con esa palabra.",
      "url": "https://picular.co/",
      "tags": [
        "Colors",
        "Search",
        "Google"
      ],
      "pricing": "free"
    },
    {
      "id": "coolors",
      "title": "Coolors",
      "description": "Generador de paletas rápido: pulsa espacio para nuevas combinaciones, bloquea colores y exporta en varios formatos.",
      "url": "https://coolors.co/",
      "tags": [
        "Colors",
        "Palettes",
        "Generator"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "realtime-colors",
      "title": "Realtime Colors",
      "description": "Prueba paletas y tipografías sobre una web real en tiempo real y exporta los tokens a CSS, Tailwind o SCSS.",
      "url": "https://www.realtimecolors.com/",
      "tags": [
        "Colors",
        "Preview",
        "Tokens"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "tints-dev",
      "title": "Tints.dev",
      "description": "Genera escalas de color de 50 a 950 a partir de un color base, listas para Tailwind CSS.",
      "url": "https://www.tints.dev/",
      "tags": [
        "Colors",
        "Tailwind",
        "Scales"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "ui-colors",
      "title": "UI Colors",
      "description": "Generador de escalas de color para Tailwind con previsualización en componentes reales.",
      "url": "https://uicolors.app/",
      "tags": [
        "Colors",
        "Tailwind",
        "Generator"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "color-hunt",
      "title": "Color Hunt",
      "description": "Paletas de cuatro colores seleccionadas por la comunidad, ordenables por popularidad y tendencia.",
      "url": "https://colorhunt.co/",
      "tags": [
        "Colors",
        "Palettes",
        "Community"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    }
  ],
  "background": [
    {
      "id": "hero-patterns",
      "title": "Hero Patterns",
      "description": "Hero Patterns ofrece patrones SVG repetibles para fondos web. Totalmente personalizables en color y opacidad, perfectos para secciones hero y fondos sutiles.",
      "url": "https://heropatterns.com/",
      "tags": [
        "Backgrounds",
        "Patterns",
        "SVG"
      ],
      "pricing": "free"
    },
    {
      "id": "svg-backgrounds",
      "title": "SVG Backgrounds",
      "description": "SVG Backgrounds ofrece fondos SVG personalizables y descargables. Incluye patrones geométricos, orgánicos y abstractos perfectos para diseño web moderno.",
      "url": "https://www.svgbackgrounds.com/",
      "tags": [
        "Backgrounds",
        "SVG",
        "Customizable"
      ],
      "pricing": "free"
    },
    {
      "id": "cool-backgrounds",
      "title": "Cool Backgrounds",
      "description": "Cool Backgrounds genera fondos coloridos y modernos con diferentes estilos. Incluye gradientes, triángulos, topografía y más efectos visuales atractivos.",
      "url": "https://coolbackgrounds.io/",
      "tags": [
        "Backgrounds",
        "Modern",
        "Generator"
      ],
      "pricing": "free"
    },
    {
      "id": "gradient-magic",
      "title": "Gradient Magic",
      "description": "Gradient Magic ofrece una galección de gradientes CSS únicos y modernos. Todos son personalizables y listos para copiar e implementar.",
      "url": "https://www.gradientmagic.com/",
      "tags": [
        "Backgrounds",
        "Gradients",
        "CSS"
      ],
      "pricing": "free"
    },
    {
      "id": "pattern-monster",
      "title": "Pattern Monster",
      "description": "Pattern Monster es un generador de patrones SVG personalizables. Ofrece diversos estilos de patrones perfectos para fondos web creativos.",
      "url": "https://pattern.monster/",
      "tags": [
        "Backgrounds",
        "Patterns",
        "Generator"
      ],
      "pricing": "free"
    },
    {
      "id": "bgjar",
      "title": "BGJar",
      "description": "BGJar ofrece fondos SVG abstractos y modernos descargables gratis. Perfecto para darle personalidad a sitios web con fondos únicos.",
      "url": "https://bgjar.com/",
      "tags": [
        "Backgrounds",
        "Abstract",
        "Free"
      ],
      "pricing": "free"
    },
    {
      "id": "trianglify",
      "title": "Trianglify",
      "description": "Trianglify genera patrones de triángulos lowpoly personalizables. Perfecto para fondos geométricos modernos y coloridos.",
      "url": "https://trianglify.io/",
      "tags": [
        "Backgrounds",
        "Triangles",
        "Geometric"
      ],
      "pricing": "free"
    },
    {
      "id": "mesh-gradients",
      "title": "Mesh Gradients",
      "description": "Mesh Gradients ofrece gradientes de malla modernos y fluidos. Perfectos para fondos web contemporáneos con efectos suaves y orgánicos.",
      "url": "https://products.ls.graphics/mesh-gradients/",
      "tags": [
        "Backgrounds",
        "Mesh",
        "Modern"
      ],
      "pricing": "free"
    },
    {
      "id": "css-gradient",
      "title": "CSS Gradient",
      "description": "CSS Gradient es un generador de gradientes CSS con vista previa en tiempo real. Ofrece herramientas avanzadas para crear degradados complejos.",
      "url": "https://cssgradient.io/",
      "tags": [
        "Backgrounds",
        "CSS",
        "Generator"
      ],
      "pricing": "free"
    },
    {
      "id": "bg-by-ibelick",
      "title": "BG by ibelick",
      "description": "Fondos modernos listos para copiar en Tailwind CSS o CSS: gradientes, rejillas y patrones sutiles.",
      "url": "https://bg.ibelick.com/",
      "tags": [
        "Backgrounds",
        "Tailwind",
        "CSS"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "haikei",
      "title": "Haikei",
      "description": "Generador de formas SVG únicas: olas, blobs, capas y gradientes, exportables a SVG o PNG.",
      "url": "https://haikei.app/",
      "tags": [
        "Backgrounds",
        "SVG",
        "Generator"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "fffuel",
      "title": "fffuel",
      "description": "Colección de generadores SVG gratuitos: ruido, gradientes, patrones, blobs y texturas.",
      "url": "https://www.fffuel.co/",
      "tags": [
        "Backgrounds",
        "SVG",
        "Generators"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "magic-pattern",
      "title": "Magic Pattern",
      "description": "Colección de generadores de fondos: gradientes mesh, blobs, patrones CSS y ondas, con exportación a SVG y PNG.",
      "url": "https://www.magicpattern.design/tools",
      "tags": [
        "Backgrounds",
        "Generators",
        "CSS"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "hypercolor",
      "title": "Hypercolor",
      "description": "Gradientes seleccionados listos para copiar como clases de Tailwind CSS.",
      "url": "https://hypercolor.dev/",
      "tags": [
        "Backgrounds",
        "Gradients",
        "Tailwind"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "blobmaker",
      "title": "Blobmaker",
      "description": "Genera formas orgánicas aleatorias (blobs) en SVG ajustando complejidad y contraste.",
      "url": "https://www.blobmaker.app/",
      "tags": [
        "Backgrounds",
        "SVG",
        "Shapes"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    }
  ],
  "tools": [
    {
      "id": "tinypng",
      "title": "TinyPNG",
      "description": "TinyPNG comprime imágenes PNG y JPEG inteligentemente. Reduce el tamaño de archivo hasta 70% manteniendo la calidad visual.",
      "url": "https://tinypng.com/",
      "tags": [
        "Tools",
        "Compression",
        "Images"
      ],
      "pricing": "freemium"
    },
    {
      "id": "remove-bg",
      "title": "Remove.bg",
      "description": "Remove.bg elimina fondos de imágenes automáticamente usando IA. Procesa fotos en segundos con resultados profesionales.",
      "url": "https://www.remove.bg/",
      "tags": [
        "Tools",
        "AI",
        "Background Removal"
      ],
      "pricing": "freemium"
    },
    {
      "id": "photopea",
      "title": "Photopea",
      "description": "Photopea es un editor de imágenes online gratuito similar a Photoshop. Soporta PSD, XCF, Sketch y otros formatos profesionales.",
      "url": "https://www.photopea.com/",
      "tags": [
        "Tools",
        "Editor",
        "Online"
      ],
      "pricing": "freemium"
    },
    {
      "id": "svgomg",
      "title": "SVGOMG",
      "description": "SVGOMG es una herramienta web para optimizar archivos SVG. Reduce el tamaño mientras mantiene la calidad visual con controles precisos.",
      "url": "https://jakearchibald.github.io/svgomg/",
      "tags": [
        "Tools",
        "SVG",
        "Optimization"
      ],
      "pricing": "free"
    },
    {
      "id": "canva",
      "title": "Canva",
      "description": "Canva es una plataforma de diseño gráfico online con miles de plantillas. Perfecta para crear contenido visual sin conocimientos de diseño.",
      "url": "https://www.canva.com/",
      "tags": [
        "Tools",
        "Design",
        "Templates"
      ],
      "pricing": "freemium"
    },
    {
      "id": "figma",
      "title": "Figma",
      "description": "Figma es una herramienta de diseño colaborativa basada en navegador. Perfecta para equipos que trabajan en diseño de interfaces.",
      "url": "https://www.figma.com/",
      "tags": [
        "Tools",
        "Design",
        "Collaborative"
      ],
      "pricing": "freemium"
    },
    {
      "id": "lottie-files",
      "title": "Lottie Files",
      "description": "Lottie Files es una plataforma para animaciones Lottie. Incluye editor, biblioteca y herramientas para implementar animaciones web.",
      "url": "https://lottiefiles.com/",
      "tags": [
        "Tools",
        "Animation",
        "Lottie"
      ],
      "pricing": "freemium"
    },
    {
      "id": "neumorphism",
      "title": "Neumorphism",
      "description": "Neumorphism es un generador de estilos CSS neumórficos. Crea elementos con el popular efecto de diseño soft UI.",
      "url": "https://neumorphism.io/",
      "tags": [
        "Tools",
        "CSS",
        "Neumorphism"
      ],
      "pricing": "free"
    },
    {
      "id": "get-waves",
      "title": "Get Waves",
      "description": "Get Waves genera divisores de secciones ondulados para web. Personalizable en color, altura y tipo de onda.",
      "url": "https://getwaves.io/",
      "tags": [
        "Tools",
        "SVG",
        "Waves"
      ],
      "pricing": "free"
    },
    {
      "id": "squoosh",
      "title": "Squoosh",
      "description": "Compresor de imágenes de Google que funciona en el navegador. Compara formatos como WebP, AVIF y MozJPEG lado a lado.",
      "url": "https://squoosh.app/",
      "tags": [
        "Images",
        "Compression",
        "WebP"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "excalidraw",
      "title": "Excalidraw",
      "description": "Pizarra colaborativa con estilo dibujado a mano para diagramas, wireframes y lluvias de ideas.",
      "url": "https://excalidraw.com/",
      "tags": [
        "Whiteboard",
        "Diagrams",
        "Sketch"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "jitter",
      "title": "Jitter",
      "description": "Herramienta de motion design en el navegador para animar interfaces y exportar vídeo, GIF o Lottie.",
      "url": "https://jitter.video/",
      "tags": [
        "Motion",
        "Animation",
        "Design"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "rive",
      "title": "Rive",
      "description": "Editor de animaciones interactivas con runtimes para web, iOS, Android y juegos. Animaciones ligeras con máquinas de estado.",
      "url": "https://rive.app/",
      "tags": [
        "Animation",
        "Interactive",
        "Runtime"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "ray-so",
      "title": "ray.so",
      "description": "Crea imágenes bonitas de fragmentos de código con temas y fondos personalizables.",
      "url": "https://ray.so/",
      "tags": [
        "Code",
        "Screenshots",
        "Share"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "penpot",
      "title": "Penpot",
      "description": "Herramienta de diseño y prototipado open source basada en estándares web (SVG, CSS). Alternativa gratuita a Figma, también autoalojable.",
      "url": "https://penpot.app/",
      "tags": [
        "Design",
        "Prototyping",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    }
  ],
  "components": [
    {
      "id": "shadcn-ui",
      "title": "Shadcn UI",
      "description": "Shadcn UI es una colección de componentes React reutilizables construidos con Radix UI y Tailwind CSS. Componentes accesibles y personalizables.",
      "url": "https://ui.shadcn.com/",
      "tags": [
        "Components",
        "React",
        "Tailwind"
      ],
      "pricing": "free"
    },
    {
      "id": "headless-ui",
      "title": "Headless UI",
      "description": "Headless UI ofrece componentes sin estilos totalmente accesibles. Diseñados por Tailwind Labs para integrarse perfectamente con Tailwind CSS.",
      "url": "https://headlessui.com/",
      "tags": [
        "Components",
        "React",
        "Accessible"
      ],
      "pricing": "free"
    },
    {
      "id": "daisyui",
      "title": "DaisyUI",
      "description": "DaisyUI es una biblioteca de componentes para Tailwind CSS. Ofrece clases semánticas y temas personalizables para desarrollo rápido.",
      "url": "https://daisyui.com/",
      "tags": [
        "Components",
        "Tailwind",
        "Themes"
      ],
      "pricing": "free"
    },
    {
      "id": "radix-ui",
      "title": "Radix UI",
      "description": "Radix UI proporciona primitivas de componentes accesibles sin estilos. Base perfecta para crear sistemas de diseño personalizados.",
      "url": "https://www.radix-ui.com/",
      "tags": [
        "Components",
        "Primitives",
        "Accessible"
      ],
      "pricing": "free"
    },
    {
      "id": "react-suite",
      "title": "React Suite",
      "description": "React Suite es una biblioteca de componentes React para aplicaciones empresariales. Incluye componentes complejos como tablas de datos y calendarios.",
      "url": "https://rsuitejs.com/",
      "tags": [
        "Components",
        "React",
        "Enterprise"
      ],
      "pricing": "free"
    },
    {
      "id": "chakra-ui",
      "title": "Chakra UI",
      "description": "Chakra UI es una biblioteca de componentes React simple y modular. Ofrece componentes accesibles con soporte para temas y modos oscuros.",
      "url": "https://chakra-ui.com/",
      "tags": [
        "Components",
        "React",
        "Modular"
      ],
      "pricing": "free"
    },
    {
      "id": "ant-design",
      "title": "Ant Design",
      "description": "Ant Design es un sistema de diseño empresarial con componentes React de alta calidad. Usado por Alibaba y miles de empresas.",
      "url": "https://ant.design/",
      "tags": [
        "Components",
        "React",
        "Enterprise"
      ],
      "pricing": "free"
    },
    {
      "id": "blueprint",
      "title": "Blueprint",
      "description": "Blueprint es una biblioteca de componentes React para aplicaciones web complejas. Optimizada para interfaces de datos densos y aplicaciones desktop.",
      "url": "https://blueprintjs.com/",
      "tags": [
        "Components",
        "React",
        "Complex"
      ],
      "pricing": "free"
    },
    {
      "id": "semantic-ui-react",
      "title": "Semantic UI React",
      "description": "Semantic UI React es la integración oficial de Semantic UI con React. Componentes declarativos y API intuitiva.",
      "url": "https://react.semantic-ui.com/",
      "tags": [
        "Components",
        "React",
        "Semantic"
      ],
      "pricing": "free"
    },
    {
      "id": "primer-react",
      "title": "Primer React",
      "description": "Primer React son los componentes React de GitHub. Sistema de diseño profesional usado en productos de GitHub.",
      "url": "https://primer.style/react/",
      "tags": [
        "Components",
        "React",
        "GitHub"
      ],
      "pricing": "free"
    },
    {
      "id": "evergreen",
      "title": "Evergreen",
      "description": "Evergreen es una biblioteca de componentes React de Segment. Diseñada para aplicaciones empresariales con componentes flexibles.",
      "url": "https://evergreen.segment.com/",
      "tags": [
        "Components",
        "React",
        "Segment"
      ],
      "pricing": "free"
    },
    {
      "id": "grommet",
      "title": "Grommet",
      "description": "Grommet es una biblioteca de componentes React centrada en accesibilidad. Incluye componentes para aplicaciones responsivas y accesibles.",
      "url": "https://v2.grommet.io/",
      "tags": [
        "Components",
        "React",
        "Accessible"
      ],
      "pricing": "free"
    },
    {
      "id": "aceternity-ui",
      "title": "Aceternity UI",
      "description": "Componentes animados para React con Tailwind y Motion. Copia y pega efectos llamativos para landings.",
      "url": "https://ui.aceternity.com/",
      "tags": [
        "Components",
        "Animated",
        "Tailwind"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "magic-ui",
      "title": "Magic UI",
      "description": "Más de 150 componentes animados open source, compatibles con shadcn/ui, para webs de producto.",
      "url": "https://magicui.design/",
      "tags": [
        "Components",
        "Animated",
        "shadcn"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "hyperui",
      "title": "HyperUI",
      "description": "Componentes de Tailwind CSS gratuitos en HTML puro, sin JavaScript. Copia, pega y adapta.",
      "url": "https://www.hyperui.dev/",
      "tags": [
        "Components",
        "Tailwind",
        "HTML"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "flowbite",
      "title": "Flowbite",
      "description": "Librería de componentes open source basada en Tailwind con versiones para React, Vue, Svelte y Figma.",
      "url": "https://flowbite.com/",
      "tags": [
        "Components",
        "Tailwind",
        "Design System"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "uiverse",
      "title": "Uiverse",
      "description": "Miles de elementos de UI creados por la comunidad en CSS y Tailwind: botones, loaders, checkboxes y más.",
      "url": "https://uiverse.io/",
      "tags": [
        "Components",
        "CSS",
        "Community"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "mui",
      "title": "MUI",
      "description": "La librería de componentes React más usada, basada en Material Design. Núcleo gratuito y componentes avanzados de pago.",
      "url": "https://mui.com/",
      "tags": [
        "Components",
        "React",
        "Material"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "mantine",
      "title": "Mantine",
      "description": "Más de 100 componentes y 50 hooks para React, con temas, formularios y modo oscuro integrados.",
      "url": "https://mantine.dev/",
      "tags": [
        "Components",
        "React",
        "Hooks"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "heroui",
      "title": "HeroUI",
      "description": "Librería de componentes React accesibles y bonitos construida sobre Tailwind y React Aria (antes NextUI).",
      "url": "https://www.heroui.com/",
      "tags": [
        "Components",
        "React",
        "Tailwind"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    }
  ],
  "inspirations": [
    {
      "id": "awwwards",
      "title": "Awwwards",
      "description": "Awwwards reconoce y promociona el talento de desarrolladores y diseñadores web. Galería de sitios web galardonados con diseños excepcionales.",
      "url": "https://www.awwwards.com/",
      "tags": [
        "Inspiration",
        "Awards",
        "Gallery"
      ],
      "pricing": "free"
    },
    {
      "id": "behance",
      "title": "Behance",
      "description": "Behance es la plataforma de Adobe para mostrar y descubrir trabajo creativo. Millones de proyectos de diseñadores de todo el mundo.",
      "url": "https://www.behance.net/",
      "tags": [
        "Inspiration",
        "Portfolio",
        "Adobe"
      ],
      "pricing": "free"
    },
    {
      "id": "css-design-awards",
      "title": "CSS Design Awards",
      "description": "CSS Design Awards es una plataforma que premia diseño web, UI, UX e innovación. Galería curada de sitios web excepcionales.",
      "url": "https://www.cssdesignawards.com/",
      "tags": [
        "Inspiration",
        "CSS",
        "Awards"
      ],
      "pricing": "free"
    },
    {
      "id": "siteinspire",
      "title": "SiteInspire",
      "description": "SiteInspire es una galería de los mejores diseños web. Curada manualmente con filtros por estilo, tipo y sujeto.",
      "url": "https://www.siteinspire.com/",
      "tags": [
        "Inspiration",
        "Gallery",
        "Curated"
      ],
      "pricing": "free"
    },
    {
      "id": "land-book",
      "title": "Land-book",
      "description": "Land-book recopila los mejores diseños de landing pages. Galería organizada por categorías e industrias.",
      "url": "https://land-book.com/",
      "tags": [
        "Inspiration",
        "Landing Pages",
        "Gallery"
      ],
      "pricing": "freemium"
    },
    {
      "id": "one-page-love",
      "title": "One Page Love",
      "description": "One Page Love es una galería de sitios web de una sola página. Inspiración para landing pages y sitios minimalistas.",
      "url": "https://onepagelove.com/",
      "tags": [
        "Inspiration",
        "One Page",
        "Minimal"
      ],
      "pricing": "free"
    },
    {
      "id": "muzli",
      "title": "Muzli",
      "description": "Muzli es la fuente de inspiración de diseñadores. Extensión de navegador que muestra contenido curado de diseño diariamente.",
      "url": "https://muz.li/",
      "tags": [
        "Inspiration",
        "Daily",
        "Curated"
      ],
      "pricing": "free"
    },
    {
      "id": "collect-ui",
      "title": "Collect UI",
      "description": "Collect UI es una galería de inspiración de diseño UI. Actualizada diariamente con componentes y patrones de interfaz.",
      "url": "https://collectui.com/",
      "tags": [
        "Inspiration",
        "UI",
        "Daily"
      ],
      "pricing": "free"
    },
    {
      "id": "mobbin",
      "title": "Mobbin",
      "description": "Mobbin es una biblioteca de screenshots de aplicaciones móviles. Perfecta para investigar patrones de diseño móvil.",
      "url": "https://mobbin.com/",
      "tags": [
        "Inspiration",
        "Mobile",
        "Screenshots"
      ],
      "pricing": "freemium"
    },
    {
      "id": "page-flows",
      "title": "Page Flows",
      "description": "Page Flows documenta flujos de usuario de productos populares. Videos de interacciones reales en aplicaciones conocidas.",
      "url": "https://pageflows.com/",
      "tags": [
        "Inspiration",
        "UX",
        "Flows"
      ],
      "pricing": "paid"
    },
    {
      "id": "refero",
      "title": "Refero",
      "description": "Refero es una colección de diseños de interfaces. Organizada por componentes y patrones de diseño específicos.",
      "url": "https://refero.design/",
      "tags": [
        "Inspiration",
        "UI",
        "Components"
      ],
      "pricing": "freemium"
    },
    {
      "id": "dribbble",
      "title": "Dribbble",
      "description": "Comunidad donde diseñadores comparten shots de interfaces, ilustración, branding y motion.",
      "url": "https://dribbble.com/",
      "tags": [
        "Inspiration",
        "Shots",
        "Designers"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "godly",
      "title": "Godly",
      "description": "Galería curada de las webs más impactantes, con vídeo de cada una para ver animaciones e interacciones.",
      "url": "https://godly.website/",
      "tags": [
        "Inspiration",
        "Web",
        "Curated"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "lapa-ninja",
      "title": "Lapa Ninja",
      "description": "Miles de landing pages organizadas por categoría, más UI kits y libros gratuitos.",
      "url": "https://www.lapa.ninja/",
      "tags": [
        "Inspiration",
        "Landing Pages",
        "Gallery"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "saas-landing-page",
      "title": "SaaS Landing Page",
      "description": "Galería de landing pages de productos SaaS organizadas por sección: héroes, pricing, testimonios y más.",
      "url": "https://saaslandingpage.com/",
      "tags": [
        "Inspiration",
        "SaaS",
        "Landing Pages"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "minimal-gallery",
      "title": "Minimal Gallery",
      "description": "Selección de webs minimalistas y bien diseñadas, actualizada a diario.",
      "url": "https://minimal.gallery/",
      "tags": [
        "Inspiration",
        "Minimal",
        "Web"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    }
  ],
  "librerias": [
    {
      "id": "animate-css",
      "title": "Animate.css",
      "description": "Animate.css es una biblioteca de animaciones CSS listas para usar. Incluye más de 80 animaciones diferentes fáciles de implementar.",
      "url": "https://animate.style/",
      "tags": [
        "Libraries",
        "CSS",
        "Animation"
      ],
      "pricing": "free"
    },
    {
      "id": "aos",
      "title": "AOS",
      "description": "AOS (Animate On Scroll) anima elementos al hacer scroll. Fácil de configurar con múltiples opciones de personalización.",
      "url": "https://michalsnik.github.io/aos/",
      "tags": [
        "Libraries",
        "Scroll",
        "Animation"
      ],
      "pricing": "free"
    },
    {
      "id": "gsap",
      "title": "GSAP",
      "description": "GSAP es la biblioteca de animación JavaScript profesional. Usada por Google, Adobe y millones de sitios para animaciones complejas.",
      "url": "https://greensock.com/gsap/",
      "tags": [
        "Libraries",
        "JavaScript",
        "Animation"
      ],
      "pricing": "free"
    },
    {
      "id": "particles-js",
      "title": "Particles.js",
      "description": "Particles.js es una biblioteca para crear partículas interactivas. Perfecta para fondos animados y efectos visuales atractivos.",
      "url": "https://particles.js.org/",
      "tags": [
        "Libraries",
        "Particles",
        "Interactive"
      ],
      "pricing": "free"
    },
    {
      "id": "three-js",
      "title": "Three.js",
      "description": "Three.js es una biblioteca JavaScript para crear gráficos 3D en el navegador. La más popular para WebGL y experiencias 3D.",
      "url": "https://threejs.org/",
      "tags": [
        "Libraries",
        "3D",
        "WebGL"
      ],
      "pricing": "free"
    },
    {
      "id": "chart-js",
      "title": "Chart.js",
      "description": "Chart.js es una biblioteca simple para crear gráficos responsivos. Ofrece 8 tipos de gráficos con animaciones fluidas.",
      "url": "https://www.chartjs.org/",
      "tags": [
        "Libraries",
        "Charts",
        "Data Visualization"
      ],
      "pricing": "free"
    },
    {
      "id": "d3-js",
      "title": "D3.js",
      "description": "D3.js es la biblioteca más poderosa para visualización de datos. Permite crear visualizaciones personalizadas y complejas.",
      "url": "https://d3js.org/",
      "tags": [
        "Libraries",
        "Data",
        "Visualization"
      ],
      "pricing": "free"
    },
    {
      "id": "motion",
      "title": "Motion",
      "description": "Librería de animación para React y JavaScript (antes Framer Motion). Animaciones de layout, gestos y scroll con una API sencilla.",
      "url": "https://motion.dev/",
      "tags": [
        "Animation",
        "React",
        "JavaScript"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "lenis",
      "title": "Lenis",
      "description": "Smooth scroll ligero y sin dependencias que respeta el scroll nativo. Se integra fácilmente con GSAP ScrollTrigger.",
      "url": "https://lenis.darkroom.engineering/",
      "tags": [
        "Smooth Scroll",
        "JavaScript",
        "Lightweight"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "swiper",
      "title": "Swiper",
      "description": "El slider táctil más usado: carruseles, galerías y efectos 3D con soporte para React, Vue y web components.",
      "url": "https://swiperjs.com/",
      "tags": [
        "Slider",
        "Touch",
        "Carousel"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "anime-js",
      "title": "Anime.js",
      "description": "Motor de animación JavaScript ligero para CSS, SVG, atributos DOM y objetos JS, con timelines y stagger.",
      "url": "https://animejs.com/",
      "tags": [
        "Animation",
        "JavaScript",
        "SVG"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "embla-carousel",
      "title": "Embla Carousel",
      "description": "Carrusel minimalista y sin estilos con física de arrastre fluida. Base de muchos sliders de shadcn/ui.",
      "url": "https://www.embla-carousel.com/",
      "tags": [
        "Carousel",
        "Lightweight",
        "React"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "floating-ui",
      "title": "Floating UI",
      "description": "Posiciona tooltips, popovers y menús desplegables de forma inteligente evitando colisiones con el viewport.",
      "url": "https://floating-ui.com/",
      "tags": [
        "Tooltips",
        "Popovers",
        "Positioning"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "animista",
      "title": "Animista",
      "description": "Biblioteca de animaciones CSS que puedes ajustar y copiar: entradas, salidas, textos y fondos.",
      "url": "https://animista.net/",
      "tags": [
        "CSS",
        "Animation",
        "Generator"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "atropos",
      "title": "Atropos",
      "description": "Efecto hover 3D con parallax por capas, para tarjetas y elementos interactivos.",
      "url": "https://atroposjs.com/",
      "tags": [
        "3D",
        "Parallax",
        "Hover"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    }
  ],
  "ia": [
    {
      "id": "midjourney",
      "title": "Midjourney",
      "description": "Midjourney es una herramienta de generación de imágenes con IA de alta calidad. Conocida por crear arte digital impresionante.",
      "url": "https://www.midjourney.com/",
      "tags": [
        "AI",
        "Image Generation",
        "Premium"
      ],
      "pricing": "paid"
    },
    {
      "id": "chatgpt",
      "title": "ChatGPT",
      "description": "ChatGPT de OpenAI genera imágenes desde descripciones de texto. Capaz de crear arte original y editar imágenes existentes.",
      "url": "https://chatgpt.com/",
      "tags": [
        "AI",
        "Image Generation",
        "OpenAI"
      ],
      "pricing": "freemium"
    },
    {
      "id": "stable-diffusion",
      "title": "Stable Diffusion",
      "description": "Stable Diffusion es un modelo de IA de código abierto para generación de imágenes. Alternativa gratuita ejecutable localmente.",
      "url": "https://stability.ai/",
      "tags": [
        "AI",
        "Open Source",
        "Images"
      ],
      "pricing": "free"
    },
    {
      "id": "claude",
      "title": "Claude",
      "description": "Claude es un asistente de IA de Anthropic enfocado en conversaciones útiles y seguras. Alternativa avanzada a ChatGPT.",
      "url": "https://claude.ai/",
      "tags": [
        "AI",
        "Chat",
        "Assistant"
      ],
      "pricing": "freemium"
    },
    {
      "id": "perplexity",
      "title": "Perplexity",
      "description": "Perplexity es un motor de búsqueda impulsado por IA que proporciona respuestas con fuentes. Combina búsqueda tradicional con IA.",
      "url": "https://www.perplexity.ai/",
      "tags": [
        "AI",
        "Search",
        "Research"
      ],
      "pricing": "freemium"
    },
    {
      "id": "gemini",
      "title": "Gemini",
      "description": "Gemini es el modelo de IA de Google que rivaliza con GPT-4. Multimodal con capacidades avanzadas de razonamiento.",
      "url": "https://gemini.google.com/",
      "tags": [
        "AI",
        "Google",
        "Multimodal"
      ],
      "pricing": "freemium"
    },
    {
      "id": "v0",
      "title": "v0",
      "description": "Generador de interfaces de Vercel: describe lo que quieres y obtén componentes React con Tailwind y shadcn/ui.",
      "url": "https://v0.dev/",
      "tags": [
        "AI",
        "UI Generation",
        "React"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "bolt",
      "title": "Bolt",
      "description": "Crea, ejecuta y despliega aplicaciones web completas desde el navegador a partir de un prompt.",
      "url": "https://bolt.new/",
      "tags": [
        "AI",
        "Full-stack",
        "Prototyping"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "lovable",
      "title": "Lovable",
      "description": "Construye aplicaciones web describiéndolas en lenguaje natural, con integración de Supabase y GitHub.",
      "url": "https://lovable.dev/",
      "tags": [
        "AI",
        "Apps",
        "No-code"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "cursor",
      "title": "Cursor",
      "description": "Editor de código basado en VS Code con IA integrada para escribir, editar y entender código.",
      "url": "https://cursor.com/",
      "tags": [
        "AI",
        "Code Editor",
        "Developers"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "relume",
      "title": "Relume",
      "description": "Genera sitemaps y wireframes de webs con IA y expórtalos a Figma o Webflow.",
      "url": "https://www.relume.io/",
      "tags": [
        "AI",
        "Sitemaps",
        "Wireframes"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "recraft",
      "title": "Recraft",
      "description": "Generador de imágenes con IA que también crea vectores e iconos editables con estilo consistente.",
      "url": "https://www.recraft.ai/",
      "tags": [
        "AI",
        "Vector",
        "Images"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "ideogram",
      "title": "Ideogram",
      "description": "Generador de imágenes con IA especialmente bueno renderizando texto legible dentro de la imagen.",
      "url": "https://ideogram.ai/",
      "tags": [
        "AI",
        "Images",
        "Typography"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "krea",
      "title": "Krea",
      "description": "Generación y mejora de imágenes y vídeo con IA en tiempo real, con upscaler integrado.",
      "url": "https://www.krea.ai/",
      "tags": [
        "AI",
        "Images",
        "Real-time"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "stitch",
      "title": "Stitch",
      "description": "Herramienta de Google que genera diseños de interfaz y su código front-end a partir de un prompt o un boceto.",
      "url": "https://stitch.withgoogle.com/",
      "tags": [
        "AI",
        "UI Design",
        "Google"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "uizard",
      "title": "Uizard",
      "description": "Diseña prototipos de apps y webs con IA a partir de texto, capturas o bocetos a mano.",
      "url": "https://uizard.io/",
      "tags": [
        "AI",
        "Prototyping",
        "Wireframes"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    }
  ],
  "mockups": [
    {
      "id": "shots-so",
      "title": "Shots.so",
      "description": "Convierte capturas en mockups atractivos con dispositivos, fondos y sombras directamente en el navegador.",
      "url": "https://shots.so/",
      "tags": [
        "Mockups",
        "Screenshots",
        "Devices"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "mockuuups-studio",
      "title": "Mockuuups Studio",
      "description": "Miles de mockups de dispositivos en escenas reales. Arrastra tu diseño y exporta.",
      "url": "https://mockuuups.studio/",
      "tags": [
        "Mockups",
        "Devices",
        "Scenes"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "previewed",
      "title": "Previewed",
      "description": "Mockups 3D y animados de dispositivos para presentar apps y webs, editables online.",
      "url": "https://previewed.app/",
      "tags": [
        "Mockups",
        "3D",
        "Animated"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "freebiesbug",
      "title": "Freebiesbug",
      "description": "Recopilación de mockups PSD y Figma gratuitos, además de UI kits y fuentes.",
      "url": "https://freebiesbug.com/",
      "tags": [
        "Mockups",
        "PSD",
        "Figma"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "rotato",
      "title": "Rotato",
      "description": "App de Mac para crear mockups 3D animados de dispositivos con calidad de vídeo de producto.",
      "url": "https://rotato.app/",
      "tags": [
        "Mockups",
        "3D",
        "Animation"
      ],
      "pricing": "paid",
      "addedAt": "2026-11-29"
    },
    {
      "id": "placeit",
      "title": "Placeit",
      "description": "Miles de mockups, plantillas de vídeo y diseños de marca editables online, sin Photoshop.",
      "url": "https://placeit.net/",
      "tags": [
        "Mockups",
        "Templates",
        "Branding"
      ],
      "pricing": "paid",
      "addedAt": "2026-11-30"
    },
    {
      "id": "mockey",
      "title": "Mockey",
      "description": "Generador de mockups con IA para productos, dispositivos y ropa, con muchas plantillas gratuitas.",
      "url": "https://mockey.ai/",
      "tags": [
        "Mockups",
        "AI",
        "Products"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "graphicburger",
      "title": "GraphicBurger",
      "description": "Mockups PSD, UI kits e iconos gratuitos de calidad para uso personal y comercial.",
      "url": "https://graphicburger.com/",
      "tags": [
        "Mockups",
        "PSD",
        "Freebies"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "pixelbuddha",
      "title": "Pixelbuddha",
      "description": "Mockups, fuentes y gráficos creados por diseñadores, con una sección gratuita amplia.",
      "url": "https://pixelbuddha.net/",
      "tags": [
        "Mockups",
        "PSD",
        "Templates"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "angle",
      "title": "Angle",
      "description": "Mockups de dispositivos en Figma y Sketch con perspectivas y ángulos listos para tus pantallas.",
      "url": "https://angle.sh/",
      "tags": [
        "Mockups",
        "Figma",
        "Devices"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "pixeden",
      "title": "Pixeden",
      "description": "Mockups PSD de packaging, papelería y dispositivos, con una colección gratuita.",
      "url": "https://www.pixeden.com/",
      "tags": [
        "Mockups",
        "PSD",
        "Packaging"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "mockup-free",
      "title": "Mockup Free",
      "description": "Directorio de mockups PSD gratuitos organizados por categoría: dispositivos, papelería, ropa y más.",
      "url": "https://mockupfree.co/",
      "tags": [
        "Mockups",
        "PSD",
        "Free"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "mockups-design",
      "title": "Mockups Design",
      "description": "Mockups PSD premium gratuitos de descarga directa: dispositivos, papelería, packaging y ropa.",
      "url": "https://mockups-design.com/",
      "tags": [
        "Mockups",
        "PSD",
        "Free"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "mockup-world",
      "title": "Mockup World",
      "description": "Mockup World ofrece miles de mockups gratuitos para presentar diseños. Incluye dispositivos, packaging, ropa y más.",
      "url": "https://www.mockupworld.co/",
      "tags": [
        "Tools",
        "Mockups",
        "Free"
      ],
      "pricing": "free"
    },
    {
      "id": "ls-graphics",
      "title": "Ls.graphics",
      "description": "Ls.graphics ofrece mockups y ilustraciones de alta calidad para presentaciones profesionales. Su colección incluye recursos tanto gratuitos como premium para diferentes necesidades de diseño.",
      "url": "https://www.ls.graphics/",
      "tags": [
        "Illustrations",
        "Mockups",
        "Premium"
      ],
      "pricing": "freemium"
    }
  ],
  "templates": [
    {
      "id": "html5-up",
      "title": "HTML5 UP",
      "description": "Plantillas HTML5 responsive y gratuitas con licencia Creative Commons.",
      "url": "https://html5up.net/",
      "tags": [
        "Templates",
        "HTML",
        "Responsive"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "cruip",
      "title": "Cruip",
      "description": "Plantillas de landing y SaaS en Tailwind CSS para React, Next.js y Vue, con varias gratuitas.",
      "url": "https://cruip.com/",
      "tags": [
        "Templates",
        "Tailwind",
        "Landing"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "astro-themes",
      "title": "Astro Themes",
      "description": "Directorio oficial de temas para Astro: blogs, portfolios, documentación y landings.",
      "url": "https://astro.build/themes/",
      "tags": [
        "Templates",
        "Astro",
        "Blogs"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "vercel-templates",
      "title": "Vercel Templates",
      "description": "Plantillas y starters listos para desplegar con Next.js, SvelteKit, Astro y más.",
      "url": "https://vercel.com/templates",
      "tags": [
        "Templates",
        "Next.js",
        "Starters"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "figma-community",
      "title": "Figma Community",
      "description": "Miles de UI kits, wireframes, plantillas y plugins compartidos por la comunidad de Figma.",
      "url": "https://www.figma.com/community",
      "tags": [
        "Templates",
        "UI Kits",
        "Figma"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "tailwind-plus",
      "title": "Tailwind Plus",
      "description": "Componentes y plantillas oficiales del equipo de Tailwind CSS (antes Tailwind UI). Pago único.",
      "url": "https://tailwindcss.com/plus",
      "tags": [
        "Templates",
        "Tailwind",
        "UI Blocks"
      ],
      "pricing": "paid",
      "addedAt": "2026-11-29"
    },
    {
      "id": "start-bootstrap",
      "title": "Start Bootstrap",
      "description": "Plantillas y temas de Bootstrap gratuitos y open source: landings, portfolios, dashboards y blogs.",
      "url": "https://startbootstrap.com/",
      "tags": [
        "Templates",
        "Bootstrap",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "tailwind-awesome",
      "title": "Tailwind Awesome",
      "description": "Directorio curado de plantillas, UI kits y componentes hechos con Tailwind CSS.",
      "url": "https://www.tailwindawesome.com/",
      "tags": [
        "Templates",
        "Tailwind",
        "Directory"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "themewagon",
      "title": "ThemeWagon",
      "description": "Plantillas HTML, Bootstrap, React y Tailwind, con cientos gratuitas.",
      "url": "https://themewagon.com/",
      "tags": [
        "Templates",
        "Bootstrap",
        "React"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "framer-marketplace",
      "title": "Framer Marketplace",
      "description": "Plantillas, componentes y plugins para Framer, muchos gratuitos y listos para publicar.",
      "url": "https://www.framer.com/marketplace/",
      "tags": [
        "Templates",
        "Framer",
        "No-code"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "webflow-templates",
      "title": "Webflow Templates",
      "description": "Marketplace oficial de plantillas de Webflow para portfolios, SaaS, blogs y e-commerce.",
      "url": "https://webflow.com/templates",
      "tags": [
        "Templates",
        "Webflow",
        "No-code"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "hugo-themes",
      "title": "Hugo Themes",
      "description": "Directorio oficial de temas para el generador de sitios estáticos Hugo.",
      "url": "https://themes.gohugo.io/",
      "tags": [
        "Templates",
        "Hugo",
        "Static"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "shadcnblocks",
      "title": "Shadcnblocks",
      "description": "Bloques y plantillas listos para copiar construidos con shadcn/ui y Tailwind.",
      "url": "https://www.shadcnblocks.com/",
      "tags": [
        "Templates",
        "shadcn",
        "Blocks"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "landingfolio",
      "title": "Landingfolio",
      "description": "Inspiración y componentes de landing pages con plantillas para Figma y Tailwind.",
      "url": "https://www.landingfolio.com/",
      "tags": [
        "Templates",
        "Landing Pages",
        "Inspiration"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "colorlib-templates",
      "title": "Colorlib Templates",
      "description": "Cientos de plantillas HTML gratuitas de Colorlib para casi cualquier tipo de web.",
      "url": "https://colorlib.com/wp/templates/",
      "tags": [
        "Templates",
        "HTML",
        "Bootstrap"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    }
  ],
  "3d": [
    {
      "id": "spline",
      "title": "Spline",
      "description": "Diseña escenas 3D interactivas en el navegador y publícalas en tu web con un embed o código.",
      "url": "https://spline.design/",
      "tags": [
        "3D",
        "Web",
        "Interactive"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "blender",
      "title": "Blender",
      "description": "Suite 3D open source completa: modelado, animación, render, simulación y edición de vídeo.",
      "url": "https://www.blender.org/",
      "tags": [
        "3D",
        "Modeling",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "blenderkit",
      "title": "BlenderKit",
      "description": "Biblioteca de modelos, materiales y HDRIs integrada directamente en Blender.",
      "url": "https://www.blenderkit.com/",
      "tags": [
        "3D",
        "Models",
        "Materials"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "poly-haven",
      "title": "Poly Haven",
      "description": "HDRIs, texturas y modelos 3D de alta calidad con licencia CC0.",
      "url": "https://polyhaven.com/",
      "tags": [
        "3D",
        "HDRI",
        "Textures"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "sketchfab",
      "title": "Sketchfab",
      "description": "Plataforma para publicar, descubrir y descargar modelos 3D, con miles gratuitos.",
      "url": "https://sketchfab.com/",
      "tags": [
        "3D",
        "Models",
        "Viewer"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "vectary",
      "title": "Vectary",
      "description": "Herramienta de diseño 3D en el navegador para crear escenas, mockups y visores interactivos.",
      "url": "https://www.vectary.com/",
      "tags": [
        "3D",
        "Web",
        "Design"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "poly-pizza",
      "title": "Poly Pizza",
      "description": "Miles de modelos 3D low poly gratuitos, la mayoría con licencia CC0.",
      "url": "https://poly.pizza/",
      "tags": [
        "3D",
        "Low Poly",
        "Models"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "kenney",
      "title": "Kenney",
      "description": "Packs de assets 2D y 3D con licencia CC0, muy usados en prototipos y juegos.",
      "url": "https://kenney.nl/assets",
      "tags": [
        "3D",
        "Game Assets",
        "CC0"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "ambientcg",
      "title": "ambientCG",
      "description": "Texturas PBR, HDRIs y modelos con licencia CC0 para cualquier uso.",
      "url": "https://ambientcg.com/",
      "tags": [
        "3D",
        "Textures",
        "PBR"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "quaternius",
      "title": "Quaternius",
      "description": "Packs de modelos 3D low poly gratuitos: personajes animados, naturaleza, vehículos y más.",
      "url": "https://quaternius.com/",
      "tags": [
        "3D",
        "Low Poly",
        "Characters"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "mixamo",
      "title": "Mixamo",
      "description": "Servicio gratuito de Adobe para riggear personajes 3D y aplicarles miles de animaciones.",
      "url": "https://www.mixamo.com/",
      "tags": [
        "3D",
        "Animation",
        "Characters"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "womp",
      "title": "Womp",
      "description": "Modelado 3D sencillo en el navegador basado en formas blandas, pensado para empezar sin experiencia.",
      "url": "https://womp.com/",
      "tags": [
        "3D",
        "Modeling",
        "Beginner"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "free3d",
      "title": "Free3D",
      "description": "Biblioteca con miles de modelos 3D gratuitos en formatos OBJ, FBX, Blend y más.",
      "url": "https://free3d.com/",
      "tags": [
        "3D",
        "Models",
        "Library"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "meshy",
      "title": "Meshy",
      "description": "Genera modelos 3D texturizados a partir de texto o imágenes con IA.",
      "url": "https://www.meshy.ai/",
      "tags": [
        "3D",
        "AI",
        "Generation"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "fab",
      "title": "Fab",
      "description": "Marketplace de Epic Games con modelos, materiales y assets 3D, con contenido gratuito cada semana.",
      "url": "https://www.fab.com/",
      "tags": [
        "3D",
        "Marketplace",
        "Assets"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    }
  ],
  "hosting": [
    {
      "id": "vercel",
      "title": "Vercel",
      "description": "Plataforma de despliegue de los creadores de Next.js, con previews por rama y funciones serverless.",
      "url": "https://vercel.com/",
      "tags": [
        "Hosting",
        "Next.js",
        "Serverless"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "netlify",
      "title": "Netlify",
      "description": "Hosting para webs estáticas y frameworks modernos con formularios, funciones y despliegue desde Git.",
      "url": "https://www.netlify.com/",
      "tags": [
        "Hosting",
        "Jamstack",
        "Forms"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "cloudflare-pages",
      "title": "Cloudflare Pages",
      "description": "Hosting sobre la red global de Cloudflare con ancho de banda ilimitado en el plan gratuito.",
      "url": "https://pages.cloudflare.com/",
      "tags": [
        "Hosting",
        "CDN",
        "Edge"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "github-pages",
      "title": "GitHub Pages",
      "description": "Publica webs estáticas directamente desde un repositorio de GitHub, gratis.",
      "url": "https://pages.github.com/",
      "tags": [
        "Hosting",
        "Static",
        "GitHub"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "render",
      "title": "Render",
      "description": "Hosting para webs estáticas, APIs, workers y bases de datos con plan gratuito.",
      "url": "https://render.com/",
      "tags": [
        "Hosting",
        "Backend",
        "Databases"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "railway",
      "title": "Railway",
      "description": "Despliega apps y bases de datos en segundos desde GitHub con una consola visual.",
      "url": "https://railway.com/",
      "tags": [
        "Hosting",
        "Backend",
        "Databases"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-29"
    },
    {
      "id": "firebase-hosting",
      "title": "Firebase Hosting",
      "description": "Hosting de Google con CDN global, SSL y despliegues desde la CLI, con plan gratuito.",
      "url": "https://firebase.google.com/products/hosting",
      "tags": [
        "Hosting",
        "Google",
        "CDN"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "surge",
      "title": "Surge",
      "description": "Publica webs estáticas desde la terminal con un solo comando.",
      "url": "https://surge.sh/",
      "tags": [
        "Hosting",
        "Static",
        "CLI"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "koyeb",
      "title": "Koyeb",
      "description": "Plataforma serverless para desplegar apps, APIs y contenedores en todo el mundo.",
      "url": "https://www.koyeb.com/",
      "tags": [
        "Hosting",
        "Serverless",
        "Containers"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "deno-deploy",
      "title": "Deno Deploy",
      "description": "Despliega JavaScript y TypeScript en el edge en segundos, con plan gratuito generoso.",
      "url": "https://deno.com/deploy",
      "tags": [
        "Hosting",
        "Edge",
        "JavaScript"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "supabase",
      "title": "Supabase",
      "description": "Backend completo sobre Postgres: base de datos, autenticación, almacenamiento y funciones.",
      "url": "https://supabase.com/",
      "tags": [
        "Backend",
        "Postgres",
        "Auth"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "neon",
      "title": "Neon",
      "description": "Postgres serverless con ramas de base de datos y escalado a cero, con plan gratuito.",
      "url": "https://neon.com/",
      "tags": [
        "Database",
        "Postgres",
        "Serverless"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "coolify",
      "title": "Coolify",
      "description": "Alternativa open source y autoalojada a Vercel, Netlify y Heroku para tu propio servidor.",
      "url": "https://coolify.io/",
      "tags": [
        "Hosting",
        "Self-hosted",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "fly-io",
      "title": "Fly.io",
      "description": "Ejecuta apps y bases de datos cerca de tus usuarios en regiones de todo el mundo. Pago por uso.",
      "url": "https://fly.io/",
      "tags": [
        "Hosting",
        "Containers",
        "Global"
      ],
      "pricing": "paid",
      "addedAt": "2026-11-30"
    },
    {
      "id": "gitlab-pages",
      "title": "GitLab Pages",
      "description": "Publica webs estáticas desde un repositorio de GitLab con CI/CD integrado.",
      "url": "https://docs.gitlab.com/user/project/pages/",
      "tags": [
        "Hosting",
        "Static",
        "GitLab"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "heroku",
      "title": "Heroku",
      "description": "La plataforma PaaS clásica para desplegar aplicaciones con git push.",
      "url": "https://www.heroku.com/",
      "tags": [
        "Hosting",
        "PaaS",
        "Backend"
      ],
      "pricing": "paid",
      "addedAt": "2026-11-30"
    }
  ],
  "apis": [
    {
      "id": "public-apis",
      "title": "Public APIs",
      "description": "Lista colaborativa con cientos de APIs públicas gratuitas organizadas por categoría.",
      "url": "https://github.com/public-apis/public-apis",
      "tags": [
        "APIs",
        "Directory",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "jsonplaceholder",
      "title": "JSONPlaceholder",
      "description": "API REST falsa y gratuita para prototipos y pruebas: posts, usuarios, comentarios y más.",
      "url": "https://jsonplaceholder.typicode.com/",
      "tags": [
        "APIs",
        "Mock",
        "Testing"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "open-meteo",
      "title": "Open-Meteo",
      "description": "API meteorológica open source sin clave para uso no comercial, con previsiones y datos históricos.",
      "url": "https://open-meteo.com/",
      "tags": [
        "APIs",
        "Weather",
        "No Key"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "rest-countries",
      "title": "REST Countries",
      "description": "Información de todos los países: capitales, monedas, idiomas, banderas y más.",
      "url": "https://restcountries.com/",
      "tags": [
        "APIs",
        "Countries",
        "Data"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "pokeapi",
      "title": "PokéAPI",
      "description": "API pública con datos de Pokémon, ideal para practicar consumo de APIs y proyectos de portfolio.",
      "url": "https://pokeapi.co/",
      "tags": [
        "APIs",
        "Practice",
        "Games"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "lorem-picsum",
      "title": "Lorem Picsum",
      "description": "Imágenes de relleno aleatorias por URL con el tamaño que necesites, basadas en fotos de Unsplash.",
      "url": "https://picsum.photos/",
      "tags": [
        "APIs",
        "Placeholder",
        "Images"
      ],
      "pricing": "free",
      "addedAt": "2026-11-29"
    },
    {
      "id": "tmdb-api",
      "title": "TMDB API",
      "description": "API gratuita de The Movie Database con datos de películas, series, actores e imágenes.",
      "url": "https://developer.themoviedb.org/docs",
      "tags": [
        "APIs",
        "Movies",
        "Data"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "nasa-apis",
      "title": "NASA APIs",
      "description": "APIs públicas de la NASA: imagen astronómica del día, fotos de Marte, asteroides y más.",
      "url": "https://api.nasa.gov/",
      "tags": [
        "APIs",
        "Space",
        "Images"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "rick-and-morty-api",
      "title": "Rick and Morty API",
      "description": "API REST y GraphQL con personajes, lugares y episodios de Rick and Morty. Ideal para practicar.",
      "url": "https://rickandmortyapi.com/",
      "tags": [
        "APIs",
        "Practice",
        "GraphQL"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "dummyjson",
      "title": "DummyJSON",
      "description": "API falsa con productos, usuarios, carritos y autenticación para prototipos y pruebas.",
      "url": "https://dummyjson.com/",
      "tags": [
        "APIs",
        "Mock",
        "Testing"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "random-user",
      "title": "Random User",
      "description": "Genera datos de usuarios aleatorios con nombre, foto, dirección y más, como un Lorem Ipsum de personas.",
      "url": "https://randomuser.me/",
      "tags": [
        "APIs",
        "Mock",
        "Users"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "unsplash-api",
      "title": "Unsplash API",
      "description": "API oficial de Unsplash para buscar y mostrar fotos de alta calidad en tus apps.",
      "url": "https://unsplash.com/developers",
      "tags": [
        "APIs",
        "Images",
        "Photos"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "hoppscotch",
      "title": "Hoppscotch",
      "description": "Cliente de APIs open source y ligero en el navegador para probar REST, GraphQL y WebSockets.",
      "url": "https://hoppscotch.io/",
      "tags": [
        "APIs",
        "Testing",
        "Open Source"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    },
    {
      "id": "postman",
      "title": "Postman",
      "description": "Plataforma para diseñar, probar y documentar APIs, con colecciones compartidas.",
      "url": "https://www.postman.com/",
      "tags": [
        "APIs",
        "Testing",
        "Collaboration"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "mockaroo",
      "title": "Mockaroo",
      "description": "Genera datos de prueba realistas en CSV, JSON o SQL y crea APIs mock.",
      "url": "https://www.mockaroo.com/",
      "tags": [
        "APIs",
        "Mock Data",
        "Generator"
      ],
      "pricing": "freemium",
      "addedAt": "2026-11-30"
    },
    {
      "id": "nominatim",
      "title": "Nominatim",
      "description": "Geocodificación gratuita sobre OpenStreetMap: convierte direcciones en coordenadas y viceversa.",
      "url": "https://nominatim.org/",
      "tags": [
        "APIs",
        "Maps",
        "Geocoding"
      ],
      "pricing": "free",
      "addedAt": "2026-11-30"
    }
  ]
};

export default resources;
