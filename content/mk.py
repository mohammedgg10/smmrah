import json,re,collections
from wordfreq import zipf_frequency as z, top_n_list
K=json.load(open('kb0.json'));cr=json.load(open('cities_raw.json'))
NM={'الدانمرك':'الدنمارك','هنغاريا':'المجر','أورغواي':'الأوروغواي','جزر المالديف':'المالديف','عمان':'عُمان','بيلاروس':'بيلاروسيا','جزر البهاما':'الباهاما','قيرغيزستان':'قرغيزستان','جمهورية الدومينيكان':'الدومينيكان'}
CF={'KI':'دولار أسترالي','TV':'دولار أسترالي','HT':'غورد هايتي'}
for r in K['C']:
    o=r[1];r[1]=NM.get(o,o)
    if o!=r[1]: r[14]=r[14]+[o]
    if r[0] in CF: r[9]=CF[r[0]]
    if r[9].startswith('مارك البوسنة'): r[9]='مارك بوسني'
    r[9]=r[9].replace('وون كوريا الجنوبية','وون كوري جنوبي').replace('وون كوريا الشمالية','وون كوري شمالي')
    r[10]=[x.replace('الدانمركية','الدنماركية') for x in r[10]]
ix={r[0]:i for i,r in enumerate(K['C'])}
caps={r[2] for r in K['C']}
V=[];seen=set()
for n,cc,p,A in cr:
    A=sorted(set(a.strip() for a in A),key=lambda a:(-round(z(a,'ar'),1),a.endswith('ى'),len(a)))
    f=max(z(a,'ar') for a in A)
    if f<1.0 or A[0] in caps or A[0] in seen or len(A[0])<4 or A[0] in('مدينة مكسيكو','بورت أو برانس','مدينة هو تشي مينه','الجيزة ') : continue
    seen.add(A[0]);V.append([A[0],ix[cc],round(p/1e5)/10,1 if f>=3.4 else 2 if f>=2.6 else 3,A[1:4]])
DROP=set('بيونغيانغ,كابل,نور سلطان,بنين,بلنسية,الموصل الجديدة,البصرة القديمة,خرطوم,واها,فور لامي,عمان,مدينة الصدر,ماردة,دان اباد,لوجو,كو زهو,سالم,أبو غريب,مدينة غواتيمالا,تاكيو,انشون,انيانغ,مالكا,اموس,بودا,القدس الشرقية,تويوتا,ميسا,بيشكيك,نيوكاسل,سلطان آباد,جانغ صدر,باتمان,توربو,معمورة العزيز,كيكويت,يولا,تولا,الزان,تاني,ميدان,بوخارا,جومبي,حيدر آباد,بحري,كالي,جنان,جاكارتا,واري,بيرا,سوون,تيومين,كيروف,روستوف-نا-دونو,بيان هوا,شاه عالم,جنرال سانتوس,زيبو'.split(','))
EZ=set('نيويورك,لوس أنجلوس,اسطنبول,لاهور,كراتشي,مومباي,دلهي,شيكاغو,سيدني,ملبورن,ريو دي جانيرو,ميلان,برشلونة,ميونخ,نابولي,مانشستر,ليفربول,مارسيليا,ليون,ميامي,لاس فيغاس,سان فرانسيسكو,بوسطن,سياتل,تورنتو,شانغهاي,فرانكفورت,كيب تاون,هيوستن,ساو باولو,أوساكا,إزمير,أنطاليا,بورصة,أصفهان,دالاس'.split(','))
ARAB=set('SA AE KW QA BH OM YE IQ SY JO LB PS EG LY TN DZ MA SD'.split());cid=[r[0] for r in K['C']]
V=[v for v in V if v[0] not in DROP]
for v in V:
    if v[0]=='سا ن جوز': v[0]='سان هوزيه'
    if v[0]=='مدينة سيبو': v[0]='سيبو'
    if v[0]=='مدينة ينشوان': v[0]='ينشوان'
    a=cid[v[1]] in ARAB
    v[3]=1 if v[0] in EZ else min(v[3],2) if a and v[2]>.8 else 2 if a else max(2,v[3],3 if cid[v[1]] in('CN','IN','RU','BR','VN','ID','PH','MX','NG','UA') and v[2]<6 else 2)
print(len(V),V[:12],V[200:206],V[-5:])
q=json.load(open('npm/node_modules/quran-json/dist/quran.json'))
SN={'ابراهيم':'إبراهيم','النبإ':'النبأ','سبإ':'سبأ','الإنفطار':'الانفطار','الإنشقاق':'الانشقاق','الانسان':'الإنسان'}
Q=[[SN.get(s['name'],s['name']),s['total_verses'],1 if s['type']=='medinan' else 0] for s in q]
print(Q[0],Q[1],[s[0] for s in Q][-6:])
lex=[l.strip() for l in open('lex.txt') if l.strip()]
# check quran names vs lex
ql=[l for l in lex if l.startswith('quran|')][0].split('|')[3];qs=set(w for p in ql.split(';') for w in p[2:].split(','))
print('surah diff',qs^set(s[0] for s in Q))
D='window.KB='+json.dumps(dict(lex='\n'.join(lex),C=K['C'],V=V,Q=Q,F=K['F']),ensure_ascii=False,separators=(',',':'))+';\n'
open('kbdata.js','w').write(D);print(len(D.encode())/1e3,'KB')
# dictionary for chain
bad=re.compile('[^\u0621-\u064a]')
L=[]
base=set()
for w in top_n_list('ar',90000):
    w=re.sub('[\u064b-\u0652\u0640]','',w)
    if bad.search(w) or not 3<=len(w)<=8: continue
    base.add(w)
print(len(base))

nm=lambda w:re.sub('[أإآ]','ا',w).replace('ة','ه').replace('ى','ي')
Z={w:z(w,'ar') for w in base};out=set()
for w in base:
    if w.startswith('ال') and len(w)>4: w=w[2:]
    if w[:3] in('وال','بال','فال','كال') and len(w)>5: continue
    if w.startswith('لل') and len(w)>4: continue
    if w[0] in 'وفبلك' and len(w)>=5 and w[1:] in Z and Z[w[1:]]>Z.get(w,0)+.5: continue
    if len(w)>=6 and w[-2:] in('ها','هم','نا','كم') and (w[:-2] in Z or w[:-2]+'ة' in Z): continue
    out.add(nm(w))
for l in lex:
    for p in l.split('|')[3].split(';'):
        for w in p[2:].split(','):
            for x in w.split(' '):
                x=nm(re.sub('^ال(?=..)','',x))
                if len(x)>=3 and not bad.search(x): out.add(x)
print('dict',len(out));o=sorted(out);prev='';enc=[]
for w in o:
    k=0
    while k<min(len(prev),len(w),9) and prev[k]==w[k]: k+=1
    enc.append(str(k)+w[k:]);prev=w
t=''.join(enc);open('words.txt','w').write(t);print(len(t.encode())/1e3,'KB')
