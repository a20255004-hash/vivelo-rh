#!/usr/bin/env python3
"""Genera las plantillas de Excel nuevas de la Biblioteca de documentos (diciembre de 2026).

Uso:  python3 scripts/plantillas-nuevas.py
Escribe en assets/plantillas/: perfil-del-puesto, legajo-del-trabajador, pliego-de-reclamos, cierre-de-planilla.
Todas usan datos de empresas ficticias y fórmulas vivas: se cambia una celda amarilla y todo se recalcula.
"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "assets" / "plantillas"
NOCHE, CELESTE, AZAFRAN, VERDE = "0F2A3D", "7CC6EA", "F2A900", "2F6B3F"
ENTRADA = PatternFill("solid", fgColor="FFF3C4")   # celdas que se editan
SUAVE = PatternFill("solid", fgColor="EEF7FC")
CAB = PatternFill("solid", fgColor=NOCHE)
fino = Side(style="thin", color="C9D6DF")
BORDE = Border(left=fino, right=fino, top=fino, bottom=fino)


def titulo(ws, texto, sub, ancho):
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=ancho)
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=ancho)
    a, b = ws.cell(1, 1, texto), ws.cell(2, 1, sub)
    a.font, b.font = Font(name="Calibri", size=18, bold=True, color="FFFFFF"), Font(name="Calibri", size=10, color="DDE7EF")
    for r in (1, 2):
        for c in range(1, ancho + 1):
            ws.cell(r, c).fill = CAB
    ws.row_dimensions[1].height = 30
    b.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[2].height = 30


def cabecera(ws, fila, textos, desde=1):
    for i, t in enumerate(textos):
        c = ws.cell(fila, desde + i, t)
        c.font, c.fill, c.border = Font(bold=True, color="FFFFFF"), CAB, BORDE
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws.row_dimensions[fila].height = 36


def celda(ws, fila, col, valor, entrada=False, centro=False, negrita=False, fmt=None):
    c = ws.cell(fila, col, valor)
    c.border = BORDE
    c.font = Font(name="Calibri", size=11, color=NOCHE, bold=negrita)
    c.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center" if centro else "left")
    if entrada:
        c.fill = ENTRADA
    if fmt:
        c.number_format = fmt
    return c


def anchos(ws, lista):
    from openpyxl.utils import get_column_letter
    for i, w in enumerate(lista, 1):
        ws.column_dimensions[get_column_letter(i)].width = w


def nota(ws, fila, texto, ancho):
    ws.merge_cells(start_row=fila, start_column=1, end_row=fila, end_column=ancho)
    c = ws.cell(fila, 1, texto)
    c.font = Font(name="Calibri", size=9, color="5B7083")
    c.alignment = Alignment(wrap_text=True, vertical="top")


# ───────────────────────── 1. Perfil del puesto ─────────────────────────
def perfil():
    wb = Workbook()
    ws = wb.active
    ws.title = "Ejemplo"
    titulo(ws, "Perfil del puesto · Supervisor/a de Almacén", "Distribuidora Andina S.A.C. (empresa ficticia). Ejemplo completo: copia la hoja «En blanco» para tu puesto.", 4)
    anchos(ws, [26, 52, 22, 40])
    f = 4
    celda(ws, f, 1, "Denominación", negrita=True); celda(ws, f, 2, "Supervisor/a de Almacén", True)
    celda(ws, f, 3, "Área", negrita=True); celda(ws, f, 4, "Operaciones y Logística", True)
    f += 1
    celda(ws, f, 1, "Reporta a", negrita=True); celda(ws, f, 2, "Jefe de Operaciones", True)
    celda(ws, f, 3, "Supervisa a", negrita=True); celda(ws, f, 4, "6 almaceneros y 2 operadores de montacargas", True)
    f += 2
    ws.merge_cells(start_row=f, start_column=1, end_row=f, end_column=4)
    celda(ws, f, 1, "1 · MISIÓN DEL PUESTO (una frase: para qué existe y qué resultado aporta)", negrita=True).fill = SUAVE
    f += 1
    ws.merge_cells(start_row=f, start_column=1, end_row=f, end_column=4)
    celda(ws, f, 1, "Asegurar que el almacén reciba, guarde y despache a tiempo y sin pérdidas, cuidando la seguridad de su equipo.", True)
    ws.row_dimensions[f].height = 34
    f += 2
    ws.merge_cells(start_row=f, start_column=1, end_row=f, end_column=4)
    celda(ws, f, 1, "2 · FUNCIONES PRINCIPALES (entre 5 y 7, cada una con un verbo y un resultado)", negrita=True).fill = SUAVE
    f += 1
    cabecera(ws, f, ["N.°", "Función", "Frecuencia", "Resultado que se espera (cómo se mide)"])
    funciones = [
        ("Programar la recepción y el despacho diario según los pedidos", "Diaria", "100 % de pedidos despachados en el día"),
        ("Controlar el inventario con conteos cíclicos semanales", "Semanal", "Exactitud de inventario ≥ 98 %"),
        ("Supervisar el uso del montacargas y de los equipos de protección", "Diaria", "Cero accidentes con tiempo perdido"),
        ("Coordinar con compras y transporte las entradas y salidas", "Diaria", "Entregas a tiempo ≥ 95 %"),
        ("Registrar y reportar mermas, daños y diferencias", "Mensual", "Mermas ≤ 0.5 % del valor almacenado"),
        ("Dirigir y evaluar al equipo de almacén", "Mensual", "Rotación anual del equipo ≤ 12 %"),
    ]
    f0 = f + 1
    for i, (a, b, c) in enumerate(funciones, 1):
        f += 1
        celda(ws, f, 1, i, centro=True); celda(ws, f, 2, a, True); celda(ws, f, 3, b, True, True); celda(ws, f, 4, c, True)
        ws.row_dimensions[f].height = 32
    f += 1
    celda(ws, f, 1, "Control", negrita=True)
    ws.merge_cells(start_row=f, start_column=2, end_row=f, end_column=4)
    celda(ws, f, 2, f'=IF(AND(COUNTA(B{f0}:B{f-1})>=5,COUNTA(B{f0}:B{f-1})<=7),"✔ Tiene "&COUNTA(B{f0}:B{f-1})&" funciones (lo recomendado es de 5 a 7)","⚠ Tiene "&COUNTA(B{f0}:B{f-1})&" funciones: ajusta a un rango de 5 a 7")')
    f += 2
    ws.merge_cells(start_row=f, start_column=1, end_row=f, end_column=4)
    celda(ws, f, 1, "3 · REQUISITOS (todo lo que pongas debe poder comprobarse)", negrita=True).fill = SUAVE
    f += 1
    cabecera(ws, f, ["Aspecto", "Requisito", "¿Indispensable?", "Cómo se verifica"])
    reqs = [
        ("Formación", "Técnica o universitaria en Logística, Administración o afín (egresado/a)", "Sí", "Certificado o título"),
        ("Experiencia", "3 años en almacenes, 1 de ellos supervisando personal", "Sí", "Referencias laborales"),
        ("Conocimientos", "Control de inventarios, Excel intermedio, sistema de almacén (WMS o similar)", "Sí", "Prueba práctica de 30 minutos"),
        ("Certificaciones", "Licencia de montacargas o disposición a obtenerla en 60 días", "No", "Licencia o plan de capacitación"),
        ("Condiciones", "Disponibilidad para turnos rotativos y trabajo en campaña", "Sí", "Se confirma en la entrevista"),
    ]
    for a, b, c, d in reqs:
        f += 1
        celda(ws, f, 1, a, negrita=True); celda(ws, f, 2, b, True); celda(ws, f, 3, c, True, True); celda(ws, f, 4, d, True)
        ws.row_dimensions[f].height = 32
    f += 2
    ws.merge_cells(start_row=f, start_column=1, end_row=f, end_column=4)
    celda(ws, f, 1, "4 · COMPETENCIAS (se describen con una conducta que se pueda observar)", negrita=True).fill = SUAVE
    f += 1
    cabecera(ws, f, ["Competencia", "Conducta observable", "Nivel requerido (1-4)", "Pregunta para la entrevista"])
    comps = [
        ("Liderazgo de equipos operativos", "Reparte tareas, da instrucciones claras y corrige en el momento", 3, "Cuéntame de una vez que tu equipo no llegó a la meta del día. ¿Qué hiciste?"),
        ("Orden y precisión", "Registra cada movimiento y cuadra las diferencias el mismo día", 4, "¿Cómo detectas y corriges una diferencia de inventario?"),
        ("Cultura de seguridad", "Detiene una tarea si no hay condiciones seguras", 4, "¿Cuándo has detenido una tarea por seguridad, aunque hubiera presión?"),
    ]
    for a, b, c, d in comps:
        f += 1
        celda(ws, f, 1, a, negrita=True); celda(ws, f, 2, b, True); celda(ws, f, 3, c, True, True); celda(ws, f, 4, d, True)
        ws.row_dimensions[f].height = 44
    f += 2
    ws.merge_cells(start_row=f, start_column=1, end_row=f, end_column=4)
    celda(ws, f, 1, "5 · CONDICIONES Y BANDA SALARIAL", negrita=True).fill = SUAVE
    f += 1
    for a, b in [("Lugar", "Almacén central, Ate (Lima)"), ("Horario", "Lunes a sábado, turnos rotativos de 8 horas"), ("Banda salarial mensual", "S/ 3,200 a S/ 3,900 (según experiencia)"), ("Contrato", "Plazo indeterminado, con periodo de prueba de 3 meses")]:
        celda(ws, f, 1, a, negrita=True); ws.merge_cells(start_row=f, start_column=2, end_row=f, end_column=4); celda(ws, f, 2, b, True)
        f += 1
    f += 1
    ws.merge_cells(start_row=f, start_column=1, end_row=f, end_column=4)
    celda(ws, f, 1, "6 · REVISIÓN DE NO DISCRIMINACIÓN (Ley 26772: los requisitos no pueden excluir por motivos ajenos al puesto)", negrita=True).fill = SUAVE
    f += 1
    cabecera(ws, f, ["Pregunta", "Respuesta", "Estado", "Si falla, qué hacer"])
    revis = [
        ("¿Pide sexo, edad, estado civil o «buena presencia»?", "No", "Quitar ese requisito"),
        ("¿Cada requisito se relaciona con una función?", "Sí", "Eliminar el requisito que no se relacione con una función"),
        ("¿Cada requisito se puede comprobar con un documento o una prueba?", "Sí", "Reescribirlo con una conducta observable"),
    ]
    for p, r, h in revis:
        f += 1
        celda(ws, f, 1, p); celda(ws, f, 2, r, True, True)
        esperado = "No" if p.startswith("¿Pide") else "Sí"
        celda(ws, f, 3, f'=IF(B{f}="{esperado}","✔ Cumple","⚠ Revisar")', centro=True); celda(ws, f, 4, h)
        ws.row_dimensions[f].height = 32
    nota(ws, f + 2, "Base: Ley 26772 (prohíbe ofertas de empleo con requisitos que anulen o alteren la igualdad de oportunidades) y la práctica de descripción de puestos en recursos humanos. Documento de práctica: ajústalo a la política de tu empresa.", 4)
    ws.freeze_panes = "A4"

    # hoja en blanco
    en = wb.create_sheet("En blanco")
    titulo(en, "Perfil del puesto · en blanco", "Llena solo las celdas amarillas. Una función por fila; cada requisito debe poder comprobarse.", 4)
    anchos(en, [26, 52, 22, 40])
    r = 4
    for a, b in [("Denominación", ""), ("Área", ""), ("Reporta a", ""), ("Supervisa a", ""), ("Misión (una frase)", "")]:
        celda(en, r, 1, a, negrita=True); en.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4); celda(en, r, 2, b, True); r += 1
    r += 1
    cabecera(en, r, ["N.°", "Función (verbo + resultado)", "Frecuencia", "Cómo se mide"])
    for i in range(1, 8):
        r += 1; celda(en, r, 1, i, centro=True)
        for c in (2, 3, 4):
            celda(en, r, c, "", True)
    r += 2
    cabecera(en, r, ["Aspecto", "Requisito", "¿Indispensable?", "Cómo se verifica"])
    for a in ["Formación", "Experiencia", "Conocimientos", "Certificaciones", "Condiciones"]:
        r += 1; celda(en, r, 1, a, negrita=True)
        for c in (2, 3, 4):
            celda(en, r, c, "", True)
    r += 2
    cabecera(en, r, ["Competencia", "Conducta observable", "Nivel (1-4)", "Pregunta de entrevista"])
    for _ in range(4):
        r += 1
        for c in (1, 2, 3, 4):
            celda(en, r, c, "", True)
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    en.add_data_validation(dv)
    wb.save(OUT / "perfil-del-puesto.xlsx")


# ───────────────────────── 2. Legajo del trabajador ─────────────────────────
def legajo():
    wb = Workbook()
    ws = wb.active
    ws.title = "Legajo"
    titulo(ws, "Legajo del trabajador · lista de control", "Hilandería Andina S.A. (empresa ficticia). Cambia el estado de cada documento y mira el avance abajo.", 8)
    anchos(ws, [6, 40, 14, 18, 14, 14, 16, 40])
    celda(ws, 4, 1, "Trabajador/a", negrita=True); ws.merge_cells("B4:C4"); celda(ws, 4, 2, "Rosa Mamani Quispe (ficticia)", True)
    celda(ws, 4, 4, "Fecha de ingreso", negrita=True); celda(ws, 4, 5, "2026-03-02", True, True)
    celda(ws, 4, 6, "Hoy", negrita=True); celda(ws, 4, 7, "=TODAY()", False, True, fmt="yyyy-mm-dd")
    cabecera(ws, 6, ["N.°", "Documento", "¿Obligatorio?", "Etapa", "Vence el", "Estado", "Responsable", "Observaciones"])
    docs = [
        ("Copia del DNI vigente", "Sí", "Ingreso", None, "Entregado", "RR.HH.", ""),
        ("Contrato de trabajo firmado", "Sí", "Ingreso", None, "Entregado", "RR.HH.", "Si es a plazo fijo, registrar causa y fecha de término"),
        ("Hoja de vida y certificados de estudios", "Sí", "Ingreso", None, "Entregado", "RR.HH.", ""),
        ("Antecedentes policiales y penales (si el puesto lo exige)", "No", "Ingreso", "2026-09-02", "Pendiente", "RR.HH.", "Solo si es proporcional al puesto"),
        ("Examen médico ocupacional de ingreso", "Sí", "Ingreso", "2027-03-02", "Entregado", "Salud ocupacional", "Se renueva según el riesgo del puesto"),
        ("Constancia de inducción en seguridad y salud", "Sí", "Ingreso", None, "Entregado", "SST", "Antes de iniciar las tareas"),
        ("Registro de entrega de equipos de protección personal", "Sí", "Ingreso", None, "Entregado", "SST", "Firma de cada entrega"),
        ("Alta en T-Registro (constancia)", "Sí", "Ingreso", None, "Entregado", "Planillas", "Dentro del día de ingreso"),
        ("Elección del sistema de pensiones (ONP o AFP)", "Sí", "Ingreso", None, "Entregado", "Planillas", ""),
        ("Declaración de derechohabientes y de hijos", "No", "Ingreso", None, "Pendiente", "Planillas", "Para asignación familiar y seguro"),
        ("Evaluación del periodo de prueba", "Sí", "Durante", "2026-06-02", "Vencido", "Jefe directo", "Debe cerrarse antes del vencimiento"),
        ("Evaluaciones de desempeño anuales", "No", "Durante", None, "No aplica", "Jefe directo", ""),
        ("Constancias de capacitación", "No", "Durante", None, "Entregado", "Capacitación", ""),
        ("Solicitudes y constancias de vacaciones", "Sí", "Durante", None, "Entregado", "Planillas", ""),
        ("Descansos médicos y licencias", "No", "Durante", None, "No aplica", "Planillas", ""),
        ("Memorandos, felicitaciones y sanciones", "No", "Durante", None, "No aplica", "RR.HH.", "Con cargo de recepción"),
        ("Carta de renuncia o de cese", "Sí", "Salida", None, "No aplica", "RR.HH.", "Se completa al salir"),
        ("Liquidación de beneficios sociales firmada", "Sí", "Salida", None, "No aplica", "Planillas", "La CTS trunca se paga dentro de las 48 horas del cese"),
        ("Certificado de trabajo", "Sí", "Salida", None, "No aplica", "RR.HH.", "Se entrega al cese"),
        ("Baja en T-Registro (constancia)", "Sí", "Salida", None, "No aplica", "Planillas", ""),
    ]
    dv = DataValidation(type="list", formula1='"Entregado,Pendiente,Vencido,No aplica"', allow_blank=False)
    ws.add_data_validation(dv)
    f0 = 7
    for i, (d, ob, et, ven, est, resp, obs) in enumerate(docs):
        r = f0 + i
        celda(ws, r, 1, i + 1, centro=True); celda(ws, r, 2, d); celda(ws, r, 3, ob, True, True); celda(ws, r, 4, et, centro=True)
        celda(ws, r, 5, ven, True, True); c = celda(ws, r, 6, est, True, True); dv.add(c)
        celda(ws, r, 7, resp, True); celda(ws, r, 8, obs, True)
        ws.row_dimensions[r].height = 30
    fn = f0 + len(docs) - 1
    ws.conditional_formatting.add(f"F{f0}:F{fn}", CellIsRule(operator="equal", formula=['"Entregado"'], fill=PatternFill("solid", bgColor="C8E6C9")))
    ws.conditional_formatting.add(f"F{f0}:F{fn}", CellIsRule(operator="equal", formula=['"Pendiente"'], fill=PatternFill("solid", bgColor="FFF59D")))
    ws.conditional_formatting.add(f"F{f0}:F{fn}", CellIsRule(operator="equal", formula=['"Vencido"'], fill=PatternFill("solid", bgColor="EF9A9A")))
    ws.conditional_formatting.add(f"F{f0}:F{fn}", CellIsRule(operator="equal", formula=['"No aplica"'], fill=PatternFill("solid", bgColor="E0E0E0")))
    # resumen
    r = fn + 2
    celda(ws, r, 2, "Avance del legajo (obligatorios entregados)", negrita=True)
    celda(ws, r, 3, f'=IFERROR(COUNTIFS(C{f0}:C{fn},"Sí",F{f0}:F{fn},"Entregado")/COUNTIFS(C{f0}:C{fn},"Sí",F{f0}:F{fn},"<>No aplica"),0)', centro=True, fmt="0%")
    r += 1
    celda(ws, r, 2, "Documentos vencidos", negrita=True); celda(ws, r, 3, f'=COUNTIF(F{f0}:F{fn},"Vencido")', centro=True)
    r += 1
    celda(ws, r, 2, "Documentos pendientes", negrita=True); celda(ws, r, 3, f'=COUNTIF(F{f0}:F{fn},"Pendiente")', centro=True)
    r += 1
    celda(ws, r, 2, "Mensaje", negrita=True)
    ws.merge_cells(start_row=r, start_column=3, end_row=r, end_column=8)
    celda(ws, r, 3, f'=IF(C{r-2}>0,"⚠ Hay documentos vencidos: regularízalos primero.",IF(C{r-3}>=1,"✔ Legajo completo.","Faltan documentos obligatorios."))')
    nota(ws, r + 2, "Los datos personales del legajo son información sensible: guárdalo con acceso restringido y solo con los documentos que la ley o el puesto exigen (Ley 29733 de Protección de Datos Personales). La lista es una guía de buenas prácticas, no reemplaza el asesoramiento legal de tu empresa.", 8)
    ws.freeze_panes = "A7"
    wb.save(OUT / "legajo-del-trabajador.xlsx")


# ───────────────────────── 3. Pliego de reclamos ─────────────────────────
def pliego():
    wb = Workbook()
    ws = wb.active
    ws.title = "Pliego"
    titulo(ws, "Pliego de reclamos · cuadro de peticiones y costeo", "Cooperativa Agroindustrial Valle Verde (empresa ficticia). Costea cada petición económica antes de sentarte a negociar.", 10)
    anchos(ws, [6, 40, 14, 16, 14, 16, 16, 34, 16, 36])
    celda(ws, 4, 2, "Trabajadores comprendidos", negrita=True); celda(ws, 4, 3, 300, True, True)
    celda(ws, 4, 4, "Meses por año", negrita=True); celda(ws, 4, 5, 12, True, True)
    cabecera(ws, 6, ["N.°", "Petición del sindicato", "Tipo", "Monto mensual por trabajador (S/)", "Veces al año", "Costo anual (S/)", "% del costo total", "Postura de la empresa", "Prioridad (A/B/C)", "Contrapropuesta o argumento"])
    pet = [
        ("Aumento general de S/ 150 mensuales", "Económica", 150, 12, "Negociable", "A", "S/ 90 en dos tramos, ligado a productividad"),
        ("Bono por escolaridad de S/ 500", "Económica", 500, 1, "Negociable", "B", "S/ 350 pagados en marzo"),
        ("Movilidad de S/ 6 diarios en 26 días", "Económica", 156, 12, "Negociable", "B", "Transporte de la empresa en las rutas principales"),
        ("Canasta navideña", "Económica", 200, 1, "Aceptable", "C", "Aceptar con vale canjeable"),
        ("Comedor subvencionado", "Económica", 90, 12, "Revisar", "B", "Subvención del 50 % con copago"),
        ("Licencia sindical para 3 dirigentes", "No económica", 0, 1, "Negociable", "B", "Bolsa de horas con aviso previo"),
        ("Capacitación anual pagada", "No económica", 0, 1, "Aceptable", "C", "Plan anual con el comité de capacitación"),
    ]
    f0 = 7
    for i, (p, t, m, v, post, pri, cp) in enumerate(pet):
        r = f0 + i
        celda(ws, r, 1, i + 1, centro=True); celda(ws, r, 2, p, True); celda(ws, r, 3, t, True, True)
        celda(ws, r, 4, m, True, True, fmt='#,##0'); celda(ws, r, 5, v, True, True)
        celda(ws, r, 6, f"=D{r}*E{r}*$C$4", centro=True, fmt='#,##0')
        celda(ws, r, 7, f"=IFERROR(F{r}/$F${f0+len(pet)},0)", centro=True, fmt="0%")
        celda(ws, r, 8, post, True); celda(ws, r, 9, pri, True, True); celda(ws, r, 10, cp, True)
        ws.row_dimensions[r].height = 32
    fn = f0 + len(pet) - 1
    r = fn + 1
    celda(ws, r, 2, "COSTO ANUAL TOTAL DEL PLIEGO", negrita=True)
    celda(ws, r, 6, f"=SUM(F{f0}:F{fn})", centro=True, negrita=True, fmt='#,##0')
    celda(ws, r + 1, 2, "Costo anual por trabajador (S/)", negrita=True); celda(ws, r + 1, 6, f"=IFERROR(F{r}/C4,0)", centro=True, fmt='#,##0')
    celda(ws, r + 2, 2, "Costo como % de la planilla anual (ingresa tu planilla)", negrita=True)
    celda(ws, r + 2, 5, 9000000, True, True, fmt='#,##0'); celda(ws, r + 2, 6, f"=IFERROR(F{r}/E{r+2},0)", centro=True, fmt="0.0%")
    ch = BarChart()
    ch.type, ch.title, ch.y_axis.title = "bar", "Costo anual por petición (S/)", "S/"
    ch.add_data(Reference(ws, min_col=6, min_row=6, max_row=fn), titles_from_data=True)
    ch.set_categories(Reference(ws, min_col=2, min_row=f0, max_row=fn))
    ch.legend = None
    ch.height, ch.width = 9, 22
    ws.add_chart(ch, f"B{r+5}")
    nota(ws, r + 24, "El pliego se presenta en el periodo que fija la ley y se negocia con el sindicato en trato directo o con conciliación. Esta hoja es de preparación interna de la empresa; las cifras son ilustrativas. Marco: TUO de la Ley de Relaciones Colectivas de Trabajo (D.S. 010-2003-TR).", 10)
    ws.freeze_panes = "A7"
    wb.save(OUT / "pliego-de-reclamos.xlsx")


# ───────────────────────── 4. Cierre de planilla y PLAME ─────────────────────────
def cierre():
    wb = Workbook()
    ws = wb.active
    ws.title = "Lista de cierre"
    titulo(ws, "Cierre de planilla · lista de verificación antes de declarar la PLAME", "Comercial Inti S.A.C. (empresa ficticia). Marca cada paso; la declaración se hace solo cuando todo está en verde.", 6)
    anchos(ws, [6, 52, 18, 18, 16, 40])
    celda(ws, 4, 2, "Periodo", negrita=True); celda(ws, 4, 3, "Noviembre 2026", True, True)
    celda(ws, 4, 4, "Último dígito del RUC", negrita=True); celda(ws, 4, 5, 4, True, True)
    cabecera(ws, 6, ["N.°", "Verificación", "Responsable", "Estado", "Fecha", "Observación"])
    pasos = [
        ("Altas y bajas del mes registradas en T-Registro", "Asistente de planillas", "Hecho", "Dentro del día de ingreso"),
        ("Asistencia cerrada y aprobada por los jefes", "Jefes de área", "Hecho", ""),
        ("Horas extra autorizadas y valorizadas", "Analista de planillas", "Hecho", "Con autorización escrita"),
        ("Descansos médicos y subsidios cargados", "Asistente de planillas", "Hecho", "Con CITT o certificado"),
        ("Vacaciones del mes aplicadas", "Asistente de planillas", "Hecho", ""),
        ("Variaciones de sueldo y asignación familiar revisadas", "Analista de planillas", "Pendiente", "Falta una constancia de hijo"),
        ("Descuentos judiciales y adelantos aplicados", "Asistente de planillas", "Hecho", ""),
        ("Aportes a ONP/AFP y retención de quinta categoría calculados", "Analista de planillas", "Hecho", ""),
        ("Neto a pagar conciliado con tesorería", "Contabilidad", "Pendiente", "Ver hoja «Conciliación»"),
        ("Boletas generadas y enviadas", "Asistente de planillas", "Pendiente", "Máximo 3 días hábiles tras el pago"),
        ("PLAME generada, validada y presentada en plazo", "Analista de planillas", "Pendiente", "Según el cronograma de SUNAT"),
        ("Pago de aportes y tributos programado", "Contabilidad", "Pendiente", ""),
    ]
    dv = DataValidation(type="list", formula1='"Hecho,Pendiente,Con problema"', allow_blank=False)
    ws.add_data_validation(dv)
    f0 = 7
    for i, (p, resp, est, obs) in enumerate(pasos):
        r = f0 + i
        celda(ws, r, 1, i + 1, centro=True); celda(ws, r, 2, p); celda(ws, r, 3, resp, True)
        c = celda(ws, r, 4, est, True, True); dv.add(c)
        celda(ws, r, 5, "", True, True); celda(ws, r, 6, obs, True)
        ws.row_dimensions[r].height = 30
    fn = f0 + len(pasos) - 1
    ws.conditional_formatting.add(f"D{f0}:D{fn}", CellIsRule(operator="equal", formula=['"Hecho"'], fill=PatternFill("solid", bgColor="C8E6C9")))
    ws.conditional_formatting.add(f"D{f0}:D{fn}", CellIsRule(operator="equal", formula=['"Pendiente"'], fill=PatternFill("solid", bgColor="FFF59D")))
    ws.conditional_formatting.add(f"D{f0}:D{fn}", CellIsRule(operator="equal", formula=['"Con problema"'], fill=PatternFill("solid", bgColor="EF9A9A")))
    r = fn + 2
    celda(ws, r, 2, "Avance del cierre", negrita=True); celda(ws, r, 3, f'=COUNTIF(D{f0}:D{fn},"Hecho")/COUNTA(D{f0}:D{fn})', centro=True, fmt="0%")
    celda(ws, r + 1, 2, "¿Listo para declarar?", negrita=True)
    ws.merge_cells(start_row=r + 1, start_column=3, end_row=r + 1, end_column=6)
    celda(ws, r + 1, 3, f'=IF(COUNTIF(D{f0}:D{fn},"Hecho")=COUNTA(D{f0}:D{fn}),"✔ Sí: todo está en verde","✖ Aún no: faltan "&COUNTIF(D{f0}:D{fn},"<>Hecho")&" pasos")')
    nota(ws, r + 3, "La PLAME se declara cada mes a SUNAT según el cronograma de vencimientos, que depende del último dígito del RUC: consulta el cronograma vigente en el portal de SUNAT. Lista de buenas prácticas; no reemplaza la asesoría contable o legal.", 6)
    ws.freeze_panes = "A7"

    cc = wb.create_sheet("Conciliación")
    titulo(cc, "Conciliación · planilla vs PLAME", "Ingresa los totales de cada fuente; la columna «Diferencia» debe ser cero.", 5)
    anchos(cc, [34, 20, 20, 16, 40])
    cabecera(cc, 4, ["Concepto", "Según la planilla (S/)", "Según la PLAME (S/)", "Diferencia (S/)", "Estado"])
    datos = [("Remuneraciones brutas", 118400, 118400), ("Aporte a ONP", 4120, 4120), ("Aporte a AFP", 9830, 9810), ("Retención de quinta categoría", 2210, 2210), ("EsSalud (9 %)", 10656, 10656), ("Neto a pagar", 98240, 98240)]
    for i, (a, b, c) in enumerate(datos):
        r = 5 + i
        celda(cc, r, 1, a, negrita=True); celda(cc, r, 2, b, True, True, fmt='#,##0'); celda(cc, r, 3, c, True, True, fmt='#,##0')
        celda(cc, r, 4, f"=B{r}-C{r}", centro=True, fmt='#,##0;[Red]-#,##0')
        celda(cc, r, 5, f'=IF(D{r}=0,"✔ Cuadra","⚠ Revisar la diferencia")')
    cc.conditional_formatting.add("D5:D10", CellIsRule(operator="notEqual", formula=["0"], fill=PatternFill("solid", bgColor="EF9A9A")))
    nota(cc, 12, "Los importes son ilustrativos (empresa ficticia). Un descuadre pequeño suele venir de redondeos, de una variación de última hora o de un trabajador sin alta en T-Registro.", 5)
    wb.save(OUT / "cierre-de-planilla.xlsx")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    perfil(); legajo(); pliego(); cierre()
    print("Plantillas generadas en", OUT)
