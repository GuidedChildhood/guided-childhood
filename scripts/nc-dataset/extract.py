#!/usr/bin/env python3
# THE DRAFT NATIONAL CURRICULUM, AS A FLAT LIST WE CAN TAG AGAINST (1 December 2026).
#
# Justin: "yes start the tagging now". The Department for Education published the
# draft 2028 national curriculum as data on 30 November 2026, built with Oak:
# https://github.com/oaknational/national-curriculum-dataset (Open Government
# Licence v3.0, Crown copyright). It is Turtle (RDF). This reads it and writes
# research/nc-dataset/descriptors.json: one row per content descriptor with its
# identifier, words, subject, strand, sub strand and key stages, for the subjects
# our scheme touches. The guards and the tagging file read that, never the RDF.
#
# The data is a DRAFT: its identifiers "may change before final publication".
# Rerun this on every release and scripts/check-nc-tags.mjs says which of our
# tags moved.
#
#   git clone --depth 1 https://github.com/oaknational/national-curriculum-dataset <dir>
#   python3 -m pip install --user rdflib
#   python3 scripts/nc-dataset/extract.py <dir>
import json, sys
from pathlib import Path
from rdflib import Graph, Namespace, RDF
from rdflib.namespace import SKOS, RDFS, OWL

NC = Namespace('https://nationalcurriculum.uk/def/natcurric/')
NAT = 'https://nationalcurriculum.uk/id/2028/'
SUBJECTS = ['relationships-sex-and-health-education', 'computing', 'citizenship', 'english']
OUT = Path('research/nc-dataset/descriptors.json')

root = Path(sys.argv[1] if len(sys.argv) > 1 else '../oaknational/national-curriculum-dataset')
data = root / 'data/natcurric-2028'
g = Graph()
g.parse(data / 'temporal-structure.ttl')
for s in SUBJECTS:
    for f in sorted((data / 'subjects' / s).glob('*.ttl')):
        g.parse(f)

version = str(next(g.objects(None, OWL.versionInfo), ''))
short = lambda iri: str(iri).replace(NAT, '')
label = lambda n: str(g.value(n, SKOS.prefLabel) or g.value(n, RDFS.label) or '')

# Key stage of a scheme: nat:scheme-ks3-computing -> KS3.
def stage_of(scheme):
    name = short(scheme)
    return name.split('-')[1].upper() if name.startswith('scheme-ks') else name

stages, subject_of = {}, {}
for cg in g.subjects(RDF.type, NC.ContentGroup):
    schemes = list(g.objects(cg, NC.isContentGroupOf))
    subj = short(schemes[0]).split('-', 2)[2] if schemes else ''
    for d in g.objects(cg, NC.includesContentDescriptor):
        stages.setdefault(d, set()).update(stage_of(s) for s in schemes)
        subject_of.setdefault(d, subj)

rows = []
for d in g.subjects(RDF.type, NC.ContentDescriptor):
    parent = g.value(d, SKOS.broader)
    strand, sub = parent, None
    if parent is not None and (parent, RDF.type, NC.SubStrand) in g:
        sub, strand = parent, g.value(parent, SKOS.broader)
    rows.append({
        'id': short(d),
        'subject': subject_of.get(d, ''),
        'stages': sorted(stages.get(d, [])),
        'strand': label(strand) if strand is not None else '',
        'substrand': label(sub) if sub is not None else '',
        'text': label(d),
        'statutory': short(g.value(d, NC.hasStatutoryStatus) or '').split('/')[-1],
    })

rows.sort(key=lambda r: (r['subject'], r['stages'], r['strand'], r['substrand'], r['text']))
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps({
    'source': 'https://github.com/oaknational/national-curriculum-dataset',
    'licence': 'Open Government Licence v3.0, Crown copyright',
    'version': version,
    'draft': True,
    'descriptors': rows,
}, indent=1, ensure_ascii=False) + '\n')
print(f'{len(rows)} descriptors from release {version} -> {OUT}')
