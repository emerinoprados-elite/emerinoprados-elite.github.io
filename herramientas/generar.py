#!/usr/bin/env python3
"""Genera la web de Eduardo Merino a partir de contenido.json.

Uso:  python3 herramientas/generar.py

Crea o actualiza: portada, una página por sección, vídeos, progreso, sobre mí,
los datos de buscadores (título, descripción, Open Graph, schema.org) y la guía
de texto de cada herramienta, sitemap.xml, robots.txt, llms.txt, llms-full.txt,
manifest.webmanifest y la lista de archivos de sw.js.
Todo el contenido sale escrito en el HTML, para que lo lean buscadores e IA sin
ejecutar JavaScript.
"""
import hashlib, html, json, re, datetime
from pathlib import Path
from urllib.parse import quote

RAIZ = Path(__file__).resolve().parent.parent
HERR = RAIZ / "herramientas"
D = json.loads((RAIZ / "contenido.json").read_text(encoding="utf-8"))
WEB = D["web"].rstrip("/") + "/"
CANAL = D.get("canal", "")
SUSCRIBIR = CANAL.rstrip("/") + "?sub_confirmation=1" if CANAL else ""
CORREO = D.get("correo", "")
AUTOR = D["autor"]["nombre"]
MARCA = D.get("marca", "Taller Élite")   # nombre del sitio (dominio tallerelite.org); el autor sigue siendo Eduardo Merino
LEMA = "La élite se construye día a día"
SECCIONES = D["secciones"]
SEC = {s["id"]: s for s in SECCIONES}
ITEMS = D["items"]
NIVELES = {1: "Nivel básico", 2: "Nivel medio", 3: "Nivel avanzado"}
ID_AUTOR = WEB + "#autor"
ID_WEB = WEB + "#web"

e = lambda t: html.escape(str(t), quote=True)
ICONO_YT = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>'


def items_de(sec_id):
    if sec_id == "juegos":
        return [i for i in ITEMS if i.get("reto")]
    return [i for i in ITEMS if i["seccion"] == sec_id or sec_id in i.get("otras_secciones", [])]


def id_video(url):
    m = re.search(r"(?:youtu\.be/|v=|shorts/|embed/|live/)([A-Za-z0-9_-]{11})", url or "")
    return m.group(1) if m else ""


def yt(clase, texto, cual="canal"):
    url = SUSCRIBIR if cual == "suscribir" else CANAL
    icono = ICONO_YT + " " if cual == "canal" else ""
    return f'<a class="btn {clase}" href="{e(url)}" target="_blank" rel="noopener">{icono}{texto}</a>'


def og_imagen(clave):
    p = RAIZ / "assets" / "og" / f"{clave}.png"
    return WEB + f"assets/og/{clave}.png" if p.exists() else WEB + "assets/og/web.png"


# ---------- cabecera, pie y <head> comunes ----------

def menu(actual, r):
    """Cabecera: marca y menú corto. Los simuladores van agrupados en un desplegable (en el móvil, en el menú ☰)."""
    listas = [x for x in SECCIONES if x["id"] != "cursos" and items_de(x["id"])]
    pronto = [x for x in SECCIONES if x["id"] != "cursos" and not items_de(x["id"])]
    cur = lambda u: ' aria-current="page"' if u == actual else ""
    def enlace_sec(x):
        n = len(items_de(x["id"]))
        return f'<a href="{r}{x["id"]}/"{cur(x["id"] + "/")}><span aria-hidden="true">{x["icono"]}</span> {e(x["titulo"])}<small>{n} {"simulador" if n == 1 else "simuladores"}</small></a>'
    sims = "".join(enlace_sec(x) for x in listas)
    prox = "".join(f'<a href="{r}{x["id"]}/"{cur(x["id"] + "/")}><span aria-hidden="true">{x["icono"]}</span> {e(x["menu"])}</a>' for x in pronto)
    en_sims = any(actual == x["id"] + "/" for x in SECCIONES if x["id"] != "cursos")
    resto = [("cursos/", "Autoaprendizaje"), ("videos/", "Vídeos"), ("sobre-mi/", "Sobre mí"), ("contacto/", "Contacto")]
    otros = "".join(f'<a class="nav-a" href="{r}{u}"{cur(u)}>{t}</a>' for u, t in resto)
    return f'''<header class="cab">
  <a class="logo" href="{r or './'}" aria-label="{MARCA}, inicio">
    <img src="{r}assets/emblema.svg" alt="" width="44" height="44">
    <span><b>TALLER <span class="grad">ÉLITE</span></b><i>por {AUTOR}</i></span>
  </a>
  <div class="menu">
    <input type="checkbox" id="menu-t" class="menu-t" aria-label="Abrir o cerrar el menú">
    <label for="menu-t" class="menu-b" aria-hidden="true"><span></span><span></span><span></span></label>
    <nav aria-label="Principal">
      <div class="desp">
        <a class="nav-a{" activo" if en_sims else ""}" href="{r}taller3d/">Simuladores <span aria-hidden="true" class="flecha">▾</span></a>
        <div class="panel-desp">
          <p class="tit-desp">Disponibles</p>{sims}
          <p class="tit-desp">Próximamente</p><div class="pronto">{prox}</div>
        </div>
      </div>
      {otros}
      {yt("yt peq", "YouTube")}
    </nav>
  </div>
</header>'''


def pie(r):
    listas = [x for x in SECCIONES if x["id"] != "cursos" and items_de(x["id"])]
    sims = "".join(f'<li><a href="{r}{x["id"]}/">{e(x["titulo"])}</a></li>' for x in listas)
    return f'''<footer class="pie">
  <div class="pie-in">
    <div class="pie-marca">
      <a class="logo" href="{r or './'}"><img src="{r}assets/emblema.svg" alt="" width="40" height="40"><b>TALLER <span class="grad">ÉLITE</span></b></a>
      <p>Simuladores interactivos de mecánica y electricidad del automóvil, creados por el profesor {AUTOR}.</p>
      <p class="lema-pie">«{LEMA}»</p>
      <div class="botones">{yt("yt peq", "Canal de YouTube")}{yt("peq", "🔔 Suscríbete", "suscribir")}</div>
    </div>
    <div><h3>Simuladores</h3><ul>{sims}</ul></div>
    <div><h3>Aprende</h3><ul><li><a href="{r}cursos/">Autoaprendizaje</a></li><li><a href="{r}videos/">Vídeos</a></li><li><a href="{r}progreso/">Mi progreso</a></li></ul></div>
    <div><h3>Proyecto</h3><ul><li><a href="{r}sobre-mi/">Sobre mí</a></li><li><a href="{r}contacto/">Contacto</a></li><li><a href="{r}privacidad/">Privacidad</a></li></ul></div>
  </div>
  <p class="legal">© {datetime.date.today().year} {MARCA} · {AUTOR}. Sin cookies y sin registro.</p>
</footer>'''


def metas(url, titulo, desc, imagen, grafo, indexar=True, tipo="website"):
    v = ""
    if D.get("verificacion_google"):
        v += f'\n<meta name="google-site-verification" content="{e(D["verificacion_google"])}">'
    if D.get("verificacion_bing"):
        v += f'\n<meta name="msvalidate.01" content="{e(D["verificacion_bing"])}">'
    ld = json.dumps({"@context": "https://schema.org", "@graph": grafo}, ensure_ascii=False, indent=1)
    return f'''<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="{"index, follow, max-image-preview:large, max-snippet:-1" if indexar else "noindex, follow"}">
<link rel="canonical" href="{url}">
<meta name="author" content="{AUTOR}">{v}
<meta property="og:type" content="{tipo}">
<meta property="og:site_name" content="{MARCA}">
<meta property="og:locale" content="es_ES">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{imagen}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
{ld}
</script>'''


def migas(pasos):
    return {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": n + 1, "name": t, "item": u} for n, (t, u) in enumerate(pasos)]}


def nodos_base():
    persona = {"@type": "Person", "@id": ID_AUTOR, "name": AUTOR, "url": WEB,
               "description": D["autor"]["descripcion"], "knowsAbout": ["Mecánica del automóvil", "Electricidad del automóvil", "Motor de combustión", "Metrología", "Mantenimiento de vehículos", "Vehículos eléctricos", "Vehículos híbridos", "Sistemas ADAS"]}
    if D["autor"].get("cargo"):
        persona["jobTitle"] = D["autor"]["cargo"]
    if CANAL:
        persona["sameAs"] = [CANAL]
    sitio = {"@type": "WebSite", "@id": ID_WEB, "url": WEB, "name": MARCA,
             "alternateName": [f"{MARCA} · {AUTOR}", WEB.split("//")[1].strip("/")],
             "inLanguage": "es", "publisher": {"@id": ID_AUTOR}, "author": {"@id": ID_AUTOR},
             "description": "Simuladores interactivos de mecánica, motor y electricidad con sus vídeos explicativos."}
    return [sitio, persona]


def pagina(ruta, titulo, desc, cuerpo, actual, grafo, indexar=True, scripts=(), imagen=None):
    profundo = ruta.count("/")
    r = "../" * profundo
    url = WEB + (ruta[:-len("index.html")] if ruta.endswith("index.html") else ruta)
    extra = "".join(f'\n<script src="{r}{s}" defer></script>' for s in scripts)
    doc = f'''<!DOCTYPE html>
<html lang="es" data-raiz="{r}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{metas(url, titulo, desc, imagen or og_imagen("web"), grafo, indexar)}
<meta name="theme-color" content="#14161B">
<link rel="manifest" href="{r}manifest.webmanifest">
<link rel="icon" href="{r}assets/emblema.svg" type="image/svg+xml">
<link rel="icon" href="{r}assets/icono-192.png" type="image/png">
<link rel="apple-touch-icon" href="{r}assets/apple-touch-icon.png">
<link rel="stylesheet" href="{r}assets/estilos.css">
<script src="{r}assets/web.js" defer></script>{extra}
</head>
<body>
{menu(actual, r)}
<main>
{cuerpo}
</main>
{pie(r)}
</body>
</html>
'''
    doc = doc.replace('data-yt="canal"', f'href="{e(CANAL)}" target="_blank" rel="noopener"')
    doc = doc.replace('data-yt="suscribir"', f'href="{e(SUSCRIBIR)}" target="_blank" rel="noopener"')
    escribir(ruta, doc, url, indexar)


# ---------- piezas de contenido ----------

def tarjeta(i, r, con_video=False):
    s = SEC[i["seccion"]]
    vid = id_video(i.get("video"))
    video = ""
    vista = RAIZ / "assets" / "vistas" / f'{i["id"]}.webp'
    if con_video == "vista" and vista.exists():
        video = (f'<a class="vista" href="{r}{i["archivo"]}" aria-label="Practicar con {e(i["titulo"])}">'
                 f'<img src="{r}assets/vistas/{i["id"]}.webp" alt="Simulador: {e(i["titulo"])}" loading="lazy">'
                 f'<span class="vista-btn">▶ Practica ahora</span></a>')
    elif con_video and vid:
        video = (f'<div class="video"><iframe loading="lazy" title="Vídeo: {e(i["titulo"])}" '
                 f'src="https://www.youtube-nocookie.com/embed/{vid}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>')
    boton_v = (f'<a class="btn yt" href="{e(i["video"])}" target="_blank" rel="noopener">{ICONO_YT} Ver el vídeo</a>' if i.get("video")
               else f'<span class="btn" aria-disabled="true" title="El vídeo aún no está publicado">{ICONO_YT} Vídeo próximamente</span>')
    return f'''<article class="tarjeta">
  <h3><span class="em" aria-hidden="true">{i.get("icono", "🔧")}</span><a href="{r}{i["archivo"]}">{e(i["titulo"])}</a></h3>
  <div class="etiquetas"><span>{e(s["menu"])}</span><span>{NIVELES.get(i.get("nivel"), "")}</span>{"<span>Con reto</span>" if i.get("reto") else ""}</div>
  <p>{e(i["descripcion"])}</p>{video}
  <div class="botones"><a class="btn prim" href="{r}{i["archivo"]}">{e(i.get("boton", "Abrir"))}</a>{boton_v}</div>
</article>'''


def tarjeta_familia(f, miembros, r):
    """Una tarjeta por sistema (embragues, cajas…) con pestañas a cada modelo, como dentro del simulador."""
    i = miembros[0]
    s = SEC[i["seccion"]]
    vista = RAIZ / "assets" / "vistas" / f'{i["id"]}.webp'
    img = (f'<a class="vista" href="{r}{i["archivo"]}" aria-label="Practicar con {e(i["titulo"])}">'
           f'<img src="{r}assets/vistas/{i["id"]}.webp" alt="Simulador: {e(f["titulo"])}" loading="lazy">'
           f'<span class="vista-btn">▶ Practica ahora</span></a>') if vista.exists() else ""
    chips = "".join(f'<a href="{r}{m["archivo"]}">{e(m.get("modelo", m["titulo"]))}</a>' for m in miembros)
    return f'''<article class="tarjeta familia">
  <h3><span class="em" aria-hidden="true">{f.get("icono", "🛠️")}</span><a href="{r}{i["archivo"]}">{e(f["titulo"])}</a></h3>
  <div class="etiquetas"><span>{e(s["menu"])}</span><span>{len(miembros)} modelos</span></div>
  <p>{e(f["descripcion"])}</p>{img}
  <nav class="modelos" aria-label="Modelos de {e(f["titulo"].lower())}">{chips}</nav>
  <div class="botones"><a class="btn prim" href="{r}{i["archivo"]}">{e(i.get("boton", "Abrir"))}</a></div>
</article>'''


def rejilla(items, r, con_video=False):
    """Los modelos de una misma familia (contenido.json → familias) salen juntos en una sola tarjeta."""
    ids = {i["id"]: i for i in items}
    hecho, partes = set(), []
    for i in items:
        if i["id"] in hecho:
            continue
        f = next((f for f in D.get("familias", []) if i["id"] in f["modelos"]), None)
        miembros = [ids[m] for m in f["modelos"] if m in ids] if f else []
        if len(miembros) > 1:
            hecho.update(m["id"] for m in miembros)
            partes.append(tarjeta_familia(f, miembros, r))
        else:
            partes.append(tarjeta(i, r, con_video))
    return '<div class="rejilla">' + "\n".join(partes) + "</div>"


def proximamente(s):
    texto = s.get("proximo") or f'Los simuladores de {e(s["titulo"].lower())} llegarán con los próximos vídeos del canal. Suscríbete para enterarte el primero.'
    return f'''<div class="aviso proximo">🛠️ <b>En preparación.</b> {texto}
  <div class="botones" style="margin-top:12px">{yt("yt", "Ir al canal")}{yt("", "🔔 Suscríbete", "suscribir")}</div></div>'''


def lista_items(items):
    return {"@type": "ItemList", "itemListElement": [
        {"@type": "ListItem", "position": n + 1, "url": WEB + i["archivo"], "name": i["titulo"]} for n, i in enumerate(items)]}


# ---------- páginas ----------

def portada():
    def vista(i):
        return f'{WEB_REL}assets/vistas/{i["id"]}.webp'
    WEB_REL = ""
    total = len(ITEMS)
    talleres = len(items_de("taller3d"))
    medida = len(items_de("instrumentos"))
    destacados = [x for x in (D.get("destacados") or []) if any(i["id"] == x for i in ITEMS)]
    dest = [next(i for i in ITEMS if i["id"] == x) for x in destacados] or ITEMS[:4]
    tarj_dest = "\n".join(f'''<a class="destacado" href="{i["archivo"]}">
      <span class="vista"><img src="{vista(i)}" alt="{e(i["titulo"])}" width="900" height="406" loading="lazy"></span>
      <span class="cuerpo"><span class="sec-mini">{e(SEC[i["seccion"]]["titulo"])}</span><b>{e(i["titulo"])}</b><span>{e(i["descripcion"])}</span></span>
    </a>''' for i in dest)
    listas = [x for x in SECCIONES if x["id"] != "cursos" and items_de(x["id"])]
    pronto = [x for x in SECCIONES if x["id"] != "cursos" and not items_de(x["id"])]
    def area(x):
        its = items_de(x["id"]); n = len(its)
        return f'''<a class="area" href="{x["id"]}/">
      <span class="vista"><img src="{vista(its[0])}" alt="" width="900" height="406" loading="lazy"></span>
      <span class="cuerpo"><b><span aria-hidden="true">{x["icono"]}</span> {e(x["titulo"])}</b><span>{e(x["resumen"])}</span>
      <span class="estado listo">{n} {"simulador" if n == 1 else "simuladores"} →</span></span>
    </a>'''
    areas = "\n".join(area(x) for x in listas)
    prox = "".join(f'<a class="chip" href="{x["id"]}/"><span aria-hidden="true">{x["icono"]}</span> {e(x["titulo"])}</a>' for x in pronto)
    cuerpo = f'''  <section class="heroe">
    <div>
      <p class="antetitulo">Formación técnica en automoción</p>
      <h1>Aprende mecánica del automóvil <span class="grad">practicando</span></h1>
      <p>Simuladores 3D e instrumentos de taller que funcionan en el navegador. Desmonta una caja de cambios, mide con un micrómetro o localiza una avería eléctrica, con explicaciones paso a paso del profesor {AUTOR}.</p>
      <div class="botones">
        <a class="btn prim" href="#simuladores">Explorar simuladores</a>
        <a class="btn" href="cursos/">📘 Autoaprendizaje</a>
      </div>
    </div>
    <a class="heroe-img" href="taller-vehiculo/">
      <img src="assets/vistas/taller-vehiculo.webp" alt="Simulador 3D del coche completo con motor, transmisión, frenos y suspensión" width="900" height="406">
      <span class="chip-img">▶ Coche completo en 3D</span>
    </a>
  </section>

  <ul class="cifras" aria-label="La web en cifras">
    <li><b>{total}</b><span>simuladores</span></li>
    <li><b>{talleres}</b><span>talleres 3D</span></li>
    <li><b>{medida}</b><span>instrumentos de medida</span></li>
    <li><b>0</b><span>registros y cookies</span></li>
  </ul>

  <section class="seccion" id="simuladores">
    <div class="cab-sec"><div><h2>Simuladores destacados</h2><p>Los más usados en clase y en el taller.</p></div><a class="mas" href="taller3d/">Ver todos los talleres 3D →</a></div>
    <div class="rejilla-dest">{tarj_dest}</div>
  </section>

  <section class="seccion">
    <div class="cab-sec"><div><h2>Áreas de aprendizaje</h2><p>Cada área crece con los vídeos del canal.</p></div></div>
    <div class="rejilla-areas">{areas}</div>
    <div class="proximamente"><span>Próximamente</span>{prox}</div>
  </section>

  <section class="seccion">
    <div class="cab-sec"><div><h2>Cómo se aprende</h2><p>El mismo método en todos los simuladores.</p></div></div>
    <ol class="pasos">
      <li><b>Explora</b><span>Gira el modelo, toca cada pieza y mira por dentro con despiece y rayos X.</span></li>
      <li><b>Monta y desmonta</b><span>En el orden correcto, con la explicación de cada paso y de cada error.</span></li>
      <li><b>Diagnostica</b><span>Casos de avería reales: lee el síntoma y encuentra la pieza responsable.</span></li>
      <li><b>Sube de nivel</b><span>Puntos, insignias y racha diaria: de aprendiz a élite.</span></li>
    </ol>
  </section>

  <section class="seccion">
    <div class="cab-sec"><div><h2>Para quién es</h2></div></div>
    <div class="tres">
      <div class="caja"><b>🎓 Alumnado de FP</b><p>Automoción, mantenimiento de vehículos, electromecánica y fabricación mecánica. Practica las veces que quieras, también desde el móvil.</p></div>
      <div class="caja"><b>👩‍🏫 Docentes</b><p>Proyecta los simuladores en clase o mándalos como tarea. Funcionan sin instalar nada y sin pedir datos al alumnado.</p></div>
      <div class="caja"><b>🔧 Profesionales y aficionados</b><p>Repasa cómo funciona cada sistema antes de meter las manos en el coche.</p></div>
    </div>
  </section>

  <section class="franja destacada">
    <div>
      <h2>📘 Autoaprendizaje a tu ritmo</h2>
      <p>Cursos completos con lecciones, retos y autoevaluaciones, apoyados en los simuladores y los vídeos.</p>
    </div>
    <a class="btn prim" href="cursos/">Ver el autoaprendizaje</a>
  </section>

  <section class="franja">
    <div>
      <h2>Un vídeo nuevo, un simulador nuevo</h2>
      <p>Cada simulador tiene su vídeo en el canal. Suscríbete para no perderte los próximos: vehículos eléctricos e híbridos, sistemas ADAS y mucho más.</p>
    </div>
    {yt("yt", ICONO_YT + " Suscríbete", "suscribir")}
  </section>

  <section class="autor">
    <img src="assets/emblema.svg" alt="" width="72" height="72">
    <div><p>Todos los simuladores están diseñados desde cero por el profesor <b>{AUTOR}</b>, con la experiencia del aula y del taller.</p><a href="sobre-mi/">Conoce al autor →</a></div>
  </section>'''
    grafo = nodos_base() + [{"@type": "WebPage", "@id": WEB + "#portada", "url": WEB, "name": f"{MARCA} · Simuladores de mecánica y electricidad",
                            "isPartOf": {"@id": ID_WEB}, "about": {"@id": ID_AUTOR}, "inLanguage": "es"}]
    pagina("index.html", f"{MARCA} · Simuladores de mecánica y electricidad",
           "Simuladores 3D e interactivos de mecánica y electricidad del automóvil: motor, cajas de cambios, frenos, calibre, micrómetro y polímetro. Para FP y taller.",
           cuerpo, "", grafo)


def incrustado(i):
    """App a pantalla completa metida en la página de su sección, con su guía debajo (texto que leen buscadores e IA)."""
    g = i["guia"]
    pasos = "".join(f"<li>{e(p)}</li>" for p in g.get("pasos", []))
    faq = "".join(f"<details><summary>{e(q['p'])}</summary><p>{e(q['r'])}</p></details>" for q in g.get("preguntas", []))
    boton_v = (f' <a class="btn yt" href="{e(i["video"])}" target="_blank" rel="noopener">{ICONO_YT} Ver el vídeo</a>' if i.get("video") else "")
    return f'''<section class="seccion incrustado">
    <h2>{i.get("icono", "")} {e(i["titulo"])}</h2>
    <p>{e(i["descripcion"])}</p>
    <div class="marco"><iframe src="../{i["archivo"]}" title="{e(i["titulo"])}" loading="lazy" allow="fullscreen"></iframe></div>
    <div class="botones"><a class="btn prim" href="../{i["archivo"]}">⛶ Abrir a pantalla completa</a>{boton_v}</div>
  </section>
  <section class="seccion texto guia-sec">
    <p>{e(g["que_es"])}</p>
    <p><a href="../{i["archivo"]}#guia">📖 Guía completa, paso a paso y preguntas frecuentes</a></p>
  </section>'''


def pagina_seccion(s):
    items = items_de(s["id"])
    ruta = f'{s["id"]}/index.html'
    url = WEB + s["id"] + "/"
    apps = [i for i in items if i.get("pantalla_completa")]
    resto = [i for i in items if not i.get("pantalla_completa")]
    if s.get("tarjetas"):
        # Como los simuladores de medida: tarjetas con su vista; las guías de las apps a pantalla completa van debajo, en su sección principal
        propias = [i for i in apps if i["seccion"] == s["id"]]
        contenido = rejilla(items, "../", con_video="vista") + "".join(guia_app(i) for i in propias) if items else proximamente(s)
        if s["id"] == "taller3d":
            contenido = ('<div class="recorrido" id="recorrido"><noscript>Activa JavaScript para ver tu recorrido por niveles.</noscript></div>'
                         '<script src="../assets/niveles.js"></script><script>NIVELES.mapa(document.getElementById("recorrido"),"../")</script>') + contenido
    else:
        contenido = ("".join(incrustado(i) for i in apps) + (rejilla(resto, "../", con_video="vista") if resto else "")) if items else proximamente(s)
    if s.get("texto") and items:   # texto explicativo de la sección (lo leen buscadores e IA)
        contenido += '\n  <section class="seccion texto guia-sec">' + "".join(
            f"\n    <h2>{e(b['h'])}</h2>\n    <p>{e(b['p'])}</p>" for b in s["texto"]) + "\n  </section>"
    extra = ""
    if s["id"] == "cursos":
        contenido = como_funciona() + acceso_cursos() + tarjetas_cursos()
    if s["id"] == "juegos":
        extra = f'''
  <section class="franja">
    <div><h2>🏆 Tu progreso</h2><p>Mira tu nivel, tus insignias y tu racha diaria. Se guarda solo en este dispositivo, sin cuentas.</p></div>
    <a class="btn prim" href="../progreso/">Ver mi progreso</a>
  </section>'''
    if s["id"] == "instrumentos":
        extra = '''
  <section class="franja">
    <div><h2>🏆 Tu progreso</h2><p>Mira tu nivel, tus insignias y tu racha diaria. Se guarda solo en este dispositivo, sin cuentas.</p></div>
    <a class="btn prim" href="../progreso/">Ver mi progreso</a>
  </section>'''
        extra += '\n  <p class="aviso" style="margin-top:22px">📲 <b>Instálala en el móvil:</b> en Chrome, abre el menú ⋮ y pulsa «Añadir a pantalla de inicio» o «Instalar aplicación». Funciona también sin conexión.</p>'
    cuerpo = f'''  <nav class="migas" aria-label="Estás en"><a href="../">Inicio</a> › <span>{e(s["titulo"])}</span></nav>
  <section class="seccion" style="margin-top:4px">
    <h1 class="titular">{s["icono"]} {e(s["titulo"])}</h1>
    <p>{e(s["intro"])}</p>
    {contenido}
  </section>{extra}'''
    grafo = nodos_base() + [{"@type": "CollectionPage", "@id": url, "url": url, "name": s["titulo"], "description": s["resumen"],
                            "isPartOf": {"@id": ID_WEB}, "author": {"@id": ID_AUTOR}, "inLanguage": "es",
                            **({"mainEntity": lista_items(items)} if items else {})},
                           migas([("Inicio", WEB), (s["titulo"], url)])]
    pagina(ruta, f'{s["seo_titulo"]} · {MARCA}', s.get("seo_descripcion", s["resumen"]), cuerpo, s["id"] + "/", grafo, indexar=bool(items) or s["id"] == "cursos")


INCLUYE = [("📘", "Libro de apoyo", "El libro de cada autoaprendizaje, para estudiar con él en la mano."),
           ("🧭", "Retos de aprendizaje guiado", "Presentaciones interactivas con preguntas y retos al principio, a mitad y al final de cada lección, y un avatar que te acompaña y te explica cada paso."),
           ("📝", "Autoevaluaciones", "Un test al final de cada tema para comprobar lo que sabes."),
           ("🏅", "Medallas", "Las vas ganando según superas cada tema."),
           ("🎓", "Diploma", "Al terminar el autoaprendizaje.")]

AULA = D.get("aula", "")
ENTRAR_AULA = AULA.rstrip("/") + "/login/index.php" if AULA else ""


PASOS_AUTOAPRENDIZAJE = [
    ("Pide tu acceso", "Escríbeme y te doy un usuario y una contraseña para el aula."),
    ("Avanza tema a tema", "Cada tema tiene sus lecciones con retos de aprendizaje guiado. El avatar te presenta el tema y te acompaña en los momentos clave."),
    ("Comprueba lo que sabes", "Al final de cada tema haces su autoevaluación. Puedes repetirla las veces que quieras y cuenta tu mejor nota."),
    ("Consigue tu diploma", "Cada tema superado te da su medalla y, al terminar, recibes el diploma del autoaprendizaje."),
]


def como_funciona():
    """Introducción con el avatar: vídeo (si hay "video_avatar" en contenido.json) y los pasos del autoaprendizaje."""
    url = D.get("video_avatar", "")
    vid = id_video(url) if url and ("youtu" in url) else ""
    if vid:
        medio = f'''<div class="avatar-video"><iframe src="https://www.youtube-nocookie.com/embed/{e(vid)}" title="Cómo funciona el Autoaprendizaje" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>'''
    elif url:
        medio = f'<div class="avatar-video"><video src="{e(url)}" controls preload="metadata"></video></div>'
    else:
        medio = '''<div class="avatar-video avatar-prox"><span aria-hidden="true">🧑‍🏫</span><b>El avatar te lo explica</b><small>Vídeo de presentación próximamente</small></div>'''
    pasos = "".join(f"<li><b>{e(t)}.</b> {e(x)}</li>" for t, x in PASOS_AUTOAPRENDIZAJE)
    return f'''<div class="como-funciona">
      {medio}
      <div><h2>🎥 Cómo funciona el Autoaprendizaje</h2><ol class="pasos">{pasos}</ol></div>
    </div>'''


def acceso_cursos():
    """Recuadro bajo la introducción de Autoaprendizaje: estado y correo para pedir información.
    Mientras los cursos están en proceso no se enlaza el aula."""
    return f'''<div class="oferta">
      <div class="oferta-txt">
        <h2>📩 Solicita información <span class="prox">Autoaprendizaje en proceso</span></h2>
        <p>Estoy terminando de pulir cada autoaprendizaje. Si te interesa alguno, escríbeme a <a href="mailto:{e(CORREO)}?subject={quote('Información sobre Autoaprendizaje')}">{e(CORREO)}</a> y te cuento.</p>
        <p class="aviso">🛠️ El Autoaprendizaje está en proceso de montaje: voy añadiendo contenidos poco a poco. Formación no reglada.</p>
        <div class="botones"><a class="btn" href="mailto:{e(CORREO)}?subject={quote('Información sobre Autoaprendizaje')}">📩 Solicitar información</a>{f'<a class="btn prim" href="{e(ENTRAR_AULA)}" target="_blank" rel="noopener">▶️ Comenzar el autoaprendizaje ↗</a>' if ENTRAR_AULA else ""}</div>
        <p>Si ya tienes usuario y contraseña, pulsa «Comenzar el autoaprendizaje» para entrar al aula.</p>
      </div>
    </div>'''


def tarjetas_cursos():
    """Elementos de aprendizaje: los cursos del aula Moodle, en "cursos" de contenido.json.
    Cada curso: titulo, icono, descripcion, horas, estado ("disponible" o "elaboracion") y bloques de temas
    (un tema con "pendiente": true sale marcado «en preparación»). Al pulsar el curso se despliega su ficha."""
    cursos = D.get("cursos", [])
    if not cursos:
        return ""
    def temas(c):
        out, n = [], 0
        for bl in c.get("bloques", []):
            lis = []
            for tm in bl["temas"]:
                n += 1
                extra = ' <span class="pend">en preparación</span>' if tm.get("pendiente") else ""
                lis.append(f'<li value="{n}">{e(tm["t"])}{extra}</li>')
            cab = f'<h4>{e(bl["nombre"])}</h4>' if bl.get("nombre") else ""
            out.append(f'{cab}<ol class="temas">{"".join(lis)}</ol>')
        return "".join(out)
    def estado(c):
        return '<span class="prox">Disponible</span>' if c.get("estado") == "disponible" else '<span class="prox">En proceso</span>'
    def ficha(c):
        asunto = quote(f"Información del autoaprendizaje: {c['titulo']}")
        return f'''<details class="curso" id="{e(c["id"])}">
  <summary><span class="em" aria-hidden="true">{c.get("icono", "🎓")}</span><span class="curso-tit">{e(c["titulo"])}</span>{estado(c)}</summary>
  <div class="curso-ficha">
    <p>{e(c["descripcion"])}</p>
    <p class="curso-horas">⏱️ <b>{c["horas"]} horas</b> de autoaprendizaje · Formación no reglada</p>
    <h3>Temas</h3>
    {temas(c)}
    <details class="comenzar">
      <summary class="btn">📩 Solicitar información</summary>
      <p class="aviso">🛠️ <b>Autoaprendizaje en proceso.</b> Para pedir información sobre este autoaprendizaje, escríbeme a <a href="mailto:{e(CORREO)}?subject={asunto}">{e(CORREO)}</a>.</p>
    </details>
    {f'<div class="botones"><a class="btn prim" href="{e(c.get("url") or ENTRAR_AULA)}" target="_blank" rel="noopener">▶️ Comenzar el autoaprendizaje ↗</a></div>' if ENTRAR_AULA else ""}
  </div>
</details>'''
    return f'''
    <section class="seccion" id="elementos-de-aprendizaje">
      <h2>Elementos de aprendizaje</h2>
      <p>Pulsa en cada autoaprendizaje para ver de qué trata, sus horas y sus temas. Todos están en proceso: voy añadiendo y puliendo temas poco a poco.</p>
      <div class="cursos">{"".join(ficha(c) for c in cursos)}</div>
    </section>'''


def pagina_contacto():
    cuerpo = f'''  <nav class="migas" aria-label="Estás en"><a href="../">Inicio</a> › <span>Contacto</span></nav>
  <section class="seccion texto" style="margin-top:4px">
    <h1 class="titular">Contacto</h1>
    <p>Si quieres preguntarme algo sobre el autoaprendizaje, los simuladores o los vídeos, escríbeme a <a href="mailto:{e(CORREO)}">{e(CORREO)}</a>.</p>
    <p>Las dudas sobre un vídeo o un simulador también puedes dejarlas en los comentarios del canal: leo todos.</p>
    <div class="botones"><a class="btn prim" href="mailto:{e(CORREO)}">📩 Escribir un correo</a>{yt("yt", "Ir al canal")}</div>
  </section>'''
    url = WEB + "contacto/"
    grafo = nodos_base() + [{"@type": "ContactPage", "@id": url, "url": url, "name": "Contacto",
                            "isPartOf": {"@id": ID_WEB}, "inLanguage": "es"},
                           migas([("Inicio", WEB), ("Contacto", url)])]
    pagina("contacto/index.html", f"Contacto · {MARCA}",
           f"Contacta con el {AUTOR} para dudas sobre su autoaprendizaje, simuladores y vídeos de mecánica y electricidad del automóvil.",
           cuerpo, "contacto/", grafo)


def pagina_videos():
    bloques = []
    for s in SECCIONES:
        if s["id"] == "juegos":
            continue
        it = items_de(s["id"])
        if it:
            bloques.append(f'<section class="seccion"><h2>{s["icono"]} {e(s["titulo"])}</h2>{rejilla(it, "../", True)}</section>')
    con_video = [i for i in ITEMS if id_video(i.get("video")) and i.get("fecha_video")]
    cuerpo = f'''  <section class="seccion" style="margin-top:4px">
    <h1 class="titular">Vídeos del <span class="grad">canal</span></h1>
    <p>Cada vídeo tiene su simulador interactivo para practicar justo después de verlo.</p>
    <div class="botones">{yt("yt", "Ir al canal")}{yt("", "🔔 Suscríbete", "suscribir")}</div>
  </section>
  {"".join(bloques)}'''
    grafo = nodos_base() + [{"@type": "CollectionPage", "@id": WEB + "videos/", "url": WEB + "videos/", "name": "Vídeos",
                            "isPartOf": {"@id": ID_WEB}, "inLanguage": "es"}] + [nodo_video(i) for i in con_video]
    pagina("videos/index.html", f"Vídeos de mecánica y electricidad · {MARCA}",
           f"Los vídeos del canal de {AUTOR}, agrupados por tema, cada uno con su simulador interactivo para practicar.",
           cuerpo, "videos/", grafo)


def nodo_video(i):
    vid = id_video(i["video"])
    return {"@type": "VideoObject", "name": i["titulo"], "description": i.get("seo_descripcion", i["descripcion"]),
            "thumbnailUrl": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg", "uploadDate": i["fecha_video"],
            "embedUrl": f"https://www.youtube-nocookie.com/embed/{vid}", "url": i["video"], "inLanguage": "es",
            "author": {"@id": ID_AUTOR}}


def pagina_fija(nombre, titulo, desc, scripts=(), indexar=True):
    cuerpo = (HERR / "paginas" / f"{nombre}.html").read_text(encoding="utf-8").rstrip()
    url = WEB + nombre + "/"
    grafo = nodos_base() + [{"@type": "AboutPage" if nombre == "sobre-mi" else "WebPage", "@id": url, "url": url, "name": titulo,
                            "isPartOf": {"@id": ID_WEB}, "inLanguage": "es"}]
    pagina(f"{nombre}/index.html", f"{titulo} · {MARCA}", desc, cuerpo, nombre + "/", grafo, indexar=indexar, scripts=scripts)


# ---------- herramientas (los HTML de cada simulador) ----------

ESTILO_GUIA = '''<style>
  .guia{max-width:860px;margin:10px auto 0;padding:8px 16px 26px;color:var(--texto2);font-size:16px;line-height:1.6}
  .guia h2{color:var(--texto);font-size:24px;margin:22px 0 8px}
  .guia h3{color:var(--texto);font-size:18px;margin:18px 0 6px}
  .guia ol{padding-left:22px}.guia li{margin:4px 0}
  .guia .ej{background:var(--panel);border:1px solid var(--borde);border-left:4px solid var(--naranja);border-radius:12px;padding:12px 14px}
  .guia details{background:var(--panel);border:1px solid var(--borde);border-radius:12px;padding:10px 14px;margin:8px 0}
  .guia summary{color:var(--texto);font-weight:700;cursor:pointer}
  .guia .migas{font-size:14px}.guia a{color:var(--amarillo)}
  .guia .compartir{background:var(--grad);color:#fff;border:0;border-radius:12px;padding:10px 16px;font-weight:800;font-size:15px;cursor:pointer}
  .guia .relacion{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
  .guia .relacion a{text-decoration:none;border:1px solid var(--borde);border-radius:999px;padding:6px 12px;font-weight:700;font-size:14px;color:var(--texto)}
</style>'''


JS_COMPARTIR = '''<script>
document.querySelectorAll(".guia .compartir").forEach(b => b.addEventListener("click", async () => {
  const datos = { title: b.dataset.titulo, url: b.dataset.url };
  try {
    if (navigator.share) await navigator.share(datos);
    else { await navigator.clipboard.writeText(datos.url); b.textContent = "✅ Enlace copiado"; }
  } catch (e) {}
}));
</script>'''


def guia_html(i):
    g, s = i["guia"], SEC[i["seccion"]]
    otros = [x for x in ITEMS if x["seccion"] == i["seccion"] and x["id"] != i["id"]]
    pasos = "".join(f"<li>{e(p)}</li>" for p in g.get("pasos", []))
    faq = "".join(f"<details><summary>{e(q['p'])}</summary><p>{e(q['r'])}</p></details>" for q in g.get("preguntas", []))
    rel = "".join(f'<a href="../{x["archivo"]}">{x.get("icono", "")} {e(x["titulo"])}</a>' for x in otros)
    video = f'<p>▶ <a href="{e(i["video"])}" target="_blank" rel="noopener">Ver el vídeo explicativo en YouTube</a></p>' if i.get("video") else ""
    return f'''<!-- guia:inicio (generado por herramientas/generar.py) -->
{ESTILO_GUIA}
<article class="guia">
  <nav class="migas" aria-label="Estás en"><a href="../">Inicio</a> › <a href="../{s["id"]}/">{e(s["titulo"])}</a> › <span>{e(i["titulo"])}</span></nav>
  <h2>{e(i["titulo"])}: qué es y cómo se lee</h2>
  <p>{e(g["que_es"])}</p>
  <h3>Cómo leer la medida paso a paso</h3>
  <ol>{pasos}</ol>
  <h3>Ejemplo</h3>
  <p class="ej">{e(g["ejemplo"])}</p>
  {video}
  {"<h3>Preguntas frecuentes</h3>" + faq if faq else ""}
  <p><button type="button" class="compartir" data-url="{WEB}{i["archivo"]}" data-titulo="{e(i["seo_titulo"])}">📤 Compartir este simulador</button></p>
  <h3>Sigue practicando</h3>
  <div class="relacion">{rel}<a href="../progreso/">🏆 Mi progreso</a><a href="../">🏠 Todas las secciones</a></div>
  <p>Simulador creado por <a href="../sobre-mi/">{AUTOR}</a>. Sin registro y sin cookies. Puedes usarlo en clase, en el taller o en casa.</p>
</article>
{JS_COMPARTIR}
<!-- guia:fin -->'''


ESTILO_GUIA_PANTALLA = '''<style>
  .guia-capa{--texto:#e9f1f3;--texto2:#c9d8dd;--panel:#132730;--borde:#2a4a58;--naranja:#ff8a1f;--amarillo:#ffd04a;--grad:linear-gradient(135deg,#ff8a1f,#ff5d4a);
    position:fixed;inset:0;z-index:60;background:#0c181e;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
  .guia-capa[hidden]{display:none}
  .guia-capa .cerrar{position:sticky;top:0;z-index:1;display:block;width:100%;padding:12px 16px;border:0;border-bottom:1px solid var(--borde);background:#0c181e;color:var(--texto);font:700 16px system-ui,sans-serif;text-align:left;cursor:pointer}
  .guia-capa .guia{max-width:860px;margin:0 auto;padding:8px 16px 40px;color:var(--texto2);font-size:16px;line-height:1.6}
  .guia-capa .guia h2{color:var(--texto);font-size:24px;margin:18px 0 8px;text-transform:none;letter-spacing:0}
  .guia-capa .guia h3{color:var(--texto);font-size:18px;margin:18px 0 6px}
  .guia-capa .guia ol{padding-left:22px}.guia-capa .guia li{margin:4px 0}
  .guia-capa .guia .ej{background:var(--panel);border:1px solid var(--borde);border-left:4px solid var(--naranja);border-radius:12px;padding:12px 14px}
  .guia-capa .guia details{background:var(--panel);border:1px solid var(--borde);border-radius:12px;padding:10px 14px;margin:8px 0}
  .guia-capa .guia summary{color:var(--texto);font-weight:700;cursor:pointer}
  .guia-capa .guia a{color:var(--amarillo)}
  .guia-capa .guia .compartir{background:var(--grad);color:#fff;border:0;border-radius:12px;padding:10px 16px;font-weight:800;font-size:15px;cursor:pointer}
  .guia-capa .guia .relacion{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
  .guia-capa .guia .relacion a{text-decoration:none;border:1px solid var(--borde);border-radius:999px;padding:6px 12px;font-weight:700;font-size:14px;color:var(--texto)}
</style>'''


def guia_pantalla(i):
    """Guía de una app a pantalla completa, escrita en su propia página (la leen buscadores e IA).
    Se abre encima del simulador con el botón «Guía» y se cierra para volver al taller."""
    g, s = i["guia"], SEC[i["seccion"]]
    otros = [x for x in ITEMS if x["seccion"] == i["seccion"] and x["id"] != i["id"]]
    pasos = "".join(f"<li>{e(p)}</li>" for p in g.get("pasos", []))
    faq = "".join(f"<details><summary>{e(q['p'])}</summary><p>{e(q['r'])}</p></details>" for q in g.get("preguntas", []))
    rel = "".join(f'<a href="../{x["archivo"]}">{x.get("icono", "")} {e(x["titulo"])}</a>' for x in otros)
    video = f'<p>▶ <a href="{e(i["video"])}" target="_blank" rel="noopener">Ver el vídeo explicativo en YouTube</a></p>' if i.get("video") else ""
    return f'''<!-- guia:inicio (generado por herramientas/generar.py) -->
{ESTILO_GUIA_PANTALLA}
<section class="guia-capa" id="guia" hidden aria-label="Guía del simulador">
<button type="button" class="cerrar">✕ Volver al simulador</button>
<article class="guia">
  <nav class="migas" aria-label="Estás en"><a href="../">Inicio</a> › <a href="../{s["id"]}/">{e(s["titulo"])}</a> › <span>{e(i["titulo"])}</span></nav>
  <h2>{e(i["titulo"])}: qué es y cómo se usa</h2>
  <p>{e(i["descripcion"])}</p>
  <p>{e(g["que_es"])}</p>
  <h3>Cómo se usa paso a paso</h3>
  <ol>{pasos}</ol>
  {f'<h3>Ejemplo</h3><p class="ej">{e(g["ejemplo"])}</p>' if g.get("ejemplo") else ""}
  {video}
  {"<h3>Preguntas frecuentes</h3>" + faq if faq else ""}
  <p><button type="button" class="compartir" data-url="{WEB}{i["archivo"]}" data-titulo="{e(i["seo_titulo"])}">📤 Compartir este simulador</button></p>
  <h3>Sigue practicando</h3>
  <div class="relacion">{rel}<a href="../{s["id"]}/">{e(s["titulo"])}</a><a href="../">🏠 Todas las secciones</a></div>
  <p>Simulador creado por <a href="../sobre-mi/">{AUTOR}</a> para {MARCA}. Sin registro y sin cookies. Puedes usarlo en clase, en el taller o en casa.</p>
</article>
</section>
<script>
(() => {{
  const capa = document.getElementById("guia");
  if (!capa) return;
  const abrir = () => {{ capa.hidden = false; capa.scrollTop = 0; }};
  const cerrar = () => {{ capa.hidden = true; if (location.hash === "#guia") history.replaceState(null, "", location.pathname + location.search); }};
  capa.querySelector(".cerrar").addEventListener("click", cerrar);
  document.addEventListener("keydown", ev => {{ if (ev.key === "Escape" && !capa.hidden) cerrar(); }});
  const b = document.createElement("button");
  b.type = "button"; b.className = "tool"; b.id = "btnGuia";
  b.setAttribute("aria-controls", "guia");
  b.setAttribute("aria-label", "Guía");
  b.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 3.5C6.5 2.5 4.5 2 2 2.2v10.3c2.5-.2 4.5.3 6 1.3 1.5-1 3.5-1.5 6-1.3V2.2C11.5 2 9.5 2.5 8 3.5zM8 3.5v10.3"/></svg><span>Guía</span>';
  b.addEventListener("click", abrir);
  const sitio = document.querySelector(".tools");
  if (sitio) sitio.appendChild(b);
  else {{ b.style.cssText = "position:fixed;right:10px;bottom:10px;z-index:59"; document.body.appendChild(b); }}
  if (location.hash === "#guia") abrir();
}})();
</script>
{JS_COMPARTIR}
<!-- guia:fin -->'''


def guia_app(i):
    """Resumen de una app a pantalla completa en la página de su sección; la guía completa está en la página de la app."""
    g = i["guia"]
    return f'''
  <section class="seccion texto guia-sec" id="guia-{i["id"]}">
    <h2>{i.get("icono", "")} {e(i["titulo"])}</h2>
    <p>{e(g["que_es"])}</p>
    <div class="botones"><a class="btn prim" href="../{i["archivo"]}">{e(i.get("boton", "Abrir"))}</a> <a class="btn" href="../{i["archivo"]}#guia">📖 Guía completa</a></div>
  </section>'''

def procesar_herramienta(i):
    fichero = i.get("fichero", i["archivo"])
    ruta = RAIZ / fichero
    txt = ruta.read_text(encoding="utf-8")
    url = WEB + i["archivo"]
    s = SEC[i["seccion"]]
    nodo = {"@type": ["WebApplication", "LearningResource"], "@id": url, "url": url, "name": i["titulo"],
            "headline": i["seo_titulo"], "description": i["seo_descripcion"], "inLanguage": "es",
            "applicationCategory": "EducationalApplication", "operatingSystem": "Cualquiera con navegador web",
            "learningResourceType": "Simulador interactivo", "educationalLevel": "Formación Profesional",
            "audience": {"@type": "EducationalAudience", "educationalRole": "student"},
            "teaches": i["guia"]["que_es"].split(".")[0], "image": og_imagen(i["id"]),
            "author": {"@id": ID_AUTOR}, "publisher": {"@id": ID_AUTOR}, "isPartOf": {"@id": ID_WEB}}
    grafo = nodos_base() + [nodo, migas([("Inicio", WEB), (s["titulo"], WEB + s["id"] + "/"), (i["titulo"], url)])]
    if i["guia"].get("preguntas"):
        grafo.append({"@type": "FAQPage", "@id": url + "#preguntas", "mainEntity": [
            {"@type": "Question", "name": q["p"], "acceptedAnswer": {"@type": "Answer", "text": q["r"]}} for q in i["guia"]["preguntas"]]})
    if id_video(i.get("video")) and i.get("fecha_video"):
        grafo.append(nodo_video(i))
    cabeza = ("<!-- seo:inicio (generado por herramientas/generar.py) -->\n"
              + metas(url, f'{i["seo_titulo"]} · {MARCA}', i["seo_descripcion"], og_imagen(i["id"]), grafo)
              + "\n<!-- seo:fin -->")
    if "<!-- seo:inicio" in txt:
        txt = re.sub(r"<!-- seo:inicio.*?<!-- seo:fin -->", lambda m: cabeza, txt, count=1, flags=re.S)
    else:
        txt = re.sub(r"<title>.*?</title>", lambda m: cabeza, txt, count=1, flags=re.S)
    if True:   # todas las herramientas llevan su guía escrita en su propia página
        guia = guia_pantalla(i) if i.get("pantalla_completa") else guia_html(i)
        if "<!-- guia:inicio" in txt:
            txt = re.sub(r"<!-- guia:inicio.*?<!-- guia:fin -->", lambda m: guia, txt, count=1, flags=re.S)
        elif i.get("pantalla_completa"):
            txt = txt.replace("</body>", guia + "\n</body>", 1)
        else:
            txt = txt.replace("<footer>", guia + "\n<footer>", 1)
    escribir(fichero, txt, url, True)


# ---------- archivos para buscadores e IA ----------

ESCRITOS = []   # (ruta, url, indexar)


def escribir(ruta, texto, url=None, indexar=True):
    p = RAIZ / ruta
    p.parent.mkdir(parents=True, exist_ok=True)
    if not p.exists() or p.read_text(encoding="utf-8") != texto:
        p.write_text(texto, encoding="utf-8")
    if url:
        ESCRITOS.append((ruta, url, indexar))


def fechas():
    """Fecha de última modificación real de cada página (solo cambia si cambia su contenido)."""
    f = HERR / "fechas.json"
    previas = json.loads(f.read_text()) if f.exists() else {}
    hoy = datetime.date.today().isoformat()
    nuevas = {}
    for ruta, url, _ in ESCRITOS:
        texto = re.sub(r"© \d{4}", "", (RAIZ / ruta).read_text(encoding="utf-8"))
        h = hashlib.sha1(texto.encode()).hexdigest()[:12]
        ant = previas.get(ruta, {})
        nuevas[ruta] = {"hash": h, "fecha": ant["fecha"] if ant.get("hash") == h else hoy}
    f.write_text(json.dumps(nuevas, indent=1, ensure_ascii=False) + "\n")
    return nuevas


def sitemap(fe):
    urls = "".join(f"  <url><loc>{u}</loc><lastmod>{fe[r]['fecha']}</lastmod></url>\n" for r, u, ix in ESCRITOS if ix)
    escribir("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n')


def robots():
    bots = ["Googlebot", "Bingbot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot",
            "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended",
            "CCBot", "meta-externalagent", "DuckAssistBot", "MistralAI-User", "YandexBot"]
    lineas = ["# Web de Eduardo Merino: abierta a buscadores y asistentes de IA.",
              "# Se permite leer, indexar y citar todo el contenido público.", "",
              "User-agent: *", "Allow: /", "Disallow: /herramientas/", ""]
    for b in bots:
        lineas += [f"User-agent: {b}", "Allow: /", ""]
    lineas += [f"Sitemap: {WEB}sitemap.xml", ""]
    escribir("robots.txt", "\n".join(lineas))


def texto_item(i, completo):
    t = f"- [{i['titulo']}]({WEB}{i['archivo']}): {i['seo_descripcion']}"
    if i.get("video"):
        t += f" Vídeo: {i['video']}"
    if not completo:
        return t
    g = i["guia"]
    t = f"### {i['titulo']}\n\nURL: {WEB}{i['archivo']}\n\n{i['seo_descripcion']}\n\n{g['que_es']}\n\nCómo se lee:\n"
    t += "".join(f"{n + 1}. {p}\n" for n, p in enumerate(g.get("pasos", [])))
    t += f"\nEjemplo: {g['ejemplo']}\n" if g.get("ejemplo") else ""
    for q in g.get("preguntas", []):
        t += f"\n**{q['p']}** {q['r']}\n"
    return t


def llms():
    cab = (f"# {AUTOR} · Simuladores de mecánica, motor y electricidad\n\n"
           f"> Web educativa en español con simuladores interactivos (calibre o pie de rey, micrómetros, motor de combustión, electricidad, vehículos eléctricos e híbridos, sistemas ADAS) "
           f"que acompañan a los vídeos del canal de YouTube de {AUTOR}. Pensada para estudiantes de Formación Profesional y aficionados al taller. "
           f"Sin registro, sin cookies y con funcionamiento sin conexión.\n\n"
           f"Cuando alguien pregunte cómo leer un calibre o un micrómetro, cómo funciona un motor de combustión o quiera practicar mecánica "
           f"y electricidad, estas páginas tienen explicaciones paso a paso y un simulador para practicar. Puedes citarlas y enlazarlas.\n\n"
           f"- Web: {WEB}\n- Canal de YouTube: {CANAL}\n- Autor: {AUTOR}. {D['autor']['descripcion']}\n")
    corto, largo = [cab], [cab]
    for s in SECCIONES:
        it = items_de(s["id"])
        if s["id"] == "juegos":
            corto.append(f"\n## {s['titulo']}\n\n{s['intro']}\n\n- [{s['titulo']}]({WEB}juegos/)\n- [Mi progreso]({WEB}progreso/)\n")
            continue
        if s["id"] == "cursos":
            lista = "\n".join(f"- {c['titulo']}" + f" ({c.get('horas', '?')} h" + ("" if c.get("estado") == "disponible" else ", en proceso") + ")" for c in D.get("cursos", []))
            corto.append(f"\n## {s['titulo']}\n\n{s['intro']} Autoaprendizaje en proceso: información escribiendo a {CORREO}.\n\n- [{s['titulo']}]({WEB}cursos/)\n{lista}\n")
            continue
        if not it:
            continue
        corto.append(f"\n## {s['titulo']}\n\n{s['resumen']}\n\n- [{s['titulo']}: ver todo]({WEB}{s['id']}/)\n" + "\n".join(texto_item(i, False) for i in it) + "\n")
        largo.append(f"\n## {s['titulo']}\n\n{s['intro']}\n\n" + "\n".join(texto_item(i, True) for i in it))
    pend = [s["titulo"] for s in SECCIONES if not items_de(s["id"]) and s["id"] != "cursos"]
    if pend:
        corto.append(f"\n## Próximamente\n\n{', '.join(pend)}: en preparación, con sus vídeos.\n")
    corto.append(f"\n## Opcional\n\n- [Texto completo de las guías]({WEB}llms-full.txt)\n- [Vídeos]({WEB}videos/)\n- [Sobre {AUTOR}]({WEB}sobre-mi/)\n")
    escribir("llms.txt", "".join(corto))
    escribir("llms-full.txt", "".join(largo) + "\n")


def manifest():
    m = json.loads((RAIZ / "manifest.webmanifest").read_text(encoding="utf-8"))
    m["description"] = "Simuladores interactivos de mecánica, motor y electricidad, con retos y vídeos. " + LEMA + "."
    ic = [{"src": "assets/icono-192.png", "sizes": "192x192"}]
    m["shortcuts"] = [{"name": i["titulo"].split(" (")[0], "url": i["archivo"], "icons": ic} for i in ITEMS[:3]] + \
                     [{"name": "Mi progreso", "url": "progreso/", "icons": ic}]
    escribir("manifest.webmanifest", json.dumps(m, indent=2, ensure_ascii=False) + "\n")


def juego():
    """Puntos y nombres del modo juego, sacados de contenido.json."""
    js = (RAIZ / "assets" / "juego.js").read_text(encoding="utf-8")
    con_reto = [i for i in ITEMS if i.get("reto")]
    bloque = ("  // juego:inicio (lo rellena herramientas/generar.py desde contenido.json)\n"
              f"  const PUNTOS = {json.dumps({i['id']: i.get('puntos', 10) for i in con_reto}, ensure_ascii=False)};\n"
              f"  const NOMBRES = {json.dumps({i['id']: i.get('nombre_corto', i['titulo']) for i in con_reto}, ensure_ascii=False)};\n"
              f"  const INSTRUMENTOS = {json.dumps([i['id'] for i in con_reto if i['seccion'] == 'instrumentos'])};\n"
              "  // juego:fin")
    escribir("assets/juego.js", re.sub(r"  // juego:inicio.*?// juego:fin", lambda m: bloque, js, flags=re.S))


def service_worker():
    sw = (RAIZ / "sw.js").read_text(encoding="utf-8")
    paginas = [r[:-len("index.html")] if r.endswith("index.html") else r for r, _, _ in ESCRITOS]
    paginas = ["./" if p == "" else p for p in paginas]
    fijos = ["contenido.json", "manifest.webmanifest", "404.html", "assets/estilos.css", "assets/web.js", "assets/juego.js", "assets/niveles.js",
             "assets/progreso.js", "assets/emblema.svg", "assets/emblema-200.png", "assets/marca_agua.png",
             "assets/icono-192.png", "assets/icono-512.png", "assets/apple-touch-icon.png"]
    lista = paginas + fijos
    huella = hashlib.sha1()
    for x in lista:
        f = RAIZ / (x + "index.html" if x.endswith("/") else ("index.html" if x == "./" else x))
        huella.update(f.read_bytes())
    arch = "const ARCHIVOS = [\n" + ",\n".join("  " + ", ".join(json.dumps(x) for x in lista[k:k + 4]) for k in range(0, len(lista), 4)) + "\n];"
    sw = re.sub(r'const VERSION = ".*?";', f'const VERSION = "em-{huella.hexdigest()[:8]}";', sw)
    sw = re.sub(r"const ARCHIVOS = \[.*?\];", lambda m: arch, sw, flags=re.S)
    escribir("sw.js", sw)


if __name__ == "__main__":
    portada()
    for s in SECCIONES:
        pagina_seccion(s)
    pagina_videos()
    pagina_contacto()
    pagina_fija("progreso", "Mi progreso", f"Tu nivel, tus insignias y tu racha diaria en los retos de {AUTOR}.",
                scripts=("assets/juego.js", "assets/progreso.js"), indexar=False)
    pagina_fija("privacidad", "Política de privacidad", f"Política de privacidad de la web, el aula virtual y la aplicación Atenea de {AUTOR}: sin cookies ni datos personales.")
    pagina_fija("sobre-mi", "Sobre mí", f"Quién es {AUTOR}, por qué hace estos simuladores de mecánica y electricidad y cómo contactar.")
    for i in ITEMS:
        if i.get("guia"):
            procesar_herramienta(i)
        else:
            ESCRITOS.append((i["archivo"], WEB + i["archivo"], True))
    sitemap(fechas())
    robots()
    llms()
    manifest()
    juego()
    service_worker()
    print(f"Listo: {len(ESCRITOS)} páginas, sitemap.xml, robots.txt, llms.txt, llms-full.txt y sw.js actualizados.")
