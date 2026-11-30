python3 - <<'P'
s=open('paper.md').read()
for k,f in (('{{T1}}','t1.md'),('{{T2}}','t2.md'),('{{T3}}','t3.md'),('{{T4}}','t4.md')): s=s.replace(k,open(f).read())
open('paper_built.md','w').write(s)
P
pandoc paper_built.md -o paper.pdf --pdf-engine=xelatex
