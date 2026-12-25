/* 朝の光・雲・桜・猫を1枚の絵に重ねる（WebGL。使えない機種では簡易表示） */
'use strict';
const View=(()=>{const IW=1236,IH=2212,im={},tx={};let cv,gl,g2,P,U={},ok=false;
const FS=`precision highp float;uniform sampler2D A,N,M,F,G;uniform vec2 R;uniform float t,p,s,mx,asleep,ex,wind,ray,lF,lG;uniform vec4 oF,oG;
const vec2 I=vec2(1236.,2212.),S=vec2(1057.,747.);
float h(vec2 q){q=fract(q*vec2(123.34,345.45));q+=dot(q,q+34.345);return fract(q.x*q.y);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 bg(vec2 q,float sv,float cl){if(cl>.5){q.x=q.x<122.?244.-q.x:q.x;q.x=q.x>1140.?2280.-q.x:q.x;}vec3 a=texture2D(A,q/I).rgb;vec2 u=(q-vec2(820.,560.))/vec2(416.,340.);if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec2 e=smoothstep(0.,.08,u)*smoothstep(0.,.08,1.-u);a=mix(a,texture2D(N,u).rgb,e.x*e.y*(1.-sv));}return a;}
/* まぶた：目の輪郭に沿って上まぶたを下ろし、下まぶたを少し上げる */
vec2 lid1(vec2 r,vec2 o,float c,float cx,float hw,float top,float bot,float u){float ed=smoothstep(.55,1.,abs(u)),k=c*smoothstep(1.075,1.01,abs(u));top-=ed*2.;if(k<=0.)return r;float y=r.y-o.y,m=mix(top+(bot-top)*.80,(top+bot)*.5+2.,ed*ed*.8),a=mix(top,m,k),b=mix(bot,m+3.,k),H=46.,h2=26.,rim=mix(5.,2.2,ed);
 if(y<top-H||y>bot+h2)return r;if(y<a)y=top-H+(y-(top-H))*H/(a-(top-H));else if(y>b)y=bot+(y-b)*h2/(bot+h2-b);else{float g=min(rim,(b-a)*.5);if(y<a+g)y=top+(y-a);else if(y>b-g)y=bot-(b-y);}
 return vec2(r.x,y+o.y);}
vec2 lids(vec2 r,vec4 o,float c){if(c<=0.)return r;vec2 z=(r-vec2(735.,340.)-(o.xy+o.zw)*.5)/vec2(150.,130.);r.y-=5.*c*exp(-dot(z,z)*1.6);
 float u=(r.x-o.x-674.5)/34.5;if(abs(u)<1.075)return lid1(r,o.xy,c,0.,0.,(((((-5.626*u+25.261)*u-3.459)*u+13.821)*u+17.119)*u+308.907),(((((5.195*u-2.104)*u+6.861)*u-7.814)*u-1.300)*u+356.779),u);
 u=(r.x-o.z-812.0)/31.0;if(abs(u)<1.075)return lid1(r,o.zw,c,0.,0.,(((((9.802*u+36.548)*u-11.484)*u+1.033)*u-12.566)*u+305.682),(((((-8.102*u-4.411)*u-1.601)*u-6.878)*u-5.341)*u+352.804),u);return r;}
/* 目尻：閉じるにつれて黒いふちを毛並みになじませる */
vec4 eye(sampler2D T,vec2 r,vec4 o,float c){vec2 Z=vec2(1236.,1536.);vec2 w=lids(r,o,c);vec4 f=texture2D(T,w/Z);if(c<.2)return f;float k=smoothstep(.25,.8,c);vec2 a=(r-vec2(640.5,321.+5.*c)-o.xy)/vec2(9.,15.),b=(r-vec2(843.,315.+5.*c)-o.zw)/vec2(9.,15.);float p=exp(-pow(dot(a,a),1.6)),q=exp(-pow(dot(b,b),1.6));if(p>.02)f=mix(f,texture2D(T,(r+vec2(-13.,-24.))/Z),min(1.,p*1.15)*k);if(q>.02)f=mix(f,texture2D(T,(r+vec2(13.,-22.))/Z),min(1.,q*1.15)*k);return f;}
void main(){vec2 P=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R*I;vec3 m=texture2D(M,P/I).rgb;
 /* 桜は風でゆれ、雲はゆっくり流れる */
 float w=m.g*wind;vec2 sw=vec2(sin(t*1.1+P.y*.006)*9.+sin(t*2.7+P.x*.02+P.y*.013)*4.+sin(t*6.+P.x*.09)*1.2,sin(t*1.4+P.x*.008)*5.+sin(t*4.9+P.y*.07)*1.4)*w;
 float d=distance(P,S);float sv=smoothstep(d/900.*.4,d/900.*.4+.3,s);
 vec3 c;float sp=m.b*(14.+(P.y-860.)*.05);if(m.b>.02){float a=fract(t/9.),b=fract(t/9.+.5);vec2 o=vec2(1.,0.)*sp*4.5;float z=(n(P*.006+t*.08)-.5)*10.*m.b;c=mix(bg(P-o*(a-.5)*2.+vec2(0,z),sv,1.),bg(P-o*(b-.5)*2.+vec2(0,z),sv,1.),abs(a*2.-1.));}else c=bg(P+sw,sv,0.);float fa=0.;
 /* 猫：眠っている間は、背中がゆっくりふくらむ */
 vec2 q=P;float br=exp(-pow((P.x-520.)/330.,2.)-pow((P.y-1420.)/190.,2.))*asleep;q.y+=br*(3.+7.*sin(t*1.75));q.x+=(P.x-520.)*-.008*br*sin(t*1.75);float bs=exp(-pow((P.x-600.)/260.,2.)-pow((P.y-1270.)/260.,2.))*(1.-asleep);q.x+=(P.x-600.)*-.012*bs*sin(t*2.1);
 vec2 e=(q-vec2(0.,464.))/vec2(1236.,1536.);if(e.y>0.&&e.y<1.){vec2 rr=q-vec2(0.,464.);vec4 f=mix(eye(F,rr,oF,lF),eye(G,rr,oG,lG),mx);c=c*(1.-f.a)+f.rgb;fa=f.a;}
 float L=dot(c,vec3(.3,.55,.15));vec3 day=c;
 /* 夜 → 青い夜明け → 朝 */
 vec3 nt=mix(vec3(L),c,.38)*vec3(.17,.23,.50)*(.75+.25*m.r)+vec3(.006,.010,.035);nt=nt*1.3*(1.-.42*m.r)+m.r*vec3(.012,.022,.085)*(.6+P.y/900.);
 if(m.r>.3&&P.y<800.){vec2 k=P/26.,i=floor(k);float r=h(i),z=step(.93,r);vec2 o=vec2(h(i+7.),h(i+13.))*.7+.15;float l=length(fract(k)-o)*26.;nt+=z*m.r*vec3(.85,.9,1.)*smoothstep(3.2*(.5+h(i+3.)),0.,l)*(.55+.45*sin(t*(1.+3.*h(i+5.))+r*90.))*(1.-smoothstep(.25,.85,p));}
 float hz=exp(-pow((P.y-835.)/mix(70.,300.,p),2.))*(.4+.6*exp(-abs(P.x-1057.)/620.)),op=smoothstep(108.,120.,P.x)*smoothstep(1154.,1142.,P.x)*smoothstep(1530.,1440.,P.y)*(1.-m.g*.6)*(1.-fa);
 vec3 bl=c*vec3(.40,.40,.66)+vec3(1.,.42,.26)*hz*op*.75*p+vec3(.10,.05,.10)*op*p;c=mix(nt,bl,smoothstep(0.,1.,p));
 float D=d/1750.,k=smoothstep(D*.8,D*.8+.28,s);float edge=k*(1.-k)*4.;c=mix(c,day,k)+day*vec3(1.,.62,.28)*edge*.75;
 /* 日の出の光 */
 vec2 v=P-S;float an=atan(v.x,v.y),up=smoothstep(0.,.1,s);float rs=pow(max(0.,sin(an*9.+t*.13)*sin(an*17.-t*.09)*.6+.42),1.5);float fall=exp(-d/mix(260.,900.,ray));c+=vec3(1.,.70,.36)*rs*fall*ray*up*.5*(.35+.65*L+op*.3);
 float gl=exp(-d/95.)*1.15+exp(-d/330.)*.42;float rise=mix(75.,0.,smoothstep(0.,.35,s));vec2 S2=S+vec2(0.,rise);float dc=distance(P,S2),cut=smoothstep(846.,832.,P.y);c+=(vec3(1.,.93,.72)*exp(-pow(dc/40.,3.))*1.5*cut+vec3(1.,.74,.36)*gl)*up*(ex*.62*(.25+.75*op)+.16+.05*sin(t*1.7));
 c*=1.+ex*.22;c=mix(c,vec3(1.,.93,.78),clamp(ex-.6,0.,1.)*.9*op);
 vec2 vg=P/I-.5;c*=1.-dot(vg,vg)*mix(.9,.28,k);c+=(h(P+fract(t)*91.)-.5)*.018;gl_FragColor=vec4(c,1.);}`;
const tex=(k,i,pm)=>{const x=tx[k]||(tx[k]=gl.createTexture());gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pm);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,pm?gl.RGBA:gl.RGB,pm?gl.RGBA:gl.RGB,gl.UNSIGNED_BYTE,i);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)};
const slot={F:-1,G:-1};
const setup=()=>{ok=false;gl=gl||cv.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!gl)return;P=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(P,x)}gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const k of['A','N','M','F','G','R','t','p','s','mx','asleep','ex','wind','ray','lF','lG','oF','oG'])U[k]=gl.getUniformLocation(P,k);for(const k in tx)delete tx[k];tex('A',im.plate);tex('N',im.nosun);tex('M',im.mask);slot.F=slot.G=-1;ok=gl.getError()===0};
const F=i=>im['f'+String(i).padStart(3,'0')];
return{IW,IH,im,get ok(){return ok},get cv(){return cv},async load(on){const ks=Object.keys(PICS);let n=0;await Promise.all(ks.map(k=>new Promise((r,j)=>{const i=new Image();i.onload=()=>{im[k]=i;on&&on(++n/ks.length);r()};i.onerror=()=>j(Error(k));i.src=PICS[k];PICS[k]=null})))},
 init(c){cv=c;c.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});c.addEventListener('webglcontextrestored',()=>{try{setup()}catch(e){ok=false}});if(!/[?&]nogl/.test(location.search))try{setup()}catch(e){ok=false;console.warn(e)}if(!ok&&!gl)g2=c.getContext('2d')},
 draw(o){if(gl&&ok){const i=Math.max(0,Math.min(121,o.f)),a=Math.floor(i),b=Math.min(121,a+1);if(slot.F!==a){if(slot.G===a){const x=tx.F;tx.F=tx.G;tx.G=x;slot.G=slot.F;slot.F=a}else{tex('F',F(a),1);slot.F=a}}if(slot.G!==b){tex('G',F(b),1);slot.G=b}
   gl.viewport(0,0,cv.width,cv.height);['A','N','M','F','G'].forEach((k,n)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,tx[k]);gl.uniform1i(U[k],n)});gl.activeTexture(gl.TEXTURE7);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.t,o.t%900);for(const k of['p','s','asleep','ex','wind','ray'])gl.uniform1f(U[k],o[k]);gl.uniform1f(U.mx,i-a);const c=o.lid||0;gl.uniform1f(U.lF,a<121?0:c);gl.uniform1f(U.lG,b<121?0:c);gl.uniform4f(U.oF,0,0,0,0);gl.uniform4f(U.oG,0,0,0,0);gl.drawArrays(gl.TRIANGLES,0,3)}
  else if(g2){const w=cv.width,h=cv.height,y=w/IW;g2.globalAlpha=1;g2.drawImage(im.plate,0,0,w,h);g2.drawImage(F(Math.round(o.f)===121&&(o.lid||0)>.5?120:Math.round(o.f)),0,464*y,w,1536*y);const n=1-Math.min(1,o.s*1.3);if(n>0){g2.fillStyle=`rgba(${Math.round(12+o.p*40)},${Math.round(16+o.p*24)},${Math.round(58+o.p*30)},${n*(.84-o.p*.25)})`;g2.fillRect(0,0,w,h)}if(o.ex>0){g2.fillStyle=`rgba(255,242,214,${Math.min(.8,o.ex*.6)})`;g2.fillRect(0,0,w,h)}}}}})();
