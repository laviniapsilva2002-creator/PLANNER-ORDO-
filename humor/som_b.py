# voz original inteira, sem corte, com um unico ganho G ; efeitos por baixo
voz=np.zeros((N,2)); n=int(FALA*SR); voz[:n]=v[:n]; print('pico original',np.abs(voz).max()); voz*=G; y[:n]*=EF
_d=_e[_e.index("_d=open"):].replace('118.6*SR','FALA*SR').replace("'ep2","'"+EP); exec(_d)
