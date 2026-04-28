import docx, re, os

TRANSCRIPTS_DIR = 'docs/research/transcripts'

def first_name(full_name):
    return full_name.strip().split()[0]

def is_speaker_line(text):
    return bool(re.search(r'\s{2,}\d+:\d+\s*$', text.strip()))

def parse_speaker_line(text):
    m = re.match(r'^(.*?)\s{2,}(\d+:\d+)\s*$', text.strip())
    if m:
        return first_name(m.group(1)), m.group(2)
    return None, None

def is_interviewer_note(text):
    return text.strip().startswith('Nota do entrevistador')

files = sorted([f for f in os.listdir(TRANSCRIPTS_DIR) if f.endswith('.docx')])

for fname in files:
    path = os.path.join(TRANSCRIPTS_DIR, fname)
    doc = docx.Document(path)

    paras = [p.text for p in doc.paragraphs]

    m = re.match(r'(\d+)\s*-\s*(.+)\.docx', fname)
    num = m.group(1)
    name = m.group(2).strip()

    date_line = paras[1].strip() if len(paras) > 1 else ''
    duration_line = paras[2].strip() if len(paras) > 2 else ''

    lines_out = []
    lines_out.append(f'# Entrevista {num} — {name}')
    lines_out.append('')
    if date_line:
        lines_out.append(f'**Data:** {date_line}')
    if duration_line:
        lines_out.append(f'**Duração:** {duration_line}')
    lines_out.append('')
    lines_out.append('---')
    lines_out.append('')

    current_speaker = None
    current_time = None
    current_text = []

    def flush(lines_out, speaker, time, text_parts):
        if speaker is None:
            return
        body = ' '.join(text_parts).strip()
        if not body:
            return
        lines_out.append(f'**{speaker}** ({time})')
        lines_out.append(body)
        lines_out.append('')

    for para in paras[3:]:
        text = para.strip()
        if not text:
            continue

        if is_interviewer_note(text):
            flush(lines_out, current_speaker, current_time, current_text)
            current_speaker, current_time, current_text = None, None, []
            note_body = re.sub(r'^Nota do entrevistador:\s*', '', text)
            lines_out.append(f'> *{note_body}*')
            lines_out.append('')
            continue

        if '\n' in text:
            parts = text.split('\n', 1)
            first_line = parts[0].strip()
            rest = parts[1].strip() if len(parts) > 1 else ''
            if is_speaker_line(first_line):
                flush(lines_out, current_speaker, current_time, current_text)
                current_speaker, current_time = parse_speaker_line(first_line)
                current_text = [rest] if rest else []
                continue

        if is_speaker_line(text):
            flush(lines_out, current_speaker, current_time, current_text)
            current_speaker, current_time = parse_speaker_line(text)
            current_text = []
        else:
            current_text.append(text)

    flush(lines_out, current_speaker, current_time, current_text)

    out_path = os.path.join(TRANSCRIPTS_DIR, f'{num}-{name.lower()}.md')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines_out))

    os.remove(path)
    print(f'OK: {out_path} (docx removido)')
