class Nenga {
  constructor(cv, snd) {
    this.snd = snd;
    this.on = {};
    const T = THREE;
    const R = this.R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" });
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    R.autoClear = true;
    R.sortObjects = true;
    this.sc = new T.Scene();
    this.cam = new T.PerspectiveCamera(40, 1, 0.05, 30);
    this.D = 1 / Math.tan(20 * Math.PI / 180);
    this.calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    this.px = this.py = this.tx = this.ty = 0;
    this.T = 0;
    this.ph = 0;
    this.state = "idle";
    this.st = 0;
    this.shake = 0;
    this.flash = 0;
    this.hop = 9;
  }
  async load(progress) {
    const names = ["cardbg", "stand", "hoof", "talk", "look", "charge", "run", "rear", "bleat", "dress", "dtalk", "art", "night", "dawn"];
    let n = 0;
    this.t = {};
    const cap = Math.min(8, this.R.capabilities.getMaxAnisotropy());
    await Promise.all(names.map((k) => new Promise((ok, ng) => new THREE.TextureLoader().load("assets/" + k + ".webp", (t) => {
      const spr = !["cardbg", "art", "night", "dawn"].includes(k);
      t.premultiplyAlpha = spr;
      t.anisotropy = cap;
      t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      this.t[k] = t;
      progress && progress(++n / names.length);
      ok();
    }, void 0, ng))));
    this.build();
    for (const k of names) this.R.initTexture(this.t[k]);
  }
  build() {
    const T = THREE, sc = this.sc, t = this.t, V = "varying vec2 vUv;";
    this.bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: { N: { value: t.night }, S: { value: t.dawn }, m: { value: 0 }, c: { value: new T.Vector4(1, 1, 0.5, 0.5) }, ph: { value: 0 }, T: { value: 0 }, sun: { value: 0 }, sy: { value: 0.5 }, dim: { value: 0 }, fl: { value: 0 }, tn: { value: new T.Vector3(1, 1, 1) } },
      vertexShader: V + "void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",
      fragmentShader: `precision highp float;${V}uniform sampler2D N,S;uniform float m,ph,T,sun,sy,dim,fl;uniform vec3 tn;uniform vec4 c;
      vec3 pl(vec2 p){vec2 q=vec2(p.x,1.-p.y);return mix(texture2D(N,q).rgb,texture2D(S,q).rgb,m);}
      void main(){vec2 p=c.zw+(vec2(vUv.x,1.-vUv.y)-.5)*c.xy;
        float k=smoothstep(.60,.72,p.y);vec2 d=(p-vec2(.5,.555))*vec2(.9,.8)*k*.34;
        float a=fract(ph),b=fract(ph+.5);vec3 o=mix(pl(p-d*a),pl(p-d*b),abs(a*2.-1.));
        if(k<=0.){vec2 w=vec2(sin(p.y*21.+T*.16),cos(p.x*17.+T*.13))*.0016*smoothstep(.46,.3,p.y);o=pl(p+w);
          float tw=max(0.,o.b-.45)*(1.-m)*smoothstep(.42,.2,p.y);o+=tw*sin(T*2.4+p.x*190.+p.y*320.)*.5;}
        vec2 q=(p-vec2(.5,sy))*vec2(1.,1.);float r=length(q),an=atan(q.y,q.x);
        float disc=smoothstep(.0225,.0205,r)*smoothstep(.4775,.4755,p.y);
        float ry=(.5+.5*sin(an*11.+T*.21))*(.5+.5*sin(an*7.-T*.15+1.))+.5*(.5+.5*sin(an*23.-T*.3));
        vec3 g=vec3(1.,.93,.72)*disc*1.6+vec3(1.,.74,.36)*(exp(-r*26.)*1.25+exp(-r*7.)*.34)+vec3(1.,.6,.25)*ry*exp(-r*4.6)*.42*smoothstep(0.,.05,r);
        g+=vec3(1.,.9,.7)*(exp(-abs(q.y)*330.)*exp(-abs(q.x)*13.))*.9;
        o*=tn;o+=g*sun;o*=1.-dim*(.35+.65*smoothstep(.1,.75,length((vUv-.5)*vec2(1.,.9))));o+=fl*vec3(1.,.93,.78);gl_FragColor=vec4(o,1.);}`
    }));
    this.bg.frustumCulled = false;
    this.bg.renderOrder = -100;
    sc.add(this.bg);
    const sg = new T.PlaneGeometry(0.75, 1, 14, 20);
    sg.translate(-7e-3, 0.5 - (1152 - 988) / 1152, 0);
    this.sh = new T.Mesh(sg, new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthTest: true,
      depthWrite: false,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      uniforms: { A: { value: t.stand }, B: { value: t.stand }, X: { value: t.dress }, m: { value: 0 }, oa: { value: 0 }, ob: { value: 0 }, w: { value: 0 }, T: { value: 0 }, br: { value: 1 }, sq: { value: 0 }, ln: { value: 0 }, tint: { value: new T.Vector3(1, 1, 1) }, rim: { value: 0 }, al: { value: 1 }, gl: { value: 0 }, ft: { value: 0 } },
      vertexShader: `${V}uniform float T,br,sq,ln;void main(){vUv=uv;vec3 p=position;float y=clamp(p.y,0.,1.);
        float body=smoothstep(.12,.4,y);p.x*=1.+br*.011*sin(T*1.9)*body;p.y+=br*.0055*sin(T*1.9+.5)*body;
        float hd=smoothstep(.52,.72,y);p.x+=hd*br*.006*sin(T*.9);p.y+=hd*br*.004*sin(T*1.3+1.);
        p.x+=ln*y*y;p.y*=1.-sq;p.x*=1.+sq*.55;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `precision highp float;${V}uniform sampler2D A,B,X;uniform float m,oa,ob,w,rim,al,gl,T,ft;uniform vec3 tint;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      void main(){vec4 a=mix(texture2D(A,vUv+vec2(0.,oa)),texture2D(B,vUv+vec2(0.,ob)),m);
        if(w>0.){vec4 d=texture2D(X,vUv);float e=vUv.y+sin(vUv.x*22.+T*5.)*.012+sin(vUv.x*9.)*.02,L=.05+w*1.05;a=mix(a,d,smoothstep(L+.01,L-.01,e));
          float q=exp(-abs(e-L)*46.)*step(w,.999);a.rgb+=vec3(1.,.72,.28)*q*1.5*a.a;a.rgb+=vec3(1.,.8,.4)*q*.5*step(.93,h(floor(vUv*230.)+floor(T*18.)));}
        float up=texture2D(A,vUv+vec2(0.,oa)+vec2(0.,.012)).a*(1.-m)+texture2D(B,vUv+vec2(0.,ob)+vec2(0.,.012)).a*m;
        vec3 c=a.rgb*tint;c+=vec3(1.,.66,.3)*rim*max(0.,a.a-up);c+=vec3(1.,.8,.45)*gl*a.a;gl_FragColor=vec4(c,a.a)*al*mix(1.,smoothstep(.17,.46,vUv.y),ft);}`
    }));
    this.sh.renderOrder = 20;
    sc.add(this.sh);
    this.shadow = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform float a;void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(.07,.03,.10,a*smoothstep(1.,.1,r));}` }));
    this.shadow.renderOrder = 12;
    sc.add(this.shadow);
    this.puffs = [[-0.3, 0.86, 1.5, 0.62, 0.21, 0.8], [0.45, 0.9, 1.5, 0.6, 0.72, 0.84], [0.05, 0.97, 1.9, 0.6, 0.45, 0.9]].map((q, i) => {
      const e = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: { N: { value: t.night }, S: { value: t.dawn }, m: { value: 0 }, a: { value: 0 }, T: { value: 0 }, o: { value: new T.Vector4(q[4], q[5], 0.36, 0.17) } },
        vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `precision highp float;${V}uniform sampler2D N,S;uniform float m,a,T;uniform vec4 o;void main(){vec2 u=vUv-.5;vec2 p=o.xy+u*o.zw+vec2(sin(T*.05)*.03,0.);p.y=1.-p.y+2.*u.y*o.w;vec3 n=texture2D(N,p).rgb,s=texture2D(S,p).rgb;float l=dot(s,vec3(.33));float r=length(u*2.*vec2(1.,1.15));float k=smoothstep(1.,.25,r+(.62-l)*.75);gl_FragColor=vec4(mix(n,s,m)*1.05,k*a);}`
      }));
      e.q = q;
      e.renderOrder = 24 + i;
      sc.add(e);
      return e;
    });
    this.shards();
    const flat = (map, bk) => new T.ShaderMaterial({
      side: T.DoubleSide,
      transparent: true,
      uniforms: { F: { value: map }, B: { value: bk }, a: { value: 0 }, T: { value: 0 }, s: { value: -1 } },
      vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `precision highp float;${V}uniform sampler2D F,B;uniform float a,s;void main(){vec3 c=gl_FrontFacing?texture2D(F,vUv).rgb:texture2D(B,vec2(1.-vUv.x,vUv.y)).rgb;float q=vUv.x+vUv.y*.4-s;c+=vec3(1.,.9,.6)*exp(-q*q*60.)*.09;gl_FragColor=vec4(c,a);}`
    });
    this.lt = new T.CanvasTexture(document.createElement("canvas"));
    this.let = new T.Mesh(new T.PlaneGeometry(0.75, 1), flat(this.lt, t.art));
    this.let.renderOrder = 30;
    sc.add(this.let);
    this.lsh = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { a: { value: 0 } }, vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `precision highp float;${V}uniform float a;void main(){vec2 q=max(abs(vUv-.5)-.36,0.)/.14;gl_FragColor=vec4(.05,.02,.08,a*smoothstep(1.,0.,length(q)));}` }));
    this.lsh.renderOrder = 11;
    sc.add(this.lsh);
    const gm = () => {
      const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: { M: { value: null }, a: { value: 0 }, s: { value: -1 }, T: { value: 0 } },
        vertexShader: V + "void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `precision highp float;${V}uniform sampler2D M;uniform float a,s,T;void main(){vec4 c=texture2D(M,vUv);float q=vUv.x+vUv.y*.25-s;float g=smoothstep(.4,.7,c.r);c.rgb+=vec3(1.,.95,.75)*exp(-q*q*90.)*.9*g*c.a;gl_FragColor=vec4(c.rgb,c.a*a);}`
      }));
      m.renderOrder = 42;
      sc.add(m);
      return m;
    };
    this.g1 = gm();
    this.g2 = gm();
    this.dust();
    this.trail();
  }
  shards() {
    const T = THREE, nx = 26, ny = 35, P = [];
    const rnd = /* @__PURE__ */ (() => {
      let s = 20270101;
      return () => (s = s * 16807 % 2147483647) / 2147483647;
    })();
    this.rnd = rnd;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const ex = i % nx ? 0.42 : 0, ey = j % ny ? 0.42 : 0;
      P.push([(i + (rnd() - 0.5) * 2 * ex) / nx * 0.75 - 0.375, (j + (rnd() - 0.5) * 2 * ey) / ny - 0.5]);
    }
    const tri = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      rnd() < 0.5 ? tri.push([a, b, d], [a, d, c]) : tri.push([a, b, c], [b, d, c]);
    }
    const n = this.nS = tri.length, pos = new Float32Array(n * 9), cen = new Float32Array(n * 9), r4 = new Float32Array(n * 12), bar = new Float32Array(n * 9);
    this.cen = [];
    tri.forEach((t, k) => {
      const p = t.map((i) => P[i]), cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3, R = [rnd(), rnd(), rnd(), rnd()];
      this.cen.push([cx, cy]);
      for (let v = 0; v < 3; v++) {
        pos.set([p[v][0] - cx, p[v][1] - cy, 0], k * 9 + v * 3);
        cen.set([cx, cy, 0], k * 9 + v * 3);
        r4.set(R, k * 12 + v * 4);
        bar[k * 9 + v * 3 + v] = 1;
      }
    });
    const g = this.sG = new T.BufferGeometry(), A = (k, a, s) => g.setAttribute(k, new T.BufferAttribute(a, s));
    A("position", pos, 3);
    A("cen", cen, 3);
    A("rn", r4, 4);
    A("bar", bar, 3);
    A("t1", new Float32Array(n * 12), 4);
    A("t2", new Float32Array(n * 12), 4);
    this.sU = { C: { value: this.t.cardbg }, L: { value: null }, p: { value: new T.Vector4(0, 0, 0, 0) }, T: { value: 0 }, H: { value: new T.Matrix4() }, E: { value: new T.Matrix4() }, W: { value: 1 }, ck: { value: 0 }, im: { value: new T.Vector2(-0.1, 0.05) }, sw: { value: new T.Vector3(0.5, 0.25, 0) }, lit: { value: 0 }, al: { value: 1 }, sk: { value: 0 } };
    const vs = `attribute vec3 cen,bar;attribute vec4 rn,t1,t2;uniform vec4 p;uniform float T,W,sk;uniform mat4 H,E;uniform vec2 im;uniform vec3 sw;varying vec2 vUv,vLv;varying vec3 vB,vN;varying float vG,vD,vR,vE;
      float es(float x){x=clamp(x,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
      mat3 ra(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}
      void main(){vUv=vec2((cen.x+position.x)/.75+.5,cen.y+position.y+.5);vLv=vec2(1.-vUv.x,vUv.y);vB=bar;vR=rn.x;
        float di=length(cen.xy-im);vD=di;
        float a=clamp(p.x*1.35-di*.3-rn.x*.05,0.,1.),b=es(p.y*1.5-rn.y*.5),c=es(p.z*1.5-rn.z*.5),e=es(p.w*1.55-rn.w*.35-(1.-vUv.y)*.2);
        vec3 h=(H*vec4(cen,1.)).xyz,l=(E*vec4(cen,1.)).xyz;
        vec3 out1=normalize(vec3(cen.xy-im,.22+rn.y*.5))*(.35+rn.z*.9);
        float g=6.2832*rn.y+T*(.55+rn.x*.5),R=(.45+rn.z*.75)*sw.x*2.;
        vec3 sp=vec3(cos(g)*R,sw.y+(rn.w-.5)*1.25+sin(T*.7+rn.x*6.3)*.06,-1.05+sin(g)*(.95+rn.z*.5));
        float af=1.-pow(1.-a,3.);vec3 q=mix(h+out1*af*vec3(W,1.,1.),sp,es(a*1.15-.2));
        vec3 w1=t1.xyz+vec3(0.,0.,.012*sin(T*2.+rn.x*40.));vec3 w2=t2.xyz+vec3(0.,0.,.012*sin(T*2.+rn.x*40.));
        vec3 cu=vec3(sin(rn.x*31.),cos(rn.y*37.),sin(rn.z*41.));
        q=mix(q,w1,b)+cu*sin(b*3.1416)*.16;q=mix(q,w2,c)+cu.yzx*sin(c*3.1416)*.24;q=mix(q,l,e)+cu.zxy*sin(e*3.1416)*.16;
        float k=es(a*1.6)*(1.-e);float sp2=(1.-b*.72);
        float ang=(rn.x*2.-1.)*(T*3.4*sp2+a*9.)*k;ang=mix(ang,sin(T*2.6+rn.y*30.)*.75,b*(1.-e));ang*=(1.-e);
        vec3 ax=normalize(cu+vec3(.01,.3,.02));mat3 M=ra(ax,ang);
        float s=mix(1.,.82,k);s=mix(s,t1.w*(.75+rn.w*.7),b);s=mix(s,t2.w*(.75+rn.w*.7),c);s*=1.-.62*sk;s=mix(s,1.,e);
        mat3 B=mat3(H);if(e>0.)B=mat3(E);float cs=mix(length(H[0].xyz),1.,b*(1.-e));if(e>0.)cs=mix(1.,length(E[0].xyz),e);
        vec3 lp=M*(position*s);vec3 nn=M*vec3(0.,0.,1.);
        vec3 o=(k<.001||e>.999)?B*lp:mix(B*lp,lp*cs*(b>0.?1.:length(H[0].xyz)),1.-step(1.,e));
        if(e>0.){float f=e;vec3 z=B*lp;o=mix(lp*cs,z,f);}
        else if(b<=0.)o=mix(mat3(H)*lp,lp*length(H[0].xyz),es(k));
        vN=nn;vG=clamp(b*1.3,0.,1.)*(1.-smoothstep(.55,.95,e));vE=e;
        gl_Position=projectionMatrix*viewMatrix*vec4(q+o,1.);}`;
    this.sm = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, uniforms: this.sU, vertexShader: vs, fragmentShader: `precision highp float;varying vec2 vUv,vLv;varying vec3 vB,vN;varying float vG,vD,vR,vE;uniform sampler2D C,L;uniform vec4 p;uniform float ck,T,lit,al;
      void main(){float f=min(vB.x,min(vB.y,vB.z));float ew=fwidth(f);
        vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float sp=pow(max(0.,dot(n,normalize(vec3(.35,.5,.8)))),14.);
        vec3 go=mix(vec3(.50,.27,.06),vec3(1.,.79,.36),.35+.65*abs(n.z))+vec3(1.,.95,.75)*sp*1.1;
        vec3 c=texture2D(C,vUv).rgb;float bk=step(.001,p.x);
        if(!gl_FrontFacing&&vE<=0.)c=go*.95;
        c+=vec3(1.,.9,.7)*sp*.5*bk*(1.-vE);
        c=mix(c,go*(.85+.35*vR),vG);
        if(vE>0.)c=mix(c,texture2D(L,vUv).rgb,smoothstep(.25,.9,vE));
        float ed=1.-smoothstep(ew*.6,ew*1.9,f);
        c+=vec3(1.,.8,.45)*ed*bk*.55*(1.-smoothstep(.6,1.,vE));
        gl_FragColor=vec4(c,al);}` }));
    this.sm.frustumCulled = false;
    this.sm.renderOrder = 10;
    this.sc.add(this.sm);
    this.ck = new T.Mesh(g, new T.ShaderMaterial({
      side: T.DoubleSide,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: this.sU,
      vertexShader: `attribute vec3 cen,bar;attribute vec4 rn;uniform mat4 H;uniform vec2 im;varying vec3 vB;varying float vD,vR;varying vec2 vP;void main(){vB=bar;vP=cen.xy+position.xy-im;vD=length(vP);vR=rn.x;gl_Position=projectionMatrix*viewMatrix*H*vec4(cen.xy+position.xy,.075,1.);}`,
      fragmentShader: `precision highp float;varying vec3 vB;varying float vD,vR;varying vec2 vP;uniform float ck,T;float h(float n){return fract(sin(n*91.7)*43758.5);}
      float n1(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f)-.5;}
      void main(){float a=atan(vP.y,vP.x)/6.28318+.5,r=vD,N=15.;float w=fwidth(vP.x)+fwidth(vP.y);float L=0.,G=0.;
        float fr=ck*(.7+.6*h(floor(a*N)+3.));
        for(int k=0;k<2;k++){float M=k==0?N:N*2.;float o=k==0?0.:.16;float A=a*M,c=floor(A);for(int j=-1;j<=1;j++){float id=mod(c+float(j)+M,M);float ln=.35+.9*h(id*3.1+float(k)*7.);float ce=c+float(j)+.5+(h(id+float(k)*20.)-.5)*.6;float d=(A-ce)+n1(r*13.+id*9.)*.42*smoothstep(0.,.1,r)+n1(r*37.+id*5.)*.12;float dd=abs(d)/M*6.28318*r;float on=smoothstep(o-.001,o+.02,r)*step(r,min(fr,ln));float th=w*(.12+.5*(1.-r/ln));L+=(1.-smoothstep(th*.4,th*1.5,dd))*on*(k==0?.95:.5);G+=exp(-dd*110.)*on*.09;}}
        float q=a*N,s=floor(q);for(int k=0;k<6;k++){float f=float(k);float R=.045+.075*f+.05*(h(f*5.+s)-.5)+.03*(fract(q)-.5)*(h(s+f*2.)-.5)*3.;float on=step(R,fr)*step(.32+.07*f,h(s*1.7+f*11.));L+=(1.-smoothstep(w*.05,w*.75,abs(r-R)))*on*.6;}
        float f=min(vB.x,min(vB.y,vB.z)),ew=fwidth(f);float e=(1.-smoothstep(ew*.3,ew*1.4,f))*smoothstep(.85,1.15,ck)*smoothstep(.9,.1,r)*.28;
        float gl=exp(-r*10.)*min(1.,ck*3.);vec3 c=vec3(1.,.96,.86)*(min(L,1.2)+e)+vec3(1.,.72,.34)*(G+gl*.5)+vec3(1.,.8,.5)*step(r,fr)*vR*.05;gl_FragColor=vec4(c,1.);}`
    }));
    this.ck.frustumCulled = false;
    this.ck.renderOrder = 28;
    this.sc.add(this.ck);
  }
  dust() {
    const T = THREE, n = this.nD = innerWidth < 700 ? 2600 : 4200, g = this.dG = new T.BufferGeometry(), r = this.rnd, R = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) R[i] = r();
    g.setAttribute("position", new T.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("rn", new T.BufferAttribute(R, 4));
    g.setAttribute("t1", new T.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("t2", new T.BufferAttribute(new Float32Array(n * 3), 3));
    this.dU = { p: this.sU.p, T: this.sU.T, sw: this.sU.sw, px: { value: 1 }, a: { value: 0 }, lc: { value: new T.Vector2() } };
    this.dm = new T.Points(g, new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: T.AdditiveBlending,
      uniforms: this.dU,
      vertexShader: `attribute vec4 rn;attribute vec3 t1,t2;uniform vec4 p;uniform float T,px,a;uniform vec3 sw;uniform vec2 lc;varying float vA;
      float es(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
      void main(){float b=es(p.y*1.6-rn.y*.6),c=es(p.z*1.6-rn.z*.6),e=es(p.w*1.4-rn.w*.4);
        float g=6.2832*rn.x+T*(.7+rn.w*.8),R=(.25+rn.z*1.05)*sw.x*2.;vec3 s=vec3(cos(g)*R,sw.y+(rn.y-.5)*1.8+sin(T*.5+rn.w*9.)*.1,-1.+sin(g)*1.3);
        vec3 cu=vec3(sin(rn.x*31.),cos(rn.y*37.),sin(rn.z*41.));vec3 q=mix(s,t1,b)+cu*sin(b*3.14)*.2;q=mix(q,t2,c)+cu.yzx*sin(c*3.14)*.3;
        vec3 fl=vec3((rn.x-.5)*sw.x*5.,mod(rn.y*2.6-T*(.03+rn.z*.05),2.6)-1.3,-.9+rn.w*1.2);q=mix(q,fl,e);
        float st=b*(1.-e);q+=cu*.006*sin(T*3.+rn.w*50.)*st;
        float tw=.45+.55*sin(T*(3.+rn.x*6.)+rn.y*60.);vA=a*tw*mix(.75,.62,st)*(1.-e*.45);
        vec4 mv=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*mix(.010+rn.z*rn.z*.022,.0095+rn.z*.006,st)/-mv.z;}`,
      fragmentShader: "precision highp float;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float k=exp(-r*r*5.)+.6*smoothstep(.35,.0,r);gl_FragColor=vec4(vec3(1.,.74,.32)*k*vA,1.);}"
    }));
    this.dm.frustumCulled = false;
    this.dm.renderOrder = 43;
    this.sc.add(this.dm);
    const m = 110, pg = new T.InstancedBufferGeometry();
    const base = new T.PlaneGeometry(1, 1, 2, 2);
    pg.index = base.index;
    pg.setAttribute("position", base.attributes.position);
    pg.setAttribute("uv", base.attributes.uv);
    const q = new Float32Array(m * 4);
    for (let i = 0; i < m * 4; i++) q[i] = r();
    pg.setAttribute("rn", new T.InstancedBufferAttribute(q, 4));
    pg.instanceCount = m;
    this.pU = { T: this.sU.T, a: { value: 0 }, w: { value: 1 }, m: { value: 0 }, k1: { value: new T.Vector3(1, 0.6, 0.68) }, k2: { value: new T.Vector3(1, 0.9, 0.9) }, sn: { value: 0 } };
    this.pm = new T.Mesh(pg, new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: this.pU,
      vertexShader: `attribute vec4 rn;uniform float T,w;varying vec2 vUv;varying float vS;void main(){vUv=uv;float t=T*(.05+rn.x*.05)+rn.y;float y=1.45-fract(t)*2.9;vec3 c=vec3((rn.z-.5)*w*3.2+sin(T*.6+rn.w*20.)*.12,y,-1.6+rn.w*2.);
        float a=T*(1.+rn.x*1.4)+rn.y*20.,b=T*(.7+rn.z)+rn.w*20.;vec3 p=position;p.z+=.25*(p.x*p.x+p.y*p.y)*2.;p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;p.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.xz;p.yz=mat2(cos(a*.7),sin(a*.7),-sin(a*.7),cos(a*.7))*p.yz;vS=.72+.28*abs(cos(b));gl_Position=projectionMatrix*viewMatrix*vec4(c+p*(.022+rn.x*.022),1.);}`,
      fragmentShader: `precision highp float;varying vec2 vUv;varying float vS;uniform float a,m,sn;uniform vec3 k1,k2;void main(){vec2 p=(vUv-.5)*2.;float rr=length(p);p.y=p.y*.9;float w=.62*sqrt(max(0.,1.-p.y*p.y))*(1.-.34*p.y*-1.*.9);float notch=smoothstep(.0,.05,abs(p.x)*.9+(.80-p.y));float k=smoothstep(w,w-.12,abs(p.x))*notch;k=mix(k,smoothstep(1.,.1,rr)*.8,sn);vec3 c=mix(k1,k2,smoothstep(-1.,.8,p.y))*vS;c*=mix(vec3(.85,.85,1.),vec3(1.05,.97,.92),m);gl_FragColor=vec4(c,k*a*.92);}`
    }));
    this.pm.frustumCulled = false;
    this.pm.renderOrder = 44;
    this.sc.add(this.pm);
  }
  trail() {
    const T = THREE, N = this.nT = 90, g = new T.BufferGeometry();
    this.th = [];
    const p = new Float32Array(N * 6), u = new Float32Array(N * 4), ix = [];
    for (let i = 0; i < N; i++) {
      u.set([i / (N - 1), 0, i / (N - 1), 1], i * 4);
      if (i < N - 1) {
        const a = i * 2;
        ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    g.setAttribute("position", new T.BufferAttribute(p, 3));
    g.setAttribute("uv", new T.BufferAttribute(u, 2));
    g.setIndex(ix);
    this.tm = new T.Mesh(g, new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { a: { value: 0 }, T: this.sU.T },
      vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",
      fragmentShader: `precision highp float;varying vec2 vUv;uniform float a,T;float h(float n){return fract(sin(n)*43758.5);}void main(){float y=vUv.y;float s=0.;for(int i=0;i<7;i++){float f=float(i);float c=.1+.8*h(f*7.3)+.05*sin(vUv.x*9.+f*2.);s+=exp(-pow((y-c)*(16.+20.*h(f)),2.))*(.35+.65*h(f*3.1));}float k=pow(1.-vUv.x,1.35)*smoothstep(0.,.03,vUv.x);gl_FragColor=vec4(vec3(1.,.66,.24)*s*k*a*.95+vec3(1.,.9,.6)*pow(s,3.)*k*a*.12,1.);}`
    }));
    this.tm.frustumCulled = false;
    this.tm.renderOrder = 19;
    this.sc.add(this.tm);
  }
  // ── 宛名・文面を入れる ──
  setCard(d) {
    this.d = d;
    const T = THREE, W = this.W, ls = [];
    const to = (d.to || "").trim();
    if (d.co) ls.push({ s: d.co, k: 0.46 });
    ls.push({ s: to ? to + (d.hon ? " " + d.hon : "") : "あなたへ", k: 1 });
    const land = W > 1.5;
    this.nw = Math.min(W * 0.92, 2.5);
    this.nh = land ? 0.74 : 0.7;
    this.ny = 1 - (land ? 0.12 : Math.min(0.24, 58 / (this.phh / 2))) - this.nh / 2;
    const mk = (lines, mesh, at, dt) => {
      const G = goldText(lines, this.nw / this.nh);
      const tx = new T.CanvasTexture(G.c);
      tx.anisotropy = 4;
      if (mesh.material.uniforms.M.value) mesh.material.uniforms.M.value.dispose();
      mesh.material.uniforms.M.value = tx;
      mesh.scale.set(this.nw, this.nh, 1);
      mesh.position.set(0, this.ny, 0);
      const P = G.pts.length ? G.pts : [[0, 0]], r = this.rnd, a = this.sG.attributes[at].array, b = this.dG.attributes[at].array, fs = G.size * this.nh;
      const sc = Math.min(0.6, fs * 1.5);
      const pick = (n) => {
        const o = [];
        for (let i = 0; i < n; i++) o.push(P[Math.min(P.length - 1, (i + r()) / n * P.length | 0)]);
        return o;
      };
      const S = pick(this.nS).sort((p, q) => p[0] - q[0]), od = this.cen.map((c, i) => i).sort((i, j) => this.cen[i][0] - this.cen[j][0]);
      od.forEach((k, i) => {
        const q = S[i];
        for (let v = 0; v < 3; v++) a.set([q[0] * this.nw, q[1] * this.nh + this.ny, 0.02 + 0.03 * r(), sc], k * 12 + v * 4);
      });
      pick(this.nD).forEach((q, i) => b.set([q[0] * this.nw, q[1] * this.nh + this.ny, 0.05], i * 3));
      this.sG.attributes[at].needsUpdate = true;
      this.dG.attributes[at].needsUpdate = true;
    };
    mk(ls, this.g1, "t1");
    mk([{ s: cut(d.g || "謹賀新年", " "), k: 1 }, { s: "令和九年 ひつじ年", k: [...d.g || ""].length > 6 ? 0.55 : 0.34 }], this.g2, "t2");
    this.lc = drawLetter(d, this.lc);
    this.lt.dispose();
    this.lt = new T.CanvasTexture(this.lc);
    this.lt.anisotropy = this.R.capabilities.getMaxAnisotropy();
    this.let.material.uniforms.F.value = this.lt;
    this.sU.L.value = this.lt;
  }
  resize(w, h) {
    this.R.setSize(w, h, false);
    this.pw = w;
    this.phh = h;
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
    const W = this.W = 2 * w / h;
    const u = this.bg.material.uniforms.c.value, z = 1 / 1.07;
    if (W < 2) u.set(W / 2 * z, z, 0.5, 0.5);
    else u.set(z, 2 / W * z, 0.5, 0.5 - Math.max(0, 0.5 - 1 / W) * 0.02);
    const px = h / 2;
    this.dU.px.value = h * this.R.getPixelRatio() / 2 * this.D;
    this.sU.sw.value.set(Math.min(W * 0.3, 0.95), 0.2, 0);
    this.sU.W.value = Math.min(1, W / 1.6);
    this.pU.w.value = Math.max(W, 1.2);
    const L = this.L = {};
    L.ch = Math.min(1.46, W * 0.82 / 0.75, Math.max(0.9, 2 - 205 / px));
    L.cy = 0.04;
    const btm = Math.min(0.42, 88 / px), top = 56 / px;
    if (W > 1.75) {
      L.lh = Math.min(2 - top - btm + 0.02, 1.72);
      L.lx = -Math.min(0.42, W * 0.13);
      L.ly = 1 - top - L.lh / 2;
      const lft = L.lx + L.lh * 0.375;
      const room = W / 2 - lft;
      L.fs = Math.min(1.25, room * 0.92 / 0.55);
      L.fx = lft + room * 0.5 + 0;
      L.fy = -1 + btm + 0.03;
      L.over = 0;
    } else {
      const sh = Math.max(0.42, Math.min(0.62, 2 - top - btm - W * 0.9 / 0.75 + 0.1));
      L.lh = Math.min(W * 0.92 / 0.75, 2 - top - btm - sh * 0.76);
      L.lx = 0;
      L.ly = 1 - top - L.lh / 2;
      L.fs = sh;
      L.fx = W / 2 - sh * 0.36;
      L.fy = -1 + btm + 0;
      L.over = 1;
    }
    L.ss = Math.min(W * 1.05, W > 1.75 ? 1.22 : 1.12);
    L.sy = -0.9;
    L.Rx = Math.min(W * 0.5 - 0.3, 1.05);
    if (L.Rx < 0.2) L.Rx = 0.2;
    if (this.d) this.setCard(this.d);
  }
  go(s) {
    this.state = s;
    this.st = 0;
    this.ev = {};
    this.on[s] && this.on[s]();
    if (s === "idle") {
      this.th = [];
      this.shake = 0;
      this.flash = 0;
      this.flip = 0;
      this.flipT = 0;
    }
  }
  once(k, t, f) {
    if (this.st >= t && !this.ev[k]) {
      this.ev[k] = 1;
      f && f();
    }
  }
  tap(x, y) {
    if (this.state === "idle" && this.st > 0.4) this.go("notice");
    else if (this.state === "notice" && this.st > 1.2) this.go("charge");
    else if (this.state === "letter") {
      const p = this.hit(x, y);
      if (p === "sheep") return "sheep";
      if (p === "letter") {
        this.flipT = this.flipT ? 0 : 1;
        this.snd.play("paper");
      }
      return p;
    }
  }
  hit(x, y) {
    const wx = (x / this.pw - 0.5) * this.W, wy = 1 - 2 * y / this.phh, L = this.L;
    if (Math.abs(wx - L.fx) < L.fs * 0.3 && wy > L.fy - 0.03 && wy < L.fy + L.fs * 0.72) return "sheep";
    if (Math.abs(wx - L.lx) < L.lh * 0.375 && Math.abs(wy - L.ly) < L.lh / 2) return "letter";
    return null;
  }
  bow() {
    this.hop = 0;
    this.snd.play("meh");
  }
  // ── 羊の姿勢（a→b を m で混ぜる） ──
  pose(a, b, m) {
    const u = this.sh.material.uniforms, o = { rear: -50 / 1152, run: 0 };
    u.A.value = this.t[a];
    u.B.value = this.t[b || a];
    u.m.value = m || 0;
    u.oa.value = o[a] || 0;
    u.ob.value = o[b || a] || 0;
  }
  seq(t, k) {
    let i = 0;
    while (i + 1 < k.length && t >= k[i + 1][0]) i++;
    const c = k[i], p = k[i - 1];
    const f = 0.13;
    if (p && t < c[0] + f) this.pose(p[1], c[1], (t - c[0]) / f);
    else this.pose(c[1]);
  }
  step(dt) {
    const cl = (x2, a = 0, b = 1) => x2 < a ? a : x2 > b ? b : x2, ss = (a, b, x2) => {
      x2 = cl((x2 - a) / (b - a));
      return x2 * x2 * (3 - 2 * x2);
    }, mix = (a, b, t2) => a + (b - a) * t2, PI = Math.PI, sin = Math.sin, cos = Math.cos;
    let S = this.state;
    const L = this.L, W = this.W;
    const slow = S === "show" ? mix(0.42, 1, ss(0.12, 0.75, this.st)) : 1;
    const d = dt * slow;
    this.st += d;
    this.T += d;
    this.hop += dt;
    const t = this.st, Tm = this.T;
    this.px += (this.tx - this.px) * Math.min(1, dt * 3.5);
    this.py += (this.ty - this.py) * Math.min(1, dt * 3.5);
    this.shake *= Math.exp(-dt * 5);
    this.flash *= Math.exp(-dt * 3.6);
    const bu = this.bg.material.uniforms, su = this.sh.material.uniforms, p = this.sU.p.value, sh = this.sh, sn = this.snd;
    let dawn = 0, sun = 0, sunY = 0.5, dim = 0.34, speed = 0.02, tint = [1, 1, 1], rim = 0, sq = 0, ln = 0, br = 1, wipe = 0, x = 0, y = 0, z = 0, s = L.ch, fl = 1, ry = 0, shad = 0, pf = 0, dust = 0, trail = 0, pet = 0, al = 1, gl = 0;
    p.set(0, 0, 0, 0);
    let ck = 0, g1 = 0, g2 = 0, letA = 0, cardVis = 1;
    const fe = S === "idle" ? ss(0, 1.4, t) : 1;
    const cp = new THREE.Vector3(0, L.cy + sin(Tm * 0.8) * 0.012, (1 - fe) * -1.2), cr = new THREE.Euler(sin(Tm * 0.55) * 0.05 - this.py * 0.22, cos(Tm * 0.47) * 0.1 + this.px * 0.32 + (1 - fe) * 1.1, sin(Tm * 0.4) * 0.012);
    const inCard = () => {
    };
    if (S === "idle") {
      this.pose("stand");
    }
    if (S === "notice") {
      this.once("a", 0.02, () => sn.play("tap"));
      this.once("b", 0.32, () => sn.play("meh"));
      this.seq(t, [[0, "stand"], [0.28, "talk"], [2.3, "stand"]]);
      const j = cl((t - 0.2) / 0.42);
      y = sin(j * PI) * 0.055;
      sq = -0.03 * sin(j * PI) + 0.05 * sin(cl((t - 0.6) / 0.25) * PI);
      cr.x += sin(cl(t / 0.5) * PI) * -0.1;
      if (t > 5.2) this.go("charge");
    }
    if (S === "charge") {
      const h1 = 0.62;
      this.seq(t, [[0, "stand"], [0.1, "hoof"], [0.4, "stand"], [0.62, "hoof"], [0.92, "stand"], [1.12, "look"], [1.42, "charge"]]);
      [0.38, 0.9].forEach((q, i) => this.once("h" + i, q, () => {
        sn.play("hoof");
        this.shake = 0.1;
      }));
      br = 0.5;
      cr.x *= 0.4;
      cr.y = mix(cr.y, 0, ss(0.5, 1.4, t));
      const back = ss(1.1, 1.85, t), hit = cl((t - 1.92) / 0.13), rb = ss(2.05, 2.5, t);
      z = -0 + 0 * back;
      s = L.ch * (1 - 0.16 * back + 0.16 * hit + 0.1 * hit * (1 - rb));
      x = back * 0.06 * L.ch * (1 - hit) - hit * 0.02;
      ln = 0.05 * back * (1 - hit) - 0.07 * hit * (1 - rb);
      y = -0.01 * back;
      this.once("hit", 2.05, () => {
        this.shake = 1;
        this.flash = 0.35;
        sn.play("crack");
      });
      ck = t < 2.05 ? 0 : 0.42 * (1 - Math.exp(-(t - 2.05) * 9)) + 0.75 * ss(2.35, 3, t);
      if (t > 2.05) {
        cr.x += -0.16 * Math.exp(-(t - 2.05) * 4) * cos((t - 2.05) * 15);
      }
      this.once("grow", 2.38, () => sn.play("creak"));
      this.shake = Math.max(this.shake, 0.22 * ss(2.4, 3, t) * (t < 3.05 ? 1 : 0));
      gl = 0.12 * ss(2.4, 3.05, t);
      dim = 0.34 + 0.12 * ss(1, 2, t);
      if (t > 3.05) {
        this.shake = 1.5;
        this.flash = 1.15;
        sn.play("shatter");
        sn.music("run");
        this.go("show");
        S = "show";
        this.cp = cp.clone();
        this.cr = cr.clone();
        this.th = [];
      }
    }
    if (S === "show" || S === "letter") {
      const t2 = S === "letter" ? 30 : this.st;
      if (this.cp) {
        cp.copy(this.cp);
        cr.copy(this.cr);
      }
      p.x = cl(t2 / 1.9);
      const A = 1.25, B = 5.5;
      dust = ss(0, 0.5, t2);
      pf = ss(1.2, 2.6, t2);
      const night = [0.74, 0.72, 1.04];
      tint = night.map((v, i) => mix(1, v, ss(0.2, 1.2, t2)));
      rim = 0.7;
      speed = 0.02 + 0.34 * ss(0.5, 1.6, t2) * (1 - ss(4.9, 5.6, t2));
      trail = ss(0.7, 1.3, t2) * (1 - ss(5.8, 7.6, t2));
      const fy = L.sy, fs = L.ss;
      if (t2 < A) {
        const q = t2 / A, e = 1 - (1 - q) * (1 - q);
        const y0 = L.cy + L.ch * (-0.5 + (1152 - 988) / 1152);
        x = mix(0, 0.04, e);
        z = mix(0.05, 0.5, e);
        y = mix(y0, -0.42, e) + sin(q * PI) * 0.34;
        s = mix(L.ch, Math.min(fs, W * 0.92), e);
        fl = 1;
        this.seq(t2, [[0, "charge"], [0.07, "run"]]);
        ln = -0.04 * sin(q * PI);
        ry = 0;
      } else if (t2 < B) {
        const q = (t2 - A) / (B - A), e = q * q * (3 - 2 * q) * 0.35 + q * 0.65, a = PI / 2 + e * PI * 2;
        x = cos(a) * L.Rx + 0.04 * (1 - e);
        z = -1.45 + sin(a) * 1.95 * 1;
        y = mix(-0.42, fy, ss(0.8, 1, q)) + (1 - sin(a)) * 0.26 * (1 - ss(0.9, 1, q)) + 0;
        s = Math.min(fs, W * 0.92);
        s = mix(s, fs, ss(0.8, 1, q));
        const gp = t2 * 2.5 * PI * 2 * 0.9, gg = 0.5 + 0.5 * sin(gp);
        this.pose("run", "charge", ss(0.2, 0.8, gg));
        y += Math.abs(sin(gp * 0.5 + 0.6)) * 0.075;
        br = 0;
        const dx = -sin(a);
        fl = cl(-dx * 5.2, -1, 1);
        if (Math.abs(fl) < 0.12) fl = 0.12 * (fl < 0 ? -1 : 1);
        for (let i = 0; i < 12; i++) this.once("g" + i, A + 0.05 + i * 0.355, () => sn.play("gallop"));
      } else {
        x = 0;
        y = fy;
        z = 0;
        s = fs;
        const l = t2 - B;
        sq = 0.12 * Math.exp(-l * 7) * cos(l * 13);
        this.once("land", B, () => {
          this.shake = 0.45;
          sn.play("land");
        });
        this.seq(t2, [[B, "charge"], [B + 0.1, "stand"], [B + 0.85, "rear"], [B + 2.05, "stand"], [B + 2.8, "stand"]]);
        const r = t2 - B - 0.85;
        if (r > 0 && r < 1.3) {
          y += sin(cl(r / 1.2) * PI) * 0.1;
        }
        this.once("sun", B + 1.15, () => {
          sn.play("sun");
          sn.music("sun");
          this.flash = 0.55;
          this.shake = 0.35;
        });
        shad = ss(0, 0.2, l);
        wipe = ss(B + 2, B + 3.4, t2);
        this.once("dr", B + 2.1, () => sn.play("suzu"));
        if (wipe >= 1) {
          const q = Tm % 7;
          this.pose("dress", "dtalk", 0);
        }
        const yo = cl(this.hop / 0.5);
        if (S === "letter") {
        }
      }
      z = Math.min(z, 0.5);
      const sr = ss(B + 1.05, B + 3.6, t2);
      dawn = ss(B + 0.7, B + 3.4, t2);
      sun = ss(B + 1, B + 1.6, t2) * 1;
      sunY = mix(0.486, 0.458, ss(B + 1.05, B + 5, t2));
      dim = mix(0.3, 0.04, dawn);
      const dt3 = [1.06, 0.97, 0.9];
      tint = tint.map((v, i) => mix(v, dt3[i], dawn));
      rim = mix(0.5, 1.15, dawn);
      pet = ss(B + 1.6, B + 3.5, t2);
      const n0 = B + 1.35, g0 = n0 + 5.3, l0 = g0 + 5;
      p.y = cl((t2 - n0) / 2.1);
      p.z = cl((t2 - g0) / 1.7);
      p.w = cl((t2 - l0) / 2.1);
      this.once("n", n0 + 0.2, () => sn.play("gather"));
      this.once("n2", n0 + 1.9, () => {
        sn.play("bell");
        this.flash = Math.max(this.flash, 0.16);
        this.on.name && this.on.name();
      });
      this.once("gr", g0, () => sn.play("gather"));
      this.once("g2", g0 + 1.6, () => {
        sn.play("bell");
        this.flash = Math.max(this.flash, 0.16);
      });
      this.once("l", l0, () => {
        sn.play("gather");
        sn.music("calm");
      });
      this.once("l2", l0 + 2, () => {
        sn.play("done");
      });
      g1 = ss(n0 + 1.45, n0 + 2.1, t2) * (1 - ss(g0 - 0.05, g0 + 0.35, t2));
      g2 = ss(g0 + 1.15, g0 + 1.75, t2) * (1 - ss(l0 - 0.05, l0 + 0.35, t2));
      this.g1.material.uniforms.s.value = -0.3 + (t2 - n0 - 1.9) / 1.6;
      this.g2.material.uniforms.s.value = -0.3 + (t2 - g0 - 1.6) / 1.6;
      this.sU.sk.value = Math.max(g1, g2);
      letA = ss(l0 + 1.95, l0 + 2.2, t2);
      if (letA >= 1) cardVis = 0;
      const mv = ss(l0 + 0.1, l0 + 1.7, t2);
      if (mv > 0) {
        const h = Math.abs(sin(mv * PI * 3)) * (mv < 1 ? 1 : 0);
        x = mix(x, L.fx, mv);
        y = mix(y, L.fy, mv) + h * 0.06;
        s = mix(s, L.fs, mv);
        shad = mix(shad, 0.7, mv);
        sun *= mix(1, 0.75, mv);
        [0.33, 0.66, 1].forEach((q, i) => this.once("w" + i, l0 + 0.1 + q * 1.3, () => sn.play("hoof")));
      }
      if (S === "show" && t2 > l0 + 2.6) {
        this.go("letter");
      }
      if (S === "letter") {
        const hp = cl(this.hop / 0.9);
        if (hp < 1) {
          y += Math.abs(sin(hp * PI * 2)) * 0.07 * (1 - hp * 0.5);
          sq += 0.05 * sin(hp * PI * 4);
        }
        const tk = this.hop < 1.3 ? 1 : 0;
        this.tk = (this.tk || 0) + (tk - (this.tk || 0)) * Math.min(1, dt * 14);
        this.pose("dress", "dtalk", this.tk);
        su.X.value = this.t.dress;
        wipe = 0;
      }
      pf *= mix(1, 0.9, mv);
    }
    const Hm = new THREE.Matrix4().compose(cp, new THREE.Quaternion().setFromEuler(cr), new THREE.Vector3(L.ch, L.ch, L.ch));
    this.sU.H.value.copy(Hm);
    if (S === "idle" || S === "notice" || S === "charge") {
      const f = new THREE.Vector3(x / L.ch, -0.5 + (1152 - 988) / 1152 + y / L.ch, 0.035 + z).applyMatrix4(Hm);
      sh.position.copy(f);
      sh.rotation.copy(cr);
      sh.renderOrder = 20;
      const q = s;
      sh.scale.set(q, q, q);
      this.shadow.position.copy(new THREE.Vector3(0.02, -0.5 + (1152 - 985) / 1152, 0.02).applyMatrix4(Hm));
      this.shadow.rotation.copy(cr);
      this.shadow.scale.set(L.ch * 0.62, L.ch * 0.1, 1);
      shad = 0.55;
    } else {
      sh.position.set(x, y, z);
      sh.rotation.set(0, ry, 0);
      sh.scale.set(s * fl, s, s);
      this.shadow.position.set(x, y + 0.015 * s, z - 0.01);
      this.shadow.rotation.set(0, 0, 0);
      this.shadow.scale.set(s * 0.66, s * 0.1, 1);
      shad *= 0.35;
    }
    const beh = z < -0.6;
    sh.renderOrder = beh ? 8 : 20;
    this.tm.renderOrder = beh ? 7 : 19;
    sh.visible = al > 0;
    su.sq.value = sq;
    su.ln.value = ln;
    su.br.value = this.calm ? 0 : br;
    su.T.value = Tm;
    su.w.value = wipe;
    su.tint.value.set(...tint);
    su.rim.value = rim;
    su.gl.value = gl;
    this.shadow.material.uniforms.a.value = shad;
    const lp = new THREE.Vector3(L.lx, L.ly + sin(Tm * 0.7) * 4e-3, 0), lr = new THREE.Euler(-this.py * 0.05, this.px * 0.09, 0), Em = new THREE.Matrix4().compose(lp, new THREE.Quaternion().setFromEuler(lr), new THREE.Vector3(L.lh, L.lh, L.lh));
    this.sU.E.value.copy(Em);
    this.flip = (this.flip || 0) + ((this.flipT || 0) - (this.flip || 0)) * Math.min(1, dt * 6);
    this.let.visible = letA > 0;
    this.let.position.copy(lp);
    this.let.rotation.set(lr.x, lr.y + this.flip * PI, 0);
    this.let.scale.setScalar(L.lh);
    this.let.material.uniforms.a.value = letA;
    this.let.material.uniforms.s.value = S === "letter" ? -0.4 + this.st % 7 / 7 * 4 : -1;
    this.lsh.position.set(L.lx + 0.01, L.ly - 0.025, -0.02);
    const fw = Math.max(0.05, Math.abs(cos(this.flip * PI)));
    this.lsh.scale.set(L.lh * 0.75 * 1.18 * fw, L.lh * 1.13, 1);
    this.lsh.material.uniforms.a.value = 0.42 * Math.max(letA, ss(0.75, 1, p.w));
    this.sm.visible = !!cardVis;
    this.ck.visible = ck > 0 && S === "charge";
    this.sU.ck.value = ck;
    this.sU.T.value = Tm;
    this.g1.visible = g1 > 0;
    this.g2.visible = g2 > 0;
    this.g1.material.uniforms.a.value = g1;
    this.g2.material.uniforms.a.value = g2;
    this.dU.a.value = dust * (S === "letter" ? 0.5 : 1);
    this.dm.visible = dust > 0;
    this.dm.renderOrder = p.w > 0.4 ? 9 : 43;
    this.pU.a.value = Math.max(pet, 0);
    this.pU.m.value = dawn;
    this.pm.visible = pet > 0;
    if (trail > 0 || this.th.length) {
      if (S === "show") {
        this.th.unshift([x, y + s * 0.36, z - 0.02]);
        if (this.th.length > this.nT) this.th.pop();
      }
      const a = this.tm.geometry.attributes.position.array, n = this.th.length;
      for (let i = 0; i < this.nT; i++) {
        const q = this.th[Math.min(i, n - 1)] || [0, 0, 0], q2 = this.th[Math.min(i + 3, n - 1)] || q, q0 = this.th[Math.max(0, Math.min(i - 3, n - 1))] || q, w = 0.04 + 0.15 * sin(Math.min(1, i / this.nT * 1.1 + 0.05) * PI);
        let ux = q0[0] - q2[0], uy = q0[1] - q2[1], ul = Math.hypot(ux, uy) + 0.02;
        if (ux < 0) {
          ux = -ux;
          uy = -uy;
        }
        const vx = -uy / ul * w, vy = (ux + 0.02) / ul * w;
        a.set([q[0] - vx, q[1] - vy, q[2], q[0] + vx, q[1] + vy, q[2]], i * 6);
      }
      this.tm.geometry.attributes.position.needsUpdate = true;
    }
    this.tm.visible = trail > 0;
    this.tm.material.uniforms.a.value = trail;
    this.puffs.forEach((e, i) => {
      const q = e.q, u = e.material.uniforms;
      e.visible = pf > 0;
      u.a.value = pf * 0.95;
      u.m.value = dawn;
      u.T.value = Tm + i * 40;
      const ww = Math.max(W, 1);
      e.scale.set(ww * q[2] * 0.62, 0.44, 1);
      e.position.set(q[0] * ww + sin(Tm * 0.13 + i * 2) * 0.05 * ww, 1 - 2 * q[1] - 0.16 - 0.04 * i + sin(Tm * 0.4 + i) * 6e-3, 0.02);
    });
    this.ph += dt * speed * slow;
    bu.ph.value = this.ph;
    bu.T.value = Tm;
    bu.m.value = dawn;
    bu.sun.value = sun;
    bu.sy.value = sunY;
    bu.dim.value = dim;
    bu.fl.value = this.calm ? 0 : this.flash * 0.75;
    const c = bu.c.value;
    c.z = 0.5 + this.px * 0.012;
    c.w = 0.5 + this.py * 8e-3;
    const k = this.calm ? 0 : this.shake * 0.028;
    this.cam.position.set(this.px * 0.05 + (Math.random() - 0.5) * k, -this.py * 0.03 + (Math.random() - 0.5) * k, this.D);
    this.cam.lookAt(this.cam.position.x * 0.4, this.cam.position.y * 0.4, 0);
    this.cam.rotation.z = (Math.random() - 0.5) * k * 0.5;
  }
  render() {
    this.R.render(this.sc, this.cam);
  }
  skip() {
    if (this.state !== "letter") {
      this.snd.music("calm");
      this.cp = this.cp || new THREE.Vector3(0, this.L.cy, 0);
      this.cr = this.cr || new THREE.Euler();
      this.th = [];
      this.go("letter");
      this.flash = 0.3;
    }
  }
}
