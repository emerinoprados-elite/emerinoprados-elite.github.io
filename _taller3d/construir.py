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
        titulo="Taller 3D del embrague: despiece, montaje y averías del embrague",
        descripcion="Simulador 3D del embrague: explora sus 12 piezas, pisa el pedal para ver cómo embraga y patina, móntalo y desmóntalo en orden y diagnostica averías reales de taller.",
        eyebrow="⚙️ Embrague monodisco · Mando hidráulico",
        h1="Taller 3D <b>del embrague</b>",
        canvas="Embrague de un turismo en 3D",
        buscar="Simulador 3D educativo de un embrague de coche. Se gira el modelo, se pisa el pedal para ver cómo el diafragma libera el disco y cómo patina en el punto de fricción, se monta y desmonta pieza a pieza y se diagnostican averías de taller. Estética de taller nocturno con acento naranja, al estilo de un videojuego.",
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
        "{{MODULO}}": (AQUI / "modulos" / f"{nombre}.js").read_text(encoding="utf-8"),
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
