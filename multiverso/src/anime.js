// Il tratto anime: luce a due toni, ombre a bordo netto, niente riflessi. Cambia i pezzi di three.js prima che nasca qualunque materiale
import * as T from 'three';
export const SOLE=new T.Vector3(0,1,0);
const C=T.ShaderChunk,cam=(k,a,b)=>{if(!C[k].includes(a))throw Error('anime: '+k+' '+a.slice(0,40));C[k]=C[k].split(a).join(b)};
cam('lights_physical_pars_fragment','vec3 irradiance = dotNL * directLight.color;','vec3 irradiance = smoothstep(.03,.075,dot(geometryNormal,directLight.direction))*.50 * directLight.color;');
cam('lights_physical_pars_fragment','reflectedLight.directSpecular += irradiance * specularBRDF','reflectedLight.directSpecular += .06*irradiance * specularBRDF');
cam('lights_fragment_maps','irradiance += getIBLIrradiance( geometryNormal );','irradiance += getIBLIrradiance( normalize( geometryNormal*.22 + (viewMatrix*vec4(0.,1.,0.,0.)).xyz*.6 ) ) * 1.45; irradiance = mix(irradiance, vec3(dot(irradiance,vec3(.3,.59,.11)))*vec3(1.05,.99,.97), .72);');
C.lights_fragment_maps=C.lights_fragment_maps.replace(/(vec3 iblRadiance = [^;]+;)/g,'$1 iblRadiance*=.25;');
/** le ombre a bordo netto si mettono dopo quelle di luci.js, che cambia lo stesso pezzo */
export const netto=()=>{const a=C.lights_fragment_begin,n=a.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? ([^;]+) : 1\.0;/g,'directLight.color *= ( directLight.visible \&\& receiveShadow ) ? smoothstep(.40,.60,float($1)) : 1.0;'.replace(/\\/g,''));if(n==a)console.warn('ombre anime: niente da cambiare');C.lights_fragment_begin=n};
