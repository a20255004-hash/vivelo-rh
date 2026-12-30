"""Deja cada hoja lista para imprimir: A4 y ajustada al ancho de una página.
Se hace en el XML porque Excel solo permite configurarlo si la impresora responde."""
import re, shutil, sys, zipfile
from pathlib import Path

VERTICAL = {'Boleta', 'Empieza aquí'}
for ruta in Path(sys.argv[1]).glob('*.xlsx'):
    tmp = ruta.with_suffix('.tmp')
    with zipfile.ZipFile(ruta) as z, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as s:
        libro = z.read('xl/workbook.xml').decode('utf8')
        nombres = re.findall(r'<sheet [^>]*name="([^"]+)"', libro)
        for i in z.infolist():
            d = z.read(i.filename)
            m = re.fullmatch(r'xl/worksheets/sheet(\d+)\.xml', i.filename)
            if m:
                t = d.decode('utf8')
                o = 'portrait' if nombres[int(m[1]) - 1] in VERTICAL else 'landscape'
                if 'fitToPage' not in t:
                    t = re.sub(r'(<sheetPr[^>]*>)(.*?)(</sheetPr>)', r'\1\2<pageSetUpPr fitToPage="1"/>\3', t, count=1, flags=re.S)
                    t = re.sub(r'<pageSetup[^>]*/>', '', t)
                    t = re.sub(r'(<pageMargins[^>]*/>)', rf'\1<pageSetup paperSize="9" orientation="{o}" fitToHeight="0"/>', t, count=1)
                d = t.encode('utf8')
            s.writestr(i, d)
    shutil.move(tmp, ruta)
    print(ruta.name, len(nombres), 'hojas')