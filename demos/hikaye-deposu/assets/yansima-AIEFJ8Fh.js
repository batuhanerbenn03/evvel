import{$ as e,C as t,G as n,H,K as i,N,S,St as E,a,at as l,bt as u,c,d,et as C,h,i as m,it as g,n as _,p,pt as O,r,s,tt as o,v,vt as T,w,x,xt as D,y}from"./index-BsWPIsFB.js";var k=class t extends C{constructor(H,i={}){super(H),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let S=this,a=i.color===void 0?new N(8355711):new N(i.color),l=i.textureWidth||512,c=i.textureHeight||512,d=i.clipBias||0,C=i.shader||t.ReflectorShader,h=i.multisample===void 0?4:i.multisample,m=new g,_=new u,p=new u,r=new u,s=new e,o=new u(0,0,-1),v=new D,w=new u,x=new u,y=new D,k=new e,A=new E(l,c,{samples:h,type:n}),j=new O({name:C.name===void 0?`unspecified`:C.name,uniforms:T.clone(C.uniforms),fragmentShader:C.fragmentShader,vertexShader:C.vertexShader});j.uniforms.tDiffuse.value=A.texture,j.uniforms.color.value=a,j.uniforms.textureMatrix.value=k,this.material=j,this.onBeforeRender=function(e,t,n){let H=this.getReflectionCamera(n);if(p.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(n.matrixWorld),s.extractRotation(S.matrixWorld),_.set(0,0,1),_.applyMatrix4(s),w.subVectors(p,r),w.dot(_)>0&&this.forceUpdate===!1)return;w.reflect(_).negate(),w.add(p),s.extractRotation(n.matrixWorld),o.set(0,0,-1),o.applyMatrix4(s),o.add(r),x.subVectors(p,o),x.reflect(_).negate(),x.add(p),H.position.copy(w),H.up.set(0,1,0),H.up.applyMatrix4(s),H.up.reflect(_),H.lookAt(x),H.far=n.far,H.updateMatrixWorld(),H.projectionMatrix.copy(n.projectionMatrix),H.projectionMatrix.elements[8]*=-1,H.projectionMatrix.elements[12]*=-1,k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(H.projectionMatrix),k.multiply(H.matrixWorldInverse),k.multiply(S.matrixWorld),m.setFromNormalAndCoplanarPoint(_,p),m.applyMatrix4(H.matrixWorldInverse),v.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let i=H.projectionMatrix;H.isOrthographicCamera?(y.x=(Math.sign(v.x)+i.elements[8])/i.elements[0],y.y=(Math.sign(v.y)+i.elements[9])/i.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(v.x)+i.elements[8])/i.elements[0],y.y=(Math.sign(v.y)+i.elements[9])/i.elements[5],y.z=-1,y.w=(1+i.elements[10])/i.elements[14]),v.multiplyScalar(2/v.dot(y)),i.elements[2]=v.x,i.elements[6]=v.y,H.isOrthographicCamera?(i.elements[10]=v.z-d,i.elements[14]=v.w-1):(i.elements[10]=v.z+1-d,i.elements[14]=v.w),S.visible=!1;let N=e.getRenderTarget(),E=e.xr.enabled,a=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(A),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,H),e.xr.enabled=E,e.shadowMap.autoUpdate=a,e.setRenderTarget(N);let l=n.viewport;l!==void 0&&e.state.viewport(l),S.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),S.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};k.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function A({r:e,sc:n,cam:E,telefon:u}){let g=s(n,{ust:`#6d86a8`,ufuk:`#f4c5a0`,alt:`#d8a58c`});g.u.gun.value.set(-.55,.1,-.8).normalize(),g.u.gunR.value.set(`#ff9a58`),h(e,n,g,.9),n.fog=new H(`#f0bd9c`,260,1500);let O=v([[0,`#7f9ab8`],[.5,`#6d86a8`],[.8,`#33446a`],[1,`#1a2540`]]),T=v([[0,`#f6d3b4`],[.5,`#f4bd95`],[.8,`#d98a6e`],[1,`#8f5f66`]]),D=new k(new l(2600,1400),{textureWidth:Math.min(2048,innerWidth*(u?1.5:1.4))|0,textureHeight:Math.min(2048,innerHeight*(u?1.2:1.4))|0,clipBias:.02,multisample:4,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},dalga:{value:0},derin:{value:new N(`#2f4a57`)},sis:{value:new N}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vU; varying vec3 vW; void main(){ vU = textureMatrix * vec4(position, 1.); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:_+`uniform sampler2D tDiffuse; uniform vec3 derin, sis; uniform float t, dalga; varying vec4 vU; varying vec3 vW;
      void main(){ vec3 V = cameraPosition - vW; float d = length(V); V /= d; vec2 q = vW.xz; float n1 = gr(q * vec2(.16, .5) + t * vec2(.1, .35)) + .5 * gr(q * vec2(.5, 1.5) - t * vec2(.2, .5)), n2 = gr(q * vec2(.2, .42) + 40. - t * vec2(.13, .28));
      vec2 k = (vec2(n2 - .5, n1 - .75)) * dalga / (1. + d * .006); vec2 uv = vU.xy / vU.w + k * vec2(.03, .085); vec3 c = texture2D(tDiffuse, uv).rgb; float f = .3 + .7 * pow(1. - max(V.y, 0.), 3.); f = mix(.93, f, smoothstep(.0, 1., dalga) * .55);
      c = mix(derin, c, f); c = mix(c, sis, smoothstep(500., 1300., d)); gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}});D.rotation.x=-Math.PI/2,D.position.z=700,n.add(D);let A=D.material.uniforms,j=[];for(let e=0;e<=26;e++){let t=x(.62,2.52,e/26);j.push([Math.cos(t)*62,Math.sin(t)*62-66])}for(let e=26;e>=0;e--){let t=x(.62,2.52,e/26);j.push([Math.cos(t)*47,Math.sin(t)*47-66])}let M=d({taban:j,kat:9,h:3.4,cikma:2.1,modul:3.4,cam:`#61717a`,doseme:`#fff6ea`});M.position.y=1.6,M.u.dolu.value=.66,M.yerles((e,t)=>{t.y=e*3.4;let n=e>6?1-(e-6)*.035:1;t.s=n,t.z=(1-n)*-14}),n.add(M);let f=new r;f.kutu(320,1.9,90,`#cdbda6`,0,-.3,-40).kutu(320,.25,5,`#a98662`,0,1.6,7).kutu(46,.3,4,`#a98662`,30,.7,26,0,Math.PI/2);for(let e=0;e<12;e++)f.boru(.16,.16,2.4,`#7d6248`,e%2?28.2:31.8,-1.4,10+(e>>1)*7.5);f.kutu(9,.9,2.6,`#f7f2e8`,36,.1,34,.4,Math.PI/2).kutu(4,.8,1.9,`#33434c`,36,1,33,.3,Math.PI/2),n.add(f.bitir(p(`#fff`,.85)));let P=m(Array.from({length:46},(e,t)=>[(t%2?1:-1)*(58+80*w(t)),1.6,-4-40*w(t+.3),7+7*w(t+.6)]),`#6f7a55`);n.add(P);let F=[];for(let e=0;e<46;e++)F.push([(e-23)*26+9*w(e),-120-90*w(e+.2),16+9*w(e+.5),16,8+15*w(e+.7)]);let I=y(F,`#d9b9a2`);I.position.y=1.6,I.u.dolu.value=.4,n.add(I);let L=new l(2400,260,160,12),R=L.attributes.position;for(let e=0;e<R.count;e++){let t=(R.getY(e)+130)/260,n=R.getX(e);R.setZ(e,0),R.setY(e,t*(60+42*Math.sin(n*.0062+1)+26*Math.sin(n*.017)+6*Math.sin(n*.06)))}let z=new C(L,new o({color:`#a98d92`,fog:!0}));z.position.z=-620,n.add(z);let B=c(n,{alan:90,uzak:500,harita:u?1024:2048,renk:`#ffc793`,guc:3});B.position.set(-150,74,130),B.target.position.set(0,10,-10);let V=new i(`#c8d0e6`,`#c79a80`,1);n.add(V);let b=S([[0,0,15,128,0,-20,-6,27,Math.PI],[.14,0,14,122,0,-19,-6,27,Math.PI],[.27,0,13,118,0,-17,-6,28,Math.PI*.97],[.42,0,9,118,0,9,-6,32,0],[.6,-26,4.5,104,2,13,-6,34,0],[.78,-52,2.6,74,4,13,-6,38,0],[1,-30,3.4,116,6,12,-6,36,0]]),U=S([[0,.05],[.12,.06],[.2,.7],[.4,1],[.7,.55],[1,.28]]);return{canli:!0,kare(e,H){a(E,b(e)),A.t.value=H,A.dalga.value=U(e)[0];let i=t(e,.66,.95);g.u.ust.value.copy(O(e)),g.u.ufuk.value.copy(T(e)),n.fog.color.copy(T(e)),A.sis.value.copy(T(e)),g.u.gunR.value.set(`#ff9a58`).multiplyScalar(1-i*.7),B.intensity=3*(1-i*.93),V.intensity=x(1,.42,i),n.environmentIntensity=x(.9,.32,i),M.u.gece.value=x(.12,1.3,i),I.u.gece.value=i,z.material.color.set(`#a98d92`).lerp(new N(`#4a4560`),i)}}}export{A as default};