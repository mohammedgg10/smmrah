import json,re
from geonamescache import GeonamesCache
C=json.load(open('npm/node_modules/world-countries/countries.json'))
T=json.load(open('npm/node_modules/cldr-localenames-full/main/ar/territories.json'))['main']['ar']['localeDisplayNames']['territories']
L=json.load(open('npm/node_modules/cldr-localenames-full/main/ar/languages.json'))['main']['ar']['localeDisplayNames']['languages']
import os
P='npm/node_modules/cldr-numbers-full/main/ar/currencies.json'
CU=json.load(open(P))['main']['ar']['numbers']['currencies']
F={};k=None
for f in('facts1.txt','facts2.txt'):
    for l in open(f):
        l=l.strip()
        if l.startswith('#'): k=l[1:]
        elif l: F[k]=l
cap=dict(x.split(':') for x in F.pop('cap').split(','));easy=set(F.pop('easyc').split(','));med=set(F.pop('medc').split(','))
OV={'GB':'بريطانيا','US':'أمريكا','AE':'الإمارات','SA':'السعودية','PS':'فلسطين','CD':'الكونغو الديمقراطية','CG':'الكونغو','MM':'ميانمار','CI':'ساحل العاج','CZ':'التشيك','KR':'كوريا الجنوبية','KP':'كوريا الشمالية','VA':'الفاتيكان','CF':'أفريقيا الوسطى','SZ':'إسواتيني','MK':'مقدونيا الشمالية','BA':'البوسنة والهرسك','TL':'تيمور الشرقية'}
OF={'GB':['المملكة المتحدة','بريطانيا العظمى'],'US':['الولايات المتحدة','امريكا'],'AE':['الإمارات العربية المتحدة'],'SA':['المملكة العربية السعودية'],'CD':['الكونغو'],'CI':['كوت ديفوار'],'NL':['نيذرلاند'],'BA':['البوسنة'],'MK':['مقدونيا'],'VA':['الفاتيكان']}
import unicodedata
nd=lambda s:re.sub('[\u064b-\u0652\u200e\u200f]','',s)
RG={'Africa':'أفريقيا','Americas':'أمريكا','Asia':'آسيا','Europe':'أوروبا','Oceania':'أوقيانوسيا'}
SR={'South America':'أمريكا الجنوبية','North America':'أمريكا الشمالية','Central America':'أمريكا الوسطى','Caribbean':'الكاريبي'}
rows=[];ix={}
sel=[c for c in C if c['cca2'] in cap]
for c in sel: ix[c['cca3']]=len(ix)
bad=[]
for c in sel:
    a=c['cca2'];n=OV.get(a,nd(T[a]));cur=[nd(CU.get(x,{}).get('displayName',x)) for x in c['currencies']]
    if any(re.search('[A-Za-z]',x) for x in cur): bad.append((n,cur))
    la=[];m={'ara':'ar','eng':'en','fra':'fr','spa':'es','por':'pt','rus':'ru','deu':'de','ita':'it','nld':'nl','tur':'tr','fas':'fa','urd':'ur','hin':'hi','ben':'bn','zho':'zh','jpn':'ja','kor':'ko','tha':'th','vie':'vi','lao':'lo','khm':'km','mya':'my','msa':'ms','ind':'id','tgl':'tl','fil':'fil','kaz':'kk','uzb':'uz','tuk':'tk','kir':'ky','tgk':'tg','aze':'az','hye':'hy','kat':'ka','ell':'el','ukr':'uk','bel':'be','pol':'pl','gle':'ga','mlt':'mt','sqi':'sq','mkd':'mk','srp':'sr','bos':'bs','hrv':'hr','slv':'sl','dan':'da','nor':'no','swe':'sv','fin':'fi','isl':'is','est':'et','lav':'lv','lit':'lt','ces':'cs','slk':'sk','hun':'hu','ron':'ro','bul':'bg','cat':'ca','som':'so','amh':'am','swa':'sw','mon':'mn','nep':'ne','div':'dv','dzo':'dz','sin':'si','prs':'fa-AF','pus':'ps','heb':'he','tam':'ta','afr':'af','mfe':'mfe'}
    for x in c['languages']:
        if x in m and m[x] in L: la.append(nd(L[m[x]]))
    idd=c['idd'].get('root','')+(c['idd']['suffixes'][0] if len(c['idd'].get('suffixes',[]))==1 else '')
    rows.append([a,n,cap[a],SR.get(c['subregion'],RG.get(c['region'],'')),round(c['area']),round(c['latlng'][0],1),round(c['latlng'][1],1),[ix[b] for b in c['borders'] if b in ix],idd.lstrip('+'),cur[0] if len(cur)==1 else '',la,1 if a in easy else 2 if a in med else 3,len(c['borders']),1 if c['landlocked'] else 0,OF.get(a,[])])
print(len(rows),bad[:20]);
print([ (r[1],r[2],r[3],r[9],r[10]) for r in rows[::9]])
print([ (r[1]) for r in rows])
g=GeonamesCache(min_city_population=15000) if 0 else GeonamesCache();cs=sorted(g.get_cities().values(),key=lambda c:-c['population'])
ar=re.compile('^[\u0621-\u064a\u0640 \u064b-\u0652\-]+$')
capn=set(cap.values());cc={r[0]:i for i,r in enumerate(rows)};out=[]
for c in cs:
    if c['countrycode'] not in cc or c['population']<420000: continue
    A=[nd(x) for x in c['alternatenames'] if ar.match(x)]
    if A: out.append((c['name'],c['countrycode'],c['population'],A))
print(len(out));json.dump(out,open('cities_raw.json','w'),ensure_ascii=False)
json.dump(dict(C=rows,F=F),open('kb0.json','w'),ensure_ascii=False)
for o in out[::25]: print(o[0],o[1],o[3][:6])
