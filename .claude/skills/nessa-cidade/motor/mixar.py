v=np.fromfile('vo.f32',np.float32);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
env=np.sqrt(lp(vo**2,26460));vo*=np.clip((.11/np.maximum(env,.02))**.45,.8,1.9)
e2=np.minimum(1,lp(np.abs(vo),6000)/.05);o=vo+mus*.36*(1-.5*e2)+fx*.5*(1-.25*e2)
o*=np.minimum(1,(D-np.arange(N)/sr)/.6);o=np.tanh(o/max(1,np.abs(vo).max()))
f=lambda af,*q:subprocess.run(['ffmpeg','-y','-hide_banner','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',af,*q],input=o.astype(np.float32).tobytes(),capture_output=True)
j=f('loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-').stderr.decode();j=json.loads(j[j.rindex('{'):])
g=-14-float(j['input_i']);f(f'volume={g}dB,alimiter=limit=0.84:level=0','-ar','48000','-ac','2','mix.wav');print('ganho',round(g,1))
