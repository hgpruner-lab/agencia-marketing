# Gera o audio do C06 (sintetizado do zero: sem banco de terceiros, livre de direitos).
# 0,0 s gelo batendo no cristal · 0,4 s tilintar · 3,0 s coqueteleira no ritmo · trilha suave (pad) a partir de 3,0 s.
import numpy as np, wave, sys
SR=48000; D=15.0; N=int(SR*D); t=np.arange(N)/SR; out=np.zeros(N); rng=np.random.default_rng(7)
def add(sig,at,gain=1.0):
    i=int(at*SR); n=min(len(sig),N-i); out[i:i+n]+=sig[:n]*gain
def clink(f0s,dec,dur=1.2,noise=0.3):
    tt=np.arange(int(SR*dur))/SR; s=np.zeros_like(tt)
    for k,f in enumerate(f0s): s+=np.sin(2*np.pi*f*tt+rng.random()*6)*np.exp(-tt/(dec*(1-0.12*k)))/(1+0.5*k)
    nb=rng.standard_normal(len(tt))*np.exp(-tt/0.006)*noise; nb=np.diff(nb,prepend=0)
    return (s+nb)*np.minimum(1,tt/0.0015)
def bp_noise(dur,lo,hi,dec):
    n=int(SR*dur); x=rng.standard_normal(n); X=np.fft.rfft(x); f=np.fft.rfftfreq(n,1/SR); X[(f<lo)|(f>hi)]=0; y=np.fft.irfft(X,n); tt=np.arange(n)/SR
    return y/np.abs(y).max()*np.exp(-tt/dec)
add(clink([1870,2650,3980,5230,7100],0.32,noise=0.5),0.0,0.55)
add(clink([2900,4100,5600],0.10),0.13,0.16); add(clink([3300,4700],0.08),0.24,0.10)
add(clink([3200,4500,6400],0.22),0.40,0.30); add(clink([3600,5100,7300],0.18),0.58,0.18)
for k in range(15):   # coqueteleira
    at=3.0+k*0.17; g=0.30*(1 if k<12 else (15-k)/3)
    add(bp_noise(0.12,1800,7000,0.03),at,g)
    for j in range(3): add(clink([rng.uniform(2500,5200)],0.03,0.2,0.1),at+0.02+0.025*j,0.05*g/0.3)
add(clink([2400,3600,5100],0.25),6.0,0.10); add(clink([2700,3900],0.22),9.0,0.10)
add(clink([1567.98,2349.3,3135.9],0.6,2.0,0.05),12.0,0.13)
# pad
def pad(freqs,a,b):
    i0,i1=int(a*SR),int(b*SR); tt=t[i0:i1]-a; s=np.zeros_like(tt)
    for f in freqs:
        for d in (-0.6,0.6): s+=np.sin(2*np.pi*(f+d)*tt)+0.25*np.sin(2*np.pi*2*(f+d)*tt)
    env=np.minimum(1,tt/1.2)*np.minimum(1,(b-a-tt)/1.0); s*=env*(0.8+0.2*np.sin(2*np.pi*0.25*tt)); out[i0:i1]+=s/len(freqs)*0.06
pad([110,164.81,261.63,392,493.88],3.0,7.9); pad([87.31,130.81,220,329.63,392],7.3,10.9); pad([98,146.83,246.94,293.66,440],10.3,15.0)
fade=np.minimum(1,(D-t)/0.8); out*=fade
out=out/np.abs(out).max()*0.7
st=np.stack([out,np.roll(out,int(0.0007*SR))],1)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype(np.int16).tobytes()); w.close()
