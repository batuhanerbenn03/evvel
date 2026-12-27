import{C as e,Ct as t,Lt as n,Qt as r,R,S,St as o,T,Xt as c,Zt as v,a,b,et as p,f,g,ht as h,i,it as _,l,m,mt as d,n as x,pt as u,qt as C,r as D,rt as E,s,w,y}from"./index-5XUZevnl.js";var k=class e extends d{constructor(t,S={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let T=this,a=S.color===void 0?new R(8355711):new R(S.color),b=S.textureWidth||512,p=S.textureHeight||512,f=S.clipBias||0,g=S.shader||e.ReflectorShader,h=S.multisample===void 0?4:S.multisample,i=new o,_=new c,l=new c,m=new c,d=new u,x=new c(0,0,-1),D=new v,s=new c,w=new c,y=new v,k=new u,A=new r(b,p,{samples:h,type:E}),j=new n({name:g.name===void 0?`unspecified`:g.name,uniforms:C.clone(g.uniforms),fragmentShader:g.fragmentShader,vertexShader:g.vertexShader});j.uniforms.tDiffuse.value=A.texture,j.uniforms.color.value=a,j.uniforms.textureMatrix.value=k,this.material=j,this.onBeforeRender=function(e,t,n){let r=this.getReflectionCamera(n);if(l.setFromMatrixPosition(T.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),d.extractRotation(T.matrixWorld),_.set(0,0,1),_.applyMatrix4(d),s.subVectors(l,m),s.dot(_)>0&&this.forceUpdate===!1)return;s.reflect(_).negate(),s.add(l),d.extractRotation(n.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(m),w.subVectors(l,x),w.reflect(_).negate(),w.add(l),r.position.copy(s),r.up.set(0,1,0),r.up.applyMatrix4(d),r.up.reflect(_),r.lookAt(w),r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrix.elements[12]*=-1,k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(r.projectionMatrix),k.multiply(r.matrixWorldInverse),k.multiply(T.matrixWorld),i.setFromNormalAndCoplanarPoint(_,l),i.applyMatrix4(r.matrixWorldInverse),D.set(i.normal.x,i.normal.y,i.normal.z,i.constant);let R=r.projectionMatrix;r.isOrthographicCamera?(y.x=(Math.sign(D.x)+R.elements[8])/R.elements[0],y.y=(Math.sign(D.y)+R.elements[9])/R.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(D.x)+R.elements[8])/R.elements[0],y.y=(Math.sign(D.y)+R.elements[9])/R.elements[5],y.z=-1,y.w=(1+R.elements[10])/R.elements[14]),D.multiplyScalar(2/D.dot(y)),R.elements[2]=D.x,R.elements[6]=D.y,r.isOrthographicCamera?(R.elements[10]=D.z-f,R.elements[14]=D.w-1):(R.elements[10]=D.z+1-f,R.elements[14]=D.w),T.visible=!1;let S=e.getRenderTarget(),o=e.xr.enabled,c=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(A),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,r),e.xr.enabled=o,e.shadowMap.autoUpdate=c,e.setRenderTarget(S);let v=n.viewport;v!==void 0&&e.state.viewport(v),T.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),T.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};k.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function A({r:n,sc:r,cam:o,telefon:c}){let v=s(r,{ust:`#6d86a8`,ufuk:`#f4c5a0`,alt:`#d8a58c`});v.u.gun.value.set(-.55,.1,-.8).normalize(),v.u.gunR.value.set(`#ff9a58`),g(n,r,v,.9),r.fog=new p(`#f0bd9c`,260,1500);let u=y([[0,`#7f9ab8`],[.5,`#6d86a8`],[.8,`#33446a`],[1,`#1a2540`]]),C=y([[0,`#f6d3b4`],[.5,`#f4bd95`],[.8,`#d98a6e`],[1,`#8f5f66`]]),E=new k(new t(2600,1400),{textureWidth:Math.min(2048,innerWidth*(c?1.5:1.4))|0,textureHeight:Math.min(2048,innerHeight*(c?1.2:1.4))|0,clipBias:.02,multisample:4,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},dalga:{value:0},derin:{value:new R(`#2f4a57`)},sis:{value:new R}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vU; varying vec3 vW; void main(){ vU = textureMatrix * vec4(position, 1.); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:x+`uniform sampler2D tDiffuse; uniform vec3 derin, sis; uniform float t, dalga; varying vec4 vU; varying vec3 vW;
      void main(){ vec3 V = cameraPosition - vW; float d = length(V); V /= d; vec2 q = vW.xz; float n1 = gr(q * vec2(.16, .5) + t * vec2(.1, .35)) + .5 * gr(q * vec2(.5, 1.5) - t * vec2(.2, .5)), n2 = gr(q * vec2(.2, .42) + 40. - t * vec2(.13, .28));
      vec2 k = (vec2(n2 - .5, n1 - .75)) * dalga / (1. + d * .006); vec2 uv = vU.xy / vU.w + k * vec2(.03, .085); vec3 c = texture2D(tDiffuse, uv).rgb; float f = .3 + .7 * pow(1. - max(V.y, 0.), 3.); f = mix(.93, f, smoothstep(.0, 1., dalga) * .55);
      c = mix(derin, c, f); c = mix(c, sis, smoothstep(500., 1300., d)); gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}});E.rotation.x=-Math.PI/2,E.position.z=700,r.add(E);let A=E.material.uniforms,j=[];for(let e=0;e<=26;e++){let t=S(.62,2.52,e/26);j.push([Math.cos(t)*62,Math.sin(t)*62-66])}for(let e=26;e>=0;e--){let t=S(.62,2.52,e/26);j.push([Math.cos(t)*47,Math.sin(t)*47-66])}let M=f({taban:j,kat:9,h:3.4,cikma:2.1,modul:3.4,cam:`#61717a`,doseme:`#fff6ea`});M.position.y=1.6,M.u.dolu.value=.66,M.yerles((e,t)=>{t.y=e*3.4;let n=e>6?1-(e-6)*.035:1;t.s=n,t.z=(1-n)*-14}),r.add(M);let N=new D;N.kutu(320,1.9,90,`#cdbda6`,0,-.3,-40).kutu(320,.25,5,`#a98662`,0,1.6,7).kutu(46,.3,4,`#a98662`,30,.7,26,0,Math.PI/2);for(let e=0;e<12;e++)N.boru(.16,.16,2.4,`#7d6248`,e%2?28.2:31.8,-1.4,10+(e>>1)*7.5);N.kutu(9,.9,2.6,`#f7f2e8`,36,.1,34,.4,Math.PI/2).kutu(4,.8,1.9,`#33434c`,36,1,33,.3,Math.PI/2),r.add(N.bitir(m(`#fff`,.85)));let P=i(Array.from({length:46},(e,t)=>[(t%2?1:-1)*(58+80*T(t)),1.6,-4-40*T(t+.3),7+7*T(t+.6)]),`#6f7a55`);r.add(P);let F=[];for(let e=0;e<46;e++)F.push([(e-23)*26+9*T(e),-120-90*T(e+.2),16+9*T(e+.5),16,8+15*T(e+.7)]);let I=b(F,`#d9b9a2`);I.position.y=1.6,I.u.dolu.value=.4,r.add(I);let L=new t(2400,260,160,12),O=L.attributes.position;for(let e=0;e<O.count;e++){let t=(O.getY(e)+130)/260,n=O.getX(e);O.setZ(e,0),O.setY(e,t*(60+42*Math.sin(n*.0062+1)+26*Math.sin(n*.017)+6*Math.sin(n*.06)))}let z=new d(L,new h({color:`#a98d92`,fog:!0}));z.position.z=-620,r.add(z);let B=l(r,{alan:90,uzak:500,harita:c?1024:2048,renk:`#ffc793`,guc:3});B.position.set(-150,74,130),B.target.position.set(0,10,-10);let V=new _(`#c8d0e6`,`#c79a80`,1);r.add(V);let H=e([[0,0,15,128,0,-20,-6,27,Math.PI],[.14,0,14,122,0,-19,-6,27,Math.PI],[.27,0,13,118,0,-17,-6,28,Math.PI*.97],[.42,0,9,118,0,9,-6,32,0],[.6,-26,4.5,104,2,13,-6,34,0],[.78,-52,2.6,74,4,13,-6,38,0],[1,-30,3.4,116,6,12,-6,36,0]]),U=e([[0,.05],[.12,.06],[.2,.7],[.4,1],[.7,.55],[1,.28]]);return{canli:!0,kare(e,t){a(o,H(e)),A.t.value=t,A.dalga.value=U(e)[0];let n=w(e,.66,.95);v.u.ust.value.copy(u(e)),v.u.ufuk.value.copy(C(e)),r.fog.color.copy(C(e)),A.sis.value.copy(C(e)),v.u.gunR.value.set(`#ff9a58`).multiplyScalar(1-n*.7),B.intensity=3*(1-n*.93),V.intensity=S(1,.42,n),r.environmentIntensity=S(.9,.32,n),M.u.gece.value=S(.12,1.3,n),I.u.gece.value=n,z.material.color.set(`#a98d92`).lerp(new R(`#4a4560`),n)}}}export{A as default};