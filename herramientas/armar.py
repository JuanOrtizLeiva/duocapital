#!/usr/bin/env python3
"""Arma public/index.html desde herramientas/plantilla.html.

Los sectores y clientes viven aquí como datos y se escriben en el HTML final,
para que la página se lea completa aunque el JavaScript falle.
Uso:  python3 herramientas/armar.py
"""
import hashlib, html, pathlib, re

BASE = pathlib.Path(__file__).resolve().parent.parent
PUB = BASE / "public"
AUTODIAG = "https://tecnipro.cl"   # pendiente: URL real del Autodiagnóstico 2026

Z = [("cap", "Duocapital Capacitaciones"), ("con", "Duocapital Consultoría"), ("tal", "Duocapital Talento"), ("lab", "Duocapital Labs")]

SEC = [
    ("Sector público", "Equipos que deben rendir cuentas con datos, compras que pasan por licitación y plazos que no esperan.",
     [(0, "Capacitación para funcionarios en las competencias que exige cada servicio"), (1, "Tableros para el seguimiento de programas y presupuesto"), (3, "Alerta Municipal y automatización de reportes periódicos")],
     ["Ministerio de Obras Públicas", "ProChile"], "Participamos en licitaciones y Compra Ágil de Mercado Público."),
    ("Defensa", "Dotaciones que rotan, procesos administrativos exigentes y mucha información que ordenar.",
     [(0, "Capacitación para personal administrativo, técnico y de mando"), (1, "Ordenamiento de información y tableros de control"), (3, "Automatización de procesos administrativos repetitivos")],
     ["Fuerza Aérea de Chile", "Armada de Chile", "DIRECTEMAR", "Hospital Militar"], ""),
    ("Educación", "Equipos académicos y de gestión que necesitan datos confiables y herramientas actuales.",
     [(0, "Cursos y talleres para equipos docentes y de gestión"), (1, "Tableros de gestión académica e indicadores"), (2, "Selección de profesionales para áreas de gestión")],
     ["Pontificia Universidad Católica", "Universidad Andrés Bello"], ""),
    ("Logística y retail", "Operaciones de alto volumen, donde un reporte atrasado o un cargo vacante se nota al día siguiente.",
     [(0, "Capacitación con franquicia SENCE para equipos grandes"), (2, "Selección de jefaturas y supervisores"), (3, "Reportes operacionales que se generan solos")],
     ["DHL", "APL Logistics", "Ripley"], ""),
    ("Salud y seguridad", "Instituciones donde la información debe estar al día y los equipos, actualizados.",
     [(0, "Cursos para equipos administrativos y de apoyo"), (1, "Indicadores de gestión y tableros para jefaturas"), (3, "Automatización de registros y reportes internos")],
     ["ACHS", "Hospital Militar"], ""),
    ("Finanzas y agro", "Empresas que deciden con números y necesitan que esos números lleguen ordenados y a tiempo.",
     [(1, "Modelos de indicadores y control de gestión"), (0, "Cursos a la medida para áreas de finanzas y operaciones"), (3, "Integración de sistemas y consolidación automática de datos")],
     ["BancoEstado Corredores", "Colun"], ""),
]

CL = [("Ministerio de Obras Públicas", "Sector público"), ("Pontificia Universidad Católica", "Educación"), ("Fuerza Aérea de Chile", "Defensa"),
      ("DHL", "Logística"), ("ACHS", "Salud y seguridad"), ("Colun", "Agroindustria"), ("ProChile", "Sector público"),
      ("Universidad Andrés Bello", "Educación"), ("Armada de Chile", "Defensa"), ("DIRECTEMAR", "Autoridad marítima"),
      ("APL Logistics", "Logística"), ("Hospital Militar", "Salud"), ("BancoEstado Corredores", "Finanzas"), ("Ripley", "Retail")]

e = html.escape


def sectores():
    tabs = "".join(
        f'<button type="button" role="tab" id="tab-{i}" aria-controls="tp-{i}" aria-selected="{"true" if i == 0 else "false"}" tabindex="{0 if i == 0 else -1}">{e(s[0])}</button>'
        for i, s in enumerate(SEC))
    out = [f'<div class="tabs" id="tabs" role="tablist" aria-label="Sectores">{tabs}</div>']
    for i, (n, intro, needs, clientes, nota) in enumerate(SEC):
        lis = "".join(f'<li style="--c:var(--{Z[z][0]})"><span class="nb"></span><div><small>{Z[z][1]}</small><p>{e(t)}</p></div></li>' for z, t in needs)
        cls = "".join(f"<b>{e(c)}</b>" for c in clientes)
        nt = f"<p>{e(nota)}</p>" if nota else ""
        out.append(
            f'<div class="tp" id="tp-{i}" role="tabpanel" aria-labelledby="tab-{i}" tabindex="0"><h3 class="tpn">{e(n)}</h3>'
            f'<div class="tg"><div><p class="ti">{e(intro)}</p><ul class="nd">{lis}</ul></div>'
            f'<aside class="cl" aria-label="Clientes del sector {e(n)}"><small>Clientes del sector</small>{cls}{nt}'
            f'<a class="go2" href="#contacto">Conversemos sobre tu sector →</a></aside></div></div>')
    return "\n".join(out)


def clientes():
    icon = '<svg viewBox="0 0 30 46" aria-hidden="true"><rect y="17.6" width="12" height="28.4" rx="6" fill="currentColor" opacity=".5"/><rect x="18" width="12" height="46" rx="6" fill="currentColor"/></svg>'
    row = lambda items, cls: f'<div class="row{cls}">' + "".join(f'<span class="cli">{icon}<b>{e(n)}</b><small>{e(s)}</small></span>' for n, s in items) + "</div>"
    lista = ", ".join(n for n, _ in CL)
    return (f'<div class="mq" id="mq" role="region" aria-label="Clientes: {e(lista)}">'
            + row(CL[:7], "") + row(CL[7:], " rv") + "</div>")


def rv2():
    hs = [30, 38, 34, 46, 42, 55, 50, 62, 58, 70, 66, 80]
    bars = "".join(f'<i class="{"me" if i == 7 else "av" if i == 9 else ""}" style="height:{h}%"></i>' for i, h in enumerate(hs))
    return (bars + '<em style="left:calc(7.5/12*100%);bottom:calc(62% + 10px);transform:translateX(-60%)">Tu empresa</em>'
            '<em style="left:calc(9.5/12*100%);bottom:calc(70% + 46px);transform:translateX(-50%);background:var(--cap);color:#0e1116">Tu sector</em>')


def main():
    t = (BASE / "herramientas/plantilla.html").read_text(encoding="utf-8")
    svg = (BASE / "marca/duocapital-claro.svg").read_text(encoding="utf-8")
    d = re.search(r'<path d="([^"]+)"', svg).group(1)
    v = hashlib.sha1((PUB / "assets/site.css").read_bytes() + (PUB / "assets/site.js").read_bytes()).hexdigest()[:8]
    t = (t.replace("__LOGO_D__", d).replace("__SECTORES__", sectores()).replace("__CLIENTES__", clientes())
          .replace("__RV2__", rv2()).replace("__AUTODIAG__", AUTODIAG).replace("__V__", v))
    assert "__" not in re.sub(r"<script.*?</script>", "", t, flags=re.S).replace("__proto__", ""), "quedó un marcador sin reemplazar"
    (PUB / "index.html").write_text(t, encoding="utf-8")
    print("public/index.html listo,", len(t), "bytes, versión", v)


if __name__ == "__main__":
    main()
