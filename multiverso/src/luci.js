// Due ombre per lo stesso sole: una fitta vicino, una larga per palazzi e alberi. Foschia che prende il colore del sole
import {T,V} from './base.js';import {netto} from './anime.js';
const C=T.ShaderChunk;let a=C.lights_fragment_begin;const da='directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;';
if(!a.includes(da))throw Error('ombre: versione di three diversa');
C.lights_fragment_begin=a.replace(da,`#if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
if(receiveShadow){vec3 o0=vDirectionalShadowCoord[0].xyz;vec2 b0=abs(o0.xy-.5);float q0=smoothstep(.5,.44,max(b0.x,b0.y));DirectionalLightShadow s1=directionalLightShadows[1];vec4 c1=vDirectionalShadowCoord[1];float g0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,1.,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);float g1=getShadow(directionalShadowMap[1],s1.shadowMapSize,1.,s1.shadowBias,s1.shadowRadius,c1);directLight.color*=smoothstep(.22,.78,mix(g1,min(g0,1.),q0));}
#else
${da}
#endif`);
netto();
/* un lampione spento o lontano non deve costare nulla */C.lights_fragment_begin=C.lights_fragment_begin.replace(/RE_Direct\( directLight,/g,'if(directLight.visible)RE_Direct( directLight,');
/* aria: piu' densa in basso, dorata verso il sole */export const ARIA={so:{value:V(1,.4,.2)},cs:{value:new T.Color('#ffd9a8')},q:{value:1}};
C.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogP;\n#endif';C.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogP=mvPosition.xyz;\n#endif';
C.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;varying float vFogDepth;varying vec3 vFogP;uniform float fogDensity;\n#endif';
C.fog_fragment=`#ifdef USE_FOG
{float L=length(vFogP);vec3 vd=vFogP/max(L,1e-4);vec3 vw=(vec4(vd,0.)*viewMatrix).xyz;float y0=cameraPosition.y,dy=vw.y*L;float ky=.006;float den=fogDensity*exp(-max(y0,0.)*ky)*(abs(dy)>.01?(1.-exp(-dy*ky))/(dy*ky):1.);float f=1.-exp(-L*max(den,0.));
#if NUM_DIR_LIGHTS>0 && defined(RE_Direct)
float sg=pow(max(dot(vd,directionalLights[0].direction),0.),6.);vec3 fc=fogColor+directionalLights[0].color*vec3(.055,.043,.026)*sg;
#else
vec3 fc=fogColor;
#endif
gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,clamp(f,0.,1.));}
#endif`;
export {C};
