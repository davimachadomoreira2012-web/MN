# junta partes de voz, mede o tempo de cada palavra e alinha com o texto certo do roteiro
import subprocess,numpy as np,json,re,difflib,sys
from faster_whisper import WhisperModel
S=json.load(open('roteiro.json'))
def rd(f,sp=1):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',f'loudnorm=I=-18:TP=-2,atempo={sp}','-ar','44100','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
parts=sys.argv[1:];sil=np.zeros(8820,np.float32);a=np.concatenate([x for p in parts for x in(rd(p.split(':')[0],float((p.split(':')+['1'])[1])),sil)]);a.tofile('vo_raw.f32')
b=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','44100','-ac','1','-i','vo_raw.f32','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
q,_=WhisperModel('small',compute_type='int8').transcribe(b,language='pt',word_timestamps=True);g=[(x.word.strip(),x.start,x.end) for s in q for x in s.words]
n=lambda x:re.sub(r'\W','',x.lower());R=[(w,k) for k,t in S for w in t.split()]
m=difflib.SequenceMatcher(None,[n(x[0]) for x in R],[n(x[0]) for x in g],autojunk=False);out=[None]*len(R)
for o,i1,i2,j1,j2 in m.get_opcodes():
    if o=='equal':
        for i in range(i2-i1):out[i1+i]=[*g[j1+i][1:]]
    elif i2>i1:
        print('ajuste',[r[0] for r in R[i1:i2]],[x[0] for x in g[j1:j2]]);t0=g[j1][1] if j2>j1 else g[j1-1][2];t1=g[j2-1][2] if j2>j1 else g[min(j1,len(g)-1)][1];L=i2-i1
        for i in range(L):out[i1+i]=[t0+(t1-t0)*i/L,t0+(t1-t0)*(i+1)/L]
json.dump([[r[0],round(float(o[0]),2),round(float(o[1]),2),r[1]] for r,o in zip(R,out)],open('raw.json','w'),ensure_ascii=False)
print(' '.join(f'{i}:{r[0]}@{o[0]:.1f}' for i,(r,o) in enumerate(zip(R,out))))
