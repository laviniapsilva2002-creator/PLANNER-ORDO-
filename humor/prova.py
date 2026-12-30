# prova de integridade: voz final x original inteira ; uso: python3 prova.py epN original.wav filme.mp4 FALA G
import subprocess,numpy as np,sys
ep,O,M,F,G=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4]),float(sys.argv[5])
rd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','44100','-'],capture_output=True).stdout,'<f4')
o,z,m=rd(O),rd(f'build/{ep}-voz.wav'),rd(M); n=int(F*44100); print('final',round(len(m)/44100,2),'s | trilha da voz x original, maior diferenca',float(np.abs(o[:n]-z[:n]/G).max()))
for s in range(0,int(F),11):
    a=o[s*44100:min(n,(s+11)*44100)]; b=m[s*44100:s*44100+len(a)]; L=len(a); c=np.fft.irfft(np.fft.rfft(b,2*L)*np.conj(np.fft.rfft(a,2*L))); k=int(c.argmax()); k=k-2*L if k>L else k; print(s,'atraso',k,'ganho',round(float(c.max()/(a**2).sum()),4),'corr',round(float(c.max()/np.sqrt((a**2).sum()*(b**2).sum())),4))
