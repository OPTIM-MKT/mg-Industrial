---
# --- 1. Identificación Básica ---
title: "Motores Eléctricos y Servomotores"
description: "La fuerza motriz de la industria. Desde motores de CA estándar robustos y eficientes hasta servomotores de alta dinámica y precisión."
image: "./images/motor.webp"
category: "motores"
brand: "SEW EURODRIVE"
isFeatured: true
pubDate: 2025-12-29
isDraft: false

# --- 2. Especificaciones Técnicas Clave (Generales) ---
keyFeatures:
  - "Sistema modular DR..: Millones de combinaciones posibles."
  - "Eficiencia energética líder: Opciones IE3 e IE4 (LSPM)."
  - "Tecnología de frenado segura y robusta (Frenos BE/BM)."
  - "Diseños higiénicos y antiexplosivos certificados (ATEX)."

applications:
  - "Accionamiento de bombas, ventiladores y cintas transportadoras."
  - "Máquinas de envasado de alta velocidad (Servos)."
  - "Entornos asépticos en industria farmacéutica y alimentaria."
  - "Posicionamiento lineal preciso."

powerRange: "0.09 kW hasta 225 kW (Motores CA) / Par pico hasta 600 Nm (Servos)"
voltage: "220V - 690V (CA) / 400V - 460V (Servos)"
mounting: "Patas (B3), Brida (B5/B14), Eje hueco."

# --- 3. Recursos y Enlaces ---
datasheetLink: "https://www.sew-eurodrive.com/os/dud/?tab=documentation"
brochureLink: "https://www.sew-eurodrive.com/products/motors/index.html"

# --- 4. Listado de Productos agrupados ---
models:
  # ==========================================
  # GRUPO: Motores de CA (Asíncronos y Síncronos)
  # ==========================================
  - name: "Motores de CA DR.. y DT56 (1 velocidad)"
    group: "Motores de CA"
    partNumber: "SERIE-DR"
    specs:
      [
        "El estándar mundial de modularidad (Serie DR..).",
        "Disponibles en todas las clases de eficiencia (IE1 a IE4).",
        "Diseño compacto y optimizado térmicamente.",
      ]

  - name: "Motores de polos conmutables DR (2 velocidades)"
    group: "Motores de CA"
    partNumber: "SERIE-DR-2SPEED"
    specs:
      [
        "Dos velocidades de funcionamiento fijas.",
        "Cambio de velocidad simple mediante conmutación de polos.",
        "Ideal para aplicaciones de transporte con marcha rápida/lenta.",
      ]

  - name: "Motores DR..J con tecnología LSPM"
    group: "Motores de CA"
    partNumber: "SERIE-DRJ-LSPM"
    specs:
      [
        "Line Start Permanent Magnet: Híbrido asíncrono/síncrono.",
        "Velocidad constante bajo carga (sincronismo).",
        "Eficiencia IE4 en el tamaño de un motor estándar.",
      ]

  - name: "Motores par DRM.."
    group: "Motores de CA"
    partNumber: "SERIE-DRM"
    specs:
      [
        "Diseñados para operar con el rotor bloqueado (par de retención).",
        "Ideal para aplicaciones de tensado y pinzas.",
        "Sustituye sistemas hidráulicos complejos.",
      ]

  - name: "Motorreductores asépticos DAS.."
    group: "Motores de CA"
    partNumber: "SERIE-DAS"
    specs:
      [
        "Diseño higiénico sin aletas de refrigeración ni ventilador.",
        "Superficie lisa para evitar acumulación de bacterias.",
        "Protección IP66 e IP69K (lavado a alta presión).",
      ]

  - name: "Motores antiexplosivos EDR.."
    group: "Motores de CA"
    partNumber: "SERIE-EDR"
    specs:
      [
        "Cumplimiento estricto de directivas ATEX e IECEx.",
        "Seguridad para zonas 1/21 y 2/22 (Gas y Polvo).",
        "Mismo rendimiento que la serie estándar.",
      ]

  # ==========================================
  # GRUPO: Accesorios y Opciones (CON ENLACES)
  # ==========================================
  # - name: "Frenos y sistemas de control de freno"
  #   group: "Accesorios y opciones"
  #   link: "https://www.sew-eurodrive.com.mx/productos/motores/motores_de_ca/accesorios_y_opciones/frenos_y_control_del_freno/frenos_y_control_del_freno.html"
  #   partNumber: "ACC-BRAKES"
  #   specs:
  #     [
  #       "Frenos de disco de seguridad (BE/BM) integrados.",
  #       "Sistemas de rectificador para control rápido.",
  #       "Desbloqueo manual opcional para mantenimiento.",
  #     ]

  # - name: "Encoders y realimentación"
  #   group: "Accesorios y opciones"
  #   link: "https://www.sew-eurodrive.com.mx/productos/motores/motores_de_ca/accesorios_y_opciones/encoder/encoder.html"
  #   partNumber: "ACC-ENCODER"
  #   specs:
  #     [
  #       "Encoders incrementales y absolutos integrados.",
  #       "Detección de velocidad y posición precisa.",
  #       "Integración oculta bajo la tapa del ventilador.",
  #     ]

  # ==========================================
  # GRUPO: Servomotores
  # ==========================================
  - name: "Servomotores síncronos CMP.. (High Dynamic)"
    group: "Servomotores"
    partNumber: "SERIE-CMP"
    specs:
      [
        "Inercia del rotor muy baja para máxima dinámica.",
        "Aceleraciones extremas para ciclos cortos.",
        "Compactos y potentes.",
      ]

  - name: "Servomotores síncronos CM.. (High Inertia)"
    group: "Servomotores"
    partNumber: "SERIE-CM"
    specs:
      [
        "Inercia media/alta para control de cargas pesadas.",
        "Excelente calidad de regulación y marcha suave.",
        "Ideal para mover grandes masas (eje. pórticos).",
      ]

  - name: "Servomotores CMDV (Accionamiento compacto)"
    group: "Servomotores"
    partNumber: "SERIE-CMDV"
    specs:
      [
        "Integración compacta de servomotor.",
        "Diseño encapsulado para aplicaciones específicas.",
      ]

  - name: "Servomotores asíncronos DRL.."
    group: "Servomotores"
    partNumber: "SERIE-DRL"
    specs:
      [
        "Regulación dinámica basada en tecnología de jaula de ardilla.",
        "Alta inercia intrínseca respecto al motor síncrono.",
        "Puente entre el motor estándar y el servo puro.",
      ]

  # ==========================================
  # GRUPO: Movimiento Lineal
  # ==========================================
  - name: "Motores Lineales Síncronos SL2"
    group: "Movimiento línea"
    partNumber: "SERIE-SL2"
    specs:
      [
        "Accionamiento directo sin elementos de transmisión mecánica.",
        "Velocidades de hasta 6 m/s con precisión micrométrica.",
        "Sin desgaste mecánico (sin contacto).",
      ]

  - name: "Cilindros Eléctricos CMS.."
    group: "Movimiento línea"
    partNumber: "SERIE-CMS"
    specs:
      [
        "Sustituto eficiente de cilindros neumáticos e hidráulicos.",
        "Lubricación por baño de aceite de por vida.",
        "Fácil integración con variadores SEW.",
      ]
---

## Motores SEW: El corazón del movimiento

La gama de motores de **SEW EURODRIVE** es legendaria por su modularidad. No importa si necesitas un motor simple para una cinta transportadora o un servomotor de ultra-precisión para un robot delta; todo se basa en una plataforma coherente.

### Claves de la gama

1.  **Serie DR.. (Motores CA):** Es el estándar global. Permite configurar millones de variantes (frenos, encoders, ventilación forzada, protección IP) sobre una base común.
2.  **Serie CMP/CM (Servos):** Potencia concentrada. Los motores CMP son perfectos cuando la velocidad de reacción lo es todo (envasado, pick & place), mientras que los CM manejan cargas pesadas con suavidad.
3.  **Seguridad y Ambiente:** Desde motores **EDR** para zonas explosivas hasta los motores **DAS** para la industria alimentaria que se pueden lavar con agua a presión.
