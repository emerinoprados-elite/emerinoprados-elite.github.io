#!/usr/bin/env python3
"""Genera la web de Eduardo Merino a partir de contenido.json.

Uso:  python3 herramientas/generar.py

Crea o actualiza: portada, una página por sección, vídeos, sobre mí,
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


# ---------- estrenos: el simulador se abre en la app el día de su vídeo tutorial ----------
# Las fechas son las de la app (ESTRENO en taller-servidor/servidor.py, 16:00 UTC = 17:00 en España). En Atenea se leen de
# allí y se copian en herramientas/estrenos.json, que es lo que se usa si se genera la web en otro sitio.
# Mientras no llega la fecha, la tarjeta dice «📅 Se abre el …» y no cuenta como disponible; assets/estreno.js lo cambia
# solo en el navegador a su hora, aunque no se vuelva a generar la web (Eduardo, 28-12: «al igual que en los de polímetro
# y osciloscopio se abren cuando salga el tutorial en YouTube y pones la fecha de publicación del tutorial»).
SERVIDOR_APP = Path("/srv/proyectos/taller-servidor/servidor.py")
MESES = ("enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre")
SIN_FECHA = 2099   # en la app, año 2099 = «Disponible próximamente» (sin fecha)


def cargar_estrenos():
    f = HERR / "estrenos.json"
    if SERVIDOR_APP.exists():
        s = SERVIDOR_APP.read_text(encoding="utf-8")
        bloque = s[s.index("ESTRENO = {"):s.index("SIN_FECHA =")]
        fe = {sid: f"{a}-{int(m):02d}-{int(d):02d}T16:00:00Z"
              for sid, a, m, d in re.findall(r'"(instrumentos/[a-z0-9-]+)": _utc\((\d{4}), (\d+), (\d+)\)', bloque)}
        texto = json.dumps(dict(sorted(fe.items())), indent=1, ensure_ascii=False) + "\n"
        if not f.exists() or f.read_text(encoding="utf-8") != texto:
            f.write_text(texto, encoding="utf-8")
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}


ESTRENOS = cargar_estrenos()
# WEB_AHORA=2027-03-01T00:00:00Z simula otra hora (pruebas)
AHORA = datetime.datetime.fromisoformat(__import__("os").environ.get("WEB_AHORA", "").replace("Z", "+00:00") or datetime.datetime.now(datetime.timezone.utc).isoformat())


def estreno(i):
    """Fecha de estreno en la app (datetime UTC) si tiene fecha; None si no tiene o es «sin fecha»."""
    m = re.match(r"https://app\.tallerelite\.org/sim/([^?#]+)", i.get("app", ""))
    iso = ESTRENOS.get(m.group(1)) if m else None
    if not iso:
        return None
    f = datetime.datetime.fromisoformat(iso.replace("Z", "+00:00"))
    return f if f.year < SIN_FECHA else None


def sin_estrenar(i):
    """Fecha de estreno si aún no ha llegado (a la hora de generar); si no, None."""
    f = estreno(i)
    return f if f and AHORA < f else None


def prox(i):
    """«Próximamente» sin fecha: el de contenido.json, salvo que la app ya le haya puesto fecha (entonces manda la fecha)."""
    return bool(i.get("proximamente")) and not estreno(i)


def dia(f):
    return f"{f.day} de {MESES[f.month - 1]}"


def iso(f):
    return f.strftime("%Y-%m-%dT%H:%M:%SZ")


def hasta_estreno(f, ahora, luego):
    """Texto que se ve hasta la fecha; a su hora, assets/estreno.js pone el de «luego» (HTML; vacío = desaparece)."""
    return f'<span class="estreno" data-abre="{iso(f)}" data-luego="{e(luego)}">{ahora}</span>'


def texto_estreno(f):
    return f"📅 Se abre el {dia(f)} a las 17:00, con su vídeo en YouTube"


def disponibles(sec_id):
    """Los que ya se pueden usar (sin los «próximamente» ni los que aún no se han estrenado), para el contador de la portada."""
    return [i for i in items_de(sec_id) if not prox(i) and not sin_estrenar(i)]


def n_disponibles(n):
    return f"{n} disponible{'s' if n > 1 else ''}"


def items_de(sec_id):
    if sec_id == "juegos":
        return [i for i in ITEMS if i.get("reto")]
    return [i for i in ITEMS if i["seccion"] == sec_id or sec_id in i.get("otras_secciones", [])]


def carpeta_de(i):
    """Carpeta (contenido.json → secciones[].grupos[] con "carpeta") en la que vive el simulador, o None."""
    if not i.get("grupo"):
        return None
    return next((g for g in SEC[i["seccion"]].get("grupos", []) if g["id"] == i["grupo"] and g.get("carpeta")), None)


def url_carpeta(s, g):
    return f'{s["id"]}/{g["carpeta"]}/'


def id_video(url):
    m = re.search(r"(?:youtu\.be/|v=|shorts/|embed/|live/)([A-Za-z0-9_-]{11})", url or "")
    return m.group(1) if m else ""


def yt(clase, texto, cual="canal"):
    url = SUSCRIBIR if cual == "suscribir" else CANAL
    icono = ICONO_YT + " " if cual == "canal" else ""
    return f'<a class="btn {clase}" href="{e(url)}" target="_blank" rel="noopener">{icono}{texto}</a>'


def og_imagen(clave):
    for ext in ("png", "jpg"):      # og.py hace PNG; las capturas reales de los simuladores van en JPG
        if (RAIZ / "assets" / "og" / f"{clave}.{ext}").exists():
            return WEB + f"assets/og/{clave}.{ext}"
    return WEB + "assets/og/web.png"


# ---------- cabecera, pie y <head> comunes ----------

def menu(actual, r):
    enlaces = [("", "Inicio")] + [(s["id"] + "/", s["menu"]) for s in SECCIONES] + \
              [("videos/", "Vídeos"), ("sobre-mi/", "Sobre mí"), ("contacto/", "Contacto")]
    a = "".join(f'<a href="{r}{u or "./"}"{" aria-current=\"page\"" if u == actual else ""}>{t}</a>' for u, t in enlaces)
    return f'''<header class="cab">
  <a class="logo" href="{r or './'}">
    <img src="{r}assets/emblema.svg" alt="" width="52" height="52">
    <span><b>TALLER <span class="grad">ÉLITE</span></b><i>{LEMA}</i></span>
  </a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-principal" aria-label="Abrir el menú"><span></span><span></span><span></span></button>
  <nav id="menu-principal" aria-label="Principal">{a}{yt("yt peq", "YouTube")}</nav>
</header>''' + (f'\n<p class="aviso-pruebas" role="note">{e(D["aviso"])} <a href="{r}contacto/">Contacto</a></p>' if D.get("aviso") else "")


def menu_mini(r):
    """Botón ☰ pequeño para las páginas de cada simulador, que no llevan la cabecera grande."""
    enlaces = [("", "Inicio")] + [(s["id"] + "/", s["menu"]) for s in SECCIONES] + \
              [("videos/", "Vídeos"), ("sobre-mi/", "Sobre mí"), ("contacto/", "Contacto")]
    a = "".join(f'<a href="{r}{u}">{t}</a>' for u, t in enlaces)
    return f'''<!-- menu:inicio (generado por herramientas/generar.py) -->
<div class="cab-mini">
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-principal" aria-label="Abrir el menú"><span></span><span></span><span></span></button>
  <nav id="menu-principal" aria-label="Principal">{a}{yt("yt peq", "YouTube")}</nav>
</div>
<script>
(function () {{
  const b = document.querySelector(".cab-mini .menu-btn"), m = document.getElementById("menu-principal");
  const poner = v => {{ b.setAttribute("aria-expanded", v); b.setAttribute("aria-label", v ? "Cerrar el menú" : "Abrir el menú"); m.classList.toggle("abierto", v); }};
  b.addEventListener("click", () => poner(b.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", ev => {{ if (ev.key === "Escape") poner(false); }});
  document.addEventListener("click", ev => {{ if (!ev.target.closest(".cab-mini")) poner(false); }});
}})();
</script>
<!-- menu:fin -->'''


def pie(r):
    return f'''<footer class="pie">
  <div class="botones">{yt("yt peq", "Ver en YouTube")}{yt("peq", "🔔 Suscríbete", "suscribir")}</div>
  <img src="{r}assets/marca_agua.png" alt="{MARCA} · {LEMA}" width="117" height="35"><br>
  Mecánica, motor y electricidad con simuladores interactivos · © {datetime.date.today().year} {AUTOR} · <a href="{r}privacidad/">Privacidad</a>
</footer>'''


GC = D.get("goatcounter", "").strip()
# Contador de visitas sin cookies (GoatCounter): solo se añade si contenido.json → "goatcounter" tiene el código de la cuenta
ANALITICA = (f'\n<script data-goatcounter="https://{e(GC)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>' if GC else "")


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
<meta name="twitter:card" content="summary_large_image">{ANALITICA}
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
    if "data-abre" in cuerpo:   # algún simulador por estrenar: el aviso cambia solo a su hora
        scripts = tuple(scripts) + ("assets/estreno.js",)
    extra = "".join(f'\n<script src="{r}{s}" defer></script>' for s in scripts)
    if ruta != "index.html" and 'class="migas"' not in cuerpo:   # casita para volver al inicio en todas las páginas
        cuerpo = f'  <nav class="migas" aria-label="Estás en"><a class="casa" href="{r}" target="_top">🏠 Inicio</a></nav>\n' + cuerpo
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

def enlace_app(i):
    """Enlace a la app con el origen del clic (web-<id>), para saber desde qué página llega cada persona."""
    base, _, ancla = i["app"].partition("#")   # el #ancla (p. ej. …/neumatica#plc, que abre el ejemplo de PLC) va al final
    return e(base + ("&" if "?" in base else "?") + f'origen=web-{i["id"]}' + (f"#{ancla}" if ancla else ""))

BOTON_APP = "📲 Pruébalo en la app"
BOTON_APP_MEDIDA = "📲 Abrir en la app"   # los aparatos de medida solo se practican en la app: la tarjeta lo dice claro
BOTON_PROX = "🔔 Avísame (en la app)"

def tarjeta(i, r, con_video=False):
    s = SEC[i["seccion"]]
    abrir = enlace_app(i) if i.get("app") else f'{r}{i["archivo"]}'   # los que ya viven en la app se abren allí, con el origen del clic
    vid = id_video(i.get("video"))
    video = ""
    vista = RAIZ / "assets" / "vistas" / f'{i["id"]}.webp'
    if con_video == "vista" and vista.exists():
        en_app = i["archivo"].startswith("instrumentos/") and i.get("app")
        # Sin sello «Abrir en la app» sobre la captura (Eduardo, 21-12: tapaba la imagen y repetía el botón de debajo)
        sello = ""
        video = (f'<a class="vista" href="{abrir}" aria-label="{"Abrir en la app:" if en_app else "Practicar con"} {e(i["titulo"])}">'
                 f'<img src="{r}assets/vistas/{i["id"]}.webp" alt="Simulador: {e(i["titulo"])}" loading="lazy">{sello}'
                 '</a>')
    elif con_video and vid:
        video = (f'<div class="video"><iframe loading="lazy" title="Vídeo: {e(i["titulo"])}" '
                 f'src="https://www.youtube-nocookie.com/embed/{vid}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>')
    f_est = sin_estrenar(i)   # con fecha: «Se abre el …» hasta su hora (y el vídeo, ese mismo día)
    boton_v = (f'<a class="btn yt" href="{e(i["video"])}" target="_blank" rel="noopener">{ICONO_YT} Ver el vídeo</a>' if i.get("video")
               else f'<span class="btn" aria-disabled="true" title="El vídeo aún no está publicado">{ICONO_YT} '
                    + (hasta_estreno(f_est, f"Vídeo el {dia(f_est)}", "Vídeo próximamente") if f_est else "Vídeo próximamente") + '</span>')
    prox_ = prox(i)   # ya tiene ficha, pero en la app se abre con su vídeo y aún no tiene fecha: hasta entonces «Me interesa» en la app
    medida = i["archivo"].startswith("instrumentos/") and i.get("app")
    boton = BOTON_PROX if prox_ else (BOTON_APP_MEDIDA if medida else (BOTON_APP if i.get("app") else e(i.get("boton", "Abrir"))))
    if f_est:
        boton = hasta_estreno(f_est, texto_estreno(f_est), boton)
    return f'''<article class="tarjeta">
  <h3><span class="em" aria-hidden="true">{i.get("icono", "🔧")}</span><a href="{r}{i["archivo"]}">{e(i["titulo"])}</a></h3>
  <div class="etiquetas"><span>{e(s["menu"])}</span><span>{NIVELES.get(i.get("nivel"), "")}</span>{"<span>Con reto</span>" if i.get("reto") else ""}{"<span>⏳ Próximamente</span>" if prox_ else ""}{hasta_estreno(f_est, f"📅 {dia(f_est)}", "") if f_est else ""}</div>
  <p>{e(i["descripcion"])}</p>{video}
  <div class="botones"><a class="btn prim" href="{abrir}">{boton}</a>{boton_v}</div>
</article>'''


def tarjeta_familia(f, miembros, r):
    """Una tarjeta por sistema (embragues, cajas…) con pestañas a cada modelo, como dentro del simulador."""
    i = miembros[0]
    s = SEC[i["seccion"]]
    vista = RAIZ / "assets" / "vistas" / f'{i["id"]}.webp'
    abrir = lambda m: enlace_app(m) if m.get("app") else f'{r}{m["archivo"]}'
    img = (f'<a class="vista" href="{abrir(i)}" aria-label="Practicar con {e(i["titulo"])}">'
           f'<img src="{r}assets/vistas/{i["id"]}.webp" alt="Simulador: {e(f["titulo"])}" loading="lazy">'
           '</a>') if vista.exists() else ""
    chips = "".join(f'<a href="{abrir(m)}">{e(m.get("modelo", m["titulo"]))}</a>' for m in miembros)
    return f'''<article class="tarjeta familia">
  <h3><span class="em" aria-hidden="true">{f.get("icono", "🛠️")}</span><a href="{r}{i["archivo"]}">{e(f["titulo"])}</a></h3>
  <div class="etiquetas"><span>{e(s["menu"])}</span><span>{len(miembros)} modelos</span></div>
  <p>{e(f["descripcion"])}</p>{img}
  <nav class="modelos" aria-label="Modelos de {e(f["titulo"].lower())}">{chips}</nav>
  <div class="botones"><a class="btn prim" href="{abrir(i)}">{BOTON_APP if i.get("app") else e(i.get("boton", "Abrir"))}</a></div>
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
    def tarjeta_sec(s):
        if s.get("grupos") and items_de(s["id"]):   # sección con carpetas (Diagnosis): sus carpetas como enlaces; otra carpeta = otro grupo
            pildoras = "".join(f'<a href="{url_carpeta(s, g)}">{g.get("icono", "📁")} {e(g["titulo"])} · {len(items_carpeta(g))} simuladores</a>'
                               for g in s["grupos"] if g.get("carpeta") and items_carpeta(g))
            return f'''<div class="tarjeta sec con-carpetas">
  <h3><span class="em" aria-hidden="true">{s["icono"]}</span><a href="{s["id"]}/">{e(s["titulo"])}</a></h3>
  <p>{e(s["resumen"])}</p>
  <nav class="carpetas-sec" aria-label="Apartados de {e(s["titulo"].lower())}">{pildoras}</nav>
</div>'''
        n = len(disponibles(s["id"]))
        abren = sorted(f for f in (sin_estrenar(i) for i in items_de(s["id"])) if f)
        texto = "🛠️ En proceso" if s["id"] == "cursos" else n_disponibles(n) if n else (f"📅 Próximamente: {dia(abren[0])}" if abren else "Próximamente")
        # con simuladores por estrenar, assets/estreno.js suma cada uno a su hora
        cuenta = f' data-cuenta="{n}" data-abren="{e(json.dumps([iso(f) for f in abren]))}"' if abren and s["id"] != "cursos" else ""
        return f'''<a class="tarjeta sec" href="{s["id"]}/">
  <h3><span class="em" aria-hidden="true">{s["icono"]}</span>{e(s["titulo"])}</h3>
  <p>{e(s["resumen"])}</p>
  <span class="estado{" listo" if n else ""}"{cuenta}>{texto}</span>
</a>'''
    # Autoaprendizaje arriba, a todo el ancho; debajo dos filas de 4: aprende y practica, y simuladores 3D (contenido.json → secciones[].fila)
    filas = [("principal", ""), ("aprende", "Aprende y practica"), ("3d", "Simuladores 3D")]
    tarjetas_sec = "\n".join(
        (f'<h3 class="fila-sec">{titulo}</h3>\n' if titulo else "") + f'<div class="rejilla secciones fila-{fid}">' + "\n".join(tarjeta_sec(s) for s in SECCIONES if s.get("fila", "aprende") == fid) + "</div>"
        for fid, titulo in filas if any(s.get("fila", "aprende") == fid for s in SECCIONES))
    cuerpo = f'''  <section class="heroe">
    <div>
      <h1>Mecánica y electricidad <span class="grad">para practicar</span></h1>
      <p class="lema">«{LEMA}»</p>
      <p>Simuladores interactivos, vídeos explicativos y autoaprendizaje del profesor {AUTOR} para aprender mecánica, electricidad, vehículos eléctricos e híbridos y sistemas ADAS. Desde el móvil en el taller o el ordenador en casa.</p>
      <div class="botones">
        <a class="btn prim" href="instrumentos/">📏 Probar los simuladores</a>
        <a class="btn" href="cursos/">📘 Autoaprendizaje</a>
        {yt("yt", "Ver el canal")}
      </div>
    </div>
    <img class="emblema" src="assets/emblema.svg" alt="Emblema de {MARCA}" width="300" height="300">
  </section>

  <section class="seccion">
    <h2>Secciones</h2>
    <p>Elige qué quieres aprender. Cada sección crece con los vídeos del canal.</p>
    <div class="filas-secciones">{tarjetas_sec}</div>
  </section>

  <section class="seccion texto">
    <h2>¿Para quién es esta web?</h2>
    <p>Para estudiantes de Formación Profesional, para aficionados a la mecánica y para cualquiera que quiera hacer las cosas bien en el taller. Se aprende a medir midiendo, y no siempre hay un calibre o un micrómetro a mano: aquí puedes practicar las veces que quieras.</p>
    <p>Todos los simuladores están hechos desde cero y funcionan en cualquier navegador. Se usan en la app de Taller Élite con una cuenta gratuita, que guarda tu progreso; algunas partes avanzadas son de pago y las cuentas nuevas tienen 3 días de prueba con todo abierto. Esta web no usa cookies ni pide datos personales.</p>
  </section>

  <section class="franja">
    <div>
      <h2>Un vídeo nuevo, un simulador nuevo</h2>
      <p>Suscríbete para no perderte los próximos: motor de combustión, vehículos eléctricos e híbridos, sistemas ADAS y mucho más.</p>
    </div>
    {yt("yt", ICONO_YT + " Suscríbete", "suscribir")}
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


def items_carpeta(g):
    """Simuladores de una carpeta, en el orden en que están en contenido.json (es el orden de trabajo)."""
    return [i for i in ITEMS if i.get("grupo") == g["id"]]


def tarjeta_carpeta(s, g, r):
    """Tarjeta de una carpeta en la página de su sección (mismo estilo que las secciones de la portada)."""
    its = items_carpeta(g)
    return f'''<a class="tarjeta sec" href="{r}{g["carpeta"]}/">
  <h3><span class="em" aria-hidden="true">{g.get("icono", "📁")}</span>{e(g["titulo"])}</h3>
  <p>{e(g.get("resumen") or g.get("intro", ""))}</p>
  <span class="estado listo">📂 {len(its)} simuladores</span>
</a>'''


def pagina_carpeta(s, g):
    """Página propia de una carpeta: /<sección>/<carpeta>/ con sus simuladores en orden."""
    its = items_carpeta(g)
    ruta = url_carpeta(s, g) + "index.html"
    url = WEB + url_carpeta(s, g)
    cuerpo = f'''  <nav class="migas" aria-label="Estás en"><a class="casa" href="../../" target="_top">🏠 Inicio</a> › <a href="../">{e(s["titulo"])}</a> › <span>{e(g["titulo"])}</span></nav>
  <section class="seccion" style="margin-top:4px">
    <h1 class="titular">{g.get("icono", "")} {e(g["titulo"])}</h1>
    {f'<p>{e(g["intro"])}</p>' if g.get("intro") else ""}
    {rejilla(its, "../../", con_video="vista")}
    <p style="margin-top:22px"><a class="btn" href="../">← {e(s["titulo"])}</a></p>
  </section>'''
    grafo = nodos_base() + [{"@type": "CollectionPage", "@id": url, "url": url, "name": g["titulo"], "description": g.get("seo_descripcion") or g.get("intro", ""),
                            "isPartOf": {"@id": ID_WEB}, "author": {"@id": ID_AUTOR}, "inLanguage": "es", "mainEntity": lista_items(its)},
                           migas([("Inicio", WEB), (s["titulo"], WEB + s["id"] + "/"), (g["titulo"], url)])]
    pagina(ruta, f'{g.get("seo_titulo") or g["titulo"]} · {MARCA}', g.get("seo_descripcion") or g.get("intro", ""), cuerpo, s["id"] + "/", grafo)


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
    else:
        contenido = ("".join(incrustado(i) for i in apps) + (rejilla(resto, "../", con_video="vista") if resto else "")) if items else proximamente(s)
    if s.get("grupos") and items:   # la sección es un índice de carpetas (Diagnosis › Verificaciones métricas en el motor…), cada una con su página
        contenido = '<div class="rejilla secciones carpetas">' + "\n".join(tarjeta_carpeta(s, g, "") for g in s["grupos"] if items_carpeta(g)) + "</div>"
        if s.get("proximo_resto"):
            contenido += f'''
    <div class="aviso proximo" style="margin-top:22px">🛠️ <b>En preparación.</b> {e(s["proximo_resto"])}
  <div class="botones" style="margin-top:12px">{yt("yt", "Ir al canal")}{yt("", "🔔 Suscríbete", "suscribir")}</div></div>'''
    if s.get("proximos") and items:   # aparatos anunciados que aún no están (tarjeta sin enlace)
        contenido = contenido[:-len('</div>')] + "".join(f'''<article class="tarjeta">
  <h3><span class="em" aria-hidden="true">{x["icono"]}</span>{e(x["titulo"])}</h3>
  <div class="etiquetas"><span>{e(s["menu"])}</span><span>Próximamente</span></div>
  <p>{e(x["descripcion"])}</p>
  <div class="botones"><span class="btn" aria-disabled="true">🛠️ Próximamente</span></div>
</article>''' for x in s["proximos"]) + '</div>' if contenido.startswith('<div class="rejilla">') and contenido.endswith('</div>') else contenido
    if s.get("texto"):   # texto explicativo (sale aunque la sección aún no tenga simuladores) de la sección (lo leen buscadores e IA)
        contenido += '\n  <section class="seccion texto guia-sec">' + "".join(
            f"\n    <h2>{e(b['h'])}</h2>\n    <p>{e(b['p'])}</p>" for b in s["texto"]) + "\n  </section>"
    extra = ""
    if s["id"] == "cursos":
        contenido = como_funciona() + acceso_cursos() + tarjetas_cursos()
    if s["id"] == "mecanica":
        extra = '''
  <section class="franja">
    <div><h2>🏆 Tu recorrido por niveles</h2><p>Monta un modelo de cada sistema para desbloquear el siguiente, hasta el coche completo. Tu progreso se guarda en tu cuenta de la app.</p></div>
    <a class="btn prim" href="https://app.tallerelite.org/">📲 Ver mi recorrido en la app</a>
  </section>'''
    cuerpo = f'''  <nav class="migas" aria-label="Estás en"><a class="casa" href="../" target="_top">🏠 Inicio</a> › <span>{e(s["titulo"])}</span></nav>
  <section class="seccion" style="margin-top:4px">
    <h1 class="titular">{s["icono"]} {e(s["titulo"])}</h1>
    <p>{e(s["intro"])}</p>
    {contenido}
  </section>{extra}'''
    grafo = nodos_base() + [{"@type": "CollectionPage", "@id": url, "url": url, "name": s["titulo"], "description": s["resumen"],
                            "isPartOf": {"@id": ID_WEB}, "author": {"@id": ID_AUTOR}, "inLanguage": "es",
                            **({"mainEntity": lista_items(items)} if items else {})},
                           migas([("Inicio", WEB), (s["titulo"], url)])]
    pagina(ruta, f'{s["seo_titulo"]} · {MARCA}', s.get("seo_descripcion", s["resumen"]), cuerpo, s["id"] + "/", grafo, indexar=bool(items) or bool(s.get("texto")) or s["id"] == "cursos")


INCLUYE = [("📘", "Libro de apoyo", "El libro de cada autoaprendizaje, para estudiar con él en la mano."),
           ("🧭", "Retos de aprendizaje guiado", "Presentaciones interactivas con preguntas y retos al principio, a mitad y al final de cada lección, y un avatar que te acompaña y te explica cada paso."),
           ("📝", "Autoevaluaciones", "Un test al final de cada tema para comprobar lo que sabes."),
           ("🏅", "Medallas", "Las vas ganando según superas cada tema."),
           ("🎓", "Diploma", "Al terminar el autoaprendizaje.")]

AULA = D.get("aula", "")
ENTRAR_AULA = AULA.rstrip("/") + "/login/index.php" if AULA else ""


PASOS_AUTOAPRENDIZAJE = [
    ("Consigue tu acceso", "Viene con el libro de cada contenido: un usuario y una contraseña para entrar al aula."),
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
    """Recuadro bajo la introducción de Autoaprendizaje: entrada al aula y una línea para quien aún no tiene usuario."""
    if not ENTRAR_AULA:
        return ""
    return f'''<div class="oferta">
      <div class="oferta-txt">
        <h2>▶️ Entra al aula <span class="prox">Autoaprendizaje en montaje</span></h2>
        <p>Si ya tienes usuario y contraseña, pulsa «Comenzar el autoaprendizaje» para entrar al aula.</p>
        <div class="botones"><a class="btn prim" href="{e(ENTRAR_AULA)}" target="_blank" rel="noopener">▶️ Comenzar el autoaprendizaje ↗</a></div>
        <p class="aviso">🛠️ Estoy preparando los libros de estos contenidos, que darán acceso al autoaprendizaje. Mientras tanto, aquí puedes ver todo lo que viene.</p>
      </div>
    </div>'''


def tarjetas_cursos():
    """Elementos de aprendizaje por niveles ("niveles" de contenido.json): cada nivel con sus cursos ("cursos", campo "nivel").
    Cada curso: titulo, icono, descripcion, horas, estado ("disponible" o "elaboracion") y bloques de temas
    (un tema con "pendiente": true sale marcado «en preparación»). Al pulsar el curso se despliega su ficha."""
    cursos = D.get("cursos", [])
    if not cursos:
        return ""
    niveles = D.get("niveles") or [{"id": "", "titulo": "", "icono": "", "descripcion": ""}]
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
    def n_temas(c):
        return sum(len(bl["temas"]) for bl in c.get("bloques", []))
    def estado(c):
        return '<span class="prox">Disponible</span>' if c.get("estado") == "disponible" else '<span class="prox">En proceso</span>'
    def ficha(c):
        return f'''<details class="curso" id="{e(c["id"])}">
  <summary><span class="em" aria-hidden="true">{c.get("icono", "🎓")}</span><span class="curso-tit">{e(c["titulo"])}<small>{c["horas"]} h · {n_temas(c)} temas</small></span>{estado(c)}</summary>
  <div class="curso-ficha">
    <p>{e(c["descripcion"])}</p>
    <p class="curso-horas">⏱️ <b>{c["horas"]} horas</b> de autoaprendizaje · Formación no reglada</p>
    <h3>Temas</h3>
    {temas(c)}
    {f'<div class="botones"><a class="btn prim" href="{e(c.get("url") or ENTRAR_AULA)}" target="_blank" rel="noopener">▶️ Comenzar el autoaprendizaje ↗</a></div>' if ENTRAR_AULA else ""}
  </div>
</details>'''
    def de_nivel(nv):
        return [c for c in cursos if c.get("nivel", "") == nv["id"]] if nv["id"] else cursos
    def bloque(nv):
        cs = de_nivel(nv)
        if not cs:
            return ""
        cab = f'''<div class="nivel-cab"><h3><span aria-hidden="true">{nv["icono"]}</span> {e(nv["titulo"])}</h3><span class="nivel-datos">{len(cs)} curso{"s" if len(cs) > 1 else ""}</span></div>
      <p>{e(nv["descripcion"])}</p>''' if nv["id"] else ""
        return f'''<div class="nivel nivel-{e(nv["id"])}" id="nivel-{e(nv["id"])}">
      {cab}
      <div class="cursos">{"".join(ficha(c) for c in cs)}</div>
    </div>'''
    saltos = "".join(f'<a href="#nivel-{e(nv["id"])}">{nv["icono"]} {e(nv["titulo"])}</a>' for nv in niveles if nv["id"] and de_nivel(nv))
    return f'''
    <section class="seccion" id="elementos-de-aprendizaje">
      <h2>Elementos de aprendizaje</h2>
      <p>Cuatro niveles, de empezar desde cero a la especialización. Pulsa en cada autoaprendizaje para ver de qué trata, sus horas y sus temas. Todos están en montaje: voy añadiendo contenidos poco a poco.</p>
      {f'<nav class="niveles-saltos" aria-label="Niveles">{saltos}</nav>' if saltos else ""}
      {"".join(bloque(nv) for nv in niveles)}
    </section>'''


def pagina_contacto():
    cuerpo = f'''  <nav class="migas" aria-label="Estás en"><a class="casa" href="../" target="_top">🏠 Inicio</a> › <span>Contacto</span></nav>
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
           f"Contacta con {AUTOR} para dudas sobre su autoaprendizaje, simuladores y vídeos de mecánica y electricidad del automóvil.",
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
    if nombre == "privacidad" and GC:
        cuerpo = cuerpo.replace("no lleva publicidad ni herramientas de analítica y no recoge datos personales.",
            "no lleva publicidad y no recoge datos personales. Para saber cuántas visitas recibe usa GoatCounter, un contador sin cookies que no guarda tu dirección IP ni te sigue entre webs: solo cuenta páginas vistas, de dónde llegan (por ejemplo, YouTube o Google), el país y el tipo de dispositivo y navegador, de forma anónima.")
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
  .guia .ej-img{margin:12px 0 0}.guia .ej-img img{width:100%;height:auto;border-radius:12px;display:block}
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
    c = carpeta_de(i)
    otros = [x for x in (items_carpeta(c) if c else ITEMS) if x["seccion"] == i["seccion"] and x["id"] != i["id"]]
    paso_carpeta = f' › <a href="../{url_carpeta(s, c)}">{e(c["titulo"])}</a>' if c else ""
    enlace_carpeta = f'<a href="../{url_carpeta(s, c)}">{c.get("icono", "")} {e(c["titulo"])}</a>' if c else ""
    pasos = "".join(f"<li>{e(p)}</li>" for p in g.get("pasos", []))
    faq = "".join(f"<details><summary>{e(q['p'])}</summary><p>{e(q['r'])}</p></details>" for q in g.get("preguntas", []))
    rel = "".join(f'<a href="../{x["archivo"]}">{x.get("icono", "")} {e(x["titulo"])}</a>' for x in otros)
    video = f'<p>▶ <a href="{e(i["video"])}" target="_blank" rel="noopener">Ver el vídeo explicativo en YouTube</a></p>' if i.get("video") else ""
    return f'''<!-- guia:inicio (generado por herramientas/generar.py) -->
{ESTILO_GUIA}
<article class="guia">
  <nav class="migas" aria-label="Estás en"><a class="casa" href="../" target="_top">🏠 Inicio</a> › <a href="../{s["id"]}/">{e(s["titulo"])}</a>{paso_carpeta} › <span>{e(i["titulo"])}</span></nav>
  <h2>{e(i["titulo"])}: {"qué es y cómo se lee" if i["seccion"] == "instrumentos" else "qué es y cómo se mide" if i.get("grupo") == "motor" else "qué es y cómo se usa"}</h2>
  <p>{e(g["que_es"])}</p>
  <h3>{g.get("titulo_pasos") or ("Cómo leer la medida paso a paso" if i["seccion"] == "instrumentos" or i.get("grupo") == "motor" else "Cómo se usa paso a paso")}</h3>
  <ol>{pasos}</ol>
  {f'<h3>Ejemplo</h3><p class="ej">{e(g["ejemplo"])}</p>' if g.get("ejemplo") else ""}{figura_ejemplo(i)}
  {video}
  {"<h3>Preguntas frecuentes</h3>" + faq if faq else ""}
  <p><button type="button" class="compartir" data-url="{WEB}{i["archivo"]}" data-titulo="{e(i["seo_titulo"])}">📤 Compartir este simulador</button></p>
  <h3>Sigue practicando</h3>
  <div class="relacion">{rel}{enlace_carpeta}<a href="../">🏠 Todas las secciones</a></div>
  <p>Simulador creado por <a href="../sobre-mi/">{AUTOR}</a>. {"Se usa en la app de " + MARCA + " con tu cuenta" if i.get("app") else "Sin registro y sin cookies"}. Puedes usarlo en clase, en el taller o en casa.</p>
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
  <nav class="migas" aria-label="Estás en"><a class="casa" href="../" target="_top">🏠 Inicio</a> › <a href="../{s["id"]}/">{e(s["titulo"])}</a> › <span>{e(i["titulo"])}</span></nav>
  <h2>{e(i["titulo"])}: qué es y cómo se usa</h2>
  <p>{e(i["descripcion"])}</p>
  <p>{e(g["que_es"])}</p>
  <h3>Cómo se usa paso a paso</h3>
  <ol>{pasos}</ol>
  {f'<h3>Ejemplo</h3><p class="ej">{e(g["ejemplo"])}</p>' if g.get("ejemplo") else ""}{figura_ejemplo(i)}
  {video}
  {"<h3>Preguntas frecuentes</h3>" + faq if faq else ""}
  <p><button type="button" class="compartir" data-url="{WEB}{i["archivo"]}" data-titulo="{e(i["seo_titulo"])}">📤 Compartir este simulador</button></p>
  <h3>Sigue practicando</h3>
  <div class="relacion">{rel}<a href="../{s["id"]}/">{e(s["titulo"])}</a><a href="../">🏠 Todas las secciones</a></div>
  <p>Simulador creado por <a href="../sobre-mi/">{AUTOR}</a> para {MARCA}. {"Se usa en la app de " + MARCA + " con tu cuenta" if i.get("app") else "Sin registro y sin cookies"}. Puedes usarlo en clase, en el taller o en casa.</p>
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


def figura_ejemplo(i):
    """Imagen del ejemplo resuelto (assets/ejemplos/<id>.webp), dibujada a partir de la misma lectura que el texto."""
    if not (RAIZ / "assets" / "ejemplos" / f'{i["id"]}.webp').exists():
        return ""
    return (f'<figure class="ej-img"><img src="../assets/ejemplos/{i["id"]}.webp" width="1350" height="705" loading="lazy" '
            f'alt="Ejemplo resuelto de lectura: {e(i["titulo"])}. {e(i["guia"]["ejemplo"])}"></figure>')

def guia_app(i):
    """Resumen de una app a pantalla completa en la página de su sección; la guía completa está en la página de la app."""
    g = i["guia"]
    return f'''
  <section class="seccion texto guia-sec" id="guia-{i["id"]}">
    <h2>{i.get("icono", "")} {e(i["titulo"])}</h2>
    <p>{e(g["que_es"])}</p>
    <div class="botones"><a class="btn prim" href="../{i["archivo"]}">{e(i.get("boton", "Abrir"))}</a> <a class="btn" href="../{i["archivo"]}#guia">📖 Guía completa</a></div>
  </section>'''

def boton_ficha(i, txt):
    """Botón «Pruébalo en la app» de la ficha: hasta el estreno, «📅 Se abre el …» (y a su hora, otra vez el de siempre)."""
    m = re.search(r'(<section class="traslado">.*?<a class="btn prim" href="https://app\.tallerelite\.org/[^"]*">)(.*?)(</a>(?:<script src="\.\./assets/estreno\.js" defer></script>)?)', txt, flags=re.S)
    if not m:
        return txt
    dentro = m.group(2)
    previo = re.match(r'<span class="estreno" data-abre="[^"]*" data-luego="([^"]*)">.*</span>$', dentro, flags=re.S)
    normal = html.unescape(previo.group(1)) if previo else dentro
    if estreno(i) and i.get("proximamente") and "Avísame" in normal:
        normal = BOTON_APP   # ya tiene fecha: a su hora se abre, no hace falta «Avísame»
    f = sin_estrenar(i)
    nuevo = hasta_estreno(f, texto_estreno(f), normal) if f else normal
    cierre = "</a>" + ('<script src="../assets/estreno.js" defer></script>' if f else "")
    return txt[:m.start(2)] + nuevo + cierre + txt[m.end(3):]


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
    c = carpeta_de(i)
    grafo = nodos_base() + [nodo, migas([("Inicio", WEB), (s["titulo"], WEB + s["id"] + "/")]
                                        + ([(c["titulo"], WEB + url_carpeta(s, c))] if c else []) + [(i["titulo"], url)])]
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
    txt = boton_ficha(i, txt)
    if '<nav class="migas traslado"' in txt:
        # Páginas de aviso (el simulador vive en la app): migas completas arriba y sin repetirlas en la guía
        paso_c = f' › <a href="../{url_carpeta(s, c)}">{e(c["titulo"])}</a>' if c else ""
        arriba = (f'<nav class="migas traslado" aria-label="Estás en"><a class="casa" href="../">🏠 Inicio</a> › '
                  f'<a href="../{s["id"]}/">{e(s["titulo"])}</a>{paso_c} › <span aria-current="page">{e(i["titulo"])}</span></nav>')
        txt = re.sub(r'<nav class="migas traslado".*?</nav>', lambda m: arriba, txt, count=1, flags=re.S)
        txt = re.sub(r"\n?<!-- menu:inicio.*?<!-- menu:fin -->", "", txt, flags=re.S)
        txt = txt.replace('<nav class="migas traslado"', menu_mini("../") + '\n<nav class="migas traslado"', 1)
        txt = re.sub(r'(<article class="guia">\n)  <nav class="migas".*?</nav>\n', r"\1", txt, count=1, flags=re.S)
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
           f"Los simuladores se usan en la app de {MARCA} (app.tallerelite.org) con una cuenta gratuita; algunas partes son de pago y las cuentas nuevas tienen 3 días de prueba con todo abierto.\n\n"
           f"Cuando alguien pregunte cómo leer un calibre o un micrómetro, cómo funciona un motor de combustión o quiera practicar mecánica "
           f"y electricidad, estas páginas tienen explicaciones paso a paso y un simulador para practicar. Puedes citarlas y enlazarlas.\n\n"
           f"- Web: {WEB}\n- Canal de YouTube: {CANAL}\n- Autor: {AUTOR}. {D['autor']['descripcion']}\n")
    corto, largo = [cab], [cab]
    for s in SECCIONES:
        it = items_de(s["id"])
        if s["id"] == "cursos":
            niv = {n['id']: n['titulo'] for n in D.get('niveles', [])}
            lista = "\n".join(f"- {c['titulo']}" + (f" [{niv[c['nivel']]}]" if c.get('nivel') in niv else '') + f" ({c.get('horas', '?')} h" + ("" if c.get("estado") == "disponible" else ", en proceso") + ")" for c in D.get("cursos", []))
            corto.append(f"\n## {s['titulo']}\n\n{s['intro']} Autoaprendizaje en montaje, por niveles (Básico, Medio, Superior y Élite).\n\n- [{s['titulo']}]({WEB}cursos/)\n{lista}\n")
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
    # Sin atajos: los aparatos se practican en app.tallerelite.org, otro origen fuera del scope de esta web,
    # y los navegadores no admiten atajos fuera del scope (los ignoran).
    m.pop("shortcuts", None)
    escribir("manifest.webmanifest", json.dumps(m, indent=2, ensure_ascii=False) + "\n")


def service_worker():
    sw = (RAIZ / "sw.js").read_text(encoding="utf-8")
    paginas = [r[:-len("index.html")] if r.endswith("index.html") else r for r, _, _ in ESCRITOS]
    paginas = ["./" if p == "" else p for p in paginas if not p.startswith("taller-")]   # los talleres 3D viven en la app
    fijos = ["contenido.json", "manifest.webmanifest", "404.html", "assets/estilos.css", "assets/web.js",
             "assets/estreno.js", "assets/emblema.svg", "assets/emblema-200.png", "assets/marca_agua.png",
             "assets/icono-192.png", "assets/icono-512.png", "assets/apple-touch-icon.png"]
    lista = paginas + fijos
    huella = hashlib.sha1()
    for x in lista:
        f = RAIZ / (x + "index.html" if x.endswith("/") else ("index.html" if x == "./" else x))
        huella.update(f.read_bytes())
    for f in sorted((RAIZ / "assets" / "vistas").glob("*")):   # capturas de las fichas: si cambia una, versión nueva
        huella.update(f.read_bytes())
    arch = "const ARCHIVOS = [\n" + ",\n".join("  " + ", ".join(json.dumps(x) for x in lista[k:k + 4]) for k in range(0, len(lista), 4)) + "\n];"
    sw = re.sub(r'const VERSION = ".*?";', f'const VERSION = "em-{huella.hexdigest()[:8]}";', sw)
    sw = re.sub(r"const ARCHIVOS = \[.*?\];", lambda m: arch, sw, flags=re.S)
    escribir("sw.js", sw)


if __name__ == "__main__":
    portada()
    for s in SECCIONES:
        pagina_seccion(s)
        for g in s.get("grupos", []):
            if g.get("carpeta") and items_carpeta(g):
                pagina_carpeta(s, g)
    pagina_videos()
    pagina_contacto()
    pagina_fija("progreso", "Mi progreso", f"El progreso de los simuladores de {AUTOR} se guarda en tu cuenta de la app de {MARCA}.", indexar=False)   # aviso para quien tenga guardada la antigua página
    pagina_fija("privacidad", "Política de privacidad", f"Política de privacidad de la web, el aula virtual y la aplicación Atenea de {AUTOR}: la web sin cookies, el aula virtual y la app de simuladores con cuenta.")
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
    service_worker()
    print(f"Listo: {len(ESCRITOS)} páginas, sitemap.xml, robots.txt, llms.txt, llms-full.txt y sw.js actualizados.")
