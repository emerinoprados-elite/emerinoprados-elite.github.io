#!/usr/bin/env python3
"""Junta el núcleo común, Three.js y el módulo de un sistema en un único index.html autocontenido.

Uso:  python3 _taller3d/construir.py embrague
Sale: taller-embrague/index.html  (+ fuentes.css y fuentes/ copiadas del motor)

Si el simulador ya está en contenido.json, ejecuta después herramientas/generar.py:
rellena su cabecera SEO (la plantilla sale con noindex hasta entonces).
"""
import shutil, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
WEB = AQUI.parent

MODULOS = {
    "embrague": dict(
        carpeta="taller-embrague",
        archivos=["_engranajes", "embrague"],
        titulo="Taller 3D del embrague: despiece, montaje y averías del embrague",
        descripcion="Simulador 3D del embrague: explora sus 12 piezas, pisa el pedal para ver cómo embraga y patina, móntalo y desmóntalo en orden y diagnostica averías reales de taller.",
        eyebrow="⚙️ Embrague monodisco · Mando hidráulico",
        h1="Taller 3D <b>del embrague</b>",
        canvas="Embrague de un turismo en 3D",
        buscar="Simulador 3D educativo de un embrague de coche. Se gira el modelo, se pisa el pedal para ver cómo el diafragma libera el disco y cómo patina en el punto de fricción, se monta y desmonta pieza a pieza y se diagnostican averías de taller. Estética de taller nocturno con acento naranja, al estilo de un videojuego.",
    ),
    "caja": dict(
        carpeta="taller-caja-cambios",
        archivos=["_engranajes", "caja_tres_ejes"],
        titulo="Taller 3D de la caja de cambios de ejes paralelos: tres ejes, 6 marchas y sincronizadores",
        descripcion="Simulador 3D de una caja de cambios manual de ejes paralelos de tres ejes (primario, intermediario y secundario) con 6 marchas sincronizadas y marcha atrás: cambia de marcha, mira el flujo de par y los sincronizadores, móntala, desmóntala y diagnostica averías.",
        buscar="Simulador 3D educativo de una caja de cambios manual de ejes paralelos de tres ejes: el primario mueve al intermediario por la toma constante y el intermediario al secundario. Seis marchas sincronizadas, cuarta directa y marcha atrás. Se cambia de marcha con una palanca en H, se ve qué piñones transmiten el par y cómo actúan los sincronizadores, se monta, se desmonta y se diagnostican averías. Estética de taller nocturno con acento naranja.",
        eyebrow="⚙️ Ejes paralelos · Tres ejes · 6 marchas",
        h1="Taller 3D <b>caja de cambios</b>",
        canvas="Caja de cambios de ejes paralelos de tres ejes en 3D",
    ),
    "caja-simple": dict(
        carpeta="taller-caja-simplificada",
        archivos=["_engranajes", "caja_dos_ejes"],
        titulo="Taller 3D de la caja de cambios simplificada: dos ejes con diferencial incorporado",
        descripcion="Simulador 3D de una caja de cambios simplificada de dos ejes con el diferencial dentro, de 6 marchas sincronizadas y marcha atrás: el giro entra por el primario y sale por el secundario hacia el piñón de ataque y la corona.",
        buscar="Simulador 3D educativo de una caja de cambios simplificada de dos ejes, primario y secundario, con el diferencial incorporado, típica de los turismos de tracción delantera. Seis marchas y marcha atrás sincronizadas; el secundario mueve la corona del diferencial por el piñón de ataque. Se cambia de marcha, se ve el flujo de par, se monta, se desmonta y se diagnostican averías. Estética de taller nocturno con acento naranja.",
        eyebrow="⚙️ Simplificada · Dos ejes · Con diferencial",
        h1="Taller 3D <b>caja simplificada</b>",
        canvas="Caja de cambios simplificada de dos ejes con diferencial en 3D",
    ),
    "tr-delantera": dict(
        carpeta="taller-transmision-delantera",
        archivos=["_engranajes", "_transmision", "transmision_delantera"],
        titulo="Taller 3D de la transmisión de tracción delantera: palieres, homocinéticas, bujes y diferencial",
        descripcion="Simulador 3D de la transmisión de un coche de tracción delantera: diferencial en la caja, palieres con juntas trípode y homocinéticas, semieje intermedio, bujes y ruedas. Acelera, gira el volante, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de la transmisión de tracción delantera: diferencial abierto dentro del transeje, palieres con junta trípode y junta homocinética, fuelles, semieje intermedio, rodamientos de rueda, bujes y ruedas que giran con el volante. Se acelera, se gira y se ve cómo trabaja el diferencial en curva y con una rueda en hielo. Estética de taller nocturno con acento naranja.",
        eyebrow="🛞 Taller 3D · Tracción delantera",
        h1="Transmisión <b>delantera</b>",
        canvas="Transmisión de tracción delantera en 3D",
    ),
    "tr-trasera": dict(
        carpeta="taller-transmision-trasera",
        archivos=["_engranajes", "_transmision", "transmision_trasera"],
        titulo="Taller 3D de la transmisión de propulsión trasera: árbol, crucetas, grupo cónico y diferencial",
        descripcion="Simulador 3D de la transmisión de un coche de propulsión trasera: árbol de transmisión con crucetas y soporte central, puente trasero con piñón de ataque, corona y diferencial, semiejes y ruedas. Acelera, gira, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de la transmisión de propulsión trasera: motor y caja longitudinales, árbol de transmisión en dos tramos con junta deslizante, crucetas y soporte central, puente trasero rígido con grupo cónico (piñón de ataque y corona), diferencial abierto, semiejes y ruedas. Se acelera, se gira el volante y se ve el diferencial en curva y con una rueda en hielo. Estética de taller nocturno con acento naranja.",
        eyebrow="🛞 Taller 3D · Propulsión trasera",
        h1="Transmisión <b>trasera</b>",
        canvas="Transmisión de propulsión trasera en 3D",
    ),
    "tr-4x4": dict(
        carpeta="taller-transmision-4x4",
        archivos=["_engranajes", "_transmision", "transmision_4x4"],
        titulo="Taller 3D de la transmisión 4x4 conectable: 2H, 4H, 4L, transferencia, reductora y bujes libres",
        descripcion="Simulador 3D de una transmisión 4x4 conectable: caja de transferencia con reductora y acoplamiento 2H/4H/4L, árboles delantero y trasero, grupo delantero con palieres homocinéticos y bujes de rueda libre, y puente trasero. Acelera, gira, cambia de modo, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de la transmisión de un todoterreno 4x4 conectable: caja de transferencia con reductora epicicloidal, manguito de acoplamiento y cadena a la salida delantera, sin diferencial central; modos 2H, 4H y 4L; árboles delantero y trasero con crucetas, grupo delantero con palieres homocinéticos y bujes de rueda libre, y puente trasero rígido con semiejes. Se ve qué gira en cada modo, qué pasa con una rueda en hielo y por qué no se usa el 4H en asfalto. Estética de taller nocturno con acento naranja.",
        eyebrow="🛞 Taller 3D · 4x4 conectable",
        h1="Transmisión <b>4x4</b>",
        canvas="Transmisión 4x4 conectable con caja de transferencia en 3D",
    ),
    "frenos": dict(
        carpeta="taller-frenos",
        archivos=["_transmision", "frenos"],
        titulo="Taller 3D de frenos y ruedas: disco, pinza, pastillas, circuito hidráulico y ABS",
        descripcion="Simulador 3D del freno de disco y la rueda: pedal, servofreno, bomba, grupo ABS, tuberías, latiguillo, pinza flotante, pastillas, disco, sensor ABS y apriete de tornillos en cruz. Frena, mira el ABS actuar, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de frenos y ruedas: freno de disco ventilado con pinza flotante, pastillas y soporte, latiguillo, tuberías, bomba de freno con depósito, servofreno y pedal, grupo hidráulico del ABS con sensor y anillo fónico, rueda y tornillos que se aprietan en cruz. Se frena con el pedal, el disco se calienta y en hielo se ve la diferencia entre frenar con ABS y sin ABS. Estética de taller nocturno con acento naranja.",
        eyebrow="🛞 Taller 3D · Frenos y ruedas",
        h1="Taller 3D <b>frenos</b>",
        canvas="Freno de disco, circuito hidráulico y ABS en 3D",
    ),
    "suspension": dict(
        carpeta="taller-suspension",
        archivos=["_transmision", "suspension"],
        titulo="Taller 3D de suspensión y dirección: McPherson, estabilizadora y cremallera",
        descripcion="Simulador 3D de la suspensión McPherson y la dirección de cremallera: trapecio, rótula, amortiguador, muelle, copela, mangueta, barra estabilizadora, bieletas, cremallera, rótulas de dirección, columna y volante. Gira el volante, pasa baches, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de la suspensión delantera McPherson y la dirección de cremallera: trapecios con silentblocks, rótulas, amortiguadores con muelle y copela, manguetas, barra estabilizadora con bieletas, cremallera con bieletas y rótulas de dirección, columna con cruceta y volante. Se gira el volante y se ven los ángulos Ackermann, se pasan baches con amortiguadores buenos y gastados y se ve trabajar la estabilizadora. Estética de taller nocturno con acento naranja.",
        eyebrow="🛞 Taller 3D · Suspensión y dirección",
        h1="Taller 3D <b>suspensión</b>",
        canvas="Suspensión McPherson y dirección de cremallera en 3D",
    ),
    "doble-embrague": dict(
        carpeta="taller-doble-embrague",
        archivos=["_engranajes", "_transmision", "_dct", "doble_embrague"],
        titulo="Taller 3D del doble embrague: caja pilotada DCT con K1, K2, mecatrónica y ejes concéntricos",
        descripcion="Simulador 3D del doble embrague en aceite de una caja pilotada de 8 marchas: volante bimasa, carcasa de arrastre, embragues K1 y K2, pistones, ejes macizo y hueco, sensores, bomba y mecatrónica. Mira la preselección y el cruce de embragues en cada cambio, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo del doble embrague de una caja de cambios pilotada (DCT o DSG) de 8 marchas: dos embragues multidisco en baño de aceite, uno dentro del otro; K1 mueve el eje primario macizo de las marchas impares y K2 el eje hueco de las pares. Se acelera en D o en manual y se ve cómo la mecatrónica preselecciona la marcha siguiente en el eje libre y cruza la presión de un embrague al otro sin cortar la tracción. Estética de taller nocturno con acento naranja.",
        eyebrow="⚙️ Taller 3D · Doble embrague",
        h1="Doble <b>embrague</b>",
        canvas="Doble embrague en aceite de una caja pilotada en 3D",
    ),
    "caja-dct": dict(
        carpeta="taller-caja-pilotada",
        archivos=["_engranajes", "_transmision", "_dct", "caja_dct"],
        titulo="Taller 3D de la caja pilotada de doble embrague de 8 marchas: primarios concéntricos, preselección y mecatrónica",
        descripcion="Simulador 3D de una caja pilotada de doble embrague (DCT) de 8 marchas: primario macizo para las impares, primario hueco para las pares y la R, secundario con ruedas locas, sincronizadores, horquillas, mecatrónica, reenvío de la R y diferencial. Mira la marcha preseleccionada, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de una caja de cambios pilotada de doble embrague (DCT o DSG) de 8 marchas y marcha atrás: dos primarios concéntricos unidos a K1 y K2, secundario con ruedas locas y piñón de salida, sincronizadores 1-3, 5-7, 2-4, 6-8 y R, horquillas con actuadores hidráulicos, mecatrónica, eje de reenvío y diferencial. Se conduce en D o en manual y se ve la marcha preseleccionada en el otro primario y el cruce de embragues. Estética de taller nocturno con acento naranja.",
        eyebrow="⚙️ Taller 3D · Caja pilotada 8V",
        h1="Caja <b>pilotada</b>",
        canvas="Caja de cambios pilotada de doble embrague de 8 marchas en 3D",
    ),
    "caja-auto": dict(
        carpeta="taller-caja-automatica",
        archivos=["_engranajes", "_transmision", "caja_auto"],
        titulo="Taller 3D de la caja automática: convertidor de par, trenes epicicloidales, embragues y frenos",
        descripcion="Simulador 3D de una caja automática de convertidor: impulsor, turbina, estator, embrague de anulación, bomba, tres trenes epicicloidales con sus embragues y frenos multidisco, cuerpo de válvulas, eje de salida y trinquete de aparcamiento. Usa P, R, N y D, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de una caja de cambios automática con convertidor de par (impulsor, turbina, estator con rueda libre y embrague de anulación), bomba de aceite, trenes epicicloidales con planetario, satélites, portasatélites y corona, embragues y frenos multidisco, cuerpo de válvulas, eje de salida y trinquete de aparcamiento. Se conduce con P, R, N y D y se ve el deslizamiento del convertidor, la multiplicación de par y qué elementos se aplican en cada marcha. Estética de taller nocturno con acento naranja.",
        eyebrow="⚙️ Taller 3D · Caja automática",
        h1="Caja <b>automática</b>",
        canvas="Caja de cambios automática con convertidor de par y trenes epicicloidales en 3D",
    ),
    "dir-electrica": dict(
        carpeta="taller-direccion-electrica",
        archivos=["_engranajes", "_transmision", "_direccion", "dir_electrica"],
        titulo="Taller 3D de la dirección asistida eléctrica: sensor de par, motor, centralita y cremallera",
        descripcion="Simulador 3D de la dirección asistida eléctrica de columna: sensor de par y ángulo, motor con reductor de sinfín, centralita, columna, cremallera, bieletas y ruedas. Gira el volante parado y en marcha, mira el esfuerzo y la asistencia, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de la dirección asistida eléctrica (EPS) de columna: barra de torsión con sensor de par y de ángulo, motor eléctrico sin escobillas con reductor de tornillo sinfín y corona, centralita, columna con cardán, cremallera, bieletas con rótulas, manguetas y ruedas. Se ve cómo la asistencia baja con la velocidad y qué pasa sin asistencia. Estética de taller nocturno con acento naranja.",
        eyebrow="🛞 Taller 3D · Dirección eléctrica",
        h1="Dirección <b>eléctrica</b>",
        canvas="Dirección asistida eléctrica en 3D",
    ),
    "dir-hidraulica": dict(
        carpeta="taller-direccion-hidraulica",
        archivos=["_engranajes", "_transmision", "_direccion", "dir_hidraulica"],
        titulo="Taller 3D de la dirección asistida hidráulica: bomba, válvula rotativa y cilindro de la cremallera",
        descripcion="Simulador 3D de la dirección asistida hidráulica: bomba de paletas, depósito, tuberías de alta y retorno, válvula rotativa, cremallera con cilindro y pistón, bieletas y ruedas. Gira el volante, mira qué cámara recibe la presión, monta, desmonta y diagnostica averías.",
        buscar="Simulador 3D educativo de la dirección asistida hidráulica: bomba de paletas movida por el motor, depósito con filtro, latiguillo de alta presión y tubo de retorno, válvula rotativa con barra de torsión en el piñón, cremallera con cilindro de doble cámara y pistón, columna, volante, bieletas y ruedas. Se ve la presión ir a cada cámara al girar y qué pasa con el motor parado. Estética de taller nocturno con acento naranja.",
        eyebrow="🛞 Taller 3D · Dirección hidráulica",
        h1="Dirección <b>hidráulica</b>",
        canvas="Dirección asistida hidráulica en 3D",
    ),
    "vehiculo": dict(
        carpeta="taller-vehiculo",
        archivos=["_engranajes", "_transmision", "_dct", "_incrustar", "+embrague", "+doble_embrague", "+caja_dos_ejes", "+caja_tres_ejes", "+caja_dct", "+caja_auto", "vehiculo", "_configurador", "_bloqueo"],
        titulo="Taller 3D del coche completo: motor, embrague, caja, transmisión, frenos, suspensión y dirección",
        descripcion="Simulador 3D de un coche completo de tracción delantera: motor transversal, embrague, caja con diferencial, palieres, suspensión, dirección, frenos con ABS, escape, depósito y batería. Conduce con embrague y marchas, monta el coche en orden, desmóntalo y diagnostica averías.",
        buscar="Simulador 3D educativo de un coche completo de tracción delantera: carrocería monocasco, subchasis, motor transversal de cuatro cilindros con pistones a la vista, embrague, caja de cambios manual con diferencial, palieres homocinéticos, suspensión McPherson delantera y eje torsional trasero, dirección de cremallera con columna y volante, frenos de disco delante y de tambor detrás con circuito hidráulico y ABS, escape con catalizador, depósito de combustible y batería. Se conduce con embrague, cinco marchas, acelerador, freno y volante, y se ve el giro llegar del motor a las ruedas; el motor se cala si se suelta mal el embrague. Estética de taller nocturno con acento naranja.",
        eyebrow="🚗 Taller 3D · Coche completo",
        h1="Taller 3D <b>coche completo</b>",
        canvas="Coche completo de tracción delantera en 3D",
    ),
}


# Familias: modelos del mismo sistema, con pestañas para pasar de uno a otro (solo salen los que existen)
FAMILIAS = [
    ("Embragues", [("embrague", "Monodisco"), ("doble-embrague", "Doble embrague")]),
    ("Cajas de cambio", [("caja", "Ejes paralelos"), ("caja-simple", "Simplificada"), ("caja-dct", "Pilotada 8V"), ("caja-auto", "Automática")]),
    ("Transmisiones", [("tr-delantera", "Delantera"), ("tr-trasera", "Trasera"), ("tr-4x4", "4x4")]),
    ("Suspensión y dirección", [("suspension", "McPherson"), ("dir-electrica", "Dir. eléctrica"), ("dir-hidraulica", "Dir. hidráulica")]),
]


def modelos(nombre):
    for titulo, lista in FAMILIAS:
        lista = [(k, t) for k, t in lista if k in MODULOS]
        if nombre in dict(lista) and len(lista) > 1:
            enlaces = "".join(
                f'<a href="../{MODULOS[k]["carpeta"]}/" target="_top"' + (' aria-current="page"' if k == nombre else "") + f">{t}</a>"
                for k, t in lista)
            return f'<nav class="modelos" aria-label="{titulo}: elige el modelo">{enlaces}</nav>'
    return ""


def modulo(f):
    """Código de un módulo. Con '+' delante, el taller se guarda en window.MODS para meterlo dentro de otro."""
    if f.startswith("+"):
        n = f[1:]
        return (AQUI / "modulos" / f"{n}.js").read_text(encoding="utf-8") + f"\nwindow.MODS=window.MODS||{{}}; window.MODS['{n}']=window.TALLER;\n"
    return (AQUI / "modulos" / f"{f}.js").read_text(encoding="utf-8")


def construir(nombre):
    m = MODULOS[nombre]
    plantilla = (AQUI / "plantilla.html").read_text(encoding="utf-8")
    trozos = {
        "{{TITULO}}": m["titulo"],
        "{{DESCRIPCION}}": m["descripcion"],
        "{{BUSCAR}}": m["buscar"],
        "{{EYEBROW}}": m["eyebrow"],
        "{{H1}}": m["h1"],
        "{{CANVAS}}": m["canvas"],
        "{{MODELOS}}": modelos(nombre),
        "{{CSS}}": (AQUI / "estilo.css").read_text(encoding="utf-8"),
        "{{THREE}}": (AQUI / "three-r128.js").read_text(encoding="utf-8"),
        "{{MODULO}}": (WEB / "assets" / "niveles.js").read_text(encoding="utf-8") + "\n" + "\n".join(modulo(f) for f in ["_sonido"] + m.get("archivos", [nombre])),
        "{{NUCLEO}}": (AQUI / "nucleo.js").read_text(encoding="utf-8"),
    }
    html = plantilla
    for k, v in trozos.items():   # Three.js y el código van al final para no reemplazar dentro de ellos
        html = html.replace(k, v)
    dest = WEB / m["carpeta"]
    dest.mkdir(exist_ok=True)
    (dest / "index.html").write_text(html, encoding="utf-8")
    shutil.copy(WEB / "taller-motor" / "fuentes.css", dest / "fuentes.css")
    shutil.copytree(WEB / "taller-motor" / "fuentes", dest / "fuentes", dirs_exist_ok=True)
    print(f"{dest / 'index.html'}  ({len(html) // 1024} KB)")


if __name__ == "__main__":
    for n in sys.argv[1:] or MODULOS:
        construir(n)
