(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var A=(e,t,n)=>({x:e,y:t,z:n}),ue=A(0,0,0),P=A(0,1,0),yt={x:0,y:0,z:0,w:1},i=(e,t)=>A(e.x+t.x,e.y+t.y,e.z+t.z),a=(e,t)=>A(e.x-t.x,e.y-t.y,e.z-t.z),o=(e,t)=>A(e.x*t,e.y*t,e.z*t),s=(e,t,n)=>A(e.x+t.x*n,e.y+t.y*n,e.z+t.z*n),c=(e,t)=>A(e.x*t.x,e.y*t.y,e.z*t.z),l=(e,t)=>A(e.x/t.x,e.y/t.y,e.z/t.z),u=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,d=(e,t)=>A(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x),f=e=>Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z),p=e=>o(e,1/f(e)),m=(e,t,n)=>s(e,a(t,e),n),h=(e,t,n)=>Math.min(Math.max(e,t),n),g=e=>e*Math.PI/180;function _(e,t){return{x:e.w*t.x+e.x*t.w+e.y*t.z-e.z*t.y,y:e.w*t.y-e.x*t.z+e.y*t.w+e.z*t.x,z:e.w*t.z+e.x*t.y-e.y*t.x+e.z*t.w,w:e.w*t.w-e.x*t.x-e.y*t.y-e.z*t.z}}function v(e){let t=1/Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z+e.w*e.w);return{x:e.x*t,y:e.y*t,z:e.z*t,w:e.w*t}}function y(e,t){let n=Math.sin(t/2);return{x:e.x*n,y:e.y*n,z:e.z*n,w:Math.cos(t/2)}}var b=(e,t,n)=>_(_(y(A(1,0,0),e),y(P,t)),y(A(0,0,1),n));function x(e,t){let n=2*(e.y*t.z-e.z*t.y),r=2*(e.z*t.x-e.x*t.z),i=2*(e.x*t.y-e.y*t.x);return A(t.x+e.w*n+e.y*i-e.z*r,t.y+e.w*r+e.z*n-e.x*i,t.z+e.w*i+e.x*r-e.y*n)}var S=(e,t)=>x({x:-e.x,y:-e.y,z:-e.z,w:e.w},t),C=e=>x(e,P),w=e=>x(e,A(0,0,-1));function T(e,t,n){let r=e.x*t.x+e.y*t.y+e.z*t.z+e.w*t.w<0?-1:1,i=(e,t)=>e+(t*r-e)*n;return v({x:i(e.x,t.x),y:i(e.y,t.y),z:i(e.z,t.z),w:i(e.w,t.w)})}function E(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function D(e,t){let n=Math.imul(e|0,374761393)^Math.imul(Math.round(t*1e3),668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/0x80000000-1}function O(e,t){let n=Math.floor(e),r=e-n,i=r*r*r*(r*(r*6-15)+10),a=D(n,t)*r;return(a+(D(n+1,t)*(r-1)-a)*i)*1.3}var k={IDLE_LEVEL:.07,LOUDNESS_CURVE:1.5,PUNCH_LEVEL:.35,PUNCH_RATE:6,DARK_CUTOFF:1400,BRIGHT_CUTOFF:8e3,PROP_GAIN:2.5,WIND_GAIN:.5,WIND_SPEED:40,KNOCK_MIN_SPEED:.8,KNOCK_FULL_SPEED:14,KNOCK_GAP:.07,KNOCK_GAIN:.55,HISS_GAIN:.1},e=class{context=null;props=null;tone;propGain;master;windGain;windTone;hissGain;noise;lastRpm=[0,0,0,0];spinUp=[0,0,0,0];lastKnock=0;volume=.8;async start(){if(this.context){await this.context.resume();return}let e=new AudioContext({latencyHint:`interactive`});this.context=e;let t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=8,t.attack.value=.004,t.release.value=.12,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.tone=e.createBiquadFilter(),this.tone.type=`lowpass`,this.tone.Q.value=.6,this.propGain=e.createGain(),this.propGain.gain.value=k.PROP_GAIN,this.tone.connect(this.propGain).connect(this.master),[this.windGain,this.windTone]=this.rush(`bandpass`,500,.5),[this.hissGain]=this.rush(`highpass`,2500,.5),await e.audioWorklet.addModule(`/benjis-fpv-sim/prop-worklet.js`),this.props=new AudioWorkletNode(e,`props`,{numberOfInputs:0,outputChannelCount:[2]}),this.props.connect(this.tone)}get waiting(){return this.context?.state!==`running`}setVolume(e){this.volume=e}update(e,t,n,r,i,a){let o=this.context;if(!o||!this.props)return;let s=o.currentTime,c=t.motors.map((t,r)=>{let i=(t-this.lastRpm[r])/Math.max(e,.001);return this.lastRpm[r]=t,this.spinUp[r]+=(i-this.spinUp[r])*(1-Math.exp(-e*18)),function(e,t){let n=h(e,0,1.1),r=k.IDLE_LEVEL+(1-k.IDLE_LEVEL)*n**k.LOUDNESS_CURVE,i=k.PUNCH_LEVEL*h(t/k.PUNCH_RATE,0,1)*n;return Math.min(r+i,1)*h(n/.03,0,1)}(t,this.spinUp[r])*n.loudness}),l=t.motors.map(e=>e*n.maxRpm/60);this.props.port.postMessage({revs:l,levels:c,wash:t.propwash,blades:n.blades});let u=t.motors.reduce((e,t)=>e+t)/4;this.master.gain.setTargetAtTime(a?0:this.volume,s,.012),this.tone.frequency.setTargetAtTime((e=>k.DARK_CUTOFF*(k.BRIGHT_CUTOFF/k.DARK_CUTOFF)**h(e,0,1))(u),s,.02),this.windGain.gain.setTargetAtTime(k.WIND_GAIN*(e=>h(e/k.WIND_SPEED,0,1)**1.6)(r),s,.05),this.windTone.frequency.setTargetAtTime(280+r*22,s,.05),this.hissGain.gain.setTargetAtTime(k.HISS_GAIN*i,s,.02)}knock(e){let t=this.context,n=function(e){let{KNOCK_MIN_SPEED:t,KNOCK_FULL_SPEED:n}=k;return e<t?0:.15+.85*h((e-t)/(n-t),0,1)}(e);if(!t||n===0||t.currentTime-this.lastKnock<k.KNOCK_GAP)return;let r=t.currentTime;this.lastKnock=r;let i=k.KNOCK_GAIN*n,a=t.createOscillator(),o=t.createGain();a.frequency.setValueAtTime(170-50*n,r),a.frequency.exponentialRampToValueAtTime(65,r+.07),o.gain.setValueAtTime(i*.8,r),o.gain.exponentialRampToValueAtTime(5e-4,r+.11),a.connect(o).connect(this.master),a.start(r),a.stop(r+.12);for(let e=0;e<2+Math.round(n*2);e++){let n=r+e*(.012+Math.random()*.03),a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();a.buffer=this.noise,o.type=`bandpass`,o.frequency.value=900+Math.random()*1900,o.Q.value=5,s.gain.setValueAtTime(i*.9*.65**e,n),s.gain.exponentialRampToValueAtTime(5e-4,n+.045),a.connect(o).connect(s).connect(this.master),a.start(n,Math.random()*2,.06)}}bark(e,t){this.voice(e*.55,.16,[330*t,520*t,210*t],1100*t,.5)}huff(e,t){this.voice(e*.3,.13,[150*t,190*t,120*t],700*t,.9)}growl(e,t){let n=this.context;if(!n)return;let r=n.currentTime,i=n.createOscillator(),a=n.createOscillator(),o=n.createGain(),s=n.createBiquadFilter(),c=n.createGain();i.type=`sawtooth`,i.frequency.value=78*t,a.frequency.value=27,o.gain.value=.16,s.type=`lowpass`,s.frequency.value=620*t,c.gain.setValueAtTime(5e-4,r),c.gain.exponentialRampToValueAtTime(.28,r+.12),c.gain.setValueAtTime(.28,r+e-.2),c.gain.exponentialRampToValueAtTime(5e-4,r+e),a.connect(o).connect(c.gain),i.connect(s).connect(c).connect(this.master);for(let t of[i,a])t.start(r),t.stop(r+e)}voice(e,t,n,r,i){let a=this.context;if(!a||e<.01)return;let o=a.currentTime,s=a.createGain();s.gain.setValueAtTime(5e-4,o),s.gain.exponentialRampToValueAtTime(e,o+.018),s.gain.exponentialRampToValueAtTime(5e-4,o+t);let c=a.createBiquadFilter();c.type=`bandpass`,c.frequency.setValueAtTime(r*.6,o),c.frequency.linearRampToValueAtTime(r,o+t*.3),c.frequency.linearRampToValueAtTime(r*.5,o+t),c.Q.value=1.1,c.connect(s).connect(this.master);let l=a.createOscillator();l.type=`sawtooth`,l.frequency.setValueAtTime(n[0],o),l.frequency.exponentialRampToValueAtTime(n[1],o+t*.25),l.frequency.exponentialRampToValueAtTime(n[2],o+t),l.connect(c),l.start(o),l.stop(o+t);let u=a.createBufferSource(),d=a.createGain();u.buffer=this.noise,d.gain.value=i,u.connect(d).connect(c),u.start(o,Math.random()*2,t)}rush(e,t,n){let r=this.context,i=r.createBufferSource(),a=r.createBiquadFilter(),o=r.createGain();return i.buffer=this.noise,i.loop=!0,a.type=e,a.frequency.value=t,a.Q.value=n,o.gain.value=0,i.connect(a).connect(o).connect(this.master),i.start(0,Math.random()*2),[o,a]}},j=1,ee=class{count;cell;half;heights;water;shrink;constructor(e,t,n,r,i){this.half=e,this.cell=t,this.water=n,this.count=Math.round(2*e/t)+1;let a=this.count;this.heights=new Float32Array(a*a);for(let n=0;n<a;n++)for(let r=0;r<a;r++)this.heights[n*a+r]=i(r*t-e,n*t-e);let o=this.heights,s=(e,n)=>{o[e]>o[n]+r*t&&(o[e]=o[n]+r*t)};for(let e=0;e<3;e++){for(let e=0;e<a*a;e++)e%a&&s(e,e-1),e>=a&&s(e,e-a);for(let e=a*a-1;e>=0;e--)e%a<a-1&&s(e,e+1),e<a*(a-1)&&s(e,e+a)}let c=0;for(let e=0;e<a-1;e++)for(let t=0;t<a-1;t++){let[n,r,i,a]=this.corners(t,e);c=Math.max(c,Math.hypot(r-n,i-n),Math.hypot(a-i,a-r))}this.shrink=1/Math.sqrt(1+(c/t)**2)}corners(e,t){let n=t*this.count+e;return[this.heights[n],this.heights[n+1],this.heights[n+this.count],this.heights[n+this.count+1]]}spot(e,t){let n=this.count-1.001,[r,i]=[h((e+this.half)/this.cell,0,n),h((t+this.half)/this.cell,0,n)];return[Math.floor(r),Math.floor(i),r-Math.floor(r),i-Math.floor(i)]}heightAt(e,t){let[n,r,i,a]=this.spot(e,t),[o,s,c,l]=this.corners(n,r);return i+a<=1?o+(s-o)*i+(c-o)*a:l+(c-l)*(1-i)+(s-l)*(1-a)}normalAt(e,t){let[n,r,i,a]=this.spot(e,t),[o,s,c,l]=this.corners(n,r),[u,d]=i+a<=1?[s-o,c-o]:[l-c,l-s],f=Math.hypot(u,this.cell,d);return A(-u/f,this.cell/f,-d/f)}distance(e){let t=e.y-this.heightAt(e.x,e.z),n=e.y-this.water,r=t*this.shrink;if(Math.abs(r)>=j)return Math.min(r,n);let i=j,[a,o]=this.spot(e.x-j,e.z-j),[s,c]=this.spot(e.x+j,e.z+j),{cell:l,half:u}=this;for(let t=o;t<=c;t++)for(let n=a;n<=s;n++){let[r,a,o,s]=this.corners(n,t),[c,d]=[n*l-u,t*l-u],[f,p]=[A(c+l,a,d),A(c,o,d+l)];i=Math.min(i,M(e,A(c,r,d),f,p),M(e,A(c+l,s,d+l),p,f))}return Math.min(t<0?-i:Math.max(i,r),n)}between(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),r=Math.ceil(n/2),i=0;for(let n=0;n<r;n++){let a=(n+.5)/r;e.y+(t.y-e.y)*a<this.heightAt(e.x+(t.x-e.x)*a,e.z+(t.z-e.z)*a)&&i++}return r?i*n/r:0}};function M(e,t,n,r){let[i,a,o]=[n.x-t.x,n.y-t.y,n.z-t.z],[s,c,l]=[r.x-t.x,r.y-t.y,r.z-t.z],u=(n,r)=>Math.hypot(e.x-t.x-i*n-s*r,e.y-t.y-a*n-c*r,e.z-t.z-o*n-l*r),[d,f,p]=[e.x-t.x,e.y-t.y,e.z-t.z],m=i*d+a*f+o*p,h=s*d+c*f+l*p;if(m<=0&&h<=0)return u(0,0);let g=i*i+a*a+o*o,_=i*s+a*c+o*l,v=s*s+c*c+l*l,[y,b]=[m-g,h-_];if(y>=0&&b<=y)return u(1,0);let x=m*b-y*h;if(x<=0&&m>=0&&y<=0)return u(m/(m-y),0);let[S,C]=[m-_,h-v];if(C>=0&&S<=C)return u(0,1);let w=S*h-m*C;if(w<=0&&h>=0&&C<=0)return u(0,h/(h-C));let T=y*C-S*b;if(T<=0&&b-y>=0&&S-C>=0){let e=(b-y)/(b-y+S-C);return u(1-e,e)}let E=T+w+x;return u(w/E,x/E)}var te=1e-4,ne=160,re=6;function ie(e,t){if(e.kind===`sphere`)return f(a(t,e.center))-e.radius;let n=S(e.rotation,a(t,e.center));if(e.kind===`box`){let t=Math.abs(n.x)-e.half.x,r=Math.abs(n.y)-e.half.y,i=Math.abs(n.z)-e.half.z;return Math.sqrt(Math.max(t,0)**2+Math.max(r,0)**2+Math.max(i,0)**2)+Math.min(Math.max(t,r,i),0)}if(e.kind===`hoop`){let t=Math.sqrt(n.x*n.x+n.y*n.y)-e.radius;return Math.sqrt(t*t+n.z*n.z)-e.tube}let{bottom:r,top:i,halfHeight:o}=e,s=Math.sqrt(n.x*n.x+n.z*n.z),c=s-Math.min(s,n.y<0?r:i),l=Math.abs(n.y)-o,u=i-r,d=Math.min(Math.max(((i-s)*u+(o-n.y)*2*o)/(u*u+4*o*o),0),1),p=s-i+u*d,m=n.y-o+2*o*d;return(p<0&&l<0?-1:1)*Math.sqrt(Math.min(c*c+l*l,p*p+m*m))}function ae(e,t,n){let r=1e-5,i=A(ce(e,A(t.x+r,t.y,t.z))-ce(e,A(t.x-r,t.y,t.z)),ce(e,A(t.x,t.y+r,t.z))-ce(e,A(t.x,t.y-r,t.z)),ce(e,A(t.x,t.y,t.z+r))-ce(e,A(t.x,t.y,t.z-r))),a=f(i);return a>1e-9?o(i,1/a):n}function oe(e){if(e.kind===`sphere`)return A(e.radius,e.radius,e.radius);let t;if(e.kind===`box`)t=e.half;else if(e.kind===`hoop`){let n=e.radius+e.tube;t=A(n,n,e.tube)}else{let n=Math.max(e.bottom,e.top);t=A(n,e.halfHeight,n)}let n=x(e.rotation,A(t.x,0,0)),r=x(e.rotation,A(0,t.y,0)),i=x(e.rotation,A(0,0,t.z));return A(Math.abs(n.x)+Math.abs(r.x)+Math.abs(i.x),Math.abs(n.y)+Math.abs(r.y)+Math.abs(i.y),Math.abs(n.z)+Math.abs(r.z)+Math.abs(i.z))}var se=(e,t)=>(e+32768)*65536+t+32768,ce=(e,t)=>e instanceof ee?e.distance(t):ie(e,t),N=class{items;everywhere;cells=new Map;ground;movers;constructor(e,t=null,n=null){this.ground=t,this.movers=n,this.items=e.map(e=>{let t=oe(e);return{shape:e,low:a(e.center,t),high:i(e.center,t)}}),this.everywhere=t?[t]:[],this.items.forEach(({low:e,high:t},n)=>{for(let r=Math.floor(e.x/re);r<=Math.floor(t.x/re);r++)for(let i=Math.floor(e.z/re);i<=Math.floor(t.z/re);i++){let e=this.cells.get(se(r,i));e?e.push(n):this.cells.set(se(r,i),[n])}})}within(e,t,n,r,i,a){let[o,s,c,l]=[e,r,n,a].map(e=>Math.floor(e/re)),u=o=>{let{low:s,high:c}=this.items[o];return!(s.x>r||c.x<e||s.y>i||c.y<t||s.z>a||c.z<n)},d=[];if((s-o+1)*(l-c+1)>this.cells.size)d=this.items.map((e,t)=>t).filter(u);else{for(let e=o;e<=s;e++)for(let t=c;t<=l;t++)for(let n of this.cells.get(se(e,t))??[])u(n)&&!d.includes(n)&&d.push(n);d.sort((e,t)=>e-t)}return[...this.everywhere,...d.map(e=>this.items[e].shape)]}advance(e,t,n){this.movers?.advance(e,t,n)}grip(){return this.movers?.hold?.()??null}shove(e,t){for(let{shape:n,velocity:r}of this.movers?.solids()??[]){if(f(a(e,n.center))>6)continue;let i=ie(n,e)-t;if(i<0)return{normal:ae(n,e,A(0,1,0)),depth:-i,velocity:r}}return null}solidBetween(e,t){let n=a(t,e),r=f(n);if(r<1e-6)return 0;let i=A(Math.min(e.x,t.x),Math.min(e.y,t.y),Math.min(e.z,t.z)),c=A(Math.max(e.x,t.x),Math.max(e.y,t.y),Math.max(e.z,t.z)),l=o(n,1/r),u=(e,t,n)=>{let i=0;for(let a=0;a<ne&&i<r;a++){let r=ie(e,s(t,l,n*i));if(r<.001)return i;i+=r}return null},d=this.ground?this.ground.between(e,t):0;for(let{shape:n,low:a,high:o}of this.items){if(a.x>c.x||o.x<i.x||a.y>c.y||o.y<i.y||a.z>c.z||o.z<i.z)continue;let s=u(n,e,1);if(s===null)continue;let l=u(n,t,-1);l!==null&&(d+=Math.max(r-s-l,0))}return d}sweep(e,t,n,r){let i=null,a=n,c=s(e,t,n),l=r+te,d=Math.min(e.x,c.x)-l,f=Math.min(e.y,c.y)-l,p=Math.min(e.z,c.z)-l,m=Math.max(e.x,c.x)+l,h=Math.max(e.y,c.y)+l,g=Math.max(e.z,c.z)+l;for(let n of this.within(d,f,p,m,h,g)){let c=0;for(let l=0;c<=a;l++){let d=s(e,t,c),f=ce(n,d)-r;if(f<=te||l>=ne){let e=ae(n,d,o(t,-1));if(u(e,t)<-1e-6||l>=ne){i={distance:c,normal:e,gap:f},a=c;break}c+=.002}else c+=f}}return i}},le=9.81,t={name:`5-inch Freestyle`,mass:.65,gravity:1,inertia:A(.0026,.0042,.0022),motorOffset:.08,collisionRadius:.12,thrustToWeight:8,motorTauUp:.02,motorTauDown:.022,idleRpmFraction:.055,maxRpm:32e3,yawTorquePerThrust:.016,zeroThrustAirspeed:55,dragCoefficients:A(.0055,.015,.0045),rotorDrag:.75,angularDrag:4e-4,groundEffectRadius:.12,groundEffectMaxGain:1.25,propwashTorque:.045,propwashThrust:.07,cells:6,capacityMah:1300,internalResistance:.015,fullThrottleCurrent:120,avionicsCurrent:.9,rateP:A(68,36,68),rateI:A(90,60,90),rateD:A(1.3,.4,1.3),crashSpeed:7,blades:3,loudness:1,frame:{propRadius:.0635,ducts:!1,camera:A(0,.012,-.04),paint:{frame:`#1b1d20`,props:`#ff7a2c`,motors:`#c0392b`,trim:`#f08a24`}},camera:null},n={name:`Camera drone`,mass:.249,gravity:1,inertia:A(9e-4,.0014,7e-4),motorOffset:.087,collisionRadius:.12,thrustToWeight:2.3,motorTauUp:.035,motorTauDown:.05,idleRpmFraction:.18,maxRpm:12500,yawTorquePerThrust:.014,zeroThrustAirspeed:32,dragCoefficients:A(.0036,.012,.0033),rotorDrag:.045,angularDrag:2e-4,groundEffectRadius:.13,groundEffectMaxGain:1.2,propwashTorque:.004,propwashThrust:.04,cells:2,capacityMah:2453,internalResistance:.03,fullThrottleCurrent:11,avionicsCurrent:.6,rateP:A(36,16,36),rateI:A(60,35,60),rateD:A(1,.3,1),crashSpeed:4,blades:2,loudness:.45,frame:{propRadius:.074,ducts:!1,camera:null,paint:{frame:`#c4c8ca`,props:`#3a3d40`,motors:`#5a5e62`,trim:`#8f9498`}},camera:{normal:{speed:10,acceleration:4,tilt:28,yaw:90},sport:{speed:16,acceleration:6.5,tilt:40,yaw:130},climb:5,sink:3.5,speedGain:3,spotGain:2.5,levelGain:8,levelRate:220,fov:55,gimbalLow:-90,gimbalHigh:30,gimbalSpeed:60}},de={freestyle:t,whoop:{name:`Tiny whoop`,mass:.03,gravity:1,inertia:A(13e-6,2e-5,12e-6),motorOffset:.023,collisionRadius:.042,thrustToWeight:4,motorTauUp:.022,motorTauDown:.028,idleRpmFraction:.09,maxRpm:5e4,yawTorquePerThrust:.004,zeroThrustAirspeed:22,dragCoefficients:A(.0018,.003,.0018),rotorDrag:.054,angularDrag:2e-6,groundEffectRadius:.03,groundEffectMaxGain:1.25,propwashTorque:22e-5,propwashThrust:.08,cells:1,capacityMah:300,internalResistance:.035,fullThrottleCurrent:13,avionicsCurrent:.45,rateP:A(60,30,60),rateI:A(90,50,90),rateD:A(1,.3,1),crashSpeed:8,blades:3,loudness:.4,frame:{propRadius:.0155,ducts:!0,camera:A(0,.0115,-.012),paint:{frame:`#6a6f80`,props:`#28c8ff`,motors:`#2b2f3a`,trim:`#e8edf0`}},camera:null},camera:n},F={STEP_HZ:240,MAX_FRAME_TIME:.1,MAX_SLIDES:4,CONTACT_SKIN:.006,RESTITUTION:.3,FRICTION:.35,RESTING_SPEED:.35,IMPACT_SPIN:.35,MAX_IMPACT_SPIN:25,GROUND_LEVEL_RATE:14,GROUND_ANGULAR_DAMPING:10,TUMBLE_MIN_SPIN:6,TUMBLE_MAX_SPIN:14,TUMBLE_GROUND_DAMPING:3,GROUND_NORMAL_Y:.75,CRASH_TUMBLE:.8,CRASH_RESPAWN_DELAY:1.9,VIDEO_RETURN:.35},fe={ARM_THROTTLE_MAX:.05,THROTTLE_LATCH_MARGIN:.03,ANGLE_MAX_TILT:55,ANGLE_GAIN:9,ANGLE_MAX_RATE:400,ANGLE_CLIMB_BRAKE:2.5,ANGLE_BRAKE_ZONE:.25,KEY_MAX_DEFLECTION:.72,KEY_ATTACK:6,KEY_RELEASE:12,KEY_THROTTLE_ATTACK:6,KEY_THROTTLE_RELEASE:12},pe={freestyle:{label:`Prop size`,unit:`″`,low:3,stock:5,high:7,step:.5},whoop:{label:`Frame size`,unit:` mm`,low:55,stock:65,high:95,step:5},camera:{label:`Size`,unit:`%`,low:80,stock:100,high:140,step:5}},me=[`frame`,`props`,`motors`,`trim`],he=e=>({size:pe[e].stock,paint:{...de[e].frame.paint}});function ge(e,t){let n=he(e),r=typeof t==`object`&&t?t:{};return typeof r.size==`number`&&Number.isFinite(r.size)&&(n.size=h(r.size,pe[e].low,pe[e].high)),n.paint=_e(r.paint,n.paint),n}function _e(e,t){let n=typeof e==`object`&&e?e:{},r={...t};for(let e of me){let t=n[e];typeof t==`string`&&/^#[0-9a-f]{6}$/i.test(t)&&(r[e]=t.toLowerCase())}return r}function ve(e,{size:t,paint:n}){let r=de[e],i=t/pe[e].stock,[a,s]=[i**2,i**4],c=1/Math.max(i,1);return{...r,mass:r.mass*a,inertia:o(r.inertia,s),motorOffset:r.motorOffset*i,collisionRadius:r.collisionRadius*i,motorTauUp:r.motorTauUp*i,motorTauDown:r.motorTauDown*i,maxRpm:r.maxRpm/i,yawTorquePerThrust:r.yawTorquePerThrust*i,dragCoefficients:o(r.dragCoefficients,a),rotorDrag:r.rotorDrag*a,angularDrag:r.angularDrag*s,groundEffectRadius:r.groundEffectRadius*i,propwashTorque:r.propwashTorque*s,capacityMah:Math.round(r.capacityMah*a),internalResistance:r.internalResistance/a,fullThrottleCurrent:r.fullThrottleCurrent*a,avionicsCurrent:r.avionicsCurrent*a,rateP:o(r.rateP,c),rateI:o(r.rateI,c),loudness:Math.min(r.loudness*i,1),frame:{...r.frame,propRadius:r.frame.propRadius*i,camera:r.frame.camera&&o(r.frame.camera,i),paint:{...n}}}}function ye(e){if(e>=F.CRASH_TUMBLE)return{static:1,black:!0};let t=h(e/F.CRASH_TUMBLE,0,1),n=.6*Math.max(1-e/.12,0);return{static:Math.max(n,t**2.5),black:!1}}var be=[3,3.5,3.62,3.69,3.74,3.79,3.85,3.92,4,4.09,4.2];function xe(e,t,n){return Math.max(function(e){let t=h(e,0,1)*10,n=Math.min(Math.floor(t),9);return be[n]+(be[n+1]-be[n])*(t-n)}(t)*e.cells-n*e.internalResistance,0)}function Se(e){return xe(e,1,e.fullThrottleCurrent+e.avionicsCurrent)}var I=[1,-1,1,-1],Ce=[-1,-1,1,1],we=[1,-1,-1,1],Te=.2,L=1.08,Ee=.8,et=.35;function tt(e,t,n){return{position:e,rotation:t,velocity:ue,angularVelocity:ue,angularAcceleration:ue,integral:ue,motors:[0,0,0,0],charge:1,voltage:xe(n,1,0),current:0,time:0,propwash:0}}function nt(e){return e.mass*le*e.thrustToWeight/4}function rt(e){let t=Math.sqrt(e.gravity/e.thrustToWeight),n=xe(e,1,e.fullThrottleCurrent*t**3+e.avionicsCurrent);return h(t/Math.min(n/Se(e),L),0,1)}var it=e=>Math.min(Math.ceil(rt(e)*1.25*20)/20,1);function at(e,t,n,r,i=1){let a=t*t*-n*r/(le*i);return Math.sqrt(h(e*e+a,0,1))}function ot(e,t,n){let r=e.dragCoefficients,i=e.rotorDrag*Math.max(n,Te);return A(-t.x*(r.x*Math.abs(t.x)+i),-t.y*r.y*Math.abs(t.y),-t.z*(r.z*Math.abs(t.z)+i))}function st(e,t,n,r,i){let a=S(e,t),s=d(P,a),c=f(s),l=ue;return c>1e-5?l=o(s,Math.min(Math.atan2(c,a.y)*r,i)/c):a.y<0&&(l=A(0,0,i)),A(l.x,n,l.z)}function ct(e,t){let n=Math.abs(e);return n<=t?0:Math.sign(e)*Math.min((n-t)/(1-t),1)}function lt(e,t,n,r=1){let i=h(e,-1,1);return t===`Full`?(i+1)/2*r:t===`UpperHalf`?Math.max(i,0)*r:i>=0?n+Math.max(r-n,0)*i:n*(1+i)}function ut(e,t,n){let r=t-e;return Math.abs(r)<=n?t:e+Math.sign(r)*n}function dt(e){let t=w(e),n=A(t.x,0,t.z);return f(n)>.001?p(n):A(0,0,-1)}var ft=class{spot=ue;velocity=ue;spin=0;begin(e){this.spot=e.position,this.velocity=ue,this.spin=0}update(e,t,n,r,c,l,d){let m=n?l.sport:l.normal,_=dt(e.rotation),v=A(-_.z,0,_.x),y=Math.max(Math.hypot(t.roll,t.pitch),1),b=ct(t.throttle,.08),w=Math.min(l.sink,r===null?1/0:.4+r*.8),T=i(o(_,t.pitch/y*m.speed),o(v,t.roll/y*m.speed)),E=a(A(T.x,b>0?b*l.climb:b*w,T.z),this.velocity),D=m.acceleration*d,O=f(E)>D?o(E,D/f(E)):E;this.velocity=i(this.velocity,O),this.spot=s(this.spot,this.velocity,d);let k=a(this.spot,e.position);f(k)>4&&(this.spot=s(e.position,k,4/f(k)));let j=S(e.rotation,e.velocity),ee=e.motors.reduce((e,t)=>e+t)/4,M=x(e.rotation,ot(c,j,ee)),te=a(i(i(o(O,1/d),o(a(this.velocity,e.velocity),l.speedGain)),o(a(this.spot,e.position),l.spotGain)),o(M,1/c.mass)),ne=le*c.gravity,re=Math.max(ne+te.y,ne*.3),ie=Math.hypot(te.x,te.z),ae=re*Math.tan(g(m.tilt)),oe=ie>ae?ae/ie:1,se=A(te.x*oe,re,te.z*oe),ce=-ct(t.yaw,.03)*g(m.yaw);this.spin+=(ce-this.spin)*(1-Math.exp(-d/.12));let N=st(e.rotation,p(se),this.spin,l.levelGain,g(l.levelRate)),ue=Math.max(u(se,C(e.rotation)),0)*c.mass,P=Math.max(e.voltage/Se(c),.5),de=ue/(4*nt(c)),F=h(j.y/c.zeroThrustAirspeed,-.1,.5);return{throttle:h((F+Math.sqrt(F*F+4*de))/2/P,0,1),rates:N}}},pt=1998;function mt(e,{rcRate:t,superRate:n,expo:r}){let i=h(e,-1,1),a=Math.abs(i),o=i*a**3*r+i*(1-r),s=t>2?t+14.54*(t-2):t,c=1/h(1-a*n,.01,1);return h(200*s*o*c,-1998,pt)}var ht=class{step;maxFrame;accumulator=0;constructor(e,t){this.step=1/e,this.maxFrame=t}advance(e){this.accumulator+=h(e,0,this.maxFrame);let t=Math.floor(this.accumulator/this.step+1e-6);return this.accumulator=Math.max(this.accumulator-t*this.step,0),{steps:t,alpha:h(this.accumulator/this.step,0,1)}}},gt=()=>({rcRate:1,superRate:.7,expo:0}),_t=.13,vt=.12,r=class{state;phase=`Disarmed`;throttle=0;throttleLimit=1;throttleLatched=!1;flightTime=0;crashClock=0;boundary=0;onCrash=null;onImpact=null;onReset=null;config;settings;world;spawn;home;hold=new ft;downTime=0;bounds;environment={groundDistance:null,grounded:!1,infiniteBattery:!1};stepper=new ht(F.STEP_HZ,F.MAX_FRAME_TIME);previous;alpha=1;rearm=!0;constructor(e,t,n,r,i=null){this.config=e,this.settings=t,this.world=n,this.bounds=i,this.home=r,this.spawn=this.standing(),this.state=tt(this.spawn.position,this.spawn.rotation,e),this.previous=this.spawn}fit(e){this.config=e,this.spawn=this.standing(),this.phase=`Disarmed`,this.reset()}enter(e,t,n,r){this.world=e,this.home=t,this.bounds=n,this.fit(r)}standing(){let e=this.config.collisionRadius+F.CONTACT_SKIN;return{position:s(this.home.position,A(0,1,0),e),rotation:this.home.rotation}}get grounded(){return this.environment.grounded}arm(e){if(this.phase!==`Disarmed`)return`NOT READY`;if(this.state.charge<=0)return`BATTERY EMPTY`;if(this.config.camera)return e.throttle>vt?`THROTTLE HIGH`:(this.phase=`Armed`,this.throttleLatched=!0,null);let t=this.settings.throttleMode;return t!==`HoverCenter`&&lt(e.throttle,t,0)>fe.ARM_THROTTLE_MAX?`THROTTLE HIGH`:(this.phase=`Armed`,this.throttleLatched=t===`HoverCenter`,null)}disarm(){this.phase===`Armed`?this.phase=`Disarmed`:this.phase===`Crashed`&&(this.rearm=!1)}reset(){let e=this.phase===`Armed`||this.phase===`Crashed`&&this.rearm;this.state=tt(this.spawn.position,this.spawn.rotation,this.config),this.previous=this.spawn,this.phase=e?`Armed`:`Disarmed`,this.rearm=!0,this.throttleLatched=!0,this.throttle=0,this.flightTime=0,this.crashClock=0,this.downTime=0,this.boundary=0,this.environment.grounded=!1,this.onReset?.()}update(e,t){let{steps:n,alpha:r}=this.stepper.advance(e);for(let e=0;e<n;e++)this.previous={position:this.state.position,rotation:this.state.rotation},this.substep(t,this.stepper.step);this.alpha=r,this.boundary=this.bounds?function(e,t){if(e.y<t.floor)return 1;let n=Math.max(Math.abs(e.x)-t.start,Math.abs(e.z)-t.start,e.y-t.ceiling,0);return Math.min(n/t.fade,1)}(this.state.position,this.bounds):0,(this.crashClock>=F.CRASH_RESPAWN_DELAY||this.boundary>=1)&&this.reset()}view(){return{position:m(this.previous.position,this.state.position,this.alpha),rotation:T(this.previous.rotation,this.state.rotation,this.alpha)}}get lag(){return(1-this.alpha)*this.stepper.step}speed(){return f(this.state.velocity)}altitude(){return this.state.position.y-this.spawn.position.y}setpoint(e){let{rates:t,flightMode:n}=this.settings,r=-g(mt(e.yaw,t.yaw));return n===`Angle`?function(e,t,n,r,a,s,c){let l=w(e),u=A(l.x,0,l.z);if(f(u)<.2){let t=o(C(e),-Math.sign(l.y));u=A(t.x,0,t.z)}let m=f(u)>1e-4?p(u):A(0,0,-1),h=d(m,P),g=Math.hypot(t,n),_=g>1?1/g:1,v=Math.min(g,1)*a,y=v>1e-6?p(i(o(h,t*_),o(m,n*_))):ue;return st(e,i(o(P,Math.cos(v)),o(y,Math.sin(v))),r,s,c)}(this.state.rotation,e.roll,e.pitch,r,g(fe.ANGLE_MAX_TILT),fe.ANGLE_GAIN,g(fe.ANGLE_MAX_RATE)):A(-g(mt(e.pitch,t.pitch)),r,-g(mt(e.roll,t.roll)))}impact(e,t=A(0,0,0)){this.state.velocity=s(this.state.velocity,t,-1);let n=function(e,t,n){let r=-u(e.velocity,t);if(r<=0)return 0;let a=r>F.RESTING_SPEED?F.RESTITUTION:0,c=s(e.velocity,t,r),p=f(c),m=Math.min(F.FRICTION*r*(1+a),p),h=p>1e-6?o(c,-m/p):ue;if(e.velocity=s(i(c,h),t,r*a),r>F.RESTING_SPEED&&m>0){let r=o(h,n.mass*F.IMPACT_SPIN),a=l(d(S(e.rotation,o(t,-n.collisionRadius)),S(e.rotation,r)),n.inertia),s=f(a);s>F.MAX_IMPACT_SPIN&&(a=o(a,F.MAX_IMPACT_SPIN/s)),e.angularVelocity=i(e.angularVelocity,a)}return r}(this.state,e,this.config);this.state.velocity=s(this.state.velocity,t,1),n>0&&this.onImpact?.(n),n>this.config.crashSpeed&&this.phase!==`Crashed`&&(this.rearm=this.phase===`Armed`,this.phase=`Crashed`,this.crashClock=0,function(e,t,n){let r=s(e.velocity,t,-u(e.velocity,t)),i=o(p(f(r)>.3?d(t,r):(e=>x(e,A(1,0,0)))(e.rotation)),h(n,F.TUMBLE_MIN_SPIN,F.TUMBLE_MAX_SPIN));e.angularVelocity=S(e.rotation,s(i,w(e.rotation),F.TUMBLE_MIN_SPIN*.4))}(this.state,e,n),this.onCrash?.(n))}move(e){let t=this.state,n=this.config.collisionRadius,r=F.CONTACT_SKIN,i=e,a=null;for(let e=0;e<F.MAX_SLIDES;e++){let e=f(t.velocity),c=e*i;if(c<1e-7)break;let l=o(t.velocity,1/e),u=this.world.sweep(t.position,l,c+r,n);if(!u){t.position=s(t.position,l,c);break}let d=h(u.distance-r,0,c);t.position=s(t.position,l,d),i-=d/e;let p=u.gap-(u.distance-d)*(l.x*u.normal.x+l.y*u.normal.y+l.z*u.normal.z);p<r&&(t.position=s(t.position,u.normal,r-p)),u.normal.y>=F.GROUND_NORMAL_Y&&(a=u.normal),this.impact(u.normal)}return a}byHand(e){let{state:t,settings:n}=this,r=rt(this.config),i=n.throttleMode===`HoverCenter`,a=lt(e.throttle,n.throttleMode,r,this.throttleLimit);if(this.throttleLatched&&(!i||a>r+fe.THROTTLE_LATCH_MARGIN?this.throttleLatched=!1:a=0),n.flightMode===`Angle`&&i&&!this.throttleLatched){let n=1-Math.min(Math.abs(e.throttle)/fe.ANGLE_BRAKE_ZONE,1);n>0&&C(t.rotation).y>.3&&(a=at(a,r,t.velocity.y,fe.ANGLE_CLIMB_BRAKE*n,this.config.gravity))}return{throttle:a,rates:this.setpoint(e)}}byAutopilot(e,t){let{state:n,config:r,settings:i}=this;if(this.throttleLatched&&(this.phase!==`Armed`||e.throttle<=vt))return this.hold.begin(n),{throttle:0,rates:A(0,0,0)};this.throttleLatched=!1,this.downTime=this.environment.grounded&&e.throttle<-.8?this.downTime+t:0,this.downTime>.8&&this.disarm();let a=this.world.sweep(n.position,A(0,-1,0),5,0),o=a?Math.max(a.distance-r.collisionRadius,0):null;return this.hold.update(n,e,i.sport,o,r,r.camera,t)}seized(e,t){let{state:n}=this;this.phase!==`Crashed`&&(this.rearm=this.phase===`Armed`,this.phase=`Crashed`,this.crashClock=_t,this.onCrash?.(0)),n.position=e.position,n.rotation=e.rotation,n.velocity=A(0,0,0),n.angularVelocity=A(0,0,0),this.environment.grounded=!1,e.shaking||(this.crashClock+=t)}substep(e,t){let{state:n,environment:r,settings:p}=this;r.infiniteBattery=p.infiniteBattery;let m=this.config.camera?this.byAutopilot(e,t):this.byHand(e);this.throttle=this.phase===`Armed`?m.throttle:0;let g=this.world.sweep(n.position,o(C(n.rotation),-1),1,0);r.groundDistance=g?g.distance:null,function(e,t,n,r,u){let p=nt(r),m=S(e.rotation,e.velocity),g=e.angularVelocity,b=t.armed&&e.charge>0,C=ue;if(b){let o=a(t.rates,g);if(n.grounded)e.integral=ue;else{let t=(e,t)=>h(e+(Math.abs(t)<Ee?t*u:0),-.35,et),n=e.integral;e.integral=A(t(n.x,o.x),t(n.y,o.y),t(n.z,o.z))}C=c(a(i(c(o,r.rateP),c(e.integral,r.rateI)),c(e.angularAcceleration,r.rateD)),r.inertia)}else e.integral=ue;let w=Math.min(e.voltage/Se(r),L),T=b?function(e,t,n,r){let i=4*e.motorOffset,a=4*e.yawTorquePerThrust,o=[0,0,0,0],s=1/0,c=-1/0;for(let e=0;e<4;e++){let t=(-Ce[e]*n.x/i+I[e]*n.z/i+we[e]*n.y/a)/r;o[e]=t,s=Math.min(s,t),c=Math.max(c,t)}let l=c-s,u=l>1?1/l:1;s*=u,c*=u;let d=Math.max(Math.min(t,1-c),-s);for(let e=0;e<4;e++)o[e]=h(d+o[e]*u,0,1);return o}(r,t.throttle*t.throttle,C,p):null,E=0,D=0;for(let t=0;t<4;t++){let n=T?Math.max(Math.sqrt(T[t]),r.idleRpmFraction)*w:0,i=e.motors[t],a=n>i?r.motorTauUp:r.motorTauDown;i+=(n-i)*(1-Math.exp(-u/a)),e.motors[t]=i,E+=i/4,D+=i*i*i/4}let k=function(e,t){let n=-e.y;if(n<=1.5)return 0;let r=h((n-1.5)/5,0,1),i=Math.hypot(e.x,e.z);return r*h(t*2,0,1)/(1+(i/5)**2)}(m,E);e.propwash=k;let j=e.time,ee=1,M=ue;k>0&&(ee=1+r.propwashThrust*k*O(j*17,3.7)*2,M=o(A(O(j*23,11.3),O(j*13,27.1)*.3,O(j*21,41.9)),2*k*r.propwashTorque));let te=function(e,t){if(t===null)return 1;let n=e.groundEffectRadius/(4*Math.max(t,.02));return Math.min(1/Math.max(1-n*n,.01),e.groundEffectMaxGain)}(r,n.groundDistance)*ee,ne=m.y/r.zeroThrustAirspeed,re=0,ie=0,ae=0,oe=0;for(let t=0;t<4;t++){let n=e.motors[t],i=p*Math.max(Math.min(n*n-n*ne,n*n*1.15),0)*te;re+=i,ie-=Ce[t]*r.motorOffset*i,oe+=I[t]*r.motorOffset*i,ae+=we[t]*r.yawTorquePerThrust*i}let se=ot(r,m,E),ce=o(x(e.rotation,A(se.x,se.y+re,se.z)),1/r.mass);e.velocity=s(e.velocity,A(ce.x,ce.y-le*r.gravity,ce.z),u);let N=l(a(s(i(A(ie,ae,oe),M),g,-r.angularDrag),d(g,c(r.inertia,g))),r.inertia);e.angularAcceleration=N,g=s(g,N,u),e.angularVelocity=g;let P=f(g);P>1e-6&&(e.rotation=v(_(e.rotation,y(o(g,1/P),P*u))));let de=0;b&&(de=r.fullThrottleCurrent*D+r.avionicsCurrent,n.infiniteBattery||(e.charge=Math.max(e.charge-function(e,t,n){return t*n/(e.capacityMah*3.6)}(r,de,u),0))),e.current=de,e.voltage=xe(r,e.charge,de),e.time+=u}(n,{armed:this.phase===`Armed`,throttle:this.throttle,rates:m.rates},r,this.config,t),this.world.advance(t,n,this.phase!==`Crashed`);let b=this.world.grip();if(b){this.seized(b,t);return}let w=this.world.shove(n.position,this.config.collisionRadius);w&&(n.position=s(n.position,w.normal,w.depth+F.CONTACT_SKIN),this.impact(w.normal,w.velocity));let T=this.move(t);r.grounded=T!==null,T&&this.phase===`Crashed`?n.angularVelocity=o(n.angularVelocity,Math.exp(-F.TUMBLE_GROUND_DAMPING*t)):T&&this.throttle<rt(this.config)*.8&&f(n.velocity)<1.5&&function(e,t,n){let r=C(e.rotation),i=d(r,t),a=f(i);if(a>1e-4){let s=Math.atan2(a,u(r,t))*(1-Math.exp(-F.GROUND_LEVEL_RATE*n));e.rotation=v(_(y(o(i,1/a),s),e.rotation))}e.angularVelocity=o(e.angularVelocity,Math.exp(-F.GROUND_ANGULAR_DAMPING*n))}(n,T,t),this.phase===`Armed`?(this.flightTime+=t,n.charge<=0&&(this.phase=`Disarmed`)):this.phase===`Crashed`&&(this.crashClock+=t)}},bt=A(0,1.6,0),xt=.1,St=.95,Ct=class{noise=0;strength=1;loss=0;due=0;time=0;update(e,t,n,r,o,s){this.time+=e,this.due-=e;let c=i(r,bt),l=a(t,c),d=f(l);this.due<=0&&(this.due=xt,this.loss=function(e,t,n){let r=e.solidBetween(t,n);return Math.min(Math.min(r/.2,1)*2+r*.6,8)}(s,c,t));let p=d>.5?u(n,l)/d:0,m=function(e,t,n){return h(e*10**(t/20)/n,0,1)**1.4}(d,this.loss+4*p**6,o),g=1-Math.exp(-9*e);this.strength+=(1-m-this.strength)*g;let _=h(m*(1+.55*(.6*O((t.x+t.z*.7+t.y)*1.3+500,31)+.4*O(this.time*2.3,32))),0,St);this.noise+=(_-this.noise)*g}},wt=85,Tt=13;function Et(e,t,n,r){let i=n;for(let n=0;n<t;n++){i^=e[n];for(let e=0;e<8;e++)i=i&1?i>>1^r:i>>1}return i}var en=e=>Et(e,3,119,140),tn=(e,t)=>Et(e,t,13970,33800);function nn(e,t,n,r=[],i=10){let a=Tt+r.length,o=new Uint8Array(a);o.set([wt,a,4,0,i,e,235,52,64,t,n,...r]),o[3]=en(o);let s=tn(o,a-2);return o[a-2]=s&255,o[a-1]=s>>8,o}var rn=[6,14],an=e=>nn(e,6,1),on=e=>nn(e,6,36,[1]),sn=class{held=new Uint8Array;feed(e){let t=new Uint8Array(this.held.length+e.length);t.set(this.held),t.set(e,this.held.length);let n=[],r=0;for(;r<t.length;){if(t[r]!==wt){r++;continue}if(t.length-r<4)break;let e=t[r+1]|(t[r+2]&3)<<8,i=t.subarray(r);if(e<Tt||en(i)!==t[r+3]){r++;continue}if(i.length<e)break;let a=t.slice(r,r+e);tn(a,e-2)===(a[e-2]|a[e-1]<<8)?(n.push({sender:a[4],set:a[9],id:a[10],bytes:a}),r+=e):r++}return this.held=t.slice(r),n}};function cn(e){return e.set!==6||e.id!==1||e.bytes.length!==38?null:[13,16,19,22,25].map(t=>{let n=e.bytes[t]|e.bytes[t+1]<<8;return Math.min(Math.max((n-1024)/660,-1),1)})}var ln=11427,un=`DJI remote`,dn=10,fn=700,pn=2500,mn=2e4,hn=e=>new Promise(t=>setTimeout(t,e)),gn=class{status=``;axes=null;heard=0;busy=!1;plugged=!1;serial=navigator.serial;constructor(){this.resume(),this.serial?.addEventListener(`connect`,()=>{this.plugged=!0,this.resume()})}get supported(){return this.serial!==void 0}pad(){if(!this.axes||performance.now()-this.heard>500)return null;let e=this.axes[4],t=[e<-.9,e>.9].map(e=>({pressed:e,value:Number(e)}));return{id:un,index:100,connected:!0,mapping:``,axes:this.axes,buttons:t}}async connect(){if(!this.serial||this.busy)return;let e;try{e=await this.serial.requestPort({filters:[{usbVendorId:ln}]})}catch{this.status=`Nothing was chosen. If the list was empty, check the cable and that the remote is on.`;return}await this.listen([e])}async resume(){if(this.busy)return;this.plugged=!1;let e=await this.serial?.getPorts().catch(()=>[])??[];await this.listen(e.filter(e=>e.getInfo().usbVendorId===ln))}async listen(e){if(!this.busy&&e.length){this.busy=!0;try{for(let t of e)if(await this.follow(t))break}finally{this.busy=!1}this.plugged&&await this.resume()}}async follow(e){let t=!1;for(this.status=`Connecting to the remote...`;;){try{if(await this.stream(e))t=!0;else if(!t)return this.status=`It opened but did not answer. Connect again and pick the other DJI entry in the list.`,!1}catch(e){if(!t)return console.warn(`DJI remote:`,e),this.status=`Could not open it. Close DJI Assistant if it is running, then unplug the remote and try again.`,!1}if(this.plugged||performance.now()-this.heard>mn)return this.status=`The remote was disconnected. Check that it is still on and the cable is tight.`,!0;this.status=`The remote went quiet. Trying again...`,await hn(300)}}async stream(e){await e.open({baudRate:115200,bufferSize:16384});let t=e.readable.getReader(),n=e.writable.getWriter(),r=new sn,i=performance.now(),a=!1,o=i,s=setInterval(()=>{let e=performance.now(),r=a?this.heard:i;if(e-r>pn)return void t.cancel().catch(()=>{});if(e-r>fn&&e-o>fn){o=e;for(let e of rn)n.write(on(e)).catch(()=>{})}for(let e of rn)n.write(an(e)).catch(()=>{})},dn);try{for(await n.write(on(rn[0]));;){let{value:e,done:n}=await t.read();if(n)break;for(let t of r.feed(e)){let e=cn(t);e&&(a=!0,this.status=`Connected.`,this.axes=e,this.heard=performance.now())}}}catch(e){if(!a)throw e}finally{clearInterval(s),this.axes=null,t.releaseLock(),n.releaseLock(),await e.close().catch(()=>{})}return a}},_n=[`throttle`,`yaw`,`pitch`,`roll`],vn=[`arm`,`mode`,`reset`],yn=(e,t=!1)=>({axis:e,inverted:t,min:-1,center:0,max:1}),bn=e=>({kind:`push`,source:`button`,index:e,on:!0}),xn=class{held=0;feed(e,t){let n=e.throttle<-.75&&e.pitch<-.75&&Math.abs(e.yaw)>.75&&Math.abs(e.roll)>.75,r=this.held;return this.held=n?r+t:0,r<.5&&this.held>=.5}},Sn=()=>({version:1,axes:{throttle:null,yaw:null,pitch:null,roll:null},switches:{arm:null,mode:null,reset:null},throttleMode:`Full`,deadzone:.01}),Cn=e=>_n.every(t=>e.axes[t]!==null);function wn(e,t,n){let r=t.axes[n],i=r?e.axes[r.axis]:void 0;return!r||i===void 0||!Number.isFinite(i)?n===`throttle`&&t.throttleMode===`Full`?-1:0:function(e,t,n){let{min:r,max:i}=t,a=n?(r+i)/2:t.center,o=e>=a?i-a:a-r,s=h((e-a)/Math.max(o,.05),-1,1);return t.inverted?-s:s}(i,r,n===`throttle`&&t.throttleMode===`Full`)}function Tn(e,t){if(t.source===`button`)return(e.buttons[t.index]??!t.on)===t.on;let n=e.axes[t.index];return n!==void 0&&Math.abs(n-t.on)<Math.abs(n-t.off)-.001}var En=class{last=null;read(e,t,n=!1){if(!t)return this.last=null,null;let r=Tn(e,t),i=this.last;return this.last=r,t.kind===`push`?r&&i===!1?`flip`:null:i===null?n?r?`on`:`off`:null:r===i?null:r?`on`:`off`}forget(){this.last=null}get state(){return this.last}},er=e=>typeof e==`number`&&Number.isFinite(e),tr=e=>er(e)&&Number.isInteger(e)&&e>=0&&e<256,nr=e=>typeof e==`object`&&e?e:{},rr=`fpv.controller.`,ir=`fpv.lastController`;function ar(e){try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}}function or(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}function sr(e){return e.replace(/\s*\((standard gamepad|vendor).*$/i,``).replace(/^[0-9a-f]{1,4}-[0-9a-f]{1,4}-/i,``).trim()||e}var cr=class{current=null;dji=new gn;profile=Sn();profiles=new Map;wanted;constructor(){let e=ar(ir);this.wanted=typeof e==`string`?e:null}list(){let e=navigator.getGamepads().filter(e=>e!==null&&e.connected),t=this.dji.pad();return t?[...e,t]:e}poll(){let e=this.list(),t=this.current,n=t&&e.find(e=>e.index===t.index&&e.id===t.id),r=n||e.find(e=>e.id===this.wanted)||e[0]||null;return this.current=r,r&&!n&&(this.profile=this.profileFor(r)),{raw:r&&{axes:r.axes,buttons:r.buttons.map(e=>e.pressed||e.value>.5)},lost:t!==null&&!n,found:r!==null&&!n}}choose(e){this.current=e,this.profile=this.profileFor(e),this.wanted=e.id,or(ir,e.id)}store(){return this.current?(this.wanted=this.current.id,or(ir,this.current.id),or(rr+this.current.id,this.profile)):!1}forget(){if(this.current){this.profiles.delete(this.current.id);try{localStorage.removeItem(rr+this.current.id)}catch{}this.profile=this.profileFor(this.current)}}profileFor(e){let t=this.profiles.get(e.id);return t||(t=function(e){let t=nr(e);if(t.version!==1)return null;let n=Sn(),r=nr(t.axes);for(let e of _n){let t=nr(r[e]);tr(t.axis)&&er(t.min)&&er(t.center)&&er(t.max)&&t.min<t.max&&(n.axes[e]={axis:t.axis,inverted:t.inverted===!0,min:t.min,center:t.center,max:t.max})}let i=nr(t.switches);for(let e of vn){let t=nr(i[e]);!tr(t.index)||t.kind!==`switch`&&t.kind!==`push`||(t.source===`button`&&typeof t.on==`boolean`?n.switches[e]={kind:t.kind,source:`button`,index:t.index,on:t.on}:t.source===`axis`&&er(t.on)&&er(t.off)&&(n.switches[e]={kind:t.kind,source:`axis`,index:t.index,on:t.on,off:t.off}))}return(t.throttleMode===`Full`||t.throttleMode===`HoverCenter`||t.throttleMode===`UpperHalf`)&&(n.throttleMode=t.throttleMode),er(t.deadzone)&&(n.deadzone=h(t.deadzone,0,.3)),n}(ar(rr+e.id))??(e.id===`DJI remote`?{version:1,axes:{throttle:yn(2),yaw:yn(3),pitch:yn(1),roll:yn(0)},switches:{arm:null,mode:bn(1),reset:bn(0)},throttleMode:`HoverCenter`,deadzone:.03}:e.mapping===`standard`?{version:1,axes:{throttle:yn(1,!0),yaw:yn(0),pitch:yn(3,!0),roll:yn(2)},switches:{arm:bn(3),mode:bn(2),reset:bn(1)},throttleMode:`HoverCenter`,deadzone:.06}:Sn()),this.profiles.set(e.id,t)),t}},lr=new Set([`KeyQ`,`KeyE`,`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),ur=class{sticks={roll:0,pitch:0,yaw:0,throttle:0};touched=!1;camera=0;down=new Set;constructor(e){e.addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||e.altKey||dr(e.target)||!lr.has(e.code)||(this.down.add(e.code),e.preventDefault())}),e.addEventListener(`keyup`,e=>this.down.delete(e.code)),e.addEventListener(`blur`,()=>this.down.clear())}sample(e){let t=(e,t)=>Number(this.down.has(e))-Number(this.down.has(t)),n=this.sticks,r=(t,n)=>ut(t,n*fe.KEY_MAX_DEFLECTION,(n===0?fe.KEY_RELEASE:fe.KEY_ATTACK)*e),i=t(`ArrowRight`,`ArrowLeft`),a=t(`ArrowUp`,`ArrowDown`),o=t(`KeyD`,`KeyA`),s=t(`KeyW`,`KeyS`);n.roll=r(n.roll,i),n.pitch=r(n.pitch,a),n.yaw=r(n.yaw,o);let c=s>0&&n.throttle>=0;return n.throttle=ut(n.throttle,s,(c?fe.KEY_THROTTLE_ATTACK:fe.KEY_THROTTLE_RELEASE)*e),this.camera=t(`KeyE`,`KeyQ`),this.touched=i!==0||a!==0||o!==0||s!==0,n}};function dr(e){return e instanceof HTMLInputElement||e instanceof HTMLSelectElement}var fr=class{source=`keyboard`;arm=new En;mode=new En;reset=new En;corners=new xn;last=null;devices;keyboard;constructor(e,t){this.devices=e,this.keyboard=t}resync(){this.arm.forget(),this.mode.forget(),this.reset.forget(),this.last=null}sample(e){let{raw:t,lost:n,found:r}=this.devices.poll(),i=this.keyboard.sample(e),a=this.devices.profile;(n||r)&&this.resync();let o={sticks:i,throttleMode:`HoverCenter`,source:`keyboard`,arm:null,mode:null,reset:!1,corners:!1,dial:null,lost:n&&this.source===`controller`,needsSetup:t!==null&&!Cn(a)};if(!t||!Cn(a))return this.source=`keyboard`,o;let s=function(e,t){let n=n=>{let r=n===`throttle`&&t.throttleMode===`Full`?0:t.deadzone;return ct(wn(e,t,n),r)};return{throttle:n(`throttle`),yaw:n(`yaw`),pitch:n(`pitch`),roll:n(`roll`)}}(t,a),c=this.last,l=c===null||Object.keys(s).some(e=>Math.abs(s[e]-c[e])>.15);return l&&(this.last=s),o.arm=this.arm.read(t,a.switches.arm),o.mode=this.mode.read(t,a.switches.mode,!0),o.reset=[`on`,`flip`].includes(this.reset.read(t,a.switches.reset)??``),this.keyboard.touched?this.source=`keyboard`:(l||o.arm||o.reset)&&(this.source=`controller`),this.source===`controller`&&(o.source=`controller`,o.sticks=s,o.throttleMode=a.throttleMode,o.corners=this.corners.feed(s,e),this.devices.current?.id===`DJI remote`&&(o.dial=t.axes[4])),o}armSwitchOff(){return this.devices.profile.switches.arm?.kind===`switch`&&this.arm.state===!1}},pr={arm:{name:`Arming`,usual:`ARMED`},disarm:{name:`Disarmed`,usual:`DISARMED`},crash:{name:`Crashing`,usual:`NO SIGNAL`},caught:{name:`Dog grabs you`,usual:`THE DOG GOT YOU`},back:{name:`Back after a crash`,usual:``},trick:{name:`Trick landed`,usual:`NICE!`},best:{name:`New best lap`,usual:`BEST`},wrongWay:{name:`Wrong way`,usual:`WRONG WAY`},edge:{name:`Edge of the map`,usual:`TURN BACK`},low:{name:`Low battery`,usual:`LOW BATTERY`},empty:{name:`Battery empty`,usual:`BATTERY EMPTY`}},mr=Object.keys(pr);function hr(e){let t=typeof e==`object`&&e?e:{};return Object.fromEntries(mr.map(e=>[e,(e=>typeof e==`string`?[...e].slice(0,40).join(``):``)(t[e])]))}var gr=(e,t)=>e[t].trim()||pr[t].usual,_r={size:[.08,.35],spread:[0,1],lift:[0,.3],dot:[.06,.3],trail:[0,1.5],opacity:[.2,1],fill:[0,1]},vr=Object.keys(_r),yr=()=>({show:!0,size:.16,spread:0,lift:.03,dot:.13,trail:.4,opacity:.9,fill:.35,shape:`square`,cross:!0,mode:2,dotColour:`#f08a24`,frameColour:`#f2efe8`}),br=.1,xr=.05,Sr=26,Cr=2,wr=.66,Tr=11,Er=Math.SQRT2,ei=1.25,ti=class{nx;nz;x0;z0;height;closest;cost;from;stamp;done;sides;search=0;constructor(e,t,n){this.nx=Math.round(2*t.x/br),this.nz=Math.round(2*t.z/br),this.x0=-t.x,this.z0=-t.z;let r=this.nx*this.nz,i=this.nx;this.sides=[1,-1,i,-i,i+1,i-1,1-i,-i-1],this.done=new Int32Array(r);let a=new Int32Array(r);for(let t of e)this.fill(a,t);this.height=new Float32Array(r).fill(NaN);for(let e=Cr;e<this.nz-Cr;e++)for(let t=Cr;t<this.nx-Cr;t++){let n=0;for(let r=-2;r<=Cr;r++)for(let i=-2;i<=Cr;i++)i*i+r*r<=5&&(n|=a[(e+r)*this.nx+t+i]);this.height[e*this.nx+t]=ni(n)}this.cost=new Float32Array(r),this.from=new Int32Array(r),this.stamp=new Int32Array(r),this.closest=this.spread(this.cell(n.x,n.z))}fill(e,t){let{center:n}=t,r=oe(t);if(n.y+r.y<2*xr||n.y-r.y>Sr*xr)return;let i=Math.max(Math.floor((n.y-r.y)/xr),0),a=Math.min(Math.ceil((n.y+r.y)/xr),25),o={x:0,y:0,z:0};for(let s=Math.max(Math.floor((n.z-r.z-.04-this.z0)/br),0);s<=Math.min((n.z+r.z+.04-this.z0)/br,this.nz-1);s++)for(let c=Math.max(Math.floor((n.x-r.x-.04-this.x0)/br),0);c<=Math.min((n.x+r.x+.04-this.x0)/br,this.nx-1);c++){o.x=this.x0+(c+.5)*br,o.z=this.z0+(s+.5)*br;for(let l=i;l<=a;l++)o.y=(l+.5)*xr,ie(t,o)<(l*xr<n.y+r.y-xr?.04:0)&&(e[s*this.nx+c]|=1<<l)}}spread(e){let t=new Int32Array(this.height.length).fill(-1);t[e]=e;let n=[e];for(let e=0;e<n.length;e++)for(let r=0;r<8;r++){let i=n[e]+this.sides[r];this.stride(n[e],r)===1/0||t[i]>=0||(t[i]=i,n.push(i))}for(let e=0;e<t.length;e++)t[e]<0&&(this.height[e]=NaN);for(let e=0;e<n.length;e++){let[r,i]=[n[e]%this.nx,Math.floor(n[e]/this.nx)];for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){if(r+a<0||i+o<0||r+a>=this.nx||i+o>=this.nz)continue;let s=(i+o)*this.nx+r+a;t[s]>=0||(t[s]=t[n[e]],n.push(s))}}return t}cell(e,t){let n=Math.min(Math.max(Math.floor((e-this.x0)/br),0),this.nx-1);return Math.min(Math.max(Math.floor((t-this.z0)/br),0),this.nz-1)*this.nx+n}middle(e){return{x:this.x0+(e%this.nx+.5)*br,z:this.z0+(Math.floor(e/this.nx)+.5)*br}}stride(e,t){let n=Math.abs(this.height[e+this.sides[t]]-this.height[e]);return n<=wr?(t<4?1:Er)+n*12:1/0}ground(e,t){return this.height[this.cell(e,t)]}open(e,t,n){return this.ground(e,t)-n<=wr}near(e,t){return this.middle(this.closest[this.cell(e,t)])}straight(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/.05),r=this.ground(e.x,e.z);for(let i=1;i<=n;i++)if(!(Math.abs(this.ground(e.x+(t.x-e.x)*i/n,e.z+(t.z-e.z)*i/n)-r)<.06))return!1;return!0}way(e,t){let[n,r]=[this.cell(e.x,e.z),this.cell(t.x,t.z)],[i,a]=[r%this.nx,Math.floor(r/this.nx)],o=e=>{let[t,n]=[Math.abs(e%this.nx-i),Math.abs(Math.floor(e/this.nx)-a)];return ei*(Math.max(t,n)+(Er-1)*Math.min(t,n))};this.search++,this.stamp[n]=this.search,this.cost[n]=0,this.from[n]=-1;let s=new ri;for(s.push(n,o(n));s.size;){let e=s.pop();if(e===r)break;if(this.done[e]!==this.search){this.done[e]=this.search;for(let t=0;t<8;t++){let n=e+this.sides[t],r=this.cost[e]+this.stride(e,t);r===1/0||this.stamp[n]===this.search&&this.cost[n]<=r+1e-6||(this.stamp[n]=this.search,this.cost[n]=r,this.from[n]=e,s.push(n,r+o(n)))}}}if(this.stamp[r]!==this.search)return[];let c=[];for(let e=r;e!==n;e=this.from[e])c.push(this.middle(e));return c.reverse()}};function ni(e){let t=(t,n)=>!(e&(1<<n)-1<<t);if(t(2,Tr))return 0;for(let n=2;n<=wr/xr;n++)if(e&1<<n-1&&t(n,Tr))return n*xr;return NaN}var ri=class{items=[];keys=[];get size(){return this.items.length}push(e,t){let{items:n,keys:r}=this,i=n.length;for(n.push(e),r.push(t);i>0;){let e=i-1>>1;if(r[e]<=t)break;n[i]=n[e],r[i]=r[e],i=e}n[i]=e,r[i]=t}pop(){let{items:e,keys:t}=this,n=e[0],r=e.pop(),i=t.pop(),a=e.length;if(a){let n=0;for(;;){let r=2*n+1;if(r>=a||(r+1<a&&t[r+1]<t[r]&&r++,t[r]>=i))break;e[n]=e[r],t[n]=t[r],n=r}e[n]=r,t[n]=i}return n}},ii={puppy:{name:`Puppy`,note:`Slow, clumsy and easy to fool.`,run:2.1,turn:4.5,reach:1.25,lunge:.9,windUp:.45,rest:1.6,aim:.3,temper:.06},good:{name:`Good dog`,note:`Quick, and jumps chest high.`,run:3.3,turn:7,reach:1.6,lunge:1.3,windUp:.32,rest:1,aim:.65,temper:.12},crazy:{name:`Crazy dog`,note:`Faster than you think, and jumps over your head.`,run:4.8,turn:10,reach:2,lunge:1.8,windUp:.2,rest:.55,aim:.9,temper:.22}},ai=9.81,oi={ahead:.3,up:.54},si={ahead:.21,up:.05},ci=oi.up+si.up,li=.56,ui=.17,di=.08,fi=2.5,pi=2.2,mi=1.5,hi=e=>A(-Math.sin(e),0,-Math.cos(e)),gi=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),_i=class{level=`good`;mood=`wait`;survived=0;dodged=0;over=!1;events=[];at;yaw;speed=0;going=A(0,0,0);offset=A(0,0,0);moodTime=0;cooldown=0;temper=0;stride=0;crouch=0;pitch=0;hunting=!1;begun=null;to=null;planned=0;nextBark=0;before;plan;start;blocked;random=E(7);constructor(e,t,n){this.plan=e,this.start=t,this.blocked=n,this.at=A(t.x,0,t.z),this.yaw=t.yaw,this.before=this.pose()}get chasing(){return this.hunting&&!this.over}get floor(){return this.plan.ground(this.at.x,this.at.z)}restart(){this.at=A(this.start.x,0,this.start.z),this.yaw=this.start.yaw,this.speed=this.temper=this.cooldown=this.survived=this.dodged=this.crouch=this.pitch=0,this.going=this.offset=A(0,0,0),this.hunting=this.over=!1,this.begun=null,this.to=null,this.planned=0,this.set(`wait`),this.before=this.pose()}set(e){this.mood=e,this.moodTime=0}neck(){let e=hi(this.yaw);return A(this.at.x+e.x*oi.ahead,this.at.y+oi.up-.2*this.crouch,this.at.z+e.z*oi.ahead)}rest(){let e=this.neck(),t=hi(this.yaw+this.shaking());return A(e.x+t.x*si.ahead,e.y+si.up,e.z+t.z*si.ahead)}shaking(){if(this.mood!==`caught`)return 0;let e=this.moodTime;return .6*Math.sin(e*24)*h(Math.sin(e*3.4)*2.5,0,1)}pose(){let e=this.rest(),t=A(e.x+this.offset.x,e.y+this.offset.y,e.z+this.offset.z);return{at:this.at,yaw:this.yaw,pitch:this.pitch,mouth:t,neck:this.neck(),stride:this.stride,pace:this.speed,crouch:this.crouch}}seen(e){let[t,n]=[this.before,this.pose()],r=(t,n)=>n+(t-n)*e,i=(e,t)=>A(r(e.x,t.x),r(e.y,t.y),r(e.z,t.z));return{at:i(t.at,n.at),mouth:i(t.mouth,n.mouth),neck:i(t.neck,n.neck),yaw:n.yaw-gi(t.yaw,n.yaw)*e,pitch:r(t.pitch,n.pitch),stride:r(t.stride,n.stride),pace:n.pace,crouch:r(t.crouch,n.crouch)}}hold(){if(this.mood!==`caught`)return null;let{mouth:e}=this.pose(),t=this.yaw+this.shaking(),n=hi(t),r=_(y(P,t+Math.PI),y(A(1,0,0),-.35));return{position:A(e.x+n.x*.1,e.y+.055,e.z+n.z*.1),rotation:r,shaking:this.moodTime<pi}}solids(){if(this.mood===`leap`||this.mood===`caught`)return[];let{x:e,y:t,z:n}=this.at,r=hi(this.yaw);return[{shape:{kind:`box`,center:A(e,t+.38,n),rotation:y(P,this.yaw),half:A(.11,.12,.27)},velocity:A(r.x*this.speed,0,r.z*this.speed)}]}advance(e,t,n){this.before=this.pose(),this.moodTime+=e,this.cooldown-=e,this.planned-=e,this.nextBark-=e;let{position:r}=t;if(this.begun??=r,!this.hunting){n&&(r.y>.35||f(a(r,this.begun))>.6)&&(this.hunting=!0,this.nextBark=0);return}if(this.over||(n?this.survived+=e:this.over=!0),this.mood===`caught`){this.fall(e),this.offset=A(this.offset.x*.98,this.offset.y*.98,this.offset.z*.98),this.pitch*=.98;return}if(this.mood===`wait`){this.nextBark<=0&&this.bark(mi*2),this.face(r,e,.5),this.moodTime>mi&&this.survived>mi&&this.set(`chase`);return}let i=ii[this.level];this.mood===`chase`?this.run(e,t,n,i):this.mood===`crouch`?(this.speed*=Math.exp(-e*12),this.fall(e),this.crouch=Math.min(this.moodTime/(i.windUp*.7),1),this.face(r,e,i.turn),this.moodTime>=i.windUp&&this.jump(t,i)):this.mood===`leap`?(this.crouch=0,this.fly(e),this.mood!==`leap`&&(this.dodged+=+!!n,this.cooldown=i.rest*(.8+.5*this.random()),this.events.push(`miss`))):(this.fall(e),this.moodTime>.22&&this.set(`chase`)),this.mood!==`leap`&&(this.pitch*=Math.exp(-e*14),this.mood===`land`?this.crouch=Math.max(.6-this.moodTime*4,0):this.mood===`chase`&&(this.crouch*=Math.exp(-e*14))),this.snap(e,r,n)}bark(e){this.events.push(`bark`),this.nextBark=e*(.6+.8*this.random())}face(e,t,n){let r=gi(this.yaw,Math.atan2(this.at.x-e.x,this.at.z-e.z));return this.yaw+=h(r,-n*t,n*t),Math.abs(r)}run(e,{position:t},n,r){let i=this.plan.near(t.x,t.z),a=this.rest(),o=Math.hypot(t.x-a.x,t.z-a.z),s=t.y-this.at.y;n&&s>r.reach&&o<1.6&&(this.temper=Math.min(this.temper+r.temper*e,fi-r.reach));let c=Math.min(r.reach+this.temper,fi);this.planned<=0&&(this.planned=.06,this.to=this.head(i));let{to:l}=this,u=l===null,d=u&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<.25?0:this.face(l??t,e,r.turn),f=r.run*h(Math.cos(d)*1.4-.2,.04,1);if(u){let e=hi(this.yaw),n=(t.x-a.x)*e.x+(t.z-a.z)*e.z;f=n>0?Math.min(f,n*4):Math.max(n*4,-1.2)}this.speed+=h(f-this.speed,-16*e,9*e),this.walk(e),n&&this.cooldown<=0&&o<r.lunge&&s<c+ui&&s>ci+.12&&Math.abs(gi(this.yaw,Math.atan2(this.at.x-t.x,this.at.z-t.z)))<.6&&!this.blocked(A(this.at.x,t.y,this.at.z),t)&&(this.set(`crouch`),this.events.push(`leap`)),n&&this.nextBark<=0&&o<4&&this.bark(s>c?.9:2.2)}head(e){let{plan:t,at:n}=this;if(t.straight(n,e))return null;let r=t.way(t.near(n.x,n.z),e);if(!r.length)return null;let i=Math.min(r.length-1,40);for(;i>1&&!t.straight(n,r[i]);)i--;return r[Math.max(i,Math.min(1,r.length-1))]}walk(e){let t=hi(this.yaw);this.shift(t.x*this.speed*e,t.z*this.speed*e,this.at.y),this.stride+=this.speed*e,this.fall(e)}shift(e,t,n){let{plan:r}=this,{x:i,z:a}=this.at;r.open(i+e,a+t,n)?(i+=e,a+=t):r.open(i+e,a,n)?i+=e:r.open(i,a+t,n)&&(a+=t),this.at=A(i,this.at.y,a)}fall(e){let t=this.plan.ground(this.at.x,this.at.z),{y:n}=this.at;return n>t+1e-6?(this.going=A(0,this.going.y-ai*e,0),n=Math.max(n+this.going.y*e,t)):(n=Math.min(n+3.2*e,t),this.going=A(0,0,0)),this.at=A(this.at.x,n,this.at.z),n<=t}jump({position:e,velocity:t},n){let r=this.rest(),i=h(n.aim+(this.random()-.5)*.7,0,1.1),a=Math.min(n.reach+this.temper,fi)-ci,o=.4,s=0;for(let n=0;n<3;n++)s=h(e.y+t.y*o*i-this.at.y-ci+.03,.12,a),o=Math.sqrt(2*s/ai);let c=(e.x+t.x*o*i-r.x)/o,l=(e.z+t.z*o*i-r.z)/o,u=Math.min(1,n.run*1.6/Math.max(Math.hypot(c,l),1e-6));this.going=A(c*u,ai*o,l*u),this.temper*=.5,this.set(`leap`)}fly(e){let{x:t,y:n,z:r}=this.going;this.at=A(this.at.x,this.at.y+n*e,this.at.z),this.shift(t*e,r*e,this.at.y-li),this.going=A(t,n-ai*e,r),this.pitch+=(h(n*.2,-.5,.8)-this.pitch)*Math.min(e*12,1);let i=this.plan.ground(this.at.x,this.at.z);this.going.y<0&&this.at.y<=i&&(this.at=A(this.at.x,Math.min(this.at.y+.05,i),this.at.z),this.speed=Math.min(Math.hypot(t,r),ii[this.level].run)*.4,this.going=A(0,0,0),this.set(`land`))}snap(e,t,n){let r=this.rest(),i=a(t,r),o=f(i),s=hi(this.yaw),c=i.x*s.x+i.z*s.z>-.1,l=o<.9&&c?Math.min(ui/Math.max(o,1e-6),1):0,u=1-Math.exp(-e*16);this.offset=A(this.offset.x+(i.x*l-this.offset.x)*u,this.offset.y+(i.y*l-this.offset.y)*u,this.offset.z+(i.z*l-this.offset.z)*u),!n||this.over||o>.25||f(a(t,A(r.x+this.offset.x,r.y+this.offset.y,r.z+this.offset.z)))>di||this.blocked(this.neck(),t)||(this.over=!0,this.speed=0,this.events.push(`grab`),this.set(`caught`))}},R=class{out;origin;turn;constructor(e,t,n,r=0,i=0){this.out=e,this.origin=A(t,i,n),this.turn=y(P,g(r))}at(e){return i(this.origin,x(this.turn,e))}box(e,t,n,r=yt){this.out.push({look:e,shape:{kind:`box`,center:this.at(n),rotation:_(this.turn,r),half:o(t,.5)}})}post(e,t,n,r,i=yt,a=t){this.out.push({look:e,shape:{kind:`cone`,center:this.at(r),rotation:_(this.turn,i),bottom:t,top:a,halfHeight:n/2}})}ball(e,t,n){this.out.push({look:e,shape:{kind:`sphere`,center:this.at(n),radius:t}})}hoop(e,t,n,r,i=yt){this.out.push({look:e,shape:{kind:`hoop`,center:this.at(r),rotation:_(this.turn,i),radius:t,tube:n}})}wall(e,t,n,r,a,o,s,c,l=.16){let u=y(P,g(o)),d=(n,o,s,c)=>{if(o-n<.01||c-s<.01)return;let l=A((n+o-t)/2,(s+c)/2,0);this.box(e,A(o-n,c-s,r),i(a,x(u,l)),u)};if(c){let e=(e,o,s,l,d)=>{let[f,p,m]=[Math.max(e,0),Math.min(o,t),Math.min(l,n)];p-f<.02||m-s<.02||this.box(c,A(p-f,m-s,r+2*d),i(a,x(u,A((f+p-t)/2,(s+m)/2,0))),u)};for(let{x:t,y:r,w:i,h:a}of s)if(!(r+a>n-.05)){e(t-l*1.6,t+i+l*1.6,r+a,r+a+l*1.5,.05),r>.05&&e(t-l*1.4,t+i+l*1.4,r-l*.7,r,.09);for(let[n,o]of[[t-l,t],[t+i,t+i+l]])e(n,o,r,r+a,.035)}}let f=0;for(let e of[...s].sort((e,t)=>e.x-t.x))d(f,e.x,0,n),d(e.x,e.x+e.w,0,e.y),d(e.x,e.x+e.w,e.y+e.h,n),f=e.x+e.w;d(f,t,0,n)}},vi={oakA:{tall:4.53,off:[-.12,-.5],trunk:[[0,0,0,.1],[.16,1.2,.15,.085],[.2,2,.4,.075],[.15,3,.8,.05]],crown:[[-.21,3.75,1.06,.55],[.2,3.55,2.05,.62],[.75,2.75,-.55,.62],[.7,3,.9,.52],[-.5,3.4,.1,.46],[.18,3.7,-.15,.55]]},oakB:{tall:3.39,off:[-.05,-.8],trunk:[[0,0,0,.24],[-.05,.8,.28,.16],[0,1.7,.8,.1]],crown:[[-.8,2.15,1.85,.56],[.95,2.4,1.7,.6],[.65,2.1,.1,.62],[-.8,2,.8,.5],[.02,2.3,1.4,.5],[-.36,2.4,-.15,.58]]}},yi=(e,t)=>{for(let n=t;n<e.length;n++)e[n].plant=`part`};function bi(e,t,n,r){let[i,o]=[A(t[0]*r,t[1]*r,t[2]*r),A(n[0]*r,n[1]*r,n[2]*r)],s=p(a(o,i)),c=d(P,s),l=f(c)<1e-6?yt:y(p(c),Math.acos(Math.min(s.y,1)));e.post(`bark`,t[3]*r,f(a(o,i)),m(i,o,.5),l,n[3]*r)}function xi(e,t,n,r,i,a,o){let s=e.length,c=vi[t];if(c){let l=o/c.tall,u=new R(e,n,r,a,i),d=([e,t,n,r])=>[e+c.off[0],t,n+c.off[1],r];for(let e=0;e<c.trunk.length-1;e++)bi(u,d(c.trunk[e]),d(c.trunk[e+1]),l);for(let e of c.crown.map(d))u.ball(`leaves`,e[3]*l,A(e[0]*l,e[1]*l,e[2]*l));let f=a*Math.PI/180,[p,m]=[c.off[0]*l,c.off[1]*l];yi(e,s),e[s].plant={kind:t,x:n+p*Math.cos(f)+m*Math.sin(f),y:i,z:r-p*Math.sin(f)+m*Math.cos(f),turn:a,size:l};return}let l=new R(e,n,r,a,i);if(t===`giant`){let c=o/30.8;l.post(`bark`,1.02*c,o*.9,A(0,o*.45,0),yt,.3*c),l.post(`bark`,1.5*c,1.3,A(0,.65,0),yt,1.1*c);for(let[e,t]of[[.46,3.7],[.59,3.2],[.72,2.4],[.86,1.5]])l.post(`pine`,t*c,o*.14,A(0,o*e,0),yt,t*.45*c);yi(e,s),e[s].plant={kind:t,x:n,y:i,z:r,turn:a,size:c};return}let u={firA:8.74,firB:7.68,firC:5.75}[t]??8,d={firA:2.3,firB:1.95,firC:2}[t]??2,f=o/u;l.post(`bark`,.11*f,o*.5,A(0,o*.25,0),yt,.06*f);for(let[e,t,n,r]of[[.27,.14,.86,.5],[.52,.14,.66,.3],[.78,.17,.42,.04]])l.post(`pine`,n*d*f,o*t*2,A(0,o*e,0),yt,r*d*f);yi(e,s),e[s].plant={kind:t,x:n,y:i,z:r,turn:a,size:f}}var Si=.05,Ci={position:A(0,Si,0),rotation:yt},wi={start:210,fade:45,ceiling:160,floor:-5},Ti={x:62,z:-8,radius:13},Ei=A(1,0,0),ea=A(0,0,1),ta=[{x:-95,z:-120,radius:70,height:9},{x:95,z:-135,radius:80,height:12},{x:-120,z:55,radius:90,height:8},{x:105,z:95,radius:75,height:10}];function na(e,t){let n=0;for(let r of ta){let i=Math.hypot(e-r.x,t-r.z);i<r.radius&&(n=Math.max(n,r.height-r.radius+Math.sqrt(r.radius**2-i**2)))}return n}function ra(e,t,n,r,a,o,s,c=12.2){let l=y(P,g(o)),u=(t,o,s)=>e.box(t,o,i(A(n,r,a),x(l,s)),l),[d,f]=[1.22,c/2];for(let e of[-1,1]){for(let n of[-1,1]){u(t,A(.14,2.56,.14),A(e*(d-.05),1.3,n*(f-.05)));for(let t of[.08,2.52])u(`steel`,A(.18,.16,.2),A(e*(d-.055),t,n*(f-.06)))}for(let n of[.08,2.53])u(t,A(.1,.12,c-.3),A(e*(d-.025),n,0))}if(s){u(t,A(.05,2.4,.04),A(0,1.3,f+.015));for(let e of[-.95,-.4,.4,.95])u(`steel`,A(.035,2.45,.035),A(e,1.3,f+.04)),u(`steel`,A(.3,.04,.03),A(e+.12,1.05,f+.06))}}function ia(e,t,n,r,i,a=na(t,n)){let o=r()*360,s=.75+r()*.6,c=r();i?xi(e,c<.45?`firA`:c<.8?`firB`:`firC`,t,n,a-.08,o,(c<.8?9.2:6.6)*s):xi(e,c<.6?`oakA`:`oakB`,t,n,a-.06,o,(c<.6?7.4:6.4)*s)}var aa=(e,t,n)=>{let r=h((n-e)/(t-e),0,1);return r*r*(3-2*r)};function oa(e,t){let n=Math.max(...[[0,0,.6,3.2],[-42,-44,9.5,14],[48,-74,3.4,6],[38,-30,6,10],[-20,-20,1,5],[-14,-108,.5,3],[0,-78,.5,1]].map(([n,r,i,a])=>1-aa(i,a,Math.hypot(e-n,t-r)))),r=Math.abs(e-2.2*Math.sin(t/13));t<2&&t>-84&&(n=Math.max(n,.62*(1-aa(.4,1.6,r))));let i=Math.hypot(e-Ti.x,t-Ti.z)-Ti.radius;return Math.max(n,1-aa(.2,1.8,i))}var sa=.014,ca=y(A(0,0,1),Math.PI/2),la=y(A(1,0,0),Math.PI/2),ua=class{pieces=[];gates=[];site=new R(this.pieces,0,0);ceiling;constructor(e){this.ceiling=e}gate(e,t,n,r){for(let t of this.pieces.slice(e))t.look===`led`&&(t.gate=this.gates.length);this.gates.push({center:t,forward:n,radius:r})}led(e,t,n,r=yt,i=sa){this.site.post(`led`,i,t,n,r),this.pieces[this.pieces.length-1].glow=e}ring(e,t,n,r,i=!0,a=`z`){let o=this.pieces.length,s=n.y?la:y(P,Math.atan2(n.x,n.z));this.site.hoop(`led`,r,.018000000000000002,t,s),this.pieces[o].glow=e;let{x:c,y:l,z:u}=t,d=this.ceiling-l;if(n.y)for(let e of[-1,1]){let t=e*(r+.02);this.site.post(`steel`,.006,d,A(c+(a===`x`?t:0),l+d/2,u+(a===`z`?t:0)))}else if(l>1.6){let e=d-r;this.site.post(`steel`,.008,e,A(c,this.ceiling-e/2,u))}else{let e=l-r;this.site.post(`steel`,.012,e,A(c,e/2,u)),this.site.post(`steel`,.13,.02,A(c,.01,u))}i&&this.gate(o,t,n,r)}square(e,t,n,r,i,a=!0,o=sa){let s=this.pieces.length,c=n.x?A(0,0,r):A(r,0,0),{x:l,y:u,z:d}=t;for(let t of[-1,1])this.led(e,i*2,A(l+c.x*t,u,d+c.z*t),yt,o),this.led(e,r*2,A(l,u+i*t,d),n.x?la:ca,o);a&&this.gate(s,t,n,Math.hypot(r,i))}lit(e,t,n){this.site.box(`steel`,t,n);for(let r of[-1,1])for(let i of[-1,1])this.led(e,t.y,A(n.x+r*t.x/2,n.y,n.z+i*t.z/2))}},da=`#dfeef2`,fa=`#fbfaf5`,pa=`#c89a63`,ma=`#7a5136`,ha=`#e2bd86`,ga=`#b9bec3`,z=`#1d1e21`,_a=`#f3f3f0`,B=class{site;out;constructor(e,t,n,r=0,i=0){this.out=e,this.site=new R(e,t,n,r,i)}paint(e){this.out[this.out.length-1].paint=e}box(e,t,n,r,i,a,o,s,c=yt){return this.site.box(e,A(n,r,i),A(a,o+r/2,s),c),this.paint(t),this}round(e,t,n,r,i,a,o,s=n,c=yt){return this.site.post(e,n,r,A(i,a+r/2,o),c,s),this.paint(t),this}ball(e,t,n,r,i,a){return this.site.ball(e,n,A(r,i,a)),this.paint(t),this}legs(e,t,n,r,i,a=.05){for(let o of[-1,1])for(let s of[-1,1])this.box(e,t,a,i,a,o*(n/2-a),0,s*(r/2-a));return this}},va=y(A(1,0,0),Math.PI/2);function ya(e,t,n,r,i){return e.legs(`wood`,t,n,r,i-.04,.06).box(`wood`,t,n,.04,r,0,i-.04,0)}function ba(e,t,n,r,i=ma){let a=new B(e,t,n,r);a.legs(`wood`,i,.42,.42,.44,.035).box(`wood`,i,.44,.03,.44,0,.44,0);for(let e of[-1,1])a.box(`wood`,i,.035,.45,.03,e*.19,.47,-.2);a.box(`wood`,i,.42,.16,.025,0,.76,-.2)}function xa(e,t,n,r,i=0){let a=new B(e,t,n,0,i);a.round(`plain`,`#b5603f`,.13*r,.26*r,0,0,0,.17*r).round(`wood`,`#5d4a35`,.018*r,.5*r,0,.24*r,0);for(let[e,t,n,i]of[[0,.85,0,.2],[.13,.68,.06,.15],[-.12,.7,.08,.16],[.02,.66,-.14,.15]])a.ball(`fabric`,`#4f7d45`,i*r,e*r,t*r,n*r)}function Sa(e,t,n,r,i,a,o){let s=new B(e,t,n,r);for(let e of[-1,1])s.box(`wood`,o,.03,a,.3,e*(i/2-.015),0,0);s.box(`wood`,o,i,a,.02,0,0,-.15+.01);let c=Math.round(a/.38),l=[`#9c3b32`,`#2f5d62`,`#d9a441`,`#40516b`,`#7a8f5a`,`#c9bfae`,`#6b3f5c`];for(let e=0;e<=c;e++){let t=e*(a-.03)/c;if(s.box(`wood`,o,i-.06,.03,.27999999999999997,0,t,0),e===c)break;let n=-i/2+.08;for(let r=0;n<i/2-.16;r++){let i=.07+(e*5+r*3)%4*.025;(e*3+r)%5!=4&&s.box(`plain`,l[(e*2+r)%l.length],i,.2+(e+r*2)%4*.03,.17,n+i/2,t+.03,-.02),n+=i+.012}}}var Ca={x:24,z:15,height:16},[wa,Ta]=[4.4,8.8],Ea={position:A(-.5,.02,7.6),rotation:yt},eo={start:27,fade:2,ceiling:20,floor:-1},to={x0:17,x1:20.5,z0:3,z1:7},no=(e,t,n,r,i)=>[{x0:e,x1:t,z0:n,z1:to.z0,y:i},{x0:e,x1:t,z0:to.z1,z1:r,y:i},{x0:e,x1:to.x0,z0:to.z0,z1:to.z1,y:i},{x0:to.x1,x1:t,z0:to.z0,z1:to.z1,y:i}],ro=[{x0:-24,x1:-15,z0:-9,z1:15,y:wa},{x0:-15,x1:14,z0:10,z1:15,y:wa},...no(14,24,-9,15,wa),{x0:-24,x1:-17,z0:2,z1:15,y:Ta},{x0:-17,x1:6,z0:12.5,z1:15,y:Ta},{x0:6,x1:15.5,z0:10.5,z1:15,y:Ta},...no(15.5,24,-7,15,Ta)],io=[],ao=`#4a5157`,oo=`#3e4a56`,so=`#dcc096`,co=`#e8e6e0`,lo=`#66717b`,uo=`#3f8f8c`,fo=`#d9694b`,po=`#dba63a`,mo=[`#e2382f`,`#1f6fd0`,`#f0c01f`,`#27a35a`,`#f27a1a`,`#8a45b5`,`#ef6fa5`,`#1c1d20`,`#fafafa`,`#19b3b0`],ho=E(77),go=e=>e[Math.floor(ho()*e.length)],_o=e=>y(A(1,0,0),e);function vo(e,t,n,r,i,a,o,s){let c=new B(e,t,n,r,i);o.slice(1).forEach(([e,r],i)=>{let[l,u]=o[i],d=typeof s.color==`string`?s.color:s.color[i%s.color.length],f=Math.hypot(e-l,r-u),p=Math.atan2(r-u,e-l),[m,h]=[Math.cos(p),Math.sin(p)],g=(e,t)=>[l+m*e-h*t,u+h*e+m*t],[_,v]=g(f/2,-.05);c.box(`wood`,d,a,f,.1,0,_-f/2,v,_o(p));let y=Math.max(1,Math.ceil(Math.abs(r-u)/.09));for(let t=0;t<y;t++){let[n,i]=[t/y,(t+1)/y],o=Math.min(u+(r-u)*n,u+(r-u)*i)-.025;o>.03&&c.box(`wood`,d,a,(e-l)*(i-n),o,0,l+(e-l)*n,o/2)}let b=a*f;for(let e=Math.round(b*(s.volumes??.06));e>0;e--){let e=.25+ho()*.35;if(f<e*2.4)continue;let[t,n]=g(e+ho()*(f-2*e),.09);c.round(`wood`,go([z,_a,so,uo,po]),e,.2,(ho()-.5)*(a-2*e),t-.1,n,e*.35,_o(Math.PI/2+p))}for(let e=Math.round(b*(s.holds??1.9));e>0;e--){let e=(ho()-.5)*(a-.4),r=s.palette??mo,i=r[(Math.floor((e+a/2)/.55)*3+Math.round(t+n)+100)%r.length],o=.05+ho()*ho()*.14;if(ho()<.75){let[t,n]=g(.1+ho()*(f-.2),o*.25);c.ball(`plain`,i,o,e,t,n)}else{let[t,n]=g(.1+ho()*(f-.2),.03);c.box(`plain`,i,o*3,o*1.1,.09,e,t-o*.55,n,_o(p))}}})}function yo(e,t,n,r,i,a,o,s,c){vo(e,t,n,r,i,a,o,c),vo(e,t,n,r+180,i,a,s,c)}function bo(e,t,n,r,i,a=0,o=oo,s=.3){new B(e,0,0,0,a).box(`fabric`,o,n-t,s,i-r,(t+n)/2,0,(r+i)/2)}var xo=[[{at:-10,wide:7,low:.5,high:3.6},{at:.5,wide:6,low:.5,high:3.6},{at:9,wide:5,low:.02,high:3.2,door:!0}],[{at:-9,wide:8,low:5.1,high:7.9},{at:9.5,wide:5,low:5.1,high:7.9}],[-19,-11,-3,5,13].map(e=>({at:e,wide:6,low:10,high:14}))],So=[[],[],[{at:-4.5,wide:7,low:10,high:14},{at:8.5,wide:7,low:10,high:14}]];function Co(e,t,n,r,i,a){let o=Math.hypot(r-t,i-n),s=Math.abs(r-t)>Math.abs(i-n),c=new B(e,(t+r)/2,(n+i)/2,0,a),l=Math.max(1,Math.round(o/1.6));for(let e=0;e<=l;e++){let t=(e/l-.5)*(o-.05);c.box(`plain`,ao,.05,1.05,.05,s?t:0,0,s?0:t)}for(let e of[.2,.42,.64,.86])c.round(`plain`,ga,.009,o,0,e-o/2,0,.009,s?ca:la);c.box(`wood`,pa,s?o:.07,.05,s?.07:o,0,1.05,0)}function wo(e,t,n,r,i,a,o,s){let c=new B(e,t,n,r,i),l=Math.round(a/.18);for(let e=1;e<l;e++)c.box(`wood`,pa,s,.05,.29,0,e*a/l-.05,-(e-.5)*o/l);let u=Math.hypot(a,o),d=-Math.atan2(o,a);for(let e of[-1,1]){c.box(`plain`,ao,.05,u,.26,e*(s/2+.025),a/2-.12-u/2,-o/2,_o(d)),c.box(`wood`,pa,.05,u,.06,e*(s/2+.025),a/2+.95-u/2,-o/2,_o(d));for(let t=0;t<=5;t++)c.box(`plain`,ao,.035,.98,.035,e*(s/2+.025),t/5*a,-t/5*o*.985-.05)}}function To(e,t,n,r,i=0,a=1.8){new B(e,t,n,r,i).legs(`plain`,z,a-.1,.36,.42,.05).box(`wood`,ha,a,.05,.4,0,.42,0)}function Eo(e,t,n,r,i,a){let o=new B(e,t,n,r,i);o.box(`fabric`,a,2,.42,.85,0,0,0).box(`fabric`,a,2,.42,.2,0,.42,-.33);for(let e of[-1,1])o.box(`fabric`,a,.2,.6,.85,e*1.05,0,0)}function es(e,t,n,r,i){for(let a of[-1,1])e.box(`fabric`,i,.08,.07,.24,t+a*.055,n,r)}function ts(e,t,n,r=0){new B(e,t,n,0,r).round(`fabric`,go([fo,uo,po,`#40516b`]),.13,.26,0,0,0,.15).round(`plain`,_a,.12,.02,0,.25,0)}var ns=[];(function(e){let t=new B(e,0,0),{x:n,z:r,height:i}=Ca;t.box(`plain`,`#b9b8b3`,2*n+.6,.2,2*r+.6,0,-.2,0),t.box(`plain`,`#d6d8d8`,2*n+.6,.2,2*r+.6,0,i,0);let a=[0,wa,Ta,i],o=(n,r,i,o,s)=>s.forEach((s,c)=>{let l=e.length,u=o?i:r;t.site.wall(`plain`,n,a[c+1]-a[c],.3,A(r,a[c],i),o,s.map(e=>({x:e.at-e.wide/2-u+n/2,y:e.low-a[c],w:e.wide,h:e.high-e.low})));for(let t of e.slice(l))t.paint=`#ece8df`;for(let t of s){let n=o?new B(e,r,t.at,90):new B(e,t.at,i),a=t.high-t.low;n.box(`glass`,da,t.wide,a,.03,0,t.low,0);let s=Math.round(t.wide/1.5);for(let e=0;e<=s;e++)n.box(`plain`,ao,.07,a,.12,(e/s-.5)*(t.wide-.07),t.low,0);for(let e of[t.low,t.high-.07])n.box(`plain`,ao,t.wide,.07,.12,0,e,0);t.door&&n.box(`plain`,ao,t.wide,.07,.12,0,2.3,0),io.push({at:o?A(r+.5,t.low+a/2,t.at):A(t.at,t.low+a/2,i-.5),power:.16*t.wide*a,soft:5,day:!0})}});o(2*n+.6,0,r+.15,0,xo),o(2*n+.6,0,-r-.15,0,[[],[],[]]),o(2*r,-n-.15,0,-90,So),o(2*r,n+.15,0,-90,[[],[],[]]);let[s,c]=[14.4,15.85];for(let e of[-20,-12,-4,4,12,20]){for(let n of[s,c])t.box(`plain`,ao,.16,.14,2*r,e,n-.07,0);for(let n=0;n<10;n++){let[i,a]=[-r+n*2*r/10,-r+(n+1)*2*r/10],o=c-s,l=Math.hypot(a-i,o),u=Math.atan2(a-i,o)*(n<5?1:-1);t.box(`plain`,ao,.08,l,.08,e,(s+c)/2-l/2,(i+a)/2,_o(u)),n&&t.box(`plain`,ao,.08,o,.08,e,s,i)}}t.round(`plain`,`#c3c8ca`,.42,44,0,-8.8,7.4,.42,ca);for(let e=-20;e<=20;e+=8)t.box(`plain`,ao,.03,.75,.03,e,13.6,7.4);for(let e=-18;e<=18;e+=6)t.box(`plain`,`#8d9496`,.6,.06,.3,e,12.75,7.4);let l=(e,n,r,i,a,o,s)=>{t.box(`plain`,z,i+.06,.06,a+.06,e,n,r).box(`lamp`,`#fff6e6`,i,.02,a,e,n-.02,r),io.push({at:A(e,n-.1,r),power:o,soft:s})};for(let e of[-16,-8,0,8,16])for(let n of[-10,-3.4,3.4,10]){l(e,13.9,n,1.4,.4,11,22);for(let r of[-1,1])t.box(`plain`,z,.012,2,.012,e+r*.6,13.96,n)}for(let e of[wa,Ta]){let t=e-.3-.07,n=[];for(let e of[-6.8,-2.6,1,5,9,13])n.push([-19.5,e],[22.2,e]);for(let e of[-6.4,-2,1.4,9,13])n.push([17,e]);for(let e of[-12.5,-7.5,-3,2.5,7.5,12])n.push([e,13.7]);for(let[r,i]of n)ro.some(t=>t.y===e&&r>t.x0+.3&&r<t.x1-.3&&i>t.z0+.7&&i<t.z1-.7)&&l(r,t,i,.25,1.2,1.5,.8)}})(ns),function(e){let t=new B(e,0,0);for(let e of ro){let n=e.x1-e.x0,r=e.z1-e.z0;t.box(`plain`,`#cfcdc6`,n,.27,r,(e.x0+e.x1)/2,e.y-.3,(e.z0+e.z1)/2),t.box(`boards`,e.y===Ta?`#c9a878`:`#a9a59c`,n,.03,r,(e.x0+e.x1)/2,e.y-.03,(e.z0+e.z1)/2)}let n=t=>{let{x0:n,x1:r,z0:i,z1:a}=to;Co(e,n,i,r,i,t),Co(e,n,a,r,a,t),Co(e,n,i,n,a,t),Co(e,r,i,r,a,t)};Co(e,-24,-8.95,-15,-8.95,wa),Co(e,-15.05,-9,-15.05,10,wa),Co(e,-13.4,10.05,14,10.05,wa),Co(e,14.05,-9,14.05,10,wa),Co(e,14,-8.95,24,-8.95,wa),n(wa),Co(e,-24,2.05,-17,2.05,Ta),Co(e,-17.05,2,-17.05,12.5,Ta),Co(e,-17,12.55,6,12.55,Ta),Co(e,6,10.55,15.5,10.55,Ta),Co(e,15.55,-7,15.55,10.5,Ta),Co(e,15.5,-6.95,24,-6.95,Ta),n(Ta),wo(e,-14.2,2,180,0,wa,8,1.4),wo(e,-2,11.75,-90,wa,Ta-wa,8,1.3);let r=(e,n,r,i)=>t.round(`plain`,ao,.13,i-r,e,r,n);for(let e of[-8.6,-2.5,3.6])r(-15.4,e,0,wa-.3);for(let e of[-8.6,-2.5,1.5,8.5])r(14.4,e,0,wa-.3);for(let e of[-10,-3.5,3,9.5])r(e,10.4,0,wa-.3);for(let e of[2.4,7.4])r(-17.4,e,wa,Ta-.3);for(let e of[-15,-8.5,3])r(e,12.9,wa,Ta-.3);for(let e of[8.5,14])r(e,10.9,wa,Ta-.3);for(let e of[-6.6,-1.5,8.5])r(15.9,e,wa,Ta-.3)}(ns),function(e){bo(e,-24,24,-15,-10.2,0,`#4b5a62`,.05);let t=(t,n,r,i,a={})=>vo(e,(t+n)/2,-15,0,0,n-t,r,{color:i,...a});t(-24,-19,[[0,1.7],[5,.9],[13.6,.6]],[lo,co]),t(-19,-14,[[0,.4],[3,.5],[9,3.2],[11,3.4],[13.6,2.6]],[co,co,uo,co]),t(-14,-9.5,[[0,.6],[5.6,.6],[6.4,2.2],[9.5,2.6],[13.6,2.2]],[so,so,fo,so]),t(-9.5,-4.6,[[0,1],[4,1.5],[8,1.1],[13.6,2.4]],[co,lo,co]),t(-4.6,0,[[0,.3],[2,.3],[10.5,4.2],[12,4.2],[13.6,3.4]],[lo,lo,po,lo]),t(0,4.4,[[0,.5],[7,.5],[13.6,.8]],[so,co]),t(10.8,15.2,[[0,.4],[7,1.2],[13.6,.9]],[co,uo]),t(15.2,20,[[0,.6],[4,1.2],[6,1.2],[10,2.8],[13.6,2.9]],[lo,lo,fo,co]),t(20,24,[[0,1.4],[6,.8],[13.6,1]],[so,co]),vo(e,7.6,-15,0,0,6,[[0,.25],[15,1.56]],{color:`#9ba1a5`,holds:0,volumes:0});let n=new B(e,7.6,-15),r=[-.5,.35,-.2,.6,.1,-.6,.3,-.35,.5,-.1];for(let e of[-1,1]){for(let t=0;t<20;t++){let i=1.3+t*.66;n.round(`plain`,`#d8261f`,.17,.09,e*1.5+r[t%10],i-.045,.25+i*1.31/15+.03,.1,_o(Math.PI/2+.087))}n.box(`plain`,z,.5,.25,.12,e*1.5,14.4,1.6).box(`lamp`,`#48d060`,.38,.13,.01,e*1.5,14.46,1.665)}n.box(`plain`,_a,.05,15,.02,0,0,.92,_o(.087));let i=(t,n,r)=>{let i=new B(e,t,-15+n);i.box(`plain`,ga,.3,.06,.3,0,13.45,-.1);for(let e of[-1,1])i.round(`plain`,r,.007,13.3,e*.05,.1,0);i.round(`fabric`,r,.2,.07,.1,.05,.1,.15)};i(-22.5,1.3,`#2f7fb8`),i(-17.6,3.65,`#c8452e`),i(-11.8,2.85,`#3f9a5a`),i(-7.9,2.6,`#8a45b5`),i(-2.3,4.45,`#e0a020`),i(17.6,3.1,`#2f7fb8`);let a=(t,n,r)=>{let i=new B(e,t,-15);i.box(`plain`,`#2b3138`,.34,.42,.26,0,13.1,r+.13).box(`plain`,po,.022,11.9,.004,0,1.2,r+.16),i.box(`fabric`,`#1f5fae`,1.5,1.35,.03,0,.05,n+.42,_o(-.5))};a(1.2,.5,.8),a(3.3,.5,.8),a(12,.4,1.3),a(14.2,.4,1.3),a(22,1.4,1.2)}(ns),function(e){let t=[[0,.7],[2.5,.8],[5,1.35],[7.6,1],[10.6,1.25]],n=[[0,1.2],[3.6,.75],[6.6,.9],[8.4,1.35],[10.6,.95]];yo(e,-4.6,-1.4,0,0,2.2,t,n,{color:[lo,co,fo,co]}),yo(e,3.6,-1.4,0,0,2.2,n,t,{color:[co,lo,uo,co]}),yo(e,-.5,-1.4,0,0,6,[[8.2,.7],[9.2,1.15],[10.6,1]],[[8.2,.8],[9.4,1.2],[10.6,.9]],{color:[fo,co]});let r=new B(e,-.5,-1.4);for(let e of[-1,1])r.box(`wood`,lo,.5,2.6,1.3,e*2.35,6.2,0,y(A(0,0,1),e*.785));for(let[t,n]of[[-4.2,`#c8452e`],[4,`#3f9a5a`]])for(let r of[-1,1])new B(e,t,.15).round(`plain`,n,.007,10.4,r*.05,.1,0);bo(e,-13.2,-5.4,.8,8.8);let[i,a]=[4.8,[[.3,1.5],[2.3,1.95],[4.2,1.5]]],o=[[.3,2],[1.8,1.8],[4.2,1.2]];yo(e,-10.9,i,0,0,1.8,a,o,{color:[so,uo],holds:2}),yo(e,-7.2,i,0,0,1.8,o,a,{color:[uo,so],holds:2}),yo(e,-9.05,i,0,0,1.9,[[2.5,1.7],[4.2,1.35]],[[2.5,1.75],[4.2,1.2]],{color:po,holds:2});let s=new B(e,-6.2,i,90);for(let e of[-1,1])s.round(`plain`,ga,.02,4.6,e*.22,.3,0);for(let e=.6;e<4.3;e+=.3)s.round(`plain`,ga,.015,.44,0,e-.22,0,.015,ca);bo(e,5.6,12.6,1,7.4);let c=[[.3,.3],[2.4,.42],[4.4,.25]];for(let t of[8.2,10])yo(e,t,4.2,90,0,3.6,c,c,{color:[fo,co],holds:1.6,volumes:0});bo(e,6.4,13,-8.6,-2.4);let l=new B(e,9.7,-5.5);l.round(`wood`,lo,.75,1.5,0,.3,0,.7).round(`wood`,co,.7,1.4,0,1.8,0,2.05).round(`wood`,po,2.05,.6,0,3.2,0,1.75);for(let e=0;e<44;e++){let[t,n]=[ho()*Math.PI*2,ho()],r=.7+1.35*n+.02;l.ball(`plain`,mo[e%4],.06+ho()*.07,Math.sin(t)*r,1.8+1.4*n,Math.cos(t)*r)}let u=new B(e,-8,-5.6);u.round(`plain`,ao,.05,2,0,12.4,0).round(`plain`,z,.2,.3,0,12.2,0);for(let e=0;e<6;e++){let t=e*Math.PI/3;u.box(`plain`,`#d3d7d8`,1.8,.03,.2,Math.cos(t)*1.1,12.3,Math.sin(t)*1.1,y(P,-t))}}(ns),function(e){bo(e,-24,-16,-8.8,1.8),vo(e,-24,-3.5,90,0,10.6,[[.3,.5],[1.2,.5],[3.3,2.4],[4.1,2.5]],{color:[lo,fo,co],holds:2.2});let t=new B(e,0,0),n=e.length;t.site.wall(`plain`,9,wa-.3,.2,A(-19.5,0,2),0,[{x:4.6,y:0,w:2.4,h:2.7}]);for(let t of e.slice(n))t.paint=uo;for(let t=0;t<14;t++){let n=new B(e,-23.72,3.2+t*.6,90);for(let e of[.1,1.05])n.box(`plain`,t%3?`#8fa4ad`:uo,.57,.92,.5,0,e,0).ball(`plain`,z,.02,.2,e+.5,.26)}for(let t of[4.6,7.6,10.4])To(e,-21.2,t,90);es(new B(e,-20.7,4.9),0,0,0,`#d9694b`),new B(e,-21.2,7.4).ball(`fabric`,`#40516b`,.17,0,.62,0).box(`fabric`,`#27a35a`,.3,.06,.25,0,.47,.5);let r=new B(e,-12.3,14.2);r.box(`wood`,ma,3.4,1.05,.7,0,0,-.9).box(`wood`,pa,3.6,.05,.85,0,1.05,-.9),r.box(`plain`,ga,.7,.45,.5,-.9,1.1,-.9).box(`plain`,z,.3,.35,.3,.1,1.1,-.9).box(`glass`,`#e7efef`,.9,.35,.45,1.05,1.1,-.9);for(let[t,n]of[[-8.3,12],[-6.2,13.6],[-5.9,11.4]])new B(e,t,n).round(`wood`,pa,.42,.04,0,.72,0).round(`plain`,z,.03,.72,0,0,0).round(`plain`,z,.24,.02,0,0,0).round(`plain`,_a,.04,.09,.12,.76,.05),ba(e,t+.75,n,-90,z),ba(e,t-.75,n,90,z);let i=new B(e,1.2,12,180);i.box(`wood`,so,4,1.05,.7,0,0,0).box(`plain`,lo,4.2,.06,.85,0,1.05,0),i.box(`plain`,z,.55,.35,.03,-1,1.2,0).box(`plain`,z,.06,.12,.06,-1,1.1,0).box(`plain`,uo,1.6,.5,.02,.8,.3,.36);let a=new B(e,1.2,14.7,180);for(let e=0;e<3;e++){a.box(`wood`,ha,4.4,.03,.34,0,.35+e*.4-.2,0);for(let t=0;t<14;t++)ho()<.85&&es(a,-2+t*.31,.18+e*.4,0,go([fo,uo,po,`#40516b`,z]))}for(let e of[-1,1])a.box(`wood`,ha,.03,1.3,.34,e*2.2,0,0);let o=new B(e,12.6,12.6,90);for(let e of[-1,1])o.box(`plain`,z,.04,1.5,.04,e*.9,0,0).box(`plain`,z,.05,.04,.5,e*.9,0,0);o.box(`plain`,z,1.84,.04,.04,0,1.5,0);for(let e=0;e<12;e++)o.box(`fabric`,go([fo,uo,po,co,`#40516b`]),.05,.7,.42,-.75+e*.136,.76,0);t.box(`fabric`,`#3a3d40`,4,.015,1.8,9,0,13.7),xa(e,5.6,14.3,1.8),xa(e,12.9,14.3,1.6);for(let t of[-6.4,-3.2]){ya(new B(e,19.2,t),pa,2.4,.8,.74);for(let n of[-1,1])To(e,19.2,t+n*.75,0,0,2.2)}bo(e,16.2,21.4,2.4,7.6,0,`#4f7d8c`),bo(e,14.6,24,7.6,14.8,0,`#4f7d8c`),vo(e,24,11.2,-90,0,7.2,[[.3,.6],[2,.8],[4.1,.3]],{color:[po,uo],holds:2.6});let s=e.length;t.site.wall(`wood`,7.6,2.6,.12,A(18.6,.3,9.6),0,[{x:.7,y:.5,w:1.2,h:1.2},{x:2.9,y:1,w:1.1,h:1.1},{x:5.2,y:.4,w:1.3,h:1.5}]);for(let t of e.slice(s))t.paint=fo;for(let e=0;e<30;e++)t.ball(`plain`,go(mo),.07,15+ho()*7.2,ho()<.5?.45+ho()*.25:2.55+ho()*.25,9.6+go([-1,1])*.07);for(let[t,n]of[[-12.6,.2],[-4.9,6.3],[5.2,2.4],[6,-3.2],[-20,1.2]])ts(e,t,n);To(e,-3,8.7,0),To(e,3.2,8.7,0),es(new B(e,3.6,8.2),0,0,0,po),new B(e,13.2,-.6,90).box(`fabric`,fo,1.3,.13,1,0,0,0).box(`fabric`,`#40516b`,1.3,.13,1,.05,.13,.04)}(ns),function(e){bo(e,-23.9,-16,-8,1.6,wa);let t=[[.3,.7],[3.9,1.05]],n=[[.3,.9],[2,.7],[3.9,.6]];for(let r of[-1,1])yo(e,-20+r*1.5,-3.2,0,wa,1.4,t,n,{color:[co,lo],holds:2});yo(e,-20,-3.2,0,wa,1.6,[[.3,.7],[.95,.76]],[[.3,.9],[.95,.82]],{color:fo,volumes:0}),yo(e,-20,-3.2,0,wa,1.6,[[2.45,.9],[3.9,1.05]],[[2.45,.68],[3.9,.6]],{color:fo,volumes:0}),bo(e,-23.9,-19.4,4,14.4,wa),vo(e,-24,9.2,90,wa,10.2,[[.3,.3],[1.2,.3],[3,1.7],[4.1,1.8]],{color:[so,uo,co],holds:2.2}),Eo(e,-16.4,14.3,180,wa,`#40516b`),ts(e,-18.8,8,wa);for(let t of[-11,-7.5])ya(new B(e,t,13.9,0,wa),pa,1.5,.75,.74),ba(e,t-.35,13.2,0,z);for(let[t,n]of[[-4.6,14.4],[7.2,14.4],[-12.9,14.4]])xa(e,t,n,1.7,wa);To(e,9.6,12.4,0,wa);let r=(t,n,r,i,a,o,s)=>{let c=new B(e,t,n,r,wa),l=o*Math.PI/180,[u,d]=[Math.cos(l),Math.sin(l)];c.box(`wood`,`#33383d`,i,a,.05,0,.45+u*a/2-a/2,d*a/2,_o(l)),c.box(`wood`,so,i,.45,.05,0,0,0);for(let e of[-1,1])c.box(`plain`,ao,.09,.45+u*a,.09,e*(i/2+.05),0,d*a),c.box(`plain`,ao,.09,.45+u*a,.09,e*(i/2+.05),0,-.1),c.box(`plain`,ao,.09,.09,d*a+.1,e*(i/2+.05),.45+u*a,d*a/2-.05);for(let e=0;e<i*a*6;e++){let[e,t]=[.15+ho()*(a-.3),.03+ho()*.03];c.ball(`plain`,go(s),t,(ho()-.5)*(i-.3),.45+u*e-d*.03,d*e+u*.03)}c.box(`fabric`,oo,i+.4,.2,d*a+1.6,0,0,d*a/2+.75)};r(23,-4.8,-90,2.6,3.5,40,[`#e8c53a`,`#f0f0ee`,`#2a2a2c`]),r(23,-1.2,-90,2.6,3.4,25,[`#19b3b0`,`#8a45b5`,`#f27a1a`]);let i=new B(e,17.6,-4.4,90,wa);for(let e of[-2.4,0,2.4])for(let t of[-.8,.8])i.box(`plain`,z,.08,2.7,.08,e,0,t);for(let e of[-.8,.8])i.round(`plain`,ga,.02,4.8,0,2.6-2.4,e,.02,ca);for(let e of[-2.4,0,2.4])i.round(`plain`,ga,.02,1.6,e,1.8,0,.02,la);for(let t of[-1,1])i.box(`fabric`,po,.025,1,.004,1.2+t*.25,1.6,.8),i.site.hoop(`wood`,.1,.014,A(1.2+t*.25,1.5,.8)),e[e.length-1].paint=so;let a=new B(e,23.95,9.4,-90,wa);a.box(`wood`,so,4.4,.5,.05,0,2,.03);for(let e of[-1.6,-.5,.6,1.7])a.box(`wood`,ma,.62,.16,.06,e,2.2,.08);let o=new B(e,23.6,13,-90,wa);o.box(`wood`,so,1.8,2.2,.05,0,1.2,.3,_o(.26));for(let e=0;e<9;e++)o.box(`wood`,ma,1.6,.03,.04,0,1.35+e*.22,.09+e*.058);o.box(`plain`,ao,1.8,.06,.4,0,3.3,.2);let s=new B(e,17,14.5,180,wa);for(let e of[.35,.8]){s.box(`plain`,z,2.4,.04,.4,0,e,0);for(let t=0;t<8;t++)for(let n of[-1,1])s.box(`plain`,`#3a3d40`,.13,.13,.12,-1.05+t*.3,e+.04,n*.1)}for(let e of[-1,1])s.box(`plain`,z,.05,.9,.4,e*1.2,0,0);for(let t=0;t<4;t++)new B(e,19.4+t*.4,14.5,0,wa).ball(`plain`,go([fo,uo,z]),.11,0,.11,0).box(`plain`,z,.12,.03,.03,0,.25,0);for(let[t,n,r]of[[21.9,11.4,.5],[21.1,11.2,.75]])new B(e,t,n,12,wa).box(`wood`,ha,.6,r,.5,0,0,0);new B(e,18.6,11.4,90,wa).box(`fabric`,z,1.2,.08,.3,0,.4,0).box(`plain`,ao,.9,.05,.05,0,.35,0).box(`plain`,ao,.05,.38,.35,-.45,0,0).box(`plain`,ao,.05,.38,.35,.45,0,0)}(ns),function(e){for(let t=0;t<6;t++)new B(e,-22.4+t%3*1.9,5+Math.floor(t/3)*2.6,0,Ta).box(`fabric`,[uo,`#8a6fa8`,fo][t%3],.65,.012,1.8,0,0,0);for(let[t,n,r]of[[-23.3,.35,uo],[-22.5,.32,`#8a6fa8`],[-21.8,.28,po]])new B(e,t,14.3,0,Ta).ball(`plain`,r,n,0,n,0);for(let t=0;t<4;t++)new B(e,-20.5+t*.3,14.5,0,Ta).round(`fabric`,[fo,z,uo,po][t],.075,.6,0,0,0);xa(e,-17.8,14.3,1.8,Ta),bo(e,16.4,23.6,8,14,Ta);let[t,n]=[[[.3,.7],[1.8,1],[3.6,.6]],[[.3,.9],[2.4,.65],[3.6,.75]]];yo(e,17.8,11,0,Ta,1.4,t,n,{color:[uo,co],holds:2}),yo(e,22,11,0,Ta,1.4,n,t,{color:[co,uo],holds:2}),yo(e,19.9,11,0,Ta,2.8,[[2.5,.75],[3.6,.65]],[[2.5,.7],[3.6,.7]],{color:po,holds:1.6,volumes:0}),Eo(e,22.9,-2.6,-90,Ta,fo),Eo(e,20.4,-5.9,0,Ta,`#40516b`),ya(new B(e,20.4,-3.4,0,Ta),ma,1.1,.6,.4),xa(e,23.3,-6,2,Ta),xa(e,23.3,.6,1.7,Ta);for(let t of[8.4,11.4])ya(new B(e,t,14.2,0,Ta),pa,1.6,.7,.74).box(`plain`,`#33363b`,.32,.015,.22,.1,.74,0).box(`screen`,`#8fb8d8`,.31,.2,.008,.1,.755,.11),ba(e,t,13.4,0,z);To(e,-6,14.3,0,Ta),To(e,-12,14.3,0,Ta)}(ns),function(e){let t=new B(e,0,0);for(let[e,n]of[[-8,uo],[-4.6,po],[1.8,fo]])t.box(`fabric`,n,.9,1.9,.02,e,wa-.3-1.95+4.4,12.38);let n=new B(e,13.9,-5.5,-90);n.box(`wood`,so,2.2,1.3,.03,0,wa-1.9,0);for(let e=0;e<8;e++)n.box(`plain`,mo[e],.4,.4,.01,-.78+e%4*.52,wa-1.8+Math.floor(e/4)*.58,.02);let r=new B(e,0,14.98,180);r.round(`plain`,z,.4,.04,0,9.36,.02,.4,va).round(`plain`,_a,.36,.05,0,9.35,.025,.36,va),r.box(`plain`,z,.03,.22,.01,0,9.38,.055).box(`plain`,z,.2,.03,.01,.09,9.36,.055)}(ns),new B(ns,0,0).site.box(`pad`,A(.5,.02,.5),A(Ea.position.x,.01,Ea.position.z));var rs=()=>ns,is=class{next=0;best;started=null;gates;constructor(e,t=null){this.gates=e,this.best=t}get count(){return this.gates.length}elapsed(e){return this.started===null?null:e-this.started}restart(){this.next=0,this.started=null}feed(e,t,n,r){let i=this.gates[this.next];if(!i)return null;let a=as(i,e,t);if(a===null)return null;let o=null;if(this.next===0){let e=n+(r-n)*a;if(this.started!==null){let t=e-this.started;(o={time:t,best:this.best===null||t<this.best}).best&&(this.best=t)}this.started=e}return this.next=(this.next+1)%this.gates.length,o}};function as(e,t,n){let r=u(a(t,e.center),e.forward),i=u(a(n,e.center),e.forward);if(r>=0||i<0)return null;let o=r/(r-i);return f(a(m(t,n,o),e.center))<=e.radius?o:null}function os(e,t){let n=[],r=e.length;for(let i=0;i<r;i++){let[c,l,u,d]=[e[(i+r-1)%r],e[i],e[(i+1)%r],e[(i+2)%r]],p=f(a(u,l)),m=(e,t,n)=>{let r=f(a(t,e))+f(a(n,t));return o(a(n,e),p/Math.max(r,1e-6))},[h,g]=[m(c,l,u),m(l,u,d)];for(let e=0;e<t;e++){let r=e/t,[i,a]=[r*r,r*r*r],c=o(l,2*a-3*i+1);c=s(c,h,a-2*i+r),c=s(c,u,3*i-2*a),n.push(s(c,g,a-i))}}return n}var ss={half:5.5,lift:.07},[cs,ls,us,ds]=[10,6,13,38],fs=class{points=[];along=[];bend=[];step;lapTime;at=[0];constructor(e){let t=os(e,60),n=t.length,r=t.map((e,r)=>f(a(t[(r+1)%n],e))),i=r.reduce((e,t)=>e+t,0),o=Math.round(i/2);this.step=i/o;for(let e=0,i=0,a=0;e<o;e++){for(;a+r[i]<e*this.step;)a+=r[i++];let o=(e*this.step-a)/r[i],[s,c]=[t[i],t[(i+1)%n]];this.points.push(A(s.x+(c.x-s.x)*o,s.y+(c.y-s.y)*o,s.z+(c.z-s.z)*o))}let s=e=>this.points[(e%o+o)%o];for(let e=0;e<o;e++){let t=a(s(e+1),s(e-1)),n=f(t);this.along.push(A(t.x/n,t.y/n,t.z/n))}for(let e=0;e<o;e++){let[t,n]=[this.along[(e+o-2)%o],this.along[(e+2)%o]];this.bend.push(Math.asin(Math.max(-1,Math.min(1,t.z*n.x-t.x*n.z)))/(4*this.step))}let c=this.bend.map(e=>Math.min(Math.sqrt(cs/Math.max(Math.abs(e),1e-4)),ds));for(let e=0;e<2*o;e++)c[(e+1)%o]=Math.min(c[(e+1)%o],Math.sqrt(c[e%o]**2+2*ls*this.step));for(let e=2*o;e>0;e--)c[(e-1)%o]=Math.min(c[(e-1)%o],Math.sqrt(c[e%o]**2+2*us*this.step));for(let e=0;e<o;e++)this.at.push(this.at[e]+2*this.step/(c[e]+c[(e+1)%o]));this.lapTime=this.at[o]}reached(e){let t=(e%this.lapTime+this.lapTime)%this.lapTime,[n,r]=[0,this.points.length];for(;r-n>1;){let e=n+r>>1;this.at[e]<=t?n=e:r=e}return(n+(t-this.at[n])/(this.at[r]-this.at[n]))*this.step}spot(e,t=0){let n=this.points.length,r=(e/this.step%n+n)%n,[i,a]=[Math.floor(r)%n,r-Math.floor(r)],o=(i+1)%n,s=(e,t)=>A(e.x+(t.x-e.x)*a,e.y+(t.y-e.y)*a,e.z+(t.z-e.z)*a),[c,l]=[s(this.points[i],this.points[o]),s(this.along[i],this.along[o])],u=Math.hypot(l.x,l.z);return{at:A(c.x-l.z/u*t,c.y,c.z+l.x/u*t),along:l,bend:this.bend[i]+(this.bend[o]-this.bend[i])*a}}nearest(e,t){let[n,r]=[1/0,0];for(let i of this.points){let a=(i.x-e)**2+(i.z-t)**2;a<n&&([n,r]=[a,i.y])}return{away:Math.sqrt(n),y:r}}},ps=class{circuit;pace=1;time=30;lag=0;constructor(e){this.circuit=e}advance(e){this.time+=e*this.pace}pose(e,t){let{circuit:n}=this,r=e<5?0:1,i=r?e-5:e,a=t-r*n.lapTime*.48-i*.75-.16*Math.sin(t*(.21+e*.017)+e*2),o=n.reached(a),{at:s,along:c,bend:l}=n.spot(o,(t=>(e%2?1:-1)*1.35+.75*Math.sin(t*.33+e*1.7))(t)),u=(n.reached(a+.02)-o+n.points.length*n.step)%(n.points.length*n.step)/.02,d=Math.max(-.14,Math.min(.14,l*3.2)),f=_(y(P,Math.atan2(-c.x,-c.z)+d),_(y(A(1,0,0),Math.asin(c.y)),y(A(0,0,1),-l*1.1)));return{position:A(s.x,s.y+ss.lift,s.z),rotation:f,speed:u,rolled:o}}solids(){let e=[];for(let t=0;t<8;t++){let{position:n,rotation:r,speed:i}=this.pose(t,this.time),a=x(r,A(0,0,-i*this.pace));for(let[t,i,o]of[[.52,0,A(.97,.34,2.25)],[1.02,.25,A(.68,.2,1)]]){let s=x(r,A(0,t,i));e.push({shape:{kind:`box`,center:A(n.x+s.x,n.y+s.y,n.z+s.z),rotation:r,half:o},velocity:a})}}return e}},ms={position:A(14,5.05,76),rotation:y(P,.12)},hs={start:212,fade:28,ceiling:190,floor:-20},gs=A(1,0,0),_s=A(0,0,1),vs=(e,t,n)=>{let r=h((n-e)/(t-e),0,1);return r*r*(3-2*r)},ys=(e,t,n)=>e+(t-e)*n;function bs(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x41c64e6d))^r>>>16)>>>0)/0xffffffff}function xs(e,t,n){let[r,i]=[Math.floor(e),Math.floor(t)],[a,o]=[vs(0,1,e-r),vs(0,1,t-i)];return ys(ys(bs(r,i,n),bs(r+1,i,n),a),ys(bs(r,i+1,n),bs(r+1,i+1,n),a),o)}var Ss=(e,t,n)=>xs(e,t,n)*.6+xs(e*2.1,t*2.1,n+1)*.28+xs(e*4.3,t*4.3,n+2)*.12;function Cs(e){let t=e.map(([e,t])=>[e,t]);for(let e=0;e<4;e++){let e=[t[0]];for(let n=0;n<t.length-1;n++){let[r,i]=[t[n],t[n+1]];e.push([r[0]*.75+i[0]*.25,r[1]*.75+i[1]*.25],[r[0]*.25+i[0]*.75,r[1]*.25+i[1]*.75])}e.push(t[t.length-1]),t=e}return t}function ws(e,t,n){let r=1/0;for(let i=0;i<e.length-1;i++){let[a,o]=e[i],[s,c]=[e[i+1][0]-a,e[i+1][1]-o],l=h(((t-a)*s+(n-o)*c)/(s*s+c*c),0,1);r=Math.min(r,(t-a-s*l)**2+(n-o-c*l)**2)}return Math.sqrt(r)}var Ts={x:-10,lip:-105,top:43.2,wide:9,pool:14},Es={x:-122,z:134,radius:44},ec=Cs([[-10,-100],[-14,-70],[4,-42],[12,-12],[-6,16],[-30,42],[-52,72],[-84,104],[-122,134]]),tc=Cs([[-26,-246],[-16,-215],[-2,-185],[-14,-155],[-10,-130],[-10,-104]]),nc=Cs([[40,-80],[62,-112],[92,-142],[120,-172],[150,-158],[160,-128],[192,-138],[206,-112],[196,-78]]),rc=null,ic=()=>rc??=new fs([A(110,5,171),A(165,5.5,166),A(199,7,141),A(192,9,104),A(153,9,95),A(127,8,70),A(152,10,40),A(194,13,22),A(206,14,-22),A(172,14,-58),A(127,12,-56),A(105,9.5,-22),A(95,7.5,20),A(74,6,55),A(79,5,92),A(58,5,116),A(38,5,142),A(62,5,168)]),ac={shell:[-18,158],crane:[-18,186],castle:[-150,-122],paddock:[112,194]},oc=[[-104,-22,11,60],[-132,4,12,100],[-96,18,10.5,150]],sc={x:-178,z:52,y:17},cc=[[ms.position.x,ms.position.z,9,5,16],[-18,168,32,5.5,14],[ac.castle[0],ac.castle[1],30,30,34],[ac.paddock[0],ac.paddock[1],16,5,12],[sc.x,sc.z,6,sc.y,26],...oc.map(([e,t,n])=>[e,t,8,n,14])];function lc(e,t){let n=4+7*Ss(e/62,t/62,1)+1.4*Ss(e/13,t/13,5);n+=9*vs(-60,-120,e)*xs(e/45+3,t/45,9);let r=Math.max(Math.abs(e),Math.abs(t))+26*(Ss(e/40,t/40,12)-.5);n+=vs(188,256,r)*(34+34*Ss(e/30,t/30,14));let i=-108+14*(Ss(e/26,7.5,17)-.5)-9*Math.exp(-(((e-Ts.x)/11)**2)),a=vs(-70,-118,e),o=ys(15,75,a),s=ys(43+5*Ss(e/24,t/24,20),30,a);n=ys(n,Math.max(n,s),vs(i,i-o,t));let c=vs(40,64,e)*vs(236,214,e)*vs(-92,-110,t+9*(Ss(e/17,3.5,23)-.5));n=ys(n,Math.max(n,37+5*Ss(e/20,t/20,24)),c);let l=Math.max(c*(1-c),vs(i,i-o,t)*(1-vs(i,i-o,t)))*4;n+=l*1.3*Math.sin(n*.9);let u=ws(nc,e,t)+5*(Ss(e/9,t/9,27)-.5),d=Math.min(n,6+1.6*Ss(e/8,t/8,30)),f=vs(7,19,u);n=ys(d,n,f)+(n>20?f*(1-f)*4*1.2*Math.sin(ys(d,n,f)*.8):0);for(let[r,i,a,o,s]of cc){let c=Math.hypot(e-r,t-i);c<a+s&&(n=ys(o,n,vs(a,a+s,c)))}if(e>0&&t>-100){let{away:r,y:i}=ic().nearest(e,t);r<30&&(n=ys(i,n,vs(10,30,r)))}n=Math.max(n,1.6);let p=ws(tc,e,t);t<Ts.lip-14&&p<16&&(n=ys(Ts.top-.9,Math.max(n,Ts.top+.8),vs(3,10,p)));let m=Math.min(ws(ec,e,t)-7,Math.hypot(e-Ts.x,t-(Ts.lip+5))-Ts.pool,Math.hypot(e-Es.x,t-Es.z)-Es.radius)+3*(Ss(e/12,t/12,33)-.5);return ys(-2.4,n,vs(-5,12,m))}var uc=null,dc=()=>uc??=new ee(256,2,0,3,lc),fc=null,pc=()=>fc??=new ps(ic());function mc(e,t,n){let r=e>0&&t>-100?1-vs(ss.half+1.5,ss.half+5,ic().nearest(e,t).away):0,i=1-vs(.5,1.8,n),a=1-vs(10,26,ws(nc,e,t)),o=1-vs(20,34,Math.hypot(e+18,t-168)),s=1-vs(2,5,Math.hypot(e-ms.position.x,t-ms.position.z));return Math.max(r*.9,i,a*.85,o*.75,s)}var hc=Math.PI*2;function gc(e,t,n,r,i,a,o,s=1){for(let c=0;c<12*s;c++){let s=(c+.5)/12*Math.PI,l=i+.55;e.box(t,A(1.1,Math.PI*l/12+.12,o+.3),A(n-Math.cos(s)*l,r+Math.sin(s)*l,0),y(_s,Math.PI/2-s+Math.PI/2));let[u,d]=[-Math.cos(c/12*Math.PI)*(i+1),-Math.cos((c+1)/12*Math.PI)*(i+1)],f=r+Math.sin(s)*(i+.6);a-f>.05&&e.box(t,A(Math.abs(d-u)+.02,a-f,o),A(n+(u+d)/2,(a+f)/2,0))}}function _c(e,t,n,r,i){let a=new R(e,t,r,20,n);a.ball(i,7,A(0,14,0)),a.post(i,1.7,6.5,A(0,6.1,0),yt,6.35),a.post(`white`,6.99,.9,A(0,14,0),yt,6.99),a.box(`planks`,A(1.7,1.2,1.7),A(0,-.8,0));for(let e of[-1,1])for(let t of[-1,1])a.box(`bark`,A(.05,3.4,.05),A(e*.95,1.4,t*.95),b(t*.11,0,-e*.11))}function vc(e,t,n){return cc.some(([r,i,a])=>Math.hypot(e-r,t-i)<a+n)||ws(ec,e,t)<13+n||Math.hypot(e-Es.x,t-Es.z)<Es.radius+6||ws(tc,e,t)<9||ws(nc,e,t)<12+n||Math.abs(t+42)<5+n&&e>-58&&e<70||Math.abs(e-Ts.x)<28&&t<-84&&t>-142||Math.abs(e-112)<20&&Math.abs(t-150)<9||t>5&&t<76&&Math.abs(e-ms.position.x+(76-t)*.12)<7?!0:e>0&&t>-100&&ic().nearest(e,t).away<12+n}var yc=null,bc=[`Easy`,`Medium`,`Hard`],xc={aside:23,ahead:15,behind:19},Sc=25,Cc=.5,wc=1,Tc=320/360,Ec={side:{ok:e=>Math.abs(e)<.64,miss:`ROLL ONTO YOUR SIDE`},inverted:{ok:e=>e<-.2,miss:`GO THROUGH UPSIDE DOWN`}};function el(e,t,n){let r=u(a(t,e.center),e.forward),i=u(a(n,e.center),e.forward);if(r>=0||i<0)return!1;let o=a(m(t,n,r/(r-i)),e.center);return e.size?Math.hypot(o.x,o.z)<=e.size[0]/2&&Math.abs(o.y)<=e.size[1]/2:Math.hypot(o.x,o.y,o.z)<=e.radius}var tl=class{tricks;active=null;at=0;spun=0;still=0;waited=0;constructor(e){this.tricks=e}get step(){return this.active?.steps[this.at]??null}restart(){this.go(0)}visit(e){let t=({center:t},n=0)=>Math.abs(e.x-t.x)<xc.aside+n&&e.z-t.z>-xc.ahead-n&&e.z-t.z<=xc.behind+n;if(this.active&&this.at>0&&t(this.active,Sc))return;let n=this.tricks.find(e=>t(e));n&&n!==this.active&&(this.active=n,this.go(0))}go(e){this.at=e,this.spun=this.still=this.waited=0}feed(e,t,n){this.visit(t.position);let{active:r}=this;if(!r||n<=0)return null;this.waited+=n,this.at>0&&r.limit&&this.waited>r.limit&&this.go(0);let i=r.steps[this.at],a=C(t.rotation).y,o=r.steps[0].target,s=!1;if(i.target){if((s=el(i.target,e.position,t.position))&&i.lean&&!Ec[i.lean].ok(a))return this.go(0),{miss:Ec[i.lean].miss}}else i.spin?s=this.turn(i.spin,e,t,n):i.lean&&(s=Ec[i.lean].ok(a));return s?(this.go(this.at+1),this.at<r.steps.length?null:(this.go(0),{done:r})):(this.at>0&&o&&el(o,e.position,t.position)&&this.go(1),null)}turn(e,t,n,r){let[i,a]=[t.rotation,n.rotation],o=i.w*a.w+i.x*a.x+i.y*a.y+i.z*a.z,s=i.w*a.x-i.x*a.w-i.y*a.z+i.z*a.y,c=i.w*a.z-i.x*a.y+i.y*a.x-i.z*a.w,l=2*Math.atan((e.about===`roll`?c:s)/o||0);return this.still=Math.abs(l)/r>wc?0:this.still+r,this.still>Cc&&(this.spun=0),this.spun+=l,Math.abs(this.spun)>=(e.turns-1+Tc)*Math.PI*2}},nl={position:A(0,Si,122),rotation:yt},rl={start:210,fade:45,ceiling:160,floor:-5},il={Easy:{x:-48,look:`green`,colour:`#3f9a52`},Medium:{x:0,look:`yellow`,colour:`#e2ad1c`},Hard:{x:48,look:`red`,colour:`#c4281e`}},[al,ol,sl]=[80,34,16],cl={x:-5.4,y:2.3,z:8.5,width:4.4,height:2.5,turn:14},ll=A(1,0,0),ul=A(0,0,1),dl=A(0,0,-1),fl=A(0,0,1),pl=A(0,-1,0),ml=y(ll,Math.PI/2),hl=y(ul,Math.PI/2),gl=(e,t,n=dl)=>({center:t,forward:n,radius:e}),_l=(e,t,n,r=dl)=>({center:n,forward:r,radius:Math.hypot(e,t)/2,size:[e,t]});function vl(e,t,n,r,i,a=0){for(let o of[-n/2,n/2])e.post(t,.07,a+r,A(o,(a+r)/2,i)),e.box(`concrete`,A(.5,.12,.9),A(o+Math.sign(o)*.3,.06,i));for(let o of a?[a,a+r]:[r])e.post(t,.07,n,A(0,o,i),hl)}function yl(e,t,n,r,i,a){e.hoop(t,n,.07,A(r,i,a)),e.post(`steel`,.05,i-n,A(r,(i-n)/2,a)),e.box(`concrete`,A(.8,.14,.8),A(r,.07,a))}function bl(e,t,n,r,i,a=n){e.hoop(t,n,.08,A(0,r,i),ml);for(let t of[-1,1])a>n&&e.post(`steel`,.04,a-n,A(t*(a+n)/2,r,i),hl)}function xl(e,t,n,r,i){e.post(t,.06,i,A(n,i/2,r)),e.box(t,A(.9,.6,.03),A(n+.5,i-.35,r))}function Sl(e,t,n,r,i){e.wall(`brick`,n,r,.25,A(0,0,t),0,[{x:n/2+i.x-i.w/2,y:i.y-i.h/2,w:i.w,h:i.h}],`concrete`),e.box(`concrete`,A(n+.16,.12,.42),A(0,r+.06,t))}function Cl(e,t,n,r,i=6){for(let a of[-1,1])for(let o=0;o<r;o++)e.box([`blue`,`orange`,`white`][(o+ +(a>0))%3],A(2.44,2.6,i),A(a*(n/2+1.22),1.3+o*2.6,t)),ra(e,[`blue`,`orange`,`white`][(o+ +(a>0))%3],a*(n/2+1.22),o*2.6,t,0,!0,i)}var wl=(e,t,n)=>({tip:e,target:t,lean:n}),Tl={Easy:[{id:`hoops`,name:`First hoops`,how:`Fly through three big hoops in a row. Slow is fine. Look at the next hoop, not the one you are in.`,steps:[4,-4,-12].map((e,t)=>wl([`Through the first hoop`,`Now the second`,`And the last one`][t],gl(2.2,A(0,3,e)))),build:(e,t)=>[4,-4,-12].forEach((n,r)=>yl(e,r%2?`white`:t,2.2,0,3,n))},{id:`slalom`,name:`Slalom`,how:`Weave between the flags: right, left, right, left. Roll into each turn and add a little yaw the same way.`,steps:[6,0,-6,-12].map((e,t)=>wl(t%2?`Left of the next flag`:`Right of the next flag`,_l(5.5,6,A(t%2?-2.85:2.85,3.05,e)))),build:(e,t)=>[6,0,-6,-12].forEach((n,r)=>xl(e,r%2?`white`:t,0,n,4.5))},{id:`biggap`,name:`Big gaps`,how:`Fly between the containers, then through the hole in the wall. Line up early and hold it steady.`,steps:[wl(`Between the containers`,_l(5,5.2,A(0,2.6,4))),wl(`Through the hole in the wall`,_l(4.4,3.6,A(0,2.4,-10)))],build:e=>{Cl(e,4,5,2),Sl(e,-10,11,5.4,{x:0,y:2.4,w:4.4,h:3.6})}},{id:`overunder`,name:`Over and under`,how:`Hop over the wall, then drop down and duck under the bar. This teaches you throttle control.`,steps:[wl(`Up and over the wall`,_l(9,4,A(0,5.1,5))),wl(`Down and under the bar`,_l(4,2.7,A(0,1.35,-9)))],build:(e,t)=>{e.box(`brick`,A(9,3,.3),A(0,1.5,5)),vl(e,t,4,2.7,-9)}},{id:`flip`,name:`First flip`,acro:!0,how:`Climb over the flags, pop the throttle, then hold pitch all the way until you come right round. Cut the throttle while upside down.`,steps:[wl(`Fly up and over the flags`,_l(12,9,A(0,9.6,6))),{tip:`Full pitch, forward or back, until level again`,spin:{about:`flip`,turns:1}}],build:(e,t)=>[-4,4].forEach(n=>xl(e,t,n,6,5))},{id:`roll`,name:`First roll`,acro:!0,how:`Climb over the flags, pop the throttle, then hold roll all the way until you are level again. Cut the throttle while upside down.`,steps:[wl(`Fly up and over the flags`,_l(12,9,A(0,9.6,6))),{tip:`Full roll, left or right, until level again`,spin:{about:`roll`,turns:1}}],build:e=>[-4,4].forEach(t=>xl(e,`white`,t,6,5))},{id:`dive`,name:`First dive`,how:`Climb above the flat hoop, ease off the throttle and drop down through it. Add throttle early to catch it.`,steps:[wl(`Climb up over the bar`,_l(10,9,A(0,12.5,6))),wl(`Drop down through the flat hoop`,gl(2.8,A(0,5.5,-4),pl))],build:(e,t)=>{vl(e,`white`,8,8,6),bl(e,t,2.8,5.5,-4);for(let t of[-2.9,2.9])e.post(`steel`,.08,5.5,A(t,2.75,-4))}}],Medium:[{id:`smallhoops`,name:`Small hoops`,how:`Three small hoops, all at different heights. Fix the height first, then the line.`,steps:[[0,2.2,6],[2.6,3.8,-3],[-2,1.9,-12]].map(([e,t,n],r)=>wl([`First hoop`,`Up and right`,`Down and left`][r],gl(1.1,A(e,t,n)))),build:(e,t)=>[[0,2.2,6],[2.6,3.8,-3],[-2,1.9,-12]].forEach(([n,r,i],a)=>yl(e,a%2?`white`:t,1.1,n,r,i))},{id:`orbit`,name:`Orbit`,limit:9,how:`Circle the pole and keep it in the middle of your view. Roll towards it, yaw to keep looking at it, and hold your height.`,steps:[wl(`Pass the pole on its right side`,_l(9,8,A(5,4.1,-2))),wl(`Turn left round the back`,_l(9,8,A(0,4.1,-7),A(-1,0,0))),wl(`Keep turning`,_l(9,8,A(-5,4.1,-2),fl)),wl(`Round the front`,_l(9,8,A(0,4.1,3),A(1,0,0))),wl(`Close the circle`,_l(9,8,A(5,4.1,-2)))],build:(e,t)=>{for(let n=0;n<6;n++)e.post(n%2?`white`:t,.16,1.3,A(0,.65+n*1.3,-2));e.ball(t,.5,A(0,8.1,-2))}},{id:`splits`,name:`Split-S`,acro:!0,limit:7,how:`Fly over the top, roll upside down, cut the throttle and pull back. You drop, turn round and come back through the gate.`,steps:[wl(`Fly over the top of the gate`,_l(12,14,A(0,11,-2))),{tip:`Roll upside down and cut the throttle`,lean:`inverted`},wl(`Pull back and fly out through the gate`,_l(6,4,A(0,2,-2),fl))],build:(e,t)=>vl(e,t,6,4,-2)},{id:`powerloop`,name:`Power loop`,acro:!0,limit:7,how:`Go through fast, then full throttle and pull back. Ease off the throttle over the top, and go through the same gate again.`,steps:[wl(`Through the gate with some speed`,_l(6,4,A(0,2,-2))),wl(`Pull up and back over the top, upside down`,_l(14,16,A(0,12,-2),fl),`inverted`),wl(`Keep pulling, and through the gate again`,_l(6,4,A(0,2,-2)))],build:(e,t)=>vl(e,t,6,4,-2)},{id:`tower`,name:`Tower dive`,how:`Climb over the tower, drop inside it, and fly out of the doorway at the bottom. Start slowing down halfway.`,steps:[wl(`Climb up and drop in at the top`,gl(3,A(0,18,-3),pl)),wl(`Slow down, and out of the doorway`,_l(4.6,4,A(0,2,-6)))],build:(e,t)=>{let[n,r,i]=[12,3.1,18],a=2*r*Math.tan(Math.PI/n)+.12,o=e=>A(e.x,e.y,e.z-3);for(let s=0;s<n;s++){let c=y(P,s/n*Math.PI*2),l=s>=5&&s<=7?4:0;e.box(`brick`,A(a,i-l,.35),o(x(c,A(0,(i+l)/2,r))),c),e.box(t,A(a+.2,.5,.65),o(x(c,A(0,i+.25,r))),c)}}},{id:`windows`,name:`Two windows`,how:`Two walls, two windows, and they do not line up. Go through the first one already looking for the second.`,steps:[wl(`Through the right window`,_l(1.7,1.6,A(1.8,2.2,5))),wl(`Now left and higher`,_l(1.7,1.6,A(-2,3.4,-10)))],build:e=>{Sl(e,5,9,5,{x:1.8,y:2.2,w:1.7,h:1.6}),Sl(e,-10,9,5.6,{x:-2,y:3.4,w:1.7,h:1.6})}},{id:`rollgap`,name:`Roll between hoops`,acro:!0,limit:5,how:`Through the first hoop, one full roll, and out through the second. Go in slightly nose up so you do not drop.`,steps:[wl(`Through the first hoop`,gl(1.9,A(0,3.6,8))),{tip:`One full roll`,spin:{about:`roll`,turns:1}},wl(`Out through the second hoop`,gl(1.9,A(0,3.6,-13)))],build:(e,t)=>[8,-13].forEach(n=>yl(e,t,1.9,0,3.6,n))}],Hard:[{id:`letterbox`,name:`Letterbox`,how:`Two tiny slots, one wide and one tall. Come in dead straight and do not touch the sticks at the last moment.`,steps:[wl(`Through the wide slot`,_l(1.3,.7,A(0,1.9,5))),wl(`Through the tall slot`,_l(.7,1.3,A(.6,2.5,-10)))],build:e=>{Sl(e,5,8,4,{x:0,y:1.9,w:1.3,h:.7}),Sl(e,-10,8,4.4,{x:.6,y:2.5,w:.7,h:1.3})}},{id:`knife`,name:`Knife edge`,acro:!0,how:`A narrow slit between two containers. Roll right onto your side just before it, slip through, then roll level.`,steps:[wl(`Through the slit, on your side`,_l(.9,5.2,A(0,2.6,-2)),`side`)],build:e=>Cl(e,-2,.9,2,2.4)},{id:`inverted`,name:`Upside-down gap`,acro:!0,how:`Climb a little, roll upside down, cut the throttle and float through the hoop on your back. Roll out after it.`,steps:[wl(`Through the hoop upside down`,gl(2,A(0,4.4,-2)),`inverted`)],build:(e,t)=>yl(e,t,2,0,4.4,-2)},{id:`ladder`,name:`Ladder`,acro:!0,limit:9,how:`Snake your way up: through the bottom, back through the middle, out through the top. Half loops make it quick.`,steps:[wl(`Through the bottom`,_l(3.8,3.2,A(0,1.6,-2))),wl(`Turn up, and back through the middle`,_l(3.8,3.2,A(0,4.8,-2),fl)),wl(`Up again, and out through the top`,_l(3.8,3.2,A(0,8,-2)))],build:(e,t)=>{for(let t of[-1.9,1.9])e.post(`white`,.08,9.6,A(t,4.8,-2));for(let n of[3.2,6.4,9.6])e.post(t,.08,3.8,A(0,n,-2),hl)}},{id:`tripledive`,name:`Triple dive`,acro:!0,limit:6,how:`Three flat hoops, each smaller than the last. Get right above them, point the nose at the ground, and steer with small moves.`,steps:[[2.3,27],[1.9,18],[1.5,9]].map(([e,t],n)=>wl([`Climb above the top hoop and dive in`,`Stay in line`,`Last one, then pull out`][n],gl(e,A(0,t,-2),pl))),build:(e,t)=>{for(let t of[-2.7,2.7])e.post(`steel`,.13,28,A(t,14,-2),yt,.08);[[2.3,27],[1.9,18],[1.5,9]].forEach(([n,r],i)=>bl(e,i===1?`white`:t,n,r,-2,2.7))}},{id:`corkscrew`,name:`Corkscrew`,acro:!0,limit:6,how:`Two full rolls inside the tunnel of hoops without touching it. Keep the throttle low and the nose slightly up.`,steps:[wl(`Into the tunnel`,gl(1.9,A(0,3.8,9))),{tip:`Roll, and roll again`,spin:{about:`roll`,turns:2}},wl(`Out of the far end`,gl(1.9,A(0,3.8,-14)))],build:(e,t)=>{for(let n=0;n<7;n++)yl(e,n%2?`white`:t,1.9,0,3.8,9-n*23/6)}},{id:`line`,name:`The full line`,acro:!0,limit:8,how:`Put it together: power loop the first gate, one roll on the way, then split-S back through the second gate.`,steps:[wl(`Through the first gate`,_l(5,3.6,A(0,1.8,7))),wl(`Loop back over the top`,_l(14,16,A(0,11.6,7),fl),`inverted`),wl(`Through it again`,_l(5,3.6,A(0,1.8,7))),{tip:`One full roll`,spin:{about:`roll`,turns:1}},wl(`Over the second gate`,_l(12,14,A(0,10.6,-12))),{tip:`Roll upside down`,lean:`inverted`},wl(`Pull back through the second gate`,_l(5,3.6,A(0,1.8,-12),fl))],build:(e,t)=>{vl(e,t,5,3.6,7),vl(e,`white`,5,3.6,-12)}}]},El=bc.flatMap(e=>Tl[e].map((t,n)=>({plan:t,level:e,x:il[e].x,z:al-n*ol}))),eu=El.map(({plan:e,level:t,x:n,z:r})=>({id:e.id,name:e.name,level:t,how:e.how,acro:e.acro===!0,limit:e.limit,center:A(n,0,r),pad:{position:A(n,Si,r+sl),rotation:yt},steps:e.steps.map(e=>e.target?{...e,target:{...e.target,center:A(n+e.target.center.x,e.target.center.y,r+e.target.center.z)}}:e)})),tu=new tl(eu);function nu(e,t){let n=[nl.position,...eu.map(e=>e.pad.position)],r=Math.min(...n.map(n=>Math.hypot(e-n.x,t-n.z))),i=Math.min(...bc.map(n=>Math.abs(e-il[n].x-1.2*Math.sin(t/9)))),a=Math.min(Math.max((2.2-i)/1.8,0),.55);return Math.max(Math.min(Math.max((3-r)/2,0),1),Math.abs(t)<170?a:0)}var ru={x:11,z:7.5,height:2.7},[iu,au]=[.2,.12],ou=-1.6,su={position:A(-5,.02,5.4),rotation:y(P,-Math.PI/2)},cu={start:14,fade:2,ceiling:6,floor:-1},lu=(e,t)=>A(e,ru.height-.12,t),uu=[{x0:-11,x1:11,z0:0,z1:7.5,lamps:[lu(-7,3.6),lu(.8,3.6),lu(7,3.4)]},{x0:-11,x1:11,z0:ou,z1:0,lamps:[lu(-8,-.8),lu(-1.5,-.8),lu(5,-.8)]},{x0:-11,x1:-5.5,z0:-7.5,z1:ou,lamps:[lu(-8.2,-4.2)]},{x0:-5.5,x1:-2,z0:-7.5,z1:ou,lamps:[lu(-3.8,-4.6)]},{x0:-2,x1:4,z0:-7.5,z1:ou,lamps:[lu(1,-4.4)]},{x0:4,x1:6.8,z0:-7.5,z1:ou,lamps:[lu(5.4,-4.6)]},{x0:6.8,x1:11,z0:-7.5,z1:ou,lamps:[lu(8.9,-4.6)]}],du=[{wall:`south`,at:-7.7,wide:2.8,low:.04,high:2.15},{wall:`south`,at:-3.6,wide:1.4,low:.9,high:2.15},{wall:`south`,at:.8,wide:2.4,low:.8,high:2.15},{wall:`south`,at:7,wide:2,low:1.2,high:2.15},{wall:`west`,at:-4.4,wide:1.8,low:.9,high:2.1},{wall:`north`,at:-4.4,wide:.9,low:1.5,high:2.1},{wall:`north`,at:1.4,wide:1.8,low:.9,high:2.1},{wall:`north`,at:9.2,wide:1.6,low:.9,high:2.1}];function fu(e,t,n,r,i,a,o,s){let c=new B(e,t,r,i);c.box(`wood`,z,a,o,.025,0,n-o/2,.0125).box(`plain`,`#f6f2e8`,a-.05,o-.05,.004,0,n-o/2+.025,.027),c.box(`plain`,s,a*.55,o*.5,.004,0,n-o*.25,.031)}function pu(e,t,n,r){e.round(`plain`,`#c9a14a`,.06,.02,t,n,r).round(`plain`,`#c9a14a`,.01,.22,t,n,r).round(`lamp`,`#ffe2b0`,.12,.17,t,n+.2,r,.08)}var mu=new ua(ru.height),{pieces:hu}=mu;(function(e){let t=new B(e,0,0),{x:n,z:r,height:i}=ru,a=(e,n,r,i,a,o)=>t.box(e,n,i-r,.2,o-a,(r+i)/2,-.2,(a+o)/2);a(`boards`,pa,-n,3.5,0,r),a(`tile`,`#d9d5cc`,3.5,n,0,r),a(`boards`,pa,-n,n,ou,0),a(`fabric`,`#b9ada0`,-n,-5.5,-r,ou),a(`tile`,`#b7c8cc`,-5.5,-2,-r,ou),a(`fabric`,`#8fa9bd`,-2,4,-r,ou),a(`tile`,`#cfcfca`,4,6.8,-r,ou),a(`boards`,`#a87b50`,6.8,n,-r,ou),t.box(`plain`,`#f7f5ef`,2*n+.4,.2,2*r+.4,0,i,0);let o=(n,r,a,o,s,c)=>{let l=e.length,u=s?o:a;t.site.wall(`plain`,n,i,r,A(a,0,o),s,c.map(e=>({x:e.at-e.wide/2-u+n/2,y:e.low,w:e.wide,h:e.high-e.low})));for(let t of e.slice(l))t.paint=`#efe9dc`},s=e=>du.filter(t=>t.wall===e);o(2*n+2*iu,iu,0,r+iu/2,0,s(`south`)),o(2*n+2*iu,iu,0,-r-iu/2,0,s(`north`)),o(2*r,iu,-n-iu/2,0,-90,s(`west`)),o(2*r,iu,n+iu/2,0,-90,[]);let c=e=>({at:e,wide:.92,low:0,high:2.08}),[l,u,d]=[-6.2,.8,8.6],[f,p,m,h,g]=[-6.2,-3.8,-1,5.4,8.6];o(2*n,au,0,0,0,[l,u,d].map(c)),o(2*n,au,0,ou,0,[f,p,m,h,g].map(c));let _=(-r+ou)/2,v=r+ou;o(v,au,-5.5,_,-90,[c(-5.2)]),o(v,au,-2,_,-90,[]),o(v,au,4,_,-90,[c(-5.6)]),o(v,au,6.8,_,-90,[c(-5.6)]),o(r,au,-2,r/2,-90,[{at:4.4,wide:4.8,low:0,high:2.35}]),o(r,au,3.5,r/2,-90,[{at:4.1,wide:4.8,low:0,high:2.35}]);let b=(e,n,r,i,a=!0)=>{for(let r of[-1,1])t.box(`plain`,fa,.05,2.1,au+.04,e+r*.485,0,n);t.box(`plain`,fa,1.02,.06,au+.04,e,2.08,n),a&&(t.box(`wood`,`#e9dfcb`,.04,2.03,.86,e+r*.49,.01,n+i*.51),t.ball(`plain`,ga,.03,e+r*.44,1,n+i*.88))};b(l,0,-1,1),b(u,0,1,1),b(d,0,1,1),b(f,ou,1,-1),b(p,ou,1,-1),b(m,ou,1,-1),b(h,ou,-1,-1),b(g,ou,1,-1);for(let[e,n,r]of[[-5.5,-5.2,0],[4,-5.6,0],[6.8,-5.6,0]]){for(let r of[-1,1])t.box(`plain`,fa,au+.04,2.1,.05,e,0,n+r*.485);t.box(`plain`,fa,au+.04,.06,1.02,e,2.08,n+r)}t.box(`wood`,`#2f5d62`,.05,2.08,.95,n-.025,0,-.8).ball(`plain`,`#c9a14a`,.035,n-.09,1,-1.15);for(let t of du){let i=t.high-t.low,a=t.wall===`west`,o=t.wall===`south`?r+iu/2:t.wall===`north`?-r-iu/2:-n-iu/2,s=a?new B(e,o,t.at,90):new B(e,t.at,o);s.box(`glass`,da,t.wide,i,.016,0,t.low,0);for(let e of[-1,1])s.box(`plain`,fa,.06,i,.08,e*(t.wide/2-.03),t.low,0);for(let e of[t.low,t.high-.06])s.box(`plain`,fa,t.wide,.06,.08,0,e,0);s.box(`plain`,fa,.05,i,.05,0,t.low,0);let c=t.wall===`south`?-1:1;if(t.low>.5&&s.box(`plain`,fa,t.wide+.16,.035,.16,0,t.low-.035,c*.15),t.wide>1.5&&t.at!==7){let e=t.wall===`south`?`#d8cbb4`:t.wall===`west`?`#8a9c86`:`#d9a441`;for(let n of[-1,1])for(let r=0;r<3;r++)s.round(`fabric`,e,.06,t.low<.5?2.25:1.6,n*(t.wide/2+.05+r*.09),t.low<.5?.03:.68,c*.19);s.round(`plain`,z,.012,t.wide+.8,0,2.3-(t.wide+.8)/2,c*.19,.012,y(A(0,0,1),Math.PI/2))}}for(let e of uu)for(let n of e.lamps)t.round(`lamp`,`#fff1d6`,.17,.07,n.x,i-.07,n.z,.2)})(hu),function(e){new B(e,-8.6,4).box(`fabric`,`#a65f45`,3,.012,3.2,0,0,0).box(`fabric`,`#d9c7a4`,2.6,.004,2.8,0,.012,0);let t=new B(e,-7.2,4,-90);t.box(`fabric`,`#4d6b70`,2.2,.3,.92,0,.1,0).box(`fabric`,`#4d6b70`,2.2,.5,.22,0,.36,-.35);for(let e of[-1,1])t.box(`fabric`,`#456167`,.2,.5,.92,e*1.1,.1,0).box(`fabric`,`#58797f`,.98,.13,.66,e*.5,.4,.1),t.box(`fabric`,e<0?`#d9a441`:`#c76b4a`,.4,.4,.12,e*.75,.52,-.16,y(A(1,0,0),-.25));t.legs(`wood`,ma,2.2,.9,.1);let n=ya(new B(e,-8.75,4,90),pa,1.15,.6,.42);n.box(`plain`,`#40516b`,.24,.025,.17,-.3,.42,.05).box(`plain`,`#c9bfae`,.21,.02,.15,-.3,.445,.04),n.round(`plain`,_a,.04,.09,.3,.42,.1).box(`plain`,z,.045,.018,.16,.05,.42,-.1);let r=new B(e,-10.75,4,90);r.box(`wood`,ma,2,.42,.4,0,.08,0).box(`wood`,ma,1.8,.08,.3,0,0,0);for(let e of[-1,0,1])r.box(`plain`,pa,.6,.34,.012,e*.64,.12,.205);r.box(`plain`,z,1.45,.83,.04,0,.68,-.12).box(`screen`,`#5fa8d8`,1.4,.78,.006,0,.705,-.098),r.box(`plain`,z,.35,.02,.2,0,.5,-.1).box(`plain`,z,.06,.2,.03,0,.5,-.13),r.box(`plain`,z,.9,.07,.09,0,.5,.08),Sa(e,-9.4,.23,0,1.6,2,ma),fu(e,-7.4,1.5,.065,0,.6,.8,`#c76b4a`);let i=new B(e,-9.9,6.35,145);i.box(`fabric`,`#c08a3e`,.75,.3,.75,0,.12,0).box(`fabric`,`#c08a3e`,.75,.5,.16,0,.4,-.3).legs(`wood`,ma,.7,.7,.12);for(let e of[-1,1])i.box(`fabric`,`#b17d36`,.13,.25,.75,e*.34,.4,0);new B(e,-10.6,1.5).round(`plain`,z,.15,.025,0,0,0).round(`plain`,z,.013,1.5,0,0,0).round(`lamp`,`#ffe2b0`,.2,.26,0,1.45,0,.13),xa(e,-2.5,7.05,1.3),xa(e,-10.5,7.1,1.1),ya(new B(e,-2.35,1,0),pa,.4,1.3,.75),new B(e,-2.35,1).round(`plain`,`#7fa0a8`,.06,.24,0,.75,.3,.08)}(hu),function(e){ya(new B(e,.8,3.6),ma,2.1,1,.75);for(let t of[0,1.6])ba(e,t,2.95,0),ba(e,t,4.25,180);ba(e,2.25,3.1,-60);let t=new B(e,.8,3.6,0,.75);t.round(`plain`,`#e8e2d2`,.12,.05,.62,0,.12,.16).ball(`plain`,`#d2542f`,.04,.6,.075,.1).ball(`plain`,`#7a9c3a`,.04,.66,.075,.15);for(let[e,n]of[[-.8,-.3],[-.8,.3],[.75,-.3]])t.round(`plain`,_a,.1,.012,e,0,n,.13);let n=new B(e,2.5,.3);n.box(`wood`,pa,1.2,.75,.4,0,.1,0).legs(`wood`,ma,1.1,.36,.1);for(let e of[-.3,.3])n.box(`wood`,ha,.56,.66,.012,e,.14,.205).ball(`plain`,z,.014,e*.25,.5,.22);pu(n,-.4,.85,0),fu(e,2.5,1.6,.065,0,.9,.6,`#5f8a8b`),fu(e,-.8,1.5,.065,0,.5,.7,`#d9a441`)}(hu),function(e){let t=`#e9e6df`,n=(e,n,r)=>{let i=r-n,a=(n+r)/2;e.box(`plain`,`#3a3f3d`,i,.1,.52,a,0,-.03).box(`wood`,`#5b7a6a`,i,.76,.58,a,.1,0).box(`plain`,t,i,.04,.62,a,.86,.01);let o=Math.max(Math.round(i/.6),1);for(let t=0;t<o;t++){let r=n+(t+.5)*i/o;e.box(`wood`,`#668876`,i/o-.02,.72,.015,r,.12,.295).box(`plain`,`#c9a14a`,.16,.015,.02,r,.76,.31)}},r=(e,t,n)=>{let r=Math.round((n-t)/.6);for(let i=0;i<r;i++){let a=t+(i+.5)*(n-t)/r;e.box(`wood`,_a,(n-t)/r-.01,.7,.34,a,1.5,-.13).box(`plain`,`#c9a14a`,.02,.12,.02,a+.2,1.54,.05)}},i=new B(e,7,7.2,180);n(i,-3.3,2.4),i.box(`plain`,ga,.75,.012,.42,0,.9,.02).box(`plain`,`#7e868a`,.65,.008,.33,0,.912,.03),i.round(`plain`,ga,.015,.28,0,.9,-.2).box(`plain`,ga,.022,.022,.2,0,1.17,-.11),i.box(`plain`,ga,.58,.74,.02,-1,.11,.305).box(`plain`,z,.5,.05,.01,-1,.78,.318),r(i,1.2,2.4),r(i,-2.9,-1.3),i.round(`plain`,`#c0392b`,.075,.18,1.5,.9,0,.06).box(`plain`,ga,.28,.18,.17,1.95,.9,-.05),i.box(`plain`,z,.24,.34,.3,-1.7,.9,-.05).box(`plain`,`#c89a63`,.3,.02,.2,.75,.9,.05);let a=new B(e,10.7,4.2,-90);n(a,-2.3,-.4),n(a,.4,1.4),a.box(`plain`,`#2a2c2f`,.78,.88,.6,0,0,0).box(`glass`,`#22252a`,.6,.38,.01,0,.28,.306).box(`plain`,ga,.62,.025,.035,0,.72,.32),a.box(`plain`,z,.78,.02,.58,0,.88,0);for(let[e,t]of[[-.2,-.14],[.2,-.14],[-.2,.14],[.2,.14]])a.round(`plain`,`#4a2a26`,.085,.006,e,.9,t);for(let e=0;e<4;e++)a.ball(`plain`,ga,.02,-.24+e*.16,.8,.31);a.box(`plain`,ga,.78,.09,.48,0,1.6,-.06).box(`plain`,ga,.26,1,.26,0,1.69,-.16),a.round(`plain`,`#c0562f`,.11,.13,-.2,.906,.14).box(`plain`,z,.18,.02,.025,-.38,.99,.14),r(a,-2.3,-.5),a.box(`plain`,ga,.48,.28,.36,-1.4,.9,-.08).box(`glass`,`#22252a`,.32,.2,.01,-1.46,.94,.105);let o=new B(e,10.62,1.75,-90);o.box(`plain`,`#d4d7d9`,.9,1.85,.7,0,.02,0);for(let e of[-1,1])o.box(`plain`,`#e2e4e5`,.435,1.15,.03,e*.222,.68,.365).box(`plain`,`#8f9498`,.02,.6,.035,e*.04,.95,.395);o.box(`plain`,`#e2e4e5`,.88,.62,.03,0,.04,.365).box(`plain`,`#8f9498`,.6,.02,.035,0,.58,.395),o.box(`plain`,`#d9a441`,.09,.12,.004,-.25,1.4,.382).box(`plain`,`#c76b4a`,.1,.08,.004,.22,1.5,.382);let s=new B(e,7,3.2);s.box(`wood`,`#40516b`,2,.86,.75,0,0,.05).box(`plain`,t,2.2,.045,1.05,0,.86,-.05);for(let t of[-.65,0,.65])new B(e,7+t,2.42).legs(`wood`,z,.34,.34,.62,.03).round(`wood`,pa,.18,.035,0,.62,0);s.round(`plain`,`#e8e2d2`,.13,.07,-.6,.905,0,.18).ball(`plain`,`#e0b32e`,.045,-.64,1,0).ball(`plain`,`#d2542f`,.045,-.55,1,.04).ball(`plain`,`#d2542f`,.045,-.58,1,-.06),s.round(`wood`,ha,.05,.13,.75,.905,.15),new B(e,4,6.4).round(`plain`,ga,.16,.6,0,0,0).round(`plain`,z,.165,.05,0,.6,0,.12)}(hu),function(e){ya(new B(e,2.8,-.23,180),ma,1.1,.3,.8).round(`plain`,`#7fa0a8`,.05,.22,.3,.8,0,.07).round(`plain`,`#c9a14a`,.07,.03,-.25,.8,0,.1),fu(e,2.8,1.55,-.065,180,.7,.7,`#40516b`),fu(e,-4.9,1.55,-.065,180,.4,.5,`#c76b4a`),fu(e,-9,1.55,-.065,180,.9,.6,`#7a8f5a`),new B(e,4.5,-.8).box(`fabric`,`#6d3f3a`,9,.01,.8,-2,0,0);let t=new B(e,10.2,-1.5);t.box(`wood`,pa,.9,.1,.02,0,1.6,0);for(let[e,n]of[[-.3,`#40516b`],[0,`#9c3b32`],[.3,`#6b6a4a`]])t.box(`fabric`,n,.2,.75,.1,e,.85,.06);for(let e of[-.25,-.13,.15,.27])t.box(`plain`,e<0?z:`#c9bfae`,.09,.08,.25,e,0,.12)}(hu),function(e){new B(e,-8.25,-7.49).box(`plain`,`#7d9180`,5.4,2.7,.012,0,0,0);let t=new B(e,-8.3,-6.4);t.box(`wood`,ma,1.8,.26,2.1,0,.06,0).box(`wood`,ma,1.9,1.05,.06,0,0,-1.03),t.box(`fabric`,_a,1.66,.2,2,0,.32,.02).box(`fabric`,`#c9d3cf`,1.74,.1,1.4,0,.46,.34).box(`fabric`,`#c76b4a`,1.76,.03,.5,0,.555,.75);for(let n of[-1,1]){t.box(`fabric`,`#fbfaf5`,.66,.13,.42,n*.4,.52,-.72,y(A(1,0,0),.2));let r=new B(e,-8.3+n*1.25,-7.2);r.box(`wood`,ma,.45,.38,.4,0,.12,0).legs(`wood`,ma,.42,.38,.12).box(`wood`,pa,.4,.14,.012,0,.32,.205),pu(r,0,.5,0)}let n=new B(e,-9.8,-1.98,180);n.box(`wood`,_a,2,2.15,.58,0,0,0);for(let e of[-.75,-.25,.25,.75])n.box(`wood`,`#e6e0d2`,.48,2.02,.015,e,.06,.295).box(`plain`,z,.015,.25,.02,e+(e*4%2>0?.18:-.18),.95,.31);let r=new B(e,-5.82,-3.7,-90);r.box(`wood`,ma,1,.8,.42,0,.06,0);for(let e=0;e<3;e++)r.box(`wood`,pa,.94,.22,.012,0,.1+e*.25,.215).ball(`plain`,z,.015,0,.21+e*.25,.23);r.box(`wood`,ma,.7,.8,.03,0,1,-.17).box(`glass`,`#cfe3ea`,.62,.72,.006,0,1.04,-.15),new B(e,-8.3,-4.6).box(`fabric`,`#d8cbb4`,2.6,.012,1.6,0,0,0),xa(e,-10.55,-7.05,1.2)}(hu),function(e){let t=new B(e,-4.55,-7.08);t.box(`plain`,_a,1.75,.12,.8,0,0,0);for(let e of[-1,1])t.box(`plain`,_a,1.75,.56,.07,0,0,e*.365).box(`plain`,_a,.09,.56,.8,e*.83,0,0);t.box(`glass`,`#9fd0de`,1.58,.01,.66,0,.34,0).round(`plain`,ga,.015,.14,.72,.56,0).box(`plain`,ga,.14,.02,.02,.64,.69,0),t.ball(`plain`,`#f2c12e`,.05,-.3,.38,.1).ball(`plain`,`#f2c12e`,.03,-.26,.44,.1),new B(e,-2.4,-5.9,-90).box(`plain`,_a,.38,.38,.18,0,.4,-.22).round(`plain`,_a,.13,.36,0,0,.12,.2).round(`plain`,`#fbfaf5`,.21,.035,0,.36,.12);let n=new B(e,-2.32,-3.9,-90);n.box(`wood`,pa,1,.5,.45,0,.32,0).box(`plain`,fa,1.04,.04,.48,0,.82,0).round(`plain`,_a,.17,.09,0,.86,.02,.21),n.round(`plain`,ga,.013,.22,0,.86,-.18).box(`plain`,ga,.02,.02,.13,0,1.07,-.12),n.box(`plain`,z,.8,.9,.02,0,1.2,-.24).box(`glass`,`#cfe3ea`,.76,.86,.006,0,1.22,-.226).round(`plain`,`#c76b4a`,.03,.1,.35,.86,0),new B(e,-5.4,-3.1,90).round(`plain`,ga,.01,.7,0,1.05,.03,.01,y(A(0,0,1),Math.PI/2)).box(`fabric`,`#c76b4a`,.45,.6,.03,0,.82,.03),new B(e,-4.4,-6.2).box(`fabric`,`#e8e2d2`,.9,.018,.5,0,0,0)}(hu),function(e){new B(e,1,-7.49).box(`plain`,`#7fa9c4`,5.9,1,.012,0,0,0);let t=new B(e,-1.45,-6.35);for(let e of[-1,1])for(let n of[-1,1])t.box(`wood`,ha,.07,1.75,.07,e*.43,0,+n);for(let[e,n]of[[.25,`#d9a441`],[1.2,`#9c3b32`]])t.box(`wood`,ha,.86,.06,2,0,e,0).box(`fabric`,_a,.8,.12,1.94,0,e+.06,0).box(`fabric`,n,.83,.05,1.3,0,e+.16,.3).box(`fabric`,fa,.5,.1,.32,0,e+.18,-.75);t.box(`wood`,ha,.03,.12,1.5,.43,1.55,-.2);for(let e=0;e<4;e++)t.box(`wood`,ha,.03,.035,.4,.47,.3+e*.3,.78);ya(new B(e,2.3,-1.98,180),ha,1.2,.55,.65).box(`plain`,`#d2542f`,.22,.02,.3,-.2,.65,0).round(`plain`,`#5f8a8b`,.04,.1,.4,.65,-.1),ba(e,2.3,-2.65,0,`#c0392b`),Sa(e,3.4,-7.3,0,1,.8,ha);let n=new B(e,.4,-3.4);n.box(`plain`,`#d2542f`,.16,.16,.16,0,0,0).box(`plain`,`#2f7fb8`,.16,.16,.16,.2,0,.05,y(P,.5)).box(`plain`,`#e0b32e`,.16,.16,.16,.09,.16,.02,y(P,.2)),n.ball(`plain`,`#e2574c`,.2,2.9,.2,-.3).ball(`fabric`,`#a9794f`,.13,3.2,.93,-3.9).ball(`fabric`,`#a9794f`,.09,3.2,1.12,-3.88);let r=.92*Math.tan(Math.PI/8)+.02;for(let t=0;t<8;t++){let n=(t+.5)/8*Math.PI*2,i=y(A(1,0,0),n);new B(e,1.5,-5.6).site.box(`fabric`,A(1.7,.012,r),A(0,.48000000000000004+Math.cos(n)*.46,Math.sin(n)*.46),i),e[e.length-1].paint=t%2?`#e0b32e`:`#2f7fb8`}}(hu),function(e){for(let[t,n]of[[4.5,0],[5.15,1]]){let r=new B(e,t,-7.17);r.box(`plain`,_a,.6,.85,.6,0,0,0).box(`plain`,`#d5d8da`,.56,.1,.01,0,.73,.305).ball(`plain`,ga,.025,.2,.78,.31),r.round(`plain`,ga,.2,.03,0,.385,.31,.2,va).round(`glass`,n?`#2b2d33`:`#4b6b7a`,.15,.035,0,.3825,.313,.15,va)}new B(e,4.85,-7.33).box(`wood`,ha,1.3,.03,.28,0,1.45,0).round(`plain`,`#2f7fb8`,.07,.24,-.4,1.48,0,.05).round(`plain`,`#d9a441`,.07,.2,-.2,1.48,0,.05).box(`fabric`,fa,.35,.2,.22,.35,1.48,0),new B(e,6.35,-7.05).round(`plain`,_a,.27,1.4,0,.15,0).round(`plain`,z,.2,.15,0,0,0).round(`plain`,`#b87a4b`,.015,1.1,.1,1.55,0),new B(e,4.5,-3.9).round(`plain`,`#8fb0b5`,.2,.32,0,0,0,.27).ball(`fabric`,`#c76b4a`,.15,.06,.32,.03).ball(`fabric`,_a,.14,-.1,.32,-.05);let t=new B(e,6.35,-3.4,90);t.box(`fabric`,`#9fb7bd`,1.15,.035,.36,0,.85,0);for(let e of[-1,1])t.box(`plain`,ga,.03,1.1,.03,0,-.12,e*.1,y(A(0,0,1),e*.68))}(hu),function(e){let t=ya(new B(e,10.55,-4.9,-90),pa,1.6,.75,.74);for(let e of[-1,1])t.box(`plain`,z,.6,.36,.03,e*.32,.86,-.18,y(P,-e*.2)).box(`screen`,e<0?`#6fc79a`:`#8f9fe0`,.57,.33,.005,e*.32-e*.003,.875,-.161,y(P,-e*.2)).box(`plain`,z,.05,.15,.05,e*.32,.74,-.2);t.box(`plain`,`#33363b`,.42,.02,.13,0,.74,.12).box(`plain`,`#33363b`,.06,.025,.1,.32,.74,.12).round(`plain`,`#c76b4a`,.04,.09,-.6,.74,.1),t.box(`plain`,z,.2,.44,.42,.62,0,-.05);let n=new B(e,9.95,-4.6,70);for(let e=0;e<5;e++)n.box(`plain`,z,.05,.04,.28,Math.sin(e*1.2566)*.14,.04,Math.cos(e*1.2566)*.14,y(P,e*1.2566));n.round(`plain`,ga,.025,.36,0,.06,0).box(`fabric`,`#40516b`,.48,.08,.46,0,.42,0).box(`fabric`,`#40516b`,.44,.55,.06,0,.55,-.23),Sa(e,7.03,-3.3,90,1.5,1.9,pa),fu(e,10.94,1.7,-4.9,-90,1,.45,`#2f5d62`),new B(e,7.45,-6.95).box(`plain`,`#b98d5b`,.6,.45,.5,0,0,0).box(`plain`,`#c39a69`,.45,.35,.4,.03,.45,0,y(P,.3)).box(`plain`,`#ad8250`,.4,.4,.4,.62,0,.05,y(P,-.25)),new B(e,8.9,-4.4).box(`fabric`,`#6a7f86`,1.9,.012,2.4,0,0,0)}(hu),mu.site.box(`pad`,A(.4,.02,.4),A(su.position.x,.01,su.position.z));var[gu,_u,vu,yu]=[A(1,0,0),A(-1,0,0),A(0,0,-1),A(0,0,1)];mu.ring(`#12d8ff`,A(-3.4,1.2,5.4),gu,.48),mu.ring(`#ff6a10`,A(.8,1.32,3.6),gu,.42),mu.ring(`#22ff66`,A(6.9,1.35,5.2),gu,.42),mu.ring(`#ff22b4`,A(8.6,1.2,-3.3),vu,.42),mu.ring(`#ffc814`,A(.6,.48,-5.6),_u,.46),mu.ring(`#7a3dff`,A(-3.8,1.25,-3.4),vu,.42),mu.ring(`#ff2430`,A(-8.2,1.25,-5.05),_u,.42),mu.ring(`#22ff66`,A(-6.1,1.05,2.2),yu,.42);var bu=mu.gates,xu=()=>hu,Su=os([[-4.5,1.15,5.4],[-3.4,1.2,5.4],[-2,1.25,5.2],[-.6,1.3,4.1],[.8,1.32,3.6],[2.2,1.35,3.8],[3.6,1.35,4.6],[5.4,1.35,5.2],[6.9,1.35,5.2],[8.4,1.3,5.1],[9.2,1.25,4.2],[8.9,1.2,2.2],[8.6,1.15,.9],[8.6,1.15,0],[8.6,1.15,-.8],[8.6,1.15,-1.6],[8.6,1.2,-3.3],[8.5,1.1,-4.6],[7.9,1.05,-5.5],[6.8,1,-5.6],[5.4,.95,-5.6],[4,.75,-5.6],[2.9,.5,-5.6],[1.6,.48,-5.6],[.6,.48,-5.6],[-.3,.65,-5.1],[-.9,.95,-4],[-1,1.1,-2.7],[-1,1.15,-1.6],[-1.4,1.2,-.85],[-2.4,1.2,-.6],[-3.4,1.2,-.9],[-3.8,1.2,-1.6],[-3.8,1.25,-3.4],[-4,1.2,-4.5],[-4.6,1.15,-5.1],[-5.5,1.15,-5.2],[-6.8,1.2,-5.1],[-8.2,1.25,-5.05],[-9.4,1.2,-4.7],[-9.7,1.15,-3.8],[-8.7,1.15,-3],[-7.2,1.1,-2.9],[-6.3,1.1,-2.4],[-6.2,1.1,-1.6],[-6.2,1.1,-.8],[-6.2,1.1,0],[-6.15,1.05,1],[-6.1,1.05,2.2],[-6,1.05,3.8],[-5.5,1.1,5]].map(([e,t,n])=>A(e,t,n)),8),Cu={x:17,z:11,height:5},wu={position:A(12.5,.03,9),rotation:y(P,Math.PI/2)},Tu={start:21,fade:2,ceiling:7,floor:-1},Eu=`#a9b8dc`,ed=`#1f56ff`,td=`#7a3dff`,nd=`#12a8ff`,rd=`#ffa01c`,[id,ad,od,sd,cd]=[A(-1,0,0),A(1,0,0),A(0,0,-1),A(0,0,1),A(0,-1,0)];function ld(e,t,n,r=.5,i=.5,a=!0){let{x:o,y:s,z:c}=t;e.square(Eu,t,n,r,i,!0,.028);let l=(t,r,i,a)=>e.site.box(`steel`,n.x?A(.03,r,t):A(t,r,.03),n.x?A(o,s+a,c+i):A(o+i,s+a,c));for(let e of[-1,1])l(.17,2*i,e*(r+.085+.012),0),l(2*(r+.17)+.024,.17,0,e*(i+.085+.012));let u=s-i-.17-.012;if(a&&u>.02)for(let e of[-1,1])l(.05,u,e*(r+.085),-s+u/2)}function ud(e,t,n,r,i=2.6){e.led(t,i,A(n,i/2,r),yt,.025),e.site.post(`steel`,.16,.03,A(n,.015,r))}var dd=new ua(Cu.height);(function(e){let{x:t,z:n,height:r}=Cu;e.site.box(`concrete`,A(2*t+.6,.3,2*n+.6),A(0,-.15,0)),e.site.box(`white`,A(2*t+.6,.3,2*n+.6),A(0,r+.15,0));for(let i of[-1,1]){e.site.box(`white`,A(.3,r,2*n),A(i*(t+.15),r/2,0)),e.site.box(`white`,A(2*t+.6,r,.3),A(0,r/2,i*(n+.15)));let[a,o]=[i*(t-.02),i*(n-.02)];for(let[i,s]of[[.12,ed],[r-.05,td]])e.led(s,2*t-.1,A(0,i,o),ca,.02),e.led(s,2*n-.1,A(a,i,0),la,.02);for(let t=-5;t<=5;t++)e.led(t%2?nd:ed,2,A(t*3,2.9,o));for(let t=-3;t<=3;t++)e.led(t%2?nd:ed,2,A(a,2.9,t*3))}for(let t of[-12,-4,4,12])e.site.box(`steel`,A(.18,.18,2*n),A(t,r-.4,0)),e.led(td,2*n-.2,A(t,r-.51,0),la);e.site.box(`pad`,A(.5,.03,.5),A(wu.position.x,.015,wu.position.z))})(dd),ld(dd,A(9,1,9),id,.9,.7),ld(dd,A(2,1,9),id),ld(dd,A(-6,1.7,8.2),id),ld(dd,A(-13.5,1.1,3.5),od),ld(dd,A(-13.5,2.7,-2.5),od),dd.ring(Eu,A(-13.4,1.8,-7.2),cd,.62,!0,`x`),ld(dd,A(-9.3,.9,-8.6),ad),[-7.2,-5,-2.8].forEach((e,t)=>ud(dd,t%2?rd:nd,e,-8.6)),ld(dd,A(0,1.1,-8.6),ad),function(e){let[t,n,r,i,a]=[3.6,7.6,-8.6,.6,1.15],o=(t+n)/2;for(let s of[-1,1])e.site.box(`steel`,A(n-t,a,.03),A(o,a/2,r+s*(i+.03)));e.site.box(`steel`,A(n-t,.03,2*i+.09),A(o,a+.015,r));for(let n=0;n<4;n++)e.square(n%2?nd:ed,A(t+n,a/2,r),ad,i-.01,a/2-.02,!1);e.square(Eu,A(n,a/2,r),ad,i-.01,a/2-.02)}(dd),ld(dd,A(13.8,1.4,-4),sd),ld(dd,A(8.5,1.5,.8),id),ld(dd,A(1,1.1,-1.6),id),ld(dd,A(-6.5,2.4,.4),id,.55,.5,!1),ld(dd,A(-6.5,.95,.4),ad,.55,.5),ld(dd,A(.5,1.1,4.4),ad),ld(dd,A(7.4,1.3,4.8),ad),ud(dd,rd,13,7.1,3);for(let[e,t,n]of[[-10,-3.6,rd],[4.6,-4.6,nd],[-2.4,-4.4,td],[-10.2,4.6,td]])dd.lit(n,A(.8,.8,.8),A(e,.4,t)),dd.lit(n,A(.5,.5,.5),A(e+.1,1.06,t));for(let[e,t]of[[11,-1.6],[-2,1.8]])dd.lit(ed,A(.4,Cu.height,.4),A(e,Cu.height/2,t));var fd=dd.gates,pd=()=>dd.pieces,md=os([[10.4,1,9],[9,1,9],[5.5,1,9],[2,1,9],[-2,1.35,8.8],[-6,1.7,8.2],[-9.5,1.5,7.5],[-12.3,1.25,6],[-13.5,1.1,3.5],[-13.5,1.8,.4],[-13.5,2.7,-2.5],[-13.5,3,-5],[-13.45,2.7,-6.6],[-13.4,1.8,-7.2],[-13,1.05,-7.7],[-11.4,.85,-8.5],[-9.3,.9,-8.6],[-8.3,1,-8.3],[-7.2,1,-7.9],[-5,1.05,-9.3],[-2.8,1.1,-7.9],[-1.4,1.1,-8.4],[0,1.1,-8.6],[1.8,.85,-8.6],[3.6,.6,-8.6],[5.6,.58,-8.6],[7.6,.6,-8.6],[10.2,.95,-8.4],[12.9,1.3,-6.9],[13.8,1.4,-4],[13.3,1.5,-1],[11.4,1.5,.7],[8.5,1.5,.8],[4.8,1.3,-.6],[1,1.1,-1.6],[-2,1.6,-1],[-4.6,2.3,.2],[-6.5,2.4,.4],[-8,2.2,.4],[-8.7,1.6,.4],[-8,1,.4],[-6.5,.95,.4],[-4.4,.95,1.4],[-2,1.05,3.6],[.5,1.1,4.4],[4,1.2,4.7],[7.4,1.3,4.8],[11,1.2,5],[14,1.05,6],[14.6,.95,7.8],[13.6,.95,8.9],[12,.95,9.1]].map(([e,t,n])=>A(e,t,n)),8),hd={x:9,z:6.5,height:3.8},gd={position:A(7,.03,4.7),rotation:yt},_d={start:12,fade:2,ceiling:6,floor:-1},vd=`#12d8ff`,yd=`#ff22b4`,bd=`#ff6a10`,xd=`#22ff66`,Sd=`#7a3dff`,Cd=`#1f56ff`,wd=`#ffc814`,Td=`#ff2430`,[Ed,ef,tf,nf,rf]=[A(-1,0,0),A(1,0,0),A(0,0,-1),A(0,0,1),A(0,-1,0)],af=new ua(hd.height);(function(e){let{x:t,z:n,height:r}=hd;e.site.box(`concrete`,A(2*t+.6,.3,2*n+.6),A(0,-.15,0)),e.site.box(`white`,A(2*t+.6,.3,2*n+.6),A(0,r+.15,0));for(let i of[-1,1]){e.site.box(`white`,A(.3,r,2*n),A(i*(t+.15),r/2,0)),e.site.box(`white`,A(2*t+.6,r,.3),A(0,r/2,i*(n+.15)));let[a,o]=[i*(t-.02),i*(n-.02)];e.led(Sd,2*t-.1,A(0,r-.03,o),ca),e.led(Sd,2*n-.1,A(a,r-.03,0),la);for(let t=-3;t<=3;t++)e.led(t%2?Cd:Sd,1.5,A(t*2.6,2.6,o));for(let t=-2;t<=2;t++)e.led(t%2?Sd:Cd,1.5,A(a,2.6,t*2.6))}e.site.box(`pad`,A(.5,.03,.5),A(gd.position.x,.015,gd.position.z))})(af),af.square(vd,A(7,.9,2.4),tf,.75,.7);for(let e of[-1,1])af.site.post(`steel`,.012,.2,A(7+e*.75,.1,2.4));af.ring(yd,A(7,1.2,-1),tf,.45),af.ring(wd,A(5,.95,-5),Ed,.45),function(e){let[t,n,r,i,a]=[-1,3,-5,.55,1.05],o=(t+n)/2;for(let s of[-1,1])e.site.box(`steel`,A(n-t,a,.03),A(o,a/2,r+s*(i+.03)));e.site.box(`steel`,A(n-t,.03,2*i+.09),A(o,a+.015,r));let s=[Td,bd,wd,xd,vd];s.forEach((o,c)=>{let l=n-c*(n-t)/(s.length-1);e.square(o,A(l,a/2,r),Ed,i-.01,a/2-.02,c===s.length-1)})}(af),af.ring(xd,A(-4.2,2.3,-5),Ed,.45),af.ring(Td,A(-7,1.5,-4.6),rf,.52),function(e){let[t,n,r]=[-7,-2,.78];e.site.box(`planks`,A(1.7,.04,.8),A(t,r,n));for(let i of[-1,1])for(let a of[-1,1])e.site.box(`planks`,A(.05,r,.05),A(t+i*.8,r/2,n+a*.35));e.square(bd,A(t,r/2,n-.42),nf,.8,r/2-.02),e.square(bd,A(t,r/2,n+.42),nf,.8,r/2-.02,!1)}(af),af.square(vd,A(-2.5,.72,.3),ef,.55,.55),af.square(yd,A(-2.5,1.9,.3),Ed,.55,.55);for(let e of[-1,1])af.site.post(`steel`,.012,1.35,A(-2.5,.675,.3+e*.58));af.ring(Cd,A(-6.7,1.2,2.6),nf,.45),[-3.6,-2,-.4,1.2].forEach((e,t)=>af.led(t%2?xd:bd,2.8,A(e,1.4,4.8),yt,.025)),af.ring(xd,A(3.2,1,4.8),ef,.45),function(e){e.ring(Sd,A(2.4,1.5,0),ef,1,!1),e.lit(Cd,A(.36,hd.height,.36),A(4.7,hd.height/2,-2.2)),e.lit(yd,A(.36,hd.height,.36),A(-.1,hd.height/2,-2.5)),e.lit(vd,A(.6,.6,.6),A(4.6,.3,1.7)),e.lit(wd,A(.6,.6,.6),A(3.9,.3,2.2)),e.lit(yd,A(.45,.45,.45),A(4.3,.825,1.9)),e.square(xd,A(.6,.5,2.3),ef,.5,.48,!1)}(af);var of=af.gates,sf=()=>af.pieces,cf=os([[7,.9,3.7],[7,.9,2.4],[7,1.2,-1],[6.9,1.15,-3.2],[6.2,1,-4.6],[5,.95,-5],[4,.7,-5],[3,.52,-5],[1,.52,-5],[-1,.55,-5],[-2.5,1.4,-5],[-4.2,2.3,-5],[-5.8,2.65,-4.95],[-6.8,2.3,-4.7],[-7,1.5,-4.6],[-7,.75,-4.2],[-7,.4,-3.2],[-7,.38,-2.4],[-7,.4,-1.5],[-6.7,.5,-.5],[-5.6,.65,.2],[-4,.72,.3],[-2.5,.72,.3],[-1.3,.85,.3],[-.7,1.4,.3],[-1.2,1.95,.3],[-2.5,1.9,.3],[-4.6,1.7,.4],[-6.2,1.4,1.2],[-6.7,1.2,2.6],[-6.2,1.1,4.1],[-5,1,4.95],[-3.6,1,5.2],[-2,1,4.4],[-.4,1,5.2],[1.2,1,4.4],[3.2,1,4.8],[5,.95,5.2],[6.5,.9,4.7]].map(([e,t,n])=>A(e,t,n)),8),lf={field:{name:`Practice field`,note:`Wide open, with things to fly through.`,drone:`freestyle`,build:function(){let e=[],t=new R(e,0,0);t.box(`grass`,A(1400,2,1400),A(0,-1,0));for(let t of ta)new R(e,t.x,t.z).ball(`grass`,t.radius,A(0,t.height-t.radius,0));return t.box(`pad`,A(1.6,Si,1.6),A(0,Si/2,0)),function(e){for(let[t,n,r,i,a]of[[0,-24,2.2,0,`orange`],[5,-40,3.4,-18,`white`],[-2,-54,2.4,14,`orange`]]){let o=new R(e,t,n,i);o.hoop(a,1.5,.07,A(0,r,0));let s=r-1.5;o.post(`steel`,.05,s,A(0,s/2,0)),o.box(`concrete`,A(.8,.16,.8),A(0,.08,0))}}(e),function(e){for(let t=0;t<6;t++){let n=new R(e,17+t%2*2.5,-14-t*9);n.post(t%2?`white`:`orange`,.06,4.5,A(0,2.25,0)),n.box(t%2?`white`:`orange`,A(.9,.6,.03),A(.5,4.1,0))}}(e),function(e){let t=new R(e,0,-78);t.box(`concrete`,A(30,.35,2.6),A(0,5.5,0));for(let e of[-15.5,-5.2,5.2,15.5])t.box(`concrete`,A(.8,5.33,1.8),A(e,2.665,0));t.box(`concrete`,A(1,.35,2.6),A(-15.5,5.5,0)),t.box(`concrete`,A(1,.35,2.6),A(15.5,5.5,0));let n=y(ea,Math.PI/2);for(let e of[-1.2,1.2]){for(let r of[.55,1.05])t.post(`steel`,.03,31,A(0,5.67+r,e),n);t.box(`concrete`,A(31,.16,.2),A(0,5.75,e));for(let n=-15;n<=15;n+=2.5)t.post(`steel`,.03,1.05,A(n,6.2,e))}}(e),function(e){let t=new R(e,-42,-44,28),[n,r,i,a]=[11,20,4.2,.22],o=[{x:n/2-2,y:0,w:4,h:3.4}];t.wall(`brick`,n,i,a,A(0,0,r/2),0,o,`planks`,.2),t.wall(`brick`,n,i,a,A(0,0,-r/2),0,o,`planks`,.2);let s=[2.2,7,11.4,15.8].map(e=>({x:e,y:1.3,w:2,h:1.7}));t.wall(`brick`,r,i,a,A(-n/2,0,0),90,s,`concrete`),t.wall(`brick`,r,i,a,A(n/2,0,0),90,s.slice(1),`concrete`),t.box(`concrete`,A(n,.06,r),A(0,.03,0));let c=n/2+.5,l=Math.atan2(2.6,c),u=Math.hypot(c,2.6),d=(e,n,r)=>t.box(`roof`,A(u,.1,r-n),A(e*c/2,i+1.3-.1,(n+r)/2),y(ea,-e*l));d(-1,-r/2-.6,r/2+.6),d(1,-r/2-.6,-2.4),d(1,2.4,r/2+.6);for(let e of[-r/2+.2,-3.3,3.3,r/2-.2])t.box(`planks`,A(n,.22,.2),A(0,i-.05,e)),t.box(`planks`,A(.18,2.3000000000000003,.18),A(0,i+1.3-.15,e));let f=e=>y(ea,-e*l),p=(e,t,n)=>A(e*(Math.cos(l)*t-Math.sin(l)*n),i+2.6-.1-Math.sin(l)*t-Math.cos(l)*n,0);for(let e of[-1,1]){for(let n=-r/2+.2;n<=r/2;n+=1.4)(e<0||Math.abs(n)>2.45)&&t.box(`planks`,A(u,.14,.07),{...p(e,u/2,.12),z:n},f(e));for(let n of[-r/2-.62,r/2+.62])t.box(`planks`,A(u+.05,.24,.05),{...p(e,u/2,.05),z:n},f(e));t.post(`steel`,.07,r+1.3,A(e*(c+.06),i-.18,0),y(Ei,Math.PI/2));for(let a of[-r/2+.3,r/2-.3])t.post(`steel`,.045,i-.2,A(e*(n/2+.17),i/2-.1,a));t.box(`concrete`,A(.32,.3,r+.1),A(e*n/2,.15,0));for(let a of[-r/2,r/2])t.box(`brick`,A(.5,i,.5),A(e*n/2,i/2,a))}for(let[e,n]of[[-r/2-.6,-2.4],[2.4,r/2+.6]])t.post(`roof`,.12,n-e,A(0,i+2.6-.06,(e+n)/2),y(Ei,Math.PI/2))}(e),function(e){let t=new R(e,48,-74,12),[n,r,i,a]=[12,3.1,26,4],o=2*r*Math.tan(Math.PI/n)+.12;for(let e=0;e<n;e++){let s=y(P,e/n*Math.PI*2),c=e%6<2,l=c?a:0;t.box(`brick`,A(o,i-l,.35),x(s,A(0,l+(i-l)/2,r)),s),t.box(`concrete`,A(o+.2,.5,.65),x(s,A(0,i+.25,r)),s);for(let e of[9,13.5,18,22.5])t.box(`steel`,A(o+.06,.12,.05),x(s,A(0,e,r+.19)),s);t.box(`concrete`,A(o+.1,.3,.45),x(s,A(0,a+.15,r)),s),c||t.box(`concrete`,A(o+.1,.5,.45),x(s,A(0,.25,r)),s)}}(e),function(e){let t=(e,t,n,r,i,a=0)=>{e.box(t,A(2.44,2.6,12.2),A(n,r+1.3,i),y(P,g(a))),ra(e,t,n,r,i,a,!0)},n=new R(e,38,-30,-35);for(let e of[-1.18,1.18])n.box(`blue`,A(.08,2.6,12.2),A(e,1.3,0));n.box(`blue`,A(2.44,.1,12.2),A(0,.05,0)),n.box(`blue`,A(2.44,.1,12.2),A(0,2.55,0)),ra(n,`blue`,0,0,0,0,!1),t(n,`orange`,0,2.6,1.5),t(n,`green`,4.9,0,0),t(n,`white`,4.9,2.6,-2,4),t(n,`green`,2.5,5.2,0,90)}(e),function(e){let t=new R(e,-20,-20,40),n=y(ea,Math.PI/2);for(let e of[-4.4,-1.2,1.2,3])t.post(`white`,.05,3.2,A(e,1.6,0));t.post(`white`,.05,7.5,A(-.7,3.2,0),n),t.post(`white`,.05,7.5,A(-.7,1.2,0),n);for(let e of[-4.4,3])t.post(`white`,.05,1.8,A(e,.05,0),y(Ei,Math.PI/2))}(e),function(e){let t=new R(e,-14,-108);t.post(`steel`,.14,20,A(0,10,0),yt,.08);let n=y(Ei,Math.PI/2);t.hoop(`orange`,2,.08,A(2.15,9,0),n),t.hoop(`white`,2,.08,A(-2.1,16,0),n)}(e),function(e){let t=E(20),n=[[0,0,20],[0,-40,22],[18,-36,14],[0,-78,22],[-42,-44,19],[48,-74,12],[38,-30,15],[-20,-20,11],[-14,-108,10],[Ti.x,Ti.z,Ti.radius+3]],r=[],i=(e,t,i)=>n.every(([n,r,i])=>Math.hypot(e-n,t-r)>i)&&r.every(([n,r])=>Math.hypot(e-n,t-r)>i),a=(n,a,o,s)=>{for(let c=0,l=0;c<n&&l<n*30;l++){let[n,l]=a();i(n,l,s)&&(r.push([n,l]),ia(e,n,l,t,t()<o),c++)}};a(30,()=>[(t()-.5)*240,(t()-.5)*240],.15,14),a(26,()=>[-62+(t()-.5)*60,40+(t()-.5)*50],.1,6.5),a(480,()=>{let e=t()*Math.PI*2,n=170+t()*95;return[Math.cos(e)*n,Math.sin(e)*n]},.7,5)}(e),e},spawn:Ci,bounds:wi,gates:[],video:480},park:{name:`Trick school`,note:`Open field with 21 tricks to learn, from easy hoops to a full freestyle line. Fly to the green marker.`,drone:`freestyle`,build:function(){let e=[];new R(e,0,0).box(`grass`,A(1400,2,1400),A(0,-1,0));let t=(t,n)=>new R(e,t,n).box(`pad`,A(1.6,Si,1.6),A(0,Si/2,0));t(nl.position.x,nl.position.z);for(let{plan:n,level:r,x:i,z:a}of El){let{look:o}=il[r];n.build(new R(e,i,a),o),t(i,a+sl);let s=new R(e,i+cl.x,a+cl.z,cl.turn);s.box(o,A(cl.width+.2,cl.height+.2,.08),A(0,cl.y,0));for(let e of[-1,1])s.post(`steel`,.05,cl.y,A(e*1.7,cl.y/2,-.1))}for(let t of bc){let{x:n,look:r}=il[t],i=new R(e,n,al+sl+8);for(let e of[-1,1])i.box(r,A(.5,6.4,.5),A(e*6,3.2,0));i.box(r,A(12.5,1.9,.4),A(0,7.2,0))}let n=E(31),r=[],i=(t,i,a,o)=>{for(let s=0,c=0;s<t&&c<t*30;c++){let[t,c]=i();r.some(([e,n])=>Math.hypot(t-e,c-n)<o)||(r.push([t,c]),ia(e,t,c,n,n()<a,0),s++)}};return i(26,()=>[(n()<.5?-1:1)*(84+n()*70),(n()-.5)*280],.2,16),i(420,()=>{let[e,t]=[n()*Math.PI*2,185+n()*85];return[Math.cos(e)*t,Math.sin(e)*t]},.7,5),e},spawn:nl,bounds:rl,gates:[],video:480,school:tu},wild:{name:`Wild valley`,note:`Waterfall, canyon, forest, castle, an unfinished building, and cars to chase round a race track.`,drone:`freestyle`,build:function(){if(yc)return yc;let e=[],t=dc(),n=E(404),{x:r,z:i}=ms.position;return new R(e,r,i,0,5).box(`pad`,A(1.6,.05,1.6),A(0,.025,0)),function(e,t){let n=new R(e,Ts.x,0);for(let[e,r,i]of[[41.3,4.4,1],[36.6,5.4,5],[30.8,6.6,8.5],[23.6,8,11],[15.4,8.6,12.5]]){let a=30-i;for(let[o,s]of[[-10.5,9],[0,12.6],[10.5,9]]){let c=o?-2.6-t()*1.5:0;n.box(`rock`,A(s+1.2,r,a),A(o,e+(o?.7:0),Ts.lip-i-c-a/2),o?b(t()*.05,o>0?.09:-.09,t()*.05):yt)}}for(let e=0;e<34;e++){let r=e%2?1:-1,[i,a]=[2+e/34*38+t()*2,2.4+t()*3];n.box(`rock`,A(a,a*(.8+t()*.8),a),A(r*(8.4+t()*9),i,Ts.lip-3-(41-i)*.16+t()*2.4),b((t()-.5)*.5,t()*3,(t()-.5)*.5))}for(let e of[-1,1])for(let r=0;r<6;r++)n.box(`rock`,A(8+t()*3,9+t()*3,12),A(e*(18+t()*3),4+r*7,Ts.lip-6-r*1.1),b(t()*.12,e*(.3+t()*.2),t()*.12));for(let e=0;e<16;e++){let e=t()*Math.PI;n.ball(`rock`,1+t()*1.4,A(Math.cos(e)*(12+t()*5),.2,Ts.lip+5+Math.sin(e)*(11+t()*5)))}}(e,n),function(e,t,n){let r=new R(e,0,-42),[i,a,o,s]=[15.6,3.2,14,22.6],c=(i-a)/2;for(let e=0;e<=7;e++){let n=-51+e*i,l=Math.min(t.heightAt(n-2,-42),t.heightAt(n+2,-42),t.heightAt(n,-44),t.heightAt(n,-40))-.6,u=e===7?5:0;r.box(`stone`,A(a,s-u-l,4),A(n,(s-u+l)/2,0)),r.box(`stone`,A(a+.7,.6,4.7),A(n,o-.2,0)),r.box(`stone`,A(a+1.2,1.6,5.2),A(n,l+1.4,0)),e<7&&gc(r,`stone`,n+i/2,o,c,s,4,e===6?.45:1)}let l=6*i;for(let e of[-1,1])r.box(`stone`,A(l,1.1,.6),A(-51+l/2,s+.5,e*1.75));for(let e=0;e<9;e++){let[e,a]=[-51+6.5*i+n()*12,(n()-.5)*12];r.box(`stone`,A(1+n()*1.6,1+n(),1+n()*1.4),A(e,t.heightAt(e,-42+a)+.3,a),b(n(),n()*3,n()))}}(e,t,n),function(e,t,n){for(let[t,r,i,a,o]of[[78,-128,27,34,52],[135,-167,22,36,-72],[204,-122,25,36,28]]){let s=new R(e,t,r,o,i);for(let e=0;e<11;e++){let t=e/10-.5,r=3.2+5*Math.abs(t)**1.5*2+n()*.8;s.box(`redrock`,A(a/10+1.6,r,5+n()*2+Math.abs(t)*4),A(t*a,1.6-9*t*t-r*.2,(n()-.5)*.8),b(n()*.16,n()*.3,-t*.5))}}let[r,i]=[A(147,0,-146),A(171,0,-149)],a=[r,i].map(e=>A(e.x,34,e.z)),o=Math.atan2(-(i.z-r.z),i.x-r.x),s=new R(e,(r.x+i.x)/2,(r.z+i.z)/2,o*180/Math.PI,0),c=Math.hypot(i.x-r.x,i.z-r.z)+10,l=e=>a[0].y-3*(1-(2*e/c)**2);for(let e=0;e<46;e++){let t=((e+.5)/46-.5)*c,n=Math.atan2(l(t+.1)-l(t-.1),.2);s.box(`planks`,A(.55,.07,1.5),A(t,l(t),0),y(_s,n));for(let r of[-1,1])s.box(`bark`,A(c/46+.05,.05,.05),A(t,l(t)+1.05,r*.8),y(_s,n)),e%3==0&&s.box(`bark`,A(.03,1.05,.03),A(t,l(t)+.52,r*.8))}for(let e of[-1,1])for(let t of[-1,1])s.post(`bark`,.13,4,A(e*c/2,a[0].y-.4,t*.8));for(let r=0;r<26;r++){let[r,i]=nc[Math.floor(n()*(nc.length-1))],[a,o]=[r+(n()-.5)*14,i+(n()-.5)*14];ic().nearest(a,o).away<14||new R(e,a,o,0,t.heightAt(a,o)).ball(`redrock`,.6+n()*1.5,A(0,.2,0))}}(e,t,n),function(e,t){for(let[n,r,i,a]of[[-104,128,21,3.6],[-120,152,27,4.4],[-146,124,16,3.2],[-98,146,11,2.6]]){let o=new R(e,n,r),s=a*1.25;for(let e=-2;e<i;){let n=4+t()*3,r=a*(1.2-e/i*.6)*(.75+t()*.45);o.post(`rock`,s,n+.4,A((t()-.5)*.5,e+n/2,(t()-.5)*.5),b(t()*.05,t()*3,t()*.05),r),s=r*(.95+t()*.15),e+=n}}let n=new R(e,-130,132,35);for(let e=0;e<=14;e++){let r=e/14*Math.PI,i=3.4+2.2*Math.abs(Math.cos(r))+t()*.6;n.box(`rock`,A(i,3.9,i+1.2),A(-Math.cos(r)*11,-1+Math.sin(r)*14,(t()-.5)*.7),b(t()*.2,t()*.5,Math.PI-r+t()*.2))}}(e,n),function(e,t){let n=new R(e,ac.shell[0],ac.shell[1],0,5.5),[r,i,a,o]=[30,18,3.8,.35],s=(e,t)=>{let a=[...new Set([-r/2,r/2,...t.flatMap(([e,t])=>[e,t])])].sort((e,t)=>e-t);for(let r=0;r<a.length-1;r++){let[s,c]=[a[r],a[r+1]],l=t.find(([e,t])=>s>=e&&c<=t),u=(t,r)=>r-t>.01&&n.box(`concrete`,A(c-s,o,r-t),A((s+c)/2,e-o/2,(t+r)/2));l?(u(-i/2,l[2]),u(l[3],i/2)):u(-i/2,i/2)}},c=[8,12.5,-5,1.5],l=[-9.5,-4.5,-3,3.5];n.box(`concrete`,A(r+2,.12,i+2),A(0,.06,0));for(let e=1;e<=4;e++)s(e*a,e===4?[l,[1,4.5,2,6]]:[l,c]);for(let e=0;e<4;e++)for(let t of[-14.6,-10.2,-3.8,.6,7.4,14.6])for(let r of[-8.6,0,8.6])(r!==0||t!==.6)&&n.box(`concrete`,A(.45,a-o,.45),A(t,e*a+(a-o)/2,r));let u=a-o,d=(e,t=2.4)=>({x:e,y:.9,w:t,h:1.7}),f=(e,t=2.4)=>({x:e,y:0,w:t,h:2.6});n.wall(`brick`,14,u,.2,A(-8,0,i/2-.2),0,[f(2),d(6.5),d(10.4)],`concrete`),n.wall(`brick`,11,u,.2,A(9.4,a,i/2-.2),0,[d(1.4),d(6.2,3)],`concrete`),n.wall(`brick`,14,u,.2,A(-8,2*a,i/2-.2),0,[d(1.5),{x:6,y:0,w:5,h:u}],`concrete`),n.wall(`brick`,22,u,.2,A(-3.6,a,-i/2+.2),0,[d(2),d(7),{x:12,y:.4,w:4,h:2.6},d(18)],`concrete`),n.wall(`brick`,12,u,.2,A(8.6,0,-i/2+.2),0,[f(4.5,3)],`concrete`),n.wall(`brick`,i-1,u,.2,A(-r/2+.2,0,0),90,[f(7)],`concrete`),n.wall(`brick`,i-1,u,.2,A(r/2-.2,2*a,0),90,[d(2),d(7),d(12)],`concrete`),n.wall(`brick`,8,u,.15,A(.6,a,4.5),90,[f(2.8)]),n.wall(`brick`,9,u,.15,A(3,2*a,-1),0,[f(3)]);for(let e of[-14.6,-10.2,-3.8,.6,7.4,14.6])for(let t of[-8.6,8.6])for(let r of[-.12,.12])n.post(`steel`,.018,1.3,A(e+r,4*a+.6,t+r));n.wall(`concrete`,10,2.6,.25,A(9.5,4*a,i/2-.3),0,[{x:3,y:.5,w:3,h:1.6}]);for(let e=0;e<6;e++){if(e<3)for(let t=0;t<11;t++)n.box(`concrete`,A(2,.2,.36),A(9.2+e%2*2.1,e*a+(t+1)*a/11-.1,e%2?1.2-t*.5:-4.3+t*.5));n.box(`brick`,A(.5+t(),.5,.5+t()),A(-12+t()*26,.3,10.5+t()*3),b(t(),t()*3,t()))}let p=new R(e,12,178,25,5.5);for(let[e,t]of[[-2.6,1.25],[0,1.25],[2.6,1.25],[-1.3,3.45],[1.3,3.45]])for(let n=0;n<12;n++){let r=n/12*hc;p.box(`concrete`,A(.66,.16,7),A(e+Math.sin(r)*1.16,t+Math.cos(r)*1.16,0),y(_s,-r))}let m=new R(e,ac.crane[0],ac.crane[1],18,5.5),[h,v]=[1.15,46],S=(t,n,r,i,a,o,s)=>{for(let e of[-1,1])for(let i of[-1,1])m.box(s,A(.16,r-n,.16),t((n+r)/2,e*o,i*o),a);for(let c=n;c<r-.1;c+=i){let[r,l]=[Math.atan2(2*o,i),Math.hypot(i,2*o)],u=Math.round((c-n)/i)%2?1:-1,d=c+i/2,f=(t,n)=>e.push({look:s,shape:{kind:`box`,center:m(t),rotation:h(n),half:A(.045,l/2,.045)}}),p=y(P,g(18)),m=e=>{let t=x(p,e);return A(t.x+ac.crane[0],t.y+5.5,t.z+ac.crane[1])},h=e=>_(p,e);for(let e of[-1,1])f(t(d,e*o,0),_(a,y(gs,u*r))),f(t(d,0,e*o),_(a,y(_s,u*r)))}};m.box(`concrete`,A(6,.5,6),A(0,.25,0)),S((e,t,n)=>A(t,e,n),3.4,v,2.84,yt,h,`yellow`);for(let e of[-1,1])for(let t of[-1,1])m.box(`yellow`,A(.2,3.2,.2),A(e*h,1.9,t*h));S((e,t,n)=>A(e,v+1.2-t,n),-13,40,2.65,y(_s,-Math.PI/2),.75,`yellow`),m.box(`concrete`,A(3,2.4,2),A(-11.5,v-.6,0)),m.box(`white`,A(1.6,2,1.4),A(1.6,v-.8,1.9)),m.post(`yellow`,.12,7,A(0,v+5,0));for(let e of[26,-11]){let t=Math.hypot(e,6.4);m.post(`steel`,.03,t,A(e/2,v+5.2,0),y(_s,Math.atan2(e,-6.4)))}for(let e of[-.25,.25])m.post(`steel`,.02,20,A(29,v-9.7,e));m.box(`yellow`,A(.5,.9,.7),A(29,v-20,0)),m.hoop(`steel`,.35,.06,A(29,v-20.8,0))}(e,n),function(e,t){let[n,r]=ac.castle;[[-19,-19],[19,-19],[19,19],[-19,19]].forEach(([i,a],o)=>function(e,t,n,r,i,a,o,s){let c=new R(e,t,n,0,r),l=8*Math.tan(Math.PI/14)+.2,u=Math.floor(s()*14);for(let e=0;e<14;e++){let t=y(P,e/14*hc),n=o.includes(e)?3.6:-1,r=Math.min((e-u+14)%14,(u-e+14)%14),s=a*(r<3?.55+r*.12:1)+(e%2?.9:0),d=e%4==2&&s>a*.9,f=(e,n)=>c.box(`stone`,A(l,n-e,.8),x(t,A(0,(e+n)/2,i)),t);d?(f(n,a*.55),f(a*.55+2.2,s)):f(n,s)}}(e,n+i,r+a,30,4,[15,19,13,17][o],[(o*4+1)%14,(o*4+8)%14],t));let i=new R(e,n,r,0,30),a=(e,t,n,r,a)=>{i.wall(`stone`,31,r+1,1.4,A(e,-1,t),n,a.map(e=>({...e,y:e.y?e.y+1:0,h:e.y?e.h:e.h+1})),`stone`,.45)};a(0,19,0,8,[{x:13,y:0,w:5,h:5.4}]),a(0,-19,0,8,[{x:4,y:3,w:2,h:3},{x:12,y:2.2,w:9,h:20}]),a(19,0,90,8,[{x:7,y:0,w:3.4,h:3.6},{x:20,y:4,w:6,h:20}]),a(-19,0,90,8,[{x:9,y:2.5,w:2.4,h:3},{x:18,y:2.5,w:2.4,h:3}]);for(let e=0;e<9;e++)i.box(`stone`,A(1.3,1.1,1.4),A(-13.6+e*3.4,8.5,19)),i.box(`stone`,A(1.44,.16,1.6),A(-13.6+e*3.4,9.1,19));for(let e of[-1,1])i.box(`stone`,A(31,.24,.2),A(0,7.7,19+e*.76));let o=new R(e,n-4,r-4,0,30);for(let t of[-5,5]){for(let e=0;e<4;e++)o.box(`stone`,A(1.4,9.6,1.4),A(-8.4+e*5.6,4.3,t));for(let i=0;i<3;i++)gc(new R(e,n-4,r-4+t,0,30),`stone`,-5.6+i*5.6,6,2.05,9.4,1.3)}o.wall(`stone`,10,12,1,A(-9.4,-1,0),90,[{x:3.4,y:1,w:3.2,h:4.4}]);for(let e=0;e<14;e++){let[e,n]=[t()*hc,8+t()*19];i.box(`stone`,A(.7+t()*1.2,.7+t()*.6,.7+t()),A(Math.cos(e)*n,.2,Math.sin(e)*n),b(t()*.6,t()*3,t()*.6))}}(e,n),function(e,t,n){for(let[t,n,r,i]of oc){let a=new R(e,t,n,i,r),[o,s,c]=[7,5.4,2.6];a.box(`planks`,A(o+1.6,.3,s+3),A(0,.05,.7)),a.wall(`planks`,o,c,.2,A(0,.2,s/2),0,[{x:1,y:0,w:1.5,h:2.2},{x:4,y:.8,w:1.8,h:1.2}],`bark`,.1),a.wall(`planks`,o,c,.2,A(0,.2,-s/2),0,[{x:2.6,y:.7,w:1.8,h:1.3}],`bark`,.1),a.wall(`planks`,s,c,.2,A(-o/2,.2,0),90,[]),a.wall(`planks`,s,c,.2,A(o/2,.2,0),90,[{x:1.8,y:.7,w:1.8,h:1.3}],`bark`,.1);for(let e of[-1,1])for(let t of[-1,1])a.box(`bark`,A(.3,c,.3),A(e*o/2,.2+c/2,t*s/2));a.box(`stone`,A(1.1,.16,1.1),A(-o/2+1,5.45,-s/2-.4));let[l,u]=[s/2+1.1,1.7];for(let e of[-1,1])a.box(`roof`,A(o+1,.12,Math.hypot(l,u)),A(0,.2+c+u/2-.3,e*l/2),y(gs,e*Math.atan2(u,l)));a.box(`stone`,A(.9,5.4,.9),A(-o/2+1,2.7,-s/2-.4));for(let e of[-o/2+.2,o/2-.2])a.post(`bark`,.09,c+.2,A(e,.2+c/2,s/2+1.3))}let r=new R(e,sc.x,sc.z,20,sc.y);for(let e of[-1,1])for(let t of[-1,1]){let n=b(-t*.055,0,e*.055);r.post(`bark`,.17,19,A(e*2.6,9.5,t*2.6),n)}for(let e=0;e<4;e++){let[t,n]=[2.4+e*4.6,3.1-e*.26];for(let e of[-1,1])for(let i of[-1,1]){let a=Math.hypot(2*n,4);r.box(`bark`,A(.1,a,.1),A(0,t+2,e*n),y(_s,i*Math.atan2(2*n,4))),r.box(`bark`,A(.1,a,.1),A(e*n,t+2,0),y(gs,i*Math.atan2(2*n,4)))}}r.box(`planks`,A(6.6,.2,6.6),A(0,19,0));for(let e of[0,90,180,270]){let t=y(P,g(e));r.box(`planks`,A(4.2,.95,.12),x(t,A(0,19.6,2.05)),t),r.box(`bark`,A(.14,2.6,.14),x(t,A(2.05,20.4,2.05)),t),r.box(`bark`,A(6.6,.07,.07),x(t,A(0,20.05,3.25)),t),r.box(`bark`,A(.07,1,.07),x(t,A(3.25,19.55,3.25)),t)}r.post(`roof`,4,1.6,A(0,22.5,0),yt,.1);for(let[r,i,a,o,s]of[[-86,-48,25,1.7,17],[-150,28,110,1.9,20],[-70,30,70,1.6,14]]){let[c,l]=[t.heightAt(r,i),0],u=new R(e,r,i,a,Math.max(c,t.heightAt(r+5*Math.sin(g(a)),i+5*Math.cos(g(a))),t.heightAt(r-5*Math.sin(g(a)),i-5*Math.cos(g(a))))+o-.35);for(let e=0;e<14;e++){let t=e/14*hc;u.box(`bark`,A(.48*o,.3,s*(.92+n()*.1)),A(Math.sin(t)*o,Math.cos(t)*o+l,(n()-.5)*.7),y(_s,-t))}}}(e,t,n),function(e,t){let n=ic(),r=n.points.length,i=(e,t)=>n.spot(e*n.step,t),a=e=>Math.atan2(e.x,e.z)*180/Math.PI;for(let t=0;t<r;t+=2){let{bend:r}=i(t,0);for(let o of[-1,1]){if(!(Math.abs(r)<.004||Math.sign(r)===o))continue;let{at:s,along:c}=i(t,o*9);if(n.nearest(s.x,s.z).away<8.4)continue;let l=new R(e,s.x,s.z,a(c),s.y),u=Math.abs(r)>.018;l.box(u?t%8<4?`red`:`white`:`steel`,A(u?.5:.08,u?.9:.35,4.25),A(0,u?.4:.6,0)),u||l.box(`steel`,A(.1,.8,.1),A(0,.3,0))}}let o=(t,n,r,o)=>{let{at:s,along:c}=i(t,0),l=new R(e,s.x,s.z,a(c),s.y);for(let e of[-8,8])for(let t of[-r/2,r/2])l.box(`steel`,A(.3,n,.3),A(e,n/2-.2,t));l.box(o,A(17,.3,r+.4),A(0,n,0));for(let e of[-r/2,r/2])l.box(o,A(17,1.1,.1),A(0,n+.7,e));return l},s=o(0,6.2,1.6,`white`);for(let e=0;e<5;e++)s.ball(`red`,.16,A(-1.6+e*.8,5.8,-.95));o(Math.round(r*.24),6.6,2.4,`blue`),o(Math.round(r*.62),6.6,2.4,`orange`);let c=Math.round(r*.7);for(let t=c;t<c+20;t++){let{at:n,along:r}=i(t,0),o=new R(e,n.x,n.z,a(r),n.y);o.box(`concrete`,A(17,.4,2.2),A(0,6.2,0)),o.box(`concrete`,A(.4,6.4,2.2),A(8.3,3,0)),t%3==0&&o.box(`concrete`,A(.6,6.4,.6),A(-8.2,3,0)),o.box(`concrete`,A(.4,.7,2.2),A(-8.2,.2,0))}let l=new R(e,ac.paddock[0],ac.paddock[1],0,5);for(let e=0;e<9;e++)l.box(e%2?`blue`:`concrete`,A(34,.5,1.2),A(0,.5+e*.5,-8+e*1.15));for(let e=0;e<9;e++)l.box(`concrete`,A(.4,.5+e*.5,1.15),A(-14,(.5+e*.5)/2,-8+e*1.15));for(let e of[-16,-5.4,5.4,16])l.box(`steel`,A(.3,9.4,.3),A(e,4.7,2.6)),l.box(`steel`,A(.2,.2,12),A(e,9.2,-2.6),y(gs,.07));l.box(`white`,A(35,.15,13),A(0,9.5,-2.6),y(gs,.07));let u=new R(e,112,150,0,t.heightAt(112,150)-.2),[d,f,p]=[32,8,3.6];u.wall(`white`,d,p,.25,A(0,0,f/2),0,[0,1,2,3,4,5].map(e=>({x:1+e*5.2,y:0,w:4,h:2.9})),`steel`,.12),u.wall(`white`,d,p,.25,A(0,0,-f/2),0,[{x:6.4,y:0,w:3.6,h:2.7},{x:22,y:0,w:3.6,h:2.7}],`steel`,.12);for(let e of[-d/2+.1,0,d/2-.1])u.post(`steel`,.05,p,A(e,p/2,-f/2-.2));for(let e of[-d/2,d/2])u.box(`white`,A(.25,p,f),A(e,p/2,0));u.box(`orange`,A(d+1.4,.3,f+2.4),A(0,p+.15,.5))}(e,t),_c(e,48,62,22,`orange`),_c(e,-70,74,-70,`blue`),function(e,t,n){let r=[],i=[[-86,-48],[-150,28],[-70,30]],a=(e,n,a,o)=>{for(let s=0,c=0;s<e&&c<e*25;c++){let[e,c]=a();Math.max(Math.abs(e),Math.abs(c))>246||vc(e,c,2)||t.normalAt(e,c).y<.8||i.some(([t,n])=>Math.hypot(e-t,c-n)<12)||r.some(([t,r])=>Math.hypot(e-t,c-r)<n)||(r.push([e,c]),o(e,c,t.heightAt(e,c)),s++)}},o=(e,t,r,i)=>()=>[ys(e,t,n()),ys(r,i,n())];a(20,11,o(-150,-64,-62,-28),(t,r,i)=>{let a=n()*360;xi(e,`giant`,t,r,i-.4,a,27+n()*9)});let s=t=>(r,i,a)=>ia(e,r,i,n,n()<t,a);a(330,4.6,o(-205,-62,-75,88),s(.85)),a(90,5,o(-244,60,-245,-128),s(.95)),a(60,6,o(60,244,-245,-100),s(1)),a(46,9,o(-58,60,-86,140),s(.15)),a(60,7,o(40,235,-95,235),s(.35)),a(170,5,()=>{let[e,t]=[n()*hc,196+n()*48];return[Math.cos(e)*t*1.18,Math.sin(e)*t*1.18]},s(.8)),a(60,5,o(-200,215,-98,215),(t,r,i)=>new R(e,t,r,0,i).ball(`rock`,.5+n()**2*2.2,A(0,.1,0)))}(e,t,n),yc=e},spawn:ms,bounds:hs,gates:[],video:480,ground:dc,cars:pc},hall:{name:`Neon whoop hall`,note:`Dark indoor course. The flashing gate is the next one.`,drone:`whoop`,build:sf,spawn:gd,bounds:_d,gates:of,video:32},track:{name:`Whoop race track`,note:`Big indoor track with 16 gates. Fly to the green one. Red means you are coming at it backwards.`,drone:`whoop`,build:pd,spawn:wu,bounds:Tu,gates:fd,video:50,signals:!0},house:{name:`House`,note:`Every room, with the doors left open. A few hoops make a lap.`,drone:`whoop`,build:xu,spawn:su,bounds:cu,gates:bu,video:36,dog:{x:2.3,z:6.3,yaw:Math.PI/2,half:ru}},gym:{name:`Climbing gym`,note:`Three floors for freestyle: arches, caves, bridges, stairs and long dives. No gates, just fly.`,drone:`whoop`,build:rs,spawn:Ea,bounds:eo,gates:[],video:62}},uf=[.7,1.5],df=[.3,1.5],ff=[.4,2.5],pf={dry:`Dry`,wet:`After rain`,rain:`Raining`},mf=`fpv.settings`,hf=()=>({map:`field`,drone:`freestyle`,throttleLimit:{freestyle:1,whoop:.75,camera:1},build:{freestyle:he(`freestyle`),whoop:he(`whoop`),camera:he(`camera`)},gravity:{freestyle:1,whoop:1,camera:1},flight:{flightMode:`Acro`,throttleMode:`HoverCenter`,sport:!1,rates:{roll:gt(),pitch:gt(),yaw:gt()},infiniteBattery:!1},cameraTilt:30,fov:95,volume:.8,quality:`medium`,showFps:!1,showProps:!0,weather:`wet`,blur:.4,particles:!0,fisheye:.4,footage:!0,mode:`free`,dog:`good`,ghost:`best`,analog:!1,videoRange:1,carSpeed:1,sticks:yr(),messages:hr(null)}),gf=(e,t)=>({...ve(t,e.build[t]),gravity:e.gravity[t]});function _f(e){let t=hf();if(typeof e!=`object`||!e)return t;let n=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?h(e,n,r):t;e.map&&Object.hasOwn(lf,e.map)&&(t.map=e.map),e.drone&&Object.hasOwn(de,e.drone)&&(t.drone=e.drone);for(let r of Object.keys(de))t.build[r]=ge(r,e.build?.[r]),t.gravity[r]=n(e.gravity?.[r],1,...uf),t.throttleLimit[r]=n(e.throttleLimit?.[r],t.throttleLimit[r],it(gf(t,r)),1);t.flight.sport=e.flight?.sport===!0,t.cameraTilt=n(e.cameraTilt,t.cameraTilt,0,70),t.fov=n(e.fov,t.fov,60,130),t.volume=n(e.volume,t.volume,0,1),(e.quality===`low`||e.quality===`medium`||e.quality===`high`)&&(t.quality=e.quality),t.showFps=e.showFps===!0,t.showProps=e.showProps!==!1,(e.ghost===`best`||e.ghost===`last`||e.ghost===`off`)&&(t.ghost=e.ghost),e.weather&&Object.hasOwn(pf,e.weather)&&(t.weather=e.weather),t.blur=n(e.blur,t.blur,0,1),t.particles=e.particles!==!1,t.fisheye=n(e.fisheye,t.fisheye,0,1),t.footage=e.footage!==!1,e.mode===`dog`&&(t.mode=`dog`),e.dog&&Object.hasOwn(ii,e.dog)&&(t.dog=e.dog),t.analog=e.analog===!0,t.videoRange=n(e.videoRange,1,...ff),t.carSpeed=n(e.carSpeed,1,...df),t.sticks=function(e){let t=yr();if(typeof e!=`object`||!e)return t;for(let n of vr){let r=e[n];typeof r==`number`&&Number.isFinite(r)&&(t[n]=h(r,_r[n][0],_r[n][1]))}t.show=e.show!==!1,t.cross=e.cross!==!1,e.shape===`round`&&(t.shape=e.shape),(e.mode===1||e.mode===3||e.mode===4)&&(t.mode=e.mode);for(let n of[`dotColour`,`frameColour`]){let r=e[n];typeof r==`string`&&/^#[0-9a-f]{6}$/i.test(r)&&(t[n]=r)}return t}(e.sticks),t.messages=hr(e.messages),e.flight&&[`Acro`,`Angle`].includes(e.flight.flightMode)&&(t.flight.flightMode=e.flight.flightMode),t.flight.infiniteBattery=e.flight?.infiniteBattery===!0;for(let r of[`roll`,`pitch`,`yaw`]){let i=e.flight?.rates?.[r],a=t.flight.rates[r];a.rcRate=n(i?.rcRate,a.rcRate,.1,3),a.superRate=n(i?.superRate,a.superRate,0,.95),a.expo=n(i?.expo,a.expo,0,1)}return t}var vf=e=>or(mf,e),yf=`fpv.presets`,bf=60,xf=(e,t,n,r,i)=>({name:e,paint:{frame:t,props:n,motors:r,trim:i}}),Sf=[xf(`Carbon`,`#1b1d20`,`#ff7a2c`,`#c0392b`,`#f08a24`),xf(`Ice`,`#e8edf0`,`#7fd4ff`,`#3f7fae`,`#bfe9ff`),xf(`Toxic`,`#17191a`,`#a6ff1f`,`#2b2f31`,`#7dff3a`),xf(`Vapor`,`#2a1a4a`,`#ff4fd0`,`#28c8ff`,`#8f5bff`),xf(`Lava`,`#241312`,`#ff3b1f`,`#ffb020`,`#d81f12`),xf(`Gold`,`#101114`,`#d9b45a`,`#c9a14a`,`#f0d48a`),xf(`Bubblegum`,`#ffd3e6`,`#ff7ab8`,`#8fd8ff`,`#ff9fcb`),xf(`Forest`,`#39452f`,`#c9a14a`,`#6b523d`,`#7a9c3a`)],Cf=(e,t,n,r,i,a)=>({...he(t),name:e,drone:t,size:n,throttleLimit:r,gravity:1,cameraTilt:i,fov:a}),wf=[Cf(`Stock 5″`,`freestyle`,5,1,30,95),Cf(`Snappy 3″`,`freestyle`,3,.85,25,100),Cf(`Long range 7″`,`freestyle`,7,.9,20,90),Cf(`First flights`,`freestyle`,5,.55,15,95),Cf(`Stock 65`,`whoop`,65,.75,30,95),Cf(`Calm indoor`,`whoop`,65,.65,15,100),Cf(`Race 75`,`whoop`,75,1,35,95),Cf(`Stock`,`camera`,100,1,30,95),Cf(`Big and steady`,`camera`,140,1,30,95)],Tf=e=>Array.isArray(e)?e.filter(e=>typeof e==`object`&&!!e&&typeof e.name==`string`&&e.name.trim()).slice(0,bf):[],Ef=e=>e.name.trim().slice(0,24),ep=(e,t,n)=>({...ge(t,e.build[t]),name:n,drone:t,throttleLimit:e.throttleLimit[t],gravity:e.gravity[t],cameraTilt:e.cameraTilt,fov:e.fov,rates:structuredClone(e.flight.rates)});function tp(e,t){let n=e=>e.name.toLowerCase()===t.name.toLowerCase()&&e.drone===t.drone;return(e.some(n)?e.map(e=>n(e)?t:e):[...e,t]).slice(-60)}var np=e=>or(yf,e),rp=(e,t)=>{let n=hf();e.build[t]=n.build[t],e.gravity[t]=n.gravity[t],e.throttleLimit[t]=n.throttleLimit[t]};function V(e,t={},...n){let r=Object.assign(document.createElement(e),t);return r.append(...n),r}var ip=(e,t,n=``)=>V(`button`,{type:`button`,className:n,onclick:t},e);function ap(e,t,n,r,i,a,o){let s=V(`output`,{},`${a()}${i}`),c=V(`input`,{type:`range`,min:`${t}`,max:`${n}`,step:`${r}`});return c.value=`${a()}`,c.oninput=()=>{o(Number(c.value)),s.textContent=`${a()}${i}`},V(`label`,{className:`field`},e,c,s)}var op={freestyle:{frame:`Frame`,props:`Props`,motors:`Motors`,trim:`Strap and trim`},whoop:{frame:`Frame and guards`,props:`Props`,motors:`Motors`,trim:`Canopy`},camera:{frame:`Body`,props:`Props`,motors:`Motors`,trim:`Details`}},sp=3.5,cp=3.3,lp=2;function up(e){let t=Math.floor(e*100+1e-6);return`${Math.floor(t/6e3)}:${String(Math.floor(t/100)%60).padStart(2,`0`)}.${String(t%100).padStart(2,`0`)}`}var dp=class{lines={};notice=``;noticeUntil=0;splitUntil=0;armedUntil=0;phase=`Disarmed`;root;constructor(e){this.root=e;let t=(t,n,r)=>{let i=V(`span`,{className:n});i.style.top=`${r}%`,e.append(i),this.lines[t]=i};t(`mode`,`left`,8),t(`gate`,`left small`,12),t(`clock`,`mid huge`,8),t(`laps`,`mid small`,13.5),t(`trick`,`mid big`,8),t(`tip`,`mid`,12.5),t(`dog`,`mid big`,18),t(`split`,`mid big`,18),t(`timer`,`right`,8),t(`extra`,`right small`,12),t(`signal`,`right small`,16),t(`speed`,`left big`,50),t(`altitude`,`right big`,50),t(`voltage`,`left big`,90),t(`used`,`left small`,94),t(`throttle`,`right big`,90),t(`cross`,`mid`,50),t(`status`,`mid message`,25),t(`hint`,`mid small`,31),this.set(`cross`,`-- + --`),this.lines.cross.style.opacity=`0.65`}show(e){this.root.hidden=!e}notify(e,t,n){this.notice=e,this.noticeUntil=n+t}split(e,t){this.set(`split`,`${e<0?`-`:`+`}${Math.abs(e).toFixed(2)}`),this.lines.split.classList.toggle(`good`,e<0),this.lines.split.classList.toggle(`warn`,e>=0),this.splitUntil=t+2}update(e,t,n){let{state:r,phase:i,settings:a,config:o}=t,{camera:s}=o,{messages:c}=n;i===`Armed`&&this.phase===`Disarmed`&&(this.armedUntil=e+lp),this.phase=i;let l=n.corners?`Hold both sticks down and inward to start`:n.controller?`Arm with your switch or G`:`G: arm`,u=r.voltage/o.cells,d=Math.floor(t.flightTime);this.set(`mode`,s?`${a.sport?`SPORT`:`NORMAL`}  CAM ${Math.round(n.gimbal)}°`:a.flightMode.toUpperCase());let{course:f,chase:p}=n;this.set(`gate`,f?`GATE ${f.next+1}/${f.count}`:``),this.set(`trick`,n.trick?.name??``),this.set(`tip`,n.trick?.tip??``),this.set(`dog`,p?p.waiting?`Take off and the dog wakes up`:`${p.crouching?`DODGE!`:`DOG`} ${p.far.toFixed(1)} m ${(e=>Math.abs(e)<.6?`▲`:Math.abs(e)>2.4?`▼`:e>0?`▶`:`◀`)(p.bearing)}`:``),this.lines.dog.classList.toggle(`warn`,p!==null&&!p.waiting&&(p.crouching||p.far<1.2));let m=e=>e===null?`--`:up(e);this.set(`clock`,p?up(p.time):f?up(f.lap??0):``),this.set(`laps`,p?`BEST ${m(p.best)}   DODGED ${p.dodged}`:f?`BEST ${m(f.best)}   LAST ${m(f.last)}`:``),(!f||f.lap===null||e>this.splitUntil)&&this.set(`split`,``),this.set(`timer`,`${String(Math.floor(d/60)).padStart(2,`0`)}:${String(d%60).padStart(2,`0`)}`),this.set(`extra`,n.fps===null?``:`${Math.round(n.fps)} FPS`),this.set(`signal`,n.signal===null?``:`VIDEO ${Math.round(n.signal*100)}%`),this.lines.signal.classList.toggle(`warn`,n.signal!==null&&n.signal<.4),this.set(`speed`,`${Math.round(t.speed()*3.6)} km/h`),this.set(`altitude`,`${Math.max(t.altitude(),0).toFixed(1)} m`),this.set(`voltage`,`${r.voltage.toFixed(1)} V  ${u.toFixed(2)}`),this.lines.voltage.classList.toggle(`warn`,u<sp),this.set(`used`,`${Math.round((1-r.charge)*o.capacityMah)} mAh used`),this.set(`throttle`,`THR ${Math.round(t.throttle*100)}%`);let h=``,g=``;e<this.noticeUntil?h=this.notice:t.boundary>0?(h=gr(c,`edge`),g=`Losing video at the edge of the field`):f?.wrong?(h=gr(c,`wrongWay`),g=`Go round and come through from the other side`):i===`Crashed`?h=ye(t.crashClock).black?``:c.crash.trim():r.charge<=0?(h=gr(c,`empty`),g=`R: new pack`):i===`Disarmed`?(h=gr(c,`disarm`),g=n.needsSetup?`New controller found. C: set it up   G: arm with the keyboard`:n.controller?`${l}   R: reset   C: controller`:`G: arm   M: ${s?`Normal/Sport`:`Acro/Angle`}   C: controller   Esc: menu`):t.throttleLatched?(h=gr(c,`arm`),g=n.controller?`Push the throttle up to take off`:`Hold W to take off`):i===`Armed`&&e<this.armedUntil?h=gr(c,`arm`):u<cp?h=`LAND NOW`:u<sp&&r.charge<.25&&(h=gr(c,`low`)),!g&&n.soundWaiting&&(g=`Click or press a key for sound`),this.set(`status`,h),this.set(`hint`,g)}shake(e,t){let n=Math.floor(t*14),[r,i]=[O(n*3.7+100,41),O(n*5.3+100,42)],a=Math.abs(r)<e-.2?i*e*5:0,o=e>0?`translateX(${a.toFixed(2)}%) skewX(${(a*1.5).toFixed(2)}deg)`:``;this.root.style.transform!==o&&(this.root.style.transform=o);let s=e>.5?(1-(e-.5)*(.8+.8*Math.abs(i))).toFixed(2):``;this.root.style.opacity!==s&&(this.root.style.opacity=s)}set(e,t){let n=this.lines[e];n.textContent!==t&&(n.textContent=t)}},fp=class{pads=[0,1].map(()=>({canvas:V(`canvas`),trail:[]}));root;constructor(e){this.root=e,e.append(...this.pads.map(e=>e.canvas))}hide(){this.root.hidden||(this.root.hidden=!0);for(let e of this.pads)e.trail.length=0}update(e,t,n){if(!t.show){this.hide();return}this.root.hidden=!1,this.root.style.opacity=`${t.opacity}`;let[r,i]=[window.innerWidth,window.innerHeight],{size:a,aside:o,up:s}=function(e,t,n){let r=Math.min(e.size*n,t*.42),i=r*.6,a=h(Math.min(t,n)*.021,13,22);return{size:r,aside:i+(Math.max(t*.45-a*10-r/2,i)-i)*e.spread,up:e.lift*n+r/2}}(t,r,i),c=function(e,t){let n=(e,n)=>{let[r,i]=[h(e,-1,1),h(n,-1,1)];return t.shape===`round`?{x:r*Math.sqrt(1-i*i/2),y:i*Math.sqrt(1-r*r/2)}:{x:r,y:i}};return t.mode===1?[n(e.yaw,e.pitch),n(e.roll,e.throttle)]:t.mode===3?[n(e.roll,e.pitch),n(e.yaw,e.throttle)]:t.mode===4?[n(e.roll,e.throttle),n(e.yaw,e.pitch)]:[n(e.yaw,e.throttle),n(e.roll,e.pitch)]}(e,t);this.pads.forEach(({canvas:e,trail:l},u)=>{for(l.push({...c[u],t:n});l.length>1&&(l[0].t<n-t.trail||l[0].t>n);)l.shift();let d=a*t.dot*.5+3,f=a+d*2,p=Math.min(window.devicePixelRatio,2),m=Math.round(f*p);e.width!==m&&(e.width=e.height=m,e.style.width=e.style.height=`${f}px`),e.style.transform=`translate(${r/2+(u?o:-o)-f/2}px, ${i-s-f/2}px)`;let h=e.getContext(`2d`);h.setTransform(p,0,0,p,f/2*p,f/2*p),h.clearRect(-f/2,-f/2,f,f),this.pad(h,a,t,l)})}pad(e,t,n,r){let i=t/2;e.beginPath(),n.shape===`round`?e.arc(0,0,i,0,Math.PI*2):e.roundRect(-i,-i,t,t,t*.09),e.globalAlpha=n.fill,e.fillStyle=`#0b0e10`,e.fill(),e.globalAlpha=1,e.strokeStyle=n.frameColour,e.lineWidth=Math.max(t*.012,1.5),e.stroke(),n.cross&&(e.globalAlpha=.4,e.lineWidth=Math.max(t*.007,1),e.beginPath(),e.moveTo(-i,0),e.lineTo(i,0),e.moveTo(0,-i),e.lineTo(0,i),e.stroke());let a=t*n.dot/2,o=i-Math.min(a,i*.12),s=r[r.length-1];e.strokeStyle=e.fillStyle=n.dotColour,e.lineCap=`round`;for(let t=1;t<r.length;t++){let[i,c]=[r[t-1],r[t]],l=1-(s.t-c.t)/Math.max(n.trail,.001);e.globalAlpha=.65*l,e.lineWidth=a*(.25+l),e.beginPath(),e.moveTo(i.x*o,-i.y*o),e.lineTo(c.x*o,-c.y*o),e.stroke()}e.globalAlpha=1,e.beginPath(),e.arc(s.x*o,-s.y*o,a,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(0,0,0,.55)`,e.lineWidth=1,e.stroke()}},pp=.2,mp=class{start;skip;held=0;candidate=-1;constructor(e,t=[]){this.start=[...e.axes],this.skip=new Set(t)}feed(e,t){let n=-1,r=0,i=0;e.axes.forEach((e,t)=>{if(this.skip.has(t))return;let a=Math.abs(e-(this.start[t]??0));a>r?(i=r,r=a,n=t):a>i&&(i=a)});let a=r>.45&&r>i*1.6;return!a||n!==this.candidate?(this.held=0,this.candidate=a?n:-1,null):(this.held+=t,this.held<pp?null:{axis:n,direction:e.axes[n]>(this.start[n]??0)?1:-1})}},hp=class{start;skip;skipButtons;found=null;clock=0;constructor(e,t=[],n=[]){this.skipButtons=new Set(n),this.start={axes:[...e.axes],buttons:[...e.buttons]},this.skip=new Set(t)}feed(e,t){if(!this.found){let t=e.buttons.findIndex((e,t)=>!this.skipButtons.has(t)&&e!==(this.start.buttons[t]??!1)),n=e.axes.findIndex((e,t)=>!this.skip.has(t)&&Math.abs(e-(this.start.axes[t]??0))>.4);return t>=0?this.found={kind:`switch`,source:`button`,index:t,on:e.buttons[t]}:n>=0&&(this.found={kind:`switch`,source:`axis`,index:n,on:e.axes[n],off:this.start.axes[n]??0}),this.clock=0,null}this.clock+=t;let n=this.found;if(n.source===`axis`&&n.kind===`switch`){let t=e.axes[n.index];Math.abs(t-n.off)>Math.abs(n.on-n.off)&&(n.on=t)}return(n.source===`button`?e.buttons[n.index]!==n.on:Math.abs(e.axes[n.index]-n.off)<.2)?{...n,kind:`push`}:this.clock>.8?n:null}},gp=class{low;high;constructor(e){this.low=[...e.axes],this.high=[...e.axes]}feed(e){e.axes.forEach((e,t)=>{this.low[t]=Math.min(this.low[t]??e,e),this.high[t]=Math.max(this.high[t]??e,e)})}travel(e){return Math.min(((this.high[e]??0)-(this.low[e]??0))/2,1)}enough(e){return this.travel(e)>.5}apply(e,t){let n=this.low[e.axis],r=this.high[e.axis],i=(r-n)*.005,a=n+i,o=r-i,s=(a+o)/2,c=Math.abs(t-s)<(o-a)/4?t:s;return{...e,min:a,max:o,center:c}}},_p={throttle:`Throttle`,yaw:`Yaw`,pitch:`Pitch`,roll:`Roll`},vp={throttle:`Push the throttle all the way UP and hold it`,yaw:`Push the yaw stick all the way RIGHT and hold it`,pitch:`Push the pitch stick all the way FORWARD (up) and hold it`,roll:`Push the roll stick all the way RIGHT and hold it`},yp={arm:`Arm`,mode:`Angle mode`,reset:`Reset`},bp={arm:`Flip the switch you want for ARM to its ON position, or press a button`,mode:`Flip the switch you want for ANGLE MODE to its ON position, or press a button`,reset:`Flip or press what you want for RESET`},xp=[[`Full`,`Stays where I leave it (radio): bottom is zero`],[`HoverCenter`,`Springs back: centre is hover`],[`UpperHalf`,`Springs back: centre is zero, only the top half works`]],Sp=class{root=V(`div`,{className:`panel wide`});devices;close;shown=``;live=[];queue=[];task=null;waitFor=null;message=``;raw=null;constructor(e,t){this.devices=e,this.close=t}open(){this.shown=``,this.cancel(),this.message=``}update(e){let{raw:t,lost:n}=this.devices.poll();if(this.raw=t,n&&this.cancel(),t&&this.task?.feed?.(t,e)&&this.finishTask(),t&&!this.task&&this.queue.length){let e=this.waitFor;(!e||Math.abs((t.axes[e.axis]??0)-e.near)<.25)&&(this.waitFor=null,this.task=this.queue.shift()(t),this.shown=``)}let r=this.devices.current,i=`${this.devices.dji.status}|${this.devices.list().map(e=>`${e.index}${e.id}`).join()}|${r?.index}|${r?.axes.length}|${r?.buttons.length}`;if(i!==this.shown&&(this.shown=i,this.build()),t)for(let e of this.live)e(t)}redraw(){this.shown=``}finishTask(){this.task=null,this.queue.length||this.save(Cn(this.devices.profile)?`Ready to fly. ${this.throttleNote()}`:``),this.redraw()}throttleNote(){return this.devices.profile.throttleMode===`Full`?`Throttle: bottom is zero power.`:`Throttle: set up as a stick that springs back to the middle. If yours stays where you leave it, change "Throttle stick" below or the drone will feel floaty.`}cancel(){this.task=null,this.queue=[],this.waitFor=null,this.redraw()}save(e=``){let t=this.devices.store();this.message=`${t?`Saved for this controller.`:`This browser would not save it, so it only lasts until you close the page.`} ${e}`,this.redraw()}axisTask(e,t,n=!1){return r=>{let i=new mp(r,t()),a=[...r.axes];return{text:vp[e],feed:(t,r)=>{let o=i.feed(t,r);if(!o)return!1;let{profile:s}=this.devices,c=s.axes[e];for(let t of _n)t!==e&&s.axes[t]?.axis===o.axis&&(s.axes[t]=c);let l=a[o.axis]??0;return s.axes[e]=yn(o.axis,o.direction<0),e===`throttle`&&(n||!c)&&(s.throttleMode=Math.abs(l)<.3?`HoverCenter`:`Full`),(e!==`throttle`||s.throttleMode!==`Full`)&&(this.waitFor={axis:o.axis,near:l}),!0}}}}switchTask(e,t){return n=>{let{profile:r}=this.devices,i=_n.flatMap(e=>r.axes[e]?.axis??[]),a=t?vn.flatMap(t=>t!==e&&r.switches[t]||[]):[],o=new hp(n,[...i,...a.filter(e=>e.source===`axis`).map(e=>e.index)],a.filter(e=>e.source===`button`).map(e=>e.index));return{text:bp[e],help:e===`arm`?`Keyboard G always works too.`:void 0,skip:t,feed:(t,n)=>{let i=o.feed(t,n);if(!i)return!1;for(let t of vn){let n=r.switches[t];t!==e&&n?.source===i.source&&n.index===i.index&&(r.switches[t]=null)}return r.switches[e]=i,!0}}}}calibration(){let e,t=()=>_n.flatMap(e=>this.devices.profile.axes[e]??[]);return[n=>(e=new gp(n),{text:`Move both sticks slowly round their edges, a few full circles each`,help:`Next lights up once every stick has gone far enough both ways.`,feed:t=>(e.feed(t),!1),next:{ready:()=>t().every(t=>e.enough(t.axis)),go:()=>{}}}),()=>({text:`Let go of the sticks so they sit in the middle, then press Next`,help:`If your throttle stays where you leave it, it can be anywhere.`,next:{ready:()=>!0,go:t=>{let{profile:n}=this.devices;for(let r of _n){let i=n.axes[r];i&&(n.axes[r]=e.apply(i,t.axes[i.axis]))}}}})]}guide(){this.cancel(),this.message=``;let e=[],t=()=>{e.length=0;for(let t of _n)n.has(t)&&e.push(this.devices.profile.axes[t].axis);return e},n=new Set,r=(e,r)=>i=>(r&&n.add(r),this.axisTask(e,t,!0)(i));this.queue=[()=>({text:`Let go of the sticks and put every switch in its OFF position`,help:`If your throttle stays where you leave it, pull it all the way down. Then press Next.`,next:{ready:()=>!0,go:()=>{}}}),r(`throttle`),r(`yaw`,`throttle`),r(`pitch`,`yaw`),r(`roll`,`pitch`),...this.calibration(),this.switchTask(`arm`,!0),this.switchTask(`mode`,!0),this.switchTask(`reset`,!0)]}once(e){this.cancel(),this.message=``,this.queue=[e]}build(){let{current:e}=this.devices;this.live=[];let t=V(`div`,{className:`row`},V(`h1`,{},`Controller`),ip(`Done`,this.close,this.task||!e?``:`main`));t.style.justifyContent=`space-between`,e?this.root.replaceChildren(t,this.deviceRow(e),...this.banner(),V(`div`,{className:`columns`},V(`div`,{},this.sticks(),this.switches()),this.rawView(e))):this.root.replaceChildren(t,V(`p`,{},`No controller found yet. Browsers only show one after you touch it, so move a stick or press a button.`),V(`p`,{},`Radio (RadioMaster, Jumper, FrSky, TBS and similar): plug it in by USB, turn it on, and choose "USB Joystick (HID)" on its screen.`),V(`p`,{},`DJI FPV remote: turn it on and connect it by USB.`),this.djiHelp(),V(`p`,{},`The keyboard always works.`))}djiHelp(){let{dji:e}=this.devices,t=V(`section`,{},V(`h2`,{},`Mavic, Mini or Air remote (no screen)`));return e.supported?(t.append(V(`p`,{},`Leave the real drone switched off. Turn the remote on and use a data cable in its charging port at the bottom, not the phone cable. Then press the button and pick the DJI entry.`),ip(`Connect DJI remote`,()=>void e.connect()),V(`p`,{className:`note`},`This puts the remote in simulator mode. Turn it off and on again before you fly the real drone.`)),e.status&&t.append(V(`p`,{role:`status`},e.status))):t.append(V(`p`,{},`This needs Chrome or Edge on a computer.`)),t}deviceRow(e){let t=this.devices.list(),n=V(`select`,{ariaLabel:`Controller`},...t.map(e=>V(`option`,{value:`${e.index}`},sr(e.id))));n.value=`${e.index}`,n.onchange=()=>{let e=t.find(e=>`${e.index}`===n.value);e&&this.devices.choose(e),this.cancel()};let r=this.devices.dji;return V(`div`,{className:`row`},n,...r.supported&&!r.pad()?[ip(`Connect DJI remote`,()=>void r.connect())]:[],ip(`Guided setup`,()=>this.guide(),this.task||Cn(this.devices.profile)?``:`main`),ip(`Forget and start over`,()=>{this.devices.forget(),this.cancel(),this.message=`Back to how it was when first plugged in.`}))}banner(){let{task:e}=this;if(!e&&this.queue.length)return[V(`div`,{className:`task`,role:`status`},V(`strong`,{},this.waitFor?`Got it. Let the stick go back to the middle`:`Got it`),ip(`Cancel`,()=>this.cancel()))];if(!e){let e=_n.filter(e=>!this.devices.profile.axes[e]).map(e=>_p[e].toLowerCase()),t=[this.message,e.length?`Still needed: ${e.join(`, `)}. Guided setup takes about a minute.`:``].join(` `).trim(),n=V(`p`,{role:`status`},t);return n.style.margin=`12px 0 0`,t?[n]:[]}let t=V(`div`,{className:`row`});if(e.next){let{ready:n,go:r}=e.next,i=ip(`Next`,()=>{this.raw&&r(this.raw),this.finishTask()},`main`);this.live.push(e=>i.disabled=!n(e)),t.append(i)}return e.skip&&t.append(ip(`Skip`,()=>this.finishTask())),t.append(ip(`Cancel`,()=>this.cancel())),[V(`div`,{className:`task`,role:`status`},V(`strong`,{},e.text),...e.help?[V(`p`,{},e.help)]:[],t)]}sticks(){let{profile:e}=this.devices,t=[[`yaw`,`throttle`],[`roll`,`pitch`]].map(([t,n])=>{let r=V(`i`);return this.live.push(i=>{r.style.left=`${50+42*wn(i,e,t)}%`,r.style.top=`${50-42*wn(i,e,n)}%`}),V(`div`,{className:`stick`},r)}),n=V(`div`,{className:`map`});for(let t of _n){let r=e.axes[t],i=V(`input`,{type:`checkbox`,checked:r?.inverted??!1,disabled:!r});i.onchange=()=>{r&&(r.inverted=i.checked),this.save()};let a=ip(`Assign`,()=>this.once(this.axisTask(t,()=>[])));a.ariaLabel=`Assign ${_p[t]}`,n.append(V(`div`,{className:`line`},V(`span`,{},_p[t]),this.bar(n=>wn(n,e,t)),V(`span`,{className:`where`},r?`Axis ${r.axis+1}`:`Not set`),a,V(`label`,{},i,` Invert`)))}let r=V(`select`,{ariaLabel:`Throttle type`},...xp.map(([e,t])=>V(`option`,{value:e},t)));r.value=e.throttleMode,r.onchange=()=>{e.throttleMode=r.value,this.save()};let i=V(`input`,{type:`range`,min:`0`,max:`20`,step:`1`,value:`${Math.round(e.deadzone*100)}`}),a=V(`output`,{},`${i.value}%`);i.oninput=()=>{e.deadzone=Number(i.value)/100,a.textContent=`${i.value}%`},i.onchange=()=>this.save();let o=ip(`Calibrate sticks`,()=>{this.cancel(),this.message=``,this.queue=this.calibration()});o.disabled=!Cn(e);let s=V(`div`,{},V(`label`,{className:`field`},`Throttle stick`,r),V(`label`,{className:`field`},`Centre deadzone`,i,a),o);return s.style.marginTop=`14px`,r.className=`long`,V(`section`,{},V(`h2`,{},`Sticks`),V(`div`,{className:`sticks`},...t),n,s)}switches(){let{profile:e}=this.devices,t=V(`div`,{className:`map`});for(let n of vn){let r=e.switches[n],i=V(`span`,{className:`lamp`},`off`);this.live.push(e=>{let t=r!==null&&Tn(e,r);i.classList.toggle(`on`,t),i.textContent=r?t?`ON`:`off`:`-`});let a=V(`select`,{ariaLabel:`${yp[n]} type`,disabled:!r},V(`option`,{value:`switch`},`Switch`),V(`option`,{value:`push`},`Push button`));a.value=r?.kind??`switch`,a.onchange=()=>{r&&(r.kind=a.value),this.save()};let o=ip(`Reverse`,()=>{r?.source===`axis`?[r.on,r.off]=[r.off,r.on]:r&&(r.on=!r.on),this.save()}),s=ip(`Clear`,()=>{e.switches[n]=null,this.save()});o.disabled=s.disabled=!r;let c=ip(`Assign`,()=>this.once(this.switchTask(n,!1)));c.ariaLabel=`Assign ${yp[n]}`,t.append(V(`div`,{className:`line switch`},V(`span`,{},yp[n]),V(`div`,{className:`row`},i,a),V(`span`,{className:`where`},r?`${r.source===`axis`?`Axis`:`Button`} ${r.index+1}`:`Not set`),c,V(`div`,{className:`row`},o,s)))}return V(`section`,{},V(`h2`,{},`Switches`),t)}rawView(e){let t=V(`div`,{className:`raw`});e.axes.forEach((e,n)=>{let r=V(`output`);this.live.push(e=>r.textContent=(e.axes[n]??0).toFixed(3)),t.append(V(`span`,{},`Axis ${n+1}`),this.bar(e=>e.axes[n]??0),r)});let n=e.buttons.map((e,t)=>{let n=V(`b`,{},`${t+1}`);return this.live.push(e=>n.classList.toggle(`on`,e.buttons[t]??!1)),n});return V(`div`,{},V(`section`,{},V(`h2`,{},`Raw axes`),t),V(`section`,{},V(`h2`,{},`Raw buttons`),V(`div`,{className:`buttons`},...n)),V(`p`,{className:`note`},`Reported as: ${e.id}`))}bar(e){let t=V(`i`);return this.live.push(n=>{let r=Math.min(Math.max(e(n),-1),1);t.style.left=`${50+Math.min(r,0)*50}%`,t.style.width=`${Math.abs(r)*50}%`}),V(`div`,{className:`bar`},t)}},Cp={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wp={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tp=1e3,Ep=1001,em=1002,tm=1003,nm=1004,rm=1005,im=1006,am=1007,om=1008,sm=1009,cm=1010,lm=1011,um=1012,dm=1013,fm=1014,pm=1015,mm=1016,hm=1017,gm=1018,_m=1020,vm=35902,ym=35899,bm=1021,xm=1022,Sm=1023,Cm=1026,wm=1027,Tm=1028,Em=1029,eh=1030,th=1031,nh=1033,rh=33776,ih=33777,ah=33778,oh=33779,sh=35840,ch=35841,lh=35842,uh=35843,dh=36196,fh=37492,ph=37496,mh=37488,hh=37489,gh=37490,_h=37491,vh=37808,yh=37809,bh=37810,xh=37811,Sh=37812,Ch=37813,wh=37814,Th=37815,Eh=37816,eg=37817,tg=37818,ng=37819,rg=37820,ig=37821,ag=36492,og=36494,sg=36495,cg=36283,lg=36284,ug=36285,dg=36286,fg=2300,pg=2301,mg=2302,hg=2303,gg=2400,_g=2401,vg=2402,yg=3200,bg=`srgb`,xg=`srgb-linear`,Sg=`linear`,Cg=`srgb`,wg=7680,Tg=35044,Eg=35048,e_=2e3;function t_(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var n_={};function r_(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function i_(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=i_(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=i_(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function a_(...e){let t=e.join(` `);t in n_||(n_[t]=!0,H(...e))}var o_={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},s_=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},c_=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),l_=1234567,u_=Math.PI/180,d_=180/Math.PI;function f_(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(c_[e&255]+c_[e>>8&255]+c_[e>>16&255]+c_[e>>24&255]+`-`+c_[t&255]+c_[t>>8&255]+`-`+c_[t>>16&15|64]+c_[t>>24&255]+`-`+c_[n&63|128]+c_[n>>8&255]+`-`+c_[n>>16&255]+c_[n>>24&255]+c_[r&255]+c_[r>>8&255]+c_[r>>16&255]+c_[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function p_(e,t){return(e%t+t)%t}function m_(e,t,n){return(1-n)*e+n*t}function h_(e){return 2**Math.floor(Math.log2(e))}function g_(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function __(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=g_(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function v_(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=g_(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var y_={DEG2RAD:u_,RAD2DEG:d_,generateUUID:f_,clamp:W,euclideanModulo:p_,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:m_,damp:function(e,t,n,r){return m_(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(p_(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(l_=e);let t=l_+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*u_},radToDeg:function(e){return e*d_},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:h_,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:v_,denormalize:__},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},b_=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(S_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(S_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return x_.copy(this).projectOnVector(e),this.sub(x_)}reflect(e){return this.sub(x_.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},x_=new K,S_=new b_,C_=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return a_(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(w_.makeScale(e,t)),this}rotate(e){return a_(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(w_.makeRotation(-e)),this}translate(e,t){return a_(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(w_.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},w_=new C_,T_=new C_().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E_=new C_().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),e1=function(){let e={enabled:!0,workingColorSpace:xg,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=t1(e.r),e.g=t1(e.g),e.b=t1(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=n1(e.r),e.g=n1(e.g),e.b=n1(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Sg:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xg]:{primaries:t,whitePoint:r,transfer:Sg,toXYZ:T_,fromXYZ:E_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bg},outputColorSpaceConfig:{drawingBufferColorSpace:bg}},[bg]:{primaries:t,whitePoint:r,transfer:Cg,toXYZ:T_,fromXYZ:E_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bg}}}),e}();function t1(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function n1(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var r1,i1=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{r1===void 0&&(r1=t_(`canvas`)),r1.width=e.width,r1.height=e.height;let t=r1.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=r1}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=t_(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=t1(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(t1(t[e]/255)*255):t[e]=t1(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},a1=0,o1=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=f_(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(s1(r[t].image)):e.push(s1(r[t]))}else e=s1(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function s1(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?i1.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var c1=0,l1=new K,u1=class e extends s_{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ep,i=Ep,a=im,o=om,s=Sm,c=sm,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=f_(),this.name=``,this.source=new o1(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new C_,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(l1).x}get height(){return this.source.getSize(l1).y}get depth(){return this.source.getSize(l1).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tp:e.x-=Math.floor(e.x);break;case Ep:e.x=e.x<0?0:1;break;case em:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Tp:e.y-=Math.floor(e.y);break;case Ep:e.y=e.y<0?0:1;break;case em:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};u1.DEFAULT_IMAGE=null,u1.DEFAULT_MAPPING=300,u1.DEFAULT_ANISOTROPY=1;var d1=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},f1=class extends s_{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:im,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new d1(0,0,e,t),this.scissorTest=!1,this.viewport=new d1(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new u1({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:im,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new o1(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},p1=class extends f1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},m1=class extends u1{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tm,this.minFilter=tm,this.wrapR=Ep,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},h1=class extends u1{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tm,this.minFilter=tm,this.wrapR=Ep,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},g1=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_1.setFromMatrixColumn(e,0).length(),i=1/_1.setFromMatrixColumn(e,1).length(),a=1/_1.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,b1)}lookAt(e,t,n){let r=this.elements;return C1.subVectors(e,t),C1.lengthSq()===0&&(C1.z=1),C1.normalize(),x1.crossVectors(n,C1),x1.lengthSq()===0&&(Math.abs(n.z)===1?C1.x+=1e-4:C1.z+=1e-4,C1.normalize(),x1.crossVectors(n,C1)),x1.normalize(),S1.crossVectors(C1,x1),r[0]=x1.x,r[4]=S1.x,r[8]=C1.x,r[1]=x1.y,r[5]=S1.y,r[9]=C1.y,r[2]=x1.z,r[6]=S1.z,r[10]=C1.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_1.set(r[0],r[1],r[2]).length(),o=_1.set(r[4],r[5],r[6]).length(),s=_1.set(r[8],r[9],r[10]).length();i<0&&(a=-a),v1.copy(this);let c=1/a,l=1/o,u=1/s;return v1.elements[0]*=c,v1.elements[1]*=c,v1.elements[2]*=c,v1.elements[4]*=l,v1.elements[5]*=l,v1.elements[6]*=l,v1.elements[8]*=u,v1.elements[9]*=u,v1.elements[10]*=u,t.setFromRotationMatrix(v1),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=e_,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=e_,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_1=new K,v1=new g1,y1=new K(0,0,0),b1=new K(1,1,1),x1=new K,S1=new K,C1=new K,w1=new g1,T1=new b_,E1=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return w1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return T1.setFromEuler(this),this.setFromQuaternion(T1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};E1.DEFAULT_ORDER=`XYZ`;var e0=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},t0=0,n0=new K,r0=new b_,i0=new g1,a0=new K,o0=new K,s0=new K,c0=new b_,l0=new K(1,0,0),u0=new K(0,1,0),d0=new K(0,0,1),f0={type:`added`},p0={type:`removed`},m0={type:`childadded`,child:null},h0={type:`childremoved`,child:null},g0=!0,_0=!0,v0=class e extends s_{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=f_(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new E1,r=new b_,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new g1},normalMatrix:{value:new C_}}),this.matrix=new g1,this.matrixWorld=new g1,this.matrixAutoUpdate=g0,this.matrixWorldAutoUpdate=_0,this.matrixWorldNeedsUpdate=!1,this.layers=new e0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return r0.setFromAxisAngle(e,t),this.quaternion.multiply(r0),this}rotateOnWorldAxis(e,t){return r0.setFromAxisAngle(e,t),this.quaternion.premultiply(r0),this}rotateX(e){return this.rotateOnAxis(l0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,t){return n0.copy(e).applyQuaternion(this.quaternion),this.position.add(n0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(l0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(i0.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?a0.copy(e):a0.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),o0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?i0.lookAt(o0,a0,this.up):i0.lookAt(a0,o0,this.up),this.quaternion.setFromRotationMatrix(i0),r&&(i0.extractRotation(r.matrixWorld),r0.setFromRotationMatrix(i0),this.quaternion.premultiply(r0.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(f0),m0.child=e,this.dispatchEvent(m0),m0.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p0),h0.child=e,this.dispatchEvent(h0),h0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),i0.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),i0.multiply(e.parent.matrixWorld)),e.applyMatrix4(i0),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(f0),m0.child=e,this.dispatchEvent(m0),m0.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(o0,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(o0,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return a_(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),g0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){a_(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),g0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return a_(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){a_(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_0=e}};v0.DEFAULT_UP=new K(0,1,0);var y0=class extends v0{constructor(){super(),this.isGroup=!0,this.type=`Group`}},b0={type:`move`},x0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new y0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new y0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new y0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new y0;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},S0={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},C0={h:0,s:0,l:0},w0={h:0,s:0,l:0};function T0(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bg){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,e1.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=e1.workingColorSpace){return this.r=e,this.g=t,this.b=n,e1.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=e1.workingColorSpace){if(e=p_(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=T0(i,r,e+1/3),this.g=T0(i,r,e),this.b=T0(i,r,e-1/3)}return e1.colorSpaceToWorking(this,r),this}setStyle(e,t=bg){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bg){let n=S0[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=t1(e.r),this.g=t1(e.g),this.b=t1(e.b),this}copyLinearToSRGB(e){return this.r=n1(e.r),this.g=n1(e.g),this.b=n1(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bg){return e1.workingToColorSpace(E0.copy(this),e),Math.round(W(E0.r*255,0,255))*65536+Math.round(W(E0.g*255,0,255))*256+Math.round(W(E0.b*255,0,255))}getHexString(e=bg){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=e1.workingColorSpace){e1.workingToColorSpace(E0.copy(this),t);let n=E0.r,r=E0.g,i=E0.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=e1.workingColorSpace){return e1.workingToColorSpace(E0.copy(this),t),e.r=E0.r,e.g=E0.g,e.b=E0.b,e}getStyle(e=bg){e1.workingToColorSpace(E0.copy(this),e);let t=E0.r,n=E0.g,r=E0.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(C0),this.setHSL(C0.h+e,C0.s+t,C0.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(C0),e.getHSL(w0),C0.s===0&&(C0.h=w0.h),w0.s===0&&(w0.h=C0.h);let n=m_(C0.h,w0.h,t),r=m_(C0.s,w0.s,t),i=m_(C0.l,w0.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},E0=new q;q.NAMES=S0;var ev=class extends v0{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new E1,this.environmentIntensity=1,this.environmentRotation=new E1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tv=new K,nv=new K,rv=new K,iv=new K,av=new K,ov=new K,sv=new K,cv=new K,lv=new K,uv=new K,dv=new d1,fv=new d1,pv=new d1,mv=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tv.subVectors(e,t),r.cross(tv);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){tv.subVectors(r,t),nv.subVectors(n,t),rv.subVectors(e,t);let a=tv.dot(tv),o=tv.dot(nv),s=tv.dot(rv),c=nv.dot(nv),l=nv.dot(rv),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,iv)!==null&&iv.x>=0&&iv.y>=0&&iv.x+iv.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,iv)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,iv.x),s.addScaledVector(a,iv.y),s.addScaledVector(o,iv.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dv.setScalar(0),fv.setScalar(0),pv.setScalar(0),dv.fromBufferAttribute(e,t),fv.fromBufferAttribute(e,n),pv.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dv,i.x),a.addScaledVector(fv,i.y),a.addScaledVector(pv,i.z),a}static isFrontFacing(e,t,n,r){return tv.subVectors(n,t),nv.subVectors(e,t),tv.cross(nv).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tv.subVectors(this.c,this.b),nv.subVectors(this.a,this.b),tv.cross(nv).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;av.subVectors(r,n),ov.subVectors(i,n),cv.subVectors(e,n);let s=av.dot(cv),c=ov.dot(cv);if(s<=0&&c<=0)return t.copy(n);lv.subVectors(e,r);let l=av.dot(lv),u=ov.dot(lv);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(av,a);uv.subVectors(e,i);let f=av.dot(uv),p=ov.dot(uv);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ov,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sv.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sv,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(av,a).addScaledVector(ov,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hv=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_v.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_v.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_v.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_v):_v.fromBufferAttribute(r,t),_v.applyMatrix4(e.matrixWorld),this.expandByPoint(_v);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vv.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vv.copy(e.boundingBox)),vv.applyMatrix4(e.matrixWorld),this.union(vv)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_v),_v.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tv),Ev.subVectors(this.max,Tv),yv.subVectors(e.a,Tv),bv.subVectors(e.b,Tv),xv.subVectors(e.c,Tv),!ry(ny,yv,bv,xv,Ev)))return!1;Sv.subVectors(bv,yv),Cv.subVectors(xv,bv),wv.subVectors(yv,xv);let t=[0,-Sv.z,Sv.y,0,-Cv.z,Cv.y,0,-wv.z,wv.y,Sv.z,0,-Sv.x,Cv.z,0,-Cv.x,wv.z,0,-wv.x,-Sv.y,Sv.x,0,-Cv.y,Cv.x,0,-wv.y,wv.x,0];return ry(t,yv,bv,xv,Ev)?(ey.crossVectors(Sv,Cv),t=[ey.x,ey.y,ey.z],ry(t,yv,bv,xv,Ev)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_v).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_v).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gv[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gv[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gv[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gv[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gv[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gv[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gv[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gv[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gv)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gv=[new K,new K,new K,new K,new K,new K,new K,new K],_v=new K,vv=new hv,yv=new K,bv=new K,xv=new K,Sv=new K,Cv=new K,wv=new K,Tv=new K,Ev=new K,ey=new K,ty=new K,ny=[1,0,0,0,1,0,0,0,1];function ry(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ty.fromArray(e,a);let o=i.x*Math.abs(ty.x)+i.y*Math.abs(ty.y)+i.z*Math.abs(ty.z),s=t.dot(ty),c=n.dot(ty),l=r.dot(ty);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var iy=new K,ay=new G,oy=0,sy=class extends s_{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oy++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tg,this.updateRanges=[],this.gpuType=pm,this.version=0,this._normalizationScale=e===void 0?void 0:g_(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ay.fromBufferAttribute(this,t),ay.applyMatrix3(e),this.setXY(t,ay.x,ay.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)iy.fromBufferAttribute(this,t),iy.applyMatrix3(e),this.setXYZ(t,iy.x,iy.y,iy.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)iy.fromBufferAttribute(this,t),iy.applyMatrix4(e),this.setXYZ(t,iy.x,iy.y,iy.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)iy.fromBufferAttribute(this,t),iy.applyNormalMatrix(e),this.setXYZ(t,iy.x,iy.y,iy.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)iy.fromBufferAttribute(this,t),iy.transformDirection(e),this.setXYZ(t,iy.x,iy.y,iy.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?__(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?v_(e,this.array):Math.round(e*t)}},cy=class extends sy{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ly=class extends sy{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends sy{constructor(e,t,n){super(new Float32Array(e),t,n)}},uy=new hv,dy=new K,fy=new K,py=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uy.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dy.subVectors(e,this.center);let t=dy.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dy,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fy.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dy.copy(e.center).add(fy)),this.expandByPoint(dy.copy(e.center).sub(fy)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},my=0,hy=new g1,gy=new v0,_y=new K,vy=new hv,yy=new hv,by=new K,xy=new K,Sy=new K,Cy=class e extends s_{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=f_(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ly:cy)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new C_().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hy.makeRotationFromQuaternion(e),this.applyMatrix4(hy),this}rotateX(e){return hy.makeRotationX(e),this.applyMatrix4(hy),this}rotateY(e){return hy.makeRotationY(e),this.applyMatrix4(hy),this}rotateZ(e){return hy.makeRotationZ(e),this.applyMatrix4(hy),this}translate(e,t,n){return hy.makeTranslation(e,t,n),this.applyMatrix4(hy),this}scale(e,t,n){return hy.makeScale(e,t,n),this.applyMatrix4(hy),this}lookAt(e){return gy.lookAt(e),gy.updateMatrix(),this.applyMatrix4(gy.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_y).negate(),this.translate(_y.x,_y.y,_y.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hv);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vy.setFromBufferAttribute(n),this.morphTargetsRelative?(xy.addVectors(this.boundingBox.min,vy.min),Sy.addVectors(this.boundingBox.max,vy.max),this.boundingBox.expandByPoint(xy),this.boundingBox.expandByPoint(Sy)):(this.boundingBox.expandByPoint(vy.min),this.boundingBox.expandByPoint(vy.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new py);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(vy.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yy.setFromBufferAttribute(n),this.morphTargetsRelative?(xy.addVectors(vy.min,yy.min),Sy.addVectors(vy.max,yy.max),vy.expandByPoint(xy),vy.expandByPoint(Sy)):(vy.expandByPoint(yy.min),vy.expandByPoint(yy.max))}vy.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)by.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(by));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)by.fromBufferAttribute(a,t),o&&(_y.fromBufferAttribute(e,t),by.add(_y)),r=Math.max(r,n.distanceToSquared(by))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new sy(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new sy(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)by.fromBufferAttribute(e,t),by.normalize(),e.setXYZ(t,by.x,by.y,by.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sy(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wy=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Tg,this.updateRanges=[],this.version=0,this.uuid=f_()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ty(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ty(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ty(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=f_()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ey=new K,e2=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:g_(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ey.fromBufferAttribute(this,t),Ey.applyMatrix4(e),this.setXYZ(t,Ey.x,Ey.y,Ey.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ey.fromBufferAttribute(this,t),Ey.applyNormalMatrix(e),this.setXYZ(t,Ey.x,Ey.y,Ey.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ey.fromBufferAttribute(this,t),Ey.transformDirection(e),this.setXYZ(t,Ey.x,Ey.y,Ey.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){r_(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new sy(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){r_(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?__(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?v_(e,this.data.array):Math.round(e*t)}},t2=new K,n2=new K,r2=new C_,i2=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=t2.subVectors(n,t).cross(n2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(t2),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r2.getNormalMatrix(e),r=this.coplanarPoint(t2).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},a2=0,o2=class extends s_{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=f_(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wg,this.stencilZFail=wg,this.stencilZPass=wg,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new i2().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},s2=class extends o2{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},c2,l2=new K,u2=new K,d2=new K,f2=new G,p2=new G,m2=new g1,h2=new K,g2=new K,_2=new K,v2=new G,y2=new G,b2=new G,x2=class extends v0{constructor(e=new s2){if(super(),this.isSprite=!0,this.type=`Sprite`,c2===void 0){c2=new Cy;let e=new wy(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);c2.setIndex([0,1,2,0,2,3]),c2.setAttribute(`position`,new e2(e,3,0,!1)),c2.setAttribute(`uv`,new e2(e,2,3,!1))}this.geometry=c2,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),u2.setFromMatrixScale(this.matrixWorld),m2.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),d2.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&u2.multiplyScalar(-d2.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;S2(h2.set(-.5,-.5,0),d2,a,u2,r,i),S2(g2.set(.5,-.5,0),d2,a,u2,r,i),S2(_2.set(.5,.5,0),d2,a,u2,r,i),v2.set(0,0),y2.set(1,0),b2.set(1,1);let o=e.ray.intersectTriangle(h2,g2,_2,!1,l2);if(o===null&&(S2(g2.set(-.5,.5,0),d2,a,u2,r,i),y2.set(0,1),(o=e.ray.intersectTriangle(h2,_2,g2,!1,l2))===null))return;let s=e.ray.origin.distanceTo(l2);s<e.near||s>e.far||t.push({distance:s,point:l2.clone(),uv:mv.getInterpolation(l2,h2,g2,_2,v2,y2,b2,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function S2(e,t,n,r,i,a){f2.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?p2.copy(f2):(p2.x=a*f2.x-i*f2.y,p2.y=i*f2.x+a*f2.y),e.copy(t),e.x+=p2.x,e.y+=p2.y,e.applyMatrix4(m2)}var C2=new K,w2=new K,T2=new K,E2=new K,e4=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,C2)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=C2.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(C2.copy(this.origin).addScaledVector(this.direction,t),C2.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){w2.copy(e).add(t).multiplyScalar(.5),T2.copy(t).sub(e).normalize(),E2.copy(this.origin).sub(w2);let i=e.distanceTo(t)*.5,a=-this.direction.dot(T2),o=E2.dot(this.direction),s=-E2.dot(T2),c=E2.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(w2).addScaledVector(T2,d),f}intersectSphere(e,t){if(e.radius<0)return null;C2.subVectors(e.center,this.origin);let n=C2.dot(this.direction),r=C2.dot(C2)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,C2)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,P=oe*ae-se*ie;if(r){if(le<0||ue<0||P<0)return null}else if((le<0||ue<0||P<0)&&(le>0||ue>0||P>0))return null;let de=le+ue+P;if(de===0)return null;let F=re*(le*D+ue*A+P*M);return(de>0?F<0:F>0)?null:this.at(F/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},t4=class extends o2{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E1,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n4=new g1,r4=new e4,i4=new py,a4=new K,o4=new K,s4=new K,c4=new K,l4=new K,u4=new K,d4=new K,f4=new G,p4=new G,m4=new G,h4=new d1,g4=new d1,_4=new K,v4=new K,Y=class extends v0{constructor(e=new Cy,t=new t4){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){g4.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(h4.fromBufferAttribute(a[e],t),o?g4.addScaledVector(h4,r):g4.addScaledVector(h4.sub(n),r))}n.add(g4)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),i4.copy(n.boundingSphere),i4.applyMatrix4(i),r4.copy(e.ray).recast(e.near),i4.containsPoint(r4.origin)===!1&&(r4.intersectSphere(i4,a4)===null||r4.origin.distanceToSquared(a4)>(e.far-e.near)**2)||(n4.copy(i).invert(),r4.copy(e.ray).applyMatrix4(n4),(n.boundingBox===null||r4.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,r4)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=y4(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=y4(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=y4(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=y4(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function y4(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,o4),e.getVertexAttribute(`position`,c,s4),e.getVertexAttribute(`position`,l,c4);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;v4.copy(s),v4.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(v4);return c<n.near||c>n.far?null:{distance:c,point:v4.clone(),object:e}}(e,t,n,r,o4,s4,c4,_4);if(u){let t=new K;mv.getBarycoord(_4,o4,s4,c4,t),i&&(e.getVertexAttribute(`uv`,s,f4),e.getVertexAttribute(`uv`,c,p4),e.getVertexAttribute(`uv`,l,m4),u.uv=new G().addScaledVector(f4,t.x).addScaledVector(p4,t.y).addScaledVector(m4,t.z)),a&&(e.getVertexAttribute(`uv1`,s,f4),e.getVertexAttribute(`uv1`,c,p4),e.getVertexAttribute(`uv1`,l,m4),u.uv1=new G().addScaledVector(f4,t.x).addScaledVector(p4,t.y).addScaledVector(m4,t.z)),o&&(e.getVertexAttribute(`normal`,s,l4),e.getVertexAttribute(`normal`,c,u4),e.getVertexAttribute(`normal`,l,d4),u.normal=new K().addScaledVector(l4,t.x).addScaledVector(u4,t.y).addScaledVector(d4,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};mv.getNormal(o4,s4,c4,n.normal),u.face=n,u.barycoord=t}return u}var b4=class extends u1{constructor(e=null,t=1,n=1,r,i,a,o,s,c=tm,l=tm,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x4=class extends sy{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},S4=new g1,C4=new g1,w4=[],T4=new hv,E4=new g1,e3=new Y,t3=new py,n3=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new x4(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,E4)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hv),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,S4),T4.copy(e.boundingBox).applyMatrix4(S4),this.boundingBox.union(T4)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new py),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,S4),t3.copy(e.boundingSphere).applyMatrix4(S4),this.boundingSphere.union(t3)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(e3.geometry=this.geometry,e3.material=this.material,e3.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),t3.copy(this.boundingSphere),t3.applyMatrix4(n),e.ray.intersectsSphere(t3)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,S4),C4.multiplyMatrices(n,S4),e3.matrixWorld=C4,e3.raycast(e,w4);for(let e=0,n=w4.length;e<n;e++){let n=w4[e];n.instanceId=i,n.object=this,t.push(n)}w4.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new x4(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new b4(new Float32Array(r*this.count),r,this.count,Tm,pm));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},r3=new py,i3=new G(.5,.5),a3=new K,o3=class{constructor(e=new i2,t=new i2,n=new i2,r=new i2,i=new i2,a=new i2){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=e_,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),r3.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),r3.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(r3)}intersectsSprite(e){return r3.center.set(0,0,0),r3.radius=.7071067811865476+i3.distanceTo(e.center),r3.applyMatrix4(e.matrixWorld),this.intersectsSphere(r3)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(a3.x=r.normal.x>0?e.max.x:e.min.x,a3.y=r.normal.y>0?e.max.y:e.min.y,a3.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(a3)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s3=new g1,c3=class e{constructor(){this.coordinateSystem=e_,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];s3.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new o3),n[e].setFromProjectionMatrix(s3,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new o3),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},l3=class extends u1{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},u3=class extends u1{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},d3=class extends u1{constructor(e,t,n=fm,r,i,a,o=tm,s=tm,c,l=Cm,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new o1(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},f3=class extends d3{constructor(e,t=fm,n=301,r,i,a=tm,o=tm,s,c=Cm){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},p3=class extends u1{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},m3=class e extends Cy{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},h3=class e extends Cy{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new K,g=new K;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},g3=class e extends Cy{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_3=class e extends Cy{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},v3=class e extends _3{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},y3=class e extends Cy{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},b3=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new g1;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},x3=class extends b3{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},S3=class extends x3{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function C3(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var w3=new K,T3=new K,E3=new C3,e6=new C3,t6=new C3,n6=class extends b3{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(T3.subVectors(n[0],n[1]).add(n[0]),s=T3);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(w3.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=w3),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),E3.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),e6.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),t6.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(E3.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),e6.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),t6.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(E3.calc(o),e6.calc(o),t6.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function r6(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function i6(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function a6(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var o6=class extends b3{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(a6(e,n.x,r.x,i.x,a.x),a6(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},s6=class extends b3{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(a6(e,n.x,r.x,i.x,a.x),a6(e,n.y,r.y,i.y,a.y),a6(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},c6=class extends b3{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},l6=class extends b3{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},u6=class extends b3{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(i6(e,n.x,r.x,i.x),i6(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},d6=class extends b3{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(i6(e,n.x,r.x,i.x),i6(e,n.y,r.y,i.y),i6(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},f6=class extends b3{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(r6(a,o.x,s.x,c.x,l.x),r6(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},p6=Object.freeze({__proto__:null,ArcCurve:S3,CatmullRomCurve3:n6,CubicBezierCurve:o6,CubicBezierCurve3:s6,EllipseCurve:x3,LineCurve:c6,LineCurve3:l6,QuadraticBezierCurve:u6,QuadraticBezierCurve3:d6,SplineCurve:f6}),m6=class extends b3{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new p6[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new p6[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},h6=class extends m6{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new c6(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new u6(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new o6(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new f6([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new x3(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},g6=class extends h6{constructor(e){super(e),this.uuid=f_(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new h6().fromJSON(n))}return this}};function _6(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=v6(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=v6(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(nb(o))}i.sort(T6);for(let e=0;e<i.length;e++)n=E6(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return b6(a,o,n,s,c,l,0),o}function v6(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=pb(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=pb(i/r|0,e[i],e[i+1],a);return a&&sb(a,a.next)&&(mb(a),a=a.next),a}function y6(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(sb(n,n.next)||ob(n.prev,n,n.next)===0)){if(mb(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function b6(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=tb(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?S6(e,r,i,a):x6(e))t.push(c.i,e.i,l.i),mb(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=C6(y6(e),t),b6(e,t,n,r,i,a,2)):o===2&&w6(e,t,n,r,i,a):b6(y6(e),t,n,r,i,a,1);break}}}function x6(e){let t=e.prev,n=e.next;if(ob(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ib(r,o,i,s,a,c,p.x,p.y)&&ob(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function S6(e,t,n,r){let i=e.prev,a=e.next;if(ob(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=tb(f,p,t,n,r),_=tb(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ib(o,l,s,u,c,d,v.x,v.y)&&ob(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ib(o,l,s,u,c,d,y.x,y.y)&&ob(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ib(o,l,s,u,c,d,v.x,v.y)&&ob(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ib(o,l,s,u,c,d,y.x,y.y)&&ob(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function C6(e,t){let n=e;do{let r=n.prev,i=n.next.next;!sb(r,i)&&cb(r,n,n.next,i)&&db(r,i)&&db(i,r)&&(t.push(r.i,n.i,i.i),mb(n),mb(n.next),n=e=i),n=n.next}while(n!==e);return y6(n)}function w6(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ab(o,e)){let s=fb(o,e);o=y6(o,o.next),s=y6(s,s.next),b6(o,t,n,r,i,a,0),b6(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function T6(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function E6(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(sb(e,n))return n;do{if(sb(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&rb(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);db(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&eb(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=fb(n,e);return y6(r,r.next),y6(n,n.next)}function eb(e,t){return ob(e.prev,e,t.prev)<0&&ob(t.next,e,e.next)<0}function tb(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function nb(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function rb(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ib(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&rb(e,t,n,r,i,a,o,s)}function ab(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&cb(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(db(e,t)&&db(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(ob(e.prev,e,t.prev)||ob(e,t.prev,t))||sb(e,t)&&ob(e.prev,e,e.next)>0&&ob(t.prev,t,t.next)>0)}function ob(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function sb(e,t){return e.x===t.x&&e.y===t.y}function cb(e,t,n,r){let i=ub(ob(e,t,n)),a=ub(ob(e,t,r)),o=ub(ob(n,r,e)),s=ub(ob(n,r,t));return!!(i!==a&&o!==s||i===0&&lb(e,n,t)||a===0&&lb(e,r,t)||o===0&&lb(n,e,r)||s===0&&lb(n,t,r))}function lb(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ub(e){return e>0?1:e<0?-1:0}function db(e,t){return ob(e.prev,e,e.next)<0?ob(e,t,e.next)>=0&&ob(e,e.prev,t)>=0:ob(e,t,e.prev)<0||ob(e,e.next,t)<0}function fb(e,t){let n=hb(e.i,e.x,e.y),r=hb(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pb(e,t,n,r){let i=hb(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mb(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hb(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var gb=class{static triangulate(e,t,n=2){return _6(e,t,n)}},_b=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vb(e),yb(n,e);let a=e.length;t.forEach(vb);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yb(n,t[e]);let o=gb.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vb(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yb(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bb=class e extends Cy{constructor(e=new g6([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?xb:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;_b.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];_b.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=_b.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=_b.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new p6[i.type]().fromJSON(i)),new e(r,t.options)}},xb={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}},Sb=class e extends y3{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cb=class e extends Cy{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=W(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`uv`,new J(o,2)),this.setAttribute(`normal`,new J(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},wb=class e extends Cy{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tb=class e extends Cy{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new J(s,3)),this.setAttribute(`normal`,new J(c,3)),this.setAttribute(`uv`,new J(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Eb=class e extends Cy{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},e8=class e extends Cy{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function t8(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(r8(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(r8(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n8(e){let t={};for(let n=0;n<e.length;n++){let r=t8(e[n]);for(let e in r)t[e]=r[e]}return t}function r8(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function i8(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:e1.workingColorSpace}var a8={clone:t8,merge:n8},o8=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s8=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,c8=class extends o2{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o8,this.fragmentShader=s8,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=t8(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new d1().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new C_().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new g1().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},l8=class extends c8{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},u8=class extends o2{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E1,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},d8=class extends u8{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return W(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return a_(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){a_(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},f8=class extends o2{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E1,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},p8=class extends o2{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},m8=class extends o2{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function h8(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function g8(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _8=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},v8=class extends _8{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gg,endingEnd:gg}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _g:i=e,o=2*t-n;break;case vg:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _g:a=e,s=2*n-t;break;case vg:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},y8=class extends _8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},b8=class extends _8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},x8=class extends _8{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=w8(n,t,g,y,r);i[p]=S8(x,o,_,b,m)}return i}};function S8(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function C8(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function w8(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=S8(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=C8(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var T8=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=h8(t,this.TimeBufferType),this.values=h8(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:h8(e.times,Array),values:h8(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),g8(e.settings)&&(n.settings={inTangents:h8(e.settings.inTangents,Array),outTangents:h8(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new b8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new y8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new v8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new x8(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fg:t=this.InterpolantFactoryMethodDiscrete;break;case pg:t=this.InterpolantFactoryMethodLinear;break;case mg:t=this.InterpolantFactoryMethodSmooth;break;case hg:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fg;case this.InterpolantFactoryMethodLinear:return pg;case this.InterpolantFactoryMethodSmooth:return mg;case this.InterpolantFactoryMethodBezier:return hg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;g8(this.settings)&&(E8(this.settings.inTangents,e),E8(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;g8(this.settings)&&(ex(this.settings.inTangents,e),ex(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mg,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,g8(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function E8(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ex(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}T8.prototype.ValueTypeName=``,T8.prototype.TimeBufferType=Float32Array,T8.prototype.ValueBufferType=Float32Array,T8.prototype.DefaultInterpolation=pg;var tx=class extends T8{constructor(e,t,n){super(e,t,n)}};tx.prototype.ValueTypeName=`bool`,tx.prototype.ValueBufferType=Array,tx.prototype.DefaultInterpolation=fg,tx.prototype.InterpolantFactoryMethodLinear=void 0,tx.prototype.InterpolantFactoryMethodSmooth=void 0;var nx=class extends T8{constructor(e,t,n,r){super(e,t,n,r)}};nx.prototype.ValueTypeName=`color`;var rx=class extends T8{constructor(e,t,n,r){super(e,t,n,r)}};rx.prototype.ValueTypeName=`number`;var ix=class extends _8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)b_.slerpFlat(i,0,a,c-o,a,c,s);return i}},ax=class extends T8{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ix(this.times,this.values,this.getValueSize(),e)}};ax.prototype.ValueTypeName=`quaternion`,ax.prototype.InterpolantFactoryMethodSmooth=void 0;var ox=class extends T8{constructor(e,t,n){super(e,t,n)}};ox.prototype.ValueTypeName=`string`,ox.prototype.ValueBufferType=Array,ox.prototype.DefaultInterpolation=fg,ox.prototype.InterpolantFactoryMethodLinear=void 0,ox.prototype.InterpolantFactoryMethodSmooth=void 0;var sx=class extends T8{constructor(e,t,n,r){super(e,t,n,r)}};sx.prototype.ValueTypeName=`vector`;var cx={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lx(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lx(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lx(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ux=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},dx=class{constructor(e){this.manager=e===void 0?ux:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dx.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fx={},px=class extends Error{constructor(e,t){super(e),this.response=t}},mx=class extends dx{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=cx.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(fx[e]!==void 0){fx[e].push({onLoad:t,onProgress:n,onError:r});return}fx[e]=[],fx[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&H(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=fx[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new px(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{cx.add(`file:${e}`,t);let n=fx[e];delete fx[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=fx[e];if(n===void 0)throw this.manager.itemError(e),t;delete fx[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hx=new WeakMap,gx=class extends dx{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cx.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=hx.get(a);e===void 0&&(e=[],hx.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=t_(`img`);function s(){l(),t&&t(this);let n=hx.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}hx.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cx.remove(`image:${e}`);let n=hx.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}hx.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cx.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},_x=class extends dx{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new b4,o=new mx(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?U(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new b4;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?Ep:t.wrapS,e.wrapT=t.wrapT===void 0?Ep:t.wrapT,e.magFilter=t.magFilter===void 0?im:t.magFilter,e.minFilter=t.minFilter===void 0?im:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=om),t.mipmapCount===1&&(e.minFilter=im),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},vx=class extends dx{constructor(e){super(e)}load(e,t,n,r){let i=new u1,a=new gx(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},yx=class extends v0{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bx=class extends yx{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(v0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xx=new g1,Sx=new K,Cx=new K,wx=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=sm,this.map=null,this.mapPass=null,this.matrix=new g1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new o3,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new d1(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sx),Cx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xx,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xx)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tx=new K,Ex=new b_,e5=new K,t5=class extends v0{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new g1,this.projectionMatrix=new g1,this.projectionMatrixInverse=new g1,this.coordinateSystem=e_,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tx,Ex,e5),e5.x===1&&e5.y===1&&e5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tx,Ex,e5.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tx,Ex,e5),e5.x===1&&e5.y===1&&e5.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tx,Ex,e5.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},n5=new K,r5=new G,i5=new G,a5=class extends t5{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=d_*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(u_*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return d_*2*Math.atan(Math.tan(u_*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){n5.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(n5.x,n5.y).multiplyScalar(-e/n5.z),n5.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(n5.x,n5.y).multiplyScalar(-e/n5.z)}getViewSize(e,t){return this.getViewBounds(e,r5,i5),t.subVectors(i5,r5)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(u_*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},o5=class extends wx{constructor(){super(new a5(90,1,.5,500)),this.isPointLightShadow=!0}},s5=class extends yx{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new o5}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},c5=class extends t5{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},l5=class extends wx{constructor(){super(new c5(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},u5=class extends yx{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(v0.DEFAULT_UP),this.updateMatrix(),this.target=new v0,this.shadow=new l5}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},d5=class extends Cy{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},f5=-90,p5=1,m5=class extends v0{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new a5(f5,p5,e,t);r.layers=this.layers,this.add(r);let i=new a5(f5,p5,e,t);i.layers=this.layers,this.add(i);let a=new a5(f5,p5,e,t);a.layers=this.layers,this.add(a);let o=new a5(f5,p5,e,t);o.layers=this.layers,this.add(o);let s=new a5(f5,p5,e,t);s.layers=this.layers,this.add(s);let c=new a5(f5,p5,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},h5=class extends a5{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},g5=RegExp(`[\\[\\]\\.:\\/]`,`g`),_5=`[^\\[\\]\\.:\\/]`,v5=`((?:WC+[\\/:])*)`.replace(`WC`,_5),y5=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_5),b5=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_5),x5=RegExp(`^`+v5+`([^\\[\\]:\\/]+)?`+y5+b5+`$`),S5=[`material`,`materials`,`bones`,`map`],C5=[`__proto__`,`constructor`,`prototype`],w5=class{constructor(e,t,n){let r=n||T5.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},T5=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(g5,``)}static parseTrackName(e){let t=x5.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);S5.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(C5.includes(r)||C5.includes(n.objectIndex)||C5.includes(i)||C5.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};T5.Composite=w5,T5.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},T5.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},T5.prototype.GetterByBindingType=[T5.prototype._getValue_direct,T5.prototype._getValue_array,T5.prototype._getValue_arrayElement,T5.prototype._getValue_toArray],T5.prototype.SetterByBindingTypeAndVersioning=[[T5.prototype._setValue_direct,T5.prototype._setValue_direct_setNeedsUpdate,T5.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[T5.prototype._setValue_array,T5.prototype._setValue_array_setNeedsUpdate,T5.prototype._setValue_array_setMatrixWorldNeedsUpdate],[T5.prototype._setValue_arrayElement,T5.prototype._setValue_arrayElement_setNeedsUpdate,T5.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[T5.prototype._setValue_fromArray,T5.prototype._setValue_fromArray_setNeedsUpdate,T5.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E5=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=W(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(W(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var e7=class extends s_{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},t7=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),n7=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),t7.floatView[0]=e;let t=t7.uint32View[0],n=t>>23&511;return t7.baseTable[n]+((t&8388607)>>t7.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return t7.uint32View[0]=t7.mantissaTable[t7.offsetTable[t]+(e&1023)]+t7.exponentTable[t],t7.floatView[0]}(e)}};function r7(e,t,n,r){let i=function(e){switch(e){case sm:case cm:return{byteLength:1,components:1};case um:case lm:case mm:return{byteLength:2,components:1};case hm:case gm:return{byteLength:2,components:4};case fm:case dm:case pm:return{byteLength:4,components:1};case vm:case ym:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case bm:return e*t;case Tm:case Em:return e*t/i.components*i.byteLength;case eh:case th:return e*t*2/i.components*i.byteLength;case xm:return e*t*3/i.components*i.byteLength;case Sm:case nh:return e*t*4/i.components*i.byteLength;case rh:case ih:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ah:case oh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ch:case uh:return Math.max(e,16)*Math.max(t,8)/4;case sh:case lh:return Math.max(e,8)*Math.max(t,8)/2;case dh:case fh:case mh:case hh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ph:case gh:case _h:case vh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case eg:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tg:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ng:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rg:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ig:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ag:case og:case sg:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cg:case lg:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ug:case dg:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function i7(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function a7(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var o7={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},s7=class extends p1{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new l3(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new m3(5,5,5),i=new c8({name:`CubemapFromEquirect`,uniforms:t8(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=im),new m5(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},c7=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new m5(1,10,null),this._boxMesh=new Y(new m3(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=f7(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=d7(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f7(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d7(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function l7(e,t,n){return new s7(e,{minFilter:om,generateMipmaps:t,type:mm,colorSpace:xg,depthBuffer:n})}function u7(e,t,n){return new c8({name:e,uniforms:t,vertexShader:o7.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function d7(e){return u7(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function f7(e){return u7(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p7=256,m7=256,h7=512,g7=class{constructor(e){this._cubeMapGenerator=new c7(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(h_(6/i),16),p7),o=Math.min(2*a,m7),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=l7(a,!1,!1),n.texture.minFilter=im);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=u7(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(h_(n),m7),h7);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=l7(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new C_},alphaMap:{value:null},alphaMapTransform:{value:new C_},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new C_}},envmap:{envMap:{value:null},envMapRotation:{value:new C_},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new C_}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new C_}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new C_},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new C_},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new C_},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new C_}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new C_}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new C_}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new C_},alphaTest:{value:0},uvTransform:{value:new C_}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new C_},alphaMap:{value:null},alphaMapTransform:{value:new C_},alphaTest:{value:0}}},_7={basic:{uniforms:n8([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:o7.meshbasic_vert,fragmentShader:o7.meshbasic_frag},lambert:{uniforms:n8([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:o7.meshlambert_vert,fragmentShader:o7.meshlambert_frag},phong:{uniforms:n8([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:o7.meshphong_vert,fragmentShader:o7.meshphong_frag},standard:{uniforms:n8([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:o7.meshphysical_vert,fragmentShader:o7.meshphysical_frag},toon:{uniforms:n8([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:o7.meshtoon_vert,fragmentShader:o7.meshtoon_frag},matcap:{uniforms:n8([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:o7.meshmatcap_vert,fragmentShader:o7.meshmatcap_frag},points:{uniforms:n8([X.points,X.fog]),vertexShader:o7.points_vert,fragmentShader:o7.points_frag},dashed:{uniforms:n8([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:o7.linedashed_vert,fragmentShader:o7.linedashed_frag},depth:{uniforms:n8([X.common,X.displacementmap]),vertexShader:o7.depth_vert,fragmentShader:o7.depth_frag},normal:{uniforms:n8([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:o7.meshnormal_vert,fragmentShader:o7.meshnormal_frag},sprite:{uniforms:n8([X.sprite,X.fog]),vertexShader:o7.sprite_vert,fragmentShader:o7.sprite_frag},background:{uniforms:{uvTransform:{value:new C_},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:o7.background_vert,fragmentShader:o7.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new C_}},vertexShader:o7.backgroundCube_vert,fragmentShader:o7.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:o7.cube_vert,fragmentShader:o7.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:o7.equirect_vert,fragmentShader:o7.equirect_frag},distance:{uniforms:n8([X.common,X.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:o7.distance_vert,fragmentShader:o7.distance_frag},shadow:{uniforms:n8([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:o7.shadow_vert,fragmentShader:o7.shadow_frag}};_7.physical={uniforms:n8([_7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new C_},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new C_},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new C_},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new C_},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new C_},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new C_},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new C_},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new C_},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new C_},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new C_},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new C_},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new C_},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new C_}}]),vertexShader:o7.meshphysical_vert,fragmentShader:o7.meshphysical_frag};var v7={r:0,b:0,g:0},y7=new g1,b7=new C_;b7.set(-1,0,0,0,1,0,0,0,1);function x7(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new g7(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(v7,i8(e)),n.buffers.color.setClear(v7.r,v7.g,v7.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new m3(1,1,1),new c8({name:`BackgroundCubeMaterial`,uniforms:t8(_7.backgroundCube.uniforms),vertexShader:_7.backgroundCube.vertexShader,fragmentShader:_7.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(y7.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(b7),l.material.toneMapped=e1.getTransfer(i.colorSpace)!==Cg,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new wb(2,2),new c8({name:`BackgroundMaterial`,uniforms:t8(_7.background.uniforms),vertexShader:_7.background.vertexShader,fragmentShader:_7.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=e1.getTransfer(i.colorSpace)!==Cg,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function S7(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function C7(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function w7(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function T7(e){let t=this,n=null,r=0,i=!1,a=!1,o=new i2,s=new C_,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var E7=256,e9=3,t9=20,n9=256,r9=16,i9=3,a9=new K,o9=new q,s9=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new c7(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=a9}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(o9));let h=new m5(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(E7,h_(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?E7:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=l7(e,!1,!1),n=Math.log2(e)-e9;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=l7(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u7(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n9}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=u7(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r9}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/r9);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-i9)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(n9*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u7(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t9}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function c9(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new s9(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new s9(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new s7(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function l9(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&a_(`WebGLRenderer: `+e+` extension not supported.`),t}}}function u9(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ly:cy)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function d9(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function f9(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function p9(e,t,n){let r=new WeakMap,i=new d1;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new m1(h,p,m,u);g.type=pm,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function m9(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var h9={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function g9(e,t,n,r,i,a){let o=new p1(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cy;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new l8({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new c5(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new p1(t,n,{type:mm,depthBuffer:!1,stencilBuffer:!1}),c=new p1(t,n,{type:mm,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new d3(t,n),a===!0&&(l.format=wm,l.type=_m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},e1.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=h9[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var _9=new u1,v9=new d3(1,1),y9=new f3(1),b9=new m1,x9=new h1,S9=new l3,C9=[],w9=[],T9=new Float32Array(16),E9=new Float32Array(9),eS=new Float32Array(4);function tS(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=C9[i];if(a===void 0&&(a=new Float32Array(i),C9[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function nS(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rS(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function iS(e,t){let n=w9[t];n===void 0&&(n=new Int32Array(t),w9[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function aS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function oS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nS(n,t))return;e.uniform2fv(this.addr,t),rS(n,t)}}function sS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nS(n,t))return;e.uniform3fv(this.addr,t),rS(n,t)}}function cS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nS(n,t))return;e.uniform4fv(this.addr,t),rS(n,t)}}function lS(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nS(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rS(n,t)}else{if(nS(n,r))return;eS.set(r),e.uniformMatrix2fv(this.addr,!1,eS),rS(n,r)}}function uS(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nS(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rS(n,t)}else{if(nS(n,r))return;E9.set(r),e.uniformMatrix3fv(this.addr,!1,E9),rS(n,r)}}function dS(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nS(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rS(n,t)}else{if(nS(n,r))return;T9.set(r),e.uniformMatrix4fv(this.addr,!1,T9),rS(n,r)}}function fS(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nS(n,t))return;e.uniform2iv(this.addr,t),rS(n,t)}}function mS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nS(n,t))return;e.uniform3iv(this.addr,t),rS(n,t)}}function hS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nS(n,t))return;e.uniform4iv(this.addr,t),rS(n,t)}}function gS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _S(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nS(n,t))return;e.uniform2uiv(this.addr,t),rS(n,t)}}function vS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nS(n,t))return;e.uniform3uiv(this.addr,t),rS(n,t)}}function yS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nS(n,t))return;e.uniform4uiv(this.addr,t),rS(n,t)}}function bS(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function xS(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?bS(v9):_9,n.setTexture2D(t||a,i)}function SS(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||x9,i)}function CS(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?bS(y9):S9,n.setTextureCube(t||a,i)}function wS(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||b9,i)}function TS(e,t){e.uniform1fv(this.addr,t)}function ES(e,t){let n=tS(t,this.size,2);e.uniform2fv(this.addr,n)}function eC(e,t){let n=tS(t,this.size,3);e.uniform3fv(this.addr,n)}function tC(e,t){let n=tS(t,this.size,4);e.uniform4fv(this.addr,n)}function nC(e,t){let n=tS(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rC(e,t){let n=tS(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function iC(e,t){let n=tS(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function aC(e,t){e.uniform1iv(this.addr,t)}function oC(e,t){e.uniform2iv(this.addr,t)}function sC(e,t){e.uniform3iv(this.addr,t)}function cC(e,t){e.uniform4iv(this.addr,t)}function lC(e,t){e.uniform1uiv(this.addr,t)}function uC(e,t){e.uniform2uiv(this.addr,t)}function dC(e,t){e.uniform3uiv(this.addr,t)}function fC(e,t){e.uniform4uiv(this.addr,t)}function pC(e,t,n){let r=this.cache,i=t.length,a=iS(n,i),o;nS(r,a)||(e.uniform1iv(this.addr,a),rS(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?bS(v9):_9;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mC(e,t,n){let r=this.cache,i=t.length,a=iS(n,i);nS(r,a)||(e.uniform1iv(this.addr,a),rS(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||x9,a[e])}function hC(e,t,n){let r=this.cache,i=t.length,a=iS(n,i),o;nS(r,a)||(e.uniform1iv(this.addr,a),rS(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?bS(y9):S9;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gC(e,t,n){let r=this.cache,i=t.length,a=iS(n,i);nS(r,a)||(e.uniform1iv(this.addr,a),rS(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||b9,a[e])}var _C=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return aS;case 35664:return oS;case 35665:return sS;case 35666:return cS;case 35674:return lS;case 35675:return uS;case 35676:return dS;case 5124:case 35670:return fS;case 35667:case 35671:return pS;case 35668:case 35672:return mS;case 35669:case 35673:return hS;case 5125:return gS;case 36294:return _S;case 36295:return vS;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return xS;case 35679:case 36299:case 36307:return SS;case 35680:case 36300:case 36308:case 36293:return CS;case 36289:case 36303:case 36311:case 36292:return wS}}(t.type)}},vC=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return TS;case 35664:return ES;case 35665:return eC;case 35666:return tC;case 35674:return nC;case 35675:return rC;case 35676:return iC;case 5124:case 35670:return aC;case 35667:case 35671:return oC;case 35668:case 35672:return sC;case 35669:case 35673:return cC;case 5125:return lC;case 36294:return uC;case 36295:return dC;case 36296:return fC;case 35678:case 36198:case 36298:case 36306:case 35682:return pC;case 35679:case 36299:case 36307:return mC;case 35680:case 36300:case 36308:case 36293:return hC;case 36289:case 36303:case 36311:case 36292:return gC}}(t.type)}},yC=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bC=/(\w+)(\])?(\[|\.)?/g;function xC(e,t){e.seq.push(t),e.map[t.id]=t}function SC(e,t,n){let r=e.name,i=r.length;for(bC.lastIndex=0;;){let a=bC.exec(r),o=bC.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xC(n,l===void 0?new _C(s,e,t):new vC(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yC(s),xC(n,e)),n=e}}}var CC=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);SC(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wC(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var TC=37297,EC=0,ew=new C_;function tw(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var nw={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},rw=new K;function iw(e){return e!==``}function aw(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ow(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sw=/^[ \t]*#include +<([\w\d./]+)>/gm;function cw(e){return e.replace(sw,lw)}function lw(e,t){let n=o7[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return cw(n)}var uw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dw(e){return e.replace(uw,fw)}function fw(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function pw(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var mw={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hw={302:`ENVMAP_MODE_REFRACTION`},gw={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _w(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mw[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hw[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gw[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(iw).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iw).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iw).join(`
`)).length>0&&(g+=`
`)):(h=[pw(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(iw).join(`
`),g=[pw(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:o7.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=nw[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,o7.colorspace_pars_fragment,function(e,t){let n=function(e){e1._getMatrix(ew,e1.workingColorSpace,e);let t=`mat3( ${ew.elements.map(e=>e.toFixed(4))} )`;switch(e1.getTransfer(e)){case Sg:return[t,`LinearTransferOETF`];case Cg:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(e1.getLuminanceCoefficients(rw),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rw.x.toFixed(4)}, ${rw.y.toFixed(4)}, ${rw.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(iw).join(`
`)),o=cw(o),o=aw(o,n),o=ow(o,n),s=cw(s),s=aw(s,n),s=ow(s,n),o=dw(o),s=dw(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wC(i,i.VERTEX_SHADER,v),x=wC(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=tw(i,b,`vertex`),n=tw(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new CC(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,TC)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=EC++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vw=0,yw=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bw(e),t.set(e,n)),n}},bw=class{constructor(e){this.id=vw++,this.code=e,this.usedTimes=0}};function xw(e,t,n,r,i,a){let o=new e0,s=new yw,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_7[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,P=!!i.metalnessMap,de=!!i.roughnessMap,F=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=F&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ve&&!!i.transmissionMap,rt=ve&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:e1.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:P,roughnessMap:de,anisotropy:F,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ve,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||F),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&e1.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&e1.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_7[t];n=a8.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _w(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sw(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Cw(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ww(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tw(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Cw),r.length>1&&r.sort(t||ww),i.length>1&&i.sort(t||ww)}}}function Ew(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Tw,e.set(t,[i])):n>=r.length?(i=new Tw,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function eT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var tT=0;function nT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rT(e){let t=new eT,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new g1,o=new g1;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(nT);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=tT++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function iT(e){let t=new rT(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function aT(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new iT(e),t.set(n,[a])):r>=i.length?(a=new iT(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var oT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cT=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],lT=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],uT=new g1,dT=new K,fT=new K;function pT(e,t,n){let r=new o3,i=new G,a=new G,o=new d1,s=new p8,c=new m8,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new c8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:oT,fragmentShader:sT}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cy;m.setAttribute(`position`,new sy(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new p1(i.x,i.y,{format:eh,type:mm,minFilter:im,magFilter:im,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new d3(i.x,i.y,pm),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Cm,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tm,d.map.depthTexture.magFilter=tm}else l.isPointLight?(d.map=new s7(i.x),d.map.depthTexture=new f3(i.x,fm)):(d.map=new p1(i.x,i.y),d.map.depthTexture=new d3(i.x,i.y,fm)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Cm,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=im,d.map.depthTexture.magFilter=im):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tm,d.map.depthTexture.magFilter=tm);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dT.setFromMatrixPosition(l.matrixWorld),e.position.copy(dT),fT.copy(e.position),fT.add(cT[t]),e.up.copy(lT[t]),e.lookAt(fT),e.updateMatrixWorld(),n.makeTranslation(-dT.x,-dT.y,-dT.z),uT.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(uT,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new p1(i.x,i.y,{format:eh,type:mm}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function mT(e,t){let n=new function(){let t=!1,n=new d1,r=null,i=new d1(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=o_[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new d1().fromArray(ne),ae=new d1().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),de(!1),F(1),ce(e.CULL_FACE),P(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function P(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function F(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:P,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?P(0):P(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:F,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function hT(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):t_(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Sg:e1.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=e1.getPrimaries(e1.workingColorSpace),r=o.colorSpace===``?null:e1.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===wm,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[Tp]:e.REPEAT,[Ep]:e.CLAMP_TO_EDGE,[em]:e.MIRRORED_REPEAT},re={[tm]:e.NEAREST,[nm]:e.NEAREST_MIPMAP_NEAREST,[rm]:e.NEAREST_MIPMAP_LINEAR,[im]:e.LINEAR,[am]:e.LINEAR_MIPMAP_NEAREST,[om]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&a_(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=tm,s=s!==1003&&s!==1006&&a.mipmaps.length>0?nm:tm),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=e1.getPrimaries(e1.workingColorSpace),r=o.colorSpace===``?null:e1.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===wm,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=r7(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=r7(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,F(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=F(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function P(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function F(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(e1.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&P(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=F(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&P(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=N,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function gT(e,t){return{convert:function(n,r=``){let i,a=e1.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _T=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yT=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new p3(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new c8({vertexShader:_T,fragmentShader:vT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new wb(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bT=class extends s_{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new yT,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new a5;T.viewport=new d1;let E=new a5;E.viewport=new d1;let D=[T,E],O=new h5,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new x0,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new x0,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new x0,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?wm:Cm,a=_.stencil?_m:fm);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new p1(d.textureWidth,d.textureHeight,{format:Sm,type:sm,depthTexture:new d3(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new p1(f.framebufferWidth,f.framebufferHeight,{format:Sm,type:sm,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=d_*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new i7;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new a5,o.layers.enable(n),o.viewport=new d1,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new p3,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},xT=new g1,ST=new C_;ST.set(-1,0,0,0,1,0,0,0,1);function CT(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xT.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ST),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,i8(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function wT(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var TT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ET=null,eE=class{constructor(e={}){let{canvas:t=function(){let e=t_(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sm}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([nh,th,Em]),g=new Set([sm,fm,um,_m,hm,gm]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=bg;let j=0,ee=0,M=null,te=-1,ne=null,re=new d1,ie=new d1,ae=null,oe=new q(0),se=0,ce=t.width,N=t.height,le=1,ue=null,P=null,de=new d1(0,0,ce,N),F=new d1(0,0,ce,N),fe=!1,pe=new o3,me=new c3,he=!1,ge=!1,_e=new g1,ve=new K,ye=new d1,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return M===null?le:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),U(`WebGLRenderer: `+e.message),e}function yt(){we=new l9(I),we.init(),gt=new gT(I,we),Te=new w7(I,we,e,gt),L=new mT(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new f9(I),et=new Sw,tt=new hT(I,we,L,et,Te,gt,Ee),nt=new c9(T),rt=new a7(I),_t=new S7(I,rt),it=new u9(I,rt,Ee,_t),at=new m9(I,it,rt,_t,Ee),pt=new p9(I,Te,tt),ut=new T7(et),ot=new xw(T,nt,we,Te,_t,ut),st=new CT(T,et),ct=new Ew,lt=new aT(we),ft=new x7(T,nt,L,at,p,s),dt=new pT(T,at,Te),vt=new wT(I,Ee,Te,L),mt=new C7(I,we,Ee),ht=new d9(I,we,Ee),Ee.programs=ot.programs,T.capabilities=Te,T.extensions=we,T.properties=et,T.renderLists=ct,T.shadowMap=dt,T.state=L,T.info=Ee}m!==1009&&(w=new g9(m,t.width,t.height,o,r,i));let bt=new bT(T,I);function xt(e){e.preventDefault(),r_(`WebGLRenderer: Context Lost.`),E=!0}function St(){r_(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),Ee.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=et.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),et.remove(e)}(t)}function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.xr=bt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){bt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.viewport(re.copy(de).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(F)},this.setScissor=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),L.scissor(ie.copy(F).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){P=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),tt.dispose(),et.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),tt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:e1.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=et.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=et.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,tt),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,tt),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,tt),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,tt)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,tt))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,tt),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,tt),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,tt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ET===null&&(ET=new b4(TT,16,16,eh,mm),ET.name=`DFG_LUT`,ET.minFilter=im,ET.magFilter=im,ET.wrapS=Ep,ET.wrapT=Ep,ET.generateMipmaps=!1,ET.needsUpdate=!0),ET)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}CC.upload(I,dn(v),j,tt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(CC.upload(I,dn(v),j,tt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=et.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ut.init(this.clippingPlanes,ge))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=et.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new i7;function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&L.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new p1(1,1,{generateMipmaps:!0,type:e?mm:sm,minFilter:om,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:e1.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=be);let r=et.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=CC.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=et.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e){let t=et.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=tt.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,e_,t.reversedDepth),ge=this.localClippingEnabled,he=ut.init(this.clippingPlanes,ge),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,P),(xe=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),he===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);xe&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),xe&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(tt.updateMultisampleRenderTarget(M),tt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],tt.setTextureUnits(x.state.textureUnits),he===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=et.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),et.get(e.texture).__webglTexture=t,et.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=et.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=et.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,L.viewport(re),L.scissor(ie),L.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)tt.setupRenderTarget(e);else if(o.__hasExternalTextures)tt.rebindTextures(e,et.get(e.texture).__webglTexture,et.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&et.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);tt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=et.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&tt.useMultisampledRTT(e)===!1?et.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(de).multiplyScalar(le).round(),ie.copy(F).multiplyScalar(le).round(),ae=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(re),L.scissor(ie),L.setScissorTest(ae),i){let r=et.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=et.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=et.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=et.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=et.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=pn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,gt.convert(u),gt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;tt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(tt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(tt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(tt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=et.get(e),r=et.get(t),h=et.get(n.__renderTarget),g=et.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||et.has(e)){let n=et.get(e),r=et.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){et.get(e).__webglFramebuffer===void 0&&tt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?tt.setTextureCube(e,0):e.isData3DTexture?tt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?tt.setTexture2DArray(e,0):tt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return e_}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e1._getDrawingBufferColorSpace(e),t.unpackColorSpace=e1._getUnpackColorSpace()}},tE={type:`change`},nE={type:`start`},rE={type:`end`},iE=new e4,aE=new i2,oE=Math.cos(70*y_.DEG2RAD),sE=new K,cE=2*Math.PI,lE={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uE=1e-6,dE=class extends e7{constructor(e,t=null){super(e,t),this.state=lE.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Cp.ROTATE,MIDDLE:Cp.DOLLY,RIGHT:Cp.PAN},this.touches={ONE:wp.ROTATE,TWO:wp.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new b_,this._lastTargetPosition=new K,this._quat=new b_().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new E5,this._sphericalDelta=new E5,this._scale=1,this._panOffset=new K,this._rotateStart=new G,this._rotateEnd=new G,this._rotateDelta=new G,this._panStart=new G,this._panEnd=new G,this._panDelta=new G,this._dollyStart=new G,this._dollyEnd=new G,this._dollyDelta=new G,this._dollyDirection=new K,this._mouse=new G,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pE.bind(this),this._onPointerDown=fE.bind(this),this._onPointerUp=mE.bind(this),this._onContextMenu=xE.bind(this),this._onMouseWheel=_E.bind(this),this._onKeyDown=vE.bind(this),this._onTouchStart=yE.bind(this),this._onTouchMove=bE.bind(this),this._onMouseDown=hE.bind(this),this._onMouseMove=gE.bind(this),this._interceptControlDown=SE.bind(this),this._interceptControlUp=CE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=lE.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(tE),this.update(),this.state=lE.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sE.copy(t).sub(this.target),sE.applyQuaternion(this._quat),this._spherical.setFromVector3(sE),this.autoRotate&&this.state===lE.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=cE:n>Math.PI&&(n-=cE),r<-Math.PI?r+=cE:r>Math.PI&&(r-=cE),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(sE.setFromSpherical(this._spherical),sE.applyQuaternion(this._quatInverse),t.copy(this.target).add(sE),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=sE.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new K(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new K(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=sE.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(iE.origin.copy(this.object.position),iE.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(iE.direction))<oE?this.object.lookAt(this.target):(aE.setFromNormalAndCoplanarPoint(this.object.up,this.target),iE.intersectPlane(aE,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>uE||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uE||this._lastTargetPosition.distanceToSquared(this.target)>uE?(this.dispatchEvent(tE),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?cE/60/60*this.autoRotateSpeed:cE/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sE.setFromMatrixColumn(t,0),sE.multiplyScalar(-e),this._panOffset.add(sE)}_panUp(e,t){this.screenSpacePanning===!0?sE.setFromMatrixColumn(t,1):(sE.setFromMatrixColumn(t,0),sE.crossVectors(this.object.up,sE)),sE.multiplyScalar(e),this._panOffset.add(sE)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;sE.copy(r).sub(this.target);let i=sE.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cE*this._rotateDelta.x/t.clientHeight),this._rotateUp(cE*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(cE*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-cE*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(cE*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-cE*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cE*this._rotateDelta.x/t.clientHeight),this._rotateUp(cE*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new G,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fE(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function pE(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function mE(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(rE),this.state=lE.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function hE(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cp.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=lE.DOLLY;break;case Cp.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lE.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lE.ROTATE}break;case Cp.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lE.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lE.PAN}break;default:this.state=lE.NONE}this.state!==lE.NONE&&this.dispatchEvent(nE)}function gE(e){switch(this.state){case lE.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case lE.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case lE.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function _E(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===lE.NONE&&(e.preventDefault(),this.dispatchEvent(nE),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(rE))}function vE(e){this.enabled!==!1&&this._handleKeyDown(e)}function yE(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case wp.ROTATE:if(this.enableRotate===!1){this.state=lE.NONE;break}this._handleTouchStartRotate(e),this.state=lE.TOUCH_ROTATE;break;case wp.PAN:if(this.enablePan===!1){this.state=lE.NONE;break}this._handleTouchStartPan(e),this.state=lE.TOUCH_PAN;break;default:this.state=lE.NONE}break;case 2:switch(this.touches.TWO){case wp.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=lE.TOUCH_DOLLY_PAN;break;case wp.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=lE.TOUCH_DOLLY_ROTATE;break;default:this.state=lE.NONE}break;default:this.state=lE.NONE}this.state!==lE.NONE&&this.dispatchEvent(nE)}function bE(e){switch(this._trackPointer(e),this.state){case lE.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case lE.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case lE.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case lE.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=lE.NONE}}function xE(e){this.enabled!==!1&&e.preventDefault()}function SE(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function CE(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var wE=class extends ev{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new m3;e.deleteAttribute(`uv`);let t=new u8({side:1}),n=new u8,r=new s5(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new n3(e,n,6),o=new v0;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Y(e,TE(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Y(e,TE(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Y(e,TE(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Y(e,TE(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Y(e,TE(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(e,TE(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function TE(e){return new f8({color:0,emissive:0xffffff,emissiveIntensity:e})}var EE=new K;function eD(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;EE.copy(t),EE[r]=0,EE.normalize();let l=.5*o/(o+s),u=1-EE.angleTo(e)/c;return Math.sign(EE[n])===1?u*l:s/(o+s)+l+l*(1-u)}var tD=class e extends m3{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=eD(m,c,`z`,`y`,i,n),f[a+1]=1-eD(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-eD(m,c,`z`,`y`,i,n),f[a+1]=1-eD(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-eD(m,c,`x`,`z`,i,e),f[a+1]=eD(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-eD(m,c,`x`,`z`,i,e),f[a+1]=1-eD(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-eD(m,c,`x`,`y`,i,e),f[a+1]=1-eD(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=eD(m,c,`x`,`y`,i,e),f[a+1]=1-eD(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},nD=[1,-1,-1,1],rD=1/90,iD=(e,t,n)=>new c8({side:2,transparent:!0,depthWrite:!1,uniforms:{turn:{value:0},smear:{value:0},ghost:{value:0},light:{value:1},blades:{value:e},colour:{value:new q(t)},motor:{value:new q(n)}},vertexShader:`varying vec2 at; void main() { at = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec2 at;
      uniform float turn, smear, ghost, light, blades;
      uniform vec3 colour, motor;
      // Share of the smear, centred here, that a blade covers. All in blade spacings.
      float covered(float x, float wide, float blur) {
        x = fract(x + 0.5) - 0.5;
        float b = clamp(blur, 0.02, 1.0), sum = 0.0;
        for (int k = -1; k <= 1; k++) {
          float c = x + float(k);
          sum += max(min(c + b * 0.5, wide * 0.5) - max(c - b * 0.5, -wide * 0.5), 0.0);
        }
        return sum / b;
      }
      void main() {
        float r = length(at);
        if (r > 1.0) discard;
        float angle = atan(at.y, at.x) / 6.2831853;
        float bend = 0.05 * r * r; // swept tips
        float chord = mix(0.17, 0.1, r) * smoothstep(1.0, 0.93, r) + 0.03; // of the prop's radius
        float wide = min(chord * blades / (6.2831853 * max(r, 0.12)) * 1.6, 0.9);
        float seen = covered((angle + bend - turn) * blades, wide, smear * blades);
        float fast = smoothstep(0.4, 1.2, smear * blades);
        seen = mix(seen, min(seen * 0.45 + 0.75 * covered((angle + bend - ghost) * blades, wide, 0.1) + 0.25 * smoothstep(0.94, 0.975, r), 0.85), fast);
        float hub = smoothstep(0.105, 0.09, r);
        float edge = smoothstep(1.0, 0.985, r);
        vec3 c = mix(colour * (0.6 + 0.5 * r), motor * (0.35 + 0.65 * smoothstep(0.03, 0.05, r)), hub) * light;
        gl_FragColor = vec4(c, max(seen * 0.9, hub) * edge);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});function aD(e,t){let n=new y0,[r,i,a]=[e*1.05,e*.07,e*.75],o=[[r,-a*.6],[r,a*.25],[r+i,a*.4],[r+i*1.7,a*.38],[r+i*1.8,a*.3],[r+i*1.1,a*.16],[r+i,-a*.6],[r,-a*.6]].map(([e,t])=>new G(e,t));n.add(new Y(new Cb(o,56),t));for(let i=0;i<3;i++){let o=new Y(new m3(r,e*.07,e*.1),t);o.position.x=r/2,o.position.y=-a*.55;let s=new y0;s.rotation.y=i/3*Math.PI*2+.5,s.add(o),n.add(s)}return n}var oD=class{scene=new ev;camera=new a5(95,1,.002,2);sky=new bx;sun=new u5;from=new K(0,1,0);light=1;body=null;props=[];built=null;maxRpm=0;solid=!1;constructor(){this.scene.add(this.sky,this.sun,this.sun.target)}lightWith(e,t){this.scene.environment=t,this.sky.color.set(e.sky),this.sky.groundColor.set(e.ground),this.sky.intensity=e.ambient,this.sun.color.set(e.sun),this.sun.intensity=e.strength,this.from=e.from,this.light=e.props}update(e,t,n){this.built!==t&&this.build(t),this.props.forEach(({material:t,way:r},i)=>{let a=t.uniforms,o=e.motors[i]*this.maxRpm/60;a.turn.value=(a.turn.value+r*o*n)%1,a.ghost.value=(a.ghost.value+r*(.6+i*.13)*n)%1,a.smear.value=o*rD,a.light.value=this.light})}build(e){this.built=e,this.maxRpm=e.maxRpm,this.body&&(this.scene.remove(this.body),this.body.traverse(e=>{e instanceof Y&&(e.geometry.dispose(),e.material.dispose())})),this.body=null,this.props=[];let{frame:t}=e;if(this.solid=t.ducts,!t.camera)return;let n=new y0;n.position.set(-t.camera.x,-t.camera.y,-t.camera.z);let r=new d8({color:t.paint.frame,roughness:.5,clearcoat:.7,clearcoatRoughness:.12,side:2});for(let i=0;i<4;i++){let a=new y0;a.position.set((i%2?-1:1)*e.motorOffset,0,(i<2?-1:1)*e.motorOffset);let o=iD(e.blades,t.paint.props,t.paint.motors);o.uniforms.turn.value=i*.21;let s=new Y(new g3(t.propRadius,64).rotateX(-Math.PI/2),o);s.renderOrder=1,a.add(s),t.ducts&&a.add(aD(t.propRadius,r)),n.add(a),this.props.push({material:o,way:nD[i]})}this.scene.add(n),this.body=n}draw(e,t,n,r,i){if(!this.body)return;this.camera.quaternion.copy(n),(this.camera.fov!==r||this.camera.aspect!==i)&&(this.camera.fov=r,this.camera.aspect=i,this.camera.updateProjectionMatrix());let a=t.clone().invert();this.sun.position.copy(this.from).applyQuaternion(a),this.scene.environmentRotation.setFromQuaternion(a),e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.camera),e.autoClear=!0}},sD=[1,-1,-1,1],cD=(e,t,n=0)=>new u8({color:e,roughness:t,metalness:n}),lD=(e,t,n=0,r=1)=>new d8({color:e,roughness:t,metalness:n,clearcoat:r,clearcoatRoughness:.06}),uD=class{group=new y0;frame;props;motors;trim;black=cD(`#141517`,.5);metal=cD(`#c9ced2`,.3,.9);copper=cD(`#b5682f`,.4,.8);glass=lD(`#0a1018`,.08,.3);constructor(e){let t=e.frame.paint;this.frame=lD(t.frame,.45,0,.8),this.frame.side=2,this.props=new u8({color:t.props,roughness:.4,transparent:!0,opacity:.9,side:2}),this.motors=lD(t.motors,.34,.65),this.trim=cD(t.trim,.5)}add(e,t,n=0,r=0,i=0){let a=new Y(e,t);return a.position.set(n,r,i),a.castShadow=a.receiveShadow=!0,this.group.add(a),a}box(e,t,n,r,i,a,o,s=.12){return this.add(new tD(t,n,r,3,Math.min(t,n,r)*s),e,i,a,o)}round(e,t,n,r,i,a,o=t){return this.add(new _3(o,t,n,32),e,r,i,a)}beam(e,t,n,r,i){let a=t.distanceTo(n),o=this.box(e,r,i,a,0,0,0,.3);return o.position.copy(t).add(n).multiplyScalar(.5),o.lookAt(n),o}lens(e,t,n,r){let i=new y0;i.position.set(0,t,n),i.rotation.x=y_.degToRad(r);let a=(e,t,n)=>{let r=new Y(e,t);r.position.z=n,r.castShadow=!0,i.add(r)};a(new tD(e,e,e*.7,2,e*.1),this.black,0),a(((e,t)=>new _3(e,e,t,28).rotateX(Math.PI/2))(e*.4,e*.5),this.black,-e*.55),a(new Eb(e*.33,24,12).scale(1,1,.5),this.glass,-e*.76),this.group.add(i)}power(e,t,n){let r=e.motorOffset;for(let i=0;i<4;i++){let[a,o]=[(i%2?-1:1)*r,(i<2?-1:1)*r],[s,c]=[t,n];this.round(this.black,s*.92,c*.16,a,-c*1.02,o),this.round(this.copper,s*.8,c*.3,a,-c*.82,o),this.round(this.motors,s,c*.5,a,-c*.45,o),this.round(this.motors,s,c*.14,a,-c*.13,o,s*.72);let l=this.add(dD(e.frame.propRadius,e.blades,sD[i]),this.props,a,0,o);l.rotation.y=.5+i*.85,l.renderOrder=1,this.round(this.metal,s*.2,c*.28,a,c*.14,o)}}};function dD(e,t,n){let r=[],i=(e,t,n,i)=>r.push(...e,...t,...n,...t,...i,...n);for(let r=0;r<t;r++){let a=r/t*Math.PI*2,o=(t,r)=>{let i=t/14,o=e*(.08+.92*i),s=e*(.1+.2*Math.sin(Math.min(i*1.5+.12,1.55))-.14*i)*(i>.92?1-((i-.92)/.08)**2*.65:1),c=.62-.42*i,l=(r-.45)*s*Math.cos(c)-e*.1*i*i,u=(r-.5)*s*Math.sin(c),[d,f]=[o,l*n];return[d*Math.cos(a)-f*Math.sin(a),u,d*Math.sin(a)+f*Math.cos(a)]};for(let e=0;e<14;e++)for(let t of[0,.5])i(o(e,t),o(e+1,t),o(e,t+.5),o(e+1,t+.5))}let a=new _3(e*.1,e*.1,e*.1,24).toNonIndexed();r.push(...a.getAttribute(`position`).array),a.dispose();let o=new Cy;return o.setAttribute(`position`,new J(r,3)),o.computeVertexNormals(),o}function fD(e,t,n){let r=new uD(t);e===`freestyle`?function(e,t,n){let r=t.motorOffset/.08,i=t.motorOffset,a=-.026*r;e.power(t,.0138*r,.02*r);for(let t of[-1,1])e.beam(e.frame,new K(-i*1.06,a,-i*1.06*t),new K(i*1.06,a,i*1.06*t),.016*r,.005*r);for(let t=0;t<4;t++)e.round(e.frame,.0155*r,.005*r,(t%2?-1:1)*i,a,(t<2?-1:1)*i);e.box(e.frame,.044*r,.003*r,.15*r,0,a+.004*r,0,.3),e.box(e.frame,.036*r,.0025*r,.16*r,0,.007*r,.002*r,.3);for(let t of[-1,1]){for(let n of[-.066,-.03,.034,.07])e.round(e.trim,.0028*r,.028*r,t*.0145*r,-.008*r,n*r);e.box(e.trim,.0025*r,.024*r,.03*r,t*.0125*r,-.008*r,-.068*r)}e.box(e.black,.03*r,.0025*r,.03*r,0,-.013*r,.002*r),e.box(e.black,.03*r,.0025*r,.03*r,0,-.005*r,.002*r),e.lens(.019*r,-.008*r,-.074*r,n),e.box(e.black,.037*r,.034*r,.078*r,0,.0255*r,.004*r,.1),e.box(e.trim,.0385*r,.0362*r,.017*r,0,.0255*r,.004*r,.06),e.beam(e.trim,new K(.009*r,.036*r,.043*r),new K(.008*r,0*r,.072*r),.004*r,.004*r);let o=e.round(e.black,.0014*r,.05*r,0,.022*r,.094*r);o.rotation.x=.5,e.round(e.trim,.0085*r,.012*r,0,.047*r,.107*r).rotation.x=.5}(r,t,n):e===`whoop`?function(e,t,n){let r=t.motorOffset/.023,i=t.motorOffset;e.power(t,.0048*r,.0062*r);for(let n=0;n<4;n++){let r=aD(t.frame.propRadius,e.frame);r.position.set((n%2?-1:1)*i,0,(n<2?-1:1)*i),r.traverse(e=>e.castShadow=e.receiveShadow=!0),e.group.add(r)}let a=-.0065*r;for(let t of[-1,1])e.beam(e.frame,new K(-i,a,-i*t),new K(i,a,i*t),.003*r,.0014*r);e.box(e.black,.021*r,.0014*r,.021*r,0,-.004*r,0).rotation.y=Math.PI/4;let o=e.add(new Eb(.0125*r,32,20,0,Math.PI*2,0,Math.PI/2).scale(.82,1.15,1.02),e.trim,0,-.0035*r,8e-4*r);e.trim.side=2,o.renderOrder=0,e.lens(.0082*r,.0045*r,-.0085*r,n),e.box(e.black,.0115*r,.0068*r,.048*r,0,-.0125*r,.002*r,.2),e.box(e.trim,.0118*r,.0071*r,.006*r,0,-.0125*r,.022*r,.2);let s=e.round(e.black,4e-4*r,.022*r,0,.013*r,.0135*r);s.rotation.x=.35}(r,t,n):function(e,t){let n=t.motorOffset/.087,r=t.motorOffset,i=(e,t,r)=>new K(e*n,t*n,r*n);e.power(t,.0105*n,.014*n),e.box(e.frame,.062*n,.042*n,.142*n,0,-.022*n,.004*n,.38),e.box(e.frame,.05*n,.02*n,.09*n,0,0*n,.02*n,.45),e.box(e.trim,.0625*n,.0035*n,.12*n,0,-.024*n,.006*n,.3),e.box(e.trim,.034*n,.013*n,.02*n,0,-.02*n,.0685*n,.2);for(let t of[-1,1]){e.beam(e.frame,i(t*.026,-.012,-.045),new K(t*r,-.018*n,-r),.015*n,.01*n),e.beam(e.frame,i(t*.026,-.03,.04),new K(t*r,-.02*n,r),.015*n,.01*n);for(let i of[-1,1])e.round(e.frame,.0115*n,.012*n,t*r,-.02*n,i*r);e.box(e.trim,.007*n,.03*n,.01*n,t*r,-.038*n,-r,.4),e.box(e.trim,.007*n,.026*n,.01*n,t*r,-.038*n,r,.4),e.round(e.glass,.0052*n,.003*n,t*.017*n,-.013*n,-.0655*n).rotation.x=Math.PI/2}e.box(e.black,.03*n,.008*n,.03*n,0,-.043*n,-.05*n,.4),e.lens(.021*n,-.047*n,-.066*n,0)}(r,t),r.group.position.y=-new hv().setFromObject(r.group).min.y;let i=new y0;return i.add(r.group),i}function pD(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=e,n(r.getContext(`2d`),e,E(t));let i=new u3(r);return i.wrapS=i.wrapT=Tp,i.colorSpace=bg,i.anisotropy=8,i}var mD=(e,t=1)=>`rgba(${e},${e},${e},${t})`;function hD(e,t,n,r,i,a=3){for(let o=0;o<r;o++){e.fillStyle=mD(n()<.5?0:255,n()*i);let r=1+n()*a;e.fillRect(n()*t,n()*t,r,r)}}function gD(e,t,n,r,i,a){for(let o=0;o<r;o++){let[r,o,s]=[n()*t,n()*t,a*(.3+n()*.7)],c=i[Math.floor(n()*i.length)];for(let n of[-t,0,t])for(let i of[-t,0,t]){let t=e.createRadialGradient(r+n,o+i,0,r+n,o+i,s);t.addColorStop(0,c),t.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=t,e.fillRect(r+n-s,o+i-s,s*2,s*2)}}}var _D=()=>({grass:pD(1024,1,(e,t,n)=>{e.fillStyle=`#66813a`,e.fillRect(0,0,t,t),gD(e,t,n,60,[`rgba(140,150,70,.35)`,`rgba(60,95,35,.4)`,`rgba(150,135,80,.25)`],220);let r=[`#7f9a48`,`#53702c`,`#93a354`,`#486527`,`#a39f5c`];for(let i=0;i<26e3;i++){e.strokeStyle=r[Math.floor(n()*r.length)],e.globalAlpha=.25+n()*.5,e.lineWidth=1+n();let[i,a,o]=[n()*t,n()*t,n()*Math.PI*2];e.beginPath(),e.moveTo(i,a),e.lineTo(i+Math.cos(o)*9,a+Math.sin(o)*9),e.stroke()}}),concrete:pD(512,2,(e,t,n)=>{e.fillStyle=`#c9c5bb`,e.fillRect(0,0,t,t),gD(e,t,n,40,[`rgba(90,85,75,.18)`,`rgba(255,255,250,.2)`],130),hD(e,t,n,5e3,.12),e.strokeStyle=`rgba(70,65,60,.35)`,e.strokeRect(0,0,t,t)}),brick:pD(512,3,(e,t,n)=>{e.fillStyle=`#b3a595`,e.fillRect(0,0,t,t);let[r,i]=[t/8,t/24];for(let t=0;t<24;t++)for(let a=-1;a<9;a++){let o=.82+n()*.32;e.fillStyle=`rgb(${168*o},${98*o},${76*o})`;let s=(a+t%2/2)*r;e.fillRect(s+1.5,t*i+1.5,r-3,i-3)}hD(e,t,n,5e3,.14)}),planks:pD(256,4,(e,t,n)=>{for(let r=0;r<8;r++){let i=.8+n()*.35;e.fillStyle=`rgb(${150*i},${116*i},${80*i})`,e.fillRect(r*t/8,0,t/8-2,t)}hD(e,t,n,2500,.15)}),ribbed:pD(256,5,(e,t,n)=>{for(let n=0;n<t;n++)e.fillStyle=mD(212+38*Math.sin(n/t*Math.PI*2*8)),e.fillRect(n,0,1,t);gD(e,t,n,12,[`rgba(120,75,40,.25)`,`rgba(60,50,45,.15)`],60),hD(e,t,n,1500,.1)}),foliage:pD(256,6,(e,t,n)=>{e.fillStyle=`#c8c8c8`,e.fillRect(0,0,t,t);for(let r=0;r<3500;r++)e.fillStyle=mD(130+n()*125,.6),e.beginPath(),e.ellipse(n()*t,n()*t,5,2.5,n()*3,0,7),e.fill()}),rock:pD(1024,9,(e,t,n)=>{e.fillStyle=`#8d877c`,e.fillRect(0,0,t,t),gD(e,t,n,90,[`rgba(60,56,50,.3)`,`rgba(190,182,165,.28)`,`rgba(120,105,85,.25)`],150);for(let r=0;r<130;r++){let[r,i]=[n()*t,n()*t],a=Array.from({length:7},()=>[(n()-.35)*46,(n()-.5)*34]);for(let n of[-t,0,t])for(let o of[-t,0,t]){e.strokeStyle=`rgba(38,34,30,.4)`,e.lineWidth=1.6,e.beginPath();let[t,s]=[r+n,i+o];e.moveTo(t,s);for(let[n,r]of a)e.lineTo(t+=n,s+=r);e.stroke()}}hD(e,t,n,16e3,.2)}),stone:pD(512,10,(e,t,n)=>{e.fillStyle=`#7d766a`,e.fillRect(0,0,t,t);let r=t/5;for(let i=0;i<5;i++){let a=i%2*.5;for(let o=-1;o<4;o++){let s=.82+n()*.3;e.fillStyle=`rgb(${158*s},${150*s},${134*s})`,e.fillRect((o+a)*(t/3)+3,i*r+3,t/3-6,r-6)}}hD(e,t,n,9e3,.16)}),pad:pD(256,8,(e,t,n)=>{e.fillStyle=`#2f3438`,e.fillRect(0,0,t,t),hD(e,t,n,2e3,.12),e.strokeStyle=`#f08a24`,e.lineWidth=12,e.beginPath(),e.arc(t/2,t/2,t*.38,0,7),e.stroke(),e.fillStyle=`#f4f1ea`,e.font=`bold ${t*.42}px sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`H`,t/2,t*.53)})}),vD={w:.6,d:.45},yD=e=>e.motorOffset*Math.SQRT2+e.frame.propRadius,bD=()=>pD(128,32,(e,t)=>{e.fillStyle=`#c3b7a2`,e.fillRect(0,0,t,t),e.fillStyle=mD(30,.85),e.beginPath(),e.arc(t/2,t/2,t*.12,0,7),e.fill()}),xD=class{scene=new ev;camera=new a5(34,1,.01,12);controls;renderer;drone=null;shown=null;turn=Math.PI-.55;turning=!matchMedia(`(prefers-reduced-motion: reduce)`).matches;last=performance.now();constructor(e){this.renderer=e;let{scene:t}=this;t.background=new q(`#15181a`);let n=new s9(e);t.environment=n.fromScene(new wE,.04).texture,t.environmentIntensity=.38,n.dispose();let r=new u5(`#ffe9c8`,2.1);r.position.set(-.45,.95,.3),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-.75,right:.75,top:.75,bottom:-.75,near:.1,far:2.6}),r.shadow.mapSize.set(4096,4096),r.shadow.radius=3,r.shadow.bias=-2e-4,r.shadow.normalBias=4e-4,t.add(r,r.target),function(e){let t=(e,t=.6,n=0,r=null)=>new u8({color:e,roughness:t,metalness:n,map:r}),n=(t,n,r,i,a,o=e)=>{let s=new Y(t,n);return s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,o.add(s),s},r=(e,t,r,i,a,o,s,c)=>n(new tD(t,r,i,2,Math.min(t,r,i)*.15),e,a,o,s,c),i=(e,t,r,i,a,o,s,c=t)=>n(new _3(c,t,r,24),e,i,a,o,s),[a,o,s,c,l]=[t(`#c3c8cc`,.3,.9),t(`#1c1e20`,.55),t(`#c0392b`,.45),t(`#e0a92e`,.5),t(`#2f6fa8`,.5)],u=pD(1024,31,(e,t,n)=>{for(let r=0;r<6;r++){let i=.88+n()*.22;e.fillStyle=`rgb(${176*i},${128*i},${82*i})`,e.fillRect(0,r*t/6,t,t/6);for(let i=0;i<40;i++)e.fillStyle=`rgba(${n()<.7?`70,40,15`:`255,225,180`},${.04+n()*.1})`,e.fillRect(0,(r+n())*t/6,t,1+n()*3);e.fillStyle=`rgba(40,22,10,.7)`,e.fillRect(0,r*t/6,t,3)}hD(e,t,n,2500,.1)});u.repeat.set(2,1),n(new m3(2.4,.04,1.1),t(`#ffffff`,.55,0,u),0,-.0225,-.05),n(new m3(vD.w,.0025,vD.d),t(`#ffffff`,.85,0,function(){let e=document.createElement(`canvas`);[e.width,e.height]=[1920,1440];let t=e.getContext(`2d`);t.fillStyle=`#23484a`,t.fillRect(0,0,e.width,e.height);let n=(n,r)=>{let i=n%5==0;t.fillStyle=`rgba(190,225,215,${i?.5:.17})`;let a=i?3:2;r?t.fillRect(n*32-a/2,32,a,e.height-64):t.fillRect(32,n*32-a/2,e.width-64,a)};for(let e=1;e<60;e++)n(e,!0);for(let e=1;e<45;e++)n(e,!1);t.fillStyle=`rgba(200,232,222,.75)`,t.font=`600 19.84px system-ui, sans-serif`,t.textAlign=`center`;for(let n=5;n<60;n+=5)t.fillText(`${n}`,n*32,e.height-8);let r=new u3(e);return r.colorSpace=bg,r.anisotropy=8,r}()),0,-.00125,0);let d=bD();d.repeat.set(80,1.4/.03),n(new wb(2.4,1.4),t(`#ffffff`,.9,0,d),0,.68,-.58);for(let e=0;e<5;e++){let[t,n]=[-.52+e*.055,[s,c,l,s,o][e]];i(n,.011,.085,t,.42,-.5499999999999999),i(a,.0032,.1-e*.008,t,.33,-.5499999999999999)}for(let e of[-1,1])r(s,.014,.12,.012,-.13+e*.017,.33,-.5549999999999999).rotation.z=e*.12,r(a,.011,.06,.01,-.13+e*.006,.42,-.5549999999999999).rotation.z=-e*.08;for(let[e,t,r]of[[.06,.055,l],[.2,.055,c],[.34,.055,s]]){for(let r of[.012,.052])n(new e8(t,.006,10,40),o,e,.38,-.57+r);n(new _3(t*.86,t*.86,.036,40).rotateX(Math.PI/2),r,e,.38,-.5379999999999999)}r(t(`#a87b50`,.6),.9,.018,.13,.1,.56,-.5049999999999999);for(let e=0;e<6;e++)r([o,l,s,o,c,l][e],.1,.075,.1,-.27+e*.13,.607,-.5049999999999999);let f=new y0;f.position.set(-.43,0,-.25),f.rotation.y=.25,r(o,.17,.006,.11,0,.003,0,f);for(let e of[-1,1])r(o,.17,.025,.005,0,.012,e*.055,f),r(o,.005,.025,.11,e*.085,.012,0,f);for(let e=0;e<12;e++)i(e%3?a:c,.004,.006,-.065+e%6*.025,.009,-.02+Math.floor(e/6)*.04,f);e.add(f);for(let e=0;e<3;e++){let t=r(e===1?l:o,.036,.032,.076,.4+e*.043,.016,-.3+e*.012);t.rotation.y=.12,r(c,.0366,.0326,.02,.4+e*.043,.016,-.3+e*.012).rotation.y=.12}let p=new y0;p.position.set(-.25,.008,.12),p.rotation.set(Math.PI/2,0,.5),i(l,.008,.07,0,0,0,p),i(a,.002,.08,0,.07,0,p),e.add(p),i(o,.045,.012,.24,.006,-.3);let m=new y0;m.position.set(.24,.07,-.3),m.rotation.z=-.6,i(a,.013,.09,0,-.01,0,m,.018),i(c,.01,.1,0,.08,0,m),e.add(m),i(t(`#e8e2d2`,.4),.038,.09,-.6,.045,-.12,void 0,.042),i(o,.07,.015,-.72,.0075,-.35);let h=i(a,.007,.42,-.66,.2,-.35);h.rotation.z=-.3;let g=i(a,.007,.36,-.46,.5,-.35);g.rotation.z=-1.05,i(s,.085,.1,-.29,.57,-.33,void 0,.03).rotation.set(-.25,0,.35);let _=n(new Eb(.036,20,14),new t4({color:`#fff0cf`}),-.275,.535,-.32);_.castShadow=!1}(t),this.controls=new dE(this.camera,e.domElement),Object.assign(this.controls,{enabled:!1,enablePan:!1,enableDamping:!0,dampingFactor:.08,minPolarAngle:.1,maxPolarAngle:1.42,maxDistance:1.2,minAzimuthAngle:0,maxAzimuthAngle:0});let i=e.domElement,a=new Set;i.addEventListener(`pointerdown`,e=>{a.add(e.pointerId),this.turning=!1}),i.addEventListener(`pointermove`,e=>{this.controls.enabled&&a.size===1&&a.has(e.pointerId)&&(this.turn+=e.movementX*.009)});for(let e of[`pointerup`,`pointercancel`])window.addEventListener(e,e=>a.delete(e.pointerId))}show(e,t,n){if(this.drone&&(this.scene.remove(this.drone),this.drone.traverse(e=>{e instanceof Y&&(e.geometry.dispose(),e.material.dispose())})),this.drone=fD(e,t,n),this.scene.add(this.drone),this.controls.minDistance=yD(t)*1.2,this.shown===e)return;this.shown=e,this.turn=Math.PI-.55;let r=yD(de[e]);this.controls.target.set(0,r*.18,0),this.camera.position.set(0,r*2.1,r*3.6),this.controls.update()}set active(e){this.controls.enabled=e,this.renderer.domElement.style.cursor=e?`grab`:``,e&&(this.renderer.domElement.style.touchAction=`none`)}draw(e){let[t,n]=[Math.max(window.innerWidth,1),Math.max(window.innerHeight,1)],r=e!==null&&e.width<t*.7,[i,a]=e?r?[e.left,n]:[t,e.top]:[t,n],o=Math.max(1,1.05*n/Math.max(i,1),n/Math.max(a,1));this.camera.fov=2*y_.radToDeg(Math.atan(Math.tan(y_.degToRad(17))*Math.min(o,4))),this.camera.aspect=t/n,this.camera.setViewOffset(t,n,r?(t-e.left)/2:0,e&&!r?(n-e.top)/2:0,t,n);let s=performance.now();this.turning&&(this.turn+=Math.min((s-this.last)/1e3,.1)*.12),this.last=s,this.drone&&(this.drone.rotation.y=this.turn),this.controls.update(),this.renderer.render(this.scene,this.camera)}},SD=.04,CD=240,wD=5,TD=1,ED=(e,{position:t,rotation:n})=>void e.push(...[t.x,t.y,t.z,n.x,n.y,n.z,n.w].map(e=>Math.round(e*1e3))),eO=(e,t,n)=>({position:m(e.position,t.position,n),rotation:T(e.rotation,t.rotation,n)});function tO(e,t){if(t<0||t>e.time)return null;let n=Math.floor(t/SD),r=t/SD-n,[i,a,o,s]=[n-1,n,n+1,n+2].map(t=>function(e,t){let n=Math.min(Math.max(t,0),e.length/7-1)*7,[r,i,a,o,s,c,l]=e.slice(n,n+7).map(e=>e/1e3);return{position:A(r,i,a),rotation:v({x:o,y:s,z:c,w:l})}}(e.frames,t)),c=e=>{let[t,n,c,l]=[i.position[e],a.position[e],o.position[e],s.position[e]];return n+.5*r*(c-t+r*(2*t-5*n+4*c-l+r*(3*(n-c)+l-t)))};return{position:A(c(`x`),c(`y`),c(`z`)),rotation:T(a.rotation,o.rotation,r)}}var nO=class{course;best;last=null;lastTime=null;wrong=!1;gates;started=0;frames=null;splits=[];redUntil=-1/0;constructor(e,t,n){this.gates=e,this.course=new is(e,t),this.best=n}rival(e){return e===`off`?null:e===`best`?this.best??this.last:this.last??this.best}ghost(e,t){let n=this.course.elapsed(t),r=this.rival(e);return n===null||!r?null:tO(r,n)}restart(){this.course.restart(),this.frames=null,this.wrong=!1,this.redUntil=-1/0}feed(e,t,n,r,i,s){let{course:c}=this,l=this.gates[c.next];if(!l)return null;let d=c.next,p=as(l,e.position,t.position);if(p===null)return this.record(e,t,n,r),as({...l,forward:o(l.forward,-1)},e.position,t.position)!==null&&(this.redUntil=r+TD),this.wrong=r<this.redUntil||function(e,t,n){let r=a(e.center,t),[i,o]=[f(r),f(n)];return u(r,e.forward)>=0||i>wD||o<.4||u(n,e.forward)>=0?!1:i<e.radius||u(r,n)/(i*o)>Math.cos(Math.min(.35+e.radius/i,1))}(l,t.position,i),null;let m=n+(r-n)*p,h=this.rival(s===`off`?`best`:s),g=c.feed(e.position,t.position,n,r),_=null;return d===0?(g&&(this.record(e,t,n,m,r),h&&(_=g.time-h.time),this.lastTime=g.time,this.last=this.frames&&g.time<=CD?{time:g.time,splits:this.splits,frames:this.frames}:null,g.best&&(this.best=this.last)),this.started=m,this.frames=[],this.splits=[0]):(this.splits.push(m-this.started),h&&(_=m-this.started-h.splits[d])),this.record(e,t,n,r),this.redUntil=-1/0,this.wrong=!1,{gate:d,lap:g,delta:_}}record(e,t,n,r,i=r){if(this.frames)for(;;){let a=this.started+this.frames.length/7*SD;if(a>r)return;if(a-this.started>CD){this.frames=null;return}ED(this.frames,eO(e,t,i>n?Math.max((a-n)/(i-n),0):1))}}},rO=120,iO=new Map;function aO(e){e.traverse(e=>{e instanceof Y&&(e.layers.enable(2),iO.set(e,{was:new g1,frame:-1}))})}var oO=`
  uniform sampler2D depth;
  uniform float near, far;
  float metres(float d) { return near * far / (far - d * (far - near)); }`,sO=class{ways=new p1(1,1,{type:mm,minFilter:tm,magFilter:tm,depthBuffer:!1});past=new g1;spot=new K;frame=0;fresh=!1;tracer;smear;sheet;flat=new ev;flatCamera=new c5(-1,1,1,-1,0,1);constructor(e,t){let n={depth:{value:t},near:{value:.1},far:{value:100}};this.tracer=new c8({side:2,depthTest:!1,depthWrite:!1,uniforms:{...n,was:{value:new g1},past:{value:this.past},size:{value:new G}},vertexShader:`
        uniform mat4 was, past;
        #ifdef USE_INSTANCING
          attribute mat4 instanceWas;
        #endif
        varying vec4 vNow, vThen;
        void main() {
          vec4 now = vec4(position, 1.0), then = now;
          #ifdef USE_INSTANCING
            now = instanceMatrix * now;
            then = instanceWas * then;
          #endif
          vNow = projectionMatrix * modelViewMatrix * now;
          vThen = past * was * then;
          gl_Position = vNow;
        }`,fragmentShader:`
        ${oO}
        uniform vec2 size;
        varying vec4 vNow, vThen;
        void main() {
          // Hidden behind something
          if (metres(gl_FragCoord.z) > metres(texture2D(depth, gl_FragCoord.xy / size).r) * 1.02 + 0.01) discard;
          vec2 way = vThen.w > 0.001 ? (vNow.xy / vNow.w - vThen.xy / vThen.w) * 0.5 : vec2(0.0);
          gl_FragColor = vec4(way, 0.0, 1.0);
        }`}),this.tracer.onBeforeRender=(e,t,n,r,i)=>{this.tracer.uniforms.was.value=iO.get(i)?.was??i.matrixWorld,this.tracer.uniformsNeedUpdate=!0},this.smear=new c8({depthTest:!1,depthWrite:!1,uniforms:{...n,picture:{value:e},ways:{value:this.ways.texture},back:{value:new g1},spread:{value:new G},size:{value:new G},share:{value:0},alone:{value:0},count:{value:10}},vertexShader:`varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        ${oO}
        varying vec2 at;
        uniform sampler2D picture, ways;
        uniform mat4 back; // from in front of the camera now to the last picture
        uniform vec2 spread, size;
        uniform float share, count, alone;
        void main() {
          vec4 own = texture2D(ways, at);
          vec2 way = own.xy;
          if (own.a < 0.5) {
            vec3 here = vec3((at * 2.0 - 1.0) * spread, -1.0) * metres(texture2D(depth, at).r);
            vec4 then = back * vec4(here, 1.0);
            way = then.w > 0.001 ? at - (then.xy / then.w * 0.5 + 0.5) : vec2(0.0);
          }
          way *= share;
          float long_ = length(way);
          way *= min(1.0, 0.09 / max(long_, 1e-6));
          vec4 sum = texture2D(picture, at);
          float pixels = length(way * size);
          if (pixels > 0.8) {
            float total = 0.001, looks = clamp(ceil(pixels / 1.5), 3.0, count);
            sum *= total;
            // A different start for each pixel turns steps into fine grain
            float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            for (float i = 0.0; i < looks; i++) {
              vec2 p = clamp(at + way * ((i + jitter) / looks - 0.5), 0.0, 1.0);
              float w = alone > 0.5 ? 1.0 : 1.0 - abs(texture2D(ways, p).a - own.a); // a car you follow stays sharp against a smeared road
              sum += texture2D(picture, p) * w;
              total += w;
            }
            sum /= total;
          }
          gl_FragColor = vec4(sum.rgb, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.sheet=new Y(new wb(2,2),this.smear),this.flat.add(this.sheet)}setSize(e,t,n){this.ways.setSize(e,t),this.tracer.uniforms.size.value.set(e,t),this.smear.uniforms.size.value.set(e,t),this.smear.uniforms.count.value=n}forget(){this.fresh=!1}draw(e,t,n,r,i,a){let o=new g1().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);(!this.fresh||n.position.distanceTo(this.spot)>rO*i+.2)&&this.past.copy(o);for(let e of[this.tracer.uniforms,this.smear.uniforms])e.near.value=n.near,e.far.value=n.far;let s=Math.tan(y_.degToRad(n.fov/2)),{uniforms:c}=this.smear;c.spread.value.set(s*n.aspect,s),c.back.value.multiplyMatrices(this.past,n.matrixWorld),c.share.value=i>0?Math.min(r/i,1.5):0;let{background:l,overrideMaterial:u}=t,[d,f,p,m]=[e.shadowMap.autoUpdate,n.layers.mask,e.getClearColor(new q),e.getClearAlpha()];e.setRenderTarget(this.ways),e.setClearColor(`#000000`,0);let h=[...iO].filter(([e])=>function(e,t){let n=e,r=n.visible;for(;n.parent;)n=n.parent,r&&=n.visible;return n instanceof ev||iO.delete(e),n===t&&r}(e,t));for(let[e,t]of h)t.frame!==this.frame&&t.was.copy(e.matrixWorld);c.alone.value=+!h.length,h.length?(t.background=null,t.overrideMaterial=this.tracer,e.shadowMap.autoUpdate=!1,n.layers.set(2),e.render(t,n),n.layers.mask=f,e.shadowMap.autoUpdate=d,t.overrideMaterial=u,t.background=l):e.clear(),e.setClearColor(p,m),e.setRenderTarget(a),e.render(this.flat,this.flatCamera),this.frame++;for(let[e,t]of h)t.was.copy(e.matrixWorld),t.frame=this.frame;this.past.copy(o),this.spot.copy(n.position),this.fresh=!0}},cO=`#ff5cf0`,lO=14,uO=.045,dO=class{group=new y0;body=new t4({color:cO,toneMapped:!1,transparent:!0,depthWrite:!1,side:2});glow;dots=[];model=null;built=null;reach=.05;constructor(){let e=function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new u3(e)}(),t=()=>{let t=new x2(new s2({map:e,color:cO,toneMapped:!1,transparent:!0,depthWrite:!1}));return t.renderOrder=4,this.group.add(t),t};this.glow=t();for(let e=0;e<lO;e++)this.dots.push(t());this.group.visible=!1}update(e,t,n,r,i,a){let o=r&&i!==null?tO(r,i):null;if(this.group.visible=o!==null,!r||i===null||!o)return;this.group.parent!==e&&e.add(this.group),this.built!==n&&this.build(t,n);let s=e=>{let t=Math.hypot(e.x-a.x,e.y-a.y,e.z-a.z);return y_.smoothstep(t,this.reach*2,this.reach*9)},{position:c,rotation:l}=o;this.model.position.set(c.x,c.y,c.z),this.model.quaternion.set(l.x,l.y,l.z,l.w);let u=s(c);this.body.opacity=.75*u,this.glow.position.set(c.x,c.y,c.z);let d=Math.hypot(c.x-a.x,c.y-a.y,c.z-a.z);this.glow.scale.setScalar(Math.max(this.reach*8,d*.13)),this.glow.material.opacity=.8*u;let f=Math.max(1,d*.013/this.reach);this.dots.forEach((e,t)=>{let n=tO(r,i-(t+1)*uO);if(e.visible=n!==null,!n)return;e.position.set(n.position.x,n.position.y,n.position.z);let a=1-t/lO;e.scale.setScalar(this.reach*(.8+1.8*a)*f),e.material.opacity=.8*a*s(n.position)})}build(e,t){this.built=t,this.reach=t.motorOffset*Math.SQRT2+t.frame.propRadius,this.model?.removeFromParent(),this.model?.traverse(e=>e instanceof Y&&e.geometry.dispose()),this.model=fD(e,t,20),this.model.children[0].position.y=0,this.model.traverse(e=>{e instanceof Y&&(e.material.dispose(),e.material=this.body,e.castShadow=e.receiveShadow=!1,e.renderOrder=4)}),this.group.add(this.model),aO(this.model)}};function fO(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Cy;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=pO(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=pO(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function pO(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?pm:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new sy(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var mO=new Float64Array(1),hO=new Int32Array(mO.buffer);function gO(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)mO[0]=u[e+t],n^=hO[0]^hO[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,_O(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>_O(e,y,b));return x.setIndex(v>65535?new ly(_.buffer,1):new cy(_,1)),x}function _O(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function vO(e,t){return t.kind!==`sphere`&&e.applyQuaternion(new b_(t.rotation.x,t.rotation.y,t.rotation.z,t.rotation.w)),e.translate(t.center.x,t.center.y,t.center.z),e}function yO({shape:e,glow:t,gate:n},r){let i,a;if(e.kind===`hoop`)i=new e8(e.radius,r?.075:e.tube,r?12:8,64),a=Math.PI*2*e.radius;else if(e.kind===`cone`)a=e.halfHeight*2,i=r?new h3(n===void 0?.06:Math.max(.06,e.top*4.5),a,6,12):new _3(e.top,e.bottom,a,8);else return null;let o=i.getAttribute(`uv`),s=e.kind===`hoop`,c=new Float32Array(o.count);for(let e=0;e<o.count;e++)c[e]=(s?o.getX(e):o.getY(e))*a;i.setAttribute(`along`,new sy(c,1)),i.setAttribute(`gate`,new sy(new Float32Array(o.count).fill(n??-1),1));let l=new q(t),u=new Float32Array(o.count*3);for(let e=0;e<o.count;e++)u.set([l.r,l.g,l.b],e*3);return i.setAttribute(`color`,new sy(u,3)),i.deleteAttribute(`uv`),vO(i,e)}var bO=`
  attribute float along, gate;
  attribute vec3 color;
  uniform float next;
  varying float vAlong, vNext, vGate;
  varying vec3 vColor, vNormal, vView;
  void main() {
    vec4 seen = modelViewMatrix * vec4(position, 1.0);
    vAlong = along;
    vGate = step(-0.5, gate);
    vNext = 1.0 - step(0.5, abs(gate - next));
    vColor = color;
    vNormal = normalMatrix * normal;
    vView = -seen.xyz;
    gl_Position = projectionMatrix * seen;
  }`,xO=`
  varying float vAlong, vNext, vGate;
  varying vec3 vColor, vNormal, vView;
  uniform float time, signals, wrong;
  float beat() { return 0.5 + 0.5 * sin(time * 9.0); }
  float blink() { return step(0.4, fract(time * 5.0)); }
  float level() {
    float show = mix(mix(0.85, 0.6, vGate), 1.2 + 0.9 * beat(), vNext);
    float signal = mix(0.22, mix(1.0 + 0.2 * beat(), 0.3 + 1.0 * blink(), wrong), vNext);
    return mix(show, signal, signals * vGate);
  }
  vec3 tint() {
    return mix(vColor, mix(vec3(0.02, 1.0, 0.12), vec3(1.0, 0.01, 0.02), wrong), signals * vNext);
  }`;function SO(e,t,{center:n,forward:r}){let i=e.filter(e=>e.gate===t),a=i.find(e=>e.shape.kind===`hoop`)?.shape,o;if(a?.kind===`hoop`)o=new g3(a.radius,48);else{let e=new hv;for(let{shape:t}of i)e.expandByPoint(t.center);let t=e.getSize(new K);o=new wb(Math.max(t.x,t.z),t.y)}return o.setAttribute(`round`,new sy(new Float32Array(o.getAttribute(`uv`).count).fill(+!!a),1)),r.y?o.rotateX(Math.PI/2):o.rotateY(Math.atan2(r.x,r.z)),o.translate(n.x,n.y,n.z)}var CO=class{tubes;halo;pool=null;pane=null;sheets=[];gates;uniforms={time:{value:0},next:{value:-1},signals:{value:0},wrong:{value:0}};constructor(e,t=[]){this.gates=t,this.uniforms.signals.value=+!!t.length;let n=e.filter(e=>e.look===`led`),r=e=>fO(n.flatMap(t=>yO(t,e)??[]).map(e=>e.index?e.toNonIndexed():e));this.tubes=new Y(r(!1),new c8({uniforms:this.uniforms,vertexShader:bO,fragmentShader:`${xO}
        void main() {
          // Single LEDs up close, blending into a line further away
          float at = vAlong * 40.0;
          float dots = mix(smoothstep(0.5, 0.15, abs(fract(at) - 0.5)), 0.62, clamp(fwidth(at) * 2.0, 0.0, 1.0));
          float run = (1.0 - signals) * vNext * smoothstep(0.75, 1.0, fract(vAlong * 1.4 - time * 1.8));
          vec3 c = tint() * (0.5 + 2.2 * dots) * level() + vec3(mix(0.5, mix(0.2, 0.03, vNext), signals * vGate) * dots * level()) + vec3(2.5 * run);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.halo=new Y(r(!0),new c8({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:2,vertexShader:bO,fragmentShader:`${xO}
        void main() {
          float middle = max(dot(normalize(vNormal), normalize(vView)), 0.0);
          gl_FragColor = vec4(tint() * level() * pow(middle, mix(5.0, 3.0, signals * vNext)) * mix(0.42, 0.75, signals * vNext), 1.0);
          #include <colorspace_fragment>
        }`})),this.halo.renderOrder=3,t.length&&(this.pool=new Y(new wb(1,1).rotateX(-Math.PI/2),new c8({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 at; void main() { at = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        varying vec2 at;
        uniform float wrong;
        void main() {
          float light = pow(max(1.0 - length(at), 0.0), 2.0) * 0.4;
          gl_FragColor = vec4(mix(vec3(0.02, 1.0, 0.12), vec3(1.0, 0.01, 0.02), wrong) * light, 1.0);
          #include <colorspace_fragment>
        }`})),this.pool.renderOrder=3,this.sheets=t.map((t,n)=>SO(e,n,t)),this.pane=new Y(this.sheets[0],new c8({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:2,vertexShader:`
        attribute float round;
        varying vec2 at;
        varying float vRound;
        varying vec3 seen;
        void main() {
          at = uv * 2.0 - 1.0;
          vRound = round;
          vec4 p = modelViewMatrix * vec4(position, 1.0);
          seen = p.xyz;
          gl_Position = projectionMatrix * p;
        }`,fragmentShader:`
        varying vec2 at;
        varying float vRound;
        varying vec3 seen;
        uniform float time, wrong;
        void main() {
          float edge = mix(max(abs(at.x), abs(at.y)), length(at), vRound);
          float strength = 0.34 + 0.22 * edge * edge * edge;
          strength *= mix(0.92 + 0.08 * sin(time * 5.0), 0.75 + 0.5 * step(0.4, fract(time * 5.0)), wrong);
          // Clears as you reach it, so the way through is never hidden
          strength *= smoothstep(0.25, 1.6, length(seen));
          gl_FragColor = vec4(mix(vec3(0.05, 1.0, 0.25), vec3(1.0, 0.06, 0.08), wrong), strength);
        }`})),this.pane.frustumCulled=!1,this.pane.renderOrder=3)}animate(e,t,n){this.uniforms.time.value=e%1e3,this.uniforms.next.value=t,this.uniforms.wrong.value=+!!n;let r=this.gates[t];this.pool&&this.pane&&r&&(this.pane.geometry=this.sheets[t],this.pool.position.set(r.center.x,.006,r.center.z),this.pool.scale.setScalar(2.6+r.center.y*1.4))}};function wO(e,t,n=.004){let r=[],i=0;e.forEach((t,a)=>{let o=e[(a+1)%e.length],[s,c]=[o.x-t.x,o.z-t.z],l=Math.hypot(s,c);if((i+=l)<.55||l<.02||t.y>1.45)return;i=0;let[u,d]=[s/l,c/l],f=(e,r)=>[t.x+u*r-d*e,n,t.z+d*r+u*e];for(let e of[-1,1]){let[t,n,i,a]=[f(0,.09),f(0,.05),f(e*.08,0),f(e*.08,-.04)];r.push(...t,...n,...i,...n,...a,...i)}});let a=new Cy;a.setAttribute(`position`,new J(r,3));let o=new Y(a,new t4({color:t,side:2,transparent:!0,opacity:.55}));return o.renderOrder=3,o}function TO(e,t,n,r){let i=new s9(e),{texture:a}=i.fromScene(t,0,.05,r,{size:256,position:n});return i.dispose(),a}var EO=.22,ek=.32,tk=new q(`#0b0d18`),nk={concrete:`#8d909c`,white:`#6d7080`,steel:`#5a5d68`,planks:`#c8a27c`,pad:`#ffffff`};function rk(e,t,n){let[r,i]=[e.getAttribute(`position`),e.getAttribute(`normal`)],a=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let[o,s,c,l,u,d]=[r.getX(e),r.getY(e),r.getZ(e),i.getX(e),i.getY(e),i.getZ(e)],[f,p,m]=[tk.r,tk.g,tk.b];for(let{at:e,color:n,power:r}of t){let[t,i,a]=[e.x-o,e.y-s,e.z-c],h=t*l+i*u+a*d;if(h<=0)continue;let g=t*t+i*i+a*a,_=r*h/(Math.sqrt(g)*(g+.03));f+=n.r*_,p+=n.g*_,m+=n.b*_}a.set([f*n.r,p*n.g,m*n.b],e*3)}e.setAttribute(`color`,new sy(a,3))}function ik({shape:e,look:t}){if(e.kind===`box`){let[n,r,i]=[e.half.x*2,e.half.y*2,e.half.z*2],a=e=>Math.min(Math.max(Math.ceil(e/EO),1),100),o=new m3(n,r,i,a(n),a(r),a(i));if(vO(o,e),t!==`pad`){let[e,t,n]=[o.getAttribute(`position`),o.getAttribute(`normal`),o.getAttribute(`uv`)];for(let r=0;r<n.count;r++)Math.abs(t.getY(r))>.5?n.setXY(r,e.getX(r)/2,e.getZ(r)/2):n.setXY(r,(e.getX(r)+e.getZ(r))/2,e.getY(r)/2)}return o}return e.kind===`cone`?vO(new _3(e.top,e.bottom,e.halfHeight*2,10,Math.ceil(e.halfHeight/EO)),e):e.kind===`hoop`?vO(new e8(e.radius,e.tube,8,48),e):vO(new Eb(e.radius,24,16),e)}var ak=class{scene=new ev;drone=new v0;near=.012;far=60;light={sky:`#b9a6ff`,ground:`#33406e`,ambient:.35,sun:`#8fd8ff`,strength:.9,from:new K(.4,1,.7),props:.6};glow;constructor(e,t,n=[]){this.glow=new CO(e,n),this.glow.pool&&this.glow.pane&&this.scene.add(this.glow.pool,this.glow.pane),this.scene.background=new q(`#020207`);let r=function(e){let t=[];for(let{shape:n,glow:r}of e){if(!r||n.kind!==`hoop`&&n.kind!==`cone`)continue;let e=new q(r),i=new b_(n.rotation.x,n.rotation.y,n.rotation.z,n.rotation.w),a=n.kind===`hoop`?Math.PI*2*n.radius:n.halfHeight*2,o=n.kind===`hoop`?8:Math.max(Math.round(a/.4),1);for(let r=0;r<o;r++){let s=(r+.5)/o,c=n.kind===`hoop`?new K(Math.cos(s*Math.PI*2)*n.radius,Math.sin(s*Math.PI*2)*n.radius,0):new K(0,(s-.5)*a,0);c.applyQuaternion(i).add(n.center),t.push({at:c,color:e,power:a/o*ek})}}return t}(e),i=_D(),a=new y0,[o,...s]=e.filter(e=>e.look!==`led`),c=new Map;for(let e of s){let t=ik(e);rk(t,r,new q(nk[e.look]??`#888888`)),t.index&&(t=t.toNonIndexed()),c.set(e.look,[...c.get(e.look)??[],t])}let l={white:i.concrete,concrete:i.concrete,planks:i.planks,pad:i.pad};for(let[e,t]of c)a.add(new Y(fO(t),new t4({vertexColors:!0,map:l[e]??null})));let{tubes:u,halo:d}=this.glow;a.add(u,d),this.scene.add(a);let f=new y0;for(let e of a.children){let t=e.clone();e===d&&(t.renderOrder=1),f.add(t)}f.scale.y=-1,this.scene.add(f);let p=ik(o);rk(p,r,new q(nk.concrete));let m=new Y(p,new c8({uniforms:{grain:{value:i.concrete}},transparent:!0,vertexShader:`
        attribute vec3 color;
        varying vec2 vUv; varying vec3 vColor, vWorld;
        void main() { vUv = uv; vColor = color; vWorld = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform sampler2D grain;
        varying vec2 vUv; varying vec3 vColor, vWorld;
        void main() {
          float steep = clamp(normalize(cameraPosition - vWorld).y, 0.0, 1.0);
          vec3 tile = texture2D(grain, vUv).rgb;
          float shine = 0.1 + 0.5 * pow(1.0 - steep, 3.0);
          gl_FragColor = vec4(vColor * tile, 1.0 - shine * (0.6 + 0.6 * tile.r));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));m.renderOrder=2,this.scene.add(m,wO(t,`#4fd8ff`))}brightness=.35;around=null;prepare(e){return this.around??=TO(e,this.scene,new K(0,1.6,0),this.far)}setQuality(){}follow(){}animate(e,t,n){this.glow.animate(e,t,n)}},ok=new Set([`rock`,`redrock`,`leaves`,`pine`,`bark`,`roof`]),sk=4,ck=5;function lk(e,t){let n=new Sb(e,2),r=n.getAttribute(`position`),i=t()*50;for(let t=0;t<r.count;t++){let[n,a,o]=[r.getX(t)/e,r.getY(t)/e,r.getZ(t)/e],s=1+.07*(O(n*3+9,i)+O(a*3+9,i+1)+O(o*3+9,i+2));r.setXYZ(t,r.getX(t)*s,r.getY(t)*s,r.getZ(t)*s)}return n}function uk(e){let[t,n,r,i]=e.split(` `),a=t===`box`?new m3(1,1,1):t===`ball`?new Eb(1,40,28):t===`boulder`?function(e){let t=new Sb(1,10),n=t.getAttribute(`position`),r=Array.from({length:11},()=>({way:new K(e()-.5,e()-.5,e()-.5).normalize(),at:.86+e()*.1})),i=e()*50,a=new K;for(let e=0;e<n.count;e++){a.fromBufferAttribute(n,e);let t=.99;for(let{way:e,at:n}of r){let r=a.dot(e);r>.1&&(t=Math.min(t,n/r))}t-=.02*Math.abs(O(a.x*5+9,i)+O(a.y*5+9,i+1)+O(a.z*5+9,i+2)),n.setXYZ(e,a.x*t,a.y*t,a.z*t)}t.deleteAttribute(`normal`),t.deleteAttribute(`uv`);let o=gO(t,1e-4);return o.computeVertexNormals(),o.setAttribute(`uv`,new sy(new Float32Array(o.getAttribute(`position`).count*2),2)),o}(E(200+Number(n))):t===`lump`?lk(1,E(100+Number(n))):new _3(Number(r),Number(n),1,Number(i)),o=a.getAttribute(`position`).count;return a.setAttribute(`color`,new sy(new Float32Array(o*3).fill(1),3)),a.setAttribute(`square`,new sy(new Float32Array(o).fill(+(t===`box`)),1)),a}function dk(e){let t=new K(e.center.x,e.center.y,e.center.z);if(e.kind===`sphere`)return new g1().compose(t,new b_,new K().setScalar(e.radius));let{x:n,y:r,z:i,w:a}=e.rotation,o=e.kind===`box`?new K(e.half.x*2,e.half.y*2,e.half.z*2):new K(1,1,1);return e.kind===`cone`&&o.set(Math.max(e.bottom,e.top),e.halfHeight*2,Math.max(e.bottom,e.top)),new g1().compose(t,new b_(n,r,i,a),o)}function fk(e){let t=new Map,n=[];e.forEach((e,r)=>{let i=function(e,t,n){if(t===`grass`||t===`pad`||e.kind===`hoop`)return null;if(e.kind===`sphere`)return t===`rock`||t===`redrock`?`boulder ${n%sk}`:ok.has(t)?`lump ${n%sk}`:`ball`;if(t===`rock`||t===`redrock`)return null;if(e.kind===`box`)return`box`;let r=Math.max(e.bottom,e.top);return`cone ${(e.bottom/r).toFixed(2)} ${(e.top/r).toFixed(2)} ${r>1?ok.has(t)?14:32:10}`}(e.shape,e.look,r);if(!i){n.push(e);return}let a=`${e.look}|${i}`,o=t.get(a);o?o.push(e):t.set(a,[e])});let r=[];for(let[e,i]of t)i.length<ck?n.push(...i):r.push({look:i[0].look,geometry:uk(e.split(`|`)[1]),matrices:i.map(e=>dk(e.shape)),pieces:i});return{shared:r,rest:n}}function pk({look:e,geometry:t,matrices:n},r,i){let a=new n3(t,r,n.length),o=new q;return n.forEach((t,n)=>{a.setMatrixAt(n,t);let r=.86+i()*.2;a.setColorAt(n,o.setRGB(r*(e===`leaves`?.85+i()*.45:1),r,r))}),a}var mk=47.86*Math.PI/180,hk=Math.atan2(.42,-.55),gk=new K(Math.cos(hk)*Math.cos(mk),Math.sin(mk),Math.sin(hk)*Math.cos(mk)),_k=.59497,vk={fair:{sun:[1.5,1.4,1.22],up:[.4,.47,.66],down:[.15,.145,.09],haze:[.41,.475,.6],glow:[.4,.3,.16],thick:1/2600,photo:1},grey:{sun:[.05,.05,.052],up:[.52,.56,.62],down:[.12,.12,.09],haze:[.36,.385,.42],glow:[0,0,0],thick:1/330,photo:.46}},yk=`
  uniform vec3 sunDir, sunLight, skyUp, skyDown, haze, hazeGlow;
  uniform float thick, gloom, clock;
  uniform highp sampler2DShadow farMap;
  uniform mat4 farMatrix;
  /** Shadows of the whole map, a little soft */
  float farSun(vec3 p) {
    vec3 c = (farMatrix * vec4(p, 1.0)).xyz;
    if (any(lessThan(c, vec3(0.0))) || any(greaterThan(c, vec3(1.0)))) return 1.0;
    const float e = 0.75 / 4096.0;
    c.z -= 0.0009;
    return 0.25 * (texture(farMap, c + vec3(-e, -e, 0.0)) + texture(farMap, c + vec3(e, -e, 0.0)) + texture(farMap, c + vec3(-e, e, 0.0)) + texture(farMap, c + vec3(e, e, 0.0)));
  }
  vec3 airTo(vec3 way) { return haze + hazeGlow * pow(max(dot(way, sunDir), 0.0), 6.0); }
  /** What is left of a colour after the air between here and there, which is thinner higher up */
  vec3 throughAir(vec3 c, vec3 p) {
    vec3 v = p - cameraPosition;
    float far = length(v);
    float thin = exp(-max((p.y + cameraPosition.y) * 0.5, 0.0) / 160.0);
    return mix(c, airTo(v / max(far, 0.001)), 1.0 - exp(-max(far - 12.0, 0.0) * thick * thin));
  }
  float dayHash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float dayNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(dayHash(i), dayHash(i + vec2(1, 0)), f.x), mix(dayHash(i + vec2(0, 1)), dayHash(i + vec2(1, 1)), f.x), f.y);
  }`,bk=class{uniforms;sun=new u5(`#ffffff`,1);dome;skies;lights=new Map;caster=null;constructor(e){this.skies=e;let t=()=>({value:new K});this.uniforms={sunDir:{value:gk.clone()},sunLight:t(),skyUp:t(),skyDown:t(),haze:t(),hazeGlow:t(),thick:{value:0},gloom:{value:0},farMap:{value:null},farMatrix:{value:new g1},clock:{value:0}},this.dome=new Y(new Eb(10,32,24),new c8({side:1,depthWrite:!1,uniforms:{...this.uniforms,photo:{value:null},bright:{value:1},lamp:{value:0},shift:{value:_k-(hk/(2*Math.PI)+.5)}},vertexShader:`
        varying vec3 dir;
        void main() {
          dir = position;
          gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0);
          gl_Position.z = gl_Position.w * 0.99999;
        }`,fragmentShader:`
        varying vec3 dir;
        uniform sampler2D photo;
        uniform float bright, lamp, shift;
        uniform vec3 sunDir, haze, hazeGlow, skyDown;
        uniform float gloom;
        void main() {
          vec3 d = normalize(dir);
          vec2 at = vec2(atan(d.z, d.x) / 6.2831853 + 0.5 + shift, asin(clamp(max(d.y, 0.004), -1.0, 1.0)) / 3.14159265 + 0.5);
          vec3 c = textureLod(photo, at, 0.0).rgb * bright;
          // The sun itself is a light of its own, so the picture that lights the world leaves it out
          c = min(c, vec3(lamp > 0.5 ? 3.0 : 30.0));
          float s = max(dot(d, sunDir), 0.0);
          c = mix(haze + hazeGlow * pow(s, 6.0), c, smoothstep(0.0, mix(0.13, 0.3, gloom), d.y));
          if (lamp > 0.5) c = mix(c, skyDown, smoothstep(0.02, -0.08, d.y));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=1}get sky(){return this.dome}set(e,t){let n=t===`rain`?`grey`:`fair`,r=vk[n],i=this.uniforms;i.sunLight.value.fromArray(r.sun),i.skyUp.value.fromArray(r.up),i.skyDown.value.fromArray(r.down),i.haze.value.fromArray(r.haze),i.hazeGlow.value.fromArray(r.glow),i.thick.value=r.thick,i.gloom.value=+(n===`grey`);let a=Math.max(...r.sun);this.sun.color.setRGB(r.sun[0]/a,r.sun[1]/a,r.sun[2]/a),this.sun.intensity=a*Math.PI;let o=this.dome.material.uniforms;o.photo.value=this.skies[n],o.bright.value=r.photo;let s=this.lights.get(n);if(!s){let t=new s9(e),r=new ev,{parent:i}=this.dome,a=this.dome.position.clone();this.dome.position.set(0,0,0),o.lamp.value=1,r.add(this.dome),s=t.fromScene(r).texture,o.lamp.value=0,this.dome.position.copy(a),i?.add(this.dome),t.dispose(),this.lights.set(n,s)}return s}castAll(e,t,n){let r=this.caster??=new u5;r.castShadow=!0,r.position.copy(gk).multiplyScalar(500),r.shadow.mapSize.set(4096,4096),r.shadow.radius=0,Object.assign(r.shadow.camera,{left:-n*1.25,right:n*1.25,top:n*1.2,bottom:-n*1.2,near:60,far:960}),r.shadow.camera.updateProjectionMatrix();let i=new ev;i.children=[...t,r,r.target],i.overrideMaterial=new t4({colorWrite:!1,depthWrite:!1});let[a,o]=[e.getRenderTarget(),new p1(4,4)];e.setRenderTarget(o),e.render(i,new a5(1,1,.1,1)),e.setRenderTarget(a),o.dispose(),i.children=[],this.uniforms.farMap.value=r.shadow.map.depthTexture,this.uniforms.farMatrix.value.copy(r.shadow.matrix)}},xk=`// leans by itself`,Sk=o7.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap\[ i \][^;]*?) : 1\.0;/,`{
    vec3 sc = vDirectionalShadowCoord[ i ].xyz;
    float edge = max(max(abs(sc.x - 0.5), abs(sc.y - 0.5)) * 2.0, 0.0);
    float close = receiveShadow && edge < 1.0 ? $1 : 1.0;
    float wide = edge > 0.9 ? farSun(vWetAt) : 1.0;
    directLight.color *= mix(close, wide, smoothstep(0.9, 0.99, edge));
  }`),Ck=null,wk=`
  uniform sampler2D roof;
  uniform float roofHalf;
  float roofAt(vec2 p) { return texture2D(roof, vec2(p.x, -p.y) / (2.0 * roofHalf) + 0.5).r; }`,Tk=class{heights;uniforms;constructor(e){this.heights=new p1(2048,2048,{type:mm,minFilter:tm,magFilter:tm}),this.uniforms={wet:{value:0},rain:{value:0},wetClock:{value:0},wetMap:{value:function(){if(Ck)return Ck;let e=new b4(function(e){let t=E(77),n=e=>({n:e,v:Array.from({length:e*e},t)}),r=({n:e,v:t},n,r)=>{let[i,a]=[n*e,r*e],[o,s]=[Math.floor(i),Math.floor(a)],c=e=>e*e*(3-2*e),[l,u]=[c(i-o),c(a-s)],d=(n,r)=>t[r%e*e+n%e];return(d(o,s)*(1-l)+d(o+1,s)*l)*(1-u)+(d(o,s+1)*(1-l)+d(o+1,s+1)*l)*u},i=[[4,.5],[9,.28],[21,.15],[47,.07]].map(([e,t])=>({g:n(e),share:t})),a=[[16,.5],[40,.3],[90,.2]].map(([e,t])=>({g:n(e),share:t})),o=(e,t,n)=>e.reduce((e,{g:i,share:a})=>e+a*r(i,t,n),0),s=new Uint8Array(e*e*4);for(let t=0,n=0;t<e;t++)for(let r=0;r<e;r++,n+=4)s[n]=o(i,r/e,t/e)*255,s[n+1]=o(a,r/e,t/e)*255,s[n+3]=255;return s}(512),512,512);return e.wrapS=e.wrapT=Tp,e.magFilter=im,e.minFilter=om,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,Ck=e}()},roof:{value:this.heights.texture},roofHalf:{value:e}}}survey(e,t){let n=this.uniforms.roofHalf.value,r=new c5(-n,n,n,-n,1,900);r.position.y=500,r.rotation.x=-Math.PI/2,r.layers.set(1);let i=new c8({side:2,vertexShader:`
        varying float high;
        void main() {
          vec4 p = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            p = instanceMatrix * p;
          #endif
          p = modelMatrix * p;
          high = p.y;
          gl_Position = projectionMatrix * viewMatrix * p;
        }`,fragmentShader:`varying float high; void main() { gl_FragColor = vec4(high, 0.0, 0.0, 1.0); }`}),[a,o,s,c]=[e.getRenderTarget(),e.getClearColor(new q),e.getClearAlpha(),e.shadowMap.autoUpdate],{background:l}=t;t.background=null,t.overrideMaterial=i,e.shadowMap.autoUpdate=!1,e.setClearColor(`#000000`,1),e.setRenderTarget(this.heights),e.render(t,r),e.setRenderTarget(a),e.setClearColor(o,s),e.shadowMap.autoUpdate=c,t.overrideMaterial=null,t.background=l,i.dispose()}soak(e,t,n=1,r=2,i=null){let a=i!==null,o=e.onBeforeCompile;return e.customProgramCacheKey=()=>`wet-${t}`,e.onBeforeCompile=(t,s)=>{o.call(e,t,s),Object.assign(t.uniforms,this.uniforms,i??{},{puddles:{value:n},metres:{value:r}}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
          varying vec3 vWetAt;
          uniform float metres;
          #ifdef USE_INSTANCING
            attribute float square;
          #endif`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          #if defined( USE_INSTANCING ) && defined( USE_MAP )
            if (square > 0.5) {
              vec3 m = position * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)) / metres;
              vMapUv = abs(normal.x) > 0.5 ? m.zy : abs(normal.y) > 0.5 ? m.xz : m.xy;
              vMapUv += vec2(fract(instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.61), 0.0);
              #ifdef USE_NORMALMAP
                vNormalMapUv = vMapUv;
              #endif
            }
          #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 wetAt = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wetAt = instanceMatrix * wetAt;
          #endif
          vWetAt = (modelMatrix * wetAt).xyz;`);let c=t.fragmentShader.includes(xk);t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vWetAt;
          ${a?yk:``}
          uniform float wet, rain, wetClock, puddles;
          uniform sampler2D wetMap;
          ${wk}
          float wetHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
          // Rings where drops land: which way the water leans
          vec2 rings(vec2 p, float shift) {
            vec2 cell = floor(p);
            float t = wetClock * 1.5 + wetHash(cell + shift) * 7.0;
            vec2 middle = 0.3 + 0.4 * vec2(wetHash(cell + floor(t) * 1.7 + shift), wetHash(cell - floor(t) * 2.3 + shift + 5.0));
            vec2 off = fract(p) - middle;
            float r = length(off), age = fract(t);
            float wave = sin((r - age * 0.34) * 62.0) * smoothstep(0.07, 0.0, abs(r - age * 0.34)) * (1.0 - age);
            return off / max(r, 0.01) * wave;
          }`).replace(c?xk:`#include <normal_fragment_maps>`,`${c?``:`#include <normal_fragment_maps>`}
          if (wet > 0.0) {
            vec3 facing = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
            float over = 0.0;
            for (int i = 0; i < 4; i++) {
              vec2 step_ = vec2(i < 2 ? -0.22 : 0.22, i == 0 || i == 2 ? -0.22 : 0.22);
              over += step(roofAt(vWetAt.xz + step_), vWetAt.y + 0.45 + (1.0 - facing.y) * 1.2) * 0.25;
            }
            vec4 map1 = texture2D(wetMap, vWetAt.xz / 23.0);
            vec4 map2 = texture2D(wetMap, mat2(0.8, 0.6, -0.6, 0.8) * vWetAt.xz / 9.7);
            float low = map1.r * 0.65 + map2.r * 0.35;
            float level = smoothstep(0.955, 0.99, facing.y);
            float edge = mix(0.72, 0.57 - 0.05 * rain, puddles); // about a sixth of flat concrete is above 0.57
            float puddle = smoothstep(edge, edge + 0.045, low) * level * over * wet;
            float damp = wet * over * mix(0.35, 1.0, smoothstep(-0.1, 0.7, facing.y)) * (0.6 + 0.55 * map2.g) * smoothstep(edge - 0.42, edge - 0.1, low + rain * 0.25);
            damp = clamp(max(damp, puddle), 0.0, 1.0);
            diffuseColor.rgb *= mix(1.0, 0.64, damp);
            roughnessFactor = mix(roughnessFactor, min(roughnessFactor, 0.42), damp * 0.8);
            roughnessFactor = mix(roughnessFactor, 0.045, puddle);
            metalnessFactor *= 1.0 - puddle;
            vec2 lean = vec2(0.0);
            float near = 1.0 - smoothstep(6.0, 22.0, length(vWetAt - cameraPosition));
            if (rain > 0.0 && near > 0.0 && puddle > 0.01) lean = (rings(vWetAt.xz * 3.1, 0.0) + rings(vWetAt.xz * 4.7 + 13.0, 40.0)) * 0.16 * near * rain;
            normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vec3(lean.x, 1.0, lean.y)), 0.0)).xyz, puddle));
          }`).replace(`#include <lights_fragment_begin>`,`${a?Sk:`#include <lights_fragment_begin>`}
          reflectedLight.directSpecular *= 1.0 - rain; // no sun to glint`),a&&(t.fragmentShader=t.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
            // Under a roof or a tree less of the sky gets in
            {
              float shut = 0.0;
              for (int i = 0; i < 6; i++) {
                float a = float(i) * 1.047 + 0.4, reach = 0.7 + 0.75 * float(i % 3);
                shut += smoothstep(0.5, 1.6, roofAt(vWetAt.xz + vec2(cos(a), sin(a)) * reach) - vWetAt.y) / 6.0;
              }
              irradiance *= mix(1.0, 0.38, shut);
              radiance *= mix(1.0, 0.3, shut);
            }`).replace(`#include <opaque_fragment>`,`outgoingLight = throughAir(outgoingLight, vWetAt);
#include <opaque_fragment>`).replace(`#include <fog_fragment>`,``),e.map&&(t.fragmentShader=t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
            {
              float side = vWetAt.x + vWetAt.z;
              float blots = dayNoise(vec2(side, vWetAt.y) * 0.33) * 0.6 + dayNoise(vec2(side, vWetAt.y) * 1.1 + 5.0) * 0.4;
              float runs = dayNoise(vec2(side * 1.9 + dayNoise(vec2(side * 0.31, 7.0)) * 5.0, vWetAt.y * 0.13 + 3.0)) * mix(0.6, 1.15, dayNoise(vec2(side * 0.23, vWetAt.y * 0.3)));
              diffuseColor.rgb *= mix(0.68, 1.16, blots) * mix(1.0, 0.72, smoothstep(0.55, 0.9, runs));
            }`)))},e}},Ek={dust:{colour:`#a8977a`,size:.09,grow:4.5,life:1.1,drag:2.6,fall:-.15,alpha:.2,streak:0},blades:{colour:`#76893f`,size:.02,grow:1,life:.9,drag:1.6,fall:6,alpha:.95,streak:0},spray:{colour:`#e9f1f3`,size:.0055,grow:1.4,life:.55,drag:1.2,fall:8.5,alpha:.75,streak:1},mist:{colour:`#dfe7ea`,size:.07,grow:4,life:.6,drag:3,fall:.2,alpha:.06,streak:0},sparks:{colour:`#ffb050`,size:.008,grow:.4,life:.5,drag:.9,fall:9.8,alpha:1,streak:1},flecks:{colour:`#c9c4ba`,size:.008,grow:1,life:.6,drag:2,fall:7,alpha:.9,streak:0}},eA=()=>{let e=new d5;return e.setAttribute(`position`,new J([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e},tA=`
  vec4 facing(vec3 at, vec3 way, vec2 corner, float size, float streak) {
    vec4 v = viewMatrix * vec4(at, 1.0);
    vec2 along = (viewMatrix * vec4(way, 0.0)).xy;
    float far = length(along);
    if (streak > 0.5 && far > 1e-5) {
      along /= far;
      v.xy += vec2(along.y, -along.x) * corner.x * size + along * corner.y * (size + far * 0.5);
    } else v.xy += corner * size;
    return v;
  }`,nA=6e3,rA=1/60,iA=class{mesh;geometry=eA();start=new x4(new Float32Array(nA*4),4);speed=new x4(new Float32Array(nA*4),4);look=new x4(new Float32Array(nA*4),4);paint=new x4(new Float32Array(nA*4),4);material;next=0;written=0;owed=0;now=0;constructor(){let e={start:this.start,speed:this.speed,look:this.look,paint:this.paint};this.start.array.fill(-1e6);for(let[t,n]of Object.entries(e))this.geometry.setAttribute(t,n.setUsage(Eg));this.geometry.instanceCount=nA,this.material=new c8({transparent:!0,depthWrite:!1,uniforms:{clock:{value:0},light:{value:1}},vertexShader:`
        attribute vec4 start, speed, look, paint;
        uniform float clock;
        varying vec2 corner;
        varying vec4 colour;
        ${tA}
        void main() {
          float age = clock - start.w, t = age / speed.w;
          corner = position.xy;
          if (age < 0.0 || t >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          // Slowed by the air, pulled down by gravity
          float slow = exp(-look.z * age);
          vec3 at = start.xyz + speed.xyz * (1.0 - slow) / look.z - vec3(0.0, 0.5 * look.w * age * age, 0.0);
          vec3 way = speed.xyz * slow - vec3(0.0, look.w * age, 0.0);
          float streak = step(1.5, paint.a);
          float size = look.x * mix(1.0, look.y, t);
          at.y += size * 0.85 * (1.0 - streak); // puffs rest on the ground instead of being cut by it
          vec4 v = facing(at, way * ${rA.toFixed(5)}, corner, size, streak);
          float near = smoothstep(0.04, 0.3, -v.z);
          colour = vec4(paint.rgb, (paint.a - 2.0 * streak) * (1.0 - t * t) * smoothstep(0.0, 0.06, t + streak) * near);
          gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        uniform float light;
        varying vec2 corner;
        varying vec4 colour;
        void main() {
          float a = colour.a * smoothstep(1.0, 0.25, length(corner));
          if (a < 0.004) discard;
          gl_FragColor = vec4(colour.rgb * (colour.r > 1.5 ? 1.0 : light), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.mesh=new Y(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}emit(e,t,n,r,i,a,o){let s=Ek[e],c=this.next;this.next=(c+1)%nA,this.written++;let l=.6+Math.random()*.8,u=new q(s.colour).multiplyScalar(e===`sparks`?5:.85+Math.random()*.3);this.start.setXYZW(c,t,n,r,this.now),this.speed.setXYZW(c,i,a,o,s.life*l),this.look.setXYZW(c,s.size*l,s.grow,s.drag,s.fall),this.paint.setXYZW(c,u.r,u.g,u.b,s.alpha+2*s.streak)}burst(e,t,n){if(t<2)return;let r=Math.min(Math.round(t*(n?5:2)),90);for(let i=0;i<r;i++){let[r,a]=[Math.random()*Math.PI*2,Math.random()],o=t*(.12+Math.random()*.35),s=n&&t>5&&i%2?`sparks`:`flecks`;this.emit(s,e.x,e.y,e.z,Math.cos(r)*o,a*o,Math.sin(r)*o)}if(n)for(let t=0;t<r/4;t++)this.emit(`dust`,e.x,e.y,e.z,(Math.random()-.5)*2,Math.random(),(Math.random()-.5)*2)}wash(e,t,n,r,i){let a=n.frame.propRadius,o=a*26,s=t.motors.reduce((e,t)=>e+t,0)/t.motors.length,c=s*s*Math.max(1-r/o,0)*Math.max(C(t.rotation).y,0)*Math.min(a/.0635,1.5);if(c<.004)return;this.owed=Math.min(this.owed+e*Math.min(c*5200,700),60);let{x:l,y:u,z:d}=t.position;for(;this.owed>=1;this.owed--){let e=Math.random()*Math.PI*2,t=n.motorOffset+a*(.6+Math.random()*2.2)+r*.25*Math.random(),o=(1.4+9*Math.sqrt(c))*(.4+Math.random()*.6),s=Math.random()<.4,f=i===`water`||i===`wet`?s?`mist`:`spray`:i===`grass`&&!s?`blades`:`dust`;if(!(i===`wet`&&Math.random()<.5))for(let n=f===`spray`?4:1;n>0;n--){let i=f===`dust`||f===`mist`?.12:.35+Math.random()*.5,[a,s]=[e+(n-1)*.05,o*(1-n*.09)];this.emit(f,l+Math.cos(a)*t,u-r+.06,d+Math.sin(a)*t,Math.cos(a)*s,i*s*.6,Math.sin(a)*s)}}}update(e,t,n){if(this.mesh.parent!==e&&e.add(this.mesh),this.written){let e=(this.next-Math.min(this.written,nA)+nA)%nA;for(let t of[this.start,this.speed,this.look,this.paint])t.clearUpdateRanges(),e<this.next&&t.addUpdateRange(e*4,(this.next-e)*4),t.needsUpdate=!0;this.written=0}this.now+=t,this.material.uniforms.clock.value=this.now,this.material.uniforms.light.value=n}clear(){this.start.array.fill(-1e6),this.start.clearUpdateRanges(),this.start.needsUpdate=!0,this.written=0}},aA=24,oA=new K(1.7,-9.5,.9),sA={low:3e3,medium:8e3,high:14e3},cA={low:500,medium:1600,high:2600},lA=class{group=new y0;drops=eA();splashes=eA();uniforms;constructor(e){this.group.visible=!1,this.uniforms={roof:e.uniforms.roof,roofHalf:e.uniforms.roofHalf,eye:{value:new K},fallen:{value:new K},way:{value:new K},clock:{value:0},pixel:{value:.001}};let t=(e,t)=>e.setAttribute(`seed`,new x4(new Float32Array(Array.from({length:t*3},Math.random)),3));t(this.drops,sA.high),t(this.splashes,cA.high);let n=(e,t,n)=>{let r=new Y(e,new c8({transparent:!0,depthWrite:!1,uniforms:this.uniforms,vertexShader:`
          attribute vec3 seed;
          uniform vec3 eye, fallen, way;
          uniform float clock, pixel;
          varying vec2 corner;
          varying float seen;
          ${wk}
          ${tA}
          void main() {
            corner = position.xy;
            ${t}
          }`,fragmentShader:`
          varying vec2 corner;
          varying float seen;
          void main() {
            gl_FragColor = vec4(vec3(0.72, 0.77, 0.8), seen * ${n});
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`}));r.frustumCulled=!1,r.renderOrder=6,this.group.add(r)};n(this.drops,`
      vec3 at = mod(seed * ${aA}.0 + fallen - eye, ${aA}.0) - ${aA/2}.0 + eye;
      vec4 v = viewMatrix * vec4(at, 1.0);
      float far = -v.z;
      if (far < 0.25 || at.y < roofAt(at.xz)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      float wide = max(0.0014, far * pixel);
      seen = 0.42 * min(0.0014 / wide * 1.6, 1.0) * smoothstep(0.25, 1.0, far) * smoothstep(${aA/2}.0, ${aA/2-3}.0, length(at - eye));
      gl_Position = projectionMatrix * facing(at, way * 0.016, corner, wide, 1.0);`,`(1.0 - corner.x * corner.x) * (1.0 - corner.y * corner.y)`),n(this.splashes,`
      float t = clock * 3.5 + seed.z * 50.0;
      vec2 jump = fract(seed.xy + fract(floor(t) * vec2(0.7548777, 0.5698403)));
      vec2 p = mod(jump * ${aA}.0 - eye.xz, ${aA}.0) - ${aA/2}.0 + eye.xz;
      float age = fract(t), y = roofAt(p);
      float size = max(0.007 + 0.01 * seed.x, length(p - eye.xz) * pixel);
      seen = 0.4 * (1.0 - age) * smoothstep(${aA/2}.0, ${aA/2-4}.0, length(p - eye.xz));
      gl_Position = projectionMatrix * facing(vec3(p.x, y + 0.01 + 0.3 * seed.y * age * (1.0 - age), p.y), vec3(0.0), corner, size, 0.0);`,`smoothstep(1.0, 0.3, length(corner))`)}setQuality(e){this.drops.instanceCount=sA[e],this.splashes.instanceCount=cA[e]}update(e,t,n){let r=this.uniforms;r.eye.value.set(t.x,t.y,t.z),r.fallen.value.set(...[`x`,`y`,`z`].map(t=>(oA[t]*e%aA+aA)%aA)),r.way.value.set(oA.x-n.x,oA.y-n.y,oA.z-n.z),r.clock.value=e%1e3}},uA={low:[7,20],medium:[13,34],high:[20,52]},dA={fern:75,shrubA:170,shrubB:170},fA=[70,420],pA=`
  float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  /** Leaves let some sun through, and light each other. n: outwards. open: how much sky reaches in here */
  vec3 leafLight(vec3 c, vec3 n, vec3 p, float leaf, float open, float sun) {
    vec3 look = normalize(cameraPosition - p);
    float face = dot(n, sunDir);
    float lit = mix(max(face, 0.0), clamp(face * 0.62 + 0.38, 0.0, 1.0), leaf);
    vec3 light = sunLight * lit * sun + mix(skyDown, skyUp, n.y * 0.5 + 0.5) * open;
    vec3 through = sunLight * vec3(1.05, 1.15, 0.35) * leaf * sun * (0.12 + 0.55 * pow(max(dot(-look, sunDir), 0.0), 5.0));
    vec3 shine = (sunLight * sun * pow(max(dot(normalize(look + sunDir), n), 0.0), 24.0) * 0.05 + skyUp * 0.018 * open) * leaf;
    return c * (light + through) + shine;
  }
  /** No two plants have quite the same green */
  vec3 tinted(vec3 c, vec2 at, float leaf) {
    float a = dayHash(floor(at * 3.7)), b = dayNoise(at * 0.021);
    vec3 t = mix(vec3(0.44, 0.5, 0.4), vec3(0.95, 0.76, 0.5), a * 0.55 + b * 0.45);
    return c * mix(vec3(0.85 + 0.3 * a), t, leaf);
  }`,mA=`
  vec3 swayed(vec3 p, vec3 root, float high) {
    float t = clock * 1.3 + dot(root.xz, vec2(0.13, 0.17));
    float gust = 0.6 + 0.6 * sin(t * 0.37 + root.x * 0.02);
    p.x += (sin(t) + 0.4 * sin(t * 2.7 + p.y)) * high * high * 0.0011 * gust;
    p.z += (cos(t * 0.8) + 0.4 * sin(t * 3.1 + p.x * 2.0)) * high * high * 0.0009 * gust;
    return p;
  }`;function hA(e,t,n){return new c8({side:2,uniforms:{...t.uniforms,leafC:{value:e.colour},leafS:{value:e.data},reach:{value:new G(10,30)},core:{value:new d1}},vertexShader:`
      attribute float layer;
      uniform vec2 reach;
      uniform vec4 core; // middle of the plant and how far it reaches
      varying vec3 vSpot, vOut, vUv3;
      varying float vOpen, vFade, vInner;
      varying vec2 vRoot;
      ${yk} ${mA}
      void main() {
        vec4 at = instanceMatrix * vec4(position, 1.0);
        vec3 root = instanceMatrix[3].xyz;
        vSpot = swayed(at.xyz, root, max(at.y - root.y, 0.0));
        vOut = mat3(instanceMatrix) * normal;
        vUv3 = vec3(uv, layer);
        vRoot = root.xz;
        // Deep inside the crown it is darker
        vec3 off = (position - core.xyz) / core.w;
        vOpen = mix(0.3, 1.0, smoothstep(0.1, 0.75, length(off.xz) * 1.25 + max(off.y, 0.0) * 0.8));
        vec3 middle = (instanceMatrix * vec4(core.xyz, 1.0)).xyz;
        float far = length(cameraPosition - middle);
vInner = ${n?`0.0`:`1.0 - smoothstep(reach.x * 0.8, reach.x, far)`};
        vFade = 1.0 - ${n?`smoothstep(reach.x * 0.8, reach.x, far)`:`smoothstep(reach.y * 0.85, reach.y, far)`};
        gl_Position = projectionMatrix * viewMatrix * vec4(vSpot, 1.0);
      }`,fragmentShader:`
      uniform sampler2DArray leafC, leafS;
      varying vec3 vSpot, vOut, vUv3;
      varying float vOpen, vFade, vInner;
      varying vec2 vRoot;
      ${yk} ${pA}
      void main() {
        float g = grain(gl_FragCoord.xy);
        if (g >= vFade || g < vInner) discard;
        vec3 at = vec3(vUv3.xy, floor(vUv3.z + 0.5));
        vec4 s = texture(leafS, at);
        float leaf = at.z == 2.0 || at.z == 5.0 || at.z > 6.5 ? 1.0 : 0.0;
        if (leaf > 0.5 && s.b < 0.32) discard;
        vec3 c = tinted(texture(leafC, at).rgb, vRoot, leaf);
        vec3 n = normalize(vOut);
        if (leaf < 0.5) { // bark: rough, and never lit from behind
          if (!gl_FrontFacing && dot(n, cameraPosition - vSpot) < 0.0) n = -n;
          vec3 side = normalize(cross(n, vec3(0.0, 1.0, 0.001)));
          n = normalize(n + (side * (s.r * 2.0 - 1.0) + cross(side, n) * (s.g * 2.0 - 1.0)) * 0.9);
        }
        gl_FragColor = vec4(throughAir(leafLight(c, n, vSpot, leaf, vOpen, farSun(vSpot + sunDir * 0.35)), vSpot), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function gA(e,t,n,r,i){return new c8({side:2,uniforms:{...r.uniforms,viewC:{value:e.colour},viewS:{value:e.data},reach:{value:new G(30,900)},core:{value:new d1(...n.middle,n.radius)}},vertexShader:`
      attribute vec4 place; // where, and how big
      attribute vec3 turned; // cos, sin, and 1 if there is no closer model of it
      uniform vec4 core;
      uniform vec2 reach;
      varying vec3 vSpot, vWeight, vRight, vUp, vFront;
      varying vec2 vA, vB, vC, vRoot;
      flat varying vec2 cellA, cellB, cellC;
      varying float vFade, vHigh;
      ${yk} ${mA}
      const float SIDES = ${t.toFixed(1)};
      vec3 fromTree(vec3 v) { return vec3(v.x * turned.x + v.z * turned.y, v.y, -v.x * turned.y + v.z * turned.x); }
      vec3 toTree(vec3 v) { return vec3(v.x * turned.x - v.z * turned.y, v.y, v.x * turned.y + v.z * turned.x); }
      vec3 sideOf(vec2 cell) {
        vec2 e = cell / (SIDES - 1.0) * 2.0 - 1.0;
        vec2 p = vec2(e.x + e.y, e.x - e.y) * 0.5;
        return normalize(vec3(p.x, 1.0 - abs(p.x) - abs(p.y), p.y));
      }
      vec2 onto(vec3 q, vec2 cell) {
        vec3 d = sideOf(cell);
        vec3 r = normalize(vec3(d.z, 0.0, -d.x));
        return vec2(dot(q, r), -dot(q, cross(d, r))) * 0.5 / core.w + 0.5;
      }
      void main() {
        vec3 middle = place.xyz + fromTree(core.xyz) * place.w;
        vec3 way = ${i?`sunDir`:`cameraPosition - middle`};
        float far = length(cameraPosition - middle);
        vFade = max(turned.z, smoothstep(reach.x * 0.85, reach.x, far)) * (1.0 - smoothstep(reach.y * 0.8, reach.y, far));
        vec3 d = normalize(toTree(way));
        d = normalize(vec3(d.x, max(d.y, 0.0), d.z) + vec3(0.0, 0.0, 1e-4));
        vec2 p = d.xz / (abs(d.x) + d.y + abs(d.z));
        vec2 grid = (vec2(p.x + p.y, p.x - p.y) * 0.5 + 0.5) * (SIDES - 1.0);
        vec2 cell = min(floor(grid), SIDES - 2.0), f = grid - cell;
        bool low = f.x + f.y < 1.0;
        cellA = low ? cell : cell + 1.0;
        cellB = cell + vec2(1.0, 0.0);
        cellC = cell + vec2(0.0, 1.0);
        vWeight = low ? vec3(1.0 - f.x - f.y, f.x, f.y) : vec3(f.x + f.y - 1.0, 1.0 - f.y, 1.0 - f.x);
        vec3 right = normalize(vec3(d.z, 0.0, -d.x)), up = cross(d, right);
        vec3 q = (right * position.x + up * position.y) * core.w;
        vA = onto(q, cellA); vB = onto(q, cellB); vC = onto(q, cellC);
        vRight = fromTree(right); vUp = fromTree(up); vFront = fromTree(d);
        vRoot = place.xz;
        vSpot = middle + fromTree(q) * place.w;
        vHigh = clamp((vSpot.y - place.y) / (2.0 * core.w * place.w), 0.0, 1.0);
        vec3 shown = ${i?`vSpot - sunDir * core.w * place.w * 0.3`:`swayed(vSpot, place.xyz, max(vSpot.y - place.y, 0.0))`};
        gl_Position = projectionMatrix * viewMatrix * vec4(shown, 1.0);
        ${i?``:`if (vFade <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`}
      }`,fragmentShader:`
      uniform sampler2D viewC, viewS;
      varying vec3 vSpot, vWeight, vRight, vUp, vFront;
      varying vec2 vA, vB, vC, vRoot;
      flat varying vec2 cellA, cellB, cellC;
      varying float vFade, vHigh;
      ${yk} ${pA}
      const float SIDES = ${t.toFixed(1)};
      vec2 spot(vec2 at, vec2 cell) { return (cell + clamp(at, 0.012, 0.988)) / SIDES; }
      void main() {
        vec2 dx = dFdx(vA) / SIDES, dy = dFdy(vA) / SIDES;
        vec2 a = spot(vA, cellA), b = spot(vB, cellB), c = spot(vC, cellC);
        vec3 sa = textureGrad(viewS, a, dx, dy).rgb, sb = textureGrad(viewS, b, dx, dy).rgb, sc = textureGrad(viewS, c, dx, dy).rgb;
        vec3 w = vWeight * vec3(sa.b, sb.b, sc.b);
        float cover = w.x + w.y + w.z;
        ${i?`if (cover < 0.4) discard; gl_FragColor = vec4(1.0);`:`
        // Small pictures average leaves and gaps, so ask for less cover further away
        float level = max(0.5 * log2(max(dot(dx, dx), dot(dy, dy)) * float(textureSize(viewS, 0).x * textureSize(viewS, 0).x)), 0.0);
        float edge = 0.42 / (1.0 + level * 0.35);
        float sharp = clamp((cover - edge) / max(fwidth(cover), 0.08) + 0.5, 0.0, 1.0);
        if (sharp < 0.35 || 1.0 - grain(gl_FragCoord.xy) > vFade) discard;
        w /= cover;
        vec3 colour = textureGrad(viewC, a, dx, dy).rgb * w.x + textureGrad(viewC, b, dx, dy).rgb * w.y + textureGrad(viewC, c, dx, dy).rgb * w.z;
        vec2 lean = (sa.rg * w.x + sb.rg * w.y + sc.rg * w.z) * 2.0 - 1.0;
        vec3 n = normalize(vRight * lean.x + vUp * lean.y + vFront * sqrt(max(1.0 - dot(lean, lean), 0.04)));
        float leaf = smoothstep(-0.02, 0.05, colour.g - colour.r * 0.95);
        colour = tinted(colour, vRoot, leaf);
        float open = mix(0.55, 0.95, vHigh) * mix(0.8, 1.0, clamp(length(lean), 0.0, 1.0));
        gl_FragColor = vec4(throughAir(leafLight(colour, n, vSpot, leaf, open, farSun(vSpot + sunDir * 0.35)), vSpot), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`}
      }`})}var _A=class{group=new y0;kinds=[];reach=uA.medium;last=new K(1e9,0,0);constructor(e,t,n,r){let i=new Map,a=(e,t)=>e.forEach(e=>{i.has(e.kind)||i.set(e.kind,{near:[],far:[]}),i.get(e.kind)[t].push(e)});a(n,`near`),a(r,`far`);for(let[n,{near:r,far:a}]of i){let i=e.plants[n],o=new d1(...i.middle,i.radius),s=i.lods.map((n,i)=>{let a=hA(e.leaf,t,i===0);a.uniforms.core.value=o;let s=new n3(n,a,Math.min(fA[i],Math.max(r.length,1)));return s.instanceMatrix.setUsage(Eg),s.frustumCulled=!1,s.count=0,this.group.add(s),s}),c=[...r,...a],l=new d5;l.setAttribute(`position`,new J([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute(`place`,new x4(new Float32Array(c.flatMap(e=>[e.x,e.y,e.z,e.size])),4)),l.setAttribute(`turned`,new x4(new Float32Array(c.flatMap((e,t)=>{let n=e.turn*Math.PI/180;return[Math.cos(n),Math.sin(n),t<r.length?0:1]})),3)),l.instanceCount=c.length;let u=new Y(l,gA(i.views,e.sides,i,t,!1));u.customDepthMaterial=gA(i.views,e.sides,i,t,!0),u.castShadow=!0,u.frustumCulled=!1,this.group.add(u),this.kinds.push({plants:r,models:s,cards:u,middle:i.middle[1]}),u.material.uniforms.reach.value.y=dA[n]??1e5}this.setQuality(`medium`)}setQuality(e){this.reach=uA[e];for(let{plants:e,models:t,cards:n}of this.kinds){if(!e.length)continue;let[r,i]=this.reachOf(e[0].kind);for(let e of t)e.material.uniforms.reach.value.set(r,i);n.material.uniforms.reach.value.x=i}this.last.x=1e9}reachOf(e){let t=e===`giant`?1.7:e===`fern`?.6:e.startsWith(`shrub`)?.75:1;return[this.reach[0]*t,this.reach[1]*t]}update(e){if(e.distanceTo(this.last)<.8)return;this.last.copy(e);let[t,n,r,i,a]=[new g1,new b_,new K(0,1,0),new K,new K];for(let{plants:o,models:s,middle:c}of this.kinds){let l=[0,0];if(o.length){let[u,d]=this.reachOf(o[0].kind);for(let f of o){let o=Math.hypot(f.x-e.x,f.y+c*f.size-e.y,f.z-e.z);o>d+3||(t.compose(a.set(f.x,f.y,f.z),n.setFromAxisAngle(r,f.turn*Math.PI/180),i.setScalar(f.size)),o<u+3&&l[0]<s[0].instanceMatrix.count&&s[0].setMatrixAt(l[0]++,t),o>u*.8-3&&l[1]<s[1].instanceMatrix.count&&s[1].setMatrixAt(l[1]++,t))}}s.forEach((e,t)=>{e.count=l[t],e.visible=l[t]>0,e.instanceMatrix.needsUpdate=!0})}}},vA={low:[[9e3,14],[7e3,40]],medium:[[24e3,20],[2e4,62]],high:[[46e3,27],[42e3,95]]},yA=class{mesh=new y0;rings;constructor(e,t,n,r){let i=new d5,[a,o,s]=[[],[],[]];for(let e=0;e<2;e++){let[t,n]=[Math.cos(e*1.7),Math.sin(e*1.7)];for(let[e,r]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(e*t,r,e*n),o.push(e*.5+.5,1-r);s.push(...[0,1,2,0,2,3].map(t=>t+e*4))}i.setAttribute(`position`,new J(a,3)),i.setAttribute(`uv`,new J(o,2)),i.setIndex(s);let c=E(3);i.setAttribute(`seed`,new x4(new Float32Array(Array.from({length:vA.high[0][0]*4},c)),4)),this.rings=[0,1].map(a=>new Y(i.clone(),new c8({side:2,uniforms:{...t.uniforms,...r.uniforms,blades:{value:e.grass.colour},bladesS:{value:e.grass.data},land:{value:n.map},landHalf:{value:n.half},landCell:{value:n.cell},round:{value:23},inner:{value:0},big:{value:a?1.75:1},eye:{value:new K},blow:{value:0}},vertexShader:`
        attribute vec4 seed;
        uniform highp sampler2D land;
        uniform float landHalf, landCell, round, blow, inner, big;
        uniform vec3 eye;
        varying vec2 vUv;
        varying vec3 vSpot;
        varying float vHigh, vSun, vDry;
        ${wk}
        ${yk}
        // Height, how well grass grows, and how much of a wood it is. The same two triangles a square as the ground
        vec3 landAt(vec2 p) {
          vec2 g = (p + landHalf) / landCell, f = fract(g);
          ivec2 i = ivec2(floor(g));
          vec3 b = texelFetch(land, i + ivec2(1, 0), 0).xyz, c = texelFetch(land, i + ivec2(0, 1), 0).xyz;
          if (f.x + f.y <= 1.0) { vec3 a = texelFetch(land, i, 0).xyz; return a + (b - a) * f.x + (c - a) * f.y; }
          vec3 d = texelFetch(land, i + ivec2(1, 1), 0).xyz;
          return d + (c - d) * (1.0 - f.x) + (b - d) * (1.0 - f.y);
        }
        void main() {
          vec2 at = eye.xz + mod(seed.xy * 2.0 * round - eye.xz + round, 2.0 * round) - round;
          float far = length(at - eye.xz);
          vec3 ground = landAt(clamp(at, vec2(-landHalf + 1.0), vec2(landHalf - 2.0)));
          float lush = dayNoise(at * 0.16) * 0.6 + dayNoise(at * 0.7 + 7.0) * 0.4;
          float grow = smoothstep(0.25, 0.8, ground.y + (seed.w - 0.5) * 0.5) * (1.0 - 0.75 * ground.z * step(0.35, seed.z));
          float roofed = roofAt(at) - ground.x;
          if (roofed > 0.12 && roofed < 2.2) grow = 0.0;
          grow *= 1.0 - smoothstep(round * 0.7, round, far + seed.z * round * 0.2);
          // Seen from high above, tufts are nothing but the ground they stand on
          grow *= 1.0 - smoothstep(3.5, 13.0, eye.y - ground.x) * smoothstep(0.25, 0.8, (eye.y - ground.x) / max(length(vec2(far, eye.y - ground.x)), 0.1));
          if (inner > 0.0) grow *= smoothstep(inner * 0.72, inner * 0.98, far);
          float size = big * grow * (0.45 + 0.75 * lush) * (0.7 + 0.6 * seed.z);
          float a = seed.w * 40.0;
          vec3 p = vec3(position.x * cos(a) - position.z * sin(a), position.y, position.x * sin(a) + position.z * cos(a));
          vec2 lean = vec2(cos(a * 3.0), sin(a * 3.0)) * 0.3 + vec2(sin(clock * 2.1 + at.x * 0.6 + at.y * 0.3), cos(clock * 1.7 + at.y * 0.7)) * 0.07;
          // Flattened by the props
          vec2 off = at - eye.xz;
          float gust = blow * exp(-dot(off, off) * 0.9);
          lean += normalize(off + 1e-4) * gust * (1.1 + 0.4 * sin(clock * 37.0 + seed.z * 9.0));
          vec3 spot = vec3(at.x, ground.x - 0.055 * size, at.y);
          spot += vec3(p.x * 0.42, p.y * 0.4 * mix(1.0, 0.8, step(1.5, big)) * (1.0 - 0.45 * min(gust, 1.0)), p.z * 0.42) * size;
          spot.xz += lean * p.y * 0.4 * size;
          float kind = seed.z < 0.45 ? 0.0 : seed.z < 0.62 ? 1.0 : seed.z < 0.86 ? 2.0 : 3.0;
          vUv = (vec2(mod(kind, 2.0), floor(kind * 0.5)) + clamp(uv, 0.004, 0.996)) * 0.5;
          vHigh = position.y;
          vDry = lush;
          vSpot = spot;
          vSun = farSun(vec3(at.x, ground.x + 0.15, at.y));
          gl_Position = size < 0.08 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(spot, 1.0);
        }`,fragmentShader:`
        uniform sampler2D blades, bladesS;
        varying vec2 vUv;
        varying vec3 vSpot;
        varying float vHigh, vSun, vDry;
        ${yk} ${pA}
        void main() {
          // Blades end at different heights near the ground, or each tuft would stand on a ruler
          float foot = dayNoise(vec2(vUv.x * 170.0, 3.0)) * 0.16;
          if (texture2D(bladesS, vUv).b < 0.3 + smoothstep(foot + 0.12, foot + 0.02, vHigh)) discard;
          vec3 c = texture2D(blades, vUv).rgb;
          float bright = dot(c, vec3(0.3, 0.6, 0.1));
          // Pulled towards the colour of the ground it stands in
          c = mix(c, bright * mix(vec3(1.0, 1.25, 0.42), vec3(1.35, 1.2, 0.55), vDry), 0.55) * 0.82;
          gl_FragColor = vec4(throughAir(leafLight(c, vec3(0.0, 1.0, 0.0), vSpot, 0.75, mix(0.6, 1.0, vHigh), vSun) * mix(1.35, 1.08, smoothstep(0.0, 0.5, vHigh)), vSpot), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})));for(let e of this.rings)e.frustumCulled=!1;this.mesh.add(...this.rings),this.setQuality(`medium`)}setQuality(e){this.rings.forEach((t,n)=>{let[r,i]=vA[e][n];t.geometry.instanceCount=r,t.material.uniforms.round.value=i,n&&(t.material.uniforms.inner.value=vA[e][0][1])})}update(e,t,n){this.mesh.visible=t<45;for(let{material:{uniforms:r}}of this.rings)r.eye.value.copy(e),r.blow.value=n*Math.max(1-t/2.2,0)}},bA=1600,xA=16,SA=(e,t,n)=>{let r=h((n-e)/(t-e),0,1);return r*r*(3-2*r)},CA=class{half;cell;map;ground;beyond;lie;count;data;constructor(e,t){this.lie=e;let{half:n,cell:r}=e;this.half=n,this.cell=r;let i=this.count=Math.round(2*n/r)+1,a=Math.ceil(2*n/6)+2,o=new Float32Array(a*a);for(let e of t){let[t,r]=[Math.round((e.x+n)/6),Math.round((e.z+n)/6)];t>=0&&r>=0&&t<a&&r<a&&(o[r*a+t]+=e.kind===`giant`?2:e.kind.startsWith(`fir`)||e.kind.startsWith(`oak`)?1:0)}for(let e=0;e<2;e++){let e=new Float32Array(o.length);for(let t=1;t<a-1;t++)for(let n=1;n<a-1;n++){let r=t*a+n;e[r]=o[r]*.3+(o[r-1]+o[r+1]+o[r-a]+o[r+a])*.13+(o[r-1-a]+o[r+1-a]+o[r-1+a]+o[r+1+a])*.045}o=e}let s=(e,t)=>{let[r,i]=[h((e+n)/6,0,a-1.01),h((t+n)/6,0,a-1.01)],[s,c,l,u]=[Math.floor(r),Math.floor(i),r%1,i%1],d=c*a+s;return h(((o[d]*(1-l)+o[d+1]*l)*(1-u)+(o[d+a]*(1-l)+o[d+a+1]*l)*u)*2.1,0,1)},[c,l]=[new Float32Array(i*i*3),new Float32Array(i*i*3)];this.data=new Float32Array(i*i*4);for(let t=0,a=0;t<i;t++)for(let o=0;o<i;o++,a++){let[i,u]=[o*r-n,t*r-n],d=e.height(i,u),[f,p]=[e.bare(i,u,d),s(i,u)];c.set([i,d,u],a*3),l.set([f,e.red?.(i,u,d)??0,p],a*3),this.data.set([d,1-f,p,1],a*4)}let u=[];for(let e=0;e<i-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t;u.push(n,n+i,n+1,n+i+1,n+1,n+i)}this.ground=wA(c,l,u);let d=this.ground.getAttribute(`normal`);for(let e=0;e<i*i;e++)this.data[e*4+1]*=SA(.76,.88,d.getY(e));this.map=new b4(this.data,i,i,Sm,pm),this.map.needsUpdate=!0,this.beyond=this.hills()}heightAt(e,t){let{half:n,cell:r,count:i,data:a}=this,[o,s]=[h((e+n)/r,0,i-1.001),h((t+n)/r,0,i-1.001)],[c,l,u,d]=[Math.floor(o),Math.floor(s),o%1,s%1],f=e=>a[e*4],p=l*i+c;return u+d<=1?f(p)+(f(p+1)-f(p))*u+(f(p+i)-f(p))*d:f(p+i+1)+(f(p+i)-f(p+i+1))*(1-u)+(f(p+1)-f(p+i+1))*(1-d)}growthAt(e,t){let[n,r]=[e,t].map(e=>h(Math.round((e+this.half)/this.cell),0,this.count-1)),i=(r*this.count+n)*4;return[this.data[i+1],this.data[i+2]]}hillAt(e,t){let n=Math.max(Math.abs(e),Math.abs(t))-this.half,r=this.heightAt(h(e,-this.half,this.half),h(t,-this.half,this.half)),i=(n,r)=>O(e/n+60,r)*.5+O(t/n+60,r+1)*.5+.7*O((e+t*.7)/n+60,r+2)*O((t-e*.6)/n+60,r+3),a=(34+60*SA(100,800,n))*(.75+i(260,21)*1.3)+16*i(83,31)+4*i(31,41);return r+(Math.max(a,2)-r)*SA(0,190,n)}hills(){let e=Math.floor(this.half/xA)*xA-xA,[t,n]=[new Float32Array(121203),new Float32Array(121203)],r=[];for(let i=0,a=0;i<201;i++)for(let o=0;o<201;o++,a++){let[s,c]=[o*xA-bA,i*xA-bA],l=Math.max(Math.abs(s),Math.abs(c))<this.half;t.set([s,l?this.heightAt(s,c)-9:this.hillAt(s,c),c],a*3),n.set([0,0,.45+.5*SA(-.25,.3,O(s/70+50,51)+O(c/70+50,52))],a*3),o!==200&&i!==200&&(Math.max(Math.abs(s+xA/2),Math.abs(c+xA/2))<e||r.push(a,a+201,a+1,a+201+1,a+1,a+201))}return wA(t,n,r)}farWoods(e){let t=E(77),n=[],r=[`firA`,`firB`,`firA`,`firC`,`oakA`,`oakB`];for(let i=0;n.length<e&&i<e*6;i++){let e=this.half+3+620*t()**1.7,[i,a]=[(t()*2-1)*e,Math.floor(t()*4)],[o,s]=a===0?[i,e]:a===1?[i,-e]:a===2?[e,i]:[-e,i];if(O(o/70+50,51)+O(s/70+50,52)<t()*.7-.45)continue;let c=r[Math.floor(t()*r.length)],l=c.startsWith(`fir`)?1+t()*.8:1.5+t()*.9;n.push({kind:c,x:o,z:s,y:this.hillAt(o,s)-.7,turn:t()*360,size:l*(1+Math.min((e-this.half)/500,.8))})}return n}};function wA(e,t,n){let r=new Cy;return r.setAttribute(`position`,new sy(e,3)),r.setAttribute(`kind`,new sy(t,3)),r.setIndex(n),r.computeVertexNormals(),r}var TA=class extends _x{constructor(e){super(e),this.type=mm}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=n7.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=n7.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=n7.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=n7.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case pm:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=pm;break;case mm:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=mm;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:xg,minFilter:im,magFilter:im,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},EA=e=>`/benjis-fpv-sim/photo/${e}`,ej=[`asphalt`,`concrete`,`floor`,`brick`,`stone`,`planks`,`container`,`tiles`,`rust`,`bark`];async function tj(e){let t=await fetch(EA(e));if(!t.ok)throw Error(`${e}: ${t.status}`);let n=await createImageBitmap(await t.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=new OffscreenCanvas(n.width,n.height).getContext(`2d`,{willReadFrequently:!0});return r.drawImage(n,0,0),n.close(),r.getImageData(0,0,r.canvas.width,r.canvas.height)}async function nj(e,t){let n=null,[r,i]=[0,0];await Promise.all(e.map(async(t,a)=>{let o=await tj(t);(n||=([r,i]=[o.width,o.height],new Uint8Array(r*i*4*e.length))).set(o.data,a*r*i*4)}));let a=new m1(n,r,i,e.length);return a.colorSpace=t?bg:``,a.wrapS=a.wrapT=Tp,a.magFilter=im,a.minFilter=om,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var rj=new vx;async function ij(e,t,n){let r=await rj.loadAsync(EA(e));return r.colorSpace=t?bg:``,r.flipY=!1,n&&(r.wrapS=r.wrapT=Tp),r.anisotropy=n?8:4,r}async function aj(e,t){let[n,r]=await Promise.all([ij(`${e}_c.jpg`,!0,t),ij(`${e}_s.png`,!1,t)]);return{colour:n,data:r}}var oj=(e,t,n)=>Array.from({length:t},(t,r)=>`${e}${r}${n}`);async function sj(){let e=async()=>{let[e,t]=await Promise.all([fetch(EA(`plants.json`)).then(e=>e.json()),fetch(EA(`plants.bin`)).then(e=>e.arrayBuffer())]),n=Promise.all([nj(oj(`leaf`,e.layers,`_c.jpg`),!0),nj(oj(`leaf`,e.layers,`_s.png`),!1)]),r=await Promise.all(Object.entries(e.kinds).map(async([e,n])=>[e,{...n,views:await aj(e,!1),lods:n.lods.map(e=>{let n=new Cy;n.setAttribute(`position`,new sy(new Float32Array(t,e.position,e.count*3),3));let r=new wy(new Int8Array(t,e.normal,e.count*4),4);return n.setAttribute(`normal`,new e2(r,3,0,!0)),n.setAttribute(`layer`,new e2(r,1,3,!1)),n.setAttribute(`uv`,new sy(new Float32Array(t,e.uv,e.count*2),2)),n.setIndex(new sy(new Uint32Array(t,e.index,e.triangles*3),1)),n})}])),[i,a]=await n;return{leaf:{colour:i,data:a},plants:Object.fromEntries(r),sides:e.sides}},t=new TA,[n,r,i,a,o,s,c]=await Promise.all([e(),nj(oj(`ground`,8,`_c.jpg`),!0),nj(oj(`ground`,8,`_s.png`),!1),Promise.all(ej.map(async e=>[e,await aj(e,!0)])),aj(`grass`,!1),t.loadAsync(EA(`fair.hdr`)),t.loadAsync(EA(`grey.hdr`))]);for(let e of[s,c])e.wrapS=Tp;return{...n,ground:{colour:r,data:i},surfaces:Object.fromEntries(a),grass:o,skies:{fair:s,grey:c}}}var cj=null,lj=`
  uniform highp sampler2DArray groundC, groundS;
  varying vec3 vKind, vOut;
  struct Layers { vec3 c; vec3 lean; float rough; float all; };
  // One surface seen from above, from the side (x) or from the front (z)
  void lay(inout Layers sum, float layer, vec3 p, vec3 dx, vec3 dy, float metres, float weight, int side) {
    if (weight < 0.045) return; // too little to see, and every look at a photo costs time
    vec2 at = (side == 0 ? p.xz : side == 1 ? vec2(p.z, -p.y) : vec2(p.x, -p.y)) / metres;
    vec2 ax = (side == 0 ? dx.xz : side == 1 ? vec2(dx.z, -dx.y) : vec2(dx.x, -dx.y)) / metres;
    vec2 ay = (side == 0 ? dy.xz : side == 1 ? vec2(dy.z, -dy.y) : vec2(dy.x, -dy.y)) / metres;
    vec3 c = textureGrad(groundC, vec3(at, layer), ax, ay).rgb;
    vec3 s = textureGrad(groundS, vec3(at, layer), ax, ay).rgb;
    vec2 n = s.rg * 2.0 - 1.0;
    sum.c += c * weight;
    sum.lean += (side == 0 ? vec3(n.x, 0.0, -n.y) : side == 1 ? vec3(0.0, n.y, n.x) : vec3(n.x, n.y, 0.0)) * weight;
    sum.rough += s.b * weight;
    sum.all += weight;
  }
  float gHash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float gNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(gHash(i), gHash(i + vec2(1, 0)), f.x), mix(gHash(i + vec2(0, 1)), gHash(i + vec2(1, 1)), f.x), f.y);
  }
  void rock(inout Layers sum, vec3 p, vec3 dx, vec3 dy, vec3 n, float red, float weight) {
    vec3 w = pow(abs(n), vec3(7.0));
    w /= w.x + w.y + w.z;
    float grey = weight * (1.0 - red), warm = weight * red;
    Layers r = Layers(vec3(0.0), vec3(0.0), 0.0, 0.0);
    float mixed = smoothstep(0.35, 0.65, gNoise(vec2(p.y * 0.11 + p.x * 0.05, p.z * 0.06)));
    lay(r, 5.0, p, dx, dy, 7.0, w.x * grey * mixed, 1); lay(r, 7.0, p, dx, dy, 5.0, w.x * grey * (1.0 - mixed), 1);
    lay(r, 5.0, p, dx, dy, 7.0, w.z * grey * mixed, 2); lay(r, 7.0, p, dx, dy, 5.0, w.z * grey * (1.0 - mixed), 2);
    lay(r, 7.0, p, dx, dy, 5.0, w.y * grey, 0);
    lay(r, 6.0, p, dx, dy, 4.0, w.x * warm * 0.5, 1); lay(r, 5.0, p, dx, dy, 9.0, w.x * warm * 0.5, 1);
    lay(r, 6.0, p, dx, dy, 4.0, w.z * warm * 0.5, 2); lay(r, 5.0, p, dx, dy, 9.0, w.z * warm * 0.5, 2);
    lay(r, 6.0, p, dx, dy, 4.0, w.y * warm, 0);
    // Beds of harder and softer stone, and dark runs where water comes down
    float beds = gNoise(vec2(p.y * 0.7 + gNoise(p.xz * 0.06) * 6.0, 3.0));
    float runs = gNoise(vec2((p.x + p.z) * 0.42 + gNoise(p.xz * 0.05) * 9.0 + gNoise(vec2(p.y * 0.21, p.x * 0.1)) * 1.1, p.y * 0.07)) * mix(0.55, 1.15, gNoise(vec2(p.x + p.z, p.y) * 0.075 + 20.0));
    vec3 grade = mix(vec3(0.42), vec3(0.74), beds) * mix(1.0, 0.7, smoothstep(0.45, 0.85, runs) * (1.0 - w.y));
    float bright = dot(r.c, vec3(0.33)) / max(weight, 0.01);
    r.c = mix(r.c, vec3(bright) * vec3(1.02, 1.0, 0.94) * weight, 0.6 * (1.0 - red)); // the scan is browner than our cliffs
    r.c *= grade * mix(vec3(0.92), vec3(1.5, 1.03, 0.75) * 0.92, red);
    sum.c += r.c; sum.lean += r.lean * 1.35; sum.rough += r.rough; sum.all += r.all;
  }`;function uj(e,t,n,r,i){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{groundC:{value:t.ground.colour},groundS:{value:t.ground.data}},i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vKind, vOut;
${r.includes(`kind`)?`attribute vec3 kind;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${r}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${lj}
${Object.keys(i).map(e=>`uniform float ${e};`).join(`
`)}`).replace(`#include <map_fragment>`,`
        Layers sum = Layers(vec3(0.0), vec3(0.0), 0.0, 0.0);
        vec3 p = vWetAt, dx = dFdx(vWetAt), dy = dFdy(vWetAt), out_ = normalize(vOut);
        ${n}
        sum.all = max(sum.all, 0.001);
        sum.c /= sum.all; sum.lean /= sum.all; sum.rough /= sum.all;
        diffuseColor.rgb *= sum.c;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(0.55, 1.0, sum.rough);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize((viewMatrix * vec4(normalize(out_ + sum.lean * 0.9), 0.0)).xyz);`)},e}function dj(e,t){return uj(new u8({roughness:1}),e,`
        float ragged = (gNoise(p.xz * 0.9) - 0.5) * 0.5 + (gNoise(p.xz * 4.1) - 0.5) * 0.3;
        float moss = smoothstep(0.72, 0.95, out_.y + ragged * 0.35) * (1.0 - red * 0.85) * 0.9;
        rock(sum, p, dx, dy, out_, red, 1.0 - moss);
        if (moss > 0.004) {
          Layers turf = Layers(vec3(0.0), vec3(0.0), 0.0, 0.0);
          lay(turf, 1.0, p, dx, dy, 3.0, moss, 0);
          sum.c += dot(turf.c, vec3(0.3, 0.6, 0.1)) * vec3(1.15, 1.2, 0.42); sum.lean += turf.lean; sum.rough += turf.rough; sum.all += moss;
        }`,`
        vKind = vec3(0.0);
        #ifdef USE_INSTANCING
          vOut = normalize(mat3(instanceMatrix) * normal);
        #else
          vOut = normal;
        #endif`,{red:{value:t}})}function fj({colour:e,data:t},n={},r=0,i=.2){let a=new u8({vertexColors:!0,roughness:1,map:e,normalMap:t,...n});return a.onBeforeCompile=e=>{Object.assign(e.uniforms,{recolour:{value:r},usual:{value:i}}),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float recolour, usual;`).replace(`#include <map_fragment>`,`
        vec3 photo = texture2D(map, vMapUv).rgb;
        diffuseColor.rgb *= mix(photo, vec3(dot(photo, vec3(0.3, 0.6, 0.1)) / usual), recolour);`).replace(`#include <roughnessmap_fragment>`,`vec3 leanRough = texture2D(normalMap, vNormalMapUv).rgb;
float roughnessFactor = roughness * mix(0.35, 1.0, leanRough.b);`).replace(`#include <normal_fragment_maps>`,`
        vec3 mapN = vec3(leanRough.rg * 2.0 - 1.0, 0.0);
        mapN.xy *= normalScale;
        mapN.z = sqrt(max(1.0 - dot(mapN.xy, mapN.xy), 0.05));
        normal = normalize(tbn * mapN);
        ${xk}`)},a}var pj=class{uniforms={around:{value:null},middle:{value:new K},reach:{value:100}};target=new s7(512,{type:mm,generateMipmaps:!0,minFilter:om});camera=new m5(.3,2500,this.target);constructor(e,t){this.uniforms.middle.value.copy(e),this.uniforms.reach.value=t,this.camera.position.copy(e)}take(e,t,n,r){let i=n.map(e=>e.visible);for(let e of n)e.visible=!1;r(this.camera.position);let a=e.shadowMap.autoUpdate;this.camera.update(e,t),e.shadowMap.autoUpdate=a,n.forEach((e,t)=>{e.visible=i[t]}),this.uniforms.around.value=this.target.texture}};function mj(e,t,n=`return 0.0;`){return new c8({transparent:!0,side:2,uniforms:{...e.uniforms,...t.uniforms},vertexShader:`
      attribute float deep;
      varying vec3 vSpot;
      varying float vDeep;
      void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; vDeep = deep; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`
      uniform samplerCube around;
      uniform vec3 middle;
      uniform float reach;
      varying vec3 vSpot;
      varying float vDeep;
      ${yk}
      float churned(vec3 at) { ${n} }
      // Height of the ripples and which way they lean, all in one
      vec3 ripple(vec2 p, vec2 flow, float size) {
        p = p / size + flow * clock;
        const float e = 0.08;
        float h = dayNoise(p);
        return vec3(h - dayNoise(p + vec2(e, 0.0)), h - dayNoise(p + vec2(0.0, e)), h * e) / e;
      }
      void main() {
        vec3 v = cameraPosition - vSpot;
        float far = length(v);
        vec3 look = v / far;
        vec2 p = vSpot.xz;
        float white = churned(vSpot);
        float rough = 1.0 + 3.0 * white + 1.2 * gloom;
        // Patches of wind on otherwise calm water
        float wind = 0.35 + 1.1 * smoothstep(0.35, 0.75, dayNoise(p * 0.035 + clock * 0.02));
        vec2 lean = ripple(p, vec2(0.05, 0.09), 5.5).xy * 0.035
          + ripple(mat2(0.8, 0.6, -0.6, 0.8) * p, vec2(-0.22, 0.13), 1.35).xy * 0.05 * wind
          + ripple(mat2(0.3, -0.95, 0.95, 0.3) * p, vec2(0.5, 0.35), 0.42).xy * 0.045 * wind / (1.0 + far * 0.035)
          + ripple(p, vec2(-1.1, 0.8), 0.13).xy * 0.03 * wind / (1.0 + far * 0.2);
        lean *= rough / (1.0 + far * 0.004);
        vec3 n = normalize(vec3(lean.x, 1.0, lean.y));
        vec3 back = reflect(-look, n);
        back.y = abs(back.y) + 0.004;
        // Where that ray meets the banks, seen from where the picture was taken
        vec3 off = vSpot - middle;
        float b = dot(off, back), c0 = dot(off, off) - reach * reach;
        vec3 hit = c0 < 0.0 ? off + back * (-b + sqrt(max(b * b - c0, 0.0))) : back;
        vec3 mirrored = textureLod(around, vec3(-hit.x, hit.yz), 0.6 + 1.6 * white + min(far * 0.012, 1.2)).rgb;
        float shine = 0.02 + 0.98 * pow(1.0 - max(dot(look, n), 0.0), 5.0);
        float sun = farSun(vSpot + vec3(0.0, 0.1, 0.0));
        // Light going down and coming back up: green over the shallows, nearly black where it is deep
        vec3 lit = sunLight * sun * 0.6 + skyUp;
        vec3 body = mix(vec3(0.062, 0.082, 0.04), vec3(0.009, 0.026, 0.024), smoothstep(0.1, 2.4, vDeep)) * lit;
        float glint = pow(max(dot(back, sunDir), 0.0), mix(900.0, 260.0, clamp(far / 90.0, 0.0, 1.0)));
        vec3 c = mix(body, mirrored, shine) + sunLight * glint * 9.0 * sun * (1.0 - gloom);
        float shore = 1.0 - smoothstep(0.0, 0.16, vDeep + (dayNoise(p * 1.7 + clock * 0.2) - 0.5) * 0.12);
        float lace = dayNoise(p * 2.3 + clock * vec2(0.4, 1.0)) * 0.5 + dayNoise(p * 6.1 - clock * 0.9) * 0.3 + dayNoise(p * 15.0 + clock) * 0.2;
        float foam = smoothstep(0.62, 0.95, lace + white * 0.62) * step(0.01, white) + shore * 0.25 * smoothstep(0.4, 0.7, lace);
        c = mix(c, vec3(0.75) * (sunLight * sun * 0.7 + skyUp), clamp(foam, 0.0, 0.95));
        float solid = 1.0 - exp(-max(vDeep, 0.0) * 1.5 / max(look.y, 0.25));
        gl_FragColor = vec4(throughAir(c, vSpot), clamp(max(solid, shine) + foam, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var hj=45,gj={concrete:3,brick:1.7,stone:2.6,planks:1.9,roof:1.6,orange:2.6,white:2.6,blue:2.6,green:2.6};function _j(e,t,n){let r,i=t===`rock`||t===`redrock`;if(e.kind===`box`){let a=e=>i?Math.min(Math.max(Math.round(e*3),5),16):1;r=new m3(e.half.x*2,e.half.y*2,e.half.z*2,a(e.half.x),a(e.half.y),a(e.half.z)),i&&function(e,t,n){let r=e.getAttribute(`position`),i=n()*50,a=Math.min(t.x,t.y,t.z),o=Math.min(a*.2,.32);for(let e=0;e<r.count;e++){let[n,s,c]=[r.getX(e),r.getY(e),r.getZ(e)],l=[t.x-Math.abs(n),t.y-Math.abs(s),t.z-Math.abs(c)].sort((e,t)=>e-t),u=Math.max(1-l[1]/(a*.55),0)**2*.55+Math.max(1-l[2]/(a*.6),0)**2*.5,d=(e,t)=>O(n*t+s*t*.61+80,i+e)+O(c*t-s*t*.7+80,i+e+1),f=Math.abs(d(3,.55)),p=Math.min(1.25*o,o*(u*1.5+.5*Math.min(Math.max(.5+d(7,1.3),0),1.5)+.7*Math.max(.25-f,0)*4)),m=Math.hypot(n/t.x,s/t.y,c/t.z)||1,h=(e,t)=>e-Math.min(p,t*.5)*(e/t)/m;r.setXYZ(e,h(n,t.x),h(s,t.y),h(c,t.z))}e.deleteAttribute(`normal`);let s=gO(e.clone().deleteAttribute(`uv`),.001);s.computeVertexNormals();let[c,l,u]=[s.getAttribute(`position`),s.getAttribute(`normal`),new Map],d=(e,t)=>`${e.getX(t).toFixed(2)},${e.getY(t).toFixed(2)},${e.getZ(t).toFixed(2)}`;for(let e=0;e<c.count;e++)u.set(d(c,e),[l.getX(e),l.getY(e),l.getZ(e)]);e.setAttribute(`normal`,new J(Array.from({length:r.count},(e,t)=>u.get(d(r,t))??[0,1,0]).flat(),3)),s.dispose()}(r,e.half,n),t!==`pad`&&function(e,t){let[n,r,i]=[e.getAttribute(`position`),e.getAttribute(`normal`),e.getAttribute(`uv`)];for(let e=0;e<i.count;e++){let[a,o,s]=[n.getX(e),n.getY(e),n.getZ(e)];Math.abs(r.getX(e))>.5?i.setXY(e,s/t,o/t):Math.abs(r.getY(e))>.5?i.setXY(e,a/t,s/t):i.setXY(e,a/t,o/t)}}(r,gj[t]??2)}else if(e.kind===`hoop`)r=new e8(e.radius,e.tube,10,56);else if(e.kind===`sphere`)r=t===`grass`?new Eb(e.radius,72,40,0,Math.PI*2,0,.75):ok.has(t)?lk(e.radius,n):new Eb(e.radius,40,28);else{let a=Math.max(e.bottom,e.top);if(r=new _3(e.top,e.bottom,e.halfHeight*2,a>1?i||ok.has(t)?14:32:10,i?5:1),i){let t=r.getAttribute(`uv`);for(let n=0;n<t.count;n++)t.setXY(n,t.getX(n)*Math.max(Math.round(6.3*a/9),1),t.getY(n)*e.halfHeight/4.5);{let e=r,t=a*1.4,i=e.getAttribute(`position`),o=n()*50,s=Math.min(.2,t*.09);for(let e=0;e<i.count;e++){let[t,n,r]=[i.getX(e),i.getY(e),i.getZ(e)],a=e=>s*1.6*O(t*.9+n*.53+r*.71+e*17+90,o+e);i.setXYZ(e,t+a(0),n+a(1),r+a(2))}}}}e.kind!==`sphere`&&r.applyQuaternion(new b_(e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w)),r.translate(e.center.x,e.center.y,e.center.z);let a=r.getAttribute(`position`),o=t===`grass`?1:.86+n()*.2,s=t===`leaves`?.85+n()*.45:1,c=new Float32Array(a.count*3);for(let e=0;e<a.count;e++)c.set([o*s,o,o],e*3);return r.setAttribute(`color`,new sy(c,3)),r.index?r.toNonIndexed():r}var vj={lie:{half:272,cell:2,height:na,bare:oa},surface:e=>e.y<.6&&Math.hypot(e.x-Ti.x,e.z-Ti.z)<Ti.radius?`water`:e.y<na(e.x,e.z)+.35&&oa(e.x,e.z)<.5?`grass`:`dust`,build:({day:e})=>{let t=new pj(new K(Ti.x,1.2,Ti.z),34);return{things:[],water:[function(e,t){let n=new Tb(.01,Ti.radius,64,12).rotateX(-Math.PI/2),r=n.getAttribute(`position`);n.setAttribute(`deep`,new J(Array.from({length:r.count},(e,t)=>Math.min((Ti.radius-Math.hypot(r.getX(t),r.getZ(t)))*.45,2.2)),1));let i=new Y(n,mj(e,t));return i.position.set(Ti.x,.03,Ti.z),i.renderOrder=2,i}(e,t)],mirror:t}}},yj=262,bj={low:1500,medium:4200,high:7e3},xj=class{near=.03;far=2600;outdoors=!0;light={sky:`#c4dcf2`,ground:`#6d6a45`,ambient:.2,sun:`#fff0d8`,strength:4.7,from:gk,props:.9};scene=new ev;drone=function(){let e=new y0,t=new t4({colorWrite:!1,depthWrite:!1}),n=(n,r,i,a,o=0)=>{let s=new Y(n,t);s.position.set(r,i,a),s.rotation.y=o,s.castShadow=!0,e.add(s)};n(new m3(.05,.06,.16),0,0,0);for(let e of[Math.PI/4,-Math.PI/4])n(new m3(.03,.01,.23),0,0,0,e);for(let e of[-.08,.08])for(let t of[-.08,.08])n(new _3(.0635,.0635,.006,16),e,.02,t);return e}();ready=!1;stale=!1;trouble=null;day=null;land=null;flora=null;grass=null;mirror=null;water=[];wetness=new Tk(yj);rain=new lA(this.wetness);weather=`dry`;quality=`medium`;surveyed=!1;country;constructor(e,t=vj){this.country=t,this.scene.add(this.drone,this.rain.group),this.load(e)}load(e){(cj??=sj().catch(e=>{throw cj=null,e})).then(t=>{this.fill(t,e),this.ready=this.stale=!0}).catch(e=>{this.trouble=e instanceof Error?e.message:String(e),console.error(e)})}fill(e,t){let{scene:n,country:r,wetness:i}=this,a=this.day=new bk(e.skies);n.add(a.sun,a.sun.target,a.sky);let o=_D(),s=e.surfaces,c=e=>fj(s.container,{color:e,metalness:.1,roughness:.75},1,.165),l=e=>new u8({vertexColors:!0,color:e,roughness:.42,metalness:.1}),u=dj(e,0),d={concrete:fj(s.concrete,{color:`#e6ddce`},.6,.24),brick:fj(s.brick,{color:new q(2.6,2.35,2.15)}),planks:fj(s.planks,{color:new q(1.6,1.6,1.6)}),steel:new u8({vertexColors:!0,color:`#8b9092`,roughness:.42,metalness:.75}),roof:fj(s.tiles,{color:`#c9b4a8`}),orange:c(`#c2530f`),white:c(`#c9c7bf`),blue:c(`#1f5688`),green:c(`#2f6a3c`),bark:fj(s.bark),leaves:new u8({vertexColors:!0,color:`#3b4f1a`,roughness:.9}),pine:new u8({vertexColors:!0,color:`#2c3d1c`,roughness:.9}),rock:u,redrock:dj(e,1),stone:fj(s.stone,{color:`#7d766a`},.9,.085),yellow:l(`#d29a10`),red:l(`#a81a12`),pad:new u8({vertexColors:!0,map:o.pad,roughness:.7})},f={orange:l(`#d9560c`),white:l(`#d8d6cf`),blue:l(`#1f5688`),green:l(`#2f6a3c`)},p={concrete:1,brick:.7,stone:.7,planks:.5,pad:.6};for(let[e,t]of[[d,``],[f,` thin`]])for(let[n,r]of Object.entries(e))i.soak(r,`${n}${t}`,p[n]??.15,gj[n]??2,a.uniforms);let m=({shape:e})=>e.kind!==`box`||Math.min(e.half.x,e.half.y,e.half.z)<.035||Math.max(e.half.x,e.half.y,e.half.z)<.7,h=t.flatMap(e=>e.plant&&e.plant!==`part`?[e.plant]:[]),g=this.land=new CA(r.lie,h),_=E(11),v=[],y=(e,t=!0)=>{e.castShadow=t,e.receiveShadow=!0,e.layers.enable(1),v.push(e)},b=t.filter(e=>!e.plant&&e.look!==`grass`);for(let[e,t]of[[b.filter(e=>!(e.look in f&&m(e))),d],[b.filter(e=>e.look in f&&m(e)),{...d,...f}]]){let{shared:n,rest:r}=fk(e);for(let e of n)y(pk(e,t[e.look],_));let i=new Map;for(let{shape:e,look:t}of r){let n=i.get(t)??[];n.push(_j(e,t,_)),i.set(t,n)}for(let[e,n]of i){y(new Y(fO(n),t[e]),e!==`pad`);for(let e of n)e.dispose()}}for(let e of fk(t.filter(e=>e.plant)).shared){let t=pk(e,d.leaves,_);t.layers.set(1),n.add(t)}let x=i.soak(function(e,t){return uj(new u8({roughness:1}),e,`
        float far = length(p - cameraPosition);
        float big = gNoise(p.xz * 0.021) * 0.6 + gNoise(p.xz * 0.067 + 9.0) * 0.4;
        float mid = gNoise(p.xz * 0.31) * 0.65 + gNoise(p.xz * 1.3 + 4.0) * 0.35;
        float ragged = (gNoise(p.xz * 0.9) - 0.5) * 0.5 + (gNoise(p.xz * 4.1) - 0.5) * 0.3;
        float cliff = smoothstep(0.83, 0.7, out_.y + ragged * 0.16);
        float beach = smoothstep(shore + 0.5, shore, p.y + ragged * 0.7) * (1.0 - vKind.y);
        float bare = smoothstep(0.4, 0.62, vKind.x + ragged * 0.55);
        float woods = smoothstep(0.3, 0.75, vKind.z + ragged * 0.5);
        float left = 1.0;
        float soaked = smoothstep(shore + 0.15, shore - 0.75, p.y + ragged * 0.4); // the water line
        if (cliff > 0.0) rock(sum, p, dx, dy, out_, vKind.y, cliff);
        left -= cliff;
        float w = beach * left; lay(sum, 4.0, p, dx, dy, 2.6, w, 0); left -= w;
        w = bare * left; 
        if (w > 0.004) {
          Layers dirt = Layers(vec3(0.0), vec3(0.0), 0.0, 0.0);
          lay(dirt, 3.0, p, dx, dy, 3.1, w * (1.0 - vKind.y), 0); lay(dirt, 6.0, p, dx, dy, 3.4, w * vKind.y, 0);
          dirt.c *= mix(vec3(0.6, 0.57, 0.52), vec3(1.0, 0.66, 0.46), vKind.y) * (0.75 + 0.5 * mid);
          sum.c += dirt.c; sum.lean += dirt.lean; sum.rough += dirt.rough; sum.all += dirt.all; left -= w;
        }
        if (left > 0.004) {
          Layers turf = Layers(vec3(0.0), vec3(0.0), 0.0, 0.0);
          float swap = smoothstep(0.35, 0.65, mid);
          lay(turf, 2.0, p, dx, dy, 3.3, left * (1.0 - swap), 0);
          lay(turf, 0.0, p + 7.0, dx, dy, 4.7, left * swap, 0);
          // Turf in every state from lush to straw, and needles and old leaves under the trees
          float light = dot(turf.c, vec3(0.3, 0.6, 0.1)) / left;
          vec3 lush = mix(vec3(0.36, 0.56, 0.11), vec3(0.86, 0.78, 0.3), smoothstep(0.25, 0.75, big * 0.6 + mid * 0.4));
          vec3 lawn = mix(turf.c / left * vec3(0.5, 0.62, 0.38), light * lush, 0.72);
          vec3 floor_ = turf.c / left * vec3(0.5, 0.4, 0.3);
          // Canopies that are only painted on, for woods too far away to have trees
          float canopy = gNoise(p.xz * 0.16) * 0.6 + gNoise(p.xz * 0.37) * 0.4;
          vec3 roof_ = mix(vec3(0.028, 0.045, 0.014), vec3(0.075, 0.1, 0.03), canopy);
          floor_ = mix(floor_, roof_, smoothstep(300.0, 560.0, far));
          sum.c += mix(lawn, floor_, woods) * left;
          sum.lean += turf.lean * 0.8; sum.rough += turf.rough; sum.all += left;
        }
        sum.c *= mix(1.0, 0.45, soaked); sum.rough *= mix(1.0, 0.25, soaked);`,`vKind = kind; vOut = normal;`,{shore:{value:t}})}(e,r.lie.shore??-99),`ground`,.5,2,a.uniforms);y(new Y(g.ground,x));let S=new Y(g.beyond,x);S.receiveShadow=S.castShadow=!0,v.push(S);let C=r.build?.({photos:e,textures:o,day:a,wetness:i,land:g});this.mirror=C?.mirror??null,this.water=C?.water??[],this.flora=new _A(e,a,[...h,...r.soft?.()??function(e,t,n,r,i){let a=E(58),o=[],s=(n,r,s,c)=>{for(let l=0,u=0;l<n&&u<n*30;u++){let[n,u]=[(a()-.5)*2*t,(a()-.5)*2*t],[d,f]=e.growthAt(n,u);d<.7||f<s*(.4+a())||i(n,u)||(o.push({kind:r[Math.floor(a()*r.length)],x:n,z:u,y:e.heightAt(n,u)-.04,turn:a()*360,size:c()}),l++)}};return s(n,[`shrubA`,`shrubB`],.12,()=>.7+a()*.8),s(r,[`fern`],.35,()=>.9+a()*.9),o}(g,235,170,420,(e,t)=>Math.hypot(e,t+45)<62)],g.farWoods(bj.high)),this.grass=new yA(e,a,g,i),n.add(...v,...C?.things??[],...this.water,this.flora.group,this.grass.mesh);let{shadow:w}=a.sun,{camera:T}=w;T.left=T.bottom=-45,T.right=T.top=hj,T.near=1,T.far=260,w.bias=-4e-4,w.normalBias=.05,a.sun.castShadow=!0,this.setQuality(this.quality)}setQuality(e){if(this.quality=e,!this.day)return;let t=e===`high`?4096:e===`medium`?2048:1024,{shadow:n}=this.day.sun;n.mapSize.x!==t&&(n.mapSize.set(t,t),n.map?.dispose(),n.map=null),this.flora.setQuality(e),this.grass.setQuality(e),this.rain.setQuality(e)}get brightness(){return this.weather===`rain`?.5:1}prepare(e,t){let n=this.weather!==t||this.stale;if(this.weather=t,!this.day)return this.scene.environment??=new u1;if(!n)return this.scene.environment;if(this.stale=!1,!this.surveyed){this.surveyed=!0,this.wetness.survey(e,this.scene);let t=e=>{let t=!1;return e.traverse(e=>{t||=e.layers.isEnabled(2)}),t};this.day.castAll(e,this.scene.children.filter(e=>!(e instanceof yx)&&e!==this.drone&&e!==this.rain.group&&e!==this.day.sky&&e!==this.grass.mesh&&!t(e)),yj)}let r=+(t===`rain`),{uniforms:i}=this.wetness;return i.wet.value=t===`dry`?0:1,i.rain.value=r,this.rain.group.visible=r===1,Object.assign(this.light,r?{ambient:0,strength:.25,props:.5}:{ambient:.2,strength:4.7,props:.9}),this.scene.environment=this.day.set(e,t),this.scene.environmentIntensity=1,this.mirror?.take(e,this.scene,[...this.water,this.drone,this.rain.group,this.grass.mesh],e=>{this.follow(e),this.flora.update(e)}),this.scene.environment}surface(e){let t=this.country.surface?.(e)??(e.y<.35?`grass`:`dust`);return t===`water`||this.weather===`dry`?t:`wet`}stir(e,t,n,r=0){if(this.rain.group.visible&&this.rain.update(e,t,n),!this.land)return;let i=new K(t.x,t.y,t.z);this.flora.update(i),this.grass.update(i,t.y-this.land.heightAt(t.x,t.z),r)}animate(e){this.wetness.uniforms.wetClock.value=e%1e3,this.day&&(this.day.uniforms.clock.value=e%1e3),this.country.animate?.(e)}follow(e){if(!this.day)return;this.day.sky.position.set(e.x,e.y,e.z);let{sun:t}=this.day,n=t.target.position.set(Math.round(e.x/2)*2,Math.round(this.land.heightAt(e.x,e.z)),Math.round(e.z/2)*2);t.position.copy(n).addScaledVector(gk,130)}},Sj=new q(.8,.88,.9),Cj=class{cells=new Map;corners;constructor(e){this.corners=e}add(e,t){t.computeBoundingBox();let n=t.boundingBox.clone().expandByScalar(this.corners[this.corners.length-1]);for(let t=Math.floor(n.min.x);t<=n.max.x;t++)for(let r=Math.floor(n.min.z);r<=n.max.z;r++){let i=`${t},${r}`,a=this.cells.get(i);a?a.push({piece:e,box:n}):this.cells.set(i,[{piece:e,box:n}])}}openness(e,t){let n=1;for(let r of this.corners){let i=A(e.x+t.x*r,e.y+t.y*r,e.z+t.z*r),a=r;for(let{piece:e,box:t}of this.cells.get(`${Math.floor(i.x)},${Math.floor(i.z)}`)??[])i.x<t.min.x||i.x>t.max.x||i.y<t.min.y||i.y>t.max.y||i.z<t.min.z||i.z>t.max.z||(a=Math.min(a,ie(e.shape,i)));n*=.45+.55*Math.max(a/r,0)}return n}};function wj({shape:e,look:t},n){let r;if(e.kind===`box`){let[i,a,o]=[e.half.x*2,e.half.y*2,e.half.z*2],s=e=>Math.min(Math.max(Math.ceil(e/n),1),150);if(r=new m3(i,a,o,s(i),s(a),s(o)),t!==`pad`){let[n,s,c]=[r.getAttribute(`position`),r.getAttribute(`normal`),r.getAttribute(`uv`)],l=t===`wood`&&a>i&&a>o,u=t===`wood`&&o>i&&o>=a;for(let t=0;t<c.count;t++){let[r,i,a]=[n.getX(t)+e.center.x,n.getY(t)+e.center.y,n.getZ(t)+e.center.z],[o,d]=Math.abs(s.getX(t))>.5?[a,i]:Math.abs(s.getY(t))>.5?[r,a]:[r,i];l||u&&Math.abs(s.getY(t))>.5?c.setXY(t,d,o):c.setXY(t,o,d)}}}else if(e.kind===`cone`)r=new _3(e.top,e.bottom,e.halfHeight*2,e.bottom>.05?24:10,Math.ceil(e.halfHeight*2/n));else if(e.kind===`hoop`)r=new e8(e.radius,e.tube,8,48);else{let t=e.radius<n/2.5;r=new Eb(e.radius,t?10:20,t?7:14)}return vO(r,e)}var Tj={wood:1,boards:1.9,tile:1.6,fabric:.35,plain:.8,grass:6},Ej=class{scene=new ev;drone=new v0;near=.012;far=160;light={sky:`#fff6e6`,ground:`#a08a70`,ambient:1.5,sun:`#fff0d8`,strength:1.3,from:new K(-.4,1,.5),props:.8};brightness=.8;dome=function(){let e=new c8({side:1,depthWrite:!1,fog:!1,uniforms:{haze:{value:new q(`#cfd9dc`)},zenith:{value:new q(.13,.33,.66)},gloom:{value:0},sun:{value:gk},lamp:{value:0}},vertexShader:`
      varying vec3 dir;
      void main() {
        dir = position;
        gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.99999;
      }`,fragmentShader:`
      varying vec3 dir;
      uniform vec3 haze, zenith, sun;
      uniform float gloom, lamp;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float value(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 d = normalize(dir);
        float up = max(d.y, 0.0);
        vec3 c = mix(haze, zenith, 1.0 - exp(-up * 3.2));
        float s = max(dot(d, sun), 0.0);
        float bright = 1.0 - gloom;
        c += vec3(1.0, 0.75, 0.45) * (pow(s, 8.0) * mix(0.18, 0.5, lamp) + pow(s, 60.0) * 2.5 * lamp + (pow(s, 600.0) * 3.0 + pow(s, 6000.0) * 14.0) * (1.0 - lamp)) * bright;
        vec2 p = d.xz / (up + 0.12) * 1.3;
        float n = value(p) * 0.5 + value(p * 2.1) * 0.27 + value(p * 4.3) * 0.15 + value(p * 8.7) * 0.08;
        float cloud = smoothstep(0.52 - 0.3 * gloom, 0.78, n) * smoothstep(0.02, 0.22, up);
        // Clouds near the sun are far brighter than white, which only an HDR picture can hold
        c = mix(c, mix(vec3(1.0, 0.97, 0.93) * (1.0 + pow(s, 6.0) * 1.6), vec3(0.4, 0.43, 0.46), gloom), cloud * 0.75);
        if (lamp > 0.5) c = mix(c, vec3(0.2, 0.19, 0.1) * mix(1.0, 0.55, gloom), smoothstep(0.02, -0.06, d.y));
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Y(new Eb(10,32,24),e);return t.frustumCulled=!1,t.renderOrder=1,t}();interior;glossy=[];around=null;glow;constructor(e,t){this.interior=t,this.glow=e.some(e=>e.look===`led`)?new CO(e):null;let n=new Cj(t.corners),r=[...e.filter(e=>e.look!==`led`),...t.outside].map(e=>({piece:e,g:wj(e,t.grain)}));for(let{piece:e,g:t}of r)e.look!==`glass`&&e.look!==`grass`&&n.add(e,t);let i=new Map;for(let{piece:e,g:a}of r){this.shade(a,e,t,n);let{lacquer:r,steel:o}=e.look===`grass`||e.look===`led`?{lacquer:0,steel:0}:t.shine(e),s=r>0||o>0;if(s){let e=a.getAttribute(`position`).count;a.setAttribute(`shine`,new sy(new Float32Array(Array.from({length:e*2},(e,t)=>t%2?o:r)),2))}let c=e.look===`glass`&&e.paint===`#dfeef2`?`window`:s?`${e.look} shiny`:e.look,l=a.index?a.toNonIndexed():a;i.set(c,[...i.get(c)??[],l])}let a=_D(),o={wood:pD(512,21,(e,t,n)=>{e.fillStyle=mD(232),e.fillRect(0,0,t,t);for(let r=0;r<260;r++){let r=n()*t,i=3*Math.floor(n()*3);e.strokeStyle=mD(n()<.6?150:255,.05+n()*.12),e.lineWidth=.6+n()*2.4,e.beginPath();for(let n=0;n<=t;n+=16)e.lineTo(n,r+Math.sin(n/t*Math.PI*2)*i);e.stroke()}}),boards:pD(1024,22,(e,t,n)=>{let r=t/14;for(let i=0;i<14;i++){let a=n()*t;for(let o=0;o<2;o++){let s=(a+o*t/2)%t,c=205+n()*45;for(let n of[s,s-t])e.fillStyle=mD(c),e.fillRect(n,i*r,t/2,r),e.fillStyle=mD(70,.55),e.fillRect(n,i*r,2,r)}for(let a=0;a<24;a++)e.fillStyle=mD(n()<.7?90:255,.05+n()*.09),e.fillRect(0,i*r+n()*r,t,1+n()*2);e.fillStyle=mD(60,.6),e.fillRect(0,i*r,t,2)}}),tile:pD(512,23,(e,t,n)=>{let r=t/4;e.fillStyle=mD(165),e.fillRect(0,0,t,t);for(let t=0;t<16;t++)e.fillStyle=mD(232+n()*18),e.fillRect(t%4*r+2,Math.floor(t/4)*r+2,r-4,r-4);hD(e,t,n,2500,.05)}),fabric:pD(256,24,(e,t,n)=>{e.fillStyle=mD(228),e.fillRect(0,0,t,t),hD(e,t,n,14e3,.16,2)}),plain:pD(256,25,(e,t,n)=>{e.fillStyle=mD(248),e.fillRect(0,0,t,t),hD(e,t,n,3e3,.035,2)}),grass:a.grass,pad:a.pad};for(let[e,t]of i){let[n,r]=e.split(` `),i=o[n]??null,a=e===`lamp`||e===`screen`?new t4({vertexColors:!0}):r?eM(i):tM(new f8({vertexColors:!0,map:i}));a instanceof d8&&this.glossy.push(a),(e===`window`||n===`glass`)&&(a.transparent=!0,a.opacity=e===`window`?.1:.8,a.depthWrite=!1),a.shadowSide=0;let s=new Y(fO(t),a);s.castShadow=e!==`window`&&e!==`grass`&&e!==`lamp`,s.receiveShadow=e!==`window`,this.scene.add(s);for(let e of t)e.dispose()}let s=new u5(`#ffe6bf`,t.sun);s.position.copy(gk).multiplyScalar(t.reach+16),s.castShadow=!0;let c=s.shadow.camera;c.left=c.bottom=-t.reach,c.right=c.top=t.reach,c.near=1,c.far=2*t.reach+32,s.shadow.mapSize.set(4096,4096),s.shadow.bias=-3e-4,s.shadow.normalBias=.012,s.shadow.autoUpdate=!1,s.shadow.needsUpdate=!0,this.scene.add(s,s.target,this.dome),this.glow&&this.scene.add(this.glow.tubes,this.glow.halo),t.line&&this.scene.add(wO(t.line,`#1590c8`,.022))}shade(e,t,n,r){let[i,a,o]=[e.getAttribute(`position`),e.getAttribute(`normal`),e.getAttribute(`uv`)],s=new q(t.paint??`#ffffff`);t.look===`lamp`&&s.multiplyScalar(1.6);let c=Tj[t.look],l=new Float32Array(i.count*3),u=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let d=A(i.getX(e),i.getY(e),i.getZ(e)),f=A(a.getX(e),a.getY(e),a.getZ(e)),p=A(d.x+f.x*.04,d.y+f.y*.04,d.z+f.z*.04),m=n.lamps(p),{r:h,g,b:_}=m?n.bounce:Sj;if(m)for(let{at:e,color:t,power:r,soft:i}of m){let[a,o,s]=[e.x-d.x,e.y-d.y,e.z-d.z],c=a*a+o*o+s*s+i;if(r/c<.004||n.blocked?.(e,p))continue;let l=(a*f.x+o*f.y+s*f.z)/Math.sqrt(c),u=r*Math.max(l*.75+.25,0)/c;h+=t.r*u,g+=t.g*u,_+=t.b*u}let v=t.look===`grass`?1:r.openness(d,f);u.set([h*v,g*v,_*v],e*3),l.set([s.r,s.g,s.b],e*3),c&&t.shape.kind===`box`&&o.setXY(e,o.getX(e)/c,o.getY(e)/c)}e.setAttribute(`color`,new sy(l,3)),e.setAttribute(`soft`,new sy(u,3))}setQuality(){}prepare(e){if(this.around)return this.around;let{eye:t}=this.interior;this.around=TO(e,this.scene,new K(t.x,t.y,t.z),this.far);for(let e of this.glossy)e.envMap=this.around,e.needsUpdate=!0;return this.around}follow(e){this.dome.position.set(e.x,e.y,e.z)}animate(e,t,n){this.glow?.animate(e,t,n)}};function eM(e){let t=tM(new d8({vertexColors:!0,map:e,roughness:.3,clearcoat:1,clearcoatRoughness:.1})),n=t.onBeforeCompile;return t.customProgramCacheKey=()=>`lacquered`,t.onBeforeCompile=(e,r)=>{n.call(t,e,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 shine;
varying vec2 vShine;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vShine = shine;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vShine;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = vShine.y;`).replace(`diffuseColor.rgb * vSoft;`,`diffuseColor.rgb * vSoft * (1.0 - 0.6 * vShine.y);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat *= vShine.x;
material.clearcoatF0 = vec3(0.09); // a well polished house`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
        irradiance = vec3(0.0); // the soft light is painted on already
        float lightHere = min(dot(vSoft, vec3(0.4)), 1.2);
        radiance *= lightHere * vShine.y;
        clearcoatRadiance *= lightHere;`)},t}function tM(e){return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 soft;
varying vec3 vSoft;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSoft = soft;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSoft;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vSoft;`)},e}var nM=new q(`#dcebff`),rM=(e,t,n)=>t>=e.x0&&t<=e.x1&&n>=e.z0&&n<=e.z1,iM=(e,t,n,r,i,a,o,s)=>({look:e,paint:t,shape:{kind:`box`,center:A(a,o+r/2,s),rotation:yt,half:A(n/2,r/2,i/2)}});function aM(e,t){for(let[n,r,i]of t){e.push({look:`wood`,paint:`#6b523d`,shape:{kind:`cone`,center:A(n,1.2*i,r),rotation:yt,bottom:.2*i,top:.14*i,halfHeight:1.5*i}});for(let[t,a,o,s]of[[0,3.7,0,1.4],[.9,3.1,.3,1],[-.9,3.2,-.2,1.1],[.1,3,.8,1]])e.push({look:`fabric`,paint:`#5c7f3c`,shape:{kind:`sphere`,center:A(n+t*i,a*i,r+o*i),radius:s*i}})}}var oM={lacquer:0,steel:0},sM=`#c9a14a`;function cM({look:e,paint:t,shape:n}){return e===`tile`?{lacquer:.8,steel:0}:e===`boards`?{lacquer:.5,steel:0}:e===`glass`?{lacquer:1,steel:0}:e===`wood`?{lacquer:.3,steel:0}:e===`plain`?t===`#b9bec3`||t===sM||t===`#8f9498`?{lacquer:0,steel:.85}:n.kind===`box`&&Math.max(n.half.x,n.half.y,n.half.z)>1.3?oM:{lacquer:.65,steel:0}:oM}var lM=.8,uM=.0185,dM=.12,fM=.94,pM=2,mM=class e{scale=1;time=0;count=0;bad=0;settling=!1;before=0;from=1;tries=0;done=!1;feed(e){if(this.done||e<=0||e>.15||(this.time+=e,this.count++,this.time<lM))return!1;let t=this.time/this.count;return this.time=this.count=0,this.settling?(this.settling=!1,!1):t<=uM?(this.bad=this.tries=0,!1):++this.bad<2?!1:(this.tries&&t<this.before*fM&&(this.tries=0),this.tries||(this.before=t,this.from=this.scale),this.tries>=pM?(this.done=!0,this.scale=this.from,!0):this.scale-dM<.639999?(this.done=!0,!1):(this.tries++,this.scale-=dM,this.bad=0,this.settling=!0,!0))}reset(){Object.assign(this,new e)}},hM=6,gM=`varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,_M=class{bend=0;real=!0;small=new p1(256,160,{type:mm,depthBuffer:!1,generateMipmaps:!0,minFilter:om});halo=new p1(256,160,{type:mm,depthBuffer:!1});meter=[0,1].map(()=>new p1(1,1,{type:mm,depthBuffer:!1,minFilter:tm,magFilter:tm}));fresh=!1;shrink;spread;read;glass;sheet;scene=new ev;camera=new c5(-1,1,1,-1,0,1);constructor(){let e=(e,t)=>new c8({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:gM,fragmentShader:t});this.shrink=e({picture:{value:null}},`
      varying vec2 at;
      uniform sampler2D picture;
      void main() {
        vec3 sum = vec3(0.0);
        for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) sum += min(texture2D(picture, at + (vec2(x, y) - 1.5) / vec2(1024.0, 640.0)).rgb, vec3(24.0));
        gl_FragColor = vec4(sum / 16.0, 1.0);
      }`),this.spread=e({small:{value:this.small.texture}},`
      varying vec2 at;
      uniform sampler2D small;
      void main() {
        vec3 glow = vec3(0.0);
        for (int i = 1; i <= 5; i++) {
          float l = float(i);
          vec2 d = exp2(l) / vec2(512.0, 320.0);
          glow += (textureLod(small, at + d, l).rgb + textureLod(small, at - d, l).rgb + textureLod(small, at + vec2(d.x, -d.y), l).rgb + textureLod(small, at + vec2(-d.x, d.y), l).rgb) * 0.05;
        }
        gl_FragColor = vec4(glow, 1.0);
      }`),this.read=e({small:{value:this.small.texture},was:{value:null},share:{value:1}},`
      uniform sampler2D small, was;
      uniform float share;
      void main() {
        // The middle and the lower half of the picture count for more, and one bright spot for little
        float sum = 0.0;
        for (int y = 0; y < 4; y++) for (int x = 0; x < 6; x++) {
          vec3 c = textureLod(small, (vec2(x, y) + 0.5) / vec2(6.0, 4.0) * vec2(1.0, 0.85), 5.0).rgb;
          sum += log2(clamp(dot(c, vec3(0.25, 0.65, 0.1)), 0.004, 2.0));
        }
        float now = sum / 24.0;
        gl_FragColor = vec4(mix(texture2D(was, vec2(0.5)).r, now, share), 0.0, 0.0, 1.0);
      }`),this.glass=e({picture:{value:null},halo:{value:this.halo.texture},meter:{value:null},size:{value:new G(1,1)},spread:{value:new G(1,1)},curve:{value:0},corner:{value:1},real:{value:1},meters:{value:0},time:{value:0}},`
      varying vec2 at;
      uniform sampler2D picture, halo, meter;
      uniform vec2 size, spread; // spread: tangent of half the angle seen each way
      uniform float curve, corner, real, meters, time;
      float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      /** Where on the flat picture this spot of the bent one comes from */
      vec2 bent(vec2 p) {
        if (curve <= 0.001) return p * 0.5 + 0.5;
        float s = 1.0 - 0.5 * curve;
        float full = length(spread);
        float r = length(p * vec2(spread.x / spread.y, 1.0)) / (full / spread.y); // 0..1 out to the corner
        float way = tan(atan(r * tan(corner * s)) / s) / full;
        return p * (r > 1e-4 ? way / r : tan(corner * s) / s / full) * 0.5 + 0.5;
      }
      vec3 look(vec2 p) { return texture2D(picture, clamp(p, 0.0, 1.0)).rgb; }
      void main() {
        vec2 p = at * 2.0 - 1.0;
        vec2 q = bent(p);
        vec3 c;
        if (real > 0.5) {
          vec2 part = (q - 0.5) * 0.0012 * (1.0 + curve * 0.5 * dot(p, p)), r = q - part, b = q + part; // colours part a little towards the edge
          c = vec3(look(r).r, look(q).g, look(b).b);
          vec2 e = 1.1 / size;
          vec3 round = (look(q + vec2(e.x, 0.0)) + look(q - vec2(e.x, 0.0)) + look(q + vec2(0.0, e.y)) + look(q - vec2(0.0, e.y))) * 0.25;
          // Sharpening acts on what the eye would see, so bright edges do not run away
          vec3 a = c / (1.0 + c), m = round / (1.0 + round);
          a = clamp(a + (a - m) * 0.45, 0.0, 0.995);
          c = a / (1.0 - a);
          c = mix(c, texture2D(halo, q).rgb, 0.035);
          if (meters > 0.5) c *= clamp(exp2((-2.35 - texture2D(meter, vec2(0.5)).r) * 0.55), 0.55, 2.1);
          c *= 1.0 - 0.34 * pow(length(p) / 1.414, 2.6);
        } else c = look(q);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #ifdef TONE_MAPPING
          if (real > 0.5) {
            vec3 s = clamp(gl_FragColor.rgb, 0.0, 1.0);
            float g = dot(s, vec3(0.3, 0.59, 0.11));
            s = mix(vec3(g), s, 1.02);
            s = mix(s, s * s * (3.0 - 2.0 * s), 0.3) - 0.008;
            float n = hash(gl_FragCoord.xy + fract(time * 7.13) * 317.0) + hash(gl_FragCoord.xy * 1.3 + fract(time * 3.7) * 211.0) - 1.0;
            s += n * mix(0.022, 0.008, g);
            gl_FragColor.rgb = s;
          }
        #endif
      }`),this.sheet=new Y(new wb(2,2),this.glass),this.sheet.frustumCulled=!1,this.scene.add(this.sheet)}fov(e,t){if(this.bend<=0)return e;let n=Math.hypot(t,1),r=Math.atan(Math.tan(e*Math.PI/360)*n)+hM*this.bend*Math.PI/180;return Math.atan(Math.tan(Math.min(r,1.36))/n)*360/Math.PI}forget(){this.fresh=!1}pass(e,t,n){this.sheet.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}draw(e,t,n,r,i,a,o,s){let c=this.glass.uniforms;this.real&&(this.shrink.uniforms.picture.value=t,this.pass(e,this.shrink,this.small),this.pass(e,this.spread,this.halo),o&&(this.meter.reverse(),this.read.uniforms.was.value=this.meter[1].texture,this.read.uniforms.share.value=this.fresh?1-Math.exp(-a*3.2):1,this.pass(e,this.read,this.meter[0]),this.fresh=!0));let l=Math.tan(n.fov*Math.PI/360);c.picture.value=t,c.meter.value=this.meter[0].texture,c.size.value.copy(r),c.spread.value.set(l*n.aspect,l),c.curve.value=this.bend,c.corner.value=Math.atan(l*Math.hypot(n.aspect,1)),c.real.value=+!!this.real,c.meters.value=+!!o,c.time.value=i%100,this.pass(e,this.glass,s)}},vM={low:1,medium:1.5,high:2},yM={low:9,medium:22,high:36},bM=1.15,xM=.75,SM=.02,CM=class{renderer;camera=new a5(95,1,.03,1200);world;airframe=new oD;showAirframe=!0;tilt=new b_;blur=0;target=new p1(1,1,{type:mm,samples:4,depthTexture:new d3(1,1,pm)});smeared=new p1(1,1,{type:mm,depthBuffer:!1});ducts=new p1(1,1,{type:mm,samples:4});over;motion=new sO(this.target.texture,this.target.depthTexture);clean=new p1(1,1,{type:mm,depthBuffer:!1});lens=new _M;weather=`dry`;feed;analog=function(e){return new c8({depthTest:!1,uniforms:{picture:{value:e},amount:{value:0},time:{value:0},tall:{value:1e3}},vertexShader:`varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      varying vec2 at;
      uniform sampler2D picture;
      uniform float amount, time, tall; // tall: pixels from top to bottom
      const float LINES = 480.0;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * 0.1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      // As it would look on a screen, since that is what the camera sends
      vec3 seen(vec2 p) {
        return linearToOutputTexel(vec4(toneMapping(texture2D(picture, vec2(fract(p.x), p.y)).rgb), 1.0)).rgb;
      }
      float bright(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
      void main() {
        float n = amount;
        float frame = floor(time * 30.0);
        float y = at.y;

        // Picture sync goes for a second at a time, and it rolls
        float spell = step(1.0 - max(n - 0.62, 0.0) * 1.3, hash(vec2(floor(time * 1.4), 9.0)));
        y = y + spell * fract(time * 1.4);
        float bar = spell * step(1.0, y) * (1.0 - smoothstep(0.03, 0.045, y - 1.0));
        y = fract(y);
        float line = floor(y * LINES);

        // Line sync: a shiver on every line, and tears that lean over and recover further down
        float slip = (hash(vec2(line, frame)) - 0.5) * (0.0008 + 0.012 * n * n);
        float beat = floor(time * 14.0);
        for (int i = 0; i < 4; i++) {
          vec2 key = vec2(beat, float(i) * 7.0 + 3.0);
          float on = step(hash(key), (n - 0.16) * 0.75);
          float below = hash(key + 11.0) * 1.15 - y;
          float size = (hash(key + 23.0) - 0.5) * (0.06 + 0.34 * n);
          slip += on * size * step(0.0, below) * exp(-below * mix(60.0, 9.0, hash(key + 31.0)));
        }
        vec2 p = vec2(at.x + slip, (line + 0.5) / LINES);

        // Brightness is a little soft with ringing at the edges. Colour is far softer, and arrives late
        float dx = 1.0 / 620.0;
        vec3 here = seen(p);
        float mid = bright(here);
        float side = bright(seen(p - vec2(dx, 0.0))) + bright(seen(p + vec2(dx, 0.0)));
        float wide = bright(seen(p - vec2(dx * 3.0, 0.0))) + bright(seen(p + vec2(dx * 3.0, 0.0)));
        float luma = mid * 0.5 + side * 0.25;
        luma += (luma - wide * 0.5) * 0.45;
        vec2 colour = vec2(0.0);
        for (int i = 0; i < 5; i++) {
          vec3 c = seen(p + vec2((float(i) - 2.8) * 0.0042, 0.0));
          colour += (c.br - bright(c)) * 0.2;
        }

        // Weak colour drops to black and white in patches, and its hue wanders
        float patches = hash(vec2(floor(y * 7.0 + hash(vec2(beat, 5.0)) * 7.0), floor(time * 8.0)));
        colour *= 1.12 * (1.0 - smoothstep(0.7, 0.95, n)) * step((n - 0.3) * 1.2, patches);
        float turn = (hash(vec2(floor(line / 6.0), frame)) - 0.5) * 2.4 * n * n;
        colour = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * colour;
        vec2 blot = vec2(floor(at.x * 110.0), floor(line / 2.0));
        colour += (vec2(hash(blot + frame), hash(blot - frame - 50.0)) - 0.5) * (0.035 + 0.42 * n * n) * (1.0 - 0.85 * smoothstep(0.6, 0.85, n));

        // Small sensor: lifted blacks, harder contrast, darker corners
        luma = 0.035 + 0.96 * mix(luma, smoothstep(0.0, 1.0, luma), 0.35);
        vec2 off = at - 0.5;
        luma *= 1.0 - 0.55 * dot(off, off);

        // Grain, then snow
        vec2 dot_ = vec2(floor(at.x * 640.0), line);
        float grain = hash(dot_ + vec2(frame * 13.0, frame * 7.0));
        luma += (grain - 0.5) * (0.07 + 0.55 * n);
        luma = mix(luma, grain * grain * 0.9, smoothstep(0.55, 1.0, n) * 0.85);

        // Sparkles: short dashes, black or white, that start hard and trail off to the right
        float cells = at.x * 16.0 + hash(vec2(line, frame + 80.0)) * 16.0;
        vec2 cell = vec2(floor(cells) + frame * 3.0, line);
        float spark = step(1.0 - 0.42 * n * n - 0.012 * smoothstep(0.03, 0.2, n), hash(cell));
        float trail = exp(-fract(cells) * mix(5.0, 22.0, hash(cell + 9.0)));
        luma += spark * trail * (hash(cell + 40.0) > 0.4 ? 0.95 : -0.8);
        colour *= 1.0 - spark * trail;

        // Lines, where there are pixels enough to show them
        luma *= 1.0 - 0.1 * smoothstep(1300.0, 1900.0, tall) * (0.5 - 0.5 * cos(at.y * LINES * 6.28318));
        luma *= 1.0 - bar;
        colour *= 1.0 - bar;
        vec3 c = vec3(luma + colour.y, luma - 0.194 * colour.x - 0.509 * colour.y, luma + colour.x);
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }`})}(this.target.texture);sheet;feedScene=new ev;flatCamera=new c5(-1,1,1,-1,0,1);quality=`medium`;size=new G;ease=new mM;cold=!0;constructor(e,t){this.world=t,this.renderer=new eE({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.feed=new c8({depthTest:!1,uniforms:{picture:{value:this.target.texture},amount:{value:0},time:{value:0}},vertexShader:`varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        varying vec2 at;
        uniform sampler2D picture;
        uniform float amount, time;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          float frame = floor(time * 30.0);
          // Lines slip sideways in bands, and the whole picture rolls when it is nearly gone
          float band = hash(vec2(floor(at.y * mix(14.0, 46.0, hash(vec2(frame, 1.0)))), frame));
          float line = hash(vec2(floor(at.y * 260.0), frame));
          float slip = step(1.0 - amount * 0.8, band) * (band - 0.5) * 0.35 * amount + (line - 0.5) * 0.03 * amount;
          float roll = amount > 0.65 ? (amount - 0.65) * 0.5 * hash(vec2(frame, 7.0)) : 0.0;
          vec2 p = vec2(fract(at.x + slip), fract(at.y + roll));
          float split = 0.006 * amount;
          vec3 c = vec3(texture2D(picture, p + vec2(split, 0.0)).r, texture2D(picture, p).g, texture2D(picture, p - vec2(split, 0.0)).b);
          c = mix(c, vec3(dot(c, vec3(0.3, 0.6, 0.1))), min(amount * 1.1, 0.9));
          float snow = hash(vec2(floor(at.x * 420.0), floor(at.y * 260.0)) + frame * 1.7);
          float torn = step(1.0 - amount * 0.55, hash(vec2(floor(at.y * 60.0), frame + 3.0)));
          c = mix(c, vec3(snow * 0.8), clamp(amount * amount * 0.75 + torn * amount * 0.5, 0.0, 0.96));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.over=new c8({depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{picture:{value:this.ducts.texture}},vertexShader:`varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`varying vec2 at; uniform sampler2D picture; void main() { gl_FragColor = texture2D(picture, at); }`}),this.sheet=new Y(new wb(2,2),this.feed),this.feedScene.add(this.sheet),window.addEventListener(`resize`,()=>this.resize()),this.resize()}setLens(e,t){(this.lens.bend!==e||this.lens.real!==t)&&(this.lens.bend=e,this.lens.real=t,this.resize())}enter(e){this.world=e,this.motion.forget(),this.lens.forget(),this.ease.reset(),e.setQuality(this.quality),this.setWeather(this.weather),this.resize()}setWeather(e){this.weather=e;let t=this.world.prepare(this.renderer,e);this.airframe.lightWith(this.world.light,t),this.cold=!0}setQuality(e){e!==this.quality&&this.ease.reset(),this.quality=e,this.world.setQuality(e),this.resize()}aim(e,t,n,r=!1){let{position:i,rotation:a}=e;if(this.camera.position.set(i.x,i.y,i.z),this.tilt.setFromAxisAngle(new K(1,0,0),y_.degToRad(t)),this.camera.quaternion.set(a.x,a.y,a.z,a.w),this.world.drone.position.copy(this.camera.position),this.world.drone.quaternion.copy(this.camera.quaternion),r){let e=dt(a);this.camera.quaternion.setFromAxisAngle(new K(0,1,0),Math.atan2(-e.x,-e.z))}this.camera.quaternion.multiply(this.tilt);let o=this.lens.fov(n,this.camera.aspect);this.camera.fov!==o&&(this.camera.fov=o,this.camera.updateProjectionMatrix()),this.world.follow(i)}draw(e,t,n=!1,r=0){this.world.stale&&this.setWeather(this.weather),this.ease.feed(r)&&this.resize();let{renderer:i,world:a}=this;if(a.ready===!1){i.setRenderTarget(null),i.clear();return}let o=e>=.02||n,s=this.blur>0&&r>0;s||this.motion.forget(),i.setRenderTarget(this.target),i.render(a.scene,this.camera),this.cold&&this.warm(t),s&&this.motion.draw(i,a.scene,this.camera,this.blur*SM,r,this.smeared),this.ownDrone(s);let c=(s?this.smeared:this.target).texture;if(this.lens.draw(i,c,this.camera,this.size,t,r,a.outdoors===!0,o?this.clean:null),!o)return;i.setRenderTarget(null);let l=n?this.analog:this.feed;this.sheet.material=l,l.uniforms.picture.value=this.clean.texture,l.uniforms.amount.value=e,l.uniforms.time.value=t%100,i.render(this.feedScene,this.flatCamera)}ownDrone(e){if(!this.showAirframe)return;let{renderer:t}=this,n=e&&this.airframe.solid;if(n){let e=t.getClearAlpha();t.setRenderTarget(this.ducts),t.setClearAlpha(0),t.clear(),t.setClearAlpha(e)}this.airframe.draw(t,this.world.drone.quaternion,this.tilt,this.camera.fov,this.camera.aspect),n&&(t.setRenderTarget(this.smeared),t.autoClear=!1,this.sheet.material=this.over,t.render(this.feedScene,this.flatCamera),t.autoClear=!0)}warm(e){let{renderer:t,world:n,camera:r}=this;this.cold=!1,this.motion.draw(t,n.scene,r,0,0,this.smeared),this.motion.forget(),this.ownDrone(!0),this.lens.draw(t,this.smeared.texture,r,this.size,e,0,n.outdoors===!0,this.clean),this.lens.forget(),t.setRenderTarget(null);for(let e of[this.feed,this.analog])this.sheet.material=e,e.uniforms.picture.value=this.clean.texture,t.render(this.feedScene,this.flatCamera)}resize(){let[e,t]=[Math.max(window.innerWidth,1),Math.max(window.innerHeight,1)];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,vM[this.quality])),this.renderer.setSize(e,t,!1);let n=this.renderer.getDrawingBufferSize(new G);this.clean.setSize(n.x,n.y);let r=this.size.copy(n).multiplyScalar(this.lens.bend>0&&this.quality===`high`&&window.devicePixelRatio<2?bM:1).multiplyScalar(this.ease.scale).round();this.target.setSize(r.x,r.y),this.smeared.setSize(r.x,r.y),this.ducts.setSize(Math.round(r.x*xM),Math.round(r.y*xM)),this.motion.setSize(r.x,r.y,yM[this.quality]),this.analog.uniforms.tall.value=n.y,this.camera.aspect=e/t,this.camera.near=this.world.near,this.camera.far=this.world.far,this.camera.updateProjectionMatrix()}},wM=`system-ui, -apple-system, "Segoe UI", sans-serif`;function TM(e,t,n,r,i){let a=document.createElement(`canvas`);[a.width,a.height]=[n,r],i(a.getContext(`2d`));let o=new u3(a);o.colorSpace=bg,o.anisotropy=8;let s=new Y(new wb(e,t),new f8({map:o}));return s.receiveShadow=!0,s}var EM=class{root=new y0;fill=new t4({color:`#35e06a`,transparent:!0,opacity:.2,side:2,depthWrite:!1,fog:!1});solid=new t4({color:`#35e06a`,transparent:!0,opacity:.75,depthWrite:!1,fog:!1});disc=new Y(new g3(1,48),this.fill);sheet=new Y(new wb(1,1),this.fill);arrows=[0,1,2].map(()=>new Y(new v3(.28,.7,16).rotateX(Math.PI/2),this.solid));constructor(){this.root.add(this.disc,this.sheet,...this.arrows);for(let e of this.root.children)e.renderOrder=6}update(e){let t=tu.step?.target;if(this.root.visible=t!==void 0,!t)return;let{center:n,forward:r,radius:i,size:a}=t;this.root.position.set(n.x,n.y,n.z),this.root.quaternion.setFromUnitVectors(new K(0,0,1),new K(r.x,r.y,r.z)),r.z<-.99&&this.root.quaternion.set(0,1,0,0),this.disc.visible=!a,this.sheet.visible=a!==void 0,this.disc.scale.setScalar(i),a&&this.sheet.scale.set(a[0],a[1],1),this.fill.opacity=.17+.05*Math.sin(e*5);let o=Math.min(Math.max(a?Math.min(...a)/3:i/1.6,.35),1.5);this.arrows.forEach((t,n)=>{let r=(e*.7+n/3)%1*2-1;t.position.z=r*1.7*o,t.scale.setScalar(o*(1-Math.abs(r)**3))})}};function eN(e,t,n){let r=e.index?e.toNonIndexed():e,i=new q(t),a=r.getAttribute(`position`).count,o=e=>new sy(new Float32Array(Array.from({length:a},()=>e).flat()),3);return r.setAttribute(`color`,o([i.r,i.g,i.b])),r.setAttribute(`part`,o(n)),r.deleteAttribute(`uv`),r}var[tN,nN]=[`paint`,`stripe`],rN=[[`#c9241c`,`#f4f1ea`],[`#1c5fb8`,`#ffd23a`],[`#f2f0ea`,`#c9241c`],[`#f28a1c`,`#17181a`],[`#1f8a4c`,`#f4f1ea`],[`#e8c21e`,`#1c5fb8`],[`#2a2d33`,`#f28a1c`],[`#7a3bb0`,`#f4f1ea`]],iN=.33,aN=class{group=new y0;cars;bodies;wheels;constructor(e){this.cars=e;let t=function(){let e=new d8({vertexColors:!0,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.04,side:2});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 part, coat, stripe;
varying float vLacquer;`).replace(`#include <color_vertex>`,`#include <color_vertex>
vColor.rgb *= mix(mix(vec3(1.0), coat, part.x), stripe, part.y);
vLacquer = part.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vLacquer;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor *= vLacquer;
roughnessFactor = mix(0.8, roughnessFactor, vLacquer);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat *= vLacquer;`)},e}(),n=(e,n)=>{let r=8*n,i=e=>new x4(new Float32Array(Array.from({length:r},(t,r)=>new q(rN[Math.floor(r/n)%rN.length][e]).toArray()).flat()),3);e.setAttribute(`coat`,i(0)),e.setAttribute(`stripe`,i(1)),e.setAttribute(`instanceWas`,new x4(new Float32Array(r*16),16).setUsage(Eg));let a=new n3(e,t,r);return a.instanceMatrix.setUsage(Eg),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.group.add(a),a};this.bodies=n(function(){let e=[],t=(t,n)=>{let r=n===tN||n===nN;e.push(eN(t,r?`#ffffff`:n,[+(n===tN),+(n===nN),r||n===`#14181c`?1:0]))},n=(e,n,r)=>{let i=new bb(new g6(e.map(([e,t])=>new G(e,t))),{depth:n-.14,bevelSize:.07,bevelThickness:.07,bevelOffset:-.07,bevelSegments:2});i.translate(0,0,-n/2+.07),i.rotateY(-Math.PI/2),i.computeVertexNormals(),t(i,r)},r=(e,n,r,i,a,o,s,c=0)=>t(new m3(n,r,i).rotateX(c).translate(a,o,s),e);n([[-2.25,.2],[-2.25,.5],[-1.95,.64],[-.9,.84],[1.3,.9],[2.15,.88],[2.25,.7],[2.2,.24]],1.92,tN),n([[-.95,.78],[-.3,1.2],[.75,1.21],[1.55,.82]],1.42,`#14181c`),r(tN,1.24,.05,1.05,0,1.215,.22),r(nN,.5,.012,1.06,0,1.245,.22),r(nN,.5,.012,1.2,0,.765,-1.45,-.185),r(`#17181a`,2,.07,.5,0,.17,-2.12);for(let e of[-1,1])r(`#17181a`,.07,.12,2,e*.96,.22,0),r(`#fff6d8`,.42,.12,.06,e*.66,.53,-2.235),r(`#ff2a1c`,.46,.09,.05,e*.64,.7,2.245),r(`#17181a`,.04,.4,.2,e*.6,1.05,2),r(nN,.02,.34,.6,e*.965,.55,.15);return r(`#17181a`,1.86,.04,.36,0,1.27,2.05,.12),fO(e)}(),1),this.wheels=n(fO([eN(new _3(iN,iN,.28,20),`#141416`,[0,0,0]),eN(new _3(.2,.2,.3,5),`#b9bdc2`,[0,0,1])]).rotateZ(Math.PI/2),4),aO(this.group)}update(){for(let e of[this.bodies,this.wheels]){let t=e.geometry.getAttribute(`instanceWas`);t.array.set(e.instanceMatrix.array),t.needsUpdate=e.instanceMatrix.needsUpdate=!0}let[e,t,n]=[new g1,new g1,new K(1,1,1)];for(let r=0;r<8;r++){let{position:i,rotation:a,rolled:o}=this.cars.pose(r,this.cars.time-this.cars.lag*this.cars.pace);e.compose(new K(i.x,i.y,i.z),new b_(a.x,a.y,a.z,a.w),n),this.bodies.setMatrixAt(r,e),[[-.86,-1.4],[-.86,1.38],[.86,-1.4],[.86,1.38]].forEach(([n,i],a)=>{this.wheels.setMatrixAt(r*4+a,t.makeRotationX(-o/iN).setPosition(n,iN,i).premultiply(e))})}}},[oN,sN,cN,lN,uN,dN]=[`#c98b45`,`#ecd3a4`,`#9a622b`,`#1d1715`,`#e0787c`,`#c62f2b`],fN=.4,pN=new Map,mN=e=>{let t=pN.get(e);return t||pN.set(e,t=function(e){let t=new f8({color:e});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vUp;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vUp;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(0.34, 0.29, 0.24), vec3(0.95, 0.9, 0.82), vUp * 0.5 + 0.5);`)},t}(e)),t};function hN(e,t,n,r,i,a,o,s){let c=new Y(new Eb(1,22,16),mN(t));return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function gN(e,t,n,r,i=0,a=0,o=0){let s=new y0;s.position.set(i,a,o);let c=new Y(new h3(n,r,6,12),mN(t));return c.position.y=-r/2,s.add(c),e.add(s),s}var _N=class{root=new y0;dog=new y0;trunk=new y0;head=new y0;neck;jaw=new y0;tongue;ears=[];tail;legs=[];shade;at=new K;to=new K;constructor(e){let{trunk:t,head:n,jaw:r}=this,i=new Y(new h3(.118,.3,10,22),mN(oN));i.rotation.x=Math.PI/2,i.position.set(0,.45,.02),t.add(i),hN(t,oN,0,.44,-.18,.135,.155,.15),hN(t,sN,0,.4,-.235,.09,.12,.1),hN(t,oN,0,.44,.22,.12,.13,.13),this.neck=new Y(new h3(.075,1,6,16),mN(oN)),hN(n,oN,0,.035,0,.085,.08,.09),hN(n,oN,0,.055,-.045,.062,.05,.055),hN(n,sN,0,.015,-.115,.043,.034,.085),hN(n,lN,0,.036,-.196,.018,.014,.014);for(let e of[-1,1]){hN(n,`#fbf7ee`,e*.042,.072,-.082,.0145,.0155,.012),hN(n,lN,e*.0425,.072,-.0895,.0105,.0115,.008),hN(n,`#ffffff`,e*.0405,.0765,-.0965,.003,.003,.002),hN(n,cN,e*.041,.097,-.079,.018,.0055,.01).rotation.z=-e*.25;let t=new y0;t.position.set(e*.07,.085,.01),hN(t,cN,e*.012,-.05,0,.018,.066,.042),n.add(t),this.ears.push(t),hN(n,`#fffdf5`,e*.021,-.008,-.172,.0045,.013,.0045)}r.position.set(0,0,-.03),hN(r,sN,0,-.022,-.075,.032,.013,.07),this.tongue=hN(r,uN,0,-.012,-.1,.02,.006,.06),n.add(r);for(let[e,n,r,i]of[[-.075,-.2,!0,0],[.075,-.2,!0,.12],[-.075,.22,!1,.5],[.075,.22,!1,.62]]){let a=gN(t,oN,r?.042:.055,.17,e,fN,n),o=gN(a,oN,.03,.15000000000000002,0,-.2,0),s=hN(o,sN,0,-.17,-.02,.036,.026,.052);this.legs.push({hip:a,knee:o,paw:s,front:r,phase:i})}this.tail=gN(t,oN,.026,.2,0,.5,.32),hN(this.tail,sN,0,-.24,0,.034,.07,.034),this.dog.add(t),this.dog.traverse(e=>e.receiveShadow=!0);let a=new t4({color:`#000000`,transparent:!0,depthWrite:!1,opacity:.45});a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vAt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = uv * 2.0 - 1.0;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vAt;`).replace(`#include <opaque_fragment>`,`diffuseColor.a *= pow(max(1.0 - length(vAt), 0.0), 1.3);
#include <opaque_fragment>`)},this.shade=new Y(new wb(.62,1.05).rotateX(-Math.PI/2),a);let o=new Y(new e8(.079,.012,8,24),mN(dN));o.name=`collar`,this.neck.add(o),o.rotation.x=Math.PI/2;let s=new y0,c=new Y(new e8(.4,.085,12,36),mN(`#5b6f86`));c.rotation.x=Math.PI/2,c.position.y=.05;let l=hN(s,`#d8cbb4`,0,.03,0,.38,.035,.38);l.receiveShadow=c.receiveShadow=!0,s.add(c),s.position.set(e.x,0,e.z),this.root.add(this.dog,this.neck,n,this.shade,s)}update(e,t,n,r){let{at:i,yaw:a,pitch:o,neck:s,mouth:c,stride:l,pace:u,crouch:d}=e,{dog:f,trunk:p,head:m}=this;f.position.set(i.x,i.y,i.z),f.rotation.set(0,a,0),p.position.set(0,fN-.13*d,0),p.rotation.x=o;for(let e of p.children)e.userData.y??=e.position.y;for(let e of p.children)e.position.y=e.userData.y-fN;let[h,g]=[this.at.set(s.x,s.y,s.z),this.to.set(c.x,c.y,c.z)],_=.3*Math.sin(o),v=g.clone().sub(h).normalize();m.position.copy(g).addScaledVector(v,-.17),m.lookAt(m.position.x-v.x,m.position.y-v.y,m.position.z-v.z);let y=new K(0,.08,-.2).applyEuler(p.rotation).add(p.position).applyEuler(f.rotation).add(f.position),b=m.position.clone().addScaledVector(v,-.03).clone().sub(y),x=Math.max(b.length(),.05);this.neck.position.copy(y).addScaledVector(b,.5),this.neck.quaternion.setFromUnitVectors(new K(0,1,0),b.divideScalar(x)),this.neck.scale.set(1,x,1);let S=this.neck.getObjectByName(`collar`);S.scale.set(1,1,1/x),S.position.y=.12;let C=Math.min(u/2.5,1),w=l/.85*Math.PI*2;p.position.y+=.025*C*Math.sin(+w)+.004*Math.sin(r*9)*(1-C);let T=t===`leap`;for(let{hip:e,knee:t,paw:n,front:r,phase:i}of this.legs){let a=w+i*Math.PI*2,s=.75*C*Math.sin(a),c=.9*C*Math.max(Math.cos(a),0),l=d*.85,u=T?r?.9:-.8:s+(r?l*.8:l),f=T?r?-1.1:.4:r?-c-l*1.7:-c-l*1.9;e.rotation.x+=(u-o*(T?.3:1)-e.rotation.x)*.5,t.rotation.x+=(f-t.rotation.x)*.5,n.rotation.x=T?0:-(e.rotation.x+t.rotation.x+o)}let E=t===`caught`?16:t===`wait`?9:12;this.tail.rotation.set(2.35+.15*Math.sin(r*3),0,.55*Math.sin(r*E),`ZXY`),this.ears.forEach((e,n)=>{let i=n?1:-1,a=.35*C*Math.sin(+w+1)+(T?.7:0)+(t===`caught`?.6*Math.abs(Math.sin(r*24)):0);e.rotation.z=i*(.15+Math.max(a,0)),e.rotation.x=C*.35});let D=t===`caught`?.32:T?.6:t===`crouch`?.05:.22+.07*Math.sin(r*11);this.jaw.rotation.x=-D,this.tongue.scale.z=t===`chase`||t===`wait`?.066:.04,this.tongue.visible=t!==`crouch`,this.shade.position.set(i.x,n+.016,i.z),this.shade.rotation.y=a,this.shade.material.opacity=.5/(1+2.5*Math.max(i.y+_-n,0))}},vN=e=>document.getElementById(e),Z=_f(ar(mf)),yN={field:e=>new xj(e),park:function(e){let t=new EM;return new xj(e,{lie:{half:272,cell:2,height:()=>0,bare:nu},build:()=>({things:[...function(){let e=eu.map(e=>{let{colour:t}=il[e.level],n=eu.filter(t=>t.level===e.level).indexOf(e)+1,r=TM(cl.width,cl.height,1056,600,r=>{r.fillStyle=`#f5f2ea`,r.fillRect(0,0,1056,600),r.fillStyle=t,r.fillRect(0,0,1056,170),r.fillStyle=e.level===`Medium`?`#1b1b1b`:`#ffffff`,r.textBaseline=`middle`,r.font=`800 92px ${wM}`,r.fillText(`${n}. ${e.name}`,40,90,976),r.fillStyle=`#23282b`,r.font=`600 56px ${wM}`,function(e,t,n){let r=[``];for(let i of t.split(` `)){let t=`${r[r.length-1]} ${i}`.trim();e.measureText(t).width>n&&r[r.length-1]?r.push(i):r[r.length-1]=t}return r}(r,e.how,976).forEach((e,t)=>r.fillText(e,40,226+t*68,976))}),i=cl.turn*Math.PI/180;return r.position.set(e.center.x+cl.x+Math.sin(i)*.05,cl.y,e.center.z+cl.z+Math.cos(i)*.05),r.rotation.y=i,r});for(let t of bc){let{x:n,colour:r}=il[t],i=eu.find(e=>e.level===t).pad.position.z+8,a=TM(12,1.7,1024,145,e=>{e.fillStyle=r,e.fillRect(0,0,1024,145),e.fillStyle=t===`Medium`?`#1b1b1b`:`#ffffff`,e.font=`800 118px ${wM}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t.toUpperCase(),512,78)});a.position.set(n,7.2,i+.22),e.push(a)}return e}(),t.root]}),animate:e=>t.update(e)})},wild:function(e){let t=dc(),n=new aN(pc());return new xj(e,{lie:{half:t.half,cell:t.cell,shore:.7,height:(e,n)=>t.heightAt(e,n),bare:mc,red:(e,t,n)=>e>40&&t<-84&&n>2?Math.min((e-40)/30,(-84-t)/16,1):0},surface:e=>{let n=t.heightAt(e.x,e.z);return n<t.water&&e.y<t.water+.6?`water`:e.y>n+.4||mc(e.x,e.z,n)>.4?`dust`:`grass`},build:({photos:e,day:r,wetness:i})=>{let a=new pj(new K(-70,7,88),95),o=function(e,t){let{count:n,cell:r,half:i,heights:a,water:o}=e,[s,c]=[[],[]],l=(e,t)=>{s.push(e*r-i,o,t*r-i),c.push(o-a[t*n+e])};for(let e=0;e<n-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t;if(!(Math.min(a[r],a[r+1],a[r+n],a[r+n+1])>=o))for(let[n,r]of[[0,0],[0,1],[1,0],[1,1],[1,0],[0,1]])l(t+n,e+r)}let[u,d]=[Ts.top+.5,Ts.wide/2];for(let e=0;e<tc.length-1;e++){let[[t,n],[r,i]]=[tc[e],tc[e+1]],a=e=>{let[t,n]=[tc[Math.max(e-1,0)],tc[Math.min(e+1,tc.length-1)]],r=Math.hypot(n[0]-t[0],n[1]-t[1]);return[-(n[1]-t[1])/r*d,(n[0]-t[0])/r*d]},[[o,l],[f,p]]=[a(e),a(e+1)],m=[[t+o,n+l],[t-o,n-l],[r+f,i+p],[r-f,i-p]];for(let e of[0,2,1,3,1,2])s.push(m[e][0],u,m[e][1]),c.push(.8)}let f=new Cy;f.setAttribute(`position`,new J(s,3)),f.setAttribute(`deep`,new J(c,1));let p=new Y(f,t);return p.renderOrder=2,p}(t,mj(r,a,`
        // White water under the falls, and where the river runs over stones
        float under = 1.0 - smoothstep(3.0, 13.0, length((at.xz - vec2(${Ts.x.toFixed(1)}, ${(Ts.lip+4).toFixed(1)})) * vec2(0.8, 1.0)));
        return under * step(at.y, 5.0);`));return{things:[function(e,t,n,r){let i=new y0,a=e.points.length*e.step,o=(t,n,r,i)=>{let[o,s,c]=[[],[],[]],l=Math.round(a);for(let u=0;u<l;u++){let[d,f]=[u/l*a,(u+1)/l*a],p=i(u,e.spot(d).bend);if(!p)continue;let m=new q(p),h=[e.spot(d,t).at,e.spot(d,n).at,e.spot(f,t).at,e.spot(f,n).at],g=[[t,d],[n,d],[t,f],[n,f]];for(let e of[0,1,2,3,2,1])o.push(h[e].x,h[e].y+r,h[e].z),s.push(m.r,m.g,m.b),c.push(g[e][0]/4,g[e][1]/4)}let u=new Cy;return u.setAttribute(`position`,new J(o,3)),u.setAttribute(`color`,new J(s,3)),u.setAttribute(`uv`,new J(c,2)),u.setAttribute(`normal`,new J(o.map((e,t)=>+(t%3==1)),3)),u},{half:s,lift:c}=ss,l=(e,t)=>(e=>Math.abs(e)>.011)(t)?e%3<1.5?`#8f1a12`:`#c9c7c0`:null,u=(e,a,o)=>{let s={side:2,polygonOffset:!0,polygonOffsetFactor:-o,polygonOffsetUnits:-o},c=a?fj(r,s):new u8({vertexColors:!0,roughness:.75,...s}),l=c.onBeforeCompile;c.onBeforeCompile=(e,t)=>{l.call(c,e,t),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          ${a?`float x = vMapUv.x * 4.0; float line = exp(-pow((abs(x - 1.3 * sin(vMapUv.y * 0.11)) - 0.85) * 2.2, 2.0)); diffuseColor.rgb *= (1.0 - 0.42 * line) * mix(0.85, 1.2, dayNoise(vMapUv * vec2(1.0, 0.13) * 5.0));`:`diffuseColor.rgb *= mix(0.45, 1.0, smoothstep(0.2, 0.5, dayNoise(vWetAt.xz * 3.1) * 0.6 + dayNoise(vWetAt.xz * 11.0) * 0.4));`}
        }`)};let u=new Y(e,t.soak(c,a?`tarmac`:`lines`,.85,2,n.uniforms));u.receiveShadow=!0,i.add(u)};u(o(-s,s,c,()=>`#ffffff`),!0,1);let d=()=>`#c9c7c0`;return u(fO([o(-s,-s+.16,c+.01,d),o(s-.16,s,c+.01,d),o(-s-1.1,-s,c+.015,l),o(s,s+1.1,c+.015,l),...Array.from({length:11},(e,t)=>o(-s+t,-s+t+1,c+.012,e=>e<2?(e+t)%2?`#17181a`:`#f2f0ea`:null))]),!1,3),i}(ic(),i,r,e.surfaces.asphalt),n.group],water:[o,function(e){let t=Ts.top+.5,n=new wb(1,1,24,64),[r,i]=[n.getAttribute(`position`),n.getAttribute(`uv`)];for(let e=0;e<r.count;e++){let[n,a]=[i.getX(e)-.5,(1-i.getY(e))*t],o=.35*Math.sin(n*17)+.2*Math.sin(n*41+2);r.setXYZ(e,Ts.x+n*(Ts.wide+a*.05),t-a,Ts.lip+.1+(4.6+o)*Math.sqrt(a/t)+Math.cos(n*3)*.5),i.setXY(e,n*Ts.wide,a)}let a=new Y(n,new c8({transparent:!0,depthWrite:!1,side:2,uniforms:e.uniforms,vertexShader:`varying vec2 at; varying vec3 vSpot; void main() { at = uv; vSpot = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec2 at;
      varying vec3 vSpot;
      ${yk}
      void main() {
        // Water speeds up as it falls: it starts as a smooth sheet, tears into strands and ends as clouds of drops
        float fall = clamp(at.y / 40.0, 0.0, 1.0);
        float t = sqrt(at.y + 0.4) * 5.5 - clock * 6.0;
        float wander = (dayNoise(vec2(at.x * 0.8, t * 0.12)) - 0.5) * 1.6 * fall;
        float x = at.x + wander;
        float strand = dayNoise(vec2(x * 2.1, t * 0.35)) * 0.42 + dayNoise(vec2(x * 6.3, t * 0.9 + 7.0)) * 0.3 + dayNoise(vec2(x * 17.0, t * 2.2)) * 0.18 + dayNoise(vec2(x * 43.0, t * 5.5)) * 0.1;
        float pulse = dayNoise(vec2(x * 0.7 + 30.0, t * 0.5)); // it comes down in gulps
        float side = abs(at.x) / ${(Ts.wide/2).toFixed(1)};
        float a = smoothstep(0.3, 0.62, strand + (pulse - 0.5) * 0.35 * fall + 0.12 - smoothstep(0.6, 1.0, side) * 0.55);
        a = mix(a, 0.3 + 0.6 * a, 1.0 - fall) * (1.0 - smoothstep(0.86, 1.0, side + (strand - 0.5) * 0.5));
        float sun = farSun(vSpot + vec3(0.0, 0.0, 0.6));
        vec3 light = sunLight * sun * 0.62 + skyUp * 1.05;
        vec3 c = light * mix(vec3(0.24, 0.31, 0.3), vec3(0.86, 0.9, 0.92), smoothstep(0.32, 0.7, strand + 0.1 * fall));
        gl_FragColor = vec4(throughAir(c, vSpot), a * 0.94);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return a.renderOrder=4,a}(r),function(e){let[t,n]=[1500,44],r=new d5;r.setAttribute(`position`,new J([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let i=new Float32Array((t+n)*4);for(let e=0;e<i.length;e++)i[e]=e%4==3?+(e/4<n):Math.random();r.setAttribute(`seed`,new x4(i,4)),r.instanceCount=t+n;let a=new Y(r,new c8({transparent:!0,depthWrite:!1,uniforms:e.uniforms,vertexShader:`
      attribute vec4 seed;
      uniform float clock;
      varying vec2 corner;
      varying float seen, puff;
      varying vec3 vSpot;
      void main() {
        corner = position.xy;
        puff = seed.w;
        float life = mix(0.8 + seed.y * 0.9, 6.0 + seed.y * 4.0, puff);
        float turns = clock / life + seed.z * 9.0;
        float t = fract(turns);
        // Another place each time round
        vec2 dice = fract(seed.xy + fract(floor(turns) * vec2(0.7548777, 0.5698403)));
        float a = dice.x * 6.2832, out_ = sqrt(dice.y);
        vec3 base = vec3(${Ts.x.toFixed(1)}, 0.3, ${(Ts.lip+5).toFixed(1)});
        float age = t * life;
        vec3 flung = base + vec3((dice.x - 0.5) * ${Ts.wide.toFixed(1)}, 0.0, (dice.y - 0.5) * 3.0)
          + vec3(cos(a * 7.0) * 3.2, 4.0 + 5.0 * seed.z, 1.0 + sin(a * 5.0) * 3.5) * age - vec3(0.0, 4.9 * age * age, 0.0);
        vec3 drift = base + vec3(cos(a) * (3.0 + t * 6.0) * (0.5 + out_), t * (4.0 + seed.x * 5.0), sin(a) * (1.5 + t * 5.0));
        vSpot = mix(flung, drift, puff);
        float size = mix(0.02 + 0.035 * seed.x, 2.5 + t * 4.5, puff);
        vec4 v = viewMatrix * vec4(vSpot, 1.0);
        // Droplets stay at least a pixel wide; mist clears when you are in the middle of it
        float wide = max(size, -v.z * 0.0009 * (1.0 - puff));
        seen = mix(0.8 * (1.0 - t) * size / wide, 0.2 * sin(t * 3.14159) * smoothstep(0.5, 6.0, -v.z), puff) * step(0.0, vSpot.y);
        v.xy += corner * wide;
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      ${yk}
      varying vec2 corner;
      varying float seen, puff;
      varying vec3 vSpot;
      void main() {
        float r = length(corner);
        float a = seen * mix(smoothstep(1.0, 0.5, r), pow(max(1.0 - r, 0.0), 1.4) * 1.6, puff);
        if (a < 0.004) discard;
        gl_FragColor = vec4(throughAir(vec3(0.8) * (sunLight * 0.55 + skyUp), vSpot), a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return a.frustumCulled=!1,a.renderOrder=5,a}(r)],mirror:a}},animate:()=>n.update()})},hall:e=>new ak(e,cf),track:e=>new ak(e,md,fd),house:e=>new Ej(e,function(){let e=function(){let e=uu.map(e=>e.lamps.map(e=>({at:A(e.x,e.y-.1,e.z),color:new q(`#ffdcae`),power:.42,soft:.25})));for(let t of du){let n=(t.low+t.high)/2,r=t.wall===`west`?A(-ru.x+.1,n,t.at):A(t.at,n,(t.wall===`south`?1:-1)*(ru.z-.1));e[uu.findIndex(e=>rM(e,r.x,r.z))].push({at:r,color:nM,power:.4*t.wide*(t.high-t.low),soft:.25})}return e}();return{grain:.16,corners:[.07,.35],bounce:new q(.47,.445,.4),outside:function(){let e=[{look:`grass`,paint:`#ffffff`,shape:{kind:`box`,center:A(0,-.4,0),rotation:yt,half:A(45,.25,45)}},iM(`fabric`,`#cfc6b4`,9,.06,3.2,-6.5,-.16,9.3),iM(`fabric`,`#4c6e3a`,46,1.7,.9,0,-.15,19),iM(`fabric`,`#4c6e3a`,46,1.7,.9,0,-.15,-17),iM(`fabric`,`#456636`,.9,1.7,36,-21,-.15,1),iM(`fabric`,`#456636`,.9,1.7,36,21,-.15,1)];return aM(e,[[-13,21.5,1.3],[-2,22.5,1],[5.5,21,1.2],[14,22,1.4],[-24,-5,1.3],[-24.5,4,1],[-7,-20,1.2],[3,-20.5,1],[11,-20,1.3]]),e}(),sun:5.5,reach:14,line:Su,eye:A(1.5,1.5,5),shine:cM,lamps:t=>{let n=t.y>-.05&&t.y<ru.height+.05?uu.findIndex(e=>rM(e,t.x,t.z)):-1;return n<0?null:e[n]}}}()),gym:e=>new Ej(e,function(){let e=io.map(e=>({at:e.at,power:e.power,soft:e.soft,color:e.day?nM:new q(`#fff1dc`)}));return{grain:.4,corners:[.15,.8],bounce:new q(.34,.34,.335),blocked:(e,t)=>ro.some(n=>{if((e.y-n.y)*(t.y-n.y)>=0)return!1;let r=(n.y-e.y)/(t.y-e.y);return rM(n,e.x+(t.x-e.x)*r,e.z+(t.z-e.z)*r)}),outside:function(){let e=[{look:`grass`,paint:`#ffffff`,shape:{kind:`box`,center:A(0,-.4,0),rotation:yt,half:A(80,.25,80)}},iM(`plain`,`#6d6f71`,60,.06,16,0,-.16,25),iM(`fabric`,`#4c6e3a`,90,2,1.2,0,-.15,36),iM(`fabric`,`#456636`,1.2,2,60,-38,-.15,0)];for(let t=-9;t<=9;t++)e.push(iM(`plain`,`#f2f2ee`,.1,.01,5,t*2.7,-.1,28.5));return aM(e,[[-30,42,1.9],[-21,45,1.5],[-11,43,1.8],[-2,46,1.6],[8,42,2],[17,45,1.5],[27,43,1.8],[36,44,1.6],[-44,20,1.8],[-46,9,1.5],[-44,-3,1.9],[-45,-14,1.6]]),e}(),sun:4.5,reach:31,eye:A(0,5,0),shine:({look:e})=>e===`boards`||e===`glass`?{lacquer:e===`glass`?1:.4,steel:0}:oM,lamps:t=>Math.abs(t.x)<=Ca.x&&Math.abs(t.z)<=Ca.z&&t.y>-.05&&t.y<Ca.height+.05?e:null}}())},bN=new Map;function xN(e){let t=bN.get(e);if(!t){let n=lf[e].build(),r=lf[e];t={map:r,collision:new N(n.map(e=>e.shape),r.ground?.(),r.cars?.()),scenery:yN[e](n)},bN.set(e,t)}return t}var SN=new Map;function CN({map:e,collision:t,scenery:n}){if(!e.dog||Z.mode!==`dog`)return null;let r=SN.get(Z.map);if(!r){let i=e.build().map(e=>e.shape),a=function(e,t,n,r){return new _i(new ti(e,t,n),n,r)}(i,e.dog.half,e.dog,(e,n)=>t.solidBetween(e,n)>.004);r={dog:a,collision:new N(i,null,a),view:new _N(e.dog)},n.scene.add(r.view.root),aO(r.view.root),SN.set(Z.map,r)}return r}var Q=xN(Z.map),wN=CN(Q),TN=()=>wN?.collision??Q.collision,$=new r(gf(Z,Z.drone),Z.flight,TN(),Q.map.spawn,Q.map.bounds),EN=new CM(vN(`view`),Q.scenery),eP=new e,tP=new cr,nP=new ur(window),rP=new fr(tP,nP),iP=new dp(vN(`osd`)),aP=new fp(vN(`sticks`)),oP=vN(`nosignal`),sP=vN(`loading`),cP=oP.querySelector(`span`),lP=vN(`panels`),uP=`menu`,dP=null,fP=1/0,pP=!1,mP=!1,hP=-10,gP=60,_P=0;function vP(e){let{size:t}=Z.build[Z.drone];return`fpv.${e}.${Z.map}.${Z.drone}${t===pe[Z.drone].stock?``:`.${t}`}`}function yP(){let e=wN?[]:Q.map.gates,t=ar(vP(`best`));return new nO(e,typeof t==`number`&&t>0?t:null,function(e,t){if(typeof e!=`object`||!e)return null;let{time:n,splits:r,frames:i}=e,a=e=>Array.isArray(e)&&e.every(e=>typeof e==`number`&&Number.isFinite(e));if(typeof n!=`number`||!(n>0&&n<=CD)||!a(r)||!a(i)||r.length!==t||i.length%7||i.length/7<Math.floor(n/SD))return null;for(let e=0;e<i.length;e+=7)if(Math.hypot(...i.slice(e+3,e+7))<500)return null;return{time:n,splits:r,frames:i}}(ar(vP(`ghost`)),e.length))}var bP=yP(),xP=new dO,SP=()=>`fpv.dog.${Z.map}.${Z.drone}.${Z.dog}`,CP=null,wP=!1;function TP(){let e=ar(SP());CP=typeof e==`number`&&e>0?e:null,wP=!1,wN&&(wN.dog.level=Z.dog),wN?.dog.restart()}var EP=null,eF=()=>EP?.pad??Q.map.spawn,tF=new Set([ar(`fpv.tricks`)].flat().filter(e=>typeof e==`string`)),nF=()=>Q.map.school?.tricks.find(e=>!tF.has(e.id))??null;function rF(e){EP=e,$.enter(TN(),eF(),Q.map.bounds,$.config),Q.map.school&&Q.map.school.visit(eF().position)}var iF=new iA,aF=new Ct,oF=()=>Z.analog&&!$.config.camera;$.onCrash=()=>pP=!0,$.onImpact=e=>{eP.knock(e),Z.particles&&iF.burst($.state.position,e,Z.drone===`freestyle`)},$.onReset=()=>{pP&&(fP=0,iP.notify(gr(Z.messages,`back`),Z.messages.back.trim()?2:0,_P)),pP=!1,bP.restart(),wN?.dog.restart(),wP=!1,Q.map.school?.restart()};function sF(){$.config=gf(Z,Z.drone),$.throttleLimit=Z.throttleLimit[Z.drone],EN.showAirframe=Z.showProps,EN.blur=Z.blur,EN.setLens(Z.fisheye,Z.footage),EN.setWeather(Z.weather),iF.mesh.visible=Z.particles;let e=Q.map.cars?.();e&&(e.pace=Z.carSpeed),EN.setQuality(Z.quality),eP.setVolume(Z.volume),vf(Z)}var cF=new Sp(tP,()=>gF(null)),lF=V(`p`),uF={freestyle:`Fast and fully manual. Acro or Angle.`,whoop:`Tiny, ducted and happy to bounce off things. Acro or Angle.`,camera:`Flies like a Mavic or Mini: let go and it stops and holds its place.`};function dF(){bP=yP(),TP(),iF.clear(),fP=1/0,hP=-10,sF(),gF(`menu`)}function fF(){if($.config.camera)return[];let e=Z.drone,t=V(`p`,{className:`note`}),n=()=>{sF();let e=Math.round(rt($.config)/$.throttleLimit*100),n=Cn(tP.profile)&&tP.profile.throttleMode===`Full`;t.textContent=`Lower limit is slower and softer. 100% gravity is real; higher falls faster.${n?` Hovers at about ${e}% stick.`:``}`},r=()=>Math.round(it(gf(Z,e))*100),i=ap(`Throttle limit`,r(),100,5,`%`,()=>Math.round(Z.throttleLimit[e]*100),t=>{Z.throttleLimit[e]=t/100,n()}),[a,o]=uf,s=ap(`Gravity`,a*100,o*100,5,`%`,()=>Math.round(Z.gravity[e]*100),t=>{Z.gravity[e]=t/100;let n=i.querySelector(`input`);n.min=`${r()}`,n.dispatchEvent(new Event(`input`))});return n(),[i,s,t]}var pF=(()=>{var e=ar(yf),t=typeof e==`object`&&e?e:{};return{looks:Tf(t.looks).map(e=>({name:Ef(e),paint:_e(e.paint,Sf[0].paint)})),setups:Tf(t.setups).filter(e=>typeof e.drone==`string`&&Object.hasOwn(de,e.drone)).map(e=>{let t=e.drone;return{...ep(_f({build:{[t]:e},throttleLimit:{[t]:e.throttleLimit},gravity:{[t]:e.gravity},cameraTilt:e.cameraTilt,fov:e.fov,flight:{rates:e.rates}}),t,Ef(e)),...e.rates?{}:{rates:void 0}}})}})(),mF=null,hF=null;function gF(e){let t=uP;uP=e,iP.show(e===null),(mF||e===`bench`)&&((mF??=new xD(EN.renderer)).active=e===`bench`),e===`setup`&&cF.open();let n=e===`sticks`?function(e,t,n,r){let i=V(`div`,{className:`panel wide low`}),a=(n,r,i=1)=>{let[a,o]=_r[r];return ap(n,a*100,o*100,i,`%`,()=>Math.round(e[r]*100),n=>{e[r]=n/100,t()})},o=(n,r)=>{let i=V(`input`,{type:`checkbox`,checked:e[r]});return i.onchange=()=>{e[r]=i.checked,t()},V(`label`,{className:`field`},n,i)},s=(e,n,r,i)=>{let a=V(`select`,{className:`long`},...r.map(([e,t])=>V(`option`,{value:e},t)));return a.value=n,a.onchange=()=>{i(a.value),t()},V(`label`,{className:`field`},e,a)},c=(n,r)=>{let i=V(`input`,{type:`color`,value:e[r]});return i.oninput=()=>{e[r]=i.value,t()},V(`label`,{className:`swatch`},i,n)},l=()=>i.replaceChildren(V(`h1`,{},`Stick overlay`),V(`p`,{className:`note`},`Move your sticks to try it. They move by themselves when you leave them alone.`),V(`div`,{className:`pair`},V(`div`,{},o(`Show sticks`,`show`),a(`Size`,`size`),a(`Spread apart`,`spread`,5),a(`Height`,`lift`),s(`Shape`,e.shape,[[`square`,`Square`],[`round`,`Round`]],t=>e.shape=t),s(`Stick mode`,`${e.mode}`,[[`1`,`Mode 1: throttle on the right`],[`2`,`Mode 2: throttle on the left`],[`3`,`Mode 3: throttle and yaw right`],[`4`,`Mode 4: throttle and roll left`]],t=>e.mode=Number(t))),V(`div`,{},a(`Dot size`,`dot`),ap(`Trail`,0,_r.trail[1],.1,` s`,()=>Math.round(e.trail*10)/10,n=>{e.trail=n,t()}),a(`Strength`,`opacity`,5),a(`Dark behind`,`fill`,5),o(`Centre lines`,`cross`),V(`div`,{className:`swatches`},c(`Dot`,`dotColour`),c(`Frame`,`frameColour`)))),V(`div`,{className:`row`},ip(`Fly`,n,`main`),ip(`Back`,r),ip(`Back to defaults`,()=>{Object.assign(e,yr()),t(),l()})));return l(),i}(Z.sticks,sF,()=>gF(null),()=>gF(`menu`)):e===`menu`?function(){let e=$.config.camera!==null,t=V(`select`,{ariaLabel:`Drone`},...Object.entries(de).map(([e,t])=>V(`option`,{value:e},t.name)));t.value=Z.drone,t.onchange=()=>{Z.drone=t.value,$.fit(gf(Z,Z.drone)),dF()};let n=V(`select`,{ariaLabel:`Map`},...Object.entries(lf).map(([e,t])=>V(`option`,{value:e},t.name)));n.value=Z.map,n.onchange=()=>{Z.map=n.value,Q=xN(Z.map),wN=CN(Q),EP=nF(),Z.drone=Q.map.drone,$.enter(TN(),eF(),Q.map.bounds,gf(Z,Z.drone)),EN.enter(Q.scenery),dF()};let r=V(`select`,{ariaLabel:`Ghost`},...[[`best`,`My best lap`],[`last`,`My last lap`],[`off`,`Off`]].map(([e,t])=>V(`option`,{value:e},t)));r.value=Z.ghost,r.onchange=()=>{Z.ghost=r.value,sF()};let i=V(`select`,{ariaLabel:`Weather`},...Object.entries(pf).map(([e,t])=>V(`option`,{value:e},t)));i.value=Z.weather,i.onchange=()=>{Z.weather=i.value,sF()};let a=V(`select`,{ariaLabel:`Game mode`},V(`option`,{value:`free`},`Free flight and laps`),V(`option`,{value:`dog`},`Dog chase`));a.value=Z.mode,a.onchange=()=>{Z.mode=a.value,wN=CN(Q),$.enter(TN(),eF(),Q.map.bounds,$.config),dF()};let o=V(`select`,{ariaLabel:`Dog`},...Object.entries(ii).map(([e,t])=>V(`option`,{value:e},t.name)));o.value=Z.dog,o.onchange=()=>{Z.dog=o.value,$.enter(TN(),eF(),Q.map.bounds,$.config),dF()};let{school:s}=Q.map,c=V(`select`,{ariaLabel:`Camera`},V(`option`,{value:`clean`},`Clean`),V(`option`,{value:`analog`},`Analog`));c.value=Z.analog?`analog`:`clean`,c.onchange=()=>{Z.analog=c.value===`analog`,sF(),gF(`menu`)};let[l,u]=ff,d=e?[]:[V(`label`,{className:`row`},`Camera`,c),...Z.analog?[ap(`Video range`,l*100,u*100,10,`%`,()=>Math.round(Z.videoRange*100),e=>{Z.videoRange=e/100,sF()}),V(`p`,{className:`note`},`Glitchier the further you go from take-off, and behind walls. Less range is more glitchy.`)]:[]],f=[[`W S`,`throttle`],[`A D`,`yaw`],[`↑ ↓ ← →`,`pitch and roll`],[`G`,`arm or disarm`],[`R`,`reset`],[`M`,e?`Normal or Sport`:`Acro or Angle`],...s?[[`N`,`next trick`]]:[],...e?[[`Q E`,`tilt the camera`]]:[],[`C`,`controller`],[`Esc`,`this menu`]];return V(`div`,{className:`panel`},V(`h1`,{},`Benji's FPV Sim`),lF,V(`label`,{className:`row`},`Map`,n),V(`p`,{className:`note`},Q.map.note),...Q.scenery.surface?[V(`label`,{className:`row`},`Weather`,i)]:[],...Q.map.cars?[ap(`Car speed`,df[0]*100,df[1]*100,10,`%`,()=>Math.round(Z.carSpeed*100),e=>{Z.carSpeed=e/100,sF()})]:[],...Q.map.dog?[V(`label`,{className:`row`},`Game mode`,a)]:[],...wN?[V(`label`,{className:`row`},`Dog`,o),V(`p`,{className:`note`},`${ii[Z.dog].note} Stay out of its mouth as long as you can. It crouches just before it leaps, and hiding up high only makes it jump higher.${CP===null?``:` Your best: ${up(CP)}.`}`)]:[],...Q.map.gates.length&&!wN?[V(`label`,{className:`row`},`Race a ghost of`,r)]:[],...s?function(e){let t=V(`select`,{ariaLabel:`Practise`},V(`option`,{value:``},`All of it, from the start`),...bc.map(t=>V(`optgroup`,{label:t},...e.filter(e=>e.level===t).map(e=>V(`option`,{value:e.id},`${tF.has(e.id)?`✓ `:``}${e.name}`)))));t.value=EP?.id??``,t.onchange=()=>rF(e.find(e=>e.id===t.value)??null);let n=e.filter(e=>tF.has(e.id)).length;return[V(`label`,{className:`row`},`Practise`,t),V(`div`,{className:`row note`},V(`span`,{},`${n} of ${e.length} tricks landed.`),...n?[ip(`Clear ticks`,()=>{tF.clear(),or(`fpv.tricks`,[]),gF(`menu`)})]:[])]}(s.tricks):[],V(`label`,{className:`row`},`Drone`,t),V(`p`,{className:`note`},uF[Z.drone]),...fF(),...d,V(`div`,{className:`stack`},ip(`Fly`,()=>gF(null),`main`),ip(`Workbench`,()=>gF(`bench`)),ip(`Set up controller`,()=>gF(`setup`)),ip(`Stick overlay`,()=>gF(`sticks`)),ip(`Settings`,()=>gF(`settings`))),V(`dl`,{className:`keys`},...f.flatMap(([e,t])=>[V(`dt`,{},V(`kbd`,{},e)),V(`dd`,{},t)])))}():e===`setup`?cF.root:e===`bench`?function(){let e=mF??=new xD(EN.renderer),t=()=>e.show(Z.drone,$.config,Z.cameraTilt);return hF=function(e){let{settings:t,presets:n}=e,r=V(`div`,{className:`panel bench`}),i=V(`p`,{className:`note`,role:`status`}),a=(o=``)=>{let[s,c]=[r.scrollTop,document.activeElement?.getAttribute(`data-key`)],l=t.drone,u=t.build[l];i.textContent=o;let d=V(`select`,{ariaLabel:`Drone`},...Object.entries(de).map(([e,t])=>V(`option`,{value:e},t.name)));d.value=l,d.dataset.key=`drone`,d.onchange=()=>{t.drone=d.value,e.changed(!0),a()};let f=V(`p`,{className:`note`}),p=()=>{let t=e.config();f.textContent=`About ${t.mass<.1?(t.mass*1e3).toFixed(0):Math.round(t.mass*200)*5} g, ${Math.round(t.motorOffset*Math.SQRT2*2e3)} mm from motor to motor. Smaller is snappier and fits tighter gaps, bigger is steadier. Changing size puts you back on the pad.`},m=pe[l],h=ap(m.label,m.low,m.high,m.step,m.unit,()=>u.size,t=>{u.size=t,e.changed(!0),p()});p();let g=me.map(t=>{let n=V(`input`,{type:`color`,value:u.paint[t]});return n.oninput=()=>{u.paint[t]=n.value,e.changed(!1)},V(`label`,{className:`swatch`},n,op[l][t])}),_=(e,t,n,r,i)=>{let a=me.map(e=>{let t=V(`i`);return t.style.background=n[e],t}),o=V(`button`,{type:`button`,onclick:r},V(`span`,{className:`dots`,ariaHidden:`true`},...a),t);if(o.dataset.key=e,!i)return V(`span`,{className:`chip`},o);let s=V(`button`,{type:`button`,className:`cross`,ariaLabel:`Delete ${t}`},`✕`);return s.onclick=()=>{if(s.textContent!==`✕`)return i();s.textContent=`Delete?`,s.onblur=()=>s.textContent=`✕`},V(`span`,{className:`chip`},o,s)},v=e=>a(np(n)?e:`This browser would not save it. Private window?`),y=(e,t,n)=>{let r=V(`input`,{type:`text`,maxLength:24,placeholder:t,ariaLabel:t});r.dataset.key=e;let i=V(`form`,{className:`saver`},r,V(`button`,{type:`submit`},`Save`));return i.onsubmit=e=>{e.preventDefault();let t=r.value.trim();t?n(t):r.focus()},i},b=(t,n)=>()=>{u.paint={...n},e.changed(!1),a(`Painted in ${t}.`)},x=[...Sf.map(e=>_(`look ${e.name}`,e.name,e.paint,b(e.name,e.paint))),...n.looks.map(e=>_(`my look ${e.name}`,e.name,e.paint,b(e.name,e.paint),()=>{n.looks=n.looks.filter(t=>t!==e),v(`Deleted ${e.name}.`)}))],S=[...wf,...n.setups].filter(e=>e.drone===l).map(r=>{let i=n.setups.includes(r);return _(`${i?`my `:``}setup ${r.name}`,r.name,r.paint,()=>{(function(e,t){if(e.drone=t.drone,e.build[t.drone]={size:t.size,paint:{...t.paint}},e.gravity[t.drone]=t.gravity,e.throttleLimit[t.drone]=Math.max(t.throttleLimit,it(gf(e,t.drone))),e.cameraTilt=t.cameraTilt,e.fov=t.fov,t.rates)for(let n of[`roll`,`pitch`,`yaw`])Object.assign(e.flight.rates[n],t.rates[n])})(t,r),e.changed(!0),a(`${r.name} is on the bench.`)},i?()=>{n.setups=n.setups.filter(e=>e!==r),v(`Deleted ${r.name}.`)}:void 0)}),C=(t,n,r,i,a)=>ap(t,n,r,1,`°`,i,t=>{a(t),e.changed(!1)}),w=e.config().camera===null;r.replaceChildren(V(`h1`,{},`Workbench`),V(`p`,{className:`note`},`Drag the drone to turn it, scroll to zoom. The mat has 1 cm squares.`),V(`label`,{className:`row`},`Drone`,d),i,V(`section`,{},V(`h2`,{},`Size`),h,f),V(`section`,{},V(`h2`,{},`Colours`),V(`div`,{className:`swatches`},...g),V(`div`,{className:`chips`},...x),y(`save look`,`Name these colours`,e=>{n.looks=tp(n.looks,{name:e,paint:{...u.paint}}),v(`Saved ${e}. It works on every drone.`)})),...w?[V(`section`,{},V(`h2`,{},`Settings`),...e.tuning(),C(`Camera uptilt`,0,60,()=>t.cameraTilt,e=>t.cameraTilt=e),C(`Field of view`,70,120,()=>t.fov,e=>t.fov=e))]:[],V(`section`,{},V(`h2`,{},`Whole setups`),V(`p`,{className:`note`},w?`Size, colours, throttle limit, gravity, camera and rates in one. Ready-made ones leave your rates alone.`:`Size and colours in one.`),V(`div`,{className:`chips`},...S),y(`save setup`,`Name this setup`,e=>{n.setups=tp(n.setups,ep(t,l,e)),v(`Saved ${e}.`)})),V(`div`,{className:`row`},ip(`Fly it`,e.fly,`main`),ip(`Menu`,e.back),ip(`Back to stock`,()=>{rp(t,l),e.changed(!0),a(`Back to how it came out of the box.`)}))),r.scrollTop=s,c&&r.querySelector(`[data-key="${CSS.escape(c)}"]`)?.focus({preventScroll:!0})};return a(),r}({settings:Z,presets:pF,config:()=>$.config,tuning:fF,changed:e=>{e&&($.fit(gf(Z,Z.drone)),bP=yP(),TP(),hP=-10),sF(),t()},fly:()=>gF(null),back:()=>gF(`menu`)}),t(),hF}():e===`settings`?function(e,t,n){let r=V(`div`,{className:`panel`}),i=(e,n,r,i,a,o,s)=>ap(e,n,r,i,a,o,e=>{s(e),t()}),a=(e,n,r)=>{let i=V(`input`,{type:`checkbox`,checked:n});return i.onchange=()=>{r(i.checked),t()},V(`label`,{className:`field`},e,i)},o=()=>{let s=V(`select`,{},...[`low`,`medium`,`high`].map(e=>V(`option`,{value:e},e[0].toUpperCase()+e.slice(1))));s.value=e.quality,s.onchange=()=>{e.quality=s.value,t()};let c=V(`table`,{className:`rates`},V(`tr`,{},...[``,`RC rate`,`Super`,`Expo`,`Max`].map(e=>V(`th`,{},e))));for(let n of[`roll`,`pitch`,`yaw`]){let r=e.flight.rates[n],i=V(`td`),a=()=>i.textContent=`${Math.round(mt(1,r))}°/s`,o=(e,i,o)=>{let s=V(`input`,{type:`number`,min:`${i}`,max:`${o}`,step:`0.05`,value:`${r[e]}`,ariaLabel:`${n} ${e}`});return s.onchange=()=>{let n=Number(s.value);s.value!==``&&Number.isFinite(n)&&(r[e]=Math.min(Math.max(n,i),o)),s.value=`${r[e]}`,a(),t()},V(`td`,{},s)};a(),c.append(V(`tr`,{},V(`th`,{},n[0].toUpperCase()+n.slice(1)),o(`rcRate`,.1,3),o(`superRate`,0,.95),o(`expo`,0,1),i))}let l=Object.keys(pr).map(n=>{let{name:r,usual:i}=pr[n],a=V(`input`,{type:`text`,className:`long`,maxLength:40,value:e.messages[n],placeholder:i||`nothing`,autocomplete:`off`});return a.oninput=()=>{e.messages[n]=a.value,t()},V(`label`,{className:`field`},r,a)});r.replaceChildren(V(`h1`,{},`Settings`),V(`p`,{},`Saved in this browser.`),i(`Camera uptilt`,0,60,1,`°`,()=>e.cameraTilt,t=>e.cameraTilt=t),i(`Field of view`,70,120,1,`°`,()=>e.fov,t=>e.fov=t),i(`Volume`,0,100,1,`%`,()=>Math.round(e.volume*100),t=>e.volume=t/100),V(`label`,{className:`field`},`Picture quality`,s),i(`Motion blur`,0,100,5,`%`,()=>Math.round(e.blur*100),t=>e.blur=t/100),i(`Fisheye lens`,0,100,5,`%`,()=>Math.round(e.fisheye*100),t=>e.fisheye=t/100),a(`Real camera look: glare, grain and slow exposure`,e.footage,t=>e.footage=t),a(`Dust, spray and sparks`,e.particles,t=>e.particles=t),a(`Endless battery`,e.flight.infiniteBattery,t=>e.flight.infiniteBattery=t),a(`See the props`,e.showProps,t=>e.showProps=t),a(`Show frame rate`,e.showFps,t=>e.showFps=t),V(`h2`,{},`Rates (Betaflight)`),c,V(`h2`,{},`Your own messages`),V(`p`,{className:`note`},`What the screen says when these happen. Leave one empty for the usual words, shown in grey.`),...l,V(`div`,{className:`row`},ip(`Done`,n,`main`),ip(`Back to defaults`,()=>{let n=hf();Object.assign(e.flight,n.flight),Object.assign(e,{...n,flight:e.flight,drone:e.drone,map:e.map,build:e.build,sticks:e.sticks}),t(),o()})))};return o(),r}(Z,sF,()=>gF(null)):null;lP.replaceChildren(...n?[n]:[]),e===null&&(document.activeElement?.blur(),t!==null&&rP.resync(),eP.start().catch(e=>console.warn(`Sound could not start`,e)))}function _F(e=$.phase!==`Armed`){if(!e){$.disarm();return}if(!dP)return;let t=$.arm(dP.sticks);t&&iP.notify(t,1.5,_P)}function vF(){let e=Z.flight;$.config.camera?e.sport=!e.sport:e.flightMode=e.flightMode===`Acro`?`Angle`:`Acro`,vf(Z)}window.addEventListener(`keydown`,e=>{if(!(e.repeat||e.metaKey||e.ctrlKey||e.altKey)){if(uP===null&&eP.waiting&&eP.start().catch(()=>{}),e.code===`Escape`)gF(uP===null?`menu`:null);else if(!dr(e.target)&&(e.code===`KeyC`&&gF(uP===`setup`?null:`setup`),uP===null)){if(e.code===`KeyG`)mP=!1,_F();else if(e.code===`KeyR`)$.reset();else if(e.code===`KeyM`)vF();else if(e.code===`KeyN`&&Q.map.school){let{tricks:e}=Q.map.school;rF(e[(EP?e.indexOf(EP)+1:0)%e.length])}}}}),window.addEventListener(`pointerdown`,()=>{uP===null&&eP.waiting&&eP.start().catch(()=>{})}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&eP.update(0,$.state,$.config,0,0,!0)});function yF({dog:e}){let t=h(1.15-f(a(e.seen(0).at,$.state.position))/9,.12,1),n=Z.dog===`puppy`?1.7:Z.dog===`good`?1.1:.9;for(let r of e.events.splice(0))r===`bark`?eP.bark(t,n*(.94+Math.random()*.12)):r===`leap`?eP.huff(t,n):r===`grab`&&(eP.growl(2.6,n),iP.notify(gr(Z.messages,`caught`),2.2,_P));e.over&&!wP&&(wP=!0,CP!==null&&e.survived<=CP||(CP=e.survived,or(SP(),CP)))}var bF=null,xF=0,SF=performance.now();function CF(e){requestAnimationFrame(CF);let t=Math.max((e-SF)/1e3,0);SF=e,_P+=t,t>0&&(gP+=(1/t-gP)*Math.min(t*2,1));let n=Q.scenery.ready===!1;sP.hidden=!n,n&&(sP.textContent=Q.scenery.trouble?`Could not load the scenery (${Q.scenery.trouble}). Refresh the page to try again.`:`Loading the scenery...`);let r=uP!==null||n;if(!(n&&uP===null)){if(!r)(function(e){let t=rP.sample(e);dP=t,Z.flight.throttleMode=t.throttleMode,t.lost&&($.disarm(),iP.notify(`CONTROLLER LOST`,3,_P)),t.arm?(_F(t.arm===`flip`?void 0:t.arm===`on`),mP=t.arm===`on`):mP&&$.phase!==`Disarmed`&&rP.armSwitchOff()&&$.disarm();let{camera:n}=$.config;t.corners&&(n||t.dial!==null)&&($.phase===`Disarmed`?_F(!0):$.grounded&&$.speed()<1&&_F(!1)),n&&t.dial!==null||(t.mode===`flip`?vF():t.mode&&n?Z.flight.sport=t.mode===`on`:t.mode&&(Z.flight.flightMode=t.mode===`on`?`Angle`:`Acro`),t.reset&&$.reset());let r=t.sticks;if(n){let i=nP.camera||(t.dial!==null&&Math.abs(t.dial)>.08?t.dial:0);if(hP=h(hP+i*n.gimbalSpeed*e,n.gimbalLow,n.gimbalHigh),t.source===`keyboard`){let e=e=>e/fe.KEY_MAX_DEFLECTION;r={throttle:r.throttle,yaw:e(r.yaw),pitch:e(r.pitch),roll:e(r.roll)}}}let i={position:$.state.position,rotation:$.state.rotation},a=$.flightTime;if($.update(e,r),$.phase!==`Armed`||$.flightTime<a){bP.wrong=!1;return}let{position:o,rotation:s,velocity:c}=$.state,l=Q.map.school?.feed(i,{position:o,rotation:s},$.flightTime-a);l&&`done`in l?(iP.notify(`${gr(Z.messages,`trick`)} ${l.done.name}`,2.5,_P),tF.add(l.done.id),or(`fpv.tricks`,[...tF])):l&&iP.notify(l.miss,1.8,_P);let u=bP.feed(i,{position:o,rotation:s},a,$.flightTime,c,Z.ghost);if(!u)return;let{lap:d,delta:f}=u;f!==null&&iP.split(f,_P),d&&(iP.notify(`LAP ${up(d.time)}${d.best?`  ${gr(Z.messages,`best`)}`:``}`,2.5,_P),d.best&&(or(vP(`best`),d.time),or(vP(`ghost`),bP.best)))})(Math.min(t,.25)),function(e){if(!Z.particles||!Q.scenery.surface||$.phase!==`Armed`)return;let{position:t}=$.state,n=$.config.frame.propRadius*26,r=TN().sweep(t,{x:0,y:-1,z:0},n,0);r&&iF.wash(e,$.state,$.config,r.distance,Q.scenery.surface({...t,y:t.y-r.distance}))}(Math.min(t,.1)),wN&&yF(wN),fP+=t;else if(uP===`setup`)cF.update(t);else if(uP===`sticks`){let{sticks:e}=rP.sample(t);bF!==null&&Object.keys(e).some(t=>Math.abs(e[t]-bF[t])>.015)&&(xF=_P+2),bF={...e};let n={yaw:.6*Math.sin(_P*1.3),throttle:.7*Math.sin(_P*2.1),roll:Math.cos(_P*2.6),pitch:.9*Math.sin(_P*1.9)};aP.update(_P<xF?e:n,Z.sticks,_P)}else if(uP===`menu`){tP.poll();let e=tP.current,t=e?`${sr(e.id)}: ${Cn(tP.profile)?`ready`:`needs a quick setup first`}`:`No controller seen yet: plug it in and move a stick. The keyboard works too.`;lF.textContent!==t&&(lF.textContent=t)}}uP===null&&dP?aP.update(dP.sticks,Z.sticks,_P):uP!==`sticks`&&aP.hide();let i=$.phase===`Crashed`?ye($.crashClock):{static:function(e){return .8*h(1-e/F.VIDEO_RETURN,0,1)}(fP),black:!1},o=i.black&&uP===null;oP.hidden===o&&(oP.hidden=!o,cP.textContent=gr(Z.messages,`crash`));let{camera:s}=$.config;s?EN.aim($.view(),hP,s.fov,$.phase!==`Crashed`):EN.aim($.view(),Z.cameraTilt,Z.fov);let{course:c}=bP,l=c.elapsed($.flightTime),u=Q.map.cars?.();u&&(u.lag=$.lag);let d=SN.get(Z.map);if(d&&(d.view.root.visible=wN!==null),wN){let e=wN.dog.seen(h($.lag*F.STEP_HZ,0,1));wN.view.update(e,wN.dog.mood,wN.dog.floor,_P)}if(Q.scenery.animate(_P,c.next,bP.wrong),Q.scenery.stir?.(_P,EN.camera.position,$.state.velocity,$.phase===`Armed`?$.state.motors.reduce((e,t)=>e+t,0)/4:0),iF.update(Q.scenery.scene,r?0:t,Q.scenery.brightness),xP.update(Q.scenery.scene,Z.drone,$.config,bP.rival(Z.ghost),l,$.state.position),EN.airframe.update($.state,$.config,r?0:t),uP===`bench`)mF?.draw(hF?.getBoundingClientRect()??null);else if(!o){let e=oF();e&&aF.update(r?0:t,$.state.position,C($.state.rotation),eF().position,Q.map.video*Z.videoRange,Q.collision);let n=Math.max(i.static,$.boundary,e?aF.noise:0);EN.draw(n,_P,e,r?0:t),iP.shake(e?n:0,_P)}if(eP.update(t,$.state,$.config,$.speed(),i.static,r||i.black),!r&&dP){let e=Q.map.school?.active,t=Q.map.school?.step,n=wN?.dog.seen(0).at;iP.update(_P,$,{chase:wN&&n?{time:wN.dog.survived,best:CP,dodged:wN.dog.dodged,crouching:wN.dog.mood===`crouch`,waiting:wN.dog.mood===`wait`&&!wN.dog.chasing,far:f(a(n,$.state.position)),bearing:function(e,t,n){let r=Math.atan2(n.x-e.x,-(n.z-e.z))-Math.atan2(t.x,-t.z);return Math.atan2(Math.sin(r),Math.cos(r))}($.state.position,w($.state.rotation),n)}:null,trick:e&&t?{name:`${e.name}${tF.has(e.id)?` ✓`:``}`,tip:e.acro&&!s&&Z.flight.flightMode===`Angle`?`This one needs Acro mode. Switch with M`:t.tip}:null,messages:Z.messages,gimbal:hP,signal:oF()?aF.strength:null,course:c.count?{next:c.next,count:c.count,lap:l,best:c.best,last:bP.lastTime,wrong:bP.wrong&&Q.map.signals===!0}:null,corners:dP.source===`controller`&&(s!==null||dP.dial!==null),controller:dP.source===`controller`,needsSetup:dP.needsSetup,soundWaiting:eP.waiting,fps:Z.showFps?gP:null})}}rF(nF()),TP(),sF(),gF(`menu`),requestAnimationFrame(CF);