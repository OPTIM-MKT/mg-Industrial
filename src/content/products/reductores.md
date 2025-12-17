---
# --- 1. Identificación Básica ---
title: "Reductores Modulares Estándar SEW EURODRIVE"
description: "Reductores helicoidales, cónico-helicoidales y de ejes paralelos de la serie modular. Versatilidad y eficiencia para aplicaciones de par bajo y medio."
image: "./images/reductores.jpg" # Imagen representativa de varios tipos de reductores modulares
category: "reductores" # Usamos la categoría 'reductores' (diferente de 'reductores-industriales')
brand: "SEW EURODRIVE"
isFeatured: false
pubDate: 2025-12-17
isDraft: false

# --- 2. Especificaciones Técnicas Clave (Generales) ---
keyFeatures:
  - "Alta eficiencia y bajos costos operativos."
  - "Diseño compacto y adaptable a diversas posiciones de montaje."
  - "Soluciones rentables para la mayoría de las aplicaciones de transmisión de potencia."
  - "Amplia gama de accesorios y opciones de eje."

applications:
  - "Pequeños y medianos transportadores."
  - "Bombas y Ventiladores (aplicaciones simples)."
  - "Líneas de ensamblaje automatizadas."
  - "Mesas giratorias y posicionamiento."

powerRange: "Acorde al motor acoplado (Generalmente hasta 75 kW)"
voltage: "N/A (Sólo Reductor)"
mounting: "Montaje en pie, brida o eje hueco."

# --- 3. Recursos y Enlaces (Generales de Reductores) ---
datasheetLink: "https://www.sew-eurodrive.com/catalogo-reductores-modulares.pdf" # Reemplaza con el enlace real
brochureLink: "https://www.sew-eurodrive.com/guia-selecion-reductores.pdf" # Reemplaza con el enlace real

# --- 4. Listado de Productos/Series Específicas (Models) ---
# Aquí listamos las series modulares que ya incluimos en 'motorreductores', pero esta vez destacamos que se venden como reductores solos.
models:
  - name: "SERIE R (Reductores Helicoidales de Ejes Coaxiales)"
    partNumber: "R-SERIES-R"
    specs:
      [
        "El caballo de batalla de la transmisión de potencia.",
        "Máxima eficiencia entre los reductores helicoidales.",
        "Diseño en línea, ideal para reemplazar reductores existentes.",
      ]
    # price: 0.00
    # currency: "USD"

  - name: "SERIE K (Reductores Cónico-Helicoidales)"
    partNumber: "K-SERIES-R"
    specs:
      [
        "Entrega de par en ángulo recto (90°).",
        "Versatilidad de montaje y alto par para su tamaño.",
        "Ideales cuando la geometría de la máquina es una restricción.",
      ]

  - name: "SERIE S (Reductores de Corona Sin Fin - Helicoidal)"
    partNumber: "S-SERIES-R"
    specs:
      [
        "Gran reducción de velocidad en un espacio limitado.",
        "Características de auto-bloqueo en ciertas relaciones.",
        "Operación muy silenciosa.",
      ]

  - name: "SERIE F (Reductores Helicoidales de Ejes Paralelos)"
    partNumber: "F-SERIES-R"
    specs:
      [
        "Diseño plano y compacto.",
        "Permite instalaciones donde la altura es crítica.",
        "Excelente eficiencia de transmisión.",
      ]

  - name: "SERIE W (Reductores Spiroplan®)"
    partNumber: "W-SERIES-R"
    specs:
      [
        "Reductores de carcasa de aluminio, muy ligeros y limpios.",
        "Excelente opción para aplicaciones en la industria alimentaria o entornos sensibles.",
        "Diseño de engranajes único y patentado.",
      ]
---

## Introducción a la Selección de Reductores

Los **reductores** son esenciales para adecuar la velocidad del motor a la velocidad de la aplicación, multiplicando a su vez el par motor. En muchas instalaciones industriales, el cliente ya tiene un motor existente (o prefiere una marca específica) y solo necesita la caja reductora.

### El Corazón del Sistema Modular

Las series R, K, S y F conforman el núcleo del sistema modular de SEW EURODRIVE. Esta modularidad no solo permite configurar el reductor perfecto para cada necesidad, sino que también facilita enormemente el manejo de inventario de refacciones y agiliza los tiempos de reparación.

Como distribuidores autorizados, nuestro servicio de asesoría se centra en calcular la relación de reducción (`$i$`), el par nominal (`$T_{N}$`) y el factor de servicio adecuado para garantizar que el reductor seleccionado cumpla o exceda las demandas de su máquina sin incurrir en costos innecesarios.

---

Ahora tienes dos archivos separados para Reductores, diferenciados por su categoría y aplicación:

1.  `sew-eurodrive-reductores-industriales.md` (`category: reductores-industriales`)
2.  `sew-eurodrive-reductores-estandar.md` (`category: reductores`)

¿Te gustaría que te muestre un ejemplo de cómo generar un listado de todas las categorías de productos que tienes ahora en tu sitio de Astro?
