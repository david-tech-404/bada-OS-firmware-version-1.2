import dnfile
from dncil.cil.body.reader import CilMethodBodyReaderBase
from dncil.cil.body import CilMethodBody

pe = dnfile.dnPE('/mnt/user-data/uploads/Wave_Remaker_NEW.exe')

class Reader(CilMethodBodyReaderBase):
    def __init__(self, pe):
        self.pe = pe
        self.pos = 0
    def read(self, n):
        data = self.pe.get_data(self.pos, n)
        self.pos += n
        return data
    def tell(self):
        return self.pos
    def seek(self, rva):
        self.pos = rva
        return self.pos

reader = Reader(pe)

def get_method_row(name):
    md = pe.net.mdtables
    for row in md.MethodDef.rows:
        n = row.Name.value if hasattr(row.Name,'value') else row.Name
        if isinstance(n, bytes): n = n.decode(errors='replace')
        if n == name:
            return row
    return None

def resolve_token(tok):
    """intenta resolver un token a algo legible (string, metodo, campo)"""
    try:
        from dncil.clr.token import StringToken
        if isinstance(tok, StringToken):
            s = pe.net.user_strings.get_us(tok.rid)
            if s is not None:
                val = s.value if hasattr(s,'value') else s
                return 'STR:' + repr(val)
    except Exception as e:
        pass
    try:
        table_name, row = pe.net.mdtables.resolve_token(tok) if hasattr(pe.net.mdtables,'resolve_token') else (None,None)
    except Exception:
        row = None
    if row is not None:
        n = getattr(row, 'Name', None)
        if n is not None:
            n = n.value if hasattr(n,'value') else n
            if isinstance(n, bytes): n = n.decode(errors='replace')
            return f'{table_name}:{n}'
    return str(tok)

def ldc_value(insn):
    name = insn.opcode.name
    if insn.operand is not None:
        return insn.operand
    mapping = {
        'ldc.i4.0':0,'ldc.i4.1':1,'ldc.i4.2':2,'ldc.i4.3':3,'ldc.i4.4':4,
        'ldc.i4.5':5,'ldc.i4.6':6,'ldc.i4.7':7,'ldc.i4.8':8,'ldc.i4.m1':-1,
    }
    return mapping.get(name)

def dump(name):
    row = get_method_row(name)
    if row is None:
        print(name, 'NO ENCONTRADO'); return
    print('========', name, 'RVA', hex(row.Rva), '========')
    reader.seek(row.Rva)
    body = CilMethodBody(reader)
    for insn in body.instructions:
        operand = insn.operand
        extra = ''
        try:
            from dncil.clr.token import Token, StringToken
            if isinstance(operand, (Token, StringToken)):
                extra = '  ; ' + resolve_token(operand)
            elif isinstance(operand, list):
                operand = '[' + ', '.join('0x%x' % o for o in operand) + ']'
            elif isinstance(operand, int) and insn.opcode.name.startswith(('br','bne','beq','bgt','blt','bge','ble','brfalse','brtrue')):
                operand = '0x%x' % operand
        except Exception:
            pass
        print(f'  IL_{insn.offset:04x}: {insn.opcode.name} {operand}{extra}')
    print()

if __name__ == '__main__':
    import sys
    for name in sys.argv[1:]:
        dump(name)
