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
}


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
        "{{CSS}}": (AQUI / "estilo.css").read_text(encoding="utf-8"),
        "{{THREE}}": (AQUI / "three-r128.js").read_text(encoding="utf-8"),
        "{{MODULO}}": "\n".join((AQUI / "modulos" / f"{f}.js").read_text(encoding="utf-8") for f in m.get("archivos", [nombre])),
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
