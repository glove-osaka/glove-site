// 描画：カード、編み地、毛糸、羊。座標はカード基準（幅864、高さ1152、中心が0）
const CW=864,CH=1152,COLS=86,ROWS=144,CX=CW/COLS,CY=CH/ROWS;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const back=t=>{t=cl(t)-1;return 1+2.7*t*t*t+1.7*t*t},elast=t=>t<=0?0:t>=1?1:1-Math.pow(2,-9*t)*Math.cos(t*13);
const HEAD=`#version 300 es
precision highp float;`;
const XF=`uniform vec2 uRes,uC;uniform float uS;uniform mat3 uR;
vec4 proj(vec3 p){p=uR*p;float w=(2600.-p.z)/2600.;vec2 n=uC*2./uRes-1.;return vec4((n*w+uS*p.xy*2./uRes)*vec2(1,-1),0.,w);}`;
const VS=HEAD+XF+`
layout(location=0)in vec2 a;out vec2 v;
uniform vec4 uBox;uniform vec4 uXf;uniform vec2 uAn;uniform vec4 uBend;uniform vec4 uFan;
// uBox 左上と大きさ / uXf z,回転,横のび,縦のび / uAn 支点
void main(){v=a;vec2 p=a;float h=max(0.,uAn.y-p.y);p.x+=uBend.x*h*h;p.y+=uBend.y*sin(p.x*5.+uBend.z)*h;
 if(uFan.w>0.){vec2 q=(p-uFan.xy)*vec2(1.,1.333);float k=exp(-dot(q-vec2(-.05,-.1),q-vec2(-.05,-.1))/uFan.w);float c=cos(uFan.z*k),s=sin(uFan.z*k);p=uFan.xy+mat2(c,s,-s,c)*q/vec2(1.,1.333);}
 vec2 o=(p-uAn)*uBox.zw*uXf.zw;float c=cos(uXf.y),s=sin(uXf.y);o=mat2(c,s,-s,c)*o;
 gl_Position=proj(vec3(uBox.xy+o,uXf.x));}`;
const FS_SPR=HEAD+`in vec2 v;out vec4 o;uniform sampler2D uT;uniform float uA,uSh;uniform vec4 uTint;
void main(){if(uSh>0.){float a=0.;for(int i=0;i<4;i++)a+=textureLod(uT,v+vec2(float(i&1)-.5,float(i>>1)-.5)*.02,uSh).a*.25;o=vec4(vec3(.25,.08,.03),1.)*a*uA;return;}
 vec4 c=texture(uT,v);c.rgb=mix(c.rgb,uTint.rgb*c.a,uTint.a);o=c*uA;}`;
const FS_ART=HEAD+`in vec2 v;out vec4 o;uniform sampler2D uT;uniform float uA,uTm;uniform vec3 uTap;
void g(inout vec2 d,vec2 p,vec2 c,vec2 r,vec2 k){vec2 q=(p-c)/r;d+=k*exp(-dot(q,q));}
void main(){vec2 p=v*vec2(864.,1152.),d=vec2(0);float t=uTm;
 g(d,p,vec2(70.,470.),vec2(110.,110.),vec2(3.,6.)*sin(t*1.1)*vec2(1.,smoothstep(0.,220.,p.x)*2.));
 g(d,p,vec2(790.,110.),vec2(100.,90.),vec2(-3.,7.)*sin(t*.9+1.)*vec2(1.,smoothstep(864.,650.,p.x)*2.));
 g(d,p,vec2(790.,490.),vec2(110.,110.),vec2(-2.,7.)*sin(t*1.0+2.)*vec2(1.,smoothstep(864.,680.,p.x)*1.6));
 g(d,p,vec2(70.,700.),vec2(80.,70.),vec2(0.,5.)*sin(t*1.2+3.));
 g(d,p,vec2(75.,285.),vec2(85.,60.),vec2(9.*sin(t*.5),0.)*smoothstep(0.,40.,p.x));
 g(d,p,vec2(770.,290.),vec2(80.,60.),vec2(9.*sin(t*.45+2.),0.)*smoothstep(864.,824.,p.x));
 float hop=abs(sin(t*2.2));g(d,p,vec2(725.,900.),vec2(62.,90.),vec2(3.*sin(t*2.2),9.*hop)*smoothstep(1012.,860.,p.y));
 g(d,p,vec2(138.,860.),vec2(48.,55.),vec2(3.*sin(t*2.6),0.)*smoothstep(920.,820.,p.y));
 if(uTap.z<1.5){vec2 q=p-uTap.xy;float r=length(q);d+=q/max(r,1.)*exp(-r*r/12000.)*16.*exp(-uTap.z*3.)*sin(uTap.z*20.)*smoothstep(0.,30.,r);}
 o=vec4(texture(uT,(p+d)/vec2(864.,1152.)).rgb,1.)*uA;}`;
const FS_RECT=HEAD+`in vec2 v;out vec4 o;uniform vec4 uTint;uniform vec4 uBox;uniform float uSh,uA;
void main(){vec2 q=abs((v-.5)*uBox.zw)-(uBox.zw*.5-uSh*1.5);float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=1.-smoothstep(-uSh,uSh*1.4,d);o=vec4(uTint.rgb,1.)*uTint.a*uA*a*a;}`;
const FS_KNIT=HEAD+`in vec2 v;out vec4 o;uniform sampler2D uT;uniform vec4 uK;uniform float uTm,uA;
// uK: 編めている段, 進み中の段数, 先頭の目, 向き
const vec2 N=vec2(86.,144.);
bool has(vec2 c){if(c.x<0.||c.x>=N.x||c.y<0.||c.y>=N.y)return false;if(c.y<uK.x)return true;float j=c.y-uK.x;if(j>=uK.y)return false;float f=uK.z+(uK.y-1.-j)*1.3;return uK.w>0.?c.x<f:c.x>N.x-1.-f;}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
void main(){vec2 u=vec2(v.x,1.-v.y);vec2 w=u;w+=vec2(sin(u.y*19.+u.x*4.),sin(u.x*15.+u.y*5.))*.0016;
 vec2 g=w*N,c0=floor(g);float best=-1.;vec2 bc=c0;vec3 bn=vec3(0,0,1);float tw=0.;
 for(int j=-1;j<=1;j++){vec2 c=vec2(c0.x,c0.y+float(j));if(!has(c))continue;vec2 f=g-c-vec2(.5,0.);float sd=f.x<0.?-1.:1.;f.x=abs(f.x);f*=vec2(12.,9.6);
  vec2 A=vec2(1.2,-3.6),B=vec2(4.0,11.2),ab=B-A;float t=clamp(dot(f-A,ab)/dot(ab,ab),0.,1.);vec2 e=f-A-ab*t;float R=3.25*(.62+.5*sin(3.14159*min(1.,t*.92+.1)));float d=length(e)/R;if(d>=1.)continue;
  float h=sqrt(1.-d*d)*R+(.5-t)*3.2;if(h>best){best=h;bc=c;vec2 q=e/R;bn=vec3(q.x*sd,q.y,sqrt(1.-d*d));tw=sin((dot(f,normalize(ab))*1.25+q.x*2.6)*1.6)*.5+.5;}}
 float edge=float(has(c0))*float(has(c0-vec2(0,1)));
 float px=fwidth(g.x);
 if(best<0.){if(edge>0.){vec3 b=texture(uT,(c0+.5)/N*vec2(1,-1)+vec2(0,1)).rgb;o=vec4(b*.34,1.)*uA;return;}
  float s=0.;for(int i=1;i<=5;i++)if(has(c0-vec2(0.,float(i))))s=max(s,1.-float(i)/6.);o=vec4(.2,.05,.02,1.)*s*s*.42*uA;return;}
 vec3 b=texture(uT,(bc+.5)/N*vec2(1,-1)+vec2(0,1)).rgb;
 vec3 L=normalize(vec3(-.45,.6,.75));float dif=max(0.,dot(normalize(bn),L));
 float k=.46+.68*dif;k*=mix(.86+.2*tw,.96,smoothstep(.12,.35,px));k*=.94+.12*hs(bc);
 float fold=sin(u.x*7.+u.y*3.+.4*sin(uTm*.7))*.5+sin(u.y*9.-u.x*2.)*.5;k*=1.+.055*fold;
 k*=.955+.09*ns(g*vec2(5.,5.));
 float eg=min(min(u.x,1.-u.x)*9.,min(u.y,1.-u.y)*12.);k*=mix(.72,1.,smoothstep(0.,.16,eg));
 k=mix(k,.93,smoothstep(.28,.6,px));
 float cv=smoothstep(0.,1.1,best+.6);
 o=vec4(b*k+pow(dif,14.)*.05,1.)*mix(cv,1.,edge)*uA;}`;
const VS_Y=HEAD+XF+`layout(location=0)in vec4 a;out vec2 v;uniform float uZ;void main(){v=a.zw;gl_Position=proj(vec3(a.xy,uZ));}`;
const FS_Y=HEAD+`in vec2 v;out vec4 o;uniform vec4 uTint;uniform float uSh,uA;
void main(){float x=v.x,z=sqrt(max(0.,1.-x*x));if(uSh>0.){o=vec4(.2,.05,.02,1.)*z*.28*uA;return;}float e=1.-smoothstep(.82,1.,abs(x));
 float t=sin(v.y*.62+asin(clamp(x,-1.,1.))*2.4);float k=.5+.55*max(0.,dot(vec3(x,0.,z),normalize(vec3(-.5,.3,.8))));k*=.86+.2*t;o=vec4(uTint.rgb*k,1.)*e*uA;}`;
const FS_BALL=HEAD+`in vec2 v;out vec4 o;uniform vec4 uTint;uniform float uTm,uA;
void main(){vec2 p=(v-.5)*2.;float r=length(p);if(r>1.)discard;float z=sqrt(1.-r*r);vec3 n=vec3(p,z);float c=cos(uTm),s=sin(uTm);vec3 q=vec3(mat2(c,s,-s,c)*n.xy,n.z);
 float best=0.,k=0.;for(int i=0;i<4;i++){float a=float(i)*1.05+.3;vec3 ax=normalize(vec3(cos(a),sin(a),.55-float(i)*.3));float d=dot(q,ax);float w=d*17.+float(i)*.4;float m=step(-.34,-abs(d-.1*float(i)+.1));if(m>0.){best=abs(sin(w));k=float(i);}}
 float l=.42+.65*max(0.,dot(n,normalize(vec3(-.5,-.6,.7))));l*=.55+.5*best;o=vec4(uTint.rgb*l,1.)*(1.-smoothstep(.97,1.,r))*uA;}`;
const VS_P=HEAD+XF+`layout(location=0)in vec2 a;layout(location=1)in vec4 i0;layout(location=2)in vec4 i1;out vec2 v;out vec4 c;out float sh;
void main(){v=a*2.-1.;c=vec4(i1.xyz*(.92+.13*cos(i1.w*1.7)),abs(i0.w));vec2 q=v*i0.z;float f=cos(i1.w*1.7);if(i0.w>0.)q.y*=mix(.25,1.,abs(f));float k=cos(i1.w),s=sin(i1.w);sh=i0.w;gl_Position=proj(vec3(i0.xy+mat2(k,s,-s,k)*q,60.));}`;
const FS_P=HEAD+`in vec2 v;in vec4 c;in float sh;out vec4 o;void main(){float r=length(v),a;if(sh<0.){a=pow(max(0.,1.-r),1.6);}else if(c.b<c.g*.6){a=step(max(abs(v.x),abs(v.y)*1.3),.8);}else{float t=atan(v.y,v.x);float R=.72+.2*sin(t*5.);a=1.-smoothstep(R-.06,R,r);}
 vec3 k=c.rgb;if(sh>0.&&c.b>=c.g*.6)k=mix(vec3(1.,.86,.45),k,smoothstep(.12,.2,r));o=vec4(k,1.)*a*c.a;}`;
class Engine{
 constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:!!self.__test});if(!g)throw Error('nogl');
  const P=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return{p,u}};
  this.P={spr:P(VS,FS_SPR),art:P(VS,FS_ART),rect:P(VS,FS_RECT),knit:P(VS,FS_KNIT),ball:P(VS,FS_BALL),yarn:P(VS_Y,FS_Y),par:P(VS_P,FS_P)};
  const nx=20,ny=28,v=[],ix=[];for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)v.push(x/nx,y/ny);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const i=y*(nx+1)+x;ix.push(i,i+1,i+nx+1,i+1,i+nx+2,i+nx+1)}
  this.mesh=g.createVertexArray();g.bindVertexArray(this.mesh);this.buf(v);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),g.STATIC_DRAW);this.ni=ix.length;
  this.yv=g.createVertexArray();g.bindVertexArray(this.yv);this.yb=this.buf([0]);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);
  this.pv=g.createVertexArray();g.bindVertexArray(this.pv);this.buf([0,0,1,0,0,1,1,1]);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.pb=this.buf([0]);for(const i of[1,2]){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,(i-1)*16);g.vertexAttribDivisor(i,1)}
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);this.T={};this.w=this.h=1;this.cam={x:.5,y:.5,s:1,rx:0,ry:0,rz:0,px:0,py:0}}
 buf(a){const g=this.g,b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.STATIC_DRAW);return b}
 tex(n,src,near){const g=this.g,t=this.T[n]?.t||g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(near){g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST)}else{g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}this.T[n]={t,w:src.width,h:src.height}}
 size(w,h,d){const W=Math.round(w*d),H=Math.round(h*d);if(this.cv.width!==W||this.cv.height!==H){this.cv.width=W;this.cv.height=H}this.w=w;this.h=h;this.d=d}
 begin(){const g=this.g,c=this.cam;g.viewport(0,0,this.cv.width,this.cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
  const a=c.rx,b=c.ry,z=c.rz,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cz=Math.cos(z),sz=Math.sin(z);
  const X=[cb,0,-sb],Y=[sa*sb,ca,sa*cb],Z=[ca*sb,-sa,ca*cb];const c0=X.map((v,i)=>v*cz+Y[i]*sz),c1=X.map((v,i)=>-v*sz+Y[i]*cz);this.R=new Float32Array([...c0,...c1,...Z]);this.cur=null}
 use(n){const g=this.g,p=this.P[n];if(this.cur!==n){g.useProgram(p.p);this.cur=n}const c=this.cam,u=p.u;g.uniform2f(u.uRes,this.w,this.h);g.uniform2f(u.uC,c.x,c.y);g.uniform1f(u.uS,c.s);g.uniformMatrix3fv(u.uR,false,this.R);return u}
 bind(n,u){const g=this.g;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.T[n].t);g.uniform1i(u.uT,0)}
 quad(u,o){const g=this.g;g.bindVertexArray(this.mesh);g.uniform4f(u.uBox,o.x,o.y,o.w,o.h);g.uniform4f(u.uXf,o.z||0,o.r||0,o.sx??1,o.sy??1);g.uniform2f(u.uAn,o.ax??.5,o.ay??.5);const b=o.bend||[0,0,0],f=o.fan||[0,0,0,0];g.uniform4f(u.uBend,b[0],b[1],b[2],0);g.uniform4f(u.uFan,...f);g.uniform1f(u.uA,o.a??1);g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_SHORT,0)}
 spr(n,o){const u=this.use('spr'),g=this.g;this.bind(n,u);g.uniform1f(u.uSh,o.sh||0);g.uniform4f(u.uTint,...(o.tint||[0,0,0,0]));this.quad(u,o)}
 // 羊：x,yは足もと、sは大きさ（原画=1）
 sheep(n,x,y,s,o={}){const F={kimono:.9,sit:.872,stand:.872,walk:.894,wave:.88,jump:.87,bow:.872,run:.878,wow:.912,dance:.927,sleep:.741,shy:.872}[n];const f=o.flip?-1:1;const q={...o,x,y,w:CW*s,h:CH*s,ay:F,sx:(o.sx??1)*f};
  if(o.shadow!==0)this.spr(n,{...q,x:x+14+(o.lift||0)*.25,y:y+16+(o.lift||0)*.55,z:(o.z||0)-1,sh:4.2,a:(o.a??1)*.34*(o.shadow??1)});this.spr(n,q)}
 rect(x,y,w,h,blur,col,a,z=0){const u=this.use('rect'),g=this.g;g.uniform1f(u.uSh,blur);g.uniform4f(u.uTint,...col);this.quad(u,{x,y,w:w+blur*3,h:h+blur*3,a,z})}
 art(n,t,tap,o={}){const u=this.use('art'),g=this.g;this.bind(n,u);g.uniform1f(u.uTm,t);g.uniform3f(u.uTap,...tap);this.quad(u,{x:0,y:0,w:CW,h:CH,...o})}
 knit(k,t,o={}){const u=this.use('knit'),g=this.g;this.bind('knit',u);g.uniform4f(u.uK,...k);g.uniform1f(u.uTm,t);this.quad(u,{x:0,y:0,w:CW+10,h:CH+10,z:5,...o})}
 ball(x,y,r,rot,col,z=20,a=1){this.rect(x+10,y+r*.85,r*1.9,r*.6,r*.3,[.3,.08,.03,.4],a,z-1);const u=this.use('ball'),g=this.g;g.uniform1f(u.uTm,rot);g.uniform4f(u.uTint,...col,1);this.quad(u,{x,y,w:r*2,h:r*2,z,a})}
 yarn(pts,r,col,o={}){const n=pts.length;if(n<2)return;const g=this.g,a=[];let L=0;const cr=o.crimp||0;for(let i=0;i<n;i++){const p=pts[i],q=pts[Math.max(0,i-1)],s=pts[Math.min(n-1,i+1)];let dx=s[0]-q[0],dy=s[1]-q[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;if(i)L+=Math.hypot(p[0]-q[0],p[1]-q[1]);const c=Math.sin(L*.3)*cr;const x=p[0]-dy*c,y=p[1]+dx*c;a.push(x-dy*r,y+dx*r,-1,L,x+dy*r,y-dx*r,1,L)}
  g.bindVertexArray(this.yv);g.bindBuffer(g.ARRAY_BUFFER,this.yb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.DYNAMIC_DRAW);const u=this.use('yarn');g.uniform4f(u.uTint,...col,1);
  if(o.shadow!==0){const c=this.cam,s=c.s;g.uniform2f(u.uC,c.x+7*s,c.y+11*s);g.uniform1f(u.uZ,o.z||0);g.uniform1f(u.uSh,1);g.uniform1f(u.uA,o.a??1);g.drawArrays(g.TRIANGLE_STRIP,0,n*2);g.uniform2f(u.uC,c.x,c.y)}
  g.uniform1f(u.uZ,o.z||0);g.uniform1f(u.uSh,0);g.uniform1f(u.uA,o.a??1);g.drawArrays(g.TRIANGLE_STRIP,0,n*2)}
 parts(l){if(!l.length)return;const g=this.g,a=[];for(const p of l)a.push(p.x,p.y,p.s,(p.k===2?-1:1)*Math.max(.001,p.a),...p.c,p.r);g.bindVertexArray(this.pv);g.bindBuffer(g.ARRAY_BUFFER,this.pb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.DYNAMIC_DRAW);this.use('par');g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,l.length)}
 // カード座標から画面へ
 toScr(x,y,z=0){const R=this.R,c=this.cam,X=R[0]*x+R[3]*y+R[6]*z,Y=R[1]*x+R[4]*y+R[7]*z,Z=R[2]*x+R[5]*y+R[8]*z,w=(2600-Z)/2600;return[c.x+c.s*X/w,c.y+c.s*Y/w]}
 toCard(px,py){const c=this.cam;return[(px-c.x)/c.s,(py-c.y)/c.s]}
}
// 細かく曲線をつなぐ
function curve(p,n=8){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}o.push(p.at(-1));return o}
