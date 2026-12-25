// I lumi della notte: lampioni e finestre rischiarano davvero strade, muri, erba e persone. Nessuna luce in più da calcolare: le posizioni stanno in un'immagine vista dall'alto, letta una volta sola per punto
import * as T from 'three';
const N=320,D=new Float32Array(N*N*4),H=new Uint16Array(N*N*4),tex=new T.DataTexture(H,N,N,T.RGBAFormat,T.HalfFloatType);tex.magFilter=tex.minFilter=T.LinearFilter;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.clone=()=>tex;
const L=[],M=[],B={value:new T.Vector4(0,0,.001,1)};
/** un lume: dove, quanto forte, fin dove arriva */export const lume=(x,y,z,i=1,r=8)=>L.push([x,y,z,i,r]);
/** un vetro che si accende di sera: materiale, forza di giorno, forza di notte */export const vetroSera=(m,a,b)=>(M.push([m,a,b]),m);
/* il colore dei lumi viaggia nella luce d'ambiente, con il blu negativo per riconoscerlo: le altre scene restano com'erano */
export const LUCE=new T.AmbientLight('#000',1);LUCE.color.setRGB(0,0,0);
T.ShaderLib.physical.uniforms.luT={value:tex};T.ShaderLib.physical.uniforms.luB=B;
T.ShaderChunk.lights_pars_begin='uniform sampler2D luT;uniform vec4 luB;\n'+T.ShaderChunk.lights_pars_begin.replace('vec3 irradiance = ambientLightColor;','vec3 irradiance=ambientLightColor.b<0.?vec3(0.):ambientLightColor;');
{const a='vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );';if(!T.ShaderChunk.lights_fragment_begin.includes(a))console.warn('lumi: riga non trovata');
T.ShaderChunk.lights_fragment_begin=T.ShaderChunk.lights_fragment_begin.replace(a,`vec3 irradiance=vec3(0.);
if(ambientLightColor.b<0.){vec3 lq=cameraPosition-(vViewPosition*mat3(viewMatrix));vec2 lu=(lq.xz-luB.xy)*luB.z;if(lu.x>0.&&lu.y>0.&&lu.x<1.&&lu.y<1.){vec4 lt=textureLod(luT,lu,0.);if(lt.r>.004){vec3 ld=vec3(lt.b,lt.g-lq.y,lt.a);float ll=length(ld);irradiance+=vec3(ambientLightColor.rg,-ambientLightColor.b)*lt.r*(1.-smoothstep(2.4,6.5,abs(ld.y)))*clamp(dot(geometryNormal,(viewMatrix*vec4(ld/max(ll,.05),0.)).xyz)*.62+.38,0.,1.);}}}
else irradiance=getAmbientLightIrradiance(ambientLightColor);`)}
/** quando tutti i lumi sono al loro posto */
export const prepara=()=>{if(!L.length)return;let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const [x,,z,,r] of L){x0=Math.min(x0,x-r);z0=Math.min(z0,z-r);x1=Math.max(x1,x+r);z1=Math.max(z1,z+r)}const W=Math.max(x1-x0,z1-z0)+4,p=W/N;x0-=2;z0-=2;B.value.set(x0,z0,1/W,0);D.fill(0);const P=new Float32Array(N*N);
for(const [x,y,z,I,r] of L){const a=Math.max(0,(x-r-x0)/p|0),b=Math.min(N-1,Math.ceil((x+r-x0)/p)),c=Math.max(0,(z-r-z0)/p|0),d=Math.min(N-1,Math.ceil((z+r-z0)/p));for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const X=x0+(i+.5)*p,Z=z0+(j+.5)*p,q=Math.hypot(x-X,z-Z)/r;if(q>=1)continue;const k=(1-q*q)**2/(1+13*q*q)*I,w=k*k,o=j*N+i;D[o*4]+=k;P[o]+=w;D[o*4+1]+=w*y;D[o*4+2]+=w*(x-X);D[o*4+3]+=w*(z-Z)}}
for(let o=0;o<N*N;o++){const w=P[o];if(!w)continue;for(let k=1;k<4;k++)D[o*4+k]/=w;D[o*4]=Math.min(1.6,D[o*4])}
/* ai bordi l'altezza non deve precipitare a zero */for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const o=j*N+i;if(P[o])continue;for(const q of [o-1,o+1,o-N,o+N])if(P[q]){D[o*4+1]=D[q*4+1];break}}
for(let i=0;i<H.length;i++)H[i]=T.DataUtils.toHalfFloat(D[i]);tex.needsUpdate=true};
/** quanto è sera: 0 giorno, 1 notte */
export const accendi=(k,t=0)=>{const f=k*(1+.02*Math.sin(t*2.1)+.015*Math.sin(t*5.3));if(k<.01)LUCE.color.setRGB(0,0,0);else LUCE.color.setRGB(4.6*f,2.45*f,-.95*f);for(const [m,a,b] of M)m.emissiveIntensity=a+(b-a)*k};
export const LUMI=L;
