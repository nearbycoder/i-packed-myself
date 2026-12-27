var nv=Object.defineProperty;var iv=(r,t)=>{for(var e in t)nv(r,e,{get:t[e],enumerable:!0})};var Vr=["x","y","z","vx","vy","vz","angle","spin","age","kind","life","radius","hits"],Ma=["x","y","vx","vy","angle","omega","deck","grip","charge","hinge","snap","bite","held","t","air","settled","impact","highest","peak","origin","drop","loss","saves","pops","falls","stamps","stage","last","landed","barrel","turns","gust","show","card","finale","selected","start","target","side","launch","speed","brake","lean","express"],Sa=["x","y","width","grade","belt","kind","vx","vy","draft","travel","rise","gem","home_x","home_y"];var Qi=120,fm=4;function Sd(r,t,e){let n=new Float64Array(r,t,e.length),i={raw:n};return e.forEach((s,o)=>Object.defineProperty(i,s,{get:()=>n[o],enumerable:!0})),i}var oh=class r{constructor(t){let e=new WebAssembly.Instance(t).exports;e.__wasm_call_ctors?.(),this.exports=e,this.count=e.packed_count(),this.addr=e.blood_alloc(Ma.length*8,16),this.paddr=e.blood_alloc(Sa.length*8*this.count,16),this.taddr=e.blood_alloc(768,16),this.propAddr=e.blood_alloc(Vr.length*8*24,16);let n=e.memory.buffer;this.props=Array.from({length:24},(i,s)=>Sd(n,this.propAddr+s*Vr.length*8,Vr)),this.s=Sd(n,this.addr,Ma),this.decks=Array.from({length:this.count},(i,s)=>Sd(n,this.paddr+s*Sa.length*8,Sa)),this.arc=new Float64Array(n,this.taddr,96),this.reset()}static async load(t){if(typeof WebAssembly>"u")throw Object.assign(Error("WebAssembly unavailable"),{code:"wasm"});let e;try{let n=await fetch(t);if(!n.ok)throw Error("HTTP "+n.status);e=await n.arrayBuffer()}catch(n){throw Object.assign(Error("Flight data could not be downloaded."),{code:"download",cause:n})}try{return new r(await WebAssembly.compile(e))}catch(n){throw Object.assign(Error("The browser did not start the simulation."),{code:"wasm",cause:n})}}reset(){this.exports.packed_reset(this.addr);for(let t=0;t<this.count;t++)this.deck(t)}disarm(){this.exports.packed_disarm(this.addr)}encore(){return this.exports.packed_encore(this.addr)===1}snapshot(){return Array.from(this.s.raw)}restore(t){if(!(Array.isArray(t)&&t.length===Ma.length&&t.every(i=>Number.isFinite(i)&&Math.abs(i)<1e8)))return!1;let n=Object.fromEntries(Ma.map((i,s)=>[i,t[s]]));return Math.abs(n.x)>18||n.y<-1||n.y>150||!Number.isInteger(n.deck)||n.deck<-1||n.deck>=this.count||!Number.isInteger(n.target)||n.target<1||n.target>39||!Number.isInteger(n.last)||n.last<0||n.last>=this.count||![-1,0,1].includes(n.grip)||n.grip&&n.deck<1||![-1,0,1].includes(n.card)||n.show!==0&&n.deck!==39||n.finale<0||n.t>31557600||n.saves<0||n.loss<0||!Number.isInteger(n.stage)||n.stage<0||n.stage>39||!Number.isInteger(n.show)||n.show<0||n.show>4||![0,1].includes(n.express)||!Number.isInteger(n.stamps)||n.stamps<0||n.stamps>15||n.charge<0||n.charge>1||Math.abs(n.omega)>25||Math.abs(n.vx)>36||Math.abs(n.vy)>36||n.t<0||Math.abs(n.angle)>Math.PI+.01?!1:(this.s.raw.set(t),!0)}deck(t,e=this.s.t){return this.exports.packed_deck(this.paddr+t*Sa.length*8,t,e),this.decks[t]}step(t=0,e=!1,n=!1){return this.exports.packed_step(this.addr,t,+e,+n),this.s}spill(t,e,n){return this.exports.packed_spill(this.addr,this.propAddr+t*Vr.length*8,e,n)}tumble(t,e){this.exports.packed_tumble(this.propAddr+t*Vr.length*8,this.s.t,e)}trace(){return this.exports.packed_trace(this.addr,this.taddr,this.arc.length)}};var Ct={};iv(Ct,{ACESFilmicToneMapping:()=>vf,AddEquation:()=>Gs,AddOperation:()=>Vp,AdditiveAnimationBlendMode:()=>If,AdditiveBlending:()=>uf,AgXToneMapping:()=>Mf,AlphaFormat:()=>Rf,AlwaysCompare:()=>Df,AlwaysDepth:()=>Va,AlwaysStencilFunc:()=>jp,AmbientLight:()=>Hl,AnimationAction:()=>tc,AnimationClip:()=>Bs,AnimationLoader:()=>Mu,AnimationMixer:()=>Nu,AnimationObjectGroup:()=>Du,AnimationUtils:()=>yu,ArcCurve:()=>fl,ArrayCamera:()=>Kl,ArrowHelper:()=>nf,AttachedBindMode:()=>eu,Audio:()=>jl,AudioAnalyser:()=>Lu,AudioContext:()=>Xo,AudioListener:()=>Iu,AudioLoader:()=>Ru,AxesHelper:()=>sf,BackSide:()=>Rn,BasicDepthPacking:()=>Kp,BasicShadowMap:()=>Ug,BatchedMesh:()=>sl,BezierInterpolant:()=>Ol,Bone:()=>So,BooleanKeyframeTrack:()=>Hi,Box2:()=>ec,Box3:()=>ln,Box3Helper:()=>tf,BoxGeometry:()=>oi,BoxHelper:()=>Qu,BufferAttribute:()=>we,BufferGeometry:()=>se,BufferGeometryLoader:()=>Jl,ByteType:()=>wf,Cache:()=>Ti,Camera:()=>Tr,CameraHelper:()=>ju,CanvasTexture:()=>Ao,CapsuleGeometry:()=>ll,CatmullRomCurve3:()=>vr,CineonToneMapping:()=>_f,CircleGeometry:()=>cl,ClampToEdgeWrapping:()=>Ln,Clock:()=>ku,Color:()=>St,ColorKeyframeTrack:()=>ko,ColorManagement:()=>me,Compatibility:()=>yx,CompressedArrayTexture:()=>gu,CompressedCubeTexture:()=>xu,CompressedTexture:()=>xr,CompressedTextureLoader:()=>Su,ConeGeometry:()=>Ro,ConstantAlphaFactor:()=>zp,ConstantColorFactor:()=>Op,Controls:()=>of,CubeCamera:()=>Rr,CubeDepthTexture:()=>To,CubeReflectionMapping:()=>li,CubeRefractionMapping:()=>Xi,CubeTexture:()=>Ls,CubeTextureLoader:()=>bu,CubicBezierCurve:()=>Co,CubicBezierCurve3:()=>dl,CubicInterpolant:()=>Ul,CullFaceBack:()=>hf,CullFaceFront:()=>Mp,CullFaceFrontBack:()=>Ng,CullFaceNone:()=>yp,Curve:()=>Hn,CurvePath:()=>ml,CustomBlending:()=>bp,CustomToneMapping:()=>yf,CylinderGeometry:()=>Ds,Cylindrical:()=>Vu,Data3DTexture:()=>fr,DataArrayTexture:()=>ur,DataTexture:()=>Dn,DataTextureLoader:()=>wu,DataUtils:()=>af,DecrementStencilOp:()=>$g,DecrementWrapStencilOp:()=>Qg,DefaultLoadingManager:()=>u0,DepthFormat:()=>Ei,DepthStencilFormat:()=>Pi,DepthTexture:()=>Vi,DetachedBindMode:()=>Hp,DirectionalLight:()=>Vl,DirectionalLightHelper:()=>$u,DiscreteInterpolant:()=>Fl,DodecahedronGeometry:()=>hl,DoubleSide:()=>jn,DstAlphaFactor:()=>Lp,DstColorFactor:()=>Np,DynamicCopyUsage:()=>px,DynamicDrawUsage:()=>lx,DynamicReadUsage:()=>ux,EdgesGeometry:()=>ul,EllipseCurve:()=>_r,EqualCompare:()=>e0,EqualDepth:()=>Wa,EqualStencilFunc:()=>ix,EquirectangularReflectionMapping:()=>Pr,EquirectangularRefractionMapping:()=>Lr,Euler:()=>si,EventDispatcher:()=>Vn,ExternalTexture:()=>Eo,ExtrudeGeometry:()=>vl,FileLoader:()=>ai,Float16BufferAttribute:()=>uu,Float32BufferAttribute:()=>Et,FloatType:()=>cn,Fog:()=>$a,FogExp2:()=>Ka,FramebufferTexture:()=>mu,FrontSide:()=>ds,Frustum:()=>Gi,FrustumArray:()=>bo,GLBufferAttribute:()=>Bu,GLSL1:()=>gx,GLSL3:()=>Nf,GreaterCompare:()=>n0,GreaterDepth:()=>qa,GreaterEqualCompare:()=>Lf,GreaterEqualDepth:()=>Xa,GreaterEqualStencilFunc:()=>ax,GreaterStencilFunc:()=>rx,GridHelper:()=>Ju,Group:()=>Ai,HTMLTexture:()=>_u,HalfFloatType:()=>Xn,HemisphereLight:()=>zl,HemisphereLightHelper:()=>Zu,IcosahedronGeometry:()=>yl,ImageBitmapLoader:()=>Eu,ImageLoader:()=>zs,ImageUtils:()=>Ja,IncrementStencilOp:()=>Kg,IncrementWrapStencilOp:()=>jg,InstancedBufferAttribute:()=>ki,InstancedBufferGeometry:()=>Yl,InstancedInterleavedBuffer:()=>Zl,InstancedMesh:()=>il,Int16BufferAttribute:()=>cu,Int32BufferAttribute:()=>hu,Int8BufferAttribute:()=>ou,IntType:()=>sc,InterleavedBuffer:()=>Ps,InterleavedBufferAttribute:()=>ls,Interpolant:()=>fs,InterpolateBezier:()=>nu,InterpolateDiscrete:()=>po,InterpolateLinear:()=>Za,InterpolateSmooth:()=>Fa,InterpolationSamplingMode:()=>vx,InterpolationSamplingType:()=>_x,InvertStencilOp:()=>tx,KeepStencilOp:()=>Oa,KeyframeTrack:()=>Un,LOD:()=>tl,LatheGeometry:()=>Ml,Layers:()=>dr,LessCompare:()=>t0,LessDepth:()=>Ha,LessEqualCompare:()=>Pf,LessEqualDepth:()=>cr,LessEqualStencilFunc:()=>sx,LessStencilFunc:()=>nx,Light:()=>Ci,LightProbe:()=>Xl,LightShadow:()=>Ar,Line:()=>Ri,Line3:()=>Wu,LineBasicMaterial:()=>mn,LineCurve:()=>Io,LineCurve3:()=>pl,LineDashedMaterial:()=>Nl,LineLoop:()=>rl,LineSegments:()=>$n,LinearFilter:()=>Ge,LinearInterpolant:()=>zo,LinearMipMapLinearFilter:()=>kg,LinearMipMapNearestFilter:()=>zg,LinearMipmapLinearFilter:()=>qi,LinearMipmapNearestFilter:()=>bf,LinearSRGBColorSpace:()=>go,LinearToneMapping:()=>gf,LinearTransfer:()=>xo,Loader:()=>Sn,LoaderUtils:()=>Wo,LoadingManager:()=>Vo,LoopOnce:()=>Wp,LoopPingPong:()=>qp,LoopRepeat:()=>Xp,MOUSE:()=>Lg,Material:()=>rn,MaterialBlending:()=>Fg,MaterialLoader:()=>ql,MathUtils:()=>l0,Matrix2:()=>Hu,Matrix3:()=>ee,Matrix4:()=>Xt,MaxEquation:()=>Ep,Mesh:()=>Be,MeshBasicMaterial:()=>ri,MeshDepthMaterial:()=>Oo,MeshDistanceMaterial:()=>Bo,MeshLambertMaterial:()=>Ll,MeshMatcapMaterial:()=>Dl,MeshNormalMaterial:()=>Pl,MeshPhongMaterial:()=>Cl,MeshPhysicalMaterial:()=>Rl,MeshStandardMaterial:()=>Os,MeshToonMaterial:()=>Il,MinEquation:()=>Tp,MirroredRepeatWrapping:()=>fo,MixOperation:()=>Gp,MultiplyBlending:()=>df,MultiplyOperation:()=>Yo,NearestFilter:()=>Ue,NearestMipMapLinearFilter:()=>Bg,NearestMipMapNearestFilter:()=>Og,NearestMipmapLinearFilter:()=>ic,NearestMipmapNearestFilter:()=>Zo,NeutralToneMapping:()=>Sf,NeverCompare:()=>Qp,NeverDepth:()=>Ga,NeverStencilFunc:()=>ex,NoBlending:()=>ks,NoColorSpace:()=>Zi,NoNormalPacking:()=>Xg,NoToneMapping:()=>Ii,NormalAnimationBlendMode:()=>kc,NormalBlending:()=>Ir,NormalGAPacking:()=>Yg,NormalRGPacking:()=>qg,NotEqualCompare:()=>i0,NotEqualDepth:()=>Ya,NotEqualStencilFunc:()=>ox,NumberKeyframeTrack:()=>br,Object3D:()=>Ce,ObjectLoader:()=>Tu,ObjectSpaceNormalMap:()=>$p,OctahedronGeometry:()=>Uo,OneFactor:()=>Cp,OneMinusConstantAlphaFactor:()=>kp,OneMinusConstantColorFactor:()=>Bp,OneMinusDstAlphaFactor:()=>Dp,OneMinusDstColorFactor:()=>Up,OneMinusSrcAlphaFactor:()=>mf,OneMinusSrcColorFactor:()=>Pp,OrthographicCamera:()=>Er,PCFShadowMap:()=>qo,PCFSoftShadowMap:()=>Sp,PMREMGenerator:()=>qc,Path:()=>Ns,PerspectiveCamera:()=>an,Plane:()=>kn,PlaneGeometry:()=>us,PlaneHelper:()=>ef,PointLight:()=>Gl,PointLightHelper:()=>Yu,Points:()=>ol,PointsMaterial:()=>wo,PolarGridHelper:()=>Ku,PolyhedronGeometry:()=>hs,PositionalAudio:()=>Pu,PropertyBinding:()=>Re,PropertyMixer:()=>Ql,QuadraticBezierCurve:()=>Po,QuadraticBezierCurve3:()=>Lo,Quaternion:()=>dn,QuaternionKeyframeTrack:()=>wr,QuaternionLinearInterpolant:()=>Bl,R11_EAC_Format:()=>xc,RED_GREEN_RGTC2_Format:()=>ea,RED_RGTC1_Format:()=>Oc,REVISION:()=>vp,RG11_EAC_Format:()=>ta,RGBADepthPacking:()=>Vg,RGBAFormat:()=>Nn,RGBAIntegerFormat:()=>cc,RGBA_ASTC_10x10_Format:()=>Pc,RGBA_ASTC_10x5_Format:()=>Rc,RGBA_ASTC_10x6_Format:()=>Cc,RGBA_ASTC_10x8_Format:()=>Ic,RGBA_ASTC_12x10_Format:()=>Lc,RGBA_ASTC_12x12_Format:()=>Dc,RGBA_ASTC_4x4_Format:()=>yc,RGBA_ASTC_5x4_Format:()=>Mc,RGBA_ASTC_5x5_Format:()=>Sc,RGBA_ASTC_6x5_Format:()=>bc,RGBA_ASTC_6x6_Format:()=>wc,RGBA_ASTC_8x5_Format:()=>Ac,RGBA_ASTC_8x6_Format:()=>Tc,RGBA_ASTC_8x8_Format:()=>Ec,RGBA_BPTC_Format:()=>Nc,RGBA_ETC2_EAC_Format:()=>gc,RGBA_PVRTC_2BPPV1_Format:()=>dc,RGBA_PVRTC_4BPPV1_Format:()=>fc,RGBA_S3TC_DXT1_Format:()=>$o,RGBA_S3TC_DXT3_Format:()=>jo,RGBA_S3TC_DXT5_Format:()=>Qo,RGBDepthPacking:()=>Hg,RGBFormat:()=>Cf,RGBIntegerFormat:()=>Gg,RGB_BPTC_SIGNED_Format:()=>Uc,RGB_BPTC_UNSIGNED_Format:()=>Fc,RGB_ETC1_Format:()=>pc,RGB_ETC2_Format:()=>mc,RGB_PVRTC_2BPPV1_Format:()=>uc,RGB_PVRTC_4BPPV1_Format:()=>hc,RGB_S3TC_DXT1_Format:()=>Ko,RGDepthPacking:()=>Wg,RGFormat:()=>ps,RGIntegerFormat:()=>lc,RawShaderMaterial:()=>Fo,Ray:()=>cs,Raycaster:()=>zu,RectAreaLight:()=>Wl,RedFormat:()=>ac,RedIntegerFormat:()=>Jo,ReinhardToneMapping:()=>xf,RenderObjectRefreshType:()=>Mx,RenderTarget:()=>yo,RenderTarget3D:()=>Uu,RepeatWrapping:()=>Es,ReplaceStencilOp:()=>Jg,ReverseSubtractEquation:()=>Ap,RingGeometry:()=>Sl,SIGNED_R11_EAC_Format:()=>_c,SIGNED_RED_GREEN_RGTC2_Format:()=>zc,SIGNED_RED_RGTC1_Format:()=>Bc,SIGNED_RG11_EAC_Format:()=>vc,SRGBColorSpace:()=>yn,SRGBTransfer:()=>Te,Scene:()=>ja,ShaderChunk:()=>ce,ShaderLib:()=>Li,ShaderMaterial:()=>Wn,ShadowMaterial:()=>El,Shape:()=>Us,ShapeGeometry:()=>bl,ShapePath:()=>rf,ShapeUtils:()=>ii,ShortType:()=>Af,Skeleton:()=>nl,SkeletonHelper:()=>qu,SkinnedMesh:()=>el,Source:()=>iu,Sphere:()=>sn,SphereGeometry:()=>Fs,Spherical:()=>Gu,SphericalHarmonics3:()=>Ho,SplineCurve:()=>Do,SpotLight:()=>kl,SpotLightHelper:()=>Xu,Sprite:()=>Qa,SpriteMaterial:()=>Mo,SrcAlphaFactor:()=>pf,SrcAlphaSaturateFactor:()=>Fp,SrcColorFactor:()=>Ip,StaticCopyUsage:()=>dx,StaticDrawUsage:()=>Gc,StaticReadUsage:()=>hx,StereoCamera:()=>Cu,StreamCopyUsage:()=>mx,StreamDrawUsage:()=>cx,StreamReadUsage:()=>fx,StringKeyframeTrack:()=>Wi,SubtractEquation:()=>wp,SubtractiveBlending:()=>ff,TOUCH:()=>Dg,TangentSpaceNormalMap:()=>Yi,TetrahedronGeometry:()=>wl,Texture:()=>Ke,TextureLoader:()=>Au,TextureSource:()=>Kn,TextureUtils:()=>lf,Timer:()=>$l,TimestampQuery:()=>xx,TorusGeometry:()=>Mr,TorusKnotGeometry:()=>Al,Triangle:()=>Is,TriangleFanDrawMode:()=>Jp,TriangleStripDrawMode:()=>Zp,TrianglesDrawMode:()=>Yp,TubeGeometry:()=>Sr,UVMapping:()=>nc,Uint16BufferAttribute:()=>mr,Uint32BufferAttribute:()=>gr,Uint8BufferAttribute:()=>au,Uint8ClampedBufferAttribute:()=>lu,Uniform:()=>Fu,UniformsGroup:()=>Ou,UniformsLib:()=>At,UniformsUtils:()=>Hc,UnsignedByteType:()=>Fn,UnsignedInt101111Type:()=>Ef,UnsignedInt248Type:()=>Vs,UnsignedInt5999Type:()=>Tf,UnsignedIntType:()=>Qn,UnsignedShort4444Type:()=>rc,UnsignedShort5551Type:()=>oc,UnsignedShortType:()=>Dr,VSMShadowMap:()=>Cr,Vector2:()=>Q,Vector3:()=>C,Vector4:()=>ge,VectorKeyframeTrack:()=>Go,VideoFrameTexture:()=>pu,VideoTexture:()=>al,WebGL3DRenderTarget:()=>ru,WebGLArrayRenderTarget:()=>su,WebGLCoordinateSystem:()=>Gn,WebGLCubeRenderTarget:()=>ia,WebGLRenderTarget:()=>pn,WebGLRenderer:()=>I0,WebGLUtils:()=>g_,WebGPUCoordinateSystem:()=>Rs,WebXRController:()=>pr,WireframeGeometry:()=>Tl,WrapAroundEnding:()=>mo,ZeroCurvatureEnding:()=>As,ZeroFactor:()=>Rp,ZeroSlopeEnding:()=>Ts,ZeroStencilOp:()=>Zg,createCanvasElement:()=>s0,error:()=>Ft,getConsoleFunction:()=>Ax,log:()=>vo,setConsoleFunction:()=>wx,warn:()=>vt,warnOnce:()=>Mn});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vp="188",Lg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yp=0,hf=1,Mp=2,Ng=3,Ug=0,qo=1,Sp=2,Cr=3,ds=0,Rn=1,jn=2,ks=0,Ir=1,uf=2,ff=3,df=4,bp=5,Fg=6,Gs=100,wp=101,Ap=102,Tp=103,Ep=104,Rp=200,Cp=201,Ip=202,Pp=203,pf=204,mf=205,Lp=206,Dp=207,Np=208,Up=209,Fp=210,Op=211,Bp=212,zp=213,kp=214,Ga=0,Va=1,Ha=2,cr=3,Wa=4,Xa=5,qa=6,Ya=7,Yo=0,Gp=1,Vp=2,Ii=0,gf=1,xf=2,_f=3,vf=4,yf=5,Mf=6,Sf=7,eu="attached",Hp="detached",nc=300,li=301,Xi=302,Pr=303,Lr=304,Es=1e3,Ln=1001,fo=1002,Ue=1003,Zo=1004,Og=1004,ic=1005,Bg=1005,Ge=1006,bf=1007,zg=1007,qi=1008,kg=1008,Fn=1009,wf=1010,Af=1011,Dr=1012,sc=1013,Qn=1014,cn=1015,Xn=1016,rc=1017,oc=1018,Vs=1020,Tf=35902,Ef=35899,Rf=1021,Cf=1022,Nn=1023,Ei=1026,Pi=1027,ac=1028,Jo=1029,ps=1030,lc=1031,Gg=1032,cc=1033,Ko=33776,$o=33777,jo=33778,Qo=33779,hc=35840,uc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,xc=37488,_c=37489,ta=37490,vc=37491,yc=37808,Mc=37809,Sc=37810,bc=37811,wc=37812,Ac=37813,Tc=37814,Ec=37815,Rc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,Bc=36284,ea=36285,zc=36286,Wp=2200,Xp=2201,qp=2202,po=2300,Za=2301,Fa=2302,nu=2303,As=2400,Ts=2401,mo=2402,kc=2500,If=2501,Yp=0,Zp=1,Jp=2,Kp=3200,Vg=3201,Hg=3202,Wg=3203,Yi=0,$p=1,Zi="",yn="srgb",go="srgb-linear",xo="linear",Te="srgb",Xg="",qg="rg",Yg="ga",Zg=0,Oa=7680,Jg=7681,Kg=7682,$g=7683,jg=34055,Qg=34056,tx=5386,ex=512,nx=513,ix=514,sx=515,rx=516,ox=517,ax=518,jp=519,Qp=512,t0=513,e0=514,Pf=515,n0=516,i0=517,Lf=518,Df=519,Gc=35044,lx=35048,cx=35040,hx=35045,ux=35049,fx=35041,dx=35046,px=35050,mx=35042,gx="100",Nf="300 es",Gn=2e3,Rs=2001,xx={COMPUTE:"compute",RENDER:"render"},_x={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},vx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},yx={TEXTURE_COMPARE:"depthTextureCompare"},Mx={NONE:0,SHARED:1,FULL:2};function sv(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function dm(r,t){let e=r.length;for(r.push(t);e>0;){let n=e-1>>1;if(r[n]<=t)break;r[e]=r[n],e=n}r[e]=t}function pm(r){let t=r[0],e=r.pop(),n=r.length;if(n===0)return t;let i=0,s;for(;(s=2*i+1)<n&&(s+1<n&&r[s+1]<r[s]&&s++,!(r[s]>=e));)r[i]=r[s],i=s;return r[i]=e,t}var Sx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sx.Float16Array=Float16Array);function co(r,t){return new Sx[r](t)}function bx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function _o(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function s0(){let r=_o("canvas");return r.style.display="block",r}var mm={},Cs=null;function wx(r){Cs=r}function Ax(){return Cs}function vo(...r){let t="THREE."+r.shift();Cs?Cs("log",t,...r):console.log(t,...r)}function Tx(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function vt(...r){r=Tx(r);let t="THREE."+r.shift();if(Cs)Cs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Ft(...r){r=Tx(r);let t="THREE."+r.shift();if(Cs)Cs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Mn(...r){let t=r.join(" ");t in mm||(mm[t]=!0,vt(...r))}function Ex(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Rx={[Ga]:Ga,[Ha]:qa,[Wa]:Wa,[cr]:Xa,[Va]:Va,[qa]:Ha,[Ya]:Ya,[Xa]:cr},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gm=1234567,lr=Math.PI/180,hr=180/Math.PI;function ci(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Jt(r,t,e){return Math.max(t,Math.min(e,r))}function r0(r,t){return(r%t+t)%t}function rv(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function ov(r,t,e){return r!==t?(e-r)/(t-r):0}function Ba(r,t,e){return(1-e)*r+e*t}function av(r,t,e,n){return Ba(r,t,1-Math.exp(-e*n))}function lv(r,t=1){return t-Math.abs(r0(r,t*2)-t)}function cv(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function hv(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function uv(r,t){return r+Math.floor(Math.random()*(t-r+1))}function fv(r,t){return r+Math.random()*(t-r)}function dv(r){return r*(.5-Math.random())}function pv(r){r!==void 0&&(gm=r);let t=gm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mv(r){return r*lr}function gv(r){return r*hr}function xv(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function _v(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Vc(r){return Math.pow(2,Math.floor(Math.log2(r)))}function vv(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*h,a*c);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Uf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function o0(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Uf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function a0(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Uf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var l0={DEG2RAD:lr,RAD2DEG:hr,generateUUID:ci,clamp:Jt,euclideanModulo:r0,mapLinear:rv,inverseLerp:ov,lerp:Ba,damp:av,pingpong:lv,smoothstep:cv,smootherstep:hv,randInt:uv,randFloat:fv,randFloatSpread:dv,seededRandom:pv,degToRad:mv,radToDeg:gv,isPowerOfTwo:xv,ceilPowerOfTwo:_v,floorPowerOfTwo:Vc,setQuaternionFromProperEuler:vv,normalize:a0,denormalize:o0},p0=class p0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};p0.prototype.isVector2=!0;var Q=p0,dn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},m0=class m0{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bd.copy(this).projectOnVector(t),this.sub(bd)}reflect(t){return this.sub(bd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};m0.prototype.isVector3=!0;var C=m0,bd=new C,xm=new dn,g0=class g0{constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],M=i[4],y=i[7],A=i[2],S=i[5],_=i[8];return s[0]=o*x+a*v+l*A,s[3]=o*g+a*M+l*S,s[6]=o*m+a*y+l*_,s[1]=c*x+h*v+u*A,s[4]=c*g+h*M+u*S,s[7]=c*m+h*y+u*_,s[2]=f*x+d*v+p*A,s[5]=f*g+d*M+p*S,s[8]=f*m+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wd.makeScale(t,e)),this}rotate(t){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wd.makeRotation(-t)),this}translate(t,e){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};g0.prototype.isMatrix3=!0;var ee=g0,wd=new ee,_m=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yv(){let r={enabled:!0,workingColorSpace:go,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Te&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(i.r=uo(i.r),i.g=uo(i.g),i.b=uo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[go]:{primaries:t,whitePoint:n,transfer:xo,toXYZ:_m,fromXYZ:vm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:_m,fromXYZ:vm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),r}var me=yv();function as(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function uo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Hr,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=_o("canvas")),Hr.width=t.width,Hr.height=t.height;let i=Hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=as(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mv=0,Kn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ad(i[o].image)):s.push(Ad(i[o]))}else s=Ad(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ad(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var iu=class extends Kn{constructor(t=null){Mn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Sv=0,Td=new C,Ke=class r extends Vn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ln,i=Ln,s=Ge,o=qi,a=Nn,l=Fn,c=r.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=ci(),this.name="",this.source=new Kn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Td).x}get height(){return this.source.getSize(Td).y}get depth(){return this.source.getSize(Td).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){vt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=nc;Ke.DEFAULT_ANISOTROPY=1;var x0=class x0{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,A=(m+1)/2,S=(h+f)/4,_=(u+x)/4,b=(p+g)/4;return M>y&&M>A?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=S/n,s=_/n):y>A?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=b/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=_/s,i=b/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};x0.prototype.isVector4=!0;var ge=x0,yo=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ke({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Kn(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ur=class extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},su=class extends pn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ur(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},fr=class extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ru=class extends pn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new fr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},cf=class cf{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,p,x,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cf().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Wr.setFromMatrixColumn(t,0).length(),s=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bv,t,wv)}lookAt(t,e,n){let i=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ys.crossVectors(n,Zn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ys.crossVectors(n,Zn)),ys.normalize(),ah.crossVectors(Zn,ys),i[0]=ys.x,i[4]=ah.x,i[8]=Zn.x,i[1]=ys.y,i[5]=ah.y,i[9]=Zn.y,i[2]=ys.z,i[6]=ah.z,i[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],y=n[11],A=n[15],S=i[0],_=i[4],b=i[8],I=i[12],E=i[1],L=i[5],F=i[9],N=i[13],B=i[2],H=i[6],Y=i[10],V=i[14],tt=i[3],X=i[7],et=i[11],dt=i[15];return s[0]=o*S+a*E+l*B+c*tt,s[4]=o*_+a*L+l*H+c*X,s[8]=o*b+a*F+l*Y+c*et,s[12]=o*I+a*N+l*V+c*dt,s[1]=h*S+u*E+f*B+d*tt,s[5]=h*_+u*L+f*H+d*X,s[9]=h*b+u*F+f*Y+d*et,s[13]=h*I+u*N+f*V+d*dt,s[2]=p*S+x*E+g*B+m*tt,s[6]=p*_+x*L+g*H+m*X,s[10]=p*b+x*F+g*Y+m*et,s[14]=p*I+x*N+g*V+m*dt,s[3]=v*S+M*E+y*B+A*tt,s[7]=v*_+M*L+y*H+A*X,s[11]=v*b+M*F+y*Y+A*et,s[15]=v*I+M*N+y*V+A*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*f,M=a*d-c*u,y=a*f-l*u,A=o*d-c*h,S=o*f-l*h,_=o*u-a*h;return e*(x*v-g*M+m*y)-n*(p*v-g*A+m*S)+i*(p*M-x*A+m*_)-s*(p*y-x*S+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*a-n*o,M=e*l-i*o,y=e*c-s*o,A=n*l-i*a,S=n*c-s*a,_=i*c-s*l,b=h*x-u*p,I=h*g-f*p,E=h*m-d*p,L=u*g-f*x,F=u*m-d*x,N=f*m-d*g,B=v*N-M*F+y*L+A*E-S*I+_*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(a*N-l*F+c*L)*H,t[1]=(i*F-n*N-s*L)*H,t[2]=(x*_-g*S+m*A)*H,t[3]=(f*S-u*_-d*A)*H,t[4]=(l*E-o*N-c*I)*H,t[5]=(e*N-i*E+s*I)*H,t[6]=(g*y-p*_-m*M)*H,t[7]=(h*_-f*y+d*M)*H,t[8]=(o*F-a*E+c*b)*H,t[9]=(n*E-e*F-s*b)*H,t[10]=(p*S-x*y+m*v)*H,t[11]=(u*y-h*S-d*v)*H,t[12]=(a*I-o*L-l*b)*H,t[13]=(e*L-n*I+i*b)*H,t[14]=(x*M-p*A-g*v)*H,t[15]=(h*A-u*M+f*v)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,p=s*u,x=o*h,g=o*u,m=a*u,v=l*c,M=l*h,y=l*u,A=n.x,S=n.y,_=n.z;return i[0]=(1-(x+m))*A,i[1]=(d+y)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+M)*_,i[9]=(g-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Wr.set(i[0],i[1],i[2]).length(),a=Wr.set(i[4],i[5],i[6]).length(),l=Wr.set(i[8],i[9],i[10]).length();s<0&&(o=-o),yi.copy(this);let c=1/o,h=1/a,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Gn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Gn)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Rs)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Gn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Gn)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Rs)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cf.prototype.isMatrix4=!0;var Xt=cf,Wr=new C,yi=new Xt,bv=new C(0,0,0),wv=new C(1,1,1),ys=new C,ah=new C,Zn=new C,ym=new Xt,Mm=new dn,si=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ym.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ym,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mm.setFromEuler(this),this.setFromQuaternion(Mm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Av=0,Sm=new C,Xr=new dn,ts=new Xt,lh=new C,ba=new C,Tv=new C,Ev=new dn,bm=new C(1,0,0),wm=new C(0,1,0),Am=new C(0,0,1),Tm={type:"added"},Rv={type:"removed"},qr={type:"childadded",child:null},Ed={type:"childremoved",child:null},Rd=!0,Cd=!0,Ce=class r extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new C,e=new si,n=new dn,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new ee}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Rd,this.matrixWorldAutoUpdate=Cd,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(bm,t)}rotateY(t){return this.rotateOnAxis(wm,t)}rotateZ(t){return this.rotateOnAxis(Am,t)}translateOnAxis(t,e){return Sm.copy(t).applyQuaternion(this.quaternion),this.position.add(Sm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bm,t)}translateY(t){return this.translateOnAxis(wm,t)}translateZ(t){return this.translateOnAxis(Am,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lh.copy(t):lh.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(ba,lh,this.up):ts.lookAt(lh,ba,this.up),this.quaternion.setFromRotationMatrix(ts),i&&(ts.extractRotation(i.matrixWorld),Xr.setFromRotationMatrix(ts),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tm),qr.child=t,this.dispatchEvent(qr),qr.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rv),Ed.child=t,this.dispatchEvent(Ed),Ed.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tm),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,Tv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Ev,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cd=t}};Ce.DEFAULT_UP=new C(0,1,0);var Ai=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cv={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Id(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=r0(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Id(o,s,t+1/3),this.g=Id(o,s,t),this.b=Id(o,s,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=yn){function n(s){s!==void 0&&parseFloat(s)<1&&vt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:vt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=Cx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return me.workingToColorSpace(Tn.copy(this),t),Math.round(Jt(Tn.r*255,0,255))*65536+Math.round(Jt(Tn.g*255,0,255))*256+Math.round(Jt(Tn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,i=Tn.g,s=Tn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=yn){me.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,i=Tn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL($s),Mi.s===0&&(Mi.h=$s.h),$s.s===0&&($s.h=Mi.h);let n=Ba(Mi.h,$s.h,e),i=Ba(Mi.s,$s.s,e),s=Ba(Mi.l,$s.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new St;St.NAMES=Cx;var Ka=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},$a=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ja=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new C,es=new C,Pd=new C,ns=new C,Yr=new C,Zr=new C,Em=new C,Ld=new C,Dd=new C,Nd=new C,Ud=new ge,Fd=new ge,Od=new ge,Is=class r{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Si.subVectors(t,e),i.cross(Si);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Si.subVectors(i,e),es.subVectors(n,e),Pd.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(es),l=Si.dot(Pd),c=es.dot(es),h=es.dot(Pd),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ud.setScalar(0),Fd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(t,e),Fd.fromBufferAttribute(t,n),Od.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ud,s.x),o.addScaledVector(Fd,s.y),o.addScaledVector(Od,s.z),o}static isFrontFacing(t,e,n,i){return Si.subVectors(n,e),es.subVectors(t,e),Si.cross(es).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Si.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Yr.subVectors(i,n),Zr.subVectors(s,n),Ld.subVectors(t,n);let l=Yr.dot(Ld),c=Zr.dot(Ld);if(l<=0&&c<=0)return e.copy(n);Dd.subVectors(t,i);let h=Yr.dot(Dd),u=Zr.dot(Dd);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Yr,o);Nd.subVectors(t,s);let d=Yr.dot(Nd),p=Zr.dot(Nd);if(p>=0&&d<=p)return e.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Zr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Em.subVectors(s,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Em,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ln=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ch.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ch.copy(n.boundingBox)),ch.applyMatrix4(t.matrixWorld),this.union(ch)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wa),hh.subVectors(this.max,wa),Jr.subVectors(t.a,wa),Kr.subVectors(t.b,wa),$r.subVectors(t.c,wa),!Bd(Iv,Jr,Kr,$r,hh)))return!1;Ms.subVectors(Kr,Jr),Ss.subVectors($r,Kr),js.subVectors(Jr,$r);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-js.z,js.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,js.z,0,-js.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-js.y,js.x,0];return Bd(e,Jr,Kr,$r,hh)?(uh.crossVectors(Ms,Ss),e=[uh.x,uh.y,uh.z],Bd(e,Jr,Kr,$r,hh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new C,new C,new C,new C,new C,new C,new C,new C],bi=new C,ch=new ln,Jr=new C,Kr=new C,$r=new C,Ms=new C,Ss=new C,js=new C,wa=new C,hh=new C,uh=new C,Qs=new C,Iv=[1,0,0,0,1,0,0,0,1];function Bd(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Qs.fromArray(r,s);let a=i.x*Math.abs(Qs.x)+i.y*Math.abs(Qs.y)+i.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new C,fh=new Q,Pv=0,we=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?Uf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fh.fromBufferAttribute(this,e),fh.applyMatrix3(t),this.setXY(e,fh.x,fh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):o0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):a0(t,this.array)}},ou=class extends we{constructor(t,e,n){super(new Int8Array(t),e,n)}},au=class extends we{constructor(t,e,n){super(new Uint8Array(t),e,n)}},lu=class extends we{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},cu=class extends we{constructor(t,e,n){super(new Int16Array(t),e,n)}},mr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}},hu=class extends we{constructor(t,e,n){super(new Int32Array(t),e,n)}},gr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}},uu=class extends we{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(Mn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Et=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lv=new ln,Aa=new C,zd=new C,sn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lv.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Aa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(zd)),this.expandByPoint(Aa.copy(t.center).sub(zd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dv=0,ni=new Xt,kd=new Ce,jr=new C,Jn=new ln,Ta=new ln,Fi=new C,dh=new C,ph=new C,se=class r extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sv(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ee().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return kd.lookAt(t),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(dh.addVectors(this.boundingBox.min,Jn.min),ph.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(dh),this.boundingBox.expandByPoint(ph)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(dh.addVectors(Jn.min,Ta.min),ph.addVectors(Jn.max,Ta.max),Jn.expandByPoint(dh),Jn.expandByPoint(ph)):(Jn.expandByPoint(Ta.min),Jn.expandByPoint(Ta.max))}Jn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Fi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Fi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fi.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),Fi.add(jr)),i=Math.max(i,n.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new C,l[I]=new C;let h=new C,u=new C,f=new C,d=new Q,p=new Q,x=new Q,g=new C,m=new C;function v(I,E,L){c[I]=c[E]=c[L]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,L),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),a[I].add(g),a[E].add(g),a[L].add(g),l[I].add(m),l[E].add(m),l[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,E=M.length;I<E;++I){let L=M[I],F=L.start,N=L.count;for(let B=F,H=Math.min(t.count,F+N);B<H;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new C,A=new C,S=new C,_=new C;function b(I){S.fromBufferAttribute(i,I),_.copy(S);let E=a[I];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,E);let F=A.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,F)}for(let I=0,E=n.count;I<E;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,s=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fi.fromBufferAttribute(t,e),Fi.normalize(),t.setXYZ(e,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new we(f,h,u)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ps=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rm(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ci()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Pn=new C,ls=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Uf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):o0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):a0(t,this.data.array)}},Gd=new C,Nv=new C,Uv=new ee,kn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Gd.subVectors(n,e).cross(Nv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Gd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uv.getNormalMatrix(t),i=this.coplanarPoint(Gd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fv=0,rn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Ir,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){vt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Q().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mo=class extends rn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qr,Ea=new C,to=new C,eo=new C,no=new Q,Ra=new Q,Ix=new Xt,mh=new C,Ca=new C,gh=new C,Cm=new Q,Vd=new Q,Im=new Q,Qa=class extends Ce{constructor(t=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ps(e,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new ls(n,3,0,!1)),Qr.setAttribute("uv",new ls(n,2,3,!1))}this.geometry=Qr,this.material=t,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),Ix.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-eo.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;xh(mh.set(-.5,-.5,0),eo,o,to,i,s),xh(Ca.set(.5,-.5,0),eo,o,to,i,s),xh(gh.set(.5,.5,0),eo,o,to,i,s),Cm.set(0,0),Vd.set(1,0),Im.set(1,1);let a=t.ray.intersectTriangle(mh,Ca,gh,!1,Ea);if(a===null&&(xh(Ca.set(-.5,.5,0),eo,o,to,i,s),Vd.set(0,1),a=t.ray.intersectTriangle(mh,gh,Ca,!1,Ea),a===null))return;let l=t.ray.origin.distanceTo(Ea);l<t.near||l>t.far||e.push({distance:l,point:Ea.clone(),uv:Is.getInterpolation(Ea,mh,Ca,gh,Cm,Vd,Im,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function xh(r,t,e,n,i,s){no.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ra.x=s*no.x-i*no.y,Ra.y=i*no.x+s*no.y):Ra.copy(no),r.copy(t),r.x+=Ra.x,r.y+=Ra.y,r.applyMatrix4(Ix)}var _h=new C,Pm=new C,tl=class extends Ce{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let s=e[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,s;for(s=0;s<i.length&&!(e<i[s].distance);s++);return i.splice(s,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let s=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(s-=s*e[n].hysteresis),t<s)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){_h.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(_h);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){_h.setFromMatrixPosition(t.matrixWorld),Pm.setFromMatrixPosition(this.matrixWorld);let n=_h.distanceTo(Pm)/t.zoom;e[0].object.visible=!0;let i,s;for(i=1,s=e.length;i<s;i++){let o=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<s&&e[i].hysteresis>0){let o=e[i].distance,a=o*(1-Math.min(e[i].hysteresis,1));n>a&&(e[i].object.visible=!0,this._transitionProgress=(n-a)/(o-a),i++)}for(;i<s;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},ss=new C,Hd=new C,vh=new C,yh=new C,cs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Hd.copy(t).add(e).multiplyScalar(.5),vh.copy(e).sub(t).normalize(),yh.copy(this.origin).sub(Hd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(vh),a=yh.dot(this.direction),l=-yh.dot(vh),c=yh.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Hd).addScaledVector(vh,f),d}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),i=ss.dot(ss)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),A=Math.abs(c),S=Math.abs(h),_,b,I,E,L,F,N,B,H,Y,V,tt;if(y>=A&&y>=S?(I=l,F=u,H=p,tt=m,l>=0?(_=c,b=h,E=f,L=d,N=x,B=g,Y=v,V=M):(_=h,b=c,E=d,L=f,N=g,B=x,Y=M,V=v)):A>=S?(I=c,F=f,H=x,tt=v,c>=0?(_=h,b=l,E=d,L=u,N=g,B=p,Y=M,V=m):(_=l,b=h,E=u,L=d,N=p,B=g,Y=m,V=M)):(I=h,F=d,H=g,tt=M,h>=0?(_=l,b=c,E=u,L=f,N=p,B=x,Y=m,V=v):(_=c,b=l,E=f,L=u,N=x,B=p,Y=v,V=m)),I===0)return null;let X=_/I,et=b/I,dt=1/I,Rt=E-X*F,ie=L-et*F,Z=N-X*H,yt=B-et*H,Pt=Y-X*tt,Ht=V-et*tt,Mt=Pt*yt-Ht*Z,Wt=Rt*Ht-ie*Pt,ze=Z*ie-yt*Rt;if(i){if(Mt<0||Wt<0||ze<0)return null}else if((Mt<0||Wt<0||ze<0)&&(Mt>0||Wt>0||ze>0))return null;let Yt=Mt+Wt+ze;if(Yt===0)return null;let ue=dt*(Mt*F+Wt*H+ze*tt);return(Yt>0?ue<0:ue>0)?null:this.at(ue/Yt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lm=new Xt,tr=new cs,Mh=new sn,Dm=new C,Sh=new C,bh=new C,wh=new C,Nm=new C,Um=new C,Fm=new C,Ah=new Q,Th=new Q,Eh=new Q,Wd=new ge,Rh=new ge,Om=new C,Ch=new C,Be=class extends Ce{constructor(t=new se,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){Rh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Wd.fromBufferAttribute(o[c],e),a?Rh.addScaledVector(Wd,u):Rh.addScaledVector(Wd.sub(n),u))}n.add(Rh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mh.copy(n.boundingSphere),Mh.applyMatrix4(s),tr.copy(t.ray).recast(t.near),!(Mh.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Mh,Dm)===null||tr.origin.distanceToSquared(Dm)>(t.far-t.near)**2))&&(Lm.copy(s).invert(),tr.copy(t.ray).applyMatrix4(Lm),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=M;y<A;y+=3){let S=a.getX(y),_=a.getX(y+1),b=a.getX(y+2);i=Ih(this,m,t,n,c,h,u,S,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);i=Ih(this,o,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=M;y<A;y+=3){let S=y,_=y+1,b=y+2;i=Ih(this,m,t,n,c,h,u,S,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,M=g+1,y=g+2;i=Ih(this,o,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Ov(r,t,e,n,i,s,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ds,a),l===null)return null;Ch.copy(a),Ch.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ch);return c<e.near||c>e.far?null:{distance:c,point:Ch.clone(),object:r}}function Ih(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,Sh),r.getVertexAttribute("position",l,bh),r.getVertexAttribute("position",c,wh);let h=Ov(r,t,e,n,Sh,bh,wh,Om);if(h){let u=new C;Is.getBarycoord(Om,Sh,bh,wh,u),i&&(r.getVertexAttribute("uv",a,Ah),r.getVertexAttribute("uv",l,Th),r.getVertexAttribute("uv",c,Eh),h.uv=new Q().addScaledVector(Ah,u.x).addScaledVector(Th,u.y).addScaledVector(Eh,u.z)),s&&(r.getVertexAttribute("uv1",a,Ah),r.getVertexAttribute("uv1",l,Th),r.getVertexAttribute("uv1",c,Eh),h.uv1=new Q().addScaledVector(Ah,u.x).addScaledVector(Th,u.y).addScaledVector(Eh,u.z)),o&&(r.getVertexAttribute("normal",a,Nm),r.getVertexAttribute("normal",l,Um),r.getVertexAttribute("normal",c,Fm),h.normal=new C().addScaledVector(Nm,u.x).addScaledVector(Um,u.y).addScaledVector(Fm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new C,materialIndex:0};Is.getNormal(Sh,bh,wh,f.normal),h.face=f,h.barycoord=u}return h}var Ia=new ge,Bm=new ge,zm=new ge,km=new ge,Pa=new ge,Ph=new C,Xd=new sn,Gm=new Xt,qd=new cs,el=class extends Be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ph),this.boundingBox.expandByPoint(Ph)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ph),this.boundingSphere.expandByPoint(Ph)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xd.copy(this.boundingSphere),Xd.applyMatrix4(i),t.ray.intersectsSphere(Xd)!==!1&&(Gm.copy(i).invert(),qd.copy(t.ray).applyMatrix4(Gm),!(this.boundingBox!==null&&qd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qd)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Pa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Pa),n.x=Pa.x,n.y=Pa.y,n.z=Pa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Bm.fromBufferAttribute(i.attributes.skinIndex,t),zm.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Ia.copy(e),e.set(0,0,0,0)):(Ia.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=zm.getComponent(s);if(o!==0){let a=Bm.getComponent(s);km.copy(Ia).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(km,o)}}return e.isVector4&&(e.w=Ia.w),e.applyMatrix4(this.bindMatrixInverse)}},So=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dn=class extends Ke{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ue,h=Ue,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vm=new Xt,Bv=new Xt,nl=class r{constructor(t=[],e=[]){this.uuid=ci(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Bv;Vm.multiplyMatrices(a,e[s]),Vm.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Dn(e,t,t,Nn,cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(vt("Skeleton: No bone found with UUID:",s),o=new So),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},ki=class extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},io=new Xt,Hm=new Xt,Lh=[],Wm=new ln,zv=new Xt,La=new Be,Da=new sn,il=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,io),Wm.copy(t.boundingBox).applyMatrix4(io),this.boundingBox.union(Wm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,io),Da.copy(t.boundingSphere).applyMatrix4(io),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),t.ray.intersectsSphere(Da)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,io),Hm.multiplyMatrices(n,io),La.matrixWorld=Hm,La.raycast(t,Lh);for(let o=0,a=Lh.length;o<a;o++){let l=Lh[o];l.instanceId=s,l.object=this,e.push(l)}Lh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(i*this.count),i,this.count,ac,cn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new sn,kv=new Q(.5,.5),Dh=new C,Gi=class{constructor(t=new kn,e=new kn,n=new kn,i=new kn,s=new kn,o=new kn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],v=s[12],M=s[13],y=s[14],A=s[15];if(i[0].setComponents(c-o,d-h,m-p,A-v).normalize(),i[1].setComponents(c+o,d+h,m+p,A+v).normalize(),i[2].setComponents(c+a,d+u,m+x,A+M).normalize(),i[3].setComponents(c-a,d-u,m-x,A-M).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,m-g,A-y).normalize();else if(i[4].setComponents(c-l,d-f,m-g,A-y).normalize(),e===Gn)i[5].setComponents(c+l,d+f,m+g,A+y).normalize();else if(e===Rs)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let e=kv.distanceTo(t.center);return er.radius=.7071067811865476+e,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Dh.x=i.normal.x>0?t.max.x:t.min.x,Dh.y=i.normal.y>0?t.max.y:t.min.y,Dh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Dh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xm=new Xt,bo=class r{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Xm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Gi),n[i].setFromProjectionMatrix(Xm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Gi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};function Gv(r,t){return r-t}function Vv(r,t){return r.z-t.z}function Hv(r,t){return t.z-r.z}var ap=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},zn=new Xt,Wv=new St(1,1,1),Xv=new Gi,qv=new bo,Nh=new ln,Oi=new sn,Yd=new C,qm=new C,Ym=new C,Yv=new C,Zd=new ap,En=new Be,Uh=[];function Zv(r,t,e=0){let n=t.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==t.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)t.setComponent(s+e,o,r.getComponent(s,o))}else t.array.set(r.array,e*n);t.needsUpdate=!0}function Bi(r,t){if(r.constructor!==t.constructor){let e=Math.min(r.length,t.length);for(let n=0;n<e;n++)t[n]=r[n]}else{let e=Math.min(r.length,t.length);t.set(new r.constructor(r.buffer,0,e))}}var sl=class extends Be{constructor(t,e,n=e*2,i){super(new se,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Dn(e,t,t,Jo,Qn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Dn(e,t,t,Nn,cn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Dn(e,t,t,Nn,cn);n.colorSpace=me.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in t.attributes){let o=t.getAttribute(s),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new we(h,l,c);e.setAttribute(s,u)}if(t.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new we(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),s=e.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,zn),this.getBoundingBoxAt(s,Nh).applyMatrix4(zn),t.union(Nh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,zn),this.getBoundingSphereAt(s,Oi).applyMatrix4(zn),t.union(Oi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=pm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;zn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Wv.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=pm(this._availableGeometryIds),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);Zv(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let g=l+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)s.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)s.setX(h+f,l);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,dm(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,dm(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=s.index,p=d.array,x=t-u;for(let g=h;g<h+f;g++)p[g]=p[g]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=s.attributes;for(let d in f){let p=f[d],{array:x,itemSize:g}=p;x.copyWithin(t*g,h*g,(h+u)*g),p.addUpdateRange(t*g,u*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let s=new ln,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),s.expandByPoint(Yd.fromBufferAttribute(a,h))}i.boundingBox=s}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let s=new sn;this.getBoundingBoxAt(t,Nh),Nh.getCenter(s.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Yd.fromBufferAttribute(a,u),l=Math.max(l,s.center.distanceToSquared(Yd))}s.radius=Math.sqrt(l),i.boundingSphere=s}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Gv);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),s=new Int32Array(t);Bi(this._multiDrawCounts,i),Bi(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s;let o=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);Bi(this._mergedDrawCounts,o),Bi(this._mergedDrawStarts,a),Bi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Bi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Bi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Bi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new se,this._initializeGeometry(s));let o=this.geometry;s.index&&Bi(s.index.array,o.index.array);for(let a in s.attributes)Bi(s.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Oi.copy(this.boundingSphere),Oi.applyMatrix4(s),t.ray.intersectsSphere(Oi)!==!1){En.material=this.material,En.geometry.index=o.index,En.geometry.attributes=o.attributes,En.geometry.boundingBox===null&&(En.geometry.boundingBox=new ln),En.geometry.boundingSphere===null&&(En.geometry.boundingSphere=new sn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];En.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,En.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,En.geometry.boundingBox),this.getBoundingSphereAt(c,En.geometry.boundingSphere),En.raycast(t,Uh);for(let u=0,f=Uh.length;u<f;u++){let d=Uh[u];d.object=this,d.batchId=a,e.push(d)}Uh.length=0}En.material=null,En.geometry.index=null,En.geometry.attributes={},En.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",s=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=e.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,a=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,g=this.perObjectFrustumCulled,m=s.image.data,v=t.isArrayCamera?qv:Xv;g&&(t.isArrayCamera?v.setFromArrayCamera(t):(zn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(zn,t.coordinateSystem,t.reversedDepth)));let M=0,y=0;if(this.sortObjects){zn.copy(this.matrixWorld).invert(),qm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(zn),Ym.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(zn);for(let _=0,b=c.length;_<b;_++)if(c[_].visible&&c[_].active){let I=c[_].geometryIndex;this.getMatrixAt(_,zn),this.getBoundingSphereAt(I,Oi).applyMatrix4(zn);let E=!1;if(g&&(E=!v.intersectsSphere(Oi)),!E){let L=x[I],F=Yv.subVectors(Oi.center,qm).dot(Ym);Zd.push(L.start,L.count,F,_)}}let A=Zd.list,S=this.customSort;S===null?A.sort(n.transparent?Hv:Vv):S.call(this,A,t);for(let _=0,b=A.length;_<b;_++){let I=A[_],E=I.start*a*l,L=I.count*l;i==="merged"?y>0&&f[y-1]===E&&d[y-1]===L?p[y-1]++:(f[y]=E,d[y]=L,p[y]=1,y++):(h[M]=E,u[M]=L),m[M]=I.index,M++}Zd.reset()}else for(let A=0,S=c.length;A<S;A++)if(c[A].visible&&c[A].active){let _=c[A].geometryIndex,b=!1;if(g&&(this.getMatrixAt(A,zn),this.getBoundingSphereAt(_,Oi).applyMatrix4(zn),b=!v.intersectsSphere(Oi)),!b){let I=x[_],E=I.start*a*l,L=I.count*l;i==="merged"?y>0&&f[y-1]===E&&d[y-1]===L?p[y-1]++:(f[y]=E,d[y]=L,p[y]=1,y++):(h[M]=E,u[M]=L),m[M]=A,M++}}s.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,s){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,s)}onBeforeShadow(t,e,n,i,s,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,s,o)}},mn=class extends rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fu=new C,du=new C,Zm=new Xt,Na=new cs,Fh=new sn,Jd=new C,Jm=new C,Ri=class extends Ce{constructor(t=new se,e=new mn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)fu.fromBufferAttribute(e,i-1),du.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=fu.distanceTo(du);t.setAttribute("lineDistance",new Et(n,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fh.copy(n.boundingSphere),Fh.applyMatrix4(i),Fh.radius+=s,t.ray.intersectsSphere(Fh)===!1)return;Zm.copy(i).invert(),Na.copy(t.ray).applyMatrix4(Zm);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),M=Oh(this,t,Na,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Oh(this,t,Na,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Oh(this,t,Na,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Oh(this,t,Na,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Oh(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(fu.fromBufferAttribute(a,i),du.fromBufferAttribute(a,s),e.distanceSqToSegment(fu,du,Jd,Jm)>n)return;Jd.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Jd);if(!(c<t.near||c>t.far))return{distance:c,point:Jm.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Km=new C,$m=new C,$n=class extends Ri{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Km.fromBufferAttribute(e,i),$m.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Km.distanceTo($m);t.setAttribute("lineDistance",new Et(n,1))}else vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rl=class extends Ri{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},wo=class extends rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jm=new Xt,lp=new cs,Bh=new sn,zh=new C,ol=class extends Ce{constructor(t=new se,e=new wo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bh.copy(n.boundingSphere),Bh.applyMatrix4(i),Bh.radius+=s,t.ray.intersectsSphere(Bh)===!1)return;jm.copy(i).invert(),lp.copy(t.ray).applyMatrix4(jm);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);zh.fromBufferAttribute(u,g),Qm(zh,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)zh.fromBufferAttribute(u,p),Qm(zh,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qm(r,t,e,n,i,s,o){let a=lp.distanceSqToPoint(r);if(a<e){let l=new C;lp.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var al=class extends Ke{constructor(t,e,n,i,s=Ge,o=Ge,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},pu=class extends al{constructor(t,e,n,i,s,o,a,l){super({},t,e,n,i,s,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},mu=class extends Ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ue,this.minFilter=Ue,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Kn(Object.assign({},t.image)),this}},xr=class extends Ke{constructor(t=[],e,n,i,s,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},gu=class extends xr{constructor(t,e,n,i,s,o){super(t,e,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Ln,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},xu=class extends xr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,li),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ls=class extends Ke{constructor(t=[],e=li,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ao=class extends Ke{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_u=class extends Ke{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Vi=class extends Ke{constructor(t,e,n=Qn,i,s,o,a=Ue,l=Ue,c,h=Ei,u=1){if(h!==Ei&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},To=class extends Vi{constructor(t,e=Qn,n=li,i,s,o=Ue,a=Ue,l,c=Ei){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Eo=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oi=class r extends se{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function p(x,g,m,v,M,y,A,S,_,b,I){let E=y/_,L=A/b,F=y/2,N=A/2,B=S/2,H=_+1,Y=b+1,V=0,tt=0,X=new C;for(let et=0;et<Y;et++){let dt=et*L-N;for(let Rt=0;Rt<H;Rt++){let ie=Rt*E-F;X[x]=ie*v,X[g]=dt*M,X[m]=B,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Rt/_),u.push(1-et/b),V+=1}}for(let et=0;et<b;et++)for(let dt=0;dt<_;dt++){let Rt=f+dt+H*et,ie=f+dt+H*(et+1),Z=f+(dt+1)+H*(et+1),yt=f+(dt+1)+H*et;l.push(Rt,ie,yt),l.push(ie,Z,yt),tt+=6}a.addGroup(d,tt,I),d+=tt,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ll=class r extends se{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+s,x=i+1,g=new C,m=new C;for(let v=0;v<=p;v++){let M=0,y=0,A=0,S=0;if(v<=n){let I=v/n,E=I*Math.PI/2;y=-h-t*Math.cos(E),A=t*Math.sin(E),S=-t*Math.cos(E),M=I*u}else if(v<=n+s){let I=(v-n)/s;y=-h+I*e,A=t,S=0,M=u+I*f}else{let I=(v-n-s)/n,E=I*Math.PI/2;y=h+t*Math.sin(E),A=t*Math.cos(E),S=t*Math.sin(E),M=u+f+I*u}let _=Math.max(0,Math.min(1,M/d)),b=0;v===0?b=-.5/i:v===p&&(b=.5/i);for(let I=0;I<=i;I++){let E=I/i,L=E*Math.PI*2,F=Math.sin(L),N=Math.cos(L);m.x=-A*N,m.y=y,m.z=A*F,a.push(m.x,m.y,m.z),g.set(-A*N,S,A*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+b,_)}if(v>0){let I=(v-1)*x;for(let E=0;E<i;E++){let L=I+E,F=I+E+1,N=v*x+E,B=v*x+E+1;o.push(L,F,N),o.push(F,B,N)}}}this.setIndex(o),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},cl=class r extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new C,h=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(a,3)),this.setAttribute("uv",new Et(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ds=class r extends se{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(d,2));function v(){let y=new C,A=new C,S=0,_=(e-t)/n;for(let b=0;b<=s;b++){let I=[],E=b/s,L=E*(e-t)+t;for(let F=0;F<=i;F++){let N=F/i,B=N*l+a,H=Math.sin(B),Y=Math.cos(B);A.x=L*H,A.y=-E*n+g,A.z=L*Y,u.push(A.x,A.y,A.z),y.set(H,_,Y).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-E),I.push(p++)}x.push(I)}for(let b=0;b<i;b++)for(let I=0;I<s;I++){let E=x[I][b],L=x[I+1][b],F=x[I+1][b+1],N=x[I][b+1];(t>0||I!==0)&&(h.push(E,L,N),S+=3),(e>0||I!==s-1)&&(h.push(L,F,N),S+=3)}c.addGroup(m,S,0),m+=S}function M(y){let A=p,S=new Q,_=new C,b=0,I=y===!0?t:e,E=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let F=0;F<=i;F++){let B=F/i*l+a,H=Math.cos(B),Y=Math.sin(B);_.x=I*Y,_.y=g*E,_.z=I*H,u.push(_.x,_.y,_.z),f.push(0,E,0),S.x=H*.5+.5,S.y=Y*.5*E+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){let N=A+F,B=L+F;y===!0?h.push(B,B+1,N):h.push(B+1,B,N),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class r extends Ds{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hs=class r extends se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(s.slice(),3)),this.setAttribute("uv",new Et(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new C,y=new C,A=new C;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],A),l(M,y,A,v)}function l(v,M,y,A){let S=A+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let I=v.clone().lerp(y,b/S),E=M.clone().lerp(y,b/S),L=S-b;for(let F=0;F<=L;F++)F===0&&b===S?_[b][F]=I:_[b][F]=I.clone().lerp(E,F/L)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let E=Math.floor(I/2);I%2===0?(f(_[b][E+1]),f(_[b+1][E]),f(_[b][E])):(f(_[b][E+1]),f(_[b+1][E+1]),f(_[b+1][E]))}}function c(v){let M=new C;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(v),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){let v=new C;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let y=g(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(y,1-A)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],A=o[v+4],S=Math.max(M,y,A),_=Math.min(M,y,A);S>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new C,M=new C,y=new C,A=new C,S=new Q,_=new Q,b=new Q;for(let I=0,E=0;I<s.length;I+=9,E+=6){v.set(s[I+0],s[I+1],s[I+2]),M.set(s[I+3],s[I+4],s[I+5]),y.set(s[I+6],s[I+7],s[I+8]),S.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),A.copy(v).add(M).add(y).divideScalar(3);let L=g(A);x(S,E+0,v,L),x(_,E+2,M,L),x(b,E+4,y,L)}}function x(v,M,y,A){A<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},hl=class r extends hs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},kh=new C,Gh=new C,Kd=new C,Vh=new Is,ul=class extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(lr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:g,c:m}=Vh;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Vh.getNormal(Kd),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let M=(v+1)%3,y=u[v],A=u[M],S=Vh[h[v]],_=Vh[h[M]],b=`${y}_${A}`,I=`${A}_${y}`,E=f.get(I);E?(Kd.dot(E.normal)<=s&&(d.push(S.x,S.y,S.z),d.push(_.x,_.y,_.z)),f.set(I,null)):f.has(b)||f.set(b,{index0:c[v],index1:c[M],normal:Kd.clone()})}}for(let p of f.values())if(p){let{index0:x,index1:g}=p;kh.fromBufferAttribute(a,x),Gh.fromBufferAttribute(a,g),d.push(kh.x,kh.y,kh.z),d.push(Gh.x,Gh.y,Gh.z)}this.setAttribute("position",new Et(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new Q:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],s=[],o=[],a=new C,l=new Xt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new C)}s[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Jt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Jt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Hn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Q){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends _r{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function c0(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var tg=new C,eg=new C,$d=new c0,jd=new c0,Qd=new c0,vr=class extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(eg.subVectors(i[0],i[1]).add(i[0]),c=eg);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(tg.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=tg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),$d.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),jd.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Qd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&($d.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),jd.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Qd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set($d.calc(l),jd.calc(l),Qd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ng(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Jv(r,t){let e=1-r;return e*e*t}function Kv(r,t){return 2*(1-r)*r*t}function $v(r,t){return r*r*t}function za(r,t,e,n){return Jv(r,t)+Kv(r,e)+$v(r,n)}function jv(r,t){let e=1-r;return e*e*e*t}function Qv(r,t){let e=1-r;return 3*e*e*r*t}function ty(r,t){return 3*(1-r)*r*r*t}function ey(r,t){return r*r*r*t}function ka(r,t,e,n,i){return jv(r,t)+Qv(r,e)+ty(r,n)+ey(r,i)}var Co=class extends Hn{constructor(t=new Q,e=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Q){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ka(t,i.x,s.x,o.x,a.x),ka(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Hn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ka(t,i.x,s.x,o.x,a.x),ka(t,i.y,s.y,o.y,a.y),ka(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends Hn{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Hn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Hn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(za(t,i.x,s.x,o.x),za(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Hn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(za(t,i.x,s.x,o.x),za(t,i.y,s.y,o.y),za(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ng(a,l.x,c.x,h.x,u.x),ng(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Q().fromArray(i))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:vr,CubicBezierCurve:Co,CubicBezierCurve3:dl,EllipseCurve:_r,LineCurve:Io,LineCurve3:pl,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Lo,SplineCurve:Do}),ml=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new vu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ns=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Io(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Po(this.currentPoint.clone(),new Q(t,e),new Q(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Co(this.currentPoint.clone(),new Q(t,e),new Q(n,i),new Q(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Do(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new _r(t,e,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Us=class extends Ns{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ns().fromJSON(i))}return this}};function ny(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Px(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=ay(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let h=a,u=l;for(let f=e;f<i;f+=e){let d=r[f],p=r[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return gl(s,o,e,a,l,c,0),o}function Px(r,t,e,n,i){let s;if(i===_y(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=ig(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=ig(o/n|0,r[o],r[o+1],s);return s&&No(s,s.next)&&(_l(s),s=s.next),s}function yr(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(No(e,e.next)||Xe(e.prev,e,e.next)===0)){if(_l(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gl(r,t,e,n,i,s,o){if(!r)return;!o&&s&&fy(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?sy(r,n,i,s):iy(r)){t.push(l.i,r.i,c.i),_l(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=ry(yr(r),t),gl(r,t,e,n,i,s,2)):o===2&&oy(r,t,e,n,i,s):gl(yr(r),t,e,n,i,s,1);break}}}function iy(r){let t=r.prev,e=r,n=r.next;if(Xe(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),f=Math.max(i,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ua(i,a,s,l,o,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sy(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Xe(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=cp(d,p,t,e,n),v=cp(x,g,t,e,n),M=r.prevZ,y=r.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Ua(a,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Ua(a,h,l,u,c,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Ua(a,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Ua(a,h,l,u,c,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ry(r,t){let e=r;do{let n=e.prev,i=e.next.next;!No(n,i)&&Dx(n,e,e.next,i)&&xl(n,i)&&xl(i,n)&&(t.push(n.i,e.i,i.i),_l(e),_l(e.next),e=r=i),e=e.next}while(e!==r);return yr(e)}function oy(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&my(o,a)){let l=Nx(o,a);o=yr(o,o.next),l=yr(l,l.next),gl(o,t,e,n,i,s,0),gl(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function ay(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Px(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(py(c))}i.sort(ly);for(let s=0;s<i.length;s++)e=cy(i[s],e);return e}function ly(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function cy(r,t){let e=hy(r,t);if(!e)return t;let n=Nx(e,r);return yr(n,n.next),yr(e,e.next)}function hy(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(No(r,e))return e;do{if(No(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lx(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);xl(e,r)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&uy(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function uy(r,t){return Xe(r.prev,r,t.prev)<0&&Xe(t.next,r,r.next)<0}function fy(r,t,e,n){let i=r;do i.z===0&&(i.z=cp(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,dy(i)}function dy(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function cp(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function py(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Lx(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Ua(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&Lx(r,t,e,n,i,s,o,a)}function my(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!gy(r,t)&&(xl(r,t)&&xl(t,r)&&xy(r,t)&&(Xe(r.prev,r,t.prev)||Xe(r,t.prev,t))||No(r,t)&&Xe(r.prev,r,r.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function No(r,t){return r.x===t.x&&r.y===t.y}function Dx(r,t,e,n){let i=Wh(Xe(r,t,e)),s=Wh(Xe(r,t,n)),o=Wh(Xe(e,n,r)),a=Wh(Xe(e,n,t));return!!(i!==s&&o!==a||i===0&&Hh(r,e,t)||s===0&&Hh(r,n,t)||o===0&&Hh(e,r,n)||a===0&&Hh(e,t,n))}function Hh(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Wh(r){return r>0?1:r<0?-1:0}function gy(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Dx(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function xl(r,t){return Xe(r.prev,r,r.next)<0?Xe(r,t,r.next)>=0&&Xe(r,r.prev,t)>=0:Xe(r,t,r.prev)<0||Xe(r,r.next,t)<0}function xy(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Nx(r,t){let e=hp(r.i,r.x,r.y),n=hp(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ig(r,t,e,n){let i=hp(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _l(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hp(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _y(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var up=class{static triangulate(t,e,n=2){return ny(t,e,n)}},ii=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];sg(t),rg(n,t);let o=t.length;e.forEach(sg);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,rg(n,e[l]);let a=up.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function sg(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function rg(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var vl=class r extends se{constructor(t=new Us([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Et(i,3)),this.setAttribute("uv",new Et(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:vy,M,y=!1,A,S,_,b;if(m){M=m.getSpacedPoints(h),y=!0,f=!1;let j=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,j),S=new C,_=new C,b=new C}f||(g=0,d=0,p=0,x=0);let I=a.extractPoints(c),E=I.shape,L=I.holes;!ii.isClockWise(E)&&(E=E.reverse());for(let j=0,ut=L.length;j<ut;j++){let at=L[j];ii.isClockWise(at)&&(L[j]=at.reverse())}function N(j){let at=10000000000000001e-36,It=j[0];for(let xt=1;xt<=j.length;xt++){let re=xt%j.length,zt=j[re],fe=zt.x-It.x,xe=zt.y-It.y,be=fe*fe+xe*xe,U=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(It.x),Math.abs(It.y)),tn=at*U*U;if(be<=tn){j.splice(re,1),xt--;continue}It=zt}}N(E),L.forEach(N);let B=L.length,H=E;for(let j=0;j<B;j++){let ut=L[j];E=E.concat(ut)}function Y(j,ut,at){return ut||Ft("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ut,at)}let V=E.length;function tt(j,ut,at){let It,xt,re,zt=j.x-ut.x,fe=j.y-ut.y,xe=at.x-j.x,be=at.y-j.y,U=zt*zt+fe*fe,tn=zt*be-fe*xe;if(Math.abs(tn)>Number.EPSILON){let de=Math.sqrt(U),De=Math.sqrt(xe*xe+be*be),ct=ut.x-fe/de,Ye=ut.y+zt/de,Zt=at.x-be/De,te=at.y+xe/De,R=((Zt-ct)*be-(te-Ye)*xe)/(zt*be-fe*xe);It=ct+zt*R-j.x,xt=Ye+fe*R-j.y;let w=It*It+xt*xt;if(w<=2)return new Q(It,xt);re=Math.sqrt(w/2)}else{let de=!1;zt>Number.EPSILON?xe>Number.EPSILON&&(de=!0):zt<-Number.EPSILON?xe<-Number.EPSILON&&(de=!0):Math.sign(fe)===Math.sign(be)&&(de=!0),de?(It=-fe,xt=zt,re=Math.sqrt(U)):(It=zt,xt=fe,re=Math.sqrt(U/2))}return new Q(It/re,xt/re)}let X=[];for(let j=0,ut=H.length,at=ut-1,It=j+1;j<ut;j++,at++,It++)at===ut&&(at=0),It===ut&&(It=0),X[j]=tt(H[j],H[at],H[It]);let et=[],dt,Rt=X.concat();for(let j=0,ut=B;j<ut;j++){let at=L[j];dt=[];for(let It=0,xt=at.length,re=xt-1,zt=It+1;It<xt;It++,re++,zt++)re===xt&&(re=0),zt===xt&&(zt=0),dt[It]=tt(at[It],at[re],at[zt]);et.push(dt),Rt=Rt.concat(dt)}let ie;if(g===0)ie=ii.triangulateShape(H,L);else{let j=[],ut=[];for(let at=0;at<g;at++){let It=at/g,xt=d*Math.cos(It*Math.PI/2),re=p*Math.sin(It*Math.PI/2)+x;for(let zt=0,fe=H.length;zt<fe;zt++){let xe=Y(H[zt],X[zt],re);Wt(xe.x,xe.y,-xt),It===0&&j.push(xe)}for(let zt=0,fe=B;zt<fe;zt++){let xe=L[zt];dt=et[zt];let be=[];for(let U=0,tn=xe.length;U<tn;U++){let de=Y(xe[U],dt[U],re);Wt(de.x,de.y,-xt),It===0&&be.push(de)}It===0&&ut.push(be)}}ie=ii.triangulateShape(j,ut)}let Z=ie.length,yt=p+x;for(let j=0;j<V;j++){let ut=f?Y(E[j],Rt[j],yt):E[j];y?(_.copy(A.normals[0]).multiplyScalar(ut.x),S.copy(A.binormals[0]).multiplyScalar(ut.y),b.copy(M[0]).add(_).add(S),Wt(b.x,b.y,b.z)):Wt(ut.x,ut.y,0)}for(let j=1;j<=h;j++)for(let ut=0;ut<V;ut++){let at=f?Y(E[ut],Rt[ut],yt):E[ut];y?(_.copy(A.normals[j]).multiplyScalar(at.x),S.copy(A.binormals[j]).multiplyScalar(at.y),b.copy(M[j]).add(_).add(S),Wt(b.x,b.y,b.z)):Wt(at.x,at.y,u/h*j)}for(let j=g-1;j>=0;j--){let ut=j/g,at=d*Math.cos(ut*Math.PI/2),It=p*Math.sin(ut*Math.PI/2)+x;for(let xt=0,re=H.length;xt<re;xt++){let zt=Y(H[xt],X[xt],It);Wt(zt.x,zt.y,u+at)}for(let xt=0,re=L.length;xt<re;xt++){let zt=L[xt];dt=et[xt];for(let fe=0,xe=zt.length;fe<xe;fe++){let be=Y(zt[fe],dt[fe],It);y?Wt(be.x,be.y+M[h-1].y,M[h-1].x+at):Wt(be.x,be.y,u+at)}}}Pt(),Ht();function Pt(){let j=i.length/3;if(f){let ut=0,at=V*ut;for(let It=0;It<Z;It++){let xt=ie[It];ze(xt[2]+at,xt[1]+at,xt[0]+at)}ut=h+g*2,at=V*ut;for(let It=0;It<Z;It++){let xt=ie[It];ze(xt[0]+at,xt[1]+at,xt[2]+at)}}else{for(let ut=0;ut<Z;ut++){let at=ie[ut];ze(at[2],at[1],at[0])}for(let ut=0;ut<Z;ut++){let at=ie[ut];ze(at[0]+V*h,at[1]+V*h,at[2]+V*h)}}n.addGroup(j,i.length/3-j,0)}function Ht(){let j=i.length/3,ut=0;Mt(H,ut),ut+=H.length;for(let at=0,It=L.length;at<It;at++){let xt=L[at];Mt(xt,ut),ut+=xt.length}n.addGroup(j,i.length/3-j,1)}function Mt(j,ut){let at=j.length;for(;--at>=0;){let It=at,xt=at-1;xt<0&&(xt=j.length-1);for(let re=0,zt=h+g*2;re<zt;re++){let fe=V*re,xe=V*(re+1),be=ut+It+fe,U=ut+xt+fe,tn=ut+xt+xe,de=ut+It+xe;Yt(be,U,tn,de)}}}function Wt(j,ut,at){l.push(j),l.push(ut),l.push(at)}function ze(j,ut,at){ue(j),ue(ut),ue(at);let It=i.length/3,xt=v.generateTopUV(n,i,It-3,It-2,It-1);Me(xt[0]),Me(xt[1]),Me(xt[2])}function Yt(j,ut,at,It){ue(j),ue(ut),ue(It),ue(ut),ue(at),ue(It);let xt=i.length/3,re=v.generateSideWallUV(n,i,xt-6,xt-3,xt-2,xt-1);Me(re[0]),Me(re[1]),Me(re[3]),Me(re[1]),Me(re[2]),Me(re[3])}function ue(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function Me(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yy(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vu[i.type]().fromJSON(i)),new r(n,t.options)}},vy={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Q(s,o),new Q(a,l),new Q(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Q(o,1-l),new Q(c,1-u),new Q(f,1-p),new Q(x,1-m)]:[new Q(a,1-l),new Q(h,1-u),new Q(d,1-p),new Q(g,1-m)]}};function yy(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yl=class r extends hs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Ml=class r extends se{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Jt(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,f=new Q,d=new C,p=new C,x=new C,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,y=Math.sin(M),A=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*A,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let _=l[3*S+0]*y,b=l[3*S+1],I=l[3*S+0]*A;c.push(_,b,I)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,A=y,S=y+t.length,_=y+t.length+1,b=y+1;s.push(A,S,b),s.push(_,b,S)}this.setIndex(s),this.setAttribute("position",new Et(o,3)),this.setAttribute("uv",new Et(a,2)),this.setAttribute("normal",new Et(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Uo=class r extends hs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},us=class r extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let M=0;M<c;M++){let y=M*u-s;p.push(y,-v,0),x.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let M=v+c*m,y=v+c*(m+1),A=v+1+c*(m+1),S=v+1+c*m;d.push(M,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Sl=class r extends se{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new C,p=new Q;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=s+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,M=v,y=v+n+1,A=v+n+2,S=v+1;a.push(M,y,S),a.push(y,A,S)}}this.setIndex(a),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},bl=class r extends se{constructor(t=new Us([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Et(i,3)),this.setAttribute("normal",new Et(s,3)),this.setAttribute("uv",new Et(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];ii.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=ii.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];i.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],M=v[0]+u,y=v[1]+u,A=v[2]+u;n.push(M,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return My(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function My(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var Fs=class r extends se{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,f=new C,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],M=m/n,y=o+M*a,A=t*Math.cos(y),S=Math.sqrt(t*t-A*A),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let I=b/e,E=i+I*s;u.x=-S*Math.cos(E),u.y=A,u.z=S*Math.sin(E),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(I+_,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let M=h[m][v+1],y=h[m][v],A=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&d.push(M,y,S),(m!==n-1||l<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wl=class r extends hs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Mr=class r extends se{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new C,d=new C,p=new C;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=i;m++){let v=m/i*s;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,v=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,y=(i+1)*x+g;l.push(m,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Al=class r extends se{constructor(t=1,e=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new C,f=new C,d=new C,p=new C,x=new C,g=new C,m=new C;for(let M=0;M<=n;++M){let y=M/n*s*Math.PI*2;v(y,s,o,t,d),v(y+.01,s,o,t,p),g.subVectors(p,d),m.addVectors(p,d),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let A=0;A<=i;++A){let S=A/i*Math.PI*2,_=-e*Math.cos(S),b=e*Math.sin(S);u.x=d.x+(_*m.x+b*x.x),u.y=d.y+(_*m.y+b*x.y),u.z=d.z+(_*m.z+b*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(M/n),h.push(A/i)}}for(let M=1;M<=n;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),_=(i+1)*M+y,b=(i+1)*(M-1)+y;a.push(A,S,b),a.push(S,_,b)}this.setIndex(a),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2));function v(M,y,A,S,_){let b=Math.cos(M),I=Math.sin(M),E=A/y*M,L=Math.cos(E);_.x=S*(2+L)*.5*b,_.y=S*(2+L)*I*.5,_.z=S*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Sr=class r extends se{constructor(t=new Lo(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new Q,h=new C,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(d,2));function x(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),v(),m()}function g(M){h=t.getPointAt(M/e,h);let y=o.normals[M],A=o.binormals[M];for(let S=0;S<=i;S++){let _=S/i*Math.PI*2,b=Math.sin(_),I=-Math.cos(_);l.x=I*y.x+b*A.x,l.y=I*y.y+b*A.y,l.z=I*y.z+b*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let A=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),_=(i+1)*M+y,b=(i+1)*(M-1)+y;p.push(A,S,b),p.push(S,_,b)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new vu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Tl=class extends se{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new C,s=new C;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,x=Math.min(a.count,f+d);p<x;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),v=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),s.fromBufferAttribute(o,v),og(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),og(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Et(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function og(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var ag=Object.freeze({__proto__:null,BoxGeometry:oi,CapsuleGeometry:ll,CircleGeometry:cl,ConeGeometry:Ro,CylinderGeometry:Ds,DodecahedronGeometry:hl,EdgesGeometry:ul,ExtrudeGeometry:vl,IcosahedronGeometry:yl,LatheGeometry:Ml,OctahedronGeometry:Uo,PlaneGeometry:us,PolyhedronGeometry:hs,RingGeometry:Sl,ShapeGeometry:bl,SphereGeometry:Fs,TetrahedronGeometry:wl,TorusGeometry:Mr,TorusKnotGeometry:Al,TubeGeometry:Sr,WireframeGeometry:Tl}),El=class extends rn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new St(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Nr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(lg(i))i.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(lg(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Cn(r){let t={};for(let e=0;e<r.length;e++){let n=Nr(r[e]);for(let i in n)t[i]=n[i]}return t}function lg(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Sy(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function h0(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Hc={clone:Nr,merge:Cn},by=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=by,this.fragmentShader=wy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=Sy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(i.value);break;case"v2":this.uniforms[n].value=new Q().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fo=class extends Wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends Os{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Cl=class extends rn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new St(16777215),this.specular=new St(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Il=class extends rn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new St(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pl=class extends rn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Ll=class extends rn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oo=class extends rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dl=class extends rn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new St(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nl=class extends mn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function wi(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ho(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Ux(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function fp(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Fx(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}function Ay(r,t,e,n,i=30){let s=r.clone();s.name=t;let o=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=wi(u,c.times.constructor),c.values=wi(f,c.values.constructor),o.push(c))}s.tracks=o;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s}function Ty(r,t=0,e=r,n=30){n<=0&&(n=30);let i=e.tracks.length,s=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=a.times.length-1,x;if(s<=a.times[0]){let m=h,v=u-h;x=a.values.slice(m,v)}else if(s>=a.times[p]){let m=p*u+h,v=m+u-h;x=a.values.slice(m,v)}else{let m=a.createInterpolant();m.evaluate(s),x=m.resultBuffer.slice()}l==="quaternion"&&new dn().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let v=0;v<d;v+=4){let M=m*d+v;dn.multiplyQuaternionsFlat(c.values,M,x,0,c.values,M)}else{let v=m*d+f,M=d-f*2;for(let y=0;y<M;++y)c.values[v+y]-=x[y]}}return r.blendMode=If,r}var yu=class{static convertArray(t,e){return wi(t,e)}static isTypedArray(t){return bx(t)}static hasTangents(t){return ho(t)}static getKeyframeOrder(t){return Ux(t)}static sortedArray(t,e,n){return fp(t,e,n)}static flattenJSON(t,e,n,i){Fx(t,e,n,i)}static subclip(t,e,n,i,s=30){return Ay(t,e,n,i,s)}static makeClipAdditive(t,e=0,n=t,i=30){return Ty(t,e,n,i)}},fs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends fs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:As,endingEnd:As}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ts:s=t,a=2*e-n;break;case mo:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ts:o=t,l=2*n-e;break;case mo:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let A=0;A!==a;++A)s[A]=m*o[h+A]+v*o[c+A]+M*o[l+A]+y*o[u+A];return s}},zo=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Fl=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends fs{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==a;++g)s[g]=o[c+g]*x+o[l+g]*p;return s}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=d*f+p*2,v=u[m],M=u[m+1],y=t*f+p*2,A=h[y],S=h[y+1],_=Ry(n,e,v,A,i);s[p]=Ox(_,x,M,S,g)}return s}};function Ox(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function Ey(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function Ry(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Ox(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Ey(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wi(e,this.TimeBufferType),this.values=wi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wi(t.times,Array),values:wi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ho(t.settings)&&(n.settings={inTangents:wi(t.settings.inTangents,Array),outTangents:wi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break;case nu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ho(this.settings)&&(cg(this.settings.inTangents,t),cg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ho(this.settings)&&(hg(this.settings.inTangents,t),hg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&bx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fa,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ho(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function cg(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function hg(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Za;var Hi=class extends Un{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=po;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="color";var br=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};br.prototype.ValueTypeName="number";var Bl=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(s,0,o,c-a,o,c,l);return s}},wr=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Un{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=po;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};Go.prototype.ValueTypeName="vector";var Bs=class{constructor(t="",e=-1,n=[],i=kc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Iy(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(Un.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=Ux(l);l=fp(l,1,h),c=fp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new br(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Cy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return br;case"vector":case"vector2":case"vector3":case"vector4":return Go;case"color":return ko;case"quaternion":return wr;case"bool":case"boolean":return Hi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Iy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Cy(r.type);if(r.times===void 0){let n=[],i=[];Fx(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),ho(r.settings)&&(e.settings={inTangents:wi(r.settings.inTangents,Float32Array),outTangents:wi(r.settings.outTangents,Float32Array)}),e}var Ti={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(ug(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!ug(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ug(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vo=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},u0=new Vo,Sn=class{constructor(t){this.manager=t!==void 0?t:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},dp=class extends Error{constructor(t,e){super(t),this.response=e}},ai=class extends Sn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Ti.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(rs[t]!==void 0){rs[t].push({onLoad:e,onProgress:n,onError:i});return}rs[t]=[],rs[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=rs[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:M,value:y})=>{if(M)m.close();else{x+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,_=h.length;S<_;S++){let b=h[S];b.onProgress&&b.onProgress(A)}m.enqueue(y),v()}},M=>{m.error(M)})}}});return new Response(g)}else throw new dp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ti.add(`file:${t}`,c);let h=rs[t];delete rs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=rs[t];if(h===void 0)throw this.manager.itemError(t),c;delete rs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Mu=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(s.parse(JSON.parse(a)))}catch(l){i?i(l):Ft(l),s.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Bs.parse(t[n]);e.push(i)}return e}},Su=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=[],a=new xr,l=new ai(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=s.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Ge),a.image=o,a.format=d.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=s.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),o[p].format=f.format,o[p].width=f.width,o[p].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Ge),a.format=f.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},so=new WeakMap,zs=class extends Sn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Ti.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=so.get(o);u===void 0&&(u=[],so.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=_o("img");function l(){h(),e&&e(this);let u=so.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}so.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),Ti.remove(`image:${t}`);let f=so.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}so.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ti.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}},bu=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=new Ls;s.colorSpace=yn;let o=new zs(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,e&&e(s))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return s}},wu=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new Dn,a=new ai(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(h){i!==void 0?i(h):Ft(h);return}s._applyTexData(o,c),e&&e(o,c)},n,i),o}createDataTexture(t){let e=new Dn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Ln,t.wrapT=e.wrapT!==void 0?e.wrapT:Ln,t.magFilter=e.magFilter!==void 0?e.magFilter:Ge,t.minFilter=e.minFilter!==void 0?e.minFilter:Ge,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=qi),e.mipmapCount===1&&(t.minFilter=Ge),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Au=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=new Ke,o=new zs(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Ci=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zl=class extends Ci{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tp=new Xt,fg=new C,dg=new C,Ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fg.setFromMatrixPosition(t.matrixWorld),e.position.copy(fg),dg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){tp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tp,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(tp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xh=new C,qh=new dn,zi=new C,Tr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xh,qh,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,qh,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Xh,qh,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,qh,zi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},bs=new C,pg=new Q,mg=new Q,an=class extends Tr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,pg,mg),e.subVectors(mg,pg)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pp=class extends Ar{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=hr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},kl=class extends Ci{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new pp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},mp=class extends Ar{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Gl=class extends Ci{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Er=class extends Tr{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gp=class extends Ar{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vl=class extends Ci{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new gp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Hl=class extends Ci{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Wl=class extends Ci{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Ho=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new C)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,s=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*s),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*s)),e.addScaledVector(o[6],.315392*(3*s*s-1)),e.addScaledVector(o[7],1.092548*(n*s)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,s=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*s),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*s),e.addScaledVector(o[6],.743125*s*s-.247708),e.addScaledVector(o[7],2*.429043*n*s),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,s=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*s,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*s,e[6]=.315392*(3*s*s-1),e[7]=1.092548*n*s,e[8]=.546274*(n*n-i*i)}},Xl=class extends Ci{constructor(t=new Ho,e=1){super(void 0,e),Mn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},gg={},ql=class r extends Sn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let s=this,o=new ai(s.manager);o.setPriority(s.priority),o.setCache(s.cache),o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(t,function(a){try{e(s.parse(JSON.parse(a)))}catch(l){i?i(l):Ft(l),s.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return r.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:El,SpriteMaterial:Mo,RawShaderMaterial:Fo,ShaderMaterial:Wn,PointsMaterial:wo,MeshPhysicalMaterial:Rl,MeshStandardMaterial:Os,MeshPhongMaterial:Cl,MeshToonMaterial:Il,MeshNormalMaterial:Pl,MeshLambertMaterial:Ll,MeshDepthMaterial:Oo,MeshDistanceMaterial:Bo,MeshBasicMaterial:ri,MeshMatcapMaterial:Dl,LineDashedMaterial:Nl,LineBasicMaterial:mn,Material:rn,...gg}[t],i;return n===void 0?(Mn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new rn):i=new n,i}static registerMaterial(t,e){gg[t]=e}},Wo=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Yl=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Zl=class extends Ps{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Jl=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new ai(s.manager);o.setPriority(s.priority),o.setCache(s.cache),o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(t,function(a){try{e(s.parse(JSON.parse(a)))}catch(l){i?i(l):Ft(l),s.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let g=d.interleavedBuffers[p],m=s(d,g.buffer),v=co(g.type,m),M;return g.isInstancedInterleavedBuffer?M=new Zl(v,g.stride,g.meshPerAttribute):M=new Ps(v,g.stride),M.uuid=g.uuid,g.usage!==void 0&&M.setUsage(g.usage),e[p]=M,M}function s(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let o=t.isInstancedBufferGeometry?new Yl:new se;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(o.instanceCount=t.instanceCount);let a=t.data.index;if(a!==void 0){let d=co(a.type,a.array);o.setIndex(new we(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let g=i(t.data,p.data);x=new ls(g,p.itemSize,p.offset,p.normalized)}else{let g=co(p.type,p.array);p.isInstancedBufferAttribute?x=new ki(g,p.itemSize,p.normalized,p.meshPerAttribute):x=new we(g,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),o.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let g=0,m=p.length;g<m;g++){let v=p[g],M;if(v.isInterleavedBufferAttribute){let y=i(t.data,v.data);M=new ls(y,v.itemSize,v.offset,v.normalized)}else{let y=co(v.type,v.array);M=new we(y,v.itemSize,v.normalized)}v.name!==void 0&&(M.name=v.name),v.usage!==void 0&&M.setUsage(v.usage),v.gpuType!==void 0&&(M.gpuType=v.gpuType),x.push(M)}o.morphAttributes[d]=x}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let x=u[d],g=x.count===null?1/0:x.count;o.addGroup(x.start,g,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new sn().fromJSON(f)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},ep={},Tu=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=this.path===""?Wo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),Ft("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),Ft("ObjectLoader: Can't load "+t);return}s.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Wo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let s=new ai(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let o=await s.loadAsync(t,e),a;try{a=JSON.parse(o)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,s,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),s=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,s),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){ep[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let s=new Us().fromJSON(t[n]);e[s.uuid]=s}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),t!==void 0)for(let s=0,o=t.length;s<o;s++){let a=new nl().fromJSON(t[s],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Jl;for(let s=0,o=t.length;s<o;s++){let a,l=t[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in ag?a=ag[l.type].fromJSON(l,e):l.type in ep?a=ep[l.type].fromJSON(l,e):vt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let s=new ql;s.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],s=Bs.parse(i);e[s.uuid]=s}return e}parseImages(t,e){let n=this,i={},s;function o(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:co(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Vo(e);s=new zs(l),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Dn(m.data,m.width,m.height)))}i[u.uuid]=new Kn(d)}else{let d=a(u.url);i[u.uuid]=new Kn(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function s(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:co(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new zs(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await s(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Dn(p.data,p.width,p.height)))}n[l.uuid]=new Kn(h)}else{let h=await s(l.url);n[l.uuid]=new Kn(h)}}}return n}parseTextures(t,e){function n(s,o){return typeof s=="number"?s:(vt("ObjectLoader.parseTexture: Constant should be in numeric form.",s),o[s])}let i={};if(t!==void 0)for(let s=0,o=t.length;s<o;s++){let a=t[s];a.image===void 0&&vt('ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&vt("ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new Ls,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Dn:h=new Ke,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,Py)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],xg),h.wrapT=n(a.wrap[1],xg)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,_g)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,_g)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.normalized!==void 0&&(h.normalized=a.normalized),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,s){let o;function a(f){return e[f]===void 0&&vt("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p];n[g]===void 0&&vt("ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&vt("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&vt("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":o=new ja,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new St(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new $a(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new Ka(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new an(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view)),o.updateProjectionMatrix();break;case"OrthographicCamera":o=new Er(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view)),o.updateProjectionMatrix();break;case"AmbientLight":o=new Hl(t.color,t.intensity);break;case"DirectionalLight":o=new Vl(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new Gl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new Wl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new kl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"",t.map!==void 0&&(o.map=c(t.map));break;case"HemisphereLight":o=new zl(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new Ho().fromArray(t.sh);o=new Xl(f,t.intensity);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),o=new el(h,u),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),o=new Be(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;o=new il(h,u,d),o.instanceMatrix=new ki(new Float32Array(p.array),16),x!==void 0&&(o.instanceColor=new ki(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(o.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),o=new sl(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(g=>{let m=null,v=null;return g.boundingBox!==void 0&&(m=new ln().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(v=new sn().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:v}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t.availableInstanceIds.slice().sort((g,m)=>g-m),o._availableGeometryIds=t.availableGeometryIds.slice().sort((g,m)=>g-m),o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new sn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new ln().fromJSON(t.boundingBox));break;case"LOD":o=new tl;break;case"Line":o=new Ri(a(t.geometry),l(t.material));break;case"LineLoop":o=new rl(a(t.geometry),l(t.material));break;case"LineSegments":o=new $n(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new ol(a(t.geometry),l(t.material));break;case"Sprite":o=new Qa(l(t.material)),t.center!==void 0&&o.center.fromArray(t.center);break;case"Group":o=new Ai;break;case"Bone":o=new So;break;default:o=new Ce}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.pivot!==void 0&&(o.pivot=new C().fromArray(t.pivot)),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&(o.matrix.decompose(o.position,o.quaternion,o.scale),o.pivot!==null&&o.position.copy(o.pivot).applyMatrix4(o.matrix).sub(o.pivot))):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(o.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&o.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(o.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(o.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(o.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(o.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(o.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.static!==void 0&&(o.static=t.static),t.count!==void 0&&(o.count=t.count),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],e,n,i,s))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let p=f[d];o.animations.push(s[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate),t.transition!==void 0&&(o.transition=t.transition);let f=t.levels;for(let d=0;d<f.length;d++){let p=f[d],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?vt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Ce}})}},Py={UVMapping:nc,CubeReflectionMapping:li,CubeRefractionMapping:Xi,EquirectangularReflectionMapping:Pr,EquirectangularRefractionMapping:Lr},xg={RepeatWrapping:Es,ClampToEdgeWrapping:Ln,MirroredRepeatWrapping:fo},_g={NearestFilter:Ue,NearestMipmapNearestFilter:Zo,NearestMipmapLinearFilter:ic,LinearFilter:Ge,LinearMipmapNearestFilter:bf,LinearMipmapLinearFilter:qi},np=new WeakMap,Eu=class extends Sn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Ti.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{np.has(o)===!0?(i&&i(np.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),np.set(l,c),Ti.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Ti.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Yh,Xo=class{static getContext(){return Yh===void 0&&(Yh=new(window.AudioContext||window.webkitAudioContext)),Yh}static setContext(t){Yh=t}},Ru=class extends Sn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0),h=Xo.getContext(),u=t+"#decode";s.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),s.manager.itemEnd(u)}).catch(function(f){a(f),s.manager.itemEnd(u)})}catch(c){a(c)}},n,i);function a(l){i?i(l):Ft(l),s.manager.itemError(t)}}},vg=new Xt,yg=new Xt,nr=new Xt,Cu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new an,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new an,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,nr.copy(t.projectionMatrix);let i=e.eyeSep/2,s=i*e.near/e.focus,o=e.near*Math.tan(lr*e.fov*.5)/e.zoom,a,l;yg.elements[12]=-i,vg.elements[12]=i,a=-o*e.aspect+s,l=o*e.aspect+s,nr.elements[0]=2*e.near/(l-a),nr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(nr),a=-o*e.aspect-s,l=o*e.aspect-s,nr.elements[0]=2*e.near/(l-a),nr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(nr)}this.cameraL.matrix.copy(t.matrixWorld).multiply(yg),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(vg),this.cameraR.matrixWorldNeedsUpdate=!0}},ro=-90,oo=1,Rr=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(ro,oo,t,e);i.layers=this.layers,this.add(i);let s=new an(ro,oo,t,e);s.layers=this.layers,this.add(s);let o=new an(ro,oo,t,e);o.layers=this.layers,this.add(o);let a=new an(ro,oo,t,e);a.layers=this.layers,this.add(a);let l=new an(ro,oo,t,e);l.layers=this.layers,this.add(l);let c=new an(ro,oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kl=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},$l=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ly.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ly(){this._document.hidden===!1&&this.reset()}var ir=new C,ip=new dn,Dy=new C,sr=new C,rr=new C,Iu=class extends Ce{constructor(){super(),this.type="AudioListener",this.context=Xo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new $l}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ir,ip,Dy),sr.set(0,0,-1).applyQuaternion(ip),rr.set(0,1,0).applyQuaternion(ip),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(ir.x,n),e.positionY.linearRampToValueAtTime(ir.y,n),e.positionZ.linearRampToValueAtTime(ir.z,n),e.forwardX.linearRampToValueAtTime(sr.x,n),e.forwardY.linearRampToValueAtTime(sr.y,n),e.forwardZ.linearRampToValueAtTime(sr.z,n),e.upX.linearRampToValueAtTime(rr.x,n),e.upY.linearRampToValueAtTime(rr.y,n),e.upZ.linearRampToValueAtTime(rr.z,n)}else e.setPosition(ir.x,ir.y,ir.z),e.setOrientation(sr.x,sr.y,sr.z,rr.x,rr.y,rr.z)}},jl=class extends Ce{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){vt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(vt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){vt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(vt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},or=new C,Mg=new dn,Ny=new C,ar=new C,Pu=class extends jl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(or,Mg,Ny),ar.set(0,0,1).applyQuaternion(Mg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(or.x,n),e.positionY.linearRampToValueAtTime(or.y,n),e.positionZ.linearRampToValueAtTime(or.z,n),e.orientationX.linearRampToValueAtTime(ar.x,n),e.orientationY.linearRampToValueAtTime(ar.y,n),e.orientationZ.linearRampToValueAtTime(ar.z,n)}else e.setPosition(or.x,or.y,or.z),e.setOrientation(ar.x,ar.y,ar.z)}},Lu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ql=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,s=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){dn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){let o=this._workIndex*s;dn.multiplyQuaternionsFlat(t,o,t,e,t,n),dn.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},f0="\\[\\]\\.:\\/",Uy=new RegExp("["+f0+"]","g"),d0="[^"+f0+"]",Fy="[^"+f0.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",d0),By=/(WCOD+)?/.source.replace("WCOD",Fy),zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",d0),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",d0),Gy=new RegExp("^"+Oy+By+zy+ky+"$"),Vy=["material","materials","bones","map"],Zh=["__proto__","constructor","prototype"],xp=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(t){let e=Gy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Vy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zh.includes(n)||Zh.includes(e.objectIndex)||Zh.includes(i)||Zh.includes(s)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=xp;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Du=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ci(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,o=s.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(f);for(let x=0,g=o;x!==g;++x)s[x].push(new Re(f,n[x],i[x]))}else if(p<c){a=t[p];let x=--c,g=t[x];e[g.uuid]=p,t[p]=g,e[d]=x,t[x]=f;for(let m=0,v=o;m!==v;++m){let M=s[m],y=M[x],A=M[p];M[p]=y,A===void 0&&(A=new Re(f,n[m],i[m])),M[x]=A}}else t[p]!==a&&Ft("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=s){let u=s++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],g=x[u],m=x[h];x[h]=g,x[u]=m}}}this.nCachedObjects_=s}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<s){let f=--s,d=t[f],p=--o,x=t[p];u!==f&&(e[d.uuid]=u),t[u]=d,f!==p&&(e[x.uuid]=f),t[f]=x,t.pop();for(let g=0,m=i;g!==m;++g){let v=n[g],M=v[f],y=v[p];v[u]=M,v[f]=y,v.pop()}}else{let f=--o,d=t[f];u!==f&&(e[d.uuid]=u),t[u]=d,t.pop();for(let p=0,x=i;p!==x;++p){let g=n[p];g[u]=g[f],g.pop()}}}this.nCachedObjects_=s}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],s=this._bindings;if(i!==void 0)return s[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=s.length,n[t]=i,o.push(t),a.push(e),s.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new Re(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,s=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=i[a];e[c]=n,o[n]=l,o.pop(),s[n]=s[a],s.pop(),i[n]=i[a],i.pop()}}},tc=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let s=e.tracks,o=s.length,a=new Array(o),l={endingStart:As,endingEnd:As};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Xp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let s=this._startTime;if(s!==null){let l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case If:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case kc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,s=this._loopCount,o=n===qp;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===Wp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,s=i.endingStart,o=i.endingEnd;if(n?(i.endingStart=Ts,i.endingEnd=Ts):(t?i.endingStart=this.zeroSlopeAtStart?Ts:As:i.endingStart=mo,e?i.endingEnd=this.zeroSlopeAtEnd?Ts:As:i.endingEnd=mo),i.endingStart!==s||i.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}},Hy=new Float32Array(1),Nu=class extends Vn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==s;++u){let f=i[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new Ql(Re.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip.get(i);this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,s=this._actionsByClip,o=s.get(e);if(o===void 0)o={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,s.set(e,o);else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let s=t._clip.uuid,o=this._actionsByClip,a=o.get(s),l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&o.delete(s),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i.get(e);o===void 0&&(o=new Map,i.set(e,o)),o.set(n,t),t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),a.delete(s),a.size===0&&o.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new zo(new Float32Array(2),new Float32Array(2),1,Hy),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){let i=e||this._root,s=i.uuid,o=typeof t=="string"?Bs.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=kc),l!==void 0){let u=l.actionByRoot.get(s);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new tc(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){let n=e||this._root,i=n.uuid,s=typeof t=="string"?Bs.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,s=i.get(n);if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(e);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName,s=i.get(e);if(s!==void 0)for(let o of s.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Uu=class extends yo{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let s=0;s<this.textures.length;s++){let o=new fr(null,t,e,n);o.isRenderTargetTexture=!0,o.renderTarget=this,this.textures[s]=o}this._setTextureOptions(i)}},Fu=class r{constructor(t){this.value=t}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},Wy=0,Ou=class extends Vn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Wy++}),this.name="",this.usage=Gc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let s=e[n];Array.isArray(s)?this.uniforms.push(s.map(o=>o.clone())):this.uniforms.push(s.clone())}return this}clone(){return new this.constructor().copy(this)}},Bu=class{constructor(t,e,n,i,s,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Sg=new Xt,zu=class{constructor(t,e,n=0,i=1/0){this.ray=new cs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sg),this}intersectObject(t,e=!0,n=[]){return _p(t,this,n,e),n.sort(bg),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)_p(t[i],this,n,e);return n.sort(bg),n}};function bg(r,t){return r.distance-t.distance}function _p(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)_p(s[o],t,e,!0)}}var ku=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,vt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Gu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Vu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},_0=class _0{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};_0.prototype.isMatrix2=!0;var Hu=_0,wg=new Q,ec=class{constructor(t=new Q(1/0,1/0),e=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wg.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wg).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ag=new C,Jh=new C,ao=new C,lo=new C,sp=new C,Xy=new C,qy=new C,Wu=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ag.subVectors(t,this.start),Jh.subVectors(this.end,this.start);let n=Jh.dot(Jh);if(n===0)return 0;let s=Jh.dot(Ag)/n;return e&&(s=Jt(s,0,1)),s}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=Xy,n=qy){let i=10000000000000001e-32,s,o,a=this.start,l=t.start,c=this.end,h=t.end;ao.subVectors(c,a),lo.subVectors(h,l),sp.subVectors(a,l);let u=ao.dot(ao),f=lo.dot(lo),d=lo.dot(sp);if(u<=i&&f<=i)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(u<=i)s=0,o=d/f,o=Jt(o,0,1);else{let p=ao.dot(sp);if(f<=i)o=0,s=Jt(-p/u,0,1);else{let x=ao.dot(lo),g=u*f-x*x;g!==0?s=Jt((x*d-p*f)/g,0,1):s=0,o=(x*s+d)/f,o<0?(o=0,s=Jt(-p/u,0,1)):o>1&&(o=1,s=Jt((x-p)/u,0,1))}}return e.copy(a).addScaledVector(ao,s),n.copy(l).addScaledVector(lo,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Tg=new C,Xu=class extends Ce{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new se,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Et(i,3));let s=new mn({fog:!1,toneMapped:!1});this.cone=new $n(n,s),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Tg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Tg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ws=new C,Kh=new Xt,rp=new Xt,qu=class extends $n{constructor(t){let e=Bx(t),n=new se,i=[],s=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new Et(i,3)),n.setAttribute("color",new Et(s,3));let o=new mn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new St(255),l=new St(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");rp.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<e.length;s++){let a=e[s];a.parent&&a.parent.isBone&&(Kh.multiplyMatrices(rp,a.matrixWorld),ws.setFromMatrixPosition(Kh),i.setXYZ(o,ws.x,ws.y,ws.z),Kh.multiplyMatrices(rp,a.parent.matrixWorld),ws.setFromMatrixPosition(Kh),i.setXYZ(o+1,ws.x,ws.y,ws.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,t.r,t.g,t.b),i.setXYZ(s+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Bx(r){let t=[];r.isBone===!0&&t.push(r);for(let e=0;e<r.children.length;e++)t.push(...Bx(r.children[e]));return t}var Yu=class extends Be{constructor(t,e,n){let i=new Fs(e,4,2),s=new ri({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Yy=new C,Eg=new St,Rg=new St,Zu=class extends Ce{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Uo(e);i.rotateY(Math.PI*.5),this.material=new ri({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),o=new Float32Array(s.count*3);i.setAttribute("color",new we(o,3)),this.add(new Be(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Eg.copy(this.light.color),Rg.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let s=n<i/2?Eg:Rg;e.setXYZ(n,s.r,s.g,s.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(Yy.setFromMatrixPosition(this.light.matrixWorld).negate())}},Ju=class extends $n{constructor(t=10,e=10,n=4473924,i=8947848){n=new St(n),i=new St(i);let s=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=e;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=f===s?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new se;h.setAttribute("position",new Et(l,3)),h.setAttribute("color",new Et(c,3));let u=new mn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ku=class extends $n{constructor(t=10,e=16,n=8,i=64,s=4473924,o=8947848){s=new St(s),o=new St(o);let a=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,p=Math.cos(f)*t;a.push(0,0,0),a.push(d,0,p);let x=u&1?s:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?s:o,d=t-t/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d;a.push(g,0,m),l.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d,a.push(g,0,m),l.push(f.r,f.g,f.b)}}let c=new se;c.setAttribute("position",new Et(a,3)),c.setAttribute("color",new Et(l,3));let h=new mn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Cg=new C,$h=new C,Ig=new C,$u=class extends Ce{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new se;i.setAttribute("position",new Et([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let s=new mn({fog:!1,toneMapped:!1});this.lightPlane=new Ri(i,s),this.add(this.lightPlane),i=new se,i.setAttribute("position",new Et([0,0,0,0,0,1],3)),this.targetLine=new Ri(i,s),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Cg.setFromMatrixPosition(this.light.matrixWorld),$h.setFromMatrixPosition(this.light.target.matrixWorld),Ig.subVectors($h,Cg),this.lightPlane.lookAt($h),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt($h),this.targetLine.scale.z=Ig.length()}},jh=new C,Je=new Tr,ju=class extends $n{constructor(t){let e=new se,n=new mn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){l(p),l(x)}function l(p){i.push(0,0,0),s.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}e.setAttribute("position",new Et(i,3)),e.setAttribute("color",new Et(s,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new St(16755200),h=new St(16711680),u=new St(43775),f=new St(16777215),d=new St(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,s){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,s,o;if(Je.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,o=0;else if(this.camera.coordinateSystem===Gn)s=-1,o=1;else if(this.camera.coordinateSystem===Rs)s=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);$e("c",e,t,Je,0,0,s),$e("t",e,t,Je,0,0,o),$e("n1",e,t,Je,-n,-i,s),$e("n2",e,t,Je,n,-i,s),$e("n3",e,t,Je,-n,i,s),$e("n4",e,t,Je,n,i,s),$e("f1",e,t,Je,-n,-i,o),$e("f2",e,t,Je,n,-i,o),$e("f3",e,t,Je,-n,i,o),$e("f4",e,t,Je,n,i,o),$e("u1",e,t,Je,n*.7,i*1.1,s),$e("u2",e,t,Je,-n*.7,i*1.1,s),$e("u3",e,t,Je,0,i*2,s),$e("cf1",e,t,Je,-n,0,o),$e("cf2",e,t,Je,n,0,o),$e("cf3",e,t,Je,0,-i,o),$e("cf4",e,t,Je,0,i,o),$e("cn1",e,t,Je,-n,0,s),$e("cn2",e,t,Je,n,0,s),$e("cn3",e,t,Je,0,-i,s),$e("cn4",e,t,Je,0,i,s),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function $e(r,t,e,n,i,s,o){jh.set(i,s,o).unproject(n);let a=t[r];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],jh.x,jh.y,jh.z)}}var Qh=new ln,Qu=class extends $n{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new se;s.setIndex(new we(n,1)),s.setAttribute("position",new we(i,3)),super(s,new mn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Qh.setFromObject(this.object),Qh.isEmpty())return;let t=Qh.min,e=Qh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},tf=class extends $n{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new se;s.setIndex(new we(n,1)),s.setAttribute("position",new Et(i,3)),super(s,new mn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ef=class extends Ri{constructor(t,e=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new se;o.setAttribute("position",new Et(s,3)),o.computeBoundingSphere(),super(o,new mn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new se;l.setAttribute("position",new Et(a,3)),l.computeBoundingSphere(),this.add(new Be(l,new ri({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Pg=new C,tu,op,nf=class extends Ce{constructor(t=new C(0,0,1),e=new C(0,0,0),n=1,i=16776960,s=n*.2,o=s*.2){super(),this.type="ArrowHelper",tu===void 0&&(tu=new se,tu.setAttribute("position",new Et([0,0,0,0,1,0],3)),op=new Ro(.5,1,5,1),op.translate(0,-.5,0)),this.position.copy(e),this.line=new Ri(tu,new mn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Be(op,new ri({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,s,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Pg.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Pg,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},sf=class extends $n{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new se;i.setAttribute("position",new Et(e,3)),i.setAttribute("color",new Et(n,3));let s=new mn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(t,e,n){let i=new St,s=this.geometry.attributes.color.array;return i.set(t),i.toArray(s,0),i.toArray(s,3),i.set(e),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},rf=class{constructor(){this.type="ShapePath",this.color=new St,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Ns,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,s,o){return this.currentPath.bezierCurveTo(t,e,n,i,s,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Q);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],g=l[(p+1)%d];if(x.y>u!=g.y>u){let m=x.x+(u-x.y)*(g.x-x.x)/(g.y-x.y);f.push(m)}}return f.length>1&&(f.sort((p,x)=>p-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(vt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),s=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ii.area(c);if(h===0)continue;let u=new ec;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);s.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}s.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<s.length;l++){let c=s[l],h=0;for(let u=l-1;u>=0;u--){let f=s[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of s)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of s){if(l.exclude||l.role!=="outer")continue;let c=new Us;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of s){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new Ns;h.curves=l.subPath.curves,c.holes.push(h)}return o}},of=class extends Vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},os=Zy();function Zy(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Jy(r){Math.abs(r)>65504&&vt("DataUtils.toHalfFloat(): Value out of range."),r=Jt(r,-65504,65504),os.floatView[0]=r;let t=os.uint32View[0],e=t>>23&511;return os.baseTable[e]+((t&8388607)>>os.shiftTable[e])}function Ky(r){let t=r>>10;return os.uint32View[0]=os.mantissaTable[os.offsetTable[t]+(r&1023)]+os.exponentTable[t],os.floatView[0]}var af=class{static toHalfFloat(t){return Jy(t)}static fromHalfFloat(t){return Ky(t)}};function $y(r,t){let e=r.image&&r.image.width?r.image.width/r.image.height:1;return e>t?(r.repeat.x=1,r.repeat.y=e/t,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=t/e,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function jy(r,t){let e=r.image&&r.image.width?r.image.width/r.image.height:1;return e>t?(r.repeat.x=t/e,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=e/t,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function Qy(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function Ff(r,t,e,n){let i=t1(n);switch(e){case Rf:return r*t;case ac:return r*t/i.components*i.byteLength;case Jo:return r*t/i.components*i.byteLength;case ps:return r*t*2/i.components*i.byteLength;case lc:return r*t*2/i.components*i.byteLength;case Cf:return r*t*3/i.components*i.byteLength;case Nn:return r*t*4/i.components*i.byteLength;case cc:return r*t*4/i.components*i.byteLength;case Ko:case $o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case uc:case dc:return Math.max(r,16)*Math.max(t,8)/4;case hc:case fc:return Math.max(r,8)*Math.max(t,8)/2;case pc:case mc:case xc:case _c:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case gc:case ta:case vc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Oc:case Bc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ea:case zc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(r){switch(r){case Fn:case wf:return{byteLength:1,components:1};case Dr:case Af:case Xn:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case Qn:case sc:case cn:return{byteLength:4,components:1};case Tf:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var lf=class{static contain(t,e){return $y(t,e)}static cover(t,e){return jy(t,e)}static fill(t){return Qy(t)}static getByteLength(t,e,n,i){return Ff(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function o_(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function e1(r){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(r.bindBuffer(h,l),f.length===0)r.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){let x=f[d],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let g=f[p];r.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l1=`#ifdef USE_AOMAP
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
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m1=`#ifdef USE_IRIDESCENCE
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
#endif`,g1=`#ifdef USE_BUMPMAP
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,T1=`vec3 transformedNormal = objectNormal;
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
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",L1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y1=`#ifdef USE_ANISOTROPY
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
#endif`,Z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j1=`PhysicalMaterial material;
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
#endif`,Q1=`uniform sampler2D dfgLUT;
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
}`,tM=`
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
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
#endif`,nM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uM=`#if defined( USE_POINTS_UV )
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
#endif`,fM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mM=`#if defined( USE_MORPHCOLORS )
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
#endif`,gM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xM=`#ifdef USE_MORPHTARGETS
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
#endif`,_M=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wM=`#ifdef USE_NORMALMAP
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
#endif`,AM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,NM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kM=`float getShadowMask() {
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
}`,GM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VM=`#ifdef USE_SKINNING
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
#endif`,HM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WM=`#ifdef USE_SKINNING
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
#endif`,XM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JM=`#ifdef USE_TRANSMISSION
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
#endif`,KM=`#ifdef USE_TRANSMISSION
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nS=`uniform sampler2D t2D;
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
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sS=`uniform float backgroundBlurriness;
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
}`,rS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aS=`#include <common>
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
}`,lS=`#if DEPTH_PACKING == 3200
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
}`,cS=`#define DISTANCE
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
}`,hS=`#define DISTANCE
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
}`,uS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dS=`uniform float scale;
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
}`,pS=`uniform vec3 diffuse;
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
}`,mS=`#include <common>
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
}`,gS=`uniform vec3 diffuse;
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
}`,xS=`#define LAMBERT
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
}`,_S=`#define LAMBERT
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
}`,vS=`#define MATCAP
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
}`,yS=`#define MATCAP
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
}`,MS=`#define NORMAL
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
}`,SS=`#define NORMAL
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
}`,bS=`#define PHONG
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
}`,wS=`#define PHONG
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
}`,AS=`#define STANDARD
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
}`,TS=`#define STANDARD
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
}`,ES=`#define TOON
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
}`,RS=`#define TOON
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
}`,CS=`uniform float size;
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
}`,IS=`uniform vec3 diffuse;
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
}`,PS=`#include <common>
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
}`,LS=`uniform vec3 color;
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
}`,DS=`uniform float rotation;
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
}`,NS=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:s1,alphamap_pars_fragment:r1,alphatest_fragment:o1,alphatest_pars_fragment:a1,aomap_fragment:l1,aomap_pars_fragment:c1,batching_pars_vertex:h1,batching_vertex:u1,begin_vertex:f1,beginnormal_vertex:d1,bsdfs:p1,iridescence_fragment:m1,bumpmap_pars_fragment:g1,clipping_planes_fragment:x1,clipping_planes_pars_fragment:_1,clipping_planes_pars_vertex:v1,clipping_planes_vertex:y1,color_fragment:M1,color_pars_fragment:S1,color_pars_vertex:b1,color_vertex:w1,common:A1,defaultnormal_vertex:T1,displacementmap_pars_vertex:E1,displacementmap_vertex:R1,emissivemap_fragment:C1,emissivemap_pars_fragment:I1,colorspace_fragment:P1,colorspace_pars_fragment:L1,envmap_fragment:D1,envmap_common_pars_fragment:N1,envmap_pars_fragment:U1,envmap_pars_vertex:F1,envmap_physical_pars_fragment:Y1,envmap_vertex:O1,fog_vertex:B1,fog_pars_vertex:z1,fog_fragment:k1,fog_pars_fragment:G1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:H1,lights_lambert_fragment:W1,lights_lambert_pars_fragment:X1,lights_pars_begin:q1,lights_toon_fragment:Z1,lights_toon_pars_fragment:J1,lights_phong_fragment:K1,lights_phong_pars_fragment:$1,lights_physical_fragment:j1,lights_physical_pars_fragment:Q1,lights_fragment_begin:tM,lights_fragment_maps:eM,lights_fragment_end:nM,lightprobes_pars_fragment:iM,logdepthbuf_fragment:sM,logdepthbuf_pars_fragment:rM,logdepthbuf_pars_vertex:oM,logdepthbuf_vertex:aM,map_fragment:lM,map_pars_fragment:cM,map_particle_fragment:hM,map_particle_pars_fragment:uM,metalnessmap_fragment:fM,metalnessmap_pars_fragment:dM,morphinstance_vertex:pM,morphcolor_vertex:mM,morphnormal_vertex:gM,morphtarget_pars_vertex:xM,morphtarget_vertex:_M,normal_fragment_begin:vM,normal_fragment_maps:yM,normal_pars_fragment:MM,normal_pars_vertex:SM,normal_vertex:bM,normalmap_pars_fragment:wM,clearcoat_normal_fragment_begin:AM,clearcoat_normal_fragment_maps:TM,clearcoat_pars_fragment:EM,iridescence_pars_fragment:RM,opaque_fragment:CM,packing:IM,premultiplied_alpha_fragment:PM,project_vertex:LM,dithering_fragment:DM,dithering_pars_fragment:NM,roughnessmap_fragment:UM,roughnessmap_pars_fragment:FM,shadowmap_pars_fragment:OM,shadowmap_pars_vertex:BM,shadowmap_vertex:zM,shadowmask_pars_fragment:kM,skinbase_vertex:GM,skinning_pars_vertex:VM,skinning_vertex:HM,skinnormal_vertex:WM,specularmap_fragment:XM,specularmap_pars_fragment:qM,tonemapping_fragment:YM,tonemapping_pars_fragment:ZM,transmission_fragment:JM,transmission_pars_fragment:KM,uv_pars_fragment:$M,uv_pars_vertex:jM,uv_vertex:QM,worldpos_vertex:tS,background_vert:eS,background_frag:nS,backgroundCube_vert:iS,backgroundCube_frag:sS,cube_vert:rS,cube_frag:oS,depth_vert:aS,depth_frag:lS,distance_vert:cS,distance_frag:hS,equirect_vert:uS,equirect_frag:fS,linedashed_vert:dS,linedashed_frag:pS,meshbasic_vert:mS,meshbasic_frag:gS,meshlambert_vert:xS,meshlambert_frag:_S,meshmatcap_vert:vS,meshmatcap_frag:yS,meshnormal_vert:MS,meshnormal_frag:SS,meshphong_vert:bS,meshphong_frag:wS,meshphysical_vert:AS,meshphysical_frag:TS,meshtoon_vert:ES,meshtoon_frag:RS,points_vert:CS,points_frag:IS,shadow_vert:PS,shadow_frag:LS,sprite_vert:DS,sprite_frag:NS},ia=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ls(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oi(5,5,5),s=new Wn({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:ks});s.uniforms.tEquirect.value=e;let o=new Be(i,s),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Ge),new Rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},zf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Be(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===li||t.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=kx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kf(r,t,e){return new ia(r,{minFilter:qi,generateMipmaps:t,type:Xn,colorSpace:go,depthBuffer:e})}function sa(r,t,e){return new Wn({name:r,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Rn,blending:ks,depthTest:!1,depthWrite:!1})}function zx(r){return sa(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kx(r){return sa(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var US=256,Gx=256,FS=512,M0=class{constructor(t){this._cubeMapGenerator=new zf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Vc(6/s),16),US),a=Math.min(2*o,Gx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=kf(o,!1,!1),n.texture.minFilter=Ge);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=OS());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===li||t.mapping===Xi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Vc(i),Gx),FS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kf(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function OS(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Li={basic:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Cn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Cn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new St(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Cn([At.points,At.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Cn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Cn([At.common,At.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Cn([At.sprite,At.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Cn([At.common,At.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Cn([At.lights,At.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Li.physical={uniforms:Cn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Of={r:0,b:0,g:0},BS=new Xt,a_=new ee;a_.set(-1,0,0,0,1,0,0,0,1);function zS(r,t,e,n,i,s){let o=new St(0),a=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let _=S.mapping;(_===li||_===Xi||_===Pr||_===Lr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=t.get(S)}return S}function g(A){let S=A.background,_=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));let b=A.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new M0(r)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(A){let S=!1,_=x(A);_===null?M(o,a):_&&_.isColor&&(M(_,1),S=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(A,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new Be(new oi(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Nr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(BS.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a_),c.material.toneMapped=me.getTransfer(_.colorSpace)!==Te,(h!==_||u!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Be(new us(2,2),new Wn({name:"BackgroundMaterial",uniforms:Nr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(Of,h0(r)),e.buffers.color.setClear(Of.r,Of.g,Of.b,S,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,M(o,a)},render:m,addToRenderList:v,dispose:y}}function kS(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(L,F,N,B,H){let Y=!1,V=u(L,B,N,F);s!==V&&(s=V,c(s.object)),Y=d(L,B,N,H),Y&&p(L,B,N,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(L,F,N,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function u(L,F,N,B){let H=B.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let V=L.isInstancedMesh===!0?L.id:0,tt=Y[V];tt===void 0&&(tt={},Y[V]=tt);let X=tt[N.id];X===void 0&&(X={},tt[N.id]=X);let et=X[H];return et===void 0&&(et=f(l()),X[H]=et),et}function f(L){let F=[],N=[],B=[];for(let H=0;H<e;H++)F[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:B,object:L,attributes:{},index:null}}function d(L,F,N,B){let H=s.attributes,Y=F.attributes,V=0,tt=N.getAttributes();for(let X in tt)if(tt[X].location>=0){let dt=H[X],Rt=Y[X];if(Rt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),dt===void 0||dt.attribute!==Rt||Rt&&dt.data!==Rt.data)return!0;V++}return s.attributesNum!==V||s.index!==B}function p(L,F,N,B){let H={},Y=F.attributes,V=0,tt=N.getAttributes();for(let X in tt)if(tt[X].location>=0){let dt=Y[X];dt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));let Rt={};Rt.attribute=dt,dt&&dt.data&&(Rt.data=dt.data),H[X]=Rt,V++}s.attributes=H,s.attributesNum=V,s.index=B}function x(){let L=s.newAttributes;for(let F=0,N=L.length;F<N;F++)L[F]=0}function g(L){m(L,0)}function m(L,F){let N=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;N[L]=1,B[L]===0&&(r.enableVertexAttribArray(L),B[L]=1),H[L]!==F&&(r.vertexAttribDivisor(L,F),H[L]=F)}function v(){let L=s.newAttributes,F=s.enabledAttributes;for(let N=0,B=F.length;N<B;N++)F[N]!==L[N]&&(r.disableVertexAttribArray(N),F[N]=0)}function M(L,F,N,B,H,Y,V){V===!0?r.vertexAttribIPointer(L,F,N,H,Y):r.vertexAttribPointer(L,F,N,B,H,Y)}function y(L,F,N,B){x();let H=B.attributes,Y=N.getAttributes(),V=F.defaultAttributeValues;for(let tt in Y){let X=Y[tt];if(X.location>=0){let et=H[tt];if(et===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let dt=et.normalized,Rt=et.itemSize,ie=t.get(et);if(ie===void 0)continue;let Z=ie.buffer,yt=ie.type,Pt=ie.bytesPerElement,Ht=yt===r.INT||yt===r.UNSIGNED_INT||et.gpuType===sc;if(et.isInterleavedBufferAttribute){let Mt=et.data,Wt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,ze=et.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Yt=0;Yt<X.locationSize;Yt++)m(X.location+Yt,Mt.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Yt=0;Yt<X.locationSize;Yt++)g(X.location+Yt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Yt=0;Yt<X.locationSize;Yt++)M(X.location+Yt,Rt/X.locationSize,yt,dt,Wt*Pt,(ze+Rt/X.locationSize*Yt)*Pt,Ht)}else{if(et.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt,et.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)g(X.location+Mt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Mt=0;Mt<X.locationSize;Mt++)M(X.location+Mt,Rt/X.locationSize,yt,dt,Rt*Pt,Rt/X.locationSize*Mt*Pt,Ht)}}else if(V!==void 0){let dt=V[tt];if(dt!==void 0)switch(dt.length){case 2:r.vertexAttrib2fv(X.location,dt);break;case 3:r.vertexAttrib3fv(X.location,dt);break;case 4:r.vertexAttrib4fv(X.location,dt);break;default:r.vertexAttrib1fv(X.location,dt)}}}}v()}function A(){I();for(let L in n){let F=n[L];for(let N in F){let B=F[N];for(let H in B){let Y=B[H];for(let V in Y)h(Y[V].object),delete Y[V];delete B[H]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let N in F){let B=F[N];for(let H in B){let Y=B[H];for(let V in Y)h(Y[V].object),delete Y[V];delete B[H]}}delete n[L.id]}function _(L){for(let F in n){let N=n[F];for(let B in N){let H=N[B];if(H[L.id]===void 0)continue;let Y=H[L.id];for(let V in Y)h(Y[V].object),delete Y[V];delete H[L.id]}}}function b(L){for(let F in n){let N=n[F],B=L.isInstancedMesh===!0?L.id:0,H=N[B];if(H!==void 0){for(let Y in H){let V=H[Y];for(let tt in V)h(V[tt].object),delete V[tt];delete H[Y]}delete N[B],Object.keys(N).length===0&&delete n[F]}}}function I(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function GS(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function VS(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Nn&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Fn&&_!==cn&&!b&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:S}}function HS(r){let t=this,e=null,n=0,i=!1,s=!1,o=new kn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,M=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,M,d);for(let A=0;A!==M;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Vx=256,WS=3,XS=20,l_=256,c_=16,qS=3,YS=new C,ZS=new St,qc=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=YS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(ZS));let g=new Rr(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vx,Vc(t))}_fromTexture(t,e){t.mapping===li||t.mapping===Xi?this._setSize(t.image.length===0?Vx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kf(t,!1,!1),n=Math.log2(t)-WS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=JS(),this._integrationMaterial=KS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/c_);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-qS)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(l_*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$S());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function JS(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l_}u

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
	`)}function KS(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c_}},`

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
	`)}function $S(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${XS}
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
	`)}function jS(r){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Pr||d===Lr)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ia(p.height);return x.fromEquirectangularTexture(r,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Pr||d===Lr,x=d===li||d===Xi;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new qc(r)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new qc(r)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Pr?f.mapping=li:d===Lr&&(f.mapping=Xi),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function QS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Mn("WebGLRenderer: "+n+" extension not supported."),i}}}function tb(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],r.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,M=g.count>=65535?gr:mr,y=new M(Math.ceil(v/3)*6,1),A=y.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,I=0;b<v;b+=3){let E=_[b+0],L=_[b+1],F=_[b+2];A[I++]=E,A[I++]=L,A[I++]=L,A[I++]=F,A[I++]=F,A[I++]=E}}else{m=g.version;for(let _=0,b=0;_<v;_+=3){let I=_+0,E=_+1,L=_+2;A[b++]=I,A[b++]=E,A[b++]=E,A[b++]=L,A[b++]=L,A[b++]=I}}y.version=m;let S=s.get(p);S&&t.remove(S),s.set(p,y)}function f(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function eb(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nb(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ib(r,t,e){let n=new WeakMap,i=new ge;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*A*4*u),_=new ur(S,y,A,u);_.type=cn,_.needsUpdate=!0;let b=M*4;for(let E=0;E<u;E++){let L=g[E],F=m[E],N=v[E],B=y*A*4*E;for(let H=0;H<L.count;H++){let Y=H*b;d===!0&&(i.fromBufferAttribute(L,H),S[B+Y+0]=i.x,S[B+Y+1]=i.y,S[B+Y+2]=i.z,S[B+Y+3]=0),p===!0&&(i.fromBufferAttribute(F,H),S[B+Y+4]=i.x,S[B+Y+5]=i.y,S[B+Y+6]=i.z,S[B+Y+7]=0),x===!0&&(i.fromBufferAttribute(N,H),S[B+Y+8]=i.x,S[B+Y+9]=i.y,S[B+Y+10]=i.z,S[B+Y+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Q(y,A)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function sb(r,t,e,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var rb={[gf]:"LINEAR_TONE_MAPPING",[xf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[vf]:"ACES_FILMIC_TONE_MAPPING",[Mf]:"AGX_TONE_MAPPING",[Sf]:"NEUTRAL_TONE_MAPPING",[yf]:"CUSTOM_TONE_MAPPING"};function ob(r,t,e,n,i,s){let o=new pn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new se;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));let u=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(h,u),d=new Er(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,M=[],y=!1,A=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<M.length;b++){let I=M[b];I.setSize&&I.setSize(S,_)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let _=o.width,b=o.height;M.length>0&&a===null&&(a=new pn(_,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(_,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&M.some(E=>E.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Vi(_,b),s===!0&&(c.format=Pi,c.type=Vs)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let E=0;E<M.length;E++){let L=M[E];L.setSize&&L.setSize(_,b),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===Ii&&M.length===0)return!1;if(v=_,_!==null){let b=_.width,I=_.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return y===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,g=!0;let _=performance.now(),b=(_-A)/1e3;A=_;let I=o,E=a;for(let L=0;L<M.length;L++){let F=M[L];F.enabled!==!1&&(F.render(S,E,I,b),F.needsSwap!==!1&&(I=E,E=E===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},me.getTransfer(p)===Te&&(u.defines.SRGB_TRANSFER="");let L=rb[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var h_=new Ke,u_=new Vi(1,1),f_=new To(1),d_=new ur,p_=new fr,m_=new Ls,Hx=[],Wx=[],Xx=new Float32Array(16),qx=new Float32Array(9),Yx=new Float32Array(4);function ra(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Hx[i];if(s===void 0&&(s=new Float32Array(i),Hx[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function hn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function un(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Gf(r,t){let e=Wx[t];e===void 0&&(e=new Int32Array(t),Wx[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ab(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function lb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;r.uniform2fv(this.addr,t),un(e,t)}}function cb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;r.uniform3fv(this.addr,t),un(e,t)}}function hb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;r.uniform4fv(this.addr,t),un(e,t)}}function ub(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Yx.set(n),r.uniformMatrix2fv(this.addr,!1,Yx),un(e,n)}}function fb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;qx.set(n),r.uniformMatrix3fv(this.addr,!1,qx),un(e,n)}}function db(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Xx.set(n),r.uniformMatrix4fv(this.addr,!1,Xx),un(e,n)}}function pb(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function mb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;r.uniform2iv(this.addr,t),un(e,t)}}function gb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;r.uniform3iv(this.addr,t),un(e,t)}}function xb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;r.uniform4iv(this.addr,t),un(e,t)}}function _b(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function vb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;r.uniform2uiv(this.addr,t),un(e,t)}}function yb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;r.uniform3uiv(this.addr,t),un(e,t)}}function Mb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;r.uniform4uiv(this.addr,t),un(e,t)}}function Vf(r){return r.version===0&&(r.compareFunction=Df,r.needsUpdate=!0),r}function Sb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Vf(u_):s=h_,e.setTexture2D(t||s,i)}function bb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||p_,i)}function wb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Vf(f_):s=m_,e.setTextureCube(t||s,i)}function Ab(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||d_,i)}function Tb(r){switch(r){case 5126:return ab;case 35664:return lb;case 35665:return cb;case 35666:return hb;case 35674:return ub;case 35675:return fb;case 35676:return db;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return xb;case 5125:return _b;case 36294:return vb;case 36295:return yb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return wb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Eb(r,t){r.uniform1fv(this.addr,t)}function Rb(r,t){let e=ra(t,this.size,2);r.uniform2fv(this.addr,e)}function Cb(r,t){let e=ra(t,this.size,3);r.uniform3fv(this.addr,e)}function Ib(r,t){let e=ra(t,this.size,4);r.uniform4fv(this.addr,e)}function Pb(r,t){let e=ra(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Lb(r,t){let e=ra(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Db(r,t){let e=ra(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Nb(r,t){r.uniform1iv(this.addr,t)}function Ub(r,t){r.uniform2iv(this.addr,t)}function Fb(r,t){r.uniform3iv(this.addr,t)}function Ob(r,t){r.uniform4iv(this.addr,t)}function Bb(r,t){r.uniform1uiv(this.addr,t)}function zb(r,t){r.uniform2uiv(this.addr,t)}function kb(r,t){r.uniform3uiv(this.addr,t)}function Gb(r,t){r.uniform4uiv(this.addr,t)}function Vb(r,t,e){let n=this.cache,i=t.length,s=Gf(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Vf(u_):o=h_;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function Hb(r,t,e){let n=this.cache,i=t.length,s=Gf(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||p_,s[o])}function Wb(r,t,e){let n=this.cache,i=t.length,s=Gf(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Vf(f_):o=m_;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function Xb(r,t,e){let n=this.cache,i=t.length,s=Gf(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||d_,s[o])}function qb(r){switch(r){case 5126:return Eb;case 35664:return Rb;case 35665:return Cb;case 35666:return Ib;case 35674:return Pb;case 35675:return Lb;case 35676:return Db;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return Fb;case 35669:case 35673:return Ob;case 5125:return Bb;case 36294:return zb;case 36295:return kb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}var S0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tb(e.type)}},b0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qb(e.type)}},w0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},v0=/(\w+)(\])?(\[|\.)?/g;function Zx(r,t){r.seq.push(t),r.map[t.id]=t}function Yb(r,t,e){let n=r.name,i=n.length;for(v0.lastIndex=0;;){let s=v0.exec(n),o=v0.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Zx(e,c===void 0?new S0(a,r,t):new b0(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new w0(a),Zx(e,u)),e=u}}}var na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Yb(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Jx(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Zb=37297,Jb=0;function Kb(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kx=new ee;function $b(r){me._getMatrix(Kx,me.workingColorSpace,r);let t=`mat3( ${Kx.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(r)){case xo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function $x(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Kb(r.getShaderSource(t),a)}else return s}function jb(r,t){let e=$b(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qb={[gf]:"Linear",[xf]:"Reinhard",[_f]:"Cineon",[vf]:"ACESFilmic",[Mf]:"AgX",[Sf]:"Neutral",[yf]:"Custom"};function tw(r,t){let e=Qb[t];return e===void 0?(vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bf=new C;function ew(){me.getLuminanceCoefficients(Bf);let r=Bf.x.toFixed(4),t=Bf.y.toFixed(4),e=Bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xc).join(`
`)}function iw(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sw(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Xc(r){return r!==""}function jx(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qx(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rw=/^[ \t]*#include +<([\w\d./]+)>/gm;function A0(r){return r.replace(rw,ow)}function ow(r,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return A0(e)}var aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t_(r){return r.replace(aw,lw)}function lw(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function e_(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var cw={[qo]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function hw(r){return cw[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uw={[Xi]:"ENVMAP_MODE_REFRACTION"};function fw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":uw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dw={[Yo]:"ENVMAP_BLENDING_MULTIPLY",[Gp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function pw(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":dw[r.combine]||"ENVMAP_BLENDING_NONE"}function mw(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fw(e),u=pw(e),f=nw(e),d=iw(s),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xc).join(`
`),g.length>0&&(g+=`
`)):(x=[e_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xc).join(`
`),g=[e_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ii?tw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,jb("linearToOutputTexel",e.outputColorSpace),ew(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xc).join(`
`)),o=A0(o),o=jx(o,e),o=Qx(o,e),a=A0(a),a=jx(a,e),a=Qx(a,e),o=t_(o),a=t_(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+o,M=m+g+a,y=Jx(i,i.VERTEX_SHADER,v),A=Jx(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(y)||"",N=i.getShaderInfoLog(A)||"",B=L.trim(),H=F.trim(),Y=N.trim(),V=!0,tt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,A);else{let X=$x(i,y,"vertex"),et=$x(i,A,"fragment");Ft("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+X+`
`+et)}else B!==""?vt("WebGLProgram: Program Info Log:",B):(H===""||Y==="")&&(tt=!1);tt&&(E.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:x},fragmentShader:{log:Y,prefix:g}})}i.deleteShader(y),i.deleteShader(A),_=new na(i,p),b=sw(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,Zb)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var gw=0,T0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new E0(t),e.set(t,n)),n}},E0=class{constructor(t){this.id=gw++,this.code=t,this.usedTimes=0}};function xw(r){return r===ps||r===ta||r===ea}function _w(r,t,e,n,i,s){let o=new dr,a=new T0,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,I,E,L,F){let N=E.fog,B=L.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||H,Y),tt=f[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&vt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,dt=et!==void 0?et.length:0,Rt=0;B.morphAttributes.position!==void 0&&(Rt=1),B.morphAttributes.normal!==void 0&&(Rt=2),B.morphAttributes.color!==void 0&&(Rt=3);let ie,Z,yt,Pt;if(tt){let wt=Li[tt];ie=wt.vertexShader,Z=wt.fragmentShader}else{ie=_.vertexShader,Z=_.fragmentShader;let wt=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,wt,he),yt=wt.id,Pt=he.id}let Ht=r.getRenderTarget(),Mt=r.state.buffers.depth.getReversed(),Wt=L.isInstancedMesh===!0,ze=L.isBatchedMesh===!0,Yt=!!_.map,ue=!!_.matcap,Me=!!V,j=Me&&V.isPMREMTexture===!0,ut=!!_.aoMap,at=!!_.lightMap,It=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,re=!!_.displacementMap,zt=!!_.emissiveMap,fe=!!_.metalnessMap,xe=!!_.roughnessMap,be=_.anisotropy>0,U=_.clearcoat>0,tn=_.diffuseRoughness>0,de=_.dispersion>0,De=_.retroreflectivity>0,ct=_.iridescence>0,Ye=_.sheen>0,Zt=_.transmission>0,te=be&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,w=U&&!!_.clearcoatNormalMap,z=U&&!!_.clearcoatRoughnessMap,nt=tn&&!!_.diffuseRoughnessMap,$=ct&&!!_.iridescenceMap,ht=ct&&!!_.iridescenceThicknessMap,pt=Ye&&!!_.sheenColorMap,J=Ye&&!!_.sheenRoughnessMap,K=!!_.specularMap,ft=!!_.specularColorMap,Lt=!!_.specularIntensityMap,P=Zt&&!!_.transmissionMap,q=Zt&&!!_.thicknessMap,it=!!_.gradientMap,ot=!!_.alphaMap,_t=_.alphaTest>0,bt=!!_.alphaHash,Kt=!!_.extensions,st=Ii;_.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(st=r.toneMapping);let le=j?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Bt={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:Z,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:ze,batchingColor:ze&&L._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&L.instanceColor!==null,instancingMorph:Wt&&L.morphTexture!==null,outputColorSpace:Ht===null?r.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:ue,envMap:Me,envMapMode:Me&&V.mapping,envMapPMREM:j,envMapMaxLod:j?le.length-1:null,envMapSize:j?le[0].width:null,aoMap:ut,lightMap:at,bumpMap:It,normalMap:xt,displacementMap:re,emissiveMap:zt,normalMapObjectSpace:xt&&_.normalMapType===$p,normalMapTangentSpace:xt&&_.normalMapType===Yi,packedNormalMap:xt&&_.normalMapType===Yi&&xw(_.normalMap.format),metalnessMap:fe,roughnessMap:xe,anisotropy:be,anisotropyMap:te,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:tn,diffuseRoughnessMap:nt,dispersion:de,retroreflection:De,iridescence:ct,iridescenceMap:$,iridescenceThicknessMap:ht,sheen:Ye,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:K,specularColorMap:ft,specularIntensityMap:Lt,transmission:Zt,transmissionMap:P,thicknessMap:q,gradientMap:it,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:_t,alphaHash:bt,combine:_.combine,mapUv:Yt&&d(_.map.channel),aoMapUv:ut&&d(_.aoMap.channel),lightMapUv:at&&d(_.lightMap.channel),bumpMapUv:It&&d(_.bumpMap.channel),normalMapUv:xt&&d(_.normalMap.channel),displacementMapUv:re&&d(_.displacementMap.channel),emissiveMapUv:zt&&d(_.emissiveMap.channel),metalnessMapUv:fe&&d(_.metalnessMap.channel),roughnessMapUv:xe&&d(_.roughnessMap.channel),anisotropyMapUv:te&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:ft&&d(_.specularColorMap.channel),specularIntensityMapUv:Lt&&d(_.specularIntensityMap.channel),transmissionMapUv:P&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:ot&&d(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xt||be),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Yt||ot),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(wt=>wt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:st,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:zt&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jn,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=f[_.type],I;if(b){let E=Li[b];I=Hc.clone(E.uniforms)}else I=_.uniforms;return I}function M(_,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new mw(r,b,_,i),c.push(I),h.set(b,I)),I}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function vw(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function yw(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function n_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function i_(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,m){let v=r[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},r[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let M=a(f,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(f,d,p,x,g,m){let v=a(f,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||yw),n.length>1&&n.sort(d||n_),i.length>1&&i.sort(d||n_)}function u(){for(let f=t,d=r.length;f<d;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function Mw(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new i_,r.set(n,[o])):i>=s.length?(o=new i_,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Sw(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new St};break;case"SpotLight":e={position:new C,direction:new C,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new C,halfWidth:new C,halfHeight:new C};break}return r[t.id]=e,e}}}function bw(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ww=0;function Aw(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Tw(r){let t=new Sw,e=bw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,s=new Xt,o=new Xt;function a(c){let h=0,u=0,f=0,d=0,p=0,x=0,g=0,m=0,v=0,M=0,y=0,A=0,S=0,_=0,b=0,I=0;c.sort(Aw);for(let L=0,F=c.length;L<F;L++){let N=c[L],B=N.color,H=N.intensity,Y=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ps?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(N.isSunLight){let tt=t.get(N);if(tt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=V;let dt=X.getViewportCount();for(let Rt=0;Rt<dt;Rt++)n.sunShadowMatrix[x+Rt]=X.getMatrix(Rt),n.sunShadowCascade[x+Rt]=X._cascadeData[Rt];x+=dt,p++}n.sun[d]=tt,d++}else if(N.isDirectionalLight){let tt=t.get(N);if(tt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=N.shadow.matrix,A++}n.directional[g]=tt,g++}else if(N.isSpotLight){let tt=t.get(N);tt.position.setFromMatrixPosition(N.matrixWorld),tt.color.copy(B).multiplyScalar(H),tt.distance=Y,tt.coneCos=Math.cos(N.angle),tt.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),tt.decay=N.decay,n.spot[v]=tt;let X=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,X.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[v]=X.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=V,_++}v++}else if(N.isRectAreaLight){let tt=t.get(N);tt.color.copy(B).multiplyScalar(H),tt.halfWidth.set(N.width*.5,0,0),tt.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=tt,M++}else if(N.isPointLight){let tt=t.get(N);if(tt.color.copy(N.color).multiplyScalar(N.intensity),tt.distance=N.distance,tt.decay=N.decay,N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=N.shadow.matrix,S++}n.point[m]=tt,m++}else if(N.isHemisphereLight){let tt=t.get(N);tt.skyColor.copy(N.color).multiplyScalar(H),tt.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[y]=tt,y++}}M>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,E.sunLength=d,E.directionalLength=g,E.pointLength=m,E.spotLength=v,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=b,n.version=ww++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),f++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function s_(r){let t=new Tw(r),e=[],n=[],i=[];function s(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ew(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new s_(r),t.set(i,[a])):s>=o.length?(a=new s_(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cw=`uniform sampler2D shadow_pass;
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
}`,Iw=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Pw=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],r_=new Xt,Wc=new C,y0=new C;function Lw(r,t,e){let n=new Gi,i=new Q,s=new Q,o=new ge,a=new Oo,l=new Bo,c={},h=e.maxTextureSize,u={[ds]:Rn,[Rn]:ds,[jn]:jn},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Rw,fragmentShader:Cw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let m=this.type;this.render=function(S,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Sp&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);let I=r.getRenderTarget(),E=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),F=r.state;F.setBlending(ks),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==this.type;N&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let Y=S[B],V=Y.shadow;if(V===void 0){vt("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let tt=V.getFrameExtents();i.multiply(tt),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,V.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Cr){if(Y.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pn(i.x,i.y,{format:ps,type:Xn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Vi(i.x,i.y,cn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Ei,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue}else Y.isPointLight?(V.map=new ia(i.x),V.map.depthTexture=new To(i.x,Qn)):(V.map=new pn(i.x,i.y),V.map.depthTexture=new Vi(i.x,i.y,Qn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Ei,this.type===qo?(V.map.depthTexture.compareFunction=X?Lf:Pf,V.map.depthTexture.minFilter=Ge,V.map.depthTexture.magFilter=Ge):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let et=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,b);let dt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Rt=0;Rt<et;Rt++){let ie=V.getCamera(Rt);if(Y.isPointLight){let Z=V.camera,yt=V.matrix,Pt=Y.distance||Z.far;Pt!==Z.far&&(Z.far=Pt,Z.updateProjectionMatrix()),Wc.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(Wc),y0.copy(Z.position),y0.add(Iw[Rt]),Z.up.copy(Pw[Rt]),Z.lookAt(y0),Z.updateMatrixWorld(),yt.makeTranslation(-Wc.x,-Wc.y,-Wc.z),r_.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(r_,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,Rt),r.clear();else{Rt===0&&(r.setRenderTarget(V.map),r.clear());let Z=V.getViewport(Rt);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),F.viewport(o)}n=V.getFrustum(Rt),y(_,b,ie,Y,dt,this.type)}V.isPointLightShadow!==!0&&this.type===Cr&&v(V,b),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(I,E,L)};function v(S,_){let b=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(i.x,i.y,{format:ps,type:Xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(_,null,b,d,x,null)}function M(S,_,b,I){let E=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=b.isPointLight===!0?l:a,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=E.uuid,N=_.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let H=B[N];H===void 0&&(H=E.clone(),B[N]=H,_.addEventListener("dispose",A)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,I===Cr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=r.properties.get(E);F.light=b}return E}function y(S,_,b,I,E,L){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Cr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let B=t.update(S),H=S.material;if(Array.isArray(H)){let Y=B.groups;for(let V=0,tt=Y.length;V<tt;V++){let X=Y[V],et=H[X.materialIndex];if(et&&et.visible){let dt=M(S,et,I,L);S.onBeforeShadow(r,S,_,b,B,dt,X),r.renderBufferDirect(b,null,B,dt,S,X),S.onAfterShadow(r,S,_,b,B,dt,X)}}}else if(H.visible){let Y=M(S,H,I,L);S.onBeforeShadow(r,S,_,b,B,Y,null),r.renderBufferDirect(b,null,B,Y,S,null),S.onAfterShadow(r,S,_,b,B,Y,null)}}let N=S.children;for(let B=0,H=N.length;B<H;B++)y(N[B],_,b,I,E,L)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],E=S.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function Dw(r,t){function e(){let P=!1,q=new ge,it=null,ot=new ge(0,0,0,0);return{setMask:function(_t){it!==_t&&!P&&(r.colorMask(_t,_t,_t,_t),it=_t)},setLocked:function(_t){P=_t},setClear:function(_t,bt,Kt,st,le){le===!0&&(_t*=st,bt*=st,Kt*=st),q.set(_t,bt,Kt,st),ot.equals(q)===!1&&(r.clearColor(_t,bt,Kt,st),ot.copy(q))},reset:function(){P=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,it=null,ot=null,_t=null;return{setReversed:function(bt){if(q!==bt){let Kt=t.get("EXT_clip_control");bt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),q=bt;let st=_t;_t=null,this.setClear(st)}},getReversed:function(){return q},setTest:function(bt){bt?Mt(r.DEPTH_TEST):Wt(r.DEPTH_TEST)},setMask:function(bt){it!==bt&&!P&&(r.depthMask(bt),it=bt)},setFunc:function(bt){if(q&&(bt=Rx[bt]),ot!==bt){switch(bt){case Ga:r.depthFunc(r.NEVER);break;case Va:r.depthFunc(r.ALWAYS);break;case Ha:r.depthFunc(r.LESS);break;case cr:r.depthFunc(r.LEQUAL);break;case Wa:r.depthFunc(r.EQUAL);break;case Xa:r.depthFunc(r.GEQUAL);break;case qa:r.depthFunc(r.GREATER);break;case Ya:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ot=bt}},setLocked:function(bt){P=bt},setClear:function(bt){_t!==bt&&(_t=bt,q&&(bt=1-bt),r.clearDepth(bt))},reset:function(){P=!1,it=null,ot=null,_t=null,q=!1}}}function i(){let P=!1,q=null,it=null,ot=null,_t=null,bt=null,Kt=null,st=null,le=null;return{setTest:function(Bt){P||(Bt?Mt(r.STENCIL_TEST):Wt(r.STENCIL_TEST))},setMask:function(Bt){q!==Bt&&!P&&(r.stencilMask(Bt),q=Bt)},setFunc:function(Bt,wt,he){(it!==Bt||ot!==wt||_t!==he)&&(r.stencilFunc(Bt,wt,he),it=Bt,ot=wt,_t=he)},setOp:function(Bt,wt,he){(bt!==Bt||Kt!==wt||st!==he)&&(r.stencilOp(Bt,wt,he),bt=Bt,Kt=wt,st=he)},setLocked:function(Bt){P=Bt},setClear:function(Bt){le!==Bt&&(r.clearStencil(Bt),le=Bt)},reset:function(){P=!1,q=null,it=null,ot=null,_t=null,bt=null,Kt=null,st=null,le=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,A=null,S=null,_=null,b=new St(0,0,0),I=0,E=!1,L=null,F=null,N=null,B=null,H=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,tt=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=tt>=2);let et=null,dt={},Rt=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),Z=new ge().fromArray(Rt),yt=new ge().fromArray(ie);function Pt(P,q,it,ot){let _t=new Uint8Array(4),bt=r.createTexture();r.bindTexture(P,bt),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Kt=0;Kt<it;Kt++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(q,0,r.RGBA,1,1,ot,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(q+Kt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return bt}let Ht={};Ht[r.TEXTURE_2D]=Pt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ht[r.TEXTURE_CUBE_MAP]=Pt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[r.TEXTURE_2D_ARRAY]=Pt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ht[r.TEXTURE_3D]=Pt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(r.DEPTH_TEST),o.setFunc(cr),xt(!1),re(hf),Mt(r.CULL_FACE),at(ks);function Mt(P){h[P]!==!0&&(r.enable(P),h[P]=!0)}function Wt(P){h[P]!==!1&&(r.disable(P),h[P]=!1)}function ze(P,q){return P===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===q&&f[r.READ_FRAMEBUFFER]===q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,q),f[r.DRAW_FRAMEBUFFER]=q,f[r.READ_FRAMEBUFFER]=q,!0):f[P]===q?!1:(r.bindFramebuffer(P,q),f[P]=q,!0)}function Yt(P){return P===r.FRAMEBUFFER&&(P=r.DRAW_FRAMEBUFFER),f[P]||null}function ue(P,q){let it=p,ot=!1;if(P){it=d.get(q),it===void 0&&(it=[],d.set(q,it));let _t=P.textures;if(it.length!==_t.length||it[0]!==r.COLOR_ATTACHMENT0){for(let bt=0,Kt=_t.length;bt<Kt;bt++)it[bt]=r.COLOR_ATTACHMENT0+bt;it.length=_t.length,ot=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,ot=!0);ot&&r.drawBuffers(it)}function Me(P){return x!==P?(r.useProgram(P),x=P,!0):!1}let j={[Gs]:r.FUNC_ADD,[wp]:r.FUNC_SUBTRACT,[Ap]:r.FUNC_REVERSE_SUBTRACT};j[Tp]=r.MIN,j[Ep]=r.MAX;let ut={[Rp]:r.ZERO,[Cp]:r.ONE,[Ip]:r.SRC_COLOR,[pf]:r.SRC_ALPHA,[Fp]:r.SRC_ALPHA_SATURATE,[Np]:r.DST_COLOR,[Lp]:r.DST_ALPHA,[Pp]:r.ONE_MINUS_SRC_COLOR,[mf]:r.ONE_MINUS_SRC_ALPHA,[Up]:r.ONE_MINUS_DST_COLOR,[Dp]:r.ONE_MINUS_DST_ALPHA,[Op]:r.CONSTANT_COLOR,[Bp]:r.ONE_MINUS_CONSTANT_COLOR,[zp]:r.CONSTANT_ALPHA,[kp]:r.ONE_MINUS_CONSTANT_ALPHA};function at(P,q,it,ot,_t,bt,Kt,st,le,Bt){if(P===ks){g===!0&&(Wt(r.BLEND),g=!1);return}if(g===!1&&(Mt(r.BLEND),g=!0),P!==bp){if(P!==m||Bt!==E){if((v!==Gs||A!==Gs)&&(r.blendEquation(r.FUNC_ADD),v=Gs,A=Gs),Bt)switch(P){case Ir:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case uf:r.blendFunc(r.ONE,r.ONE);break;case ff:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case df:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ft("WebGLState: Invalid blending: ",P);break}else switch(P){case Ir:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case uf:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ff:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",P);break}M=null,y=null,S=null,_=null,b.set(0,0,0),I=0,m=P,E=Bt}return}_t=_t||q,bt=bt||it,Kt=Kt||ot,(q!==v||_t!==A)&&(r.blendEquationSeparate(j[q],j[_t]),v=q,A=_t),(it!==M||ot!==y||bt!==S||Kt!==_)&&(r.blendFuncSeparate(ut[it],ut[ot],ut[bt],ut[Kt]),M=it,y=ot,S=bt,_=Kt),(st.equals(b)===!1||le!==I)&&(r.blendColor(st.r,st.g,st.b,le),b.copy(st),I=le),m=P,E=!1}function It(P,q){P.side===jn?Wt(r.CULL_FACE):Mt(r.CULL_FACE);let it=P.side===Rn;q&&(it=!it),xt(it),P.blending===Ir&&P.transparent===!1?at(ks):at(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);let ot=P.stencilWrite;a.setTest(ot),ot&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),fe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Mt(r.SAMPLE_ALPHA_TO_COVERAGE):Wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function xt(P){L!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),L=P)}function re(P){P!==yp?(Mt(r.CULL_FACE),P!==F&&(P===hf?r.cullFace(r.BACK):P===Mp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Wt(r.CULL_FACE),F=P}function zt(P){P!==N&&(V&&r.lineWidth(P),N=P)}function fe(P,q,it){P?(Mt(r.POLYGON_OFFSET_FILL),(B!==q||H!==it)&&(B=q,H=it,o.getReversed()&&(q=-q,it=-it),r.polygonOffset(q,it))):Wt(r.POLYGON_OFFSET_FILL)}function xe(P){P?Mt(r.SCISSOR_TEST):Wt(r.SCISSOR_TEST)}function be(P){P===void 0&&(P=r.TEXTURE0+Y-1),et!==P&&(r.activeTexture(P),et=P)}function U(P,q,it){it===void 0&&(et===null?it=r.TEXTURE0+Y-1:it=et);let ot=dt[it];ot===void 0&&(ot={type:void 0,texture:void 0},dt[it]=ot),(ot.type!==P||ot.texture!==q)&&(et!==it&&(r.activeTexture(it),et=it),r.bindTexture(P,q||Ht[P]),ot.type=P,ot.texture=q)}function tn(){let P=dt[et];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function de(){try{r.compressedTexImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function De(){try{r.compressedTexImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function ct(){try{r.texSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Ye(){try{r.texSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Zt(){try{r.compressedTexSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function te(){try{r.compressedTexSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function R(){try{r.texStorage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function w(){try{r.texStorage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function z(){try{r.texImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function nt(){try{r.texImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function $(P){return u[P]!==void 0?u[P]:r.getParameter(P)}function ht(P,q){u[P]!==q&&(r.pixelStorei(P,q),u[P]=q)}function pt(P){Z.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function J(P){yt.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),yt.copy(P))}function K(P,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let ot=it.get(P);ot===void 0&&(ot=r.getUniformBlockIndex(q,P.name),r.uniformBlockBinding(q,ot,ot),it.set(P,ot))}function ft(P,q,it){let _t=c.get(q).get(P);l[_t]!==it&&(r.bindBufferBase(r.UNIFORM_BUFFER,_t,it),l[_t]=it)}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,dt={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,A=null,S=null,_=null,b=new St(0,0,0),I=0,E=!1,L=null,F=null,N=null,B=null,H=null,Z.set(0,0,r.canvas.width,r.canvas.height),yt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Mt,disable:Wt,bindFramebuffer:ze,getBoundFramebuffer:Yt,drawBuffers:ue,useProgram:Me,setBlending:at,setMaterial:It,setFlipSided:xt,setCullFace:re,setLineWidth:zt,setPolygonOffset:fe,setScissorTest:xe,activeTexture:be,bindTexture:U,unbindTexture:tn,compressedTexImage2D:de,compressedTexImage3D:De,texImage2D:z,texImage3D:nt,pixelStorei:ht,getParameter:$,updateUBOMapping:K,uniformBlockBinding:ft,texStorage2D:R,texStorage3D:w,texSubImage2D:ct,texSubImage3D:Ye,compressedTexSubImage2D:Zt,compressedTexSubImage3D:te,scissor:pt,viewport:J,reset:Lt}}function Nw(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):_o("canvas")}function v(R,w,z){let nt=1,$=te(R);if(($.width>z||$.height>z)&&(nt=z/Math.max($.width,$.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ht=Math.floor(nt*$.width),pt=Math.floor(nt*$.height);f===void 0&&(f=m(ht,pt));let J=w?m(ht,pt):f;return J.width=ht,J.height=pt,J.getContext("2d").drawImage(R,0,0,ht,pt),vt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ht+"x"+pt+")."),J}else return"data"in R&&vt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function M(R){return R.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){r.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(R,w,z,nt,$,ht=!1){if(R!==null){if(r[R]!==void 0)return r[R];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===r.RED&&(z===r.FLOAT&&(J=r.R32F),z===r.HALF_FLOAT&&(J=r.R16F),z===r.UNSIGNED_BYTE&&(J=r.R8),z===r.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),z===r.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),w===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(J=r.R8UI),z===r.UNSIGNED_SHORT&&(J=r.R16UI),z===r.UNSIGNED_INT&&(J=r.R32UI),z===r.BYTE&&(J=r.R8I),z===r.SHORT&&(J=r.R16I),z===r.INT&&(J=r.R32I)),w===r.RG&&(z===r.FLOAT&&(J=r.RG32F),z===r.HALF_FLOAT&&(J=r.RG16F),z===r.UNSIGNED_BYTE&&(J=r.RG8),z===r.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),z===r.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(J=r.RG8UI),z===r.UNSIGNED_SHORT&&(J=r.RG16UI),z===r.UNSIGNED_INT&&(J=r.RG32UI),z===r.BYTE&&(J=r.RG8I),z===r.SHORT&&(J=r.RG16I),z===r.INT&&(J=r.RG32I)),w===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(J=r.RGB8UI),z===r.UNSIGNED_SHORT&&(J=r.RGB16UI),z===r.UNSIGNED_INT&&(J=r.RGB32UI),z===r.BYTE&&(J=r.RGB8I),z===r.SHORT&&(J=r.RGB16I),z===r.INT&&(J=r.RGB32I)),w===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),z===r.UNSIGNED_INT&&(J=r.RGBA32UI),z===r.BYTE&&(J=r.RGBA8I),z===r.SHORT&&(J=r.RGBA16I),z===r.INT&&(J=r.RGBA32I)),w===r.RGB&&(z===r.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),z===r.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),z===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),w===r.RGBA){let K=ht?xo:me.getTransfer($);z===r.FLOAT&&(J=r.RGBA32F),z===r.HALF_FLOAT&&(J=r.RGBA16F),z===r.UNSIGNED_BYTE&&(J=K===Te?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),z===r.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),z===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(R,w){let z;return R?w===null||w===Qn||w===Vs?z=r.DEPTH24_STENCIL8:w===cn?z=r.DEPTH32F_STENCIL8:w===Dr&&(z=r.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qn||w===Vs?z=r.DEPTH_COMPONENT24:w===cn?z=r.DEPTH_COMPONENT32F:w===Dr&&(z=r.DEPTH_COMPONENT16),z}function b(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==Ge?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function L(R){N(R.target)}function F(R){B(R.target)}function N(R){R.removeEventListener("dispose",L),E(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",F),E(R),tt(R)}function H(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):N(w))}p.clear(),u.clear()}function Y(R){let w=n.get(R);if(w.__webglInit===void 0)return;let z=R.source,nt=d.get(z);if(nt){let $=nt[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(R),Object.keys(nt).length===0&&d.delete(z)}n.remove(R)}function V(R){let w=n.get(R);r.deleteTexture(w.__webglTexture);let z=R.source,nt=d.get(z);delete nt[w.__cacheKey],o.memory.textures--}function tt(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&N(z),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let ht=0;ht<w.__webglFramebuffer[$].length;ht++)r.deleteFramebuffer(w.__webglFramebuffer[$][ht]);else r.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)r.deleteFramebuffer(w.__webglFramebuffer[$]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let nt=R.textures;for(let $=0,ht=nt.length;$<ht;$++){let pt=n.get(nt[$]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(nt[$])}n.remove(R)}let X=0;function et(){X=0}function dt(){return X}function Rt(R){X=R}function ie(){let R=X;return R>=i.maxTextures&&vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function Z(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function yt(R,w){let z=n.get(R);if(R.isVideoTexture&&Ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let nt=R.image;if(nt===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(z,R,w);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+w)}function Pt(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){at(z,R,w);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+w)}function Ht(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){at(z,R,w);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+w)}function Mt(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){It(z,R,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+w)}let Wt={[Es]:r.REPEAT,[Ln]:r.CLAMP_TO_EDGE,[fo]:r.MIRRORED_REPEAT},ze={[Ue]:r.NEAREST,[Zo]:r.NEAREST_MIPMAP_NEAREST,[ic]:r.NEAREST_MIPMAP_LINEAR,[Ge]:r.LINEAR,[bf]:r.LINEAR_MIPMAP_NEAREST,[qi]:r.LINEAR_MIPMAP_LINEAR},Yt={[Qp]:r.NEVER,[Df]:r.ALWAYS,[t0]:r.LESS,[Pf]:r.LEQUAL,[e0]:r.EQUAL,[Lf]:r.GEQUAL,[n0]:r.GREATER,[i0]:r.NOTEQUAL};function ue(R,w){let z=w.magFilter,nt=w.minFilter;if(w.type===cn&&w.format!==Ei&&w.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((z!==Ue||nt!==Ue&&nt!==Zo)&&Mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ue,nt=nt!==Ue&&nt!==Ge&&w.mipmaps.length>0?Zo:Ue),r.texParameteri(R,r.TEXTURE_WRAP_S,Wt[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Wt[w.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Wt[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,ze[z]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,ze[nt]),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ue||w.minFilter!==ic&&w.minFilter!==qi||w.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Me(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),I(w));let nt=w.source,$=d.get(nt);$===void 0&&($={},d.set(nt,$));let ht=Z(w);if(ht!==R.__cacheKey){$[ht]===void 0&&($[ht]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[ht].usedTimes++;let pt=$[R.__cacheKey];pt!==void 0&&($[R.__cacheKey].usedTimes--,pt.usedTimes===0&&V(w)),R.__cacheKey=ht,R.__webglTexture=$[ht].texture}return z}function j(R,w,z){return Math.floor(Math.floor(R/z)/w)}function ut(R,w,z,nt){let ht=R.updateRanges;if(ht.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,z,nt,w.data);else{ht.sort((Lt,P)=>Lt.start-P.start);let pt=0;for(let Lt=1;Lt<ht.length;Lt++){let P=ht[pt],q=ht[Lt],it=P.start+P.count,ot=j(q.start,w.width,4),_t=j(P.start,w.width,4);q.start<=it+1&&ot===_t&&j(q.start+q.count-1,w.width,4)===ot?P.count=Math.max(P.count,q.start+q.count-P.start):(++pt,ht[pt]=q)}ht.length=pt+1;let J=e.getParameter(r.UNPACK_ROW_LENGTH),K=e.getParameter(r.UNPACK_SKIP_PIXELS),ft=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Lt=0,P=ht.length;Lt<P;Lt++){let q=ht[Lt],it=Math.floor(q.start/4),ot=Math.ceil(q.count/4),_t=it%w.width,bt=Math.floor(it/w.width),Kt=ot,st=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(r.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(r.TEXTURE_2D,0,_t,bt,Kt,st,z,nt,w.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,K),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft)}}function at(R,w,z){let nt=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=r.TEXTURE_3D);let $=Me(R,w),ht=w.source;e.bindTexture(nt,R.__webglTexture,r.TEXTURE0+z);let pt=n.get(ht);if(ht.version!==pt.__version||$===!0){if(e.activeTexture(r.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let st=me.getPrimaries(me.workingColorSpace),le=w.colorSpace===Zi?null:me.getPrimaries(w.colorSpace),Bt=w.colorSpace===Zi||st===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let K=v(w.image,!1,i.maxTextureSize);K=Zt(w,K);let ft=s.convert(w.format,w.colorSpace),Lt=s.convert(w.type),P=S(w.internalFormat,ft,Lt,w.normalized,w.colorSpace,w.isVideoTexture);ue(nt,w);let q,it=w.mipmaps,ot=w.isVideoTexture!==!0,_t=pt.__version===void 0||$===!0,bt=ht.dataReady,Kt=b(w,K);if(w.isDepthTexture)P=_(w.format===Pi,w.type),_t&&(ot?e.texStorage2D(r.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(r.TEXTURE_2D,0,P,K.width,K.height,0,ft,Lt,null));else if(w.isDataTexture)if(it.length>0){ot&&_t&&e.texStorage2D(r.TEXTURE_2D,Kt,P,it[0].width,it[0].height);for(let st=0,le=it.length;st<le;st++)q=it[st],ot?bt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,q.width,q.height,ft,Lt,q.data):e.texImage2D(r.TEXTURE_2D,st,P,q.width,q.height,0,ft,Lt,q.data);w.generateMipmaps=!1}else ot?(_t&&e.texStorage2D(r.TEXTURE_2D,Kt,P,K.width,K.height),bt&&ut(w,K,ft,Lt)):e.texImage2D(r.TEXTURE_2D,0,P,K.width,K.height,0,ft,Lt,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&_t&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Kt,P,it[0].width,it[0].height,K.depth);for(let st=0,le=it.length;st<le;st++)if(q=it[st],w.format!==Nn)if(ft!==null)if(ot){if(bt)if(w.layerUpdates.size>0){let Bt=Ff(q.width,q.height,w.format,w.type);for(let wt of w.layerUpdates){let he=q.data.subarray(wt*Bt/q.data.BYTES_PER_ELEMENT,(wt+1)*Bt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,wt,q.width,q.height,1,ft,he)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,ft,q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,st,P,q.width,q.height,K.depth,0,q.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?bt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,ft,Lt,q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,st,P,q.width,q.height,K.depth,0,ft,Lt,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&_t&&e.texStorage2D(r.TEXTURE_2D,Kt,P,it[0].width,it[0].height);for(let st=0,le=it.length;st<le;st++)q=it[st],w.format!==Nn?ft!==null?ot?bt&&e.compressedTexSubImage2D(r.TEXTURE_2D,st,0,0,q.width,q.height,ft,q.data):e.compressedTexImage2D(r.TEXTURE_2D,st,P,q.width,q.height,0,q.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?bt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,q.width,q.height,ft,Lt,q.data):e.texImage2D(r.TEXTURE_2D,st,P,q.width,q.height,0,ft,Lt,q.data)}else if(w.isDataArrayTexture)if(ot){if(_t&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Kt,P,K.width,K.height,K.depth),bt)if(w.layerUpdates.size>0){let st=Ff(K.width,K.height,w.format,w.type);for(let le of w.layerUpdates){let Bt=K.data.subarray(le*st/K.data.BYTES_PER_ELEMENT,(le+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,le,K.width,K.height,1,ft,Lt,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,Lt,K.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ft,Lt,K.data);else if(w.isData3DTexture)ot?(_t&&e.texStorage3D(r.TEXTURE_3D,Kt,P,K.width,K.height,K.depth),bt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,Lt,K.data)):e.texImage3D(r.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ft,Lt,K.data);else if(w.isFramebufferTexture){if(_t)if(ot)e.texStorage2D(r.TEXTURE_2D,Kt,P,K.width,K.height);else{let st=K.width,le=K.height;for(let Bt=0;Bt<Kt;Bt++)e.texImage2D(r.TEXTURE_2D,Bt,P,st,le,0,ft,Lt,null),st>>=1,le>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let st=r.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),u.add(w),st.onpaint=he=>{let en=he.changedElements;for(let _i of u)en.includes(_i.image)&&(_i.needsUpdate=!0)},st.requestPaint();return}let le;try{le=st.getElementImageDefaultSize(K)}catch(he){if(he.name!=="InvalidStateError")throw he;st.requestPaint();return}let Bt=Math.ceil(le.width),wt=Math.ceil(le.height);if(Bt===0||wt===0)return;(_t||R.__width!==Bt||R.__height!==wt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Bt,wt,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=wt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,K,{width:Bt,height:wt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&_t){let st=te(it[0]);e.texStorage2D(r.TEXTURE_2D,Kt,P,st.width,st.height)}for(let st=0,le=it.length;st<le;st++)q=it[st],ot?bt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,ft,Lt,q):e.texImage2D(r.TEXTURE_2D,st,P,ft,Lt,q);w.generateMipmaps=!1}else if(ot){if(_t){let st=te(K);e.texStorage2D(r.TEXTURE_2D,Kt,P,st.width,st.height)}bt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,Lt,K)}else e.texImage2D(r.TEXTURE_2D,0,P,ft,Lt,K);M(w)&&w.mipmapsAutoUpdate===!0&&y(nt),pt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function It(R,w,z){if(w.image.length!==6)return;let nt=Me(R,w),$=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+z);let ht=n.get($);if($.version!==ht.__version||nt===!0){e.activeTexture(r.TEXTURE0+z);let pt=me.getPrimaries(me.workingColorSpace),J=w.colorSpace===Zi?null:me.getPrimaries(w.colorSpace),K=w.colorSpace===Zi||pt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=w.isCompressedTexture||w.image[0].isCompressedTexture,Lt=w.image[0]&&w.image[0].isDataTexture,P=[];for(let wt=0;wt<6;wt++)!ft&&!Lt?P[wt]=v(w.image[wt],!0,i.maxCubemapSize):P[wt]=Lt?w.image[wt].image:w.image[wt],P[wt]=Zt(w,P[wt]);let q=P[0],it=s.convert(w.format,w.colorSpace),ot=s.convert(w.type),_t=S(w.internalFormat,it,ot,w.normalized,w.colorSpace),bt=w.isVideoTexture!==!0,Kt=ht.__version===void 0||nt===!0,st=$.dataReady,le=b(w,q);ue(r.TEXTURE_CUBE_MAP,w);let Bt;if(w.isDepthTexture){if(_t=_(w.format===Pi,w.type),Kt)if(bt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,_t,q.width,q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,q.width,q.height,0,it,ot,null)}else if(ft){bt&&Kt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,le,_t,q.width,q.height);for(let wt=0;wt<6;wt++){Bt=P[wt].mipmaps;for(let he=0;he<Bt.length;he++){let en=Bt[he];w.format!==Nn?it!==null?bt?st&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,en.width,en.height,it,en.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,_t,en.width,en.height,0,en.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,en.width,en.height,it,ot,en.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,_t,en.width,en.height,0,it,ot,en.data)}}}else{if(Bt=w.mipmaps,bt&&Kt){Bt.length>0&&le++;let wt=te(P[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,le,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,P[wt].width,P[wt].height,it,ot,P[wt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,P[wt].width,P[wt].height,0,it,ot,P[wt].data);for(let he=0;he<Bt.length;he++){let _i=Bt[he].image[wt].image;bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,_i.width,_i.height,it,ot,_i.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,_t,_i.width,_i.height,0,it,ot,_i.data)}}else{bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,it,ot,P[wt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,it,ot,P[wt]);for(let he=0;he<Bt.length;he++){let en=Bt[he];bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,it,ot,en.image[wt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,_t,it,ot,en.image[wt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),ht.__version=$.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function xt(R,w,z,nt,$,ht){let pt=s.convert(z.format,z.colorSpace),J=s.convert(z.type),K=S(z.internalFormat,pt,J,z.normalized,z.colorSpace),ft=n.get(w),Lt=n.get(z);if(Lt.__renderTarget=w,!ft.__hasExternalTextures){let P=Math.max(1,w.width>>ht),q=Math.max(1,w.height>>ht);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?e.texImage3D($,ht,K,P,q,w.depth,0,pt,J,null):e.texImage2D($,ht,K,P,q,0,pt,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),ct(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,$,Lt.__webglTexture,0,De(w)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,$,Lt.__webglTexture,ht),e.bindFramebuffer(r.FRAMEBUFFER,null)}function re(R,w,z){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer){let nt=w.depthTexture,$=nt&&nt.isDepthTexture?nt.type:null,ht=_(w.stencilBuffer,$),pt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ct(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De(w),ht,w.width,w.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,De(w),ht,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ht,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,R)}else{let nt=w.textures;for(let $=0;$<nt.length;$++){let ht=nt[$],pt=s.convert(ht.format,ht.colorSpace),J=s.convert(ht.type),K=S(ht.internalFormat,pt,J,ht.normalized,ht.colorSpace);ct(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De(w),K,w.width,w.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,De(w),K,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,K,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function zt(R,w,z){let nt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(w.depthTexture);$.__renderTarget=w;let ht=nt?w.depthTexture.image[0]:w.depthTexture.image;(!$.__webglTexture||ht.width!==w.width||ht.height!==w.height)&&(ht.width=w.width,ht.height=w.height,w.depthTexture.needsUpdate=!0),nt?Mt(w.depthTexture,0):yt(w.depthTexture,0);let pt=$.__webglTexture,J=De(w),K=nt?r.TEXTURE_CUBE_MAP_POSITIVE_X+z:r.TEXTURE_2D,ft=w.depthTexture.format===Pi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ei)ct(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,K,pt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ft,K,pt,0);else if(w.depthTexture.format===Pi)ct(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,K,pt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ft,K,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(R){let w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",$)};nt.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=nt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)zt(w.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],R,0):zt(w.__webglFramebuffer,R,0);else if(z){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=r.createRenderbuffer(),re(w.__webglDepthbuffer[nt],R,!1);else{let $=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,ht)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),re(w.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,ht)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(R,w,z){let nt=n.get(R);w!==void 0&&xt(nt.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&fe(R)}function be(R){let w=R.texture,z=n.get(R),nt=n.get(w);R.addEventListener("dispose",F),I(R);let $=R.textures,ht=R.isWebGLCubeRenderTarget===!0,pt=$.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=w.version,o.memory.textures++),ht){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)z.__webglFramebuffer[J][K]=r.createFramebuffer()}else z.__webglFramebuffer[J]=r.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)z.__webglFramebuffer[J]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(pt)for(let J=0,K=$.length;J<K;J++){let ft=n.get($[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&ct(R)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let K=$[J];z.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ft=s.convert(K.format,K.colorSpace),Lt=s.convert(K.type),P=S(K.internalFormat,ft,Lt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),q=De(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,P,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,z.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),re(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ht){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),ue(r.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)xt(z.__webglFramebuffer[J][K],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else xt(z.__webglFramebuffer[J],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(w)?y(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,K=$.length;J<K;J++){let ft=$[J],Lt=n.get(ft),P=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(P,Lt.__webglTexture),ue(P,ft),xt(z.__webglFramebuffer,R,ft,r.COLOR_ATTACHMENT0+J,P,0),M(ft)&&y(P)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),ue(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)xt(z.__webglFramebuffer[K],R,w,r.COLOR_ATTACHMENT0,J,K);else xt(z.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,J,0);M(w)?y(J):w.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&fe(R)}function U(R){let w=R.textures;for(let z=0,nt=w.length;z<nt;z++){let $=w[z];if(M($)&&$.mipmapsAutoUpdate===!0){let ht=A(R),pt=n.get($).__webglTexture;e.bindTexture(ht,pt),y(ht),e.unbindTexture()}}}let tn=[];function de(R){if(R.samples>0){if(ct(R)===!1){let w=R.textures,z=R.width,nt=R.height,$=r.COLOR_BUFFER_BIT,ht=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=n.get(R),J=w.length>1;if(J)for(let ft=0;ft<w.length;ft++)e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ft=0;ft<w.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let Lt=n.get(w[ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,z,nt,0,0,z,nt,$,r.NEAREST),l===!0&&(tn.length=0,tn.push(r.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&tn.push(ht),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<w.length;ft++){e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let Lt=n.get(w[ft]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function De(R){return Math.min(i.maxSamples,R.samples)}function ct(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ye(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Zt(R,w){let z=R.colorSpace,nt=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==go&&z!==Zi&&(me.getTransfer(z)===Te?(nt!==Nn||$!==Fn)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),w}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=et,this.getTextureUnits=dt,this.setTextureUnits=Rt,this.setTexture2D=yt,this.setTexture2DArray=Pt,this.setTexture3D=Ht,this.setTextureCube=Mt,this.rebindTextures=xe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ct,this.dispose=H}function g_(r,t){function e(n,i=Zi){let s,o=me.getTransfer(i);if(n===Fn)return r.UNSIGNED_BYTE;if(n===rc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Tf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===wf)return r.BYTE;if(n===Af)return r.SHORT;if(n===Dr)return r.UNSIGNED_SHORT;if(n===sc)return r.INT;if(n===Qn)return r.UNSIGNED_INT;if(n===cn)return r.FLOAT;if(n===Xn)return r.HALF_FLOAT;if(n===Rf)return r.ALPHA;if(n===Cf)return r.RGB;if(n===Nn)return r.RGBA;if(n===Ei)return r.DEPTH_COMPONENT;if(n===Pi)return r.DEPTH_STENCIL;if(n===ac)return r.RED;if(n===Jo)return r.RED_INTEGER;if(n===ps)return r.RG;if(n===lc)return r.RG_INTEGER;if(n===cc)return r.RGBA_INTEGER;if(n===Ko||n===$o||n===jo||n===Qo)if(o===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===fc||n===dc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===hc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===ta||n===vc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pc||n===mc)return o===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===gc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return s.COMPRESSED_R11_EAC;if(n===_c)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return s.COMPRESSED_RG11_EAC;if(n===vc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ac||n===Tc||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Fc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Nc)return o===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===ea||n===zc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fw=`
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

}`,R0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Wn({vertexShader:Uw,fragmentShader:Fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C0=class extends Vn{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new R0,m={},v=e.getContextAttributes(),M=null,y=null,A=[],S=[],_=new Q,b=null,I=null,E=new an;E.viewport=new ge;let L=new an;L.viewport=new ge;let F=[E,L],N=new Kl,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let yt=A[Z];return yt===void 0&&(yt=new pr,A[Z]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Z){let yt=A[Z];return yt===void 0&&(yt=new pr,A[Z]=yt),yt.getGripSpace()},this.getHand=function(Z){let yt=A[Z];return yt===void 0&&(yt=new pr,A[Z]=yt),yt.getHandSpace()};function Y(Z){let yt=S.indexOf(Z.inputSource);if(yt===-1)return;let Pt=A[yt];Pt!==void 0&&(Pt.update(Z.inputSource,Z.frame,c||o),Pt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<A.length;Z++){let yt=S[Z];yt!==null&&(S[Z]=null,A[Z].disconnect(yt))}B=null,H=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(M),d=null,f=null,u=null,i=null,y=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",V),i.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Ht=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=v.stencil?Pi:Ei,Ht=v.stencil?Vs:Qn);let Wt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Wt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new pn(f.textureWidth,f.textureHeight,{format:Nn,type:Fn,depthTexture:new Vi(f.textureWidth,f.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new pn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(Z){for(let yt=0;yt<Z.removed.length;yt++){let Pt=Z.removed[yt],Ht=S.indexOf(Pt);Ht>=0&&(S[Ht]=null,A[Ht].disconnect(Pt))}for(let yt=0;yt<Z.added.length;yt++){let Pt=Z.added[yt],Ht=S.indexOf(Pt);if(Ht===-1){for(let Wt=0;Wt<A.length;Wt++)if(Wt>=S.length){S.push(Pt),Ht=Wt;break}else if(S[Wt]===null){S[Wt]=Pt,Ht=Wt;break}if(Ht===-1)break}let Mt=A[Ht];Mt&&Mt.connect(Pt)}}function X(Z,yt){yt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(yt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let yt=Z.near,Pt=Z.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),N.near=L.near=E.near=yt,N.far=L.far=E.far=Pt,(B!==N.near||H!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=Z.layers.mask|6,E.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ht=Z.parent,Mt=N.cameras;X(N,Ht);for(let Wt=0;Wt<Mt.length;Wt++)X(Mt[Wt],Ht);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),et(Z,N,Ht)};function et(Z,yt,Pt){Pt===null?Z.matrix.copy(yt.matrixWorld):(Z.matrix.copy(Pt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(yt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(yt.projectionMatrix),Z.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return m[Z]};let dt=null;function Rt(Z,yt){if(h=yt.getViewerPose(c||o),p=yt,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ht=!1;Pt.length!==N.cameras.length&&(N.cameras.length=0,Ht=!0);for(let Yt=0;Yt<Pt.length;Yt++){let ue=Pt[Yt],Me=null;if(d!==null)Me=d.getViewport(ue);else{let ut=u.getViewSubImage(f,ue);Me=ut.viewport,Yt===0&&(t.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(y))}let j=F[Yt];j===void 0&&(j=new an,j.layers.enable(Yt),j.viewport=new ge,F[Yt]=j),j.matrix.fromArray(ue.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ue.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Me.x,Me.y,Me.width,Me.height),Yt===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ht===!0&&N.cameras.push(j)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Yt=u.getDepthInformation(Pt[0]);Yt&&Yt.isValid&&Yt.texture&&g.init(Yt,i.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<Pt.length;Yt++){let ue=Pt[Yt].camera;if(ue){let Me=m[ue];Me||(Me=new Eo,m[ue]=Me);let j=u.getCameraImage(ue);Me.sourceTexture=j}}}}for(let Pt=0;Pt<A.length;Pt++){let Ht=S[Pt],Mt=A[Pt];Ht!==null&&Mt!==void 0&&Mt.update(Ht,yt,c||o)}dt&&dt(Z,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let ie=new o_;ie.setAnimationLoop(Rt),this.setAnimationLoop=function(Z){dt=Z},this.dispose=function(){}}},Ow=new Xt,x_=new ee;x_.set(-1,0,0,0,1,0,0,0,1);function Bw(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,h0(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Ow.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(x_),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zw(r,t,e,n){let i={},s={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",g));let A=M.program;n.updateUBOMapping(v,A);let S=t.render.frame;s[v.id]!==S&&(c(v),s[v.id]=S)}function l(v){let M=r.createBuffer(),y=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,y,A),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,A=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let S=0,_=y.length;S<_;S++){let b=y[S];if(Array.isArray(b))for(let I=0,E=b.length;I<E;I++)h(b[I],S,I,A);else h(b,S,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,M,y,A){if(f(v,M,y,A)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let E=_[I],L=x(E,!0);u(E,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,A){let S=v.value,_=M+"_"+y;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);let b=A[_],I=!1;for(let E=0;E<S.length;E++)d(S[E],b,E)===!0&&(I=!0);return I}return d(S,A,_)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let A=M[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,A=16;for(let _=0,b=M.length;_<b;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,L=I.length;E<L;E++){let F=I[E],N=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(M[_])||Array.isArray(F.value),H=y;for(let V=0,tt=N.length;V<tt;V++){let X=N[V],et=x(X,B),dt=y%A,Rt=dt%et.boundary,ie=dt+Rt;y+=Rt,ie!==0&&A-ie<et.storage&&(y+=A-ie),V===0&&(H=y),y+=et.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((y-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let M=v.target;M.removeEventListener("dispose",g),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function m(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:m}}var kw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Gw(){return Ji===null&&(Ji=new Dn(kw,16,16,ps,Xn),Ji.name="DFG_LUT",Ji.minFilter=Ge,Ji.magFilter=Ge,Ji.wrapS=Ln,Ji.wrapT=Ln,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var I0=class{constructor(t={}){let{canvas:e=s0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([cc,lc,Jo]),m=new Set([Fn,Qn,Dr,Vs,rc,oc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,_=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,F=null,N=null,B=null,H=null;this._outputColorSpace=yn;let Y=0,V=0,tt=null,X=-1,et=null,dt=new ge,Rt=new ge,ie=null,Z=new St(0),yt=0,Pt=e.width,Ht=e.height,Mt=1,Wt=null,ze=null,Yt=new ge(0,0,Pt,Ht),ue=new ge(0,0,Pt,Ht),Me=!1,j=new Gi,ut=new bo,at=!1,It=!1,xt=new Xt,re=new C,zt=new ge,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function be(){return tt===null?Mt:1}let U=n;function tn(T,D){return e.getContext(T,D)}let de,De,ct,Ye,Zt,te,R,w,z,nt,$,ht,pt,J,K,ft,Lt,P,q,it,ot,_t,bt;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){let D="webgl2";if(U=tn(D,T),U===null)throw tn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ft("WebGLRenderer: "+T.message),T}function Kt(){de=new QS(U),de.init(),ot=new g_(U,de),De=new VS(U,de,t,ot),ct=new Dw(U,de),De.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),N=U.createFramebuffer(),B=U.createFramebuffer(),H=U.createFramebuffer(),Ye=new nb(U),Zt=new vw,te=new Nw(U,de,ct,Zt,De,ot,Ye),R=new jS(E),w=new e1(U),_t=new kS(U,w),z=new tb(U,w,Ye,_t),nt=new sb(U,z,w,_t,Ye),P=new ib(U,De,te),K=new HS(Zt),$=new _w(E,R,de,De,_t,K),ht=new Bw(E,Zt),pt=new Mw,J=new Ew(de),Lt=new zS(E,R,ct,nt,p,l),ft=new Lw(E,nt,De),bt=new zw(U,Ye,De,ct),q=new GS(U,de,Ye),it=new eb(U,de,Ye),Ye.programs=$.programs,E.capabilities=De,E.extensions=de,E.properties=Zt,E.renderLists=pt,E.shadowMap=ft,E.state=ct,E.info=Ye}x!==Fn&&(I=new ob(x,e.width,e.height,a,i,s));let st=new C0(E,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=de.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=de.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(Pt,Ht,!1))},this.getSize=function(T){return T.set(Pt,Ht)},this.setSize=function(T,D,W=!0){if(st.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=T,Ht=D,e.width=Math.floor(T*Mt),e.height=Math.floor(D*Mt),W===!0&&(e.style.width=T+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(Pt*Mt,Ht*Mt).floor()},this.setDrawingBufferSize=function(T,D,W){Pt=T,Ht=D,Mt=W,e.width=Math.floor(T*W),e.height=Math.floor(D*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(x===Fn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(dt)},this.getViewport=function(T){return T.copy(Yt)},this.setViewport=function(T,D,W,k){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,D,W,k),ct.viewport(dt.copy(Yt).multiplyScalar(be()).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,D,W,k){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,D,W,k),ct.scissor(Rt.copy(ue).multiplyScalar(be()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){ct.setScissorTest(Me=T)},this.setOpaqueSort=function(T){Wt=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,W=!0){let k=0;if(T){let G=!1;if(tt!==null){let mt=tt.texture.format;G=g.has(mt)}if(G){let mt=tt.texture.type,Dt=m.has(mt),gt=Lt.getClearColor(),Tt=Lt.getClearAlpha(),Gt=gt.r,jt=gt.g,_e=gt.b;Dt?(v[0]=Gt,v[1]=jt,v[2]=_e,v[3]=Tt,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=Gt,M[1]=jt,M[2]=_e,M[3]=Tt,U.clearBufferiv(U.COLOR,0,M))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),Lt.dispose(),pt.dispose(),J.dispose(),te.dispose(),Zt.dispose(),R.dispose(),nt.dispose(),z.dispose(),_t.dispose(),bt.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",nm),st.removeEventListener("sessionend",im),Zs.stop()};function le(T){T.preventDefault(),vo("WebGLRenderer: Context Lost."),L=!0}function Bt(){vo("WebGLRenderer: Context Restored."),L=!1;let T=Ye.autoReset,D=ft.enabled,W=ft.autoUpdate,k=ft.needsUpdate,G=ft.type;Kt(),Ye.autoReset=T,ft.enabled=D,ft.autoUpdate=W,ft.needsUpdate=k,ft.type=G}function wt(T){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let D=T.target;D.removeEventListener("dispose",he),en(D)}function en(T){_i(T),Zt.remove(T)}function _i(T){let D=Zt.get(T).programs;D!==void 0&&(D.forEach(function(W){$.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,W,k,G,mt){D===null&&(D=fe);let Dt=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Q_(T,D,W,k,G);ct.setMaterial(k,Dt);let Tt=W.index,Gt=1;if(k.wireframe===!0){if(Tt=z.getWireframeAttribute(W),Tt===void 0)return;Gt=2}let jt=W.drawRange,_e=W.attributes.position,Ot=jt.start*Gt,pe=(jt.start+jt.count)*Gt;mt!==null&&(Ot=Math.max(Ot,mt.start*Gt),pe=Math.min(pe,(mt.start+mt.count)*Gt)),Tt!==null?(Ot=Math.max(Ot,0),pe=Math.min(pe,Tt.count)):_e!=null&&(Ot=Math.max(Ot,0),pe=Math.min(pe,_e.count));let Ze=pe-Ot;if(Ze<0||Ze===1/0)return;_t.setup(G,k,gt,W,Tt);let Oe,Ne=q;if(Tt!==null&&(Oe=w.get(Tt),Ne=it,Ne.setIndex(Oe)),G.isMesh)k.wireframe===!0?(ct.setLineWidth(k.wireframeLinewidth*be()),Ne.setMode(U.LINES)):Ne.setMode(U.TRIANGLES);else if(G.isLine){let bn=k.linewidth;bn===void 0&&(bn=1),ct.setLineWidth(bn*be()),G.isLineSegments?Ne.setMode(U.LINES):G.isLineLoop?Ne.setMode(U.LINE_LOOP):Ne.setMode(U.LINE_STRIP)}else G.isPoints?Ne.setMode(U.POINTS):G.isSprite&&Ne.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ne.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let bn=G._multiDrawStarts,Nt=G._multiDrawCounts,In=G._multiDrawCount,Ae=Tt?w.get(Tt).bytesPerElement:1,Js=Zt.get(k).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)Js.setValue(U,"_gl_DrawID",wn),Ne.render(bn[wn]/Ae,Nt[wn])}else if(G.isInstancedMesh)Ne.renderInstances(Ot,Ze,G.count);else if(W.isInstancedBufferGeometry){let bn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Nt=Math.min(W.instanceCount,bn);Ne.renderInstances(Ot,Ze,Nt)}else Ne.render(Ot,Ze)};function em(T,D,W,k){F!==null&&T.isNodeMaterial&&F.setObject(k,T),at===!0&&K.setState(T,W,!1),T.transparent===!0&&T.side===jn&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,ya(T,D,k),T.side=ds,T.needsUpdate=!0,ya(T,D,k),T.side=jn):ya(T,D,k)}this.compile=function(T,D,W=null){W===null&&(W=T),F!==null&&F.renderStart(T,D,W),S=J.get(W),S.init(D),b.push(S),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),T!==W&&T.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),It=this.localClippingEnabled,at=K.init(this.clippingPlanes,It),at===!0&&K.setGlobalState(this.clippingPlanes,D),F!==null&&ft.render(S.state.shadowsArray,W,D);let k=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let Dt=0;Dt<mt.length;Dt++){let gt=mt[Dt];em(gt,W,D,G),k.add(gt)}else em(mt,W,D,G),k.add(mt)}),S=b.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(T,D,W=null){let k=this.compile(T,D,W);return new Promise(G=>{function mt(){if(k.forEach(function(Dt){let Tt=Zt.get(Dt).currentProgram;(Tt===void 0||Tt.isReady())&&k.delete(Dt)}),k.size===0){G(T);return}setTimeout(mt,10)}de.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let yd=null;function $_(T){yd&&yd(T)}function nm(){Zs.stop()}function im(){Zs.start()}let Zs=new o_;Zs.setAnimationLoop($_),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(T){yd=T,st.setAnimationLoop(T),T===null?Zs.stop():Zs.start()},st.addEventListener("sessionstart",nm),st.addEventListener("sessionend",im),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,D);let W=st.enabled===!0&&st.isPresenting===!0,k=I!==null&&(tt===null||W)&&I.begin(E,tt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,D,tt),S=J.get(T,b.length),S.init(D),S.state.textureUnits=te.getTextureUnits(),b.push(S),xt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ut.setFromArrayCamera(D):j.setFromProjectionMatrix(xt,Gn,D.reversedDepth),It=this.localClippingEnabled,at=K.init(this.clippingPlanes,It),A=pt.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&Md(Dt,D,-1/0,E.sortObjects)}Md(T,D,0,E.sortObjects),A.finish(),F!==null&&F.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(Wt,ze),xe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,xe&&Lt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let G=S.state.shadowsArray;if(ft.render(G,T,D),at===!0&&K.endShadows(),(k&&I.hasRenderPass())===!1){let Dt=A.opaque,gt=A.transmissive;if(S.setupLights(),D.isArrayCamera){let Tt=D.cameras;if(gt.length>0)for(let Gt=0,jt=Tt.length;Gt<jt;Gt++){let _e=Tt[Gt];rm(Dt,gt,T,_e)}xe&&Lt.render(T);for(let Gt=0,jt=Tt.length;Gt<jt;Gt++){let _e=Tt[Gt];sm(A,T,_e,_e.viewport)}}else gt.length>0&&rm(Dt,gt,T,D),xe&&Lt.render(T),sm(A,T,D)}tt!==null&&V===0&&(te.updateMultisampleRenderTarget(tt),te.updateRenderTargetMipmap(tt)),k&&I.end(E),T.isScene===!0&&T.onAfterRender(E,T,D),_t.resetDefaultState(),X=-1,et=null,b.pop(),b.length>0?(S=b[b.length-1],te.setTextureUnits(S.state.textureUnits),at===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,F!==null&&F.renderEnd()};function Md(T,D,W,k){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Dt=D.isArrayCamera?ut:j;if(!T.frustumCulled||T.intersectsFrustum(Dt)){k&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let gt=nt.update(T),Tt=T.material;Tt.visible&&A.push(T,gt,Tt,W,zt.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=D.isArrayCamera?ut:j;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let gt=nt.update(T),Tt=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),zt.copy(gt.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Tt)){let Gt=gt.groups;for(let jt=0,_e=Gt.length;jt<_e;jt++){let Ot=Gt[jt],pe=Tt[Ot.materialIndex];pe&&pe.visible&&A.push(T,gt,pe,W,zt.z,Ot,D)}}else Tt.visible&&A.push(T,gt,Tt,W,zt.z,null,D)}}}let mt=T.children;for(let Dt=0,gt=mt.length;Dt<gt;Dt++)Md(mt[Dt],D,W,k)}function sm(T,D,W,k){let{opaque:G,transmissive:mt,transparent:Dt}=T;S.setupLightsView(W),at===!0&&K.setGlobalState(E.clippingPlanes,W),k&&ct.viewport(dt.copy(k)),G.length>0&&sh(G,D,W),mt.length>0&&sh(mt,D,W),Dt.length>0&&sh(Dt,D,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function rm(T,D,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Ot=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new pn(1,1,{generateMipmaps:!0,type:Ot?Xn:Fn,minFilter:qi,samples:Math.max(4,De.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let mt=S.state.transmissionRenderTarget[k.id],Dt=k.viewport||dt;mt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let gt=E.getRenderTarget(),Tt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(mt),E.getClearColor(Z),yt=E.getClearAlpha(),yt<1&&E.setClearColor(16777215,.5),E.clear(),xe&&Lt.render(W);let jt=E.toneMapping;E.toneMapping=Ii;let _e=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),at===!0&&K.setGlobalState(E.clippingPlanes,k),sh(T,W,k),te.updateMultisampleRenderTarget(mt),te.updateRenderTargetMipmap(mt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let pe=0,Ze=D.length;pe<Ze;pe++){let Oe=D[pe],{object:Ne,geometry:bn,material:Nt,group:In}=Oe;if(Nt.side===jn&&Ne.layers.test(k.layers)){let Ae=Nt.side;Nt.side=Rn,Nt.needsUpdate=!0,om(Ne,W,k,bn,Nt,In),Nt.side=Ae,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(te.updateMultisampleRenderTarget(mt),te.updateRenderTargetMipmap(mt))}E.setRenderTarget(gt,Tt,Gt),E.setClearColor(Z,yt),_e!==void 0&&(k.viewport=_e),E.toneMapping=jt}function sh(T,D,W){let k=D.isScene===!0?D.overrideMaterial:null;for(let G=0,mt=T.length;G<mt;G++){let Dt=T[G],{object:gt,geometry:Tt,group:Gt}=Dt,jt=Dt.material;jt.allowOverride===!0&&k!==null&&(jt=k),gt.layers.test(W.layers)&&om(gt,D,W,Tt,jt,Gt)}}function om(T,D,W,k,G,mt){F!==null&&G.isNodeMaterial&&F.setObject(T,G),T.onBeforeRender(E,D,W,k,G,mt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(E,D,W,k,T,mt),G.transparent===!0&&G.side===jn&&G.forceSinglePass===!1?(G.side=Rn,G.needsUpdate=!0,E.renderBufferDirect(W,D,k,G,T,mt),G.side=ds,G.needsUpdate=!0,E.renderBufferDirect(W,D,k,G,T,mt),G.side=jn):E.renderBufferDirect(W,D,k,G,T,mt),T.onAfterRender(E,D,W,k,G,mt)}function am(T){let D=0;for(let W of T)W.texture!==null&&D++;return D}function ya(T,D,W){D.isScene!==!0&&(D=fe);let k=Zt.get(T),G=S.state.lights,mt=S.state.shadowsArray,Dt=G.state.version,gt=$.getParameters(T,G.state,mt,D,W,S.state.lightProbeGridArray),Tt=$.getProgramCacheKey(gt),Gt=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=R.get(T.envMap||k.environment,jt),k.envMapRotation=k.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",he),Gt=new Map,k.programs=Gt,k.programVariants=new Map);let _e=Gt.get(Tt);if(_e!==void 0){if(k.currentProgram===_e&&k.lightsStateVersion===Dt)return cm(T,gt),_e}else gt.uniforms=$.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,W,gt),T.onBeforeCompile(gt,E),_e=$.acquireProgram(gt,Tt),Gt.set(Tt,_e),k.uniforms=gt.uniforms;let Ot=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=K.uniform),cm(T,gt),k.needsLights=ev(T),k.lightsStateVersion=Dt,k.needsLights&&(Ot.ambientLightColor.value=G.state.ambient,Ot.sunLights.value=G.state.sun,Ot.sunLightShadows.value=G.state.sunShadow,Ot.directionalLights.value=G.state.directional,Ot.directionalLightShadows.value=G.state.directionalShadow,Ot.spotLights.value=G.state.spot,Ot.spotLightShadows.value=G.state.spotShadow,Ot.rectAreaLights.value=G.state.rectArea,Ot.ltc_1.value=G.state.rectAreaLTC1,Ot.ltc_2.value=G.state.rectAreaLTC2,Ot.pointLights.value=G.state.point,Ot.pointLightShadows.value=G.state.pointShadow,Ot.hemisphereLights.value=G.state.hemi,Ot.sunShadowMatrix.value=G.state.sunShadowMatrix,Ot.sunShadowCascade.value=G.state.sunShadowCascade,Ot.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ot.spotLightMatrix.value=G.state.spotLightMatrix,Ot.spotLightMap.value=G.state.spotLightMap,Ot.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=am(S.state.lightProbeGridArray),k.currentProgram=_e,k.uniformsList=null,_e}function j_(T,D,W,k,G){let mt=Zt.get(T),Dt=mt.currentProgram.id+","+k+","+G,gt=mt.programVariants.get(Dt);return gt===void 0?(gt=ya(T,D,W),mt.programVariants.set(Dt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=k,mt.toneMapping=G),gt}function lm(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=na.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function cm(T,D){let W=Zt.get(T);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Q_(T,D,W,k,G){D.isScene!==!0&&(D=fe),te.resetTextureUnits();let mt=D.fog,Dt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,gt=tt===null?E.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:me.workingColorSpace,Tt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Gt=R.get(k.envMap||Dt,Tt),jt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,_e=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ot=!!W.morphAttributes.position,pe=!!W.morphAttributes.normal,Ze=!!W.morphAttributes.color,Oe=Ii;k.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Oe=E.toneMapping);let Ne=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,bn=Ne!==void 0?Ne.length:0,Nt=Zt.get(k),In=S.state.lights;if(at===!0&&(It===!0||T!==et)){let ke=T===et&&k.id===X;K.setState(k,T,ke)}let Ae=!1,Js=!1;k.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==In.state.version||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==Gt||k.fog===!0&&Nt.fog!==mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==K.numPlanes||Nt.numIntersection!==K.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==_e||Nt.morphTargets!==Ot||Nt.morphNormals!==pe||Nt.morphColors!==Ze||Nt.morphTargetsCount!==bn||Nt.numLightProbeGrids!==am(S.state.lightProbeGridArray)?Ae=!0:(Nt.outputColorSpace!==gt||Nt.toneMapping!==Oe)&&(Js=!0):(Ae=!0,Nt.__version=k.version);let wn=Nt.currentProgram;(Ae===!0||Js===!0)&&(wn=Js===!0?j_(k,D,G,gt,Oe):ya(k,D,G),F&&k.isNodeMaterial&&F.onUpdateProgram(k,wn,Nt));let rh=!1,vs=!1,Ks=!1,Se=wn.getUniforms(),fn=Nt.uniforms;if(ct.useProgram(wn.program)&&(rh=!0,vs=!0,Ks=!0),k.id!==X&&(X=k.id,vs=!0),rh||et!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(U,"projectionMatrix",T.projectionMatrix),Se.setValue(U,"viewMatrix",T.matrixWorldInverse);let on=Se.map.cameraPosition;on!==void 0&&on.setValue(U,re.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Se.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,vs=!0,Ks=!0)}if(Nt.needsLights&&(In.state.sunShadowMap.length>0&&Se.setValue(U,"sunShadowMap",In.state.sunShadowMap,te),In.state.directionalShadowMap.length>0&&Se.setValue(U,"directionalShadowMap",In.state.directionalShadowMap,te),In.state.spotShadowMap.length>0&&Se.setValue(U,"spotShadowMap",In.state.spotShadowMap,te),In.state.pointShadowMap.length>0&&Se.setValue(U,"pointShadowMap",In.state.pointShadowMap,te)),G.isSkinnedMesh){Se.setOptional(U,G,"bindMatrix"),Se.setOptional(U,G,"bindMatrixInverse");let ke=G.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Se.setValue(U,"boneTexture",ke.boneTexture,te))}G.isBatchedMesh&&(Se.setOptional(U,G,"batchingTexture"),Se.setValue(U,"batchingTexture",G._matricesTexture,te),Se.setOptional(U,G,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",G._indirectTexture,te),Se.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",G._colorsTexture,te));let vi=W.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&P.update(G,W,wn),(vs||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,Se.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(fn.envMapIntensity.value=D.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Gw()),vs){if(Se.setValue(U,"toneMappingExposure",E.toneMappingExposure),Nt.needsLights&&tv(fn,Ks),mt&&k.fog===!0&&ht.refreshFogUniforms(fn,mt),ht.refreshMaterialUniforms(fn,k,Mt,Ht,S.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ke=y,on=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(ke.textures[on]=Ui.texture,ke.min[on]=Ui.boundingBox.min,ke.max[on]=Ui.boundingBox.max,ke.resolution[on]=Ui.resolution,ke.intensity[on]=Ui.intensity,on++);for(let Ui in ke)ke[Ui].length=on;fn.probesSH.value=ke.textures,fn.probesMin.value=ke.min,fn.probesMax.value=ke.max,fn.probesResolution.value=ke.resolution,fn.probesIntensity.value=ke.intensity}na.upload(U,lm(Nt),fn,te)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(na.upload(U,lm(Nt),fn,te),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Se.setValue(U,"center",G.center),Se.setValue(U,"modelViewMatrix",G.modelViewMatrix),Se.setValue(U,"normalMatrix",G.normalMatrix),Se.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let ke=k.uniformsGroups;for(let on=0,Ui=ke.length;on<Ui;on++){let um=ke[on];bt.update(um,wn),bt.bind(um,wn)}}return wn}function tv(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function ev(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(T,D,W){let k=Zt.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Zt.get(T.texture).__webglTexture=D,Zt.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let W=Zt.get(T);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,W=0){tt=T,Y=D,V=W;let k=null,G=!1,mt=!1;if(T){let gt=Zt.get(T);if(gt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),dt.copy(T.viewport),Rt.copy(T.scissor),ie=T.scissorTest,ct.viewport(dt),ct.scissor(Rt),ct.setScissorTest(ie),X=-1;return}else if(gt.__webglFramebuffer===void 0)te.setupRenderTarget(T);else if(gt.__hasExternalTextures)te.rebindTextures(T,Zt.get(T.texture).__webglTexture,Zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(gt.__boundDepthTexture!==jt){if(jt!==null&&Zt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(mt=!0);let Gt=Zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[D])?k=Gt[D][W]:k=Gt[D],G=!0):T.samples>0&&te.useMultisampledRTT(T)===!1?k=Zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[W]:k=Gt,dt.copy(T.viewport),Rt.copy(T.scissor),ie=T.scissorTest}else dt.copy(Yt).multiplyScalar(Mt).round(),Rt.copy(ue).multiplyScalar(Mt).round(),ie=Me;if(W!==0&&(k=N),ct.bindFramebuffer(U.FRAMEBUFFER,k)&&ct.drawBuffers(T,k),ct.viewport(dt),ct.scissor(Rt),ct.setScissorTest(ie),G){let gt=Zt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,gt.__webglTexture,W)}else if(mt){let gt=D;for(let Tt=0;Tt<T.textures.length;Tt++){let Gt=Zt.get(T.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,Gt.__webglTexture,W,gt)}}else if(T!==null&&W!==0){let gt=Zt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,W)}X=-1};function hm(T){let D=Zt.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=De.textureFormatReadable(T.format),D.__typeReadable=De.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,W,k,G,mt,Dt,gt=0){if(!(T&&T.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Gt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);try{let jt=T.textures[gt],_e=jt.format,Ot=jt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let pe=hm(jt);if(pe.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-k&&W>=0&&W<=T.height-G&&U.readPixels(D,W,k,G,ot.convert(_e),ot.convert(Ot),mt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,D,W,k,G,mt,Dt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(D>=0&&D<=T.width-k&&W>=0&&W<=T.height-G){let Gt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);let jt=T.textures[gt],_e=jt.format,Ot=jt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let pe=hm(jt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ze),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(D,W,k,G,ot.convert(_e),ot.convert(Ot),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Gt);let Oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ex(U,Oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ze),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ze),U.deleteSync(Oe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,W=0){let k=Math.pow(2,-W),G=Math.floor(T.image.width*k),mt=Math.floor(T.image.height*k),Dt=D!==null?D.x:0,gt=D!==null?D.y:0;te.setTexture2D(T,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Dt,gt,G,mt),ct.unbindTexture()},this.copyTextureToTexture=function(T,D,W=null,k=null,G=0,mt=0){let Dt,gt,Tt,Gt,jt,_e,Ot,pe,Ze,Oe=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(W!==null)Dt=W.max.x-W.min.x,gt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Gt=W.min.x,jt=W.min.y,_e=W.isBox3?W.min.z:0;else{let Se=Math.pow(2,-G);Dt=Math.floor(T.width*Se),gt=Math.floor(T.height*Se),T.isDataArrayTexture?Tt=Oe.depth:T.isData3DTexture?Tt=Math.floor(Oe.depth*Se):Tt=1,Gt=0,jt=0,_e=0}k!==null?(Ot=k.x,pe=k.y,Ze=k.z):(Ot=0,pe=0,Ze=0);let Ne=ot.convert(D.format),bn=ot.convert(D.type),Nt;D.isData3DTexture?(te.setTexture3D(D,0),Nt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(te.setTexture2DArray(D,0),Nt=U.TEXTURE_2D_ARRAY):(te.setTexture2D(D,0),Nt=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let In=ct.getParameter(U.UNPACK_ROW_LENGTH),Ae=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),Js=ct.getParameter(U.UNPACK_SKIP_PIXELS),wn=ct.getParameter(U.UNPACK_SKIP_ROWS),rh=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Oe.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Oe.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Gt),ct.pixelStorei(U.UNPACK_SKIP_ROWS,jt),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,_e);let vs=T.isDataArrayTexture||T.isData3DTexture,Ks=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let Se=Zt.get(T),fn=Zt.get(D),vi=Zt.get(Se.__renderTarget),ke=Zt.get(fn.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,vi.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let on=0;on<Tt;on++)vs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.get(T).__webglTexture,G,_e+on),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.get(D).__webglTexture,mt,Ze+on)),U.blitFramebuffer(Gt,jt,Gt+Dt,jt+gt,Ot,pe,Ot+Dt,pe+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Zt.has(T)){let Se=Zt.get(T),fn=Zt.get(D);ct.bindFramebuffer(U.READ_FRAMEBUFFER,B),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let vi=0;vi<Tt;vi++)vs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,G,_e+vi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,G),Ks?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,mt,Ze+vi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,mt),G!==0?U.blitFramebuffer(Gt,jt,Gt+Dt,jt+gt,Ot,pe,Ot+Dt,pe+gt,U.COLOR_BUFFER_BIT,U.NEAREST):Ks?U.copyTexSubImage3D(Nt,mt,Ot,pe,Ze+vi,Gt,jt,Dt,gt):U.copyTexSubImage2D(Nt,mt,Ot,pe,Gt,jt,Dt,gt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ks?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Nt,mt,Ot,pe,Ze,Dt,gt,Tt,Ne,bn,Oe.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,mt,Ot,pe,Ze,Oe.width,Oe.height,Tt,Ne,Oe.data):U.texSubImage3D(Nt,mt,Ot,pe,Ze,Dt,gt,Tt,Ne,bn,Oe):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Ot,pe,Dt,gt,Ne,bn,Oe.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Ot,pe,Oe.width,Oe.height,Ne,Oe.data):U.texSubImage2D(U.TEXTURE_2D,mt,Ot,pe,Dt,gt,Ne,bn,Oe);ct.pixelStorei(U.UNPACK_ROW_LENGTH,In),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Js),ct.pixelStorei(U.UNPACK_SKIP_ROWS,wn),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,rh),mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Nt),ct.unbindTexture()},this.initRenderTarget=function(T){Zt.get(T).__webglFramebuffer===void 0&&te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?te.setTextureCube(T,0):T.isData3DTexture?te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?te.setTexture2DArray(T,0):te.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){Y=0,V=0,tt=null,ct.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var ve=(r,t=0,e=1)=>Math.max(t,Math.min(e,r));var Yc=new C;function hi(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Yc.copy(t),Yc[n]=0,Yc.normalize();let c=.5*o/(o+a),h=1-Yc.angleTo(r)/l;return Math.sign(Yc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Hf=class r extends oi{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new C,g=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*s,u[m+1]=h.y*Math.sign(l.y)+c.y*s,u[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[v+0]=hi(x,c,"z","y",s,n),d[v+1]=1-hi(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),d[v+0]=1-hi(x,c,"z","y",s,n),d[v+1]=1-hi(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),d[v+0]=1-hi(x,c,"x","z",s,t),d[v+1]=hi(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[v+0]=1-hi(x,c,"x","z",s,t),d[v+1]=1-hi(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[v+0]=1-hi(x,c,"x","y",s,t),d[v+1]=1-hi(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),d[v+0]=hi(x,c,"x","y",s,t),d[v+1]=1-hi(x,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};function v_(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new se;l.morphTargetsRelative=a;let c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=__(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=__(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function __(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?cn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new we(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Vw=new Float64Array(1),cA=new Int32Array(Vw.buffer);var $t=Math.PI,ye=2*$t,Zc=41;var Fr=(r,t,e)=>r+(t-r)*e,gn=r=>(r=ve(r),r*r*(3-2*r)),aa=(r,t,e,n=8)=>Fr(r,t,1-Math.exp(-n*e));function On(r=371){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Jc(r,t,e,n=0){let i=t/Zc;return r.set(Math.sin(i)*(Zc+n),e,Math.cos(i)*(Zc+n)-Zc)}function ti(r,t,e,n=0){return Jc(r.position,t,e,n),r.rotation.y=t/Zc,r}function rt(r,t=0,e=0,n=0){let i=new Ai;return i.position.set(t,e,n),r?.add(i),i}var P0=new Map,L0=new Map,D0=new Map;function oa(r,t){return P0.has(r)||P0.set(r,t()),P0.get(r)}var Fe=(r,t=.64,e=0,n={})=>new Os({color:r,roughness:t,metalness:e,...n});function Hw(r){return typeof r!="string"&&typeof r!="number"?r:(L0.has(r)||L0.set(r,Fe(r)),L0.get(r))}function qn(r,t={}){return new ri({color:r,...t})}function Ki(r,t,e,n=0,i=0,s=0){let o=new Be(t,Hw(e));return o.position.set(n,i,s),o.castShadow=!o.material.transparent&&!o.material.isMeshBasicMaterial,o.receiveShadow=!o.material.isMeshBasicMaterial,r?.add(o),o}function O(r,t,e,n,i,s=0,o=0,a=0,l=0,c=1){let h=l?oa([t,e,n,l,c].join(","),()=>new Hf(t,e,n,c,l)):oa("box",()=>new oi),u=Ki(r,h,i,s,o,a);return l||u.scale.set(t,e,n),u}function Ut(r,t,e,n,i,s=0,o=0,a=0,l=12){let c=Ki(r,oa("s"+l,()=>new Fs(1,l,Math.ceil(l*.67))),i,s,o,a);return c.scale.set(t,e,n),c}function lt(r,t,e,n,i=0,s=0,o=0,a=t,l=20){let c=t?a/t:1,h=Ki(r,oa("c"+c+"/"+l,()=>new Ds(c,1,1,l)),n,i,s,o);return h.scale.set(t,e,t),h}function Qt(r,t,e,n,i=0,s=0,o=0,a=24){let l=lt(r,t,e,n,i,s,o,t,a);return l.rotation.x=$t/2,l}function ui(r,t,e,n,i=0,s=0,o=0,a=32,l=ye){return Ki(r,oa("r"+[t,e,a,l],()=>new Mr(t,e,6,a,l)),n,i,s,o)}var Ww=new C(0,1,0);function Ve(r,t,e,n,i,s=n,o=10){let a=new C(...t),l=new C(...e),c=l.sub(a),h=lt(r,n,c.length(),i,0,0,0,s,o);return h.quaternion.setFromUnitVectors(Ww,c.normalize()),h.position.copy(a).add(new C(...e)).multiplyScalar(.5),h}function xn(r,t,e,n,i=20,s=!1,o=6){let a=new vr(t.map(l=>new C(...l)),s);return Ki(r,new Sr(a,i,e,o,s),n)}function Di(r,t,e,{tile:n=!1,color:i=!0,aniso:s=4}={}){let o=document.createElement("canvas");o.width=r,o.height=t,e(o.getContext("2d"),r,t);let a=new Ao(o);return n&&(a.wrapS=a.wrapT=Es),i&&(a.colorSpace=yn),a.anisotropy=s,a}function Bn(r,t,e,n,i={}){if(!D0.has(r)){let s=Di(t,e,n),{lit:o=!0,...a}=i;D0.set(r,o?Fe("#ffffff",.55,0,{map:s,...a}):qn("#ffffff",{map:s,...a}))}return D0.get(r)}function He(r,t,e,n,i=0,s=0,o=0){let a=Ki(r,oa("plane",()=>new us),n,i,s,o);return a.scale.set(t,e,1),a.castShadow=!1,a}function _n(r,t,e,n,i,s,o,a="900",l="center"){r.fillStyle=s,r.textAlign=l,r.textBaseline="middle",r.font=a+" "+i+'px "Barlow Condensed", sans-serif',r.fillText(t,e,n,o)}function fi(r,t,e,n,i,s,o,a="#102c3d",l="#fff1c3",c=.75){let h=ve(Math.ceil(192*e/n),128,1536),u=Bn([t,a,l,c,e/n].join("-"),h,192,(f,d,p)=>{f.fillStyle=a,f.fillRect(0,0,d,p),_n(f,t,d/2,p*.47,p*c,l,d*.94)},{emissive:new St("#473719"),emissiveIntensity:.14});return He(r,e,n,u,i,s,o)}var N0=new Map;function qt(r,t=!0){r.updateWorldMatrix(!0,!0);let e=r.matrixWorld.clone().invert(),n=new Map;r.traverse(s=>{if(!s.isMesh)return;let o=s.material,l=o.isMeshStandardMaterial&&!o.map&&!o.normalMap&&!o.bumpMap&&!o.roughnessMap&&!o.transparent&&!o.emissive.getHex()&&!o.vertexColors?[o.roughness,o.metalness,o.side].join(":"):o;n.has(l)||n.set(l,[]),n.get(l).push(s)});let i=[];for(let[s,o]of n){let a=typeof s=="string",l=o.map(u=>{let f=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();if(f.applyMatrix4(new Xt().multiplyMatrices(e,u.matrixWorld)),a){let{r:d,g:p,b:x}=u.material.color,g=new Float32Array(3*f.attributes.position.count);for(let m=0;m<g.length;m+=3)g[m]=d,g[m+1]=p,g[m+2]=x;f.setAttribute("color",new we(g,3))}return f}),c=s;if(a){if(!N0.has(s)){let u=o[0].material.clone();u.color.set(16777215),u.vertexColors=!0,N0.set(s,u)}c=N0.get(s)}let h=new Be(l.length===1?l[0]:v_(l),c);h.castShadow=t&&o.some(u=>u.castShadow),h.receiveShadow=o.some(u=>u.receiveShadow),i.push(h)}r.clear();for(let s of i)r.add(s);return r}var kt="#102a3a";var ne="#ef582d",Ie="#ffb82f",je="#ffefca",Yn="#25b2b0",Hs="#0083a7";var U0="#247459";var Le=Fe("#fff0cf",.34,.08),Vt=Fe("#ecaa49",.29,.72),oe=Fe("#d2d6cb",.23,.81),Kc=Fe("#263745",.78,.06),di=Fe("#fff6d8",.22,0,{emissive:"#ffde97",emissiveIntensity:1.05}),ms=Fe("#926142",.35,.64),Or=Fe("#78331c",.46,.08),pi=Fe("#fff3d7",.89),gs=Fe("#101728",.72,.06);function Xw(r,t,e=!1){let n=On(r);return Di(t,t,(i,s,o)=>{let a=i.createImageData(s,o);for(let l=0;l<a.data.length;l+=4){let c=(n()+n()+n()-1.5)*.65;a.data[l]=e?220+c*35:128+c*80,a.data[l+1]=e?220+c*35:128+(n()-.5)*95,a.data[l+2]=e?220+c*35:246,a.data[l+3]=255}i.putImageData(a,0,0)},{tile:!0,color:e})}var Ur=Xw(119,256);Ur.repeat.set(2,2);var qw=Di(768,320,(r,t,e)=>{let n=On(8935),i=r.createImageData(t,e);for(let s=0;s<e;s++)for(let o=0;o<t;o++){let a=4*(s*t+o),l=(n()+n()+n()-1.5)*25+3*Math.sin(o*.46+Math.sin(s*.161)),c=Math.sin(s/e*$t)*6+Math.cos(.031*o)*1.8;i.data[a]=10+l*.55,i.data[a+1]=126+l+c,i.data[a+2]=159+l+c,i.data[a+3]=255}r.putImageData(i,0,0);for(let s=0;s<480;s++){let o=n()*ye,a=(n()<.5?0:t)+(n()-.5)*154,l=(n()<.5?0:e)+(n()-.5)*106;r.fillStyle=n()<.5?"#d8a065":"#f3d190",r.globalAlpha=.22+n()*.68,r.beginPath(),r.ellipse(a,l,n()*7+.5,n()*2+.25,o,0,ye),r.fill()}r.globalAlpha=.46,r.lineWidth=1.8,r.strokeStyle="#8ad4cc",r.setLineDash([8,6]),r.beginPath(),r.roundRect(26,29,t-52,e-58,30),r.stroke()});pi.normalMap=Ur;pi.normalScale=new Q(.36,.36);var F0=Fe("#ffffff",.475,.08,{map:qw,normalMap:Ur,normalScale:new Q(.77,.77),roughnessMap:Ur}),y_=Fe("#ff521d",.3,.16,{side:jn}),Yw=qn("#301f1c",{map:Di(128,128,r=>{let t=r.createRadialGradient(64,64,6,64,64,64);t.addColorStop(0,"rgba(255,255,255,0.65)"),t.addColorStop(.5,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=t,r.fillRect(0,0,128,128)}),depthWrite:!1,transparent:!0,toneMapped:!1});function Br(r,t,e,n,i,s,o=1){let a=Yw.clone();a.opacity=o;let l=He(r,t,e,a,n,i,s);return l.rotation.x=-$t/2,l}var Wf=class{constructor(t){this.renderer=t,this.camera=new Ct.OrthographicCamera(-1,1,1,-1,0,1),this.scene=new Ct.Scene,this.target=new Ct.WebGLRenderTarget(16,16,{type:Ct.HalfFloatType,depthBuffer:!0,samples:4,depthTexture:new Ct.DepthTexture(16,16,Ct.UnsignedIntType)}),this.uniforms={image:{value:this.target.texture},zBuffer:{value:this.target.depthTexture},invSize:{value:new Ct.Vector2},projection:{value:new Ct.Vector2},nearFar:{value:new Ct.Vector2},distanceInFocus:{value:10},clarity:{value:1}};let e=new Ct.ShaderMaterial({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D image;
        uniform sampler2D zBuffer;
        uniform vec2 invSize;
        uniform vec2 projection;
        uniform vec2 nearFar;
        uniform float distanceInFocus;
        uniform float clarity;

        float zAt(vec2 uv) {
          float z=texture2D(zBuffer,uv).x;
          return nearFar.x*nearFar.y/(nearFar.y-z*(nearFar.y-nearFar.x));
        }
        vec3 eyePoint(vec2 uv,float z) {
          return vec3((2.*uv-1.)*projection*z,-z);
        }
        float noise(vec2 p){
          vec3 p3=fract(vec3(p.xyx)*.1031);
          p3+=dot(p3,p3.yzx+33.33);
          return fract((p3.x+p3.y)*p3.z);
        }
        void main(){
          vec2 uv=vUv;
          float z=zAt(uv);
          vec3 pos=eyePoint(uv,z);
          vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
          float coc=smoothstep(2.1,10.,abs(z-distanceInFocus));
          float a=6.2831853*noise(gl_FragCoord.xy);
          vec2 v=vec2(cos(a),sin(a));
          const mat2 rotate=mat2(-.73737,.67549,-.67549,-.73737);
          float occlusion=0.;
          vec3 col=texture2D(image,uv).rgb;
          float alpha=1.;
          vec3 glow=vec3(0.);
          for(int i=0;i<12;i++){
            float f=(float(i)+.5)/12.;
            vec2 d=v*invSize;
            vec2 sampleAt=uv+d*(1.5+f*f*clamp(.31/(2.*z*projection.y*invSize.y),12.,80.));
            vec3 q=eyePoint(sampleAt,zAt(sampleAt))-pos;
            float len=max(length(q),.0001);
            occlusion+=max(0.,dot(n,q)/len-.14)*(1.-smoothstep(.035,.42,len));
            vec2 bokeh=uv+d*sqrt(f)*(.26+coc*clarity*max(2.,.0038/invSize.y));
            float weight=coc*step(z*.74,zAt(bokeh));
            col+=texture2D(image,bokeh).rgb*weight;
            alpha+=weight;
            vec3 flash=texture2D(image,uv+d*f*max(7.,.022/invSize.y)).rgb;
            glow+=max(vec3(0.),min(flash,vec3(5.))-vec3(1.15));
            v=rotate*v;
          }
          col/=alpha;
          col*=1.-.58*smoothstep(.015,.41,occlusion/12.);
          col+=glow*.0095;
          float rgbY=dot(col,vec3(.2126,.7152,.0722));
          col=mix(vec3(rgbY),col,1.08-.155*coc);
          col=col*vec3(1.062,1.03,1.037)+vec3(.002,.004,.007);
          vec2 vignette=uv-.5;
          col*=1.032-.44*dot(vignette,vignette);
          gl_FragColor=vec4(max(col,vec3(.0)),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb+=(noise(gl_FragCoord.xy+vec2(72.,188.))-.5)*.025;
        }
      `});this.quad=new Ct.Mesh(new Ct.PlaneGeometry(2,2),e),this.quad.frustumCulled=!1,this.scene.add(this.quad)}draw(t,e,n,i){let s=this.renderer,o=this.uniforms,a=s.domElement.width,l=s.domElement.height;this.target.setSize(a,l),o.invSize.value.set(1/a,1/l),o.projection.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),o.nearFar.value.set(e.near,e.far),o.distanceInFocus.value=n,o.clarity.value=i?.8:1.2,s.setRenderTarget(this.target),s.render(t,e),s.setRenderTarget(null),s.render(this.scene,this.camera)}};var $c=class r extends Be{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,i=e.color!==void 0?new St(e.color):new St(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||r.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new kn,u=new C,f=new C,d=new C,p=new Xt,x=new C(0,0,-1),g=new ge,m=new C,v=new C,M=new ge,y=new Xt,A=new pn(s,o,{samples:c,type:Xn}),S=new Wn({name:l.name!==void 0?l.name:"unspecified",uniforms:Hc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=A.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(_,b,I){let E=this.getReflectionCamera(I);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(I.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),p.extractRotation(I.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(p),E.up.reflect(u),E.lookAt(v),E.far=I.far,E.updateMatrixWorld(),E.projectionMatrix.copy(I.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(E.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=E.projectionMatrix;E.isOrthographicCamera?(M.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],M.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],M.z=-I.far,M.w=1):(M.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],M.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],M.z=-1,M.w=(1+F.elements[10])/F.elements[14]),g.multiplyScalar(2/g.dot(M)),F.elements[2]=g.x,F.elements[6]=g.y,E.isOrthographicCamera?(F.elements[10]=g.z-a,F.elements[14]=g.w-1):(F.elements[10]=g.z+1-a,F.elements[14]=g.w),n.visible=!1;let N=_.getRenderTarget(),B=_.xr.enabled,H=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(A),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(b,E),_.xr.enabled=B,_.shadowMap.autoUpdate=H,_.setRenderTarget(N);let Y=I.viewport;Y!==void 0&&_.state.viewport(Y),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let b=this._reflectionCameras.get(_);return b===void 0&&(b=_.clone(),this._reflectionCameras.set(_,b)),b}}};$c.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var la="#ffebc5",O0="#b5dada",Zw="#376879",Xf="#ad754a",Ws=Fe("#f8dfba",.82,0,{normalMap:Ur,normalScale:new Ct.Vector2(.14,.14)}),DA=Fe("#71c6d2",.2,.31),M_=Fe("#416f77",.24,.44),Jw=Fe("#3a8492",.18,.23),Kw=["#167062","#349268","#629948","#18544f"],$w=qn("#fff7d2");function jw(r,t,e,n,i){r.save(),r.translate(t,e),r.scale(n,n),r.rotate(-.22),r.fillStyle=i,r.beginPath(),r.moveTo(-42,0),r.lineTo(2,-4),r.bezierCurveTo(26,-11,38,-5,42,-1),r.lineTo(35,3),r.lineTo(5,5),r.lineTo(-17,24),r.lineTo(-28,24),r.lineTo(-15,5),r.lineTo(-34,5),r.lineTo(-49,-12),r.lineTo(-39,-12),r.lineTo(-27,-3),r.fill(),r.beginPath(),r.moveTo(4,-2),r.quadraticCurveTo(-10,-32,-26,-28),r.lineTo(-10,0),r.fill(),r.restore()}function xs(r,t,e,n,i,s=1){let o=rt(r,t,e,n);o.scale.set(i*s,i,i),Ut(o,5.4,.65,.66,Le,0,0,0,32),Ut(o,5.3,.201,.685,ne,0,.08,0,28),Ut(o,4.98,.11,.673,kt,.32,.14,0,28);for(let c=0;c<19;c++){let h=-3.05+c*.38;Qt(o,.082,.029,la,h,.15,.68*Math.sqrt(1-(h*.18)**2),8)}Ut(o,.445,.13,.45,M_,4.52,.214,0);let a=O(o,1.17,2.12,.23,ne,-4.19,.755,0,.095,2);a.rotation.z=.47,Qt(o,.39,.025,je,-4.39,1.22,.137);let l=Bn("fin",256,256,c=>jw(c,132,122,2.6,ne),{transparent:!0});He(o,.72,.72,l,-4.39,1.235,.153);for(let c of[-1,1]){O(o,1.42,.107,5.83,Le,-.67,-.115,2.9*c,.045).rotation.y=-c*.41,O(o,.7,.11,2.65,Le,-4.61,.32,1.15*c,.049).rotation.y=-c*.39;for(let h=0;h<2;h++){let u=.63-h*.84,f=(1.47+h*1.66)*c;O(o,.53,.55,.096,oe,u-.26,-.37,f),lt(o,.316,1.28,oe,u,-.58,f,.36,18).rotation.z=-$t/2,lt(o,.286,.15,kt,u+.6,-.58,f,.27,16).rotation.z=-$t/2,lt(o,.322,.24,ne,u+.305,-.58,f,.355,18).rotation.z=-$t/2}Ut(o,.12,.085,.13,c===1?ne:Yn,-1.58,-.12,5.58*c)}return qt(o,!1),o}function Zf(r,t,e,n,i=1){let s=rt(r,t,e,n);s.scale.setScalar(i),lt(s,.34,.65,ne,0,.33,0,.51),lt(s,.52,.076,Le,0,.61,0,.5),lt(s,.44,.08,Xf,0,.63,0),lt(s,.119,1.78,Xf,0,1.44,0,.08);let o=On(122);for(let a=0;a<12;a++){let l=ye*a/12,c=1+o()*.8,h=rt(s,0,2.17,0);h.rotation.y=l,h.rotation.x=o()*.32;let u=Kw[a%4];xn(h,[[0,0,0],[.35,c*.42,0],[.85,c*.54,0],[1.3,c*.25,0]],.018,u,9,!1,4);for(let f=0;f<8;f++){let d=(f+1)/9,p=Math.sin(2.67*d)*c*.5,x=.14*Math.sin(d*$t)+.038,g=Ut(h,.137,x*.39,x*1.55,u,1.3*d,p,0,6);g.rotation.z=Math.cos(2.67*d)}}return qt(s),Br(r,1.76*i,1.28*i,t,e+.012,n),s}function ca(r,t,e,n,i,s,o,a){O(r,i,s,o,a,t,e+s/2,n,.081);for(let l of[-1,1]){let c=t+l*i*.29;O(r,i*.086,s+.015,o+.014,Xf,c,e+s/2,n,.027),O(r,.083,.084,.019,Vt,c,e+s*.65,n+o/2+.016,.009),O(r,.043,.096,o*.9,kt,c,e,n)}xn(r,[[t-.14,e+s,n],[t-.12,e+s+.102,n],[t+.12,e+s+.102,n],[t+.14,e+s,n]],.026,kt,8)}function Qw(r,t,e,n,i=4,s=ne){let o=rt(r,t,e,n);for(let a=0;a<i;a++)O(o,.87,.121,.81,s,a,.54,0,.06),O(o,.879,.92,.152,s,a,1.01,-.377,.075).rotation.x=-.184,O(o,.041,.054,.72,oe,a+.47,.756,0),O(o,.036,.3,.06,oe,a+.47,.593,-.279),(a%3===0||a===i-1)&&(O(o,.12,.48,.119,oe,a,.243,0),O(o,.13,.078,.8,oe,a,.039,0));O(o,i,.137,.173,kt,(i-1)*.5,.414,0),qt(o),Br(r,i+1,1.96,t+(i-1)/2,e+.012,n)}function t2(r){let t=new Ct.Mesh(new Ct.SphereGeometry(222,40,24),new Ct.ShaderMaterial({side:Ct.BackSide,depthWrite:!1,fog:!1,uniforms:{zenith:{value:new Ct.Color("#167caf")},horizon:{value:new Ct.Color("#bce4e5")},haze:{value:new Ct.Color("#ffe4ba")},sunset:{value:0}},vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
    uniform vec3 zenith;
    uniform vec3 horizon;
    uniform vec3 haze;
    uniform float sunset;
    varying vec3 ray;
    void main() {
      vec3 n=normalize(ray);
      float f=smoothstep(-.38,.24,n.y);
      vec3 col=mix(haze,horizon,smoothstep(-.48,-.13,n.y));
      col=mix(col,zenith,f*.89);
      vec3 sun=normalize(vec3(.31,.025,-1.));
      col+=sunset*(vec3(2.65,1.26,.48)*pow(max(dot(n,sun),0.),88.)+vec3(2.,1.6,.87)*smoothstep(.9981,.9989,dot(n,sun)));
      float glow=pow(max(dot(n,normalize(vec3(-.68,.39,-.73))),0.),13.);
      gl_FragColor=vec4(col+vec3(.64,.69,.38)*glow,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return r.add(t),t.renderOrder=-100,t}function qf(r,t,e,n){let i=rt(r,t,-.34,e);lt(i,2.66,n,la,0,n/2,0,1.18,20);for(let s=0;s<7;s++)Ve(i,[-.6+.2*s,0,2.68],[-.49+.17*s,n,1.18],.035,Xf);lt(i,2.32,1.8,Ws,0,n,0,4.56),lt(i,4.69,.47,ne,0,n+.96,0),lt(i,4.3,1.94,M_,0,n+2.1,0,4.95,32);for(let s=0;s<24;s++){let o=ye*s/24;Ve(i,[Math.sin(o)*4.29,n+1,Math.cos(o)*4.29],[Math.sin(o)*4.96,n+3.1,Math.cos(o)*4.96],.06,Le)}lt(i,5.42,.26,Ws,0,n+3.21,0),lt(i,4.1,.49,la,0,n+3.49,0,2.7);for(let s=-1;s<=1;s++)lt(i,.075,3+(s===0?2:0),ne,s*1.28,n+4.93,0),Ut(i,.18,.19,.18,ne,s*1.28,n+6.43+(s===0?1:0),0);return qt(i,!1)}function e2(r,t,e){let n=rt(r,0,e,0),i=On(27),s=Di(1024,1024,(c,h,u)=>{c.fillStyle="#f1c794",c.fillRect(0,0,h,u);for(let f=0;f<5e3;f++)c.globalAlpha=.1+i()*.32,c.fillStyle=["#fffbce","#bd805e","#837974","#fff5c3"][f%4],c.beginPath(),c.ellipse(i()*h,i()*u,i()*5,i()*3,i()*ye,0,ye),c.fill();c.globalAlpha=1;for(let f=0;f<4;f++)c.fillStyle="#996841",c.fillRect(256*f,0,2,u),c.fillRect(0,256*f,h,2),c.fillStyle="#ffebbd",c.fillRect(256*f+2,0,2,u),c.fillRect(0,256*f+2,h,2)},{tile:!0});s.repeat.set(9,7);let o=Ur.clone();o.repeat.set(46,36);let a=Fe("#fff7ed",.25,.12,{map:s,normalMap:o,normalScale:new Ct.Vector2(.16,.16),roughnessMap:o,transparent:!0,opacity:t?.616:1,depthWrite:!0});He(n,72,56,a,0,0,12).rotation.x=-$t/2,n.userData.reflections=c=>{if(a.opacity=c?.616:1,n.userData.mirror){n.userData.mirror.visible=c;return}if(!c)return;let h=new $c(new Ct.PlaneGeometry(72,56),{textureWidth:768,textureHeight:396,color:15458759,clipBias:4e-4});h.position.set(0,-.017,12),h.rotation.x=-$t/2,h.onBeforeRender=(u=>function(...f){a.visible=!1;try{u.apply(this,f)}finally{a.visible=!0}})(h.onBeforeRender),n.add(h),n.userData.mirror=h},n.userData.reflections(t);let l=rt(n);for(let c of[-1,1]){let h=c>0?1.46:-1.52;for(let u=0;u<2;u++)O(l,45,.008,.065,u?Ie:ne,0,.006,h+.126*u)}for(let c=-8;c<9;c++)for(let h=0;h<2;h++)O(l,.273,.011,.062,kt,c*2.4,.014,1.905+h*.17).rotation.y=h?.65:-.65;return qt(l,!1),n}function mi(r,t,e,n,i,s,o=4.9,a=kt){let l=rt(r,t,e,n);for(let c of[-1,1])lt(l,.029,4,oe,c*o*.361,2.13,0);return O(l,o+.12,1.17,.19,kt,0,0,0,.061),O(l,o+.047,1.092,.195,Vt),fi(l,i,o-1.07,1,-.525,0,.105,a,je,.69),fi(l,s,1.07,1,o/2-.535,0,.108,Ie,kt,.82),qt(l,!1)}var Yf=class{constructor(t,e){this.sky=t2(t),this.slices=[],this.crossings=[],this.t=0,this.lobby=e2(t,e,0);let n=rt(t);this.slices.push([n,4,14]),O(n,160,.24,56,"#b78c72",0,-.59,-26);for(let c=-8;c<=8;c++){let h=c*3.77;O(n,.126,15,.219,Zw,h,7.45,-6.92),O(n,.038,15,.243,O0,h-.059,7.45,-6.92),c%3===0&&(lt(n,.244,12,Ws,h,6,-6.51,.325),lt(n,.325,1.8,Ws,h,11.85,-6.51,1.11),lt(n,.323,.27,Vt,h,.135,-6.51));for(let u=0;u<2;u++)O(n,3.77,.055,.073,O0,h+1.89,2.1+u*5.4,-6.97)}for(let c=-40;c<42;c+=6.2){O(n,6.08,3.8,3,Jw,c,1.91,-27.2);for(let h=-3;h<=3;h++)O(n,.077,4,.14,O0,c+.85*h,2,-25.66);lt(n,.228,3.55,Ws,c,1.72,-23.7,.3),lt(n,.303,1.13,Ws,c,3.51,-23.7,2.06),O(n,6.26,.362,6.73,Ws,c,4.1,-25.07,.17),O(n,6.25,.135,.2,ne,c,4.2,-21.69)}qf(n,7.76,-33,11),qf(n,-28,-46,15);let i=xs(n,12.27,2.33,-15,1.63,1);i.rotation.y=-.26;let s=rt(n);for(let c=0;c<13;c++){let h=c*1.26-8;lt(s,.062,.96,Vt,h,.53,-4.81),lt(s,.201,.092,oe,h,.053,-4.81),Ut(s,.103,.119,.103,Vt,h,1.02,-4.81),c>0&&xn(s,[[h-1.25,.96,-4.81],[h-.625,.76,-4.81],[h,.96,-4.81]],.03,ne,9)}qt(s);for(let c=-3;c<=3;c++){let h=c*8.4;c!==0&&Zf(n,h-1.31,0,-4.01,c%2?1.15:.85),Qw(n,h-.31,0,-5.77,5,c%2?ne:Yn)}let o=rt(n,-10.85,0,-3.27);O(o,3.73,1.27,1.27,Yn,0,.66,0,.109),O(o,4,.142,1.46,la,0,1.352,0,.067),fi(o,"ENCORE  AIR",2.77,.62,0,.74,.65,kt,Ie,.77);for(let c=0;c<2;c++)O(o,.71,.59,.24,kt,c*1.58-.81,1.69,-.11,.08),O(o,.85,.052,.41,la,c*1.58-.81,1.454,.279,.024);qt(o),mi(n,-8.53,4.26,-3.94,"CHECK-IN","01",5.55),mi(n,11.76,4.8,-5.26,"BAG DROP","02",5.38);let a=rt(t);this.slices.push([a,13,12]);for(let c=0;c<10;c++)O(a,46,.18,.44,c%3?Ws:$w,0,12.16,-6-c*1.2);O(a,55,.56,8,la,0,11.57,-9),O(a,56,.28,.32,ne,0,11.31,-4.94),qt(a,!1),this.fly=xs(t,0,5,-41,1.15,1),this.fly.rotation.z=.15;let l=On(621);for(let c=0;c<5;c++){let h=rt(t);this.slices.push([h,6+c*34,48]);for(let u=0;u<7;u++){let f=(l()-.5)*176,d=l()*39+34*c-9,p=-42-l()*39;for(let x=0;x<5;x++)Ut(h,l()*6+3,l()*2.9+.7,4,"#fff5e7",f+x*4,d+(l()-.5)*2,p,9)}qt(h,!1)}}update(t,e,n){this.sky.position.copy(e.position),this.lobby.visible=n<(e.aspect<.91?16:10.4);for(let[i,s,o]of this.slices)i.visible=Math.abs(s-n)<o;this.fly.position.x=(t*4.83+31)%128-64,this.fly.position.y=8+Math.floor((t*4.83+31)/128)%5*26+this.fly.position.x*.14}};var n2="#ce3f26",i2="#161d27",S_="#ff917c",Jf=Bn("checked webbing",96,384,(r,t,e)=>{r.fillStyle="#fff3c9",r.fillRect(0,0,t,e),r.fillStyle="#182132";for(let n=0;n<8;n++)r.fillRect(n%2*48,n*48,48,48);r.strokeStyle="rgba(125,75,22,.52)",r.lineWidth=3,r.setLineDash([6,4]),r.strokeRect(4,0,t-8,e)}),z0=Jf.clone();z0.map=Jf.map.clone();z0.map.repeat.y=.393;var s2=Bn("tag",184,304,(r,t,e)=>{r.fillStyle="#ffbe2d",r.fillRect(0,0,t,e),r.fillStyle="#bc482a";for(let n=0;n<2;n++)r.beginPath(),r.moveTo(0,236+32*n),r.lineTo(t,192+32*n),r.lineTo(t,214+32*n),r.lineTo(0,258+32*n),r.fill();_n(r,"EA",t/2,84,80,kt,t*.9,"italic 900"),_n(r,"001",t/2,163,88,kt,t*.9)});function k0(r){return Bn("case sticker "+r,256,196,(t,e,n)=>{let i=[ne,Hs,"#f09937","#104164","#49b49e","#df5c4f","#674384",ne];if(t.fillStyle="#fff0bd",r%2?t.roundRect(3,3,e-6,n-6,25):t.ellipse(e/2,n/2,e*.49,n*.48,0,0,ye),t.fill(),t.save(),t.clip(),t.translate(128,98),t.scale(.91,.89),t.translate(-128,-98),t.fillStyle=i[r%8],t.fill(),t.beginPath(),r%2?t.roundRect(3,3,e-6,n-6,25):t.ellipse(e/2,n/2,e*.49,n*.48,0,0,ye),t.fill(),t.clip(),r%3===0){t.fillStyle=Ie,t.beginPath(),t.arc(140,82,57,0,ye),t.fill(),t.fillStyle=kt,t.fillRect(0,124,e,70);for(let s=0;s<3;s++)t.beginPath(),t.moveTo(0+s*100,132),t.lineTo(65+s*92,63-s*8),t.lineTo(117+s*92,133),t.fill();_n(t,["PORTO","EA","NICE","OSLO","RIO","LAX","PIP","YOU"][r],128,148,42,je,190)}else if(r%3===1)t.translate(128,98),t.rotate(-.25),_n(t,"EA",0,-1,144,"#fff1bf",186,"italic 900"),t.fillStyle=ne,t.fillRect(-94,54,196,12);else{t.strokeStyle=je,t.lineWidth=8;for(let s=0;s<3;s++)t.beginPath(),t.ellipse(128,98,86-s*28,75,0,0,ye),t.stroke();t.beginPath(),t.ellipse(128,98,86,27,0,0,ye),t.stroke()}t.restore()},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}function r2(r,t,e){O(r,.133,.176,.032,Vt,t,e,.461,.022),O(r,.086,.11,.026,ms,t,e,.482,.011),O(r,.066,.081,.024,Vt,t,e+.015,.5,.012),Qt(r,.012,.006,kt,t,e-.026,.515),O(r,.134,.02,.023,Vt,t,e+.063,.503,.006);for(let n of[-1,1])Qt(r,.009,.01,Le,t+n*.049,e-.061,.486)}function b_(r,t,e,n,i=0){O(r,.153,n-.003,.914,Or,t,e,i,.024),He(r,.127,n-.004,i?z0:Jf,t,e,i+.46);let s=He(r,.127,.894,Jf,t,e+n*.5+.002,i);s.rotation.x=-$t/2}function o2(r){let t=rt(r);O(t,1.72,.557,.895,F0,0,-.085,0,.105,3);for(let o of[-.328,.168])O(t,1.726,.035,.903,Le,0,o,0,.017);O(t,1.687,.04,.878,ms,0,.19,0,.019),O(t,1.63,.11,.83,"#f48417",0,.205,0,.049);for(let o=0;o<14;o++)Ut(t,.08,.047,.067,o%2?"#ff9411":"#ffae23",-.731+o*.112,.219,.363);for(let o of[-1,1]){let a=o*.486;b_(t,a,-.081,.546),O(t,.15,.05,.675,ms,a,-.36,0,.024),O(t,.153,.088,.133,Vt,o*.777,-.292,.391,.043),O(t,.068,.164,.091,Vt,o*.817,-.241,.406,.03),Qt(t,.015,.012,ms,o*.808,-.219,.452),Qt(t,.014,.012,ms,o*.746,-.289,.46),Qt(t,.032,.014,Vt,o*.8,-.25,.442);let l=o*.263;O(t,.129,.09,.04,Vt,l,.038,.466,.024),Qt(t,.029,.045,ms,l,.035,.492),r2(t,o*.362,.154);for(let c=0;c<2;c++)Qt(t,.012,.009,Vt,l+o*(-.047+.094*c),.045,.49)}let e=[[-.261,.047,.5],[-.254,-.042,.573],[-.22,-.082,.617],[0,-.089,.645],[.22,-.082,.617],[.254,-.042,.573],[.261,.047,.5]];xn(t,e,.041,Or,24,!1,10);let n=new Ct.CatmullRomCurve3(e.map(([o,a,l])=>new Ct.Vector3(o,a+.02,l+.035)));for(let o=0;o<31;o++){let a=n.getPoint(o/31),l=n.getPoint((o+.63)/31);Ve(t,a.toArray(),l.toArray(),.0027,"#ebb45e",.0027,4)}let i=On(228);for(let o=0;o<24;o++){let a=i()*1.39-.695;Math.abs(Math.abs(a)-.49)<.1||(O(t,.009+i()*.04,.004,.003,"#f9de97",a,-.303+i()*.062,.448).rotation.z=i()-.5)}qt(t);let s=rt(r,0,.196,-.392);O(s,1.72,.192,.895,F0,0,.094,.392,.086,3),O(s,1.706,.029,.892,Le,0,.02,.393,.014,2),O(s,1.64,.038,.827,"#ff961e",0,-.003,.393,.018);for(let o=0;o<4;o++)for(let a=0;a<10;a++){let l=-.689+a*.151,c=.099+o*.182;Ut(s,.105,.023,.132,o%2?"#ffac28":"#f99e1e",l,-.028,c,8),Qt(s,.012,.033,Vt,l,-.056,c).rotation.x=0}for(let o=0;o<3;o++)O(s,1.24,.029,.037,"#bd5323",0,-.062,.133+o*.076,.012);for(let o of[-1,1])b_(s,o*.486,.098,.19,.393),O(s,.132,.076,.04,Vt,o*.362,.044,.847,.018),lt(s,.026,.142,Vt,o*.49,.03,0).rotation.z=$t/2;return qt(s),s}function zr(r,t,e,n,i=1){let s=rt(r,t,e,n);s.scale.setScalar(i);let o=rt(s);o.rotation.z=-.075,lt(o,.27,.25,gs,0,.11,0,.3,36),lt(s,.346,.04,gs,0,0,0,.355,40),lt(s,.281,.064,n2,0,.065,0,.29,36),lt(s,.283,.01,Vt,0,.034,0,.284,36),lt(o,.303,.019,i2,0,.229,0,.304,36);for(let a=0;a<5;a++){let l=a*.21-.75;O(o,.018,.006,.006,"#a3744f",.296*Math.sin(l),.218,.296*Math.cos(l)).rotation.y=l}return ui(s,.336,.009,Vt,0,0,0,38).rotation.x=$t/2,O(s,.05,.048,.02,Vt,.152,.061,.245,.004).rotation.z=.15,qt(s)}function a2(r){let t=rt(r,-.153,.49,.094),e=rt(t);Ut(e,.25,.226,.22,pi,0,-.008,0,24),Ut(e,.109,.063,.047,"#552f2b",0,-.142,.177);for(let c of[-1,1]){Ut(e,.104,.071,.083,pi,.072*c,-.086,.157,18),O(e,.038,.062,.025,Le,c*.02,-.123,.223,.007);for(let h=0;h<3;h++){let u=-.06-h*.021;Ve(e,[c*.121,u,.243],[c*(.3+h*.008),u+.04-.044*h,.246],.003,"#7c4425",.001,4)}Ut(e,.024,.061,.013,S_,.17*c,-.067,.143).rotation.z=.32*c}Ut(e,.044,.032,.027,"#e66f5e",0,-.051,.248,16),qt(e);let n=zr(t,0,.133,-.043,.98);n.rotation.set(-.12,.18,.135);let i=[],s=[],o=[];for(let c of[-1,1]){let h=rt(t,c*.118,.296,-.06);Ut(h,.086,.31,.054,pi,0,.264,0,18),Ut(h,.055,.24,.027,S_,0,.284,.037,16),qt(h),i.push(h);let u=rt(t,.108*c,.012,.19);Ut(u,.025,.039,.022,"#201c20",0,0,0),Ut(u,.008,.01,.004,"#fffce7",.006,.012,.02),s.push(u);let f=Ut(t,.066,.016,.023,"#462820",.112*c,.064,.19);o.push(f);let d=rt(t,c*.177,-.14,.272);Ut(d,.066,.046,.081,pi,0,.011,-.029);for(let p=-1;p<=1;p++)Ut(d,.023,.038,.041,pi,p*.034,.001+.003*Math.abs(p),.043-.006*Math.abs(p));qt(d)}let a=On(125),l=rt(t);for(let c=0;c<36;c++){let h=a()*ye;Ut(l,.012,.019,.014,pi,.244*Math.cos(h),.2*Math.sin(h),.007,5).rotation.z=h-$t/2}return qt(l),{head:t,ears:i,eyes:s,brows:o,hat:n}}function l2(r,t,e,n,i=1){let s=rt(r,t,e,n);s.scale.setScalar(i),lt(s,.092,.235,gs,.055,-.016,0,.07).rotation.z=-1.55,lt(s,.115,.083,Le,.184,-.018,0,.104).rotation.z=-1.55,Qt(s,.027,.012,Vt,.18,-.014,.11),Ut(s,.124,.095,.056,pi,.31,-.008,0,16);for(let o=0;o<4;o++){let a=(o-1.5)*.295,l=Ut(s,.109-o*o*.0019,.026,.03,pi,.42-Math.abs(a)*.04,.16*a,.005,14);l.rotation.z=a}return Ut(s,.086,.037,.037,pi,.327,.083,.024).rotation.z=1.04,qt(s)}var B0=class{constructor(t){this.n=22,this.cur=Array.from({length:this.n},()=>new Ct.Vector3),this.old=this.cur.map(o=>o.clone());let e=new Ct.BufferGeometry,n=new Float32Array(this.n*9),i=[],s=[];for(let o=0;o<this.n;o++){let a=o===this.n-2||o===this.n-4;for(let l=0;l<3;l++)if(s.push(1,a?2.65:1,a?2:1),o>0&&l>0){let c=o*3+l;i.push(c-4,c-1,c,c,c-3,c-4)}}e.setAttribute("position",new Ct.BufferAttribute(n,3)),e.setAttribute("color",new Ct.Float32BufferAttribute(s,3)),e.setIndex(i),this.mat=y_.clone(),this.mat.vertexColors=!0,this.o=Ki(t,e,this.mat),this.o.frustumCulled=!1,this.buffer=n,this.tmp=new Ct.Vector3,this.last=0}update(t,e,n,i,s){let o=this.cur[0],a=this.tmp.set(-.66,.206,-.044).applyMatrix4(t.matrixWorld),l=a.distanceToSquared(o)>.6||i>.12||this.last===0;o.copy(a);let c=.083+e.hinge*.022,h=this.n,u=ve(i,.002,.035);for(let f=1;f<h;f++){let d=this.cur[f],p=this.old[f],x=n*4-f*.52;if(l||s)d.copy(o),d.x-=c*f*.88,d.y+=Math.sin(x*.55)*.19+f*.017,p.copy(d);else{let g=Math.pow(.884,u*60)*ve(u/this.last,.3,1.5);a.subVectors(d,p).multiplyScalar(g),p.copy(d),d.add(a),d.x+=(-10-e.vx*1.2+Math.cos(x)*8)*u*u,d.y+=(3+Math.sin(x)*34)*u*u,d.z+=(Math.cos(x*.8)*11-3)*u*u,e.deck>=0&&Math.abs(d.x-o.x)<1.8&&(d.y=Math.max(d.y,e.y-.23))}}this.last=u;for(let f=0;f<6;f++)for(let d=1;d<h;d++){let p=this.cur[d-1],x=this.cur[d];a.subVectors(x,p);let g=a.length()||.01;a.multiplyScalar((g-c)/g*(d===1?1:.5)),d>1&&p.add(a),x.sub(a)}for(let f=0;f<h;f++){let d=this.cur[f],p=n*4-f*.54,x=.078+.045*f/h,g=a.subVectors(this.cur[Math.min(f+1,h-1)],this.cur[Math.max(f-1,0)]).normalize(),m=.26+Math.cos(p*.5)*.66;for(let v=0;v<3;v++){let M=(3*f+v)*3,y=(v-1)*x;this.buffer[M]=d.x+g.y*y,this.buffer[M+1]=d.y-g.x*y*Math.cos(m),this.buffer[M+2]=d.z+y*Math.sin(m)+(v===1?.017:0)}}this.o.geometry.attributes.position.needsUpdate=!0,this.o.geometry.computeVertexNormals()}},Kf=class{constructor(t){this.anchor=rt(t),this.roll=rt(this.anchor),this.shell=rt(this.roll),this.lid=o2(this.shell),this.bunny=a2(this.shell),this.arm=l2(this.shell,.799,.168,.228,1.025),this.ticket=rt(this.shell,-.213,-.047,.647),xn(this.ticket,[[0,.032,-.022],[-.02,.04,.015],[0,-.098,.04],[.032,-.121,.047]],.006,ms,8),O(this.ticket,.137,.243,.012,Ie,.032,-.205,.044,.006),He(this.ticket,.132,.234,s2,.032,-.205,.052),Qt(this.ticket,.017,.01,Vt,.032,-.113,.056),this.stickers=[[-.651,-.035,.216,.17,.18],[.664,-.095,.232,.17,-.21],[.207,-.208,.182,.135,.16],[-.592,-.196,.183,.13,-.1],[.612,.079,.177,.11,.14],[.723,-.218,.172,.112,.22],[.006,-.205,.162,.107,-.31],[.148,.058,.106,.078,.17]].map(([s,o,a,l,c],h)=>{let u=He(this.shell,a,l,k0(h),s,o,.452+h*3e-4);return u.rotation.z=c,u});let e=Bn("priority",320,96,(s,o,a)=>{s.fillStyle="#ffe084",s.fillRect(0,0,o,a),s.fillStyle="#b7351d",s.fillRect(8,8,o-16,a-16),_n(s,"PRIORITY",160,48,71,je,281,"italic 900")});this.priority=He(this.shell,.405,.117,e,-.5,.066,.459),this.priority.rotation.z=.17;let n=rt(this.roll);this.foot=n,O(n,1.38,.056,.734,Vt,.69,0,0,.024),O(n,1.26,.028,.626,ne,.678,.033,0,.013),O(n,.224,.047,.723,gs,1.24,-.036,0,.023),Qt(n,.06,.81,Vt,0,0,0),qt(n),this.spring=rt(this.roll);let i=[];for(let s=0;s<=56;s++)i.push([.067*Math.sin(s*ye/8),s/56,.062*Math.cos(s*ye/8)]);xn(this.spring,i,.018,Vt,86,!1,5),this.scarf=new B0(t),this.clamps=[-1,1].map(s=>{let o=rt(this.roll,.745*s,.08,.29);return O(o,.432,.065,.115,Vt,.207*s,0,0,.029),O(o,.091,.155,.115,Vt,.4*s,-.051,0,.026),Qt(o,.052,.11,ms,0,0,.003),qt(o)}),this.blob=Br(t,2.67,1.45,0,.01,0),this.blob.rotation.order="YXZ",this.earV=0,this.ear=0,this.lastLand=0}update(t,e,n,i=!1){let s=t.s,o=ve(s.impact/18),{head:a,eyes:l,ears:c,brows:h,hat:u}=this.bunny,f=s.show>=3?gn(s.finale/.5):0,d=i?0:Math.sin(n*2.8);ti(this.anchor,s.x,s.y),this.roll.rotation.z=s.angle,this.shell.scale.y=1-s.charge*.104-o*.105,this.shell.scale.x=1+o*.045,this.lid.rotation.x=-.058-.094*s.charge-.54*s.hinge-.29*o-f*.97,this.lid.rotation.z=-s.lean*.031,this.priority.visible=!!s.express,this.stickers.forEach((A,S)=>A.visible=S<2+Math.floor(s.stage/5));let p=Math.cos(s.angle),x=p>0?1:-1,g=gn((Math.abs(p)-.12)/.62);a.scale.setScalar(.01+.99*g),a.position.y=x*(.18+g*(.408+s.charge*.054+s.hinge*.171-o*.08+.011*d+f*.41)),a.rotation.z=(x===1?0:$t)+ve(s.omega*.047,-.21,.21)-.046*d,a.rotation.y=ve(s.vx*.038,-.62,.62)+.12,u.rotation.z=.134+ve(s.omega*.043,-.22,.22);let m=n*1.19%4.7,v=Math.min(.033,e);this.lastLand!==s.landed&&(this.earV+=o*4.6),this.lastLand=s.landed,this.earV+=(-s.vx*.069-this.ear)*v*109-this.earV*v*12,this.ear+=v*this.earV;for(let A=0;A<2;A++){let S=A*2-1;c[A].rotation.z=S*-.265-(i?0:this.ear)+.071*d+s.charge*.17*S,c[A].rotation.x=-.16-.22*A-o*.56+s.charge*.2+ve(-s.vy*.025,-.46,.4),l[A].scale.y=m<.14?Math.max(.05,Math.abs(m-.07)*14):1+o*.42,h[A].rotation.z=(s.vy<-14?-.38:.39+o*.33)*S,this.clamps[A].visible=(s.bite>0||s.grip!==0)&&(s.grip===0||-s.grip===S),this.clamps[A].rotation.z=S*(s.grip===0?-.28:s.grip*.18)}this.arm.scale.setScalar(Math.max(.001,1-f)*.96),this.arm.visible=f<.99,this.arm.rotation.z=.22+.23*d-.06*s.vx+ve(-s.vy*.055,-.75,.9)+f*.56,this.arm.rotation.x=s.omega*.22+d*.24,this.ticket.rotation.z=.18-ve(s.vx*.095,-.8,.8)+Math.sin(n*8)*.075,this.ticket.rotation.x=-.46-.05*Math.abs(s.omega),this.foot.position.set(-.68*s.side,-.318,0),this.foot.rotation.z=s.side*(s.deck<0?-1.09*s.hinge:0),this.foot.scale.x=s.side,this.spring.visible=s.hinge>.06,this.spring.position.set(.11*s.side,-.32-.74*s.hinge,.134),this.spring.scale.y=.079+.74*s.hinge,this.anchor.updateMatrixWorld(!0),this.scarf.update(this.anchor,s,n,e,i);let M=null,y=4;for(let A=0;A<t.count;A++){let S=t.decks[A],_=s.x-S.x;if(Math.abs(_)>S.width/2+.15)continue;let b=s.y-(S.y+S.grade*_);b>=.16&&b<y&&(M=S,y=b)}this.blob.visible=!!M,M&&(ti(this.blob,s.x,s.y-y+.027),this.blob.rotation.z=0,this.blob.material.opacity=ve(1.39-y*.36),this.blob.scale.x=2.36+y*.39)}};var vn="#667b7e",H0="#ae703d",W0="#f5d492",G0="#bed6c9",Xs="#f06543",$f=qn("#86ffff"),c2=Fe("#296078",.24,.24),V0=Fe("#f6e1bf",.32,.13),Qf=[Xs,Yn,"#b57955",Ie,kt,"#973856",je,Hs],jf=[[0,"#218cbd","#bee8e6","#ffddb1","#ffe4be",.017,"#ffe6c3",.85],[9,"#1b87bd","#b8f2ef","#ffc582","#ffdfb3",.018,"#ffe9c2",.9],[16,"#066792","#b8edef","#f1b07e","#fbcf9b",.029,"#ffe5b6",.8],[25,"#2385af","#e4deda","#ffd0a4","#ffe2aa",.024,"#ffdbb2",.72],[33,"#ef8660","#ffdfa6","#ed7631","#ffd6a7",.023,"#ffd19f",.72],[40,"#8666a9","#fe9c69","#a94348","#e8a987",.027,"#ffd3c2",.71],[45,"#01506a","#226977","#102e4c","#244361",.033,"#bcffff",.71],[54,"#07355c","#126f97","#0e4255","#153c5e",.028,"#a6e1ff",.66],[61,"#149abd","#8cdeec","#f3d4a2","#c6eff6",.021,"#ffffef",1],[76,"#177dbe","#80dbea","#eff5e4","#c5efef",.019,"#efefff",.91],[83,"#0d839a","#87c4bc","#ebb97b","#e8b692",.026,"#ffe6bc",.91],[93,"#317aa0","#fdc873","#f49342","#f8bc8a",.026,"#ffc286",.84],[99,"#087aba","#98d9ee","#ffe5c8","#c9edf8",.015,"#f8f1ea",.87],[108,"#2c79ba","#eececb","#ffbc83","#e9d9c1",.016,"#ffddad",.86],[117,"#64478f","#feb480","#f06e48","#efa979",.019,"#ffb28c",.77],[126,"#76447e","#ffae6f","#da516e","#ffad6b",.019,"#ffc493",.86],[130,"#3e8dbc","#ffd593","#fff1bf","#fff0ca",.02,"#ffe3be",.92]].map(r=>r.map(t=>typeof t=="string"?new Ct.Color(t):t));function w_(r,t,e,n,i,s,o,a,l,c,h=36){let u=new Ct.Shape;u.absarc(0,0,i+s*.5,a,l,!1);let f=i-s*.5;u.lineTo(f*Math.cos(l),f*Math.sin(l)),u.absarc(0,0,f,l,a,!0),u.closePath();let d=new Ct.ExtrudeGeometry(u,{depth:o,bevelEnabled:!1,curveSegments:h}),p=Ki(r,d,c,t,e-o/2,n);return p.rotation.x=-$t/2,p}function A_(r,t,e,n,i=3.3,s=.22){O(r,i,.144,s,vn,t,e,n),O(r,i-.17,.076,s+.024,di,t,e-.053,n)}function T_(r,t,e,n,i,s){let o=rt(r,t,e,n);Qt(o,i,.24,s),Qt(o,.912*i,.26,Le);for(let a=0;a<12;a++){let l=rt(o);l.rotation.z=a*$t/6,O(l,i*.036,i*(a%3?.122:.214),.052,kt,0,i*.73,.143)}for(let[a,l,c]of[[-$t*.58,.51,kt],[$t*.23,.748,ne]]){let h=rt(o);h.rotation.z=a,O(h,i*.07,i*l,.065,c,0,i*l*.44,.181)}return Qt(o,.082*i,.054,Vt,0,0,.23),qt(o,!1)}function h2(r,t,e,n,i,s,o,a){let l=rt(r,e,n,i);l.rotation.z=s,O(l,t,.62,2.73,o,0,0,0,.125),O(l,t,.214,2.47,vn,0,.34,0),O(l,t,.058,2.78,di,0,-.114,0);for(let c=-t/2;c<t/2;c+=2.3)O(l,.067,1.55,.067,oe,c,.88,1.32),O(l,.239,.23,.143,kt,c,-.045,1.34);return O(l,t,.057,.076,oe,0,1.59,1.32),O(l,t,.078,.116,oe,0,1.02,1.32),a.push({root:l,width:t,items:[]}),l}function u2(r,t){let e=rt(r);for(let i=-6;i<=6;i++){let s=5.12*i;O(e,5.03,17,.32,c2,s,6.4,-19.4),O(e,.108,17,.5,vn,s,6.4,-19.1);for(let o=0;o<6;o++)O(e,5.02,.083,.14,G0,s,.04+o*2.63,-19.05);O(e,.156,16,.21,vn,s,6,-12);for(let o=0;o<3;o++){let a=o*6-1;Ve(e,[s,a,-12],[s+5.12,a+5.8,-12],.127,Le),Ve(e,[s,a+5.8,-12],[s+5.12,a,-12],.075,G0)}lt(e,.106,14,oe,s,6.62,-9.06),lt(e,.083,14,Ie,s+.18,6.62,-9.21),lt(e,.233,2.52,oe,s,-.33,-9.11),i%2===0&&A_(e,s,12.6,-8,4.89)}for(let i=0;i<3;i++)O(e,52,.566,5.12,Le,0,i*7.42-1.06,-12),O(e,52,.26,.172,Xs,0,i*7.42-.944,-9.36);qt(e,!1);let n=[];for(let[i,s,o,a,l,c]of[[45,-6,1.82,-7.52,.21,Xs],[42,5,6.5,-10.51,-.19,Yn],[38,-9,10.09,-7.2,.08,Ie]]){let h=h2(r,i,s,o,a,l,c,n);qt(h,!1);let u=n.at(-1);for(let f=0;f<10;f++){let d=rt(h);ca(d,0,0,0,1.16+f%3*.173,.82-f%2*.18,.76,Qf[f%8]),qt(d,!1),u.items.push(d)}}mi(r,-8.86,3.48,-4.18,"THE SORT","02",5.752),mi(r,10.2,10.24,-5.21,"TRANSFER","B",5.642),t.push(i=>{n.forEach(({width:s,items:o},a)=>o.forEach((l,c)=>{let h=((i*(a===1?-.054:.044)+c/o.length)%1+1)%1;l.position.set((h-.5)*s,.474,.227)}))})}function f2(r,t,e,n,i,s){let o=rt(r,t,e,n);o.rotation.z=.338,o.scale.setScalar(i),lt(o,.039,2.37,H0,0,.112,0),lt(o,.125,1.83,s,0,0,0,.308,10),xn(o,[[0,1.021,0],[0,1.421,0],[.236,1.524,0],[.372,1.38,0],[.332,1.228,0]],.056,Or),lt(o,.195,.148,W0,0,-.15,0)}function d2(r,t,e,n){let i=rt(r,t,e,n);for(let s of[-1,1]){ui(i,.707,.061,Kc,s*1.097,0,0),ui(i,.654,.025,oe,s*1.097,0,0);for(let o=0;o<7;o++)O(i,.012,1.296,.012,oe,s*1.097,0,0).rotation.z=o*$t/7;Qt(i,.085,.079,oe,s*1.097,0,.016)}xn(i,[[-1.1,0,.1],[-.45,.895,.1],[.755,.95,.1],[1.1,0,.1]],.062,Xs),Ve(i,[-1.1,0,.076],[0,0,.08],.065,Xs),Ve(i,[0,0,.08],[-.54,1.24,.08],.053,Xs),Ve(i,[0,0,.08],[.75,.932,.08],.048,Xs),O(i,.56,.109,.21,Or,-.58,1.29,.08,.043),xn(i,[[.796,.942,0],[.57,1.286,0],[.96,1.34,0],[.91,1.19,0]],.05,oe)}function p2(r,t,e,n){let i=rt(r,t,e,n);i.rotation.y=-.26,O(i,3.38,2.472,1.188,kt,0,1.234,0,.091),O(i,3.452,.131,1.231,gs,0,2.343,0,.056),O(i,2.877,.866,.143,Or,0,1.786,.567,.067);for(let s of[-1,1])O(i,.23,1.623,.651,kt,1.541*s,.811,.725,.076),O(i,.26,.171,.68,Vt,1.541*s,.1,.726,.054);for(let s=0;s<28;s++)O(i,.099,.134,.49,je,(s-13.5)*.101,1.256,.77),[2,6].includes(s%7)||O(i,.06,.115,.253,kt,(s-13)*.101,1.359,.728);fi(i,"EBONY & SONS",1.367,.279,0,1.75,.654,kt,Ie,.811)}function m2(r){let t=rt(r),e=On(365);O(t,61,17.1,.5,"#894027",0,6.4,-13.06);for(let i=-5;i<=5;i++){let s=i*5.197;O(t,.231,16.85,.584,H0,s-2.51,6.4,-9.908);for(let o=0;o<5;o++){let a=-1.843+o*3.18;O(t,5.21,.197,3.098,"#8e5530",s,a,-11.27),O(t,5.19,.077,.15,Vt,s,a+.058,-9.69);let l=(i*4+o+37)%7,c=rt(t,s,a+.128,-10.834);if(l===0)d2(c,0,.81,0);else if(l===1){O(c,2.1,1.309,1.12,"#215e6d",.11,.56,0,.178);for(let h=0;h<3;h++)f2(c,h*.63-.652,1.362,0,.943,Qf[3+h])}else if(l===2){let h=zr(c,.16,.091,.12,4.92);h.rotation.z=.163;for(let u=0;u<2;u++)Ut(c,.285,.855,.178,je,.25+u*.42,1.688,.44).rotation.z=-u*.27}else if(l===3)p2(c,.12,.016,0);else for(let h=0;h<6;h++){let u=rt(c,(h%3-1)*1.409,.099+Math.floor(h/3)*1.083,0);u.rotation.z=e()*.197-.092,ca(u,0,0,.066,1.327,.965,.862,Qf[Math.floor(e()*8)])}}}qt(t,!1);let n=rt(r);for(let i of[-1,1]){let s=i*8.1;O(n,5.2,16,.8,"#ae653a",s,6.84,-7.01),O(n,4.91,15.87,.213,"#d48344",s,6.84,-6.48);for(let o=-.28;o<15;o+=1.572)for(let a of[-1,1])O(n,2.237,1.41,.356,"#ac5c2d",s+a*1.17,o,-6.27,.056),O(n,.705,.36,.064,Vt,s+a*1.17,o+.232,-6.05,.033),O(n,.564,.224,.044,W0,s+a*1.17,o+.232,-5.996),O(n,.595,.077,.154,kt,s+a*1.17,o-.211,-5.974,.038)}qt(n,!1),T_(r,-.4,6.39,-5.433,2.681,Vt),mi(r,7.5,2.741,-5.48,"LOST PROPERTY","03",6.632),mi(r,-8.16,11.68,-5.48,"FOUND AGAIN","?",5.462)}function g2(r){return Bn("xray-"+r,768,480,(t,e,n)=>{t.fillStyle="#07364b",t.fillRect(0,0,e,n),t.strokeStyle="#206981",t.lineWidth=2;for(let o=0;o<e;o+=48)t.beginPath(),t.moveTo(o,0),t.lineTo(o,n),t.stroke();for(let o=0;o<n;o+=48)t.beginPath(),t.moveTo(0,o),t.lineTo(e,o),t.stroke();t.fillStyle="#71e4dc",t.fillRect(0,0,e,61),_n(t,["SCAN  /  087","SCAN  /  089","SCAN  /  088"][r],144,27,43,kt,247),_n(t,["RABBIT","A WHOLE PIANO","EXTRA HAND"][r],728,27,41,kt,380,"900","right"),t.shadowColor="#3efffe",t.shadowBlur=22,t.lineJoin="round",t.lineCap="round",t.strokeStyle="#92fff3",t.lineWidth=11;let i=(o,a,l,c)=>{t.beginPath(),t.moveTo(o,a),t.lineTo(l,c),t.stroke()},s=(o,a,l,c,h=0)=>{t.beginPath(),t.ellipse(o,a,l,c,h,0,ye),t.stroke()};if(t.save(),t.translate(e/2,n*.57),t.rotate(-.12),t.beginPath(),t.roundRect(-292,-147,584,294,38),t.stroke(),t.strokeStyle="#f0ca51",r===0){s(-17,41,99,73);for(let o of[-1,1]){s(-9+o*61,-77,22,72,o*.32),s(-15+o*38,36,6,8);for(let a=0;a<3;a++)i(o*52,60+a*6,o*125,48+a*22)}i(-22,66,-6,66),i(-16,66,-19,83),s(-216,-4,25,73,.29),s(196,24,25,76,-.38)}else if(r===1){t.strokeRect(-184,-109,368,207);for(let o=-5;o<6;o++)i(o*32,21,o*32,92);i(-188,20,188,20),s(0,-53,65,21)}else{for(let o=0;o<5;o++){let a=(o-2)*42;i(a*.49,73,a,-18+Math.abs(o-2)*8),i(a,-31+Math.abs(o-2)*8,a*1.33,-93+Math.abs(o-2)*12),s(a*1.34,-102+Math.abs(o-2)*12,7,7)}i(-42,86,42,86),i(-29,96,-29,119),i(24,96,24,119)}t.restore(),t.shadowBlur=0,t.fillStyle="#081d3055";for(let o=0;o<n;o+=5)t.fillRect(0,o,e,2)},{lit:!1})}function x2(r,t){let e=rt(r);O(e,59,16,.55,"#152d49",0,6.44,-12.1);for(let i=-5;i<=5;i++){let s=i*5.33;O(e,5.17,16,.274,"#234258",s,6.5,-11.74),O(e,.317,16,.791,"#162d40",s-2.635,6.5,-11.45);for(let o=0;o<3;o++){let a=-.74+5.12*o;O(e,4.6,4.384,.253,"#0f3043",s,a+1.29,-11.413,.107);for(let l=-5;l<=5;l++)O(e,4.3,.072,.124,"#204959",s,a+1.24+l*.32,-11.246);A_(e,s,a+3.57,-10.715,4.36)}for(let o=0;o<3;o++)lt(e,.115,16,o===0?ne:vn,s+2.16-o*.29,6.43,-10.56)}let n=[];for(let[i,s,o]of[[-10.61,2.668,0],[-1.145,6,2],[8.59,9.839,1],[-11.37,11.63,1],[9.82,1,2]]){let a=rt(r,i,s,-7.37);O(a,7.671,5.275,1.581,"#13263c",0,0,0,.388,2),O(a,7.28,4.977,.321,"#39627a",0,.11,.71,.155),He(a,6.945,4.34,g2(o),0,.23,.89);for(let c=0;c<3;c++)Qt(a,.096,.06,c?$f:Ie,2.39+c*.354,-2.191,.88);fi(a,"ENCORE  /  SECURITY",2.95,.33,-1.65,-2.203,.894,kt,"#57ffd7",.97),qt(a,!1);let l=O(a,6.88,.032,.023,$f,0,0,.93);n.push(l)}for(let i=-2;i<3;i++){let s=9.47*i-1.017;O(e,5.636,.46,2.11,vn,s,-.479,-6.74,.19);for(let o of[-1,1])O(e,.571,3.11,1.6,"#537d8a",s+o*2.41,1.151,-6.92,.145),O(e,.079,2.812,1.039,$f,s+o*2.047,1.143,-6.743);O(e,5.336,.485,1.442,vn,s,2.791,-6.935,.098);for(let o=-5;o<=5;o++)O(e,.337,2.825,.041,"#143347",s+o*.356,1.212,-6.871).rotation.x=.035*Math.cos(o)}for(let i=0;i<3;i++){let s=3.746+4.92*i;for(let o of[-1,1]){let a=o*15.872;O(e,2.26,.224,5.534,kt,a,s,-8.482),O(e,2.253,.05,.06,$f,a,s,-5.668)}}qt(e,!1),mi(r,-8.65,1.477,-4.86,"SECURITY","04",5.826),t.push(i=>n.forEach((s,o)=>s.position.y=.228+2.094*Math.sin(i*2.46+o)))}function E_(r,t,e,n,i){let s=rt(r,t,e,n);Qt(s,i+.36,.825,"#556875"),Qt(s,i+.181,.98,kt),ui(s,i+.142,.1,Vt,0,0,.517,44),ui(s,i,.11,oe,0,0,.56,44);for(let a=0;a<16;a++)Qt(s,.077,.063,oe,Math.sin(a*$t/8)*(i+.274),Math.cos(a*$t/8)*(i+.274),.43,8);qt(s,!1);let o=rt(s,0,0,.56);for(let a=0;a<8;a++){let l=rt(o);l.rotation.z=a*$t/4;let c=Ut(l,.158*i,.417*i,.089*i,"#9ec5c4",0,i*.565,0,16);c.rotation.y=.532,c.rotation.z=.363}return Qt(o,i*.223,.477,ne,0,0,.164),Qt(o,i*.127,.503,Ie,0,0,.22),qt(o,!1)}function _2(r,t){let e=rt(r);for(let s=-3;s<=3;s++){let o=s*8;O(e,1.104,25,1.245,V0,o,9.12,-14.521,.297);for(let l=0;l<3;l++)O(e,8.821,.533,.661,V0,o+3.456,l*8.813,-14.096,.184),Ve(e,[o,l*8-1.3,-13.85],[o+8,l*8+7.8,-13.85],.183,G0);let a=s%2?6:12;xn(e,[[o-3.1,-2.379,-9.33],[o-3.1,a,-9.33],[o-1.184,a+1.1,-9.33],[o+.1,a+1.8,-9.33],[o+.1,21,-9.33]],.481,s%2?Xs:Hs,32,!1,12);for(let l=0;l<4;l++)lt(e,.555,.191,oe,o-3.1,l*2-1,-9.335),lt(e,.553,.185,oe,o+.1,19-l*1.17,-9.335)}qt(e,!1);let n=[];for(let[s,o,a]of[[8.1,.893,3.4],[-3.124,8.643,4.622],[-12.36,14.1,3.339],[13.925,13,3.838],[.234,17.111,2.85]])n.push(E_(r,s,o,-8.61,a));mi(r,7.21,4.27,-5.714,"AIR MAIL","05",5.05);let i=[];for(let s=0;s<19;s++){let o=rt(r);O(o,.607,.381,.024,Le);for(let a of[-1,1])O(o,.35,.022,.016,H0,a*.139,.07,.025).rotation.z=a*.488;O(o,.078,.078,.012,ne,.212,.113,.035),qt(o,!1),i.push(o)}t.push(s=>{n.forEach((o,a)=>o.rotation.z=s*(a%2?-1.83:2.23)),i.forEach((o,a)=>{let l=(s*.21+a*.14373)%1;o.position.set(Math.cos(a*33.812)*13+Math.sin(s*2+a),l*21-.67,-5.07-Math.cos(a*73.22)),o.rotation.set(.43*s+a,.27*s+a,.334*Math.sin(s*3+a)+a*.826)})})}function v2(r,t){let e=rt(r);for(let o of[-1,1]){let a=o*12.33;lt(e,1.513,20.42,"#55818b",a,6.2,-13.3);for(let l=-1;l<=5;l++)lt(e,1.611,.127,Vt,a,l*2.61,-13.3);lt(e,1.622,2.533,Le,a,13.5,-13.3,5.63)}let n=14.2;lt(e,4.75,21.2,"#d88d5b",.231,6.51,-20.72);for(let o=0;o<28;o++){let a=ye*o/28;lt(e,.094,21.55,Vt,4.87*Math.sin(a),6.404,4.865*Math.cos(a)-20.71)}for(let o=0;o<3;o++){let a=-1.2+o*6.21,l=rt(e,0,a,-20.72);l.rotation.z=o===0?-.09:o===1?.116:-.185;for(let[u,f,d,p,x]of[[n,3.52,.817,0,"#205363"],[n,3.384,.218,.473,Kc],[n+1.7,.254,.279,.45,oe],[n+1.754,.197,.094,-.119,di],[n+1.737,.169,.221,.097,ne]])w_(l,0,p,0,u,f,d,-$t+.007,-.007,x);for(let u=-10;u<=10;u++){let f=u*$t/23,d=n*Math.sin(f),p=n*Math.cos(f);lt(l,.078,1.674,oe,d,1.248,p),u%2===0&&Ve(l,[d,-.335,p],[d*.61,-3.501,p*.61],.173,vn)}w_(l,0,2.104,0,n,.134,.104,-$t+.01,-.01,Vt);let c=rt(r,0,a,-20.72);c.rotation.z=l.rotation.z;let h=rt(c);for(let u=0;u<22;u++){let f=rt(h);f.rotation.y=u*ye/22,ca(f,0,.638,n+.651,1.548,.871,.956,Qf[(u+o)%8])}qt(h,!1),t.push(u=>h.rotation.y=(o%2?-.128:.145)*u)}qt(e,!1),mi(r,-7.04,3.428,-4.67,"CAROUSEL","06",5.756);let i=rt(r,8.197,6.992,-6.335);Qt(i,1.703,.387,ne);let s=Bn("car6",480,480,o=>{o.fillStyle=kt,o.beginPath(),o.arc(240,240,230,0,ye),o.fill(),_n(o,"6",240,232,461,Ie,391)},{transparent:!0});He(i,3.329,3.329,s,0,0,.216);for(let o=0;o<18;o++)Qt(i,.073,.105,di,Math.sin(o*$t/9)*1.571,Math.cos(o*$t/9)*1.571,.198);lt(i,.055,7.618,Vt,0,5.307,0),qt(i,!1)}function y2(r,t){let e=rt(r),n=[];for(let c of[-1,1]){let h=c*13.46,u=rt(e,h,0,-9.16);u.rotation.z=c*.14;for(let f of[-1,1])lt(u,.193,23,vn,f*1.631,6.4,0);for(let f=0;f<7;f++){let d=-4+f*3.014;Ve(u,[f%2===0?-1.628:1.628,d,0],[f%2===0?1.628:-1.628,d+3.014,0],.095,vn),O(u,3.28,.142,.231,ne,0,d,0)}O(u,4.282,1.961,.412,kt,0,16.024,0,.062);for(let f=0;f<10;f++){let d=Qt(u,.31,.111,di,f%5*.821-1.642,15.611+Math.floor(f/5)*.843,.214);n.push(d)}}for(let c=-6;c<7;c++){let h=c*7.33;O(e,7.421,.594,12,Le,h,-.352,-24.517,.206),O(e,7.428,.293,12.113,"#ca5e32",h,-.49,-24.521),O(e,.139,2.1,.163,vn,h,.996,-18.642)}qt(e,!1);let i=qf(r,-24,-32,12.34);i.position.y-=4.17,mi(r,8.96,4.529,-5.61,"FLIGHT DECK","07",6.18);let s=xs(r,1.49,5.092,-16.13,3.026,-1);s.rotation.set(.092,-.172,-.063);let o=xs(r,0,11,-32,1.232);o.rotation.z=.208;let a=rt(r,-12.036,13.01,-6.177),l=E_(a,0,.125,0,2.53);t.push(c=>{s.position.y=5.2+Math.sin(c*.616)*.31,s.position.x=-.391+Math.sin(c*.237)*3.264,s.rotation.z=-.064+.031*Math.sin(c*.611);let h=c*5.9%108-54;o.position.x=h,o.position.y=10+h*.18,l.rotation.z=-c*2.5})}function M2(r,t){let e=rt(r),n=On(451);for(let a=0;a<2;a++)for(let l=-10;l<=10;l++){let c=n()*14+8,h=4.132*l+a,u=-37+a*7,f=rt(e,h,-18.422+c/2,u);O(f,3.4,c,3.421,a?"#433b5d":"#775278");for(let d=0;d<9;d++)for(let p=0;p<3;p++)n()<.41||O(f,.458,.208,.1,n()>.78?di:W0,(p-1)*.872,c/2-.64-d*.831,1.71);n()>.5&&lt(f,.076,n()*4+.83,vn,0,c/2+.358,0)}qt(e,!1);let i=rt(r);for(let a=-4;a<=4;a++){let l=a*7.38,c=rt(i,l,0,-9.78);lt(c,.223,16,V0,0,5.921,0,.285),lt(c,.234,2,Vt,0,5.7,0,.238),xn(c,[[0,8.41,0],[.74,11.27,0],[3.69,12.622,0],[6.64,11.27,0],[7.38,8.41,0]],.18,Le,32);for(let h=0;h<4;h++)O(c,.048,16,.055,vn,h*1.845,5.921,.04),O(c,7.38,.083,.099,vn,3.69,h*4.117-2.131,.063);O(c,7.43,.28,.27,Vt,3.69,13.261,.124);for(let h=0;h<5;h++){let u=(1.1+Math.cos(h*2.83+a*1.4))*.667;lt(c,.023,1.02+u,Vt,.75+h*1.46,12.89-u*.49,.32),Ut(c,.122,.19,.122,di,.75+h*1.46,12.414-u,.32)}}qt(i,!1),T_(r,3.496,8.847,-7.641,2.56,kt),mi(r,-7.36,3.79,-5.361,"LAST CALL","08",5.284);let s=xs(r,0,8.426,-25.67,1.149,-1),o=xs(r,-28,8,-35.92,.804,1);s.rotation.z=-.16,o.rotation.z=.074,t.push(a=>{s.position.x=46-a*3.06%92,s.position.y=6.37-.147*s.position.x,o.position.x=a*1.876%94-47,o.position.y=8.859+.065*o.position.x})}function S2(r,t,e,n){let i=rt(r);for(let s=e;s<=n;s++){let o=t.deck(s,0);if(o.kind===7||o.kind===6||s===39)continue;let a=o.home_y-(o.kind===3?1.887:1.105),l=rt(i);if(ti(l,o.home_x,a,-2.73),s<=2)for(let c of[-1,1]){let h=(o.width*.5-.622)*c,u=a+c*o.width*.5*o.grade;lt(l,.073,u,oe,h,-u*.5,0),lt(l,.149,Math.min(u,1.114),vn,h,-u+Math.min(u,1.114)*.5,0),lt(l,.269,.111,kt,h,-u+.072,0),lt(l,.194,.064,Ie,h,-.106,0)}else{let c=o.x<0?-1:1;for(let h of[-1,1]){let u=(o.width*.5-.761)*h;Ve(l,[u,.045,0],[u+c*.71,.031,-4.92],.093,vn),Ve(l,[u,.045,0],[u+c*.71,-1.074,-4.92],.042,vn)}O(l,o.width+.247,1.1,.139,vn,.721*c,-.467,-4.92)}}qt(i,!1)}var td=class{constructor(t){this.director=t,this.scene=t.scene,this.layers=[[0,13,()=>{}],[13,27,u2],[27,42,m2],[42,58,x2],[58,81,_2],[81,97,v2],[97,116,y2],[116,132,M2]].map(([e,n,i],s)=>({y:e,max:n,build:i,i:s,mounted:!1})),this.mount(this.layers[0]),this.mount(this.layers[1])}mount(t){if(t.mounted)return;let e=rt(this.scene,0,t.y,0);e.visible=!1;let n=[];t.build(e,n);let i=rt(e,0,-t.y,0);S2(i,this.director.sim,Math.max(1,t.i*5),Math.min(38,t.i*5+4)),t.root=e,t.animations=n,t.mounted=!0}update(t,e,n){let{sky:i}=this.director.terminal,s=i.material.uniforms,o=1;for(;o<jf.length-1&&e>jf[o][0];)o++;let a=jf[o-1],l=jf[o],c=gn((e-a[0])/(l[0]-a[0]));for(let[h,u]of[["zenith",1],["horizon",2],["haze",3]])s[h].value.lerpColors(a[u],l[u],c);s.sunset.value=gn((e-109)/10)*(1-gn((e-128)/6)),this.scene.fog.color.lerpColors(a[4],l[4],c),this.scene.fog.density=Fr(a[5],l[5],c)*Math.min(1,9.8/this.director.smooth.h),this.director.key.color.lerpColors(a[6],l[6],c),this.director.skyLight.intensity=Fr(a[7],l[7],c);for(let h of this.layers){let u=Math.max(h.y-e,e-h.max);if(u<20&&!h.mounted&&this.mount(h),!!h.mounted&&(h.root.visible=u<(this.director.portrait?17:13)&&(!n.show||h.i===7),h.root.visible))for(let f of h.animations)f(t)}}};var X0=Fe("#f8aa1f",.29,.4),ed=Fe("#15374a",.46,.18),R_=Fe("#f8e4be",.49,.23),I_=qn("#ffe386");function C_(r,t=!1){let e=Di(96,96,s=>{s.strokeStyle=kt,s.lineWidth=t?23:13,s.fillStyle="#fff6c1",s.beginPath(),s.arc(48,48,35,0,ye),s.stroke(),t?(s.strokeStyle="#ffe35b",s.lineWidth=11,s.stroke()):s.fill()}),n=new Ct.SpriteMaterial({map:e,transparent:!0,depthTest:!0,depthWrite:!0,alphaTest:.28,toneMapped:!1}),i=new Ct.Sprite(n);return i.scale.setScalar(r),i.renderOrder=10,i}var b2=[kt,ne,Yn,"#ac5c39","#00a4be","#ef9f23","#f45f39","#197b9f","#ef563a"],P_=["Hearts","Clubs","Diamonds","Spades"],L_=["\u2665","\u2663","\u2666","\u2660"];function ha(r,t=!1){return Bn("ace"+r+"-"+t,256,368,(e,n,i)=>{e.fillStyle="#fff3d4",e.beginPath(),e.roundRect(1,1,n-2,i-2,18),e.fill();let s=r%2===0?"#ed402a":kt;if(e.strokeStyle=t?ne:s,e.lineWidth=4,e.beginPath(),e.roundRect(10,10,n-20,i-20,12),e.stroke(),t){e.fillStyle=ne,e.fillRect(17,17,n-34,i-34),e.strokeStyle=Ie,e.lineWidth=3;for(let o=15;o<116;o+=13)e.beginPath(),e.arc(n/2,i/2,o,0,ye),e.stroke();_n(e,"EA",n/2,i/2,125,kt,183,"italic 900")}else _n(e,"A",43,52,70,s,62),e.save(),e.translate(n-43,i-52),e.rotate($t),_n(e,"A",0,0,70,s,62),e.restore(),e.font="173px serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle=s,e.fillText(L_[r],n/2,i*.508)},{transparent:!0,side:Ct.DoubleSide,alphaTest:.4})}function w2(r){return Di(512,256,(t,e,n)=>{t.fillStyle="#243846",t.fillRect(0,0,e,n);for(let i=0;i<16;i++)t.fillStyle="#12222c",t.fillRect(i*32,0,3,n),t.fillStyle="#627079",t.fillRect(i*32+3,0,2,n);if(r){t.fillStyle="#eab851";for(let i=0;i<2;i++){t.save(),t.translate(114+i*256,128),t.scale(r,1);for(let s=0;s<2;s++)t.save(),t.translate(3+s*43,0),t.beginPath(),t.moveTo(-50,-78),t.lineTo(-21,-78),t.lineTo(30,0),t.lineTo(-21,78),t.lineTo(-50,78),t.lineTo(1,0),t.closePath(),t.fill(),t.restore();t.restore()}}},{tile:!0})}function A2(r,t,e){let n=t;for(let i of[-1,1]){let s=i*(n/2-.181);Qt(r,.194,1.59,oe,s,-.209,0),Qt(r,.138,.026,kt,s,-.209,.81),Qt(r,.084,.04,X0,s,-.209,.831),Qt(r,.044,.046,ed,s,-.209,.835),O(r,.269,.073,1.653,X0,s+i*.055,-.043,0,.031),O(r,.11,.17,.09,X0,s+i*.116,-.115,.78,.036),O(r,.08,.047,.087,I_,s+i*.05,-.058,.826);for(let o=0;o<3;o++)O(r,.073,.168,.02,ed,s-i*(.257+.132*o),-.194,.811).rotation.z=-.45*i}}function T2(r,t){for(let e of[-1,1]){let n=e*t*.235;lt(r,t*.154,.086,kt,n,-.018,0);for(let i=0;i<3;i++)ui(r,t*(.055+.047*i),.023,oe,n,.031,0).rotation.x=-$t/2;for(let i=0;i<5;i++)O(r,.033,.048,t*.31,oe,n,.025,0).rotation.y=i*$t/5}}function E2(r,t){O(r,t*.91,.27,2.8,Le,0,-.385,-.84,.128),O(r,.76,.63,2.15,oe,0,-.68,-.623,.28),Qt(r,.45,.5,oe,0,-.694,.324,28),Qt(r,.359,.025,kt,0,-.694,.59,28),Qt(r,.085,.026,oe,0,-.694,.61);for(let e=0;e<9;e++)O(r,.044,.66,.021,"#52616a",0,-.694,.605).rotation.z=e*$t/9;O(r,t*.93,.052,.35,ne,0,-.349,.41)}function R2(r,t,e){let n=[ne,"#294c61","#e6b744","#a47383",Yn,"#b15635"];for(let i=0;i<3;i++){let s=rt(r,(i-1)*t/3.35,-1.11,-.182);ca(s,0,0,0,t*.302,.653,.96,n[(i+e)%6])}O(r,t+.06,.11,1.3,Ie,0,-1.164,-.171,.036);for(let i of[-1,1])Qt(r,.131,.154,kt,i*(t/2-.414),-1.281,.323),Qt(r,.073,.16,oe,i*(t/2-.414),-1.281,.334)}var nd=class{constructor(t,e){this.sim=e,this.scene=t,this.models=new Map,this.belts=[-1,0,1].map(w2),this.cardMats=L_.map((s,o)=>ha(o)),this.highlight=rt(t);let n=qn("#ffeb75",{depthTest:!0,depthWrite:!0,transparent:!0});for(let s of[-1,1]){let o=O(this.highlight,.231,.06,.047,n,s*.09,0,.006);o.rotation.z=.62*s,o.renderOrder=8}let i=qn(kt,{depthTest:!0,depthWrite:!0,transparent:!0});for(let s of[-1,1]){let o=O(this.highlight,.289,.109,.056,i,s*.09,0,0);o.rotation.z=.62*s,o.renderOrder=7}this.glow=n,this.dots=[];for(let s=0;s<28;s++){let o=s?this.dots[0].clone():C_(.18);this.scene.add(o),o.renderOrder=8,this.dots.push(o)}this.marker=C_(.67,!0),this.scene.add(this.marker),this.marker.renderOrder=9,this.t=0}create(t,e){let n=rt(this.scene),i=rt(n),s=t.width,o=t.kind,a=b2[o],l=t.travel>0||t.rise>0,c=o===7?R_:ed;O(i,s-.33,.377,1.581,c,0,-.228,0,.065),O(i,s-.39,.196,1.607,a,0,-.201,0,.054),O(i,s-.39,.058,1.646,oe,0,-.357,0,.027),O(i,s-.41,.044,1.605,R_,0,-.071,0,.022),O(i,s-.225,.044,1.465,Kc,0,-.023,0),A2(i,s,o);let h=this.belts[Math.sign(t.belt)+1].clone();h.repeat.x=(s-.39)/2.48;let u=Fe("#ffffff",.58,.09,{map:h});if(He(i,s-.37,1.441,u,0,.003,0).rotation.x=-$t/2,o===3&&R2(i,s,e),o===5&&T2(i,s),o===7&&E2(i,s),o===4){for(let m of[-1,1])O(i,.046,.144,1.28,"#66d1df",m*(s*.5-.18),.05,-.087,.02);O(i,s-.299,.183,.047,oe,0,.065,-.731)}if(o===2)for(let m=0;m<Math.floor(s/.26)-5;m++){let v=-s/2+.739+m*.26;lt(i,.061,1.43,oe,v,-.021,0,.061,10).rotation.x=$t/2}if(o===6&&(lt(i,.65,.29,oe,0,-.467,-.25),lt(i,.59,.28,ne,0,-.65,-.25),lt(i,.445,.179,kt,0,-.805,-.25)),e===39){O(i,s-.05,.07,1.49,"#d24332",0,.028,0,.033);for(let m of[-1,1])O(i,s-.12,.023,.044,Ie,0,.073,.6*m)}if(e!==39){let m=o===3?-1.19:-.38;for(let v of[-1,1]){let M=v*(s/2-.582);O(i,.171,.211,2.74,c,M,m-.08,-1.115,.049),Ve(i,[M,m-.11,-.3],[M,m-.859,-2.34],.062,oe),O(i,.262,1.218,.189,c,M,m-.42,-2.495,.044),Qt(i,.076,.053,Vt,M,m-.16,-.173)}O(i,s-.37,.26,.279,ed,0,m-.7,-2.571,.069)}let f=t.gem?"ACE":o===5?"AIR":String(e).padStart(2,"0");if(O(i,.644,.272,.041,kt,0,-.206,.822,.035),fi(i,f,.55,.246,0,-.2,.85,kt,"#ffebad",.93),t.belt!==0)for(let m of[-1,1])for(let v of[0,1])for(let M of[-1,1])O(i,.103,.029,.037,je,.664*m+.128*v,-.193+M*.027,.819).rotation.z=-.57*M*Math.sign(t.belt);qt(i);let d=null,p=null,x=null;if(l){d=rt(this.scene),ti(d,t.home_x,t.home_y-(o===3?1.96:1.08),-2.72);let m=s+2*t.travel+.615;O(d,m,.232,.327,kt,0,0,0,.095),O(d,m-.162,.094,.035,oe,0,0,.171);for(let v of[-1,1])O(d,.172,.343+t.rise*2,.368,ne,v*(m/2-.12),0,0,.064),Qt(d,.051,.069,di,v*(m/2-.12),0,.177);qt(d,!1)}if(t.gem){p=rt(n,0,1.17,0),He(p,.724,1.04,this.cardMats[Math.log2(t.gem)]),ui(p,.736,.027,Vt,0,0,-.095);for(let m=0;m<8;m++)Ut(p,.044,.044,.04,I_,.736*Math.sin(m*$t/4),.736*Math.cos(m*$t/4),-.07)}if(o===5){x=rt(n),x.userData.streaks=[];for(let v=0;v<15;v++){let M=(v/14-.5)*s*.84,y=qn("#e0ffff",{transparent:!0,opacity:.64,depthWrite:!1}),A=O(x,.028,.445,.024,y,M,.42,-.28+Math.cos(v*1.21)*.4);x.userData.streaks.push(A)}let m=qn(Ie);for(let v of[-1,1])O(x,.42,.055,.042,m,v*.661,-.197,.819);x.userData.lamp=m}let g={g:n,map:h,rail:d,air:x,card:p};return this.models.set(e,g),g}update(t,e,n,i,s=!0){let o=this.sim,a=i?18:13,l=null;for(let h=1;h<o.count;h++){if(Math.abs(o.decks[h].y-e)>a+3){let m=this.models.get(h);m&&(m.g.visible=!1,m.rail&&(m.rail.visible=!1));continue}let u=o.deck(h),{g:f,map:d,air:p,card:x,rail:g}=this.models.get(h)??this.create(u,h);f.visible=Math.abs(u.y-e)<a&&(!n.show||h===39),g&&(g.visible=f.visible),ti(f,u.x,u.y),f.rotation.order="YXZ",f.rotation.z=Math.atan(u.grade),u.belt&&(d.offset.x=-n.t*u.belt/2.48),h===n.target&&(l=u),x&&(x.visible=!(n.stamps&u.gem),x.rotation.y=.62*Math.sin(t*2.14),x.position.y=1.25+.104*Math.sin(t*3.1)),p&&(p.userData.lamp.color.set(u.draft>.68?"#cbff9c":"#f98437"),p.userData.streaks.forEach((m,v)=>{let M=(t*1.57+.142*v)%1;m.position.y=.19+M*(.7+u.draft*4.7),m.scale.y=.128+.57*u.draft,m.material.opacity=Math.sin($t*M)*(.28+.62*u.draft)}))}this.highlight.visible=!!(l&&n.charge===0&&n.deck>=0&&n.show===0&&s),l&&ti(this.highlight,l.x,l.y+.46+Math.sin(t*3.4)*.055,.73);let c=n.charge>0&&n.show===0&&s?o.trace():0;this.marker.visible=!1;for(let h=0;h<this.dots.length;h++){let u=this.dots[h],f=h*3;if(u.visible=h<c&&h>0,!u.visible)continue;let d=o.arc[f],p=o.arc[f+1],x=o.arc[f+2];ti(u,d,p,.67),u.scale.setScalar((i?.265:.172)*(1+.13*Math.sin(h*1.8-t*14))),x>=0&&(this.marker.visible=!0,ti(this.marker,d,p,.64),this.marker.material.color.set(x===n.target?"#caffac":"#ffdda0"))}c||this.glow.color.set("#fffdac")}};function C2(r,t){let e=rt();switch(r){case 1:He(e,.285,.41,ha(t));break;case 2:ui(e,.217,.028,Vt);break;case 3:lt(e,.015,.44,ne,0,-.025,0,.101,10);for(let n=-1;n<=1;n++)Ve(e,[0,.16,0],[.095*n,.346-Math.abs(n)*.038,0],.012,U0,.034);break;case 4:lt(e,.036,.584,gs);for(let n of[-1,1])lt(e,.037,.098,je,0,n*.34);break;case 5:lt(e,.019,.34,U0,0,-.12),Ut(e,.066,.066,.066,Ie,0,.099,.022);for(let n=0;n<6;n++)Ut(e,.074,.074,.035,n%2?ne:"#ff5990",Math.cos(n*ye/6)*.11,.099+Math.sin(n*ye/6)*.11,0);break;case 6:return zr(e,0,-.08,0,.87),e;case 7:{let n=new Ct.PlaneGeometry(.23,.98,1,12),i=n.getAttribute("position");for(let s=0;s<i.count;s++){let o=i.getY(s);i.setX(s,i.getX(s)+.073*Math.sin(o*8)),i.setZ(s,.094*Math.cos(o*13))}n.computeVertexNormals(),e.add(new Ct.Mesh(n,new Ct.MeshStandardMaterial({side:Ct.DoubleSide,color:[Yn,ne,Ie,"#fc6094"][t],roughness:.41})));break}case 8:He(e,.39,.3,k0(t));break;case 9:for(let n=0;n<3;n++)O(e,.044,.34,.04,qn(n===1?je:"#ffcf37")).rotation.z=n*ye/6;break}return qt(e,!1)}var id=class{constructor(t,e){this.sim=e,this.scene=t,this.objects=e.props.map(()=>({shape:null,alive:!1})),this.templates=new Map,this.first=0,this.clear()}clear(){for(let t of this.objects)t.shape&&(t.shape.visible=!1),t.alive=!1;this.last=null,this.first=0}spawn(t){let e=this.sim,n=this.objects;for(let i=0;i<n.length;i++){let s=this.first;if(!e.spill(s,t,i))break;this.first=(s+1)%n.length;let o=n[s],a=e.props[s],l=(s+i+e.s.pops*3+(i>>1))%4,c=a.kind*4+([1,7,8].includes(a.kind)?l:0);o.key!==c&&(o.shape&&this.scene.remove(o.shape),this.templates.has(c)||this.templates.set(c,C2(a.kind,l)),o.key=c,o.shape=this.templates.get(c).clone(),this.scene.add(o.shape)),o.alive=!0,o.shape.visible=!0}}update(t,e){if(t.show||e||t.t<this.last?.t){this.last&&this.clear();return}if(this.last){let n=this.last,i=Math.min(24,Math.round((t.t-n.t)*Qi));if(i>0)for(let s=0;s<this.objects.length;s++)this.objects[s].alive&&this.sim.tumble(s,i);t.pops>n.pops&&this.spawn(0),t.landed>n.landed&&(t.grip?this.spawn(3):(t.drop>2||t.impact>15)&&this.spawn(1)),t.stamps!==n.stamps&&this.spawn(2)}this.last??(this.last={});for(let n of["pops","landed","stamps","t"])this.last[n]=t[n];this.objects.forEach(({shape:n,alive:i},s)=>{if(!i)return;let o=this.sim.props[s];if(o.age>=o.life){n.visible=!1,this.objects[s].alive=!1;return}ti(n,o.x,o.y,o.z),n.rotation.y+=Math.sin(o.angle*.84)*.83,n.rotation.z=o.angle,n.rotation.x=.29*Math.cos(o.angle*1.3),n.scale.setScalar(ve((o.life-o.age)*4.8))})}};var ua="#d8804c",q0="#ef8d61",qs="#442521",fa="#201d35",I2="#333451",P2="#7b3e80",Z0="#ef562b",L2=130.4;function D2(r,t,e,n,i=!1){let s=rt(r,t,e,.029),o=i?ua:Le,a=i?.286:.437;return Ve(s,[0,0,0],[.127*n,-a*.65,.132],.094,i?Z0:fa,.071,14),Ve(s,[.127*n,-a*.65,.132],[.079*n,-a,.308],.076,i?ua:fa,.063,14),Ut(s,.077,.077,.079,i?ua:fa,.127*n,-a*.65,.132),i||(lt(s,.083,.09,Le,.079*n,-a,.288,.076).rotation.x=-.67,Qt(s,.023,.021,Vt,.054*n,-a+.006,.36)),Ut(s,.084,.094,.067,o,.077*n,-a-.041,.354),Ut(s,.031,.075,.035,o,.014*n,-a-.031,.406).rotation.z=-.65*n,qt(s)}function N2(r,t){let e=rt(r,0,t?1.153:1.852,0);t||e.scale.set(.863,1,.877);let n=rt(e);Ut(n,.314,.335,.289,ua,0,0,0,22);for(let s of[-1,1])Ut(n,.061,.073,.051,q0,s*.291,-.013,0),Ut(n,.103,.052,.026,q0,s*.159,-.063,.227,14),Ut(n,.029,.04,.024,"#291c23",s*.114,.018,.275,16),Ut(n,.009,.012,.007,"#fffbde",s*.114+.008,.032,.295),Ut(n,.065,.015,.018,qs,s*.123,.101,.261).rotation.z=s*.184,t?(Ut(n,.123,.194,.132,qs,.291*s,.107,-.046),Ut(n,.162,.225,.144,qs,.369*s,.086,-.172).rotation.z=.5*s,Ut(n,.061,.072,.058,Ie,.304*s,.128,.067)):(Ut(n,.072,.226,.086,qs,.272*s,.153,-.066),Ut(n,.137,.057,.059,qs,s*.1,-.094,.298,16).rotation.z=.152*s,xn(n,[[s*.181,-.084,.275],[s*.255,-.077,.245],[s*.281,-.038,.233]],.02,qs));Ut(n,t?.042:.071,t?.034:.075,t?.036:.069,q0,0,-.036,.297,16),Ut(n,.344,.191,.31,qs,0,.218,-.04,18);for(let s=0;s<6;s++)Ut(n,.091,.104,.084,qs,-.226+s*.084,.192-.013*Math.sin(s),.199,14);let i=t?-.107:-.159;return xn(n,[[-.079,i,.27],[.008,i-.039,.257],[.087,i+.005,.27]],.013,"#701f25",12),qt(n),t||(zr(e,-.02,.33,0,1.14).rotation.z=.097),e}function D_(r,t,e){let n=rt(r,t,0,0),i=rt(n),s=rt(i);for(let c of[-1,1]){let h=(e?.114:.131)*c;lt(s,.083,e?.5:.848,e?ua:fa,h,e?.321:.469,0,e?.09:.13),e&&lt(s,.089,.218,Le,h,.202,0,.091),Ut(s,.115,.083,.206,e?U2:kt,h,.088,.088,15),e||(lt(s,.022,.82,fa,h,.739,-.181,.144,7).rotation.x=-.268)}if(lt(s,e?.365:.257,e?.565:.71,e?Z0:fa,0,e?.669:1.18,0,e?.183:.306,24),lt(s,.124,.198,ua,0,e?.941:1.567,0),e){lt(s,.332,.054,Ie,0,.477,0,.316),lt(s,.274,.063,je,0,.672,0,.254);for(let c=0;c<7;c++)Qt(s,.022,.014,je,.212*Math.sin(c*ye/7),.829,.215*Math.cos(c*ye/7))}else{Ut(s,.18,.392,.077,P2,0,1.191,.216),Ut(s,.137,.147,.06,Le,0,1.46,.223);for(let c of[-1,1])O(s,.095,.424,.076,I2,.142*c,1.359,.237,.03).rotation.z=-c*.287,Ut(s,.104,.069,.053,Z0,.078*c,1.548,.298).rotation.z=-.224*c;Qt(s,.059,.05,ne,0,1.552,.342);for(let c=0;c<3;c++)Qt(s,.022,.04,Vt,0,1.22-c*.113,.293)}qt(s);let o=N2(i,e),a=[-1,1].map(c=>D2(i,c*(e?.193:.264),e?.881:1.434,c,e)),l=Br(n,e?1.08:1.36,.61,0,.099,0,.89);return{root:n,body:i,head:o,arms:a,blob:l}}var U2="#a52c26";function Y0(r,t,e){return Bn("placard"+r,540,268,(n,i,s)=>{n.fillStyle="#f3d192",n.fillRect(0,0,i,s),n.strokeStyle="#b3865f",n.lineWidth=7,n.strokeRect(5,5,i-10,s-10),n.save(),n.translate(272,109),n.rotate(-.05),_n(n,r,0,0,173,e,i*.8),n.restore(),_n(n,t,i/2,s*.848,43,kt,i*.89),n.fillStyle="#ee9e38";for(let a=0;a<4;a++)n.beginPath(),n.arc(45+a%2*450,39+161*Math.floor(a/2),11,0,ye),n.fill();let o=On(72);for(let a=0;a<1324;a++)n.fillStyle="rgba(126,59,17,.09)",n.fillRect(o()*i,o()*s,o()*8,1.5)},{side:Ct.DoubleSide})}function F2(r){let t=On(2114),e=[],n=[ne,Ie,Hs,Yn,je,"#dd4477"];for(let i=0;i<91;i++){let s=O(r,.038+t()*.068,.078+t()*.092,.011,n[i%n.length]);s.castShadow=!1,e.push({o:s,delay:t()*.65,speed:4.5+t()*5.2,drift:t()*6.6-2.3,dist:t()*2-.6,phase:t()*ye})}return e}var sd=class{constructor(t){let e=this.root=rt(t,0,L2,0),n=rt(e),i=rt(n,1.43,0,-3.15);O(i,17,.26,5.42,"#eab275",0,-.141,.057,.067),O(i,17,.102,.12,Ie,0,-.152,2.805);for(let s=-4;s<=4;s++){let o=s*1.52;O(i,.067,6.41,.11,"#4a8992",o,3.024,-1.52),s%2===0&&(lt(i,.137,5.73,Le,o,2.83,-1.142,.24),lt(i,.153,.97,Le,o,5.62,-1.142,.857))}for(let s of[-1,1]){let o=s*3.59;lt(i,.228,5.38,Vt,o,2.62,.95);for(let a=0;a<9;a++){let l=lt(i,.141,5.082,a%2?"#c13a21":"#942e26",o+s*a*.181,2.51,1.08+Math.sin(a*$t)*.08,.128,14);l.rotation.z=s*.104}for(let a=0;a<5;a++)Ut(i,.448,.831,.419,"#b83a1e",o-s*a*.571,4.979+Math.sin(a*.89)*.237,1.13)}O(i,6.943,.819,.244,kt,0,3.57,.882,.09),fi(i,"A R R I V A L S",4.24,.651,-.426,3.57,1.014,kt,je,.95),fi(i,"1A",1.058,.65,2.73,3.57,1.014,Ie,kt,1.01);for(let s=0;s<20;s++)Qt(i,.043,.046,di,s*.309-2.923,3.08,1.054);for(let s of[-1,1]){let o=2.86+s*1.19;lt(n,.045,.956,Vt,o,.506,.596),lt(n,.148,.068,oe,o,.111,.596),Ut(n,.101,.106,.102,Vt,o,1.02,.596)}xn(n,[[1.68,.972,.596],[2.79,.637,.596],[4.03,.972,.596]],.039,"#c83624"),qt(n),this.plane=xs(e,-5.85,1.04,-9.57,1.14,1),this.plane.rotation.y=.13,Zf(e,-1.69,0,-1.53,.8),Zf(e,4.79,0,-1.96,.77),this.pip=D_(e,2.967,!0),this.merlo=D_(e,.971,!1),this.sign=rt(e,2.91,.766,.655),O(this.sign,1.105,.509,.023,"#d8ac67",0,0,0,.01),this.welcome=Y0("DAD!","MY FAVOURITE MAGICIAN",ne),this.please=Y0("PLEASE!","THE MAGIC WORD",Hs),this.again=Y0("AGAIN!","ENCORE  /  ENCORE",ne),this.board=He(this.sign,1.082,.496,this.welcome,0,0,.021),this.cards=[];for(let s=0;s<3;s++){let o=rt(e),a=ha([2,0,3][s]);O(o,.458,.654,.034,Vt,0,0,0,.016),He(o,.445,.641,a,0,0,.022),He(o,.445,.641,ha(0,!0),0,0,-.022).rotation.y=$t,this.cards.push(o)}this.glitter=F2(e),this.root.visible=!1}update(t,e,n){let i=t.show>0;if(this.root.visible=t.y>116,!this.root.visible)return;let s=t.show,o=s>=3?t.finale:0,a=gn((o-.48)/1.22),l=gn((o-4.44)/1.77)-.67*gn((o-8.42)/1.13),c=gn((o-2.38)/.81)-gn((o-3.27)/.87),h=s===2?t.charge:0,u=this.pip,f=this.merlo;f.root.visible=a>0,f.root.position.x=Fr(-.21,1.255,a)+.531*l+.22*gn((o-8.5)/1.27),f.root.position.z=-.044+.23*l,f.body.scale.setScalar(a),f.body.position.y=.077+Math.sin($t*a)*.821,f.body.rotation.y=.08+l*.524,f.body.rotation.x=c*.57,f.body.rotation.z=-l*.186,f.head.rotation.x=l*.31+c*.13,f.head.rotation.y=.066+l*.083,f.arms[0].rotation.z=-1.76+1.35*l,f.arms[1].rotation.z=1.97-.934*l,f.arms[1].rotation.x=-.27+l*.577,u.root.position.x=2.98-.346*l,u.root.position.z=-.21,u.body.position.y=.074+(n?0:Math.abs(Math.sin(e*6.32))*(o>1.7&&o<5?.199:.028)),u.head.rotation.y=-.34-.31*l,u.head.rotation.x=-.068-l*.32,u.head.rotation.z=Math.sin(e*2.7)*.057+h*.161,u.body.rotation.z=l*.115,u.arms[0].rotation.z=-.28-(o>1.44?1.31:.09),u.arms[1].rotation.z=.29+(o>1.44?1.13:.04),u.arms[1].rotation.x=o>1.5?-.54:0,this.sign.rotation.z=.061+.06*Math.sin(e*2.16)+.088*h,this.sign.position.y=.766+.097*h-.182*l,this.board.material=i?o>8.83?this.again:o>0||h>.24?this.please:this.welcome:this.please,this.sign.visible=i;let d=s===2;for(let p=0;p<3;p++){let x=this.cards[p],g=p-1===t.card;if(x.visible=d||s>=3&&g,!x.visible)continue;let m=gn((o-.1)/1.61),v=p-1,M=Fr(.974,3.574,m)+Math.sin($t*m)*.66;x.position.set(d?.957+v*.597:M,(d?1.51+(g?.273:0):1.783+Math.sin($t*m)*1.17-.317*m)+Math.sin(e*3+p)*.043,.64),x.rotation.z=d?-v*.214:.29*(1-m)-.28*m,x.rotation.y=n?0:m*ye*2,x.scale.setScalar((d?gn(t.finale*3):1)*(g?1.184-.46*m:.833))}for(let{o:p,delay:x,speed:g,drift:m,dist:v,phase:M}of this.glitter){let y=o-x-.4,A=.78+y*g-y*y*3.9;p.visible=i&&!n&&y>0&&A>.11,p.visible&&(p.position.set(-.15+m*y*.8,A,v*y),p.rotation.set(M+y*4.4,y*5.14,y*3.57))}}};function O2(r){let t=Di(768,384,(i,s,o)=>{let a=i.createLinearGradient(0,0,0,o);[[0,"#68c8ed"],[.28,"#b7e4ff"],[.5,"#f8eee3"],[.54,"#be906a"],[1,"#524b49"]].forEach(([l,c])=>a.addColorStop(l,c)),i.fillStyle=a,i.fillRect(0,0,s,o);for(let l=0;l<9;l++)i.fillStyle=l%3?"#ffffff":"#66564d",i.fillRect(l*94,119,25,95);i.fillStyle="#ffdc9a",i.fillRect(53,63,173,44)});t.mapping=Ct.EquirectangularReflectionMapping;let e=new Ct.PMREMGenerator(r),n=e.fromEquirectangular(t).texture;return t.dispose(),e.dispose(),n}var jc=new Ct.Vector3,rd=new Ct.Vector3,od=new Ct.Vector3,ad=class{constructor(t,e,n){this.canvas=t,this.sim=e,this.options=n;let i=matchMedia("(pointer:coarse)").matches;this.mobile=i;let s=new Ct.WebGLRenderer({canvas:t,antialias:n.quality==="high"||!i&&devicePixelRatio<=1.25,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});this.renderer=s;let o=s.getContext(),a=o.getExtension("WEBGL_debug_renderer_info");this.software=a&&/swiftshader|llvmpipe|software|lavapipe/i.test(o.getParameter(a.UNMASKED_RENDERER_WEBGL)),this.full=n.quality==="high"||n.quality==="auto"&&!i&&!this.software,this.low=n.quality==="lite"||n.quality==="auto"&&this.software,s.outputColorSpace=Ct.SRGBColorSpace,s.toneMapping=Ct.NeutralToneMapping,s.toneMappingExposure=1.04,s.shadowMap.enabled=!this.low,s.shadowMap.type=Ct.PCFShadowMap;let l=this.scene=new Ct.Scene;l.background=new Ct.Color(9688294),l.environment=O2(s),l.environmentIntensity=.55,l.fog=new Ct.FogExp2("#ffe8cb",.0155),this.hdr=s.extensions.has("EXT_color_buffer_float"),this.camera=new Ct.PerspectiveCamera(36,1,.16,245),this.skyLight=new Ct.HemisphereLight("#d5f2ff","#ffd5b5",.88),l.add(this.skyLight);let c=this.key=new Ct.DirectionalLight(16771525,2.61);l.add(c,c.target),c.castShadow=!0,c.shadow.mapSize.setScalar(this.full?2048:1024),Object.assign(c.shadow.camera,{left:-13,bottom:-10,top:10,right:13,near:.1,far:53}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.018,c.shadow.bias=-32e-5,c.shadow.radius=3;let h=new Ct.DirectionalLight("#fff1c7",2.18);h.position.set(3,4,-6),l.add(h);let u=new Ct.DirectionalLight("#bde2ff",.53);u.position.set(4,1,4),l.add(u),this.terminal=new Yf(l,this.full),this.scenery=new td(this),this.hero=new Kf(l),this.ending=new sd(l),this.track=new nd(l,e),this.pockets=new id(l,e),this.smooth={x:0,y:0,h:10,azimuth:0},this.time=0,this.init=!0,this.scale=1,this.resize(),this.frames=0,this.duration=0,this.grace=36}configure(t=this.options.quality){this.full=t==="high"||t==="auto"&&!this.mobile&&!this.software,this.low=t==="lite"||t==="auto"&&this.software,this.renderer.shadowMap.enabled=!this.low;let e=this.key.shadow,n=this.full?2048:1024;e.mapSize.x!==n&&(e.map?.dispose(),e.map=null,e.mapSize.setScalar(n)),this.terminal.lobby.userData.reflections(this.full),this.scale=1,this.frames=0,this.duration=0,this.grace=36,this.resize()}sampleRate(t){if(this.options.quality!=="auto"||t<=.003||document.hidden)return;if(this.grace>0){this.grace--;return}if(this.frames++,this.duration+=t,this.duration<2.9)return;let e=this.frames/this.duration;this.frames=0,this.duration=0,e<30&&this.full?this.configure("balanced"):e<27&&!this.low?this.configure("lite"):e<24&&this.scale>.72&&(this.scale=Math.max(.72,this.scale*.84),this.resize())}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.w=t,this.h=e,this.portrait=t/e<.91,this.camera.aspect=t/e,this.camera.updateProjectionMatrix();let n=this.software&&this.options.quality!=="high"?386e3:this.low?804e3:this.full?275e4:142e4;this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,Math.sqrt(n/(t*e)))*this.scale),this.renderer.setSize(t,e,!1)}direct(t,e,n){let{s:i}=this.sim,{camera:s,smooth:o}=this,a=s.aspect,l=this.portrait,c=Math.min(25.4,Math.max(9.4,10.15/a)),h=e==="title",u=i.show>0,f=this.sim.deck(i.target),d=this.options.reduce,p=ve((f.x-i.x)*(l?.465:.41),-3.1,3.1),x=i.deck<0&&i.vy<-8,g=i.deck>=0?p:ve(.21*i.vx,-1.65,1.65),m=1.88;i.deck>=0&&Math.abs(p)<1&&(m=2.2),i.deck<0&&(m=ve(1.17+i.vy*.12,-1.1,2.15));let v=c+(!d&&x?ve((-i.vy-8)*.18,0,3.1):0);i.deck>=0&&f.y-i.y>4.44&&(v=Math.max(v,11.8)),l&&(m+=v*.022);let M=i.x+g,y=i.y+m,A=.085,S=.123;if(h){let F=l||a<1.19;v=F?Math.max(5.1,3.55/a):Math.max(3.12,5.15/a),M=-3.6-(F?.06:.213*v*a),y=.82+(F?v*.223:.16),A=d?-.165:-.215+Math.sin(this.time*.25)*.06,S=.092}if(u){let F=i.show>=3&&!d?gn((i.finale-3.95)/2.8):0;v=Math.max(4.8-F*.82,(7.3-1.35*F)/a),M=1.35+.29*F,y=132.02+ve((1-a)*.65)-F*.23,A=-.12,S=.116}e==="replay"&&(d||(v*=.91),l||(y-=.72));let _=n||this.init?1e3:d?17:10,b=n||this.init?.1:Math.min(t,.1);o.x=aa(o.x,M,b,_*.78),o.y=aa(o.y,y,b,x?Math.max(19,_):_),o.h=aa(o.h,v,b,_*.64),o.azimuth=aa(o.azimuth,A,b,_*.54),o.pitch=aa(o.pitch??S,S,b,_*.54),this.init=!1;let I=!d&&!h?ve(i.impact/26)**2*.069:0,E=o.h/(2*Math.tan(s.fov*$t/360));Jc(jc,o.x,o.y-I,0);let L=o.x/41+o.azimuth;s.position.set(jc.x+E*Math.sin(L)*Math.cos(o.pitch),jc.y+E*Math.sin(o.pitch),jc.z+E*Math.cos(L)*Math.cos(o.pitch)),s.lookAt(jc),s.updateMatrixWorld(),Jc(rd,i.x,i.y),this.key.target.position.copy(rd),this.key.position.copy(rd).add(od.set(-9,15,7))}screen(t,e,n=0){return Jc(od,t,e,n).project(this.camera),{x:(.5+od.x*.5)*this.w,y:(.5-od.y*.5)*this.h}}draw(t,e="game",n=!1){let i=this.sim,s=i.s;e!=="replay"&&this.sampleRate(t),this.time+=t;let o=this.options.reduce?0:this.time;this.direct(t,e,n),this.scenery.update(o,this.smooth.y,s),this.track.update(o,this.smooth.y,s,this.portrait,e==="game"&&this.options.guide),this.pockets.update(s,this.options.reduce),this.hero.update(i,t,o,this.options.reduce),this.terminal.update(o,this.camera,this.smooth.y),this.ending.update(s,o,this.options.reduce),this.full&&this.hdr&&this.options.quality!=="lite"?(this.lens??(this.lens=new Wf(this.renderer)),this.lens.draw(this.scene,this.camera,this.camera.position.distanceTo(rd),this.options.reduce)):this.renderer.render(this.scene,this.camera)}};var _s={packed:["PA","Sir, when I asked if you packed the bag yourself\u2026 That's quite a literal yes.",7.03],visible:["PA","One disappearing magician. One rabbit, visible from space.",5.98],upstairs:["PA","Your matinee's upstairs. You seem to have checked yourself in.",4.83],dent:["PA","One spring-loaded hinge. Oh, that explains the dent.",5.03],silk:["PA","A hundred and eight silk handkerchiefs. So far.",4.98],glove:["PA","That glove's just been through security on its own.",4.08],booking:["PA","The rabbit would like a separate booking.",4.33],bishop:["PA","Careful with the belt. It's had two ties and a bishop this morning.",5.08],release:["PA","You may now release the airport.",3.33],trousers:["PA","Lost property. One extremely patient pair of trousers.",5.18],shoes:["PA","Please remove your shoes. Oh. Those are your hands.",5.63],piano:["PA","The machine says you've got a piano in there. Play something.",5.83],deck:["PA","An entire deck of cards. All signed by the same small person.",5.33],ticket:["PA","A ticket for seat 1A. Cut from a cereal box.",5.58],cereal:["PA","And a box of cereal, missing seat 1A.",4.33],return:["PA","One return trip. I don't recall selling you that.",4.83],kin:["PA","I've put the floor down as next of kin.",3.88],dignity:["PA","Please collect your dignity from the oversize counter.",4.93],briefly:["PA","That was the arrivals hall. Briefly.",3.93],rest:["PA","Your bag has arrived before the rest of your bag.",4.18],sandwich:["PA","I can see my sandwich from here. And now I can't.",4.18],miracle:["PA","One very small miracle. I'll need the weight in kilos.",4.98],hinge:["PA","You're hanging on by the hinge. I am, too. Different reasons.",5.73],purpose:["PA","That's a very good trick. Kindly do it on purpose.",4.38],carousel:["PA","The carousel has a strict no encores policy.",4.38],four:["PA","Four aces, sir? I've seen the bottom of your sleeve.",4.73],pocket:["PA","One pocketful of air. Keep the change.",5.03],desk:["PA","I was going to page you, but you keep passing the desk.",4.73],bite:["PA","One more bit of advice. The brass ends are for biting.",4.63],refund:["PA","Your audience has declined a refund. In crayon.",4.68],promise:["PA","The person at the barrier made me promise not to blink.",5.63],missed:["PA","She says you've never missed a show.",4.28],lot:["PA","That's the lot. I'll let you two get on with it.",5.13],delivered:["PA","One magician. Delivered, by hand.",5.13],where:["PA","Oh. So that's where the card went.",4.28],window:["PA","One rabbit. Now claiming a window seat.",4.03],intro:["Merlo","Ladies and gentlemen, for my next illusion\u2026",3.58],impacked:["Merlo","I've packed myself.",2.43],out:["Merlo","I can get out of this.",3.18],coming:["Merlo","Can somebody tell her I'm coming?",3.63],help:["Merlo","A little help, please?",2.93],here:["Merlo","I'm here. I'm here.",2.53],ta:["Merlo","Ta-da!",2.03],meant:["Merlo","Meant to do that.",2.73],watch:["Merlo","Now, keep your eye on the glove.",3.38],pip:["Merlo","Hello, Pip. Pick a card.",3.33],magic:["Merlo","Remember, you have to say the magic word.",3.88],works:["Merlo","That one works, too.",4.08],again:["Merlo","Again? All right. You do the trick this time.",5.03],house:["Merlo","One ticket sold. Full house.",3.38],behold:["Merlo","Behold!",3.28],crumbs:["Merlo","Oh, crumbs.",2.93]};var B2={packed:[4.64,"That's quite"],visible:[2.74,"One rabbit"],upstairs:[2.19,"You seem"],silk:[3.8,"So far."],shoes:[2.49,"Oh."],piano:[4.27,"Play something."],ticket:[3.09,"Cut from"],delivered:[2.29,"Delivered,"],bite:[2.22,"The brass"],return:[2.09,"I don't"],hinge:[2.53,"I am,"],miracle:[2.58,"I'll need"],trousers:[1.72,"One extremely"],pip:[2.11,"Pick a card."]},N_=["lounge","sort","lounge","matinee","sort"],z2={3:"bishop",5:"silk",8:"booking",10:"trousers",12:"shoes",15:"glove",17:"piano",19:"deck",20:"pocket",23:"coming",25:"carousel",27:"ticket",28:"cereal",30:"refund",32:"house",34:"promise",36:"missed",38:"lot"},U_=["return","dignity","rest","kin","desk","crumbs","sandwich"],k2=[[["packed",.27],["upstairs",9.15],["visible",17.6]],[["intro",.32],["impacked",4.82],["upstairs",12.4]],[["out",.84],["booking",8.45],["visible",18.6]]],F_=["miracle","hinge","release","purpose","meant"],G2=r=>ve(Number.isFinite(r)?r:0,0,100)/100,O_=(r,t)=>{r.textContent!==t&&(r.textContent=t)},J0=class{constructor(t){this.config=t,this.cache=new Map,this.active=new Set,this.shots={},this.ready=!1,this.muted=!1,this.run=0}open(){if(this.ctx){this.ctx.resume().catch(()=>{});return}try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),n=e.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=6,n.ratio.value=9,n.attack.value=.004,n.release.value=.17,n.connect(e.destination),this.bus={};for(let l of["music","fx","voice"]){let c=e.createGain();c.connect(n),this.bus[l]=c}let i=e.createBiquadFilter(),s=e.createBiquadFilter(),o=e.createDelay(),a=e.createGain();i.type="highpass",i.frequency.value=292,s.type="lowpass",s.frequency.value=5900,i.connect(s),s.connect(this.bus.voice),o.delayTime.value=.096,a.gain.value=.115,s.connect(o),o.connect(a),a.connect(this.bus.voice),this.pa=i,this.ready=!0,this.setLevels(!1),e.resume().catch(()=>{})}catch{this.ready=!1}}setLevels(t){if(!this.ready)return;let e=this.ctx;for(let n of["voice","fx","music"]){let i=n==="music",s=n==="voice",o=G2(this.config[n])*(i?t?.33:.71:s?1:.88);this.bus[n].gain.setTargetAtTime(o,e.currentTime,i?.22:.045)}}async clip(t){if(!this.ready)return null;if(!this.cache.has(t)){let e=fetch("../audio/"+t+".mp3").then(n=>{if(!n.ok)throw Error("Audio asset");return n.arrayBuffer()}).then(n=>this.ctx.decodeAudioData(n)).catch(()=>null);if(this.cache.set(t,e),t.startsWith("voice/")){let n=[...this.cache.keys()].filter(i=>i.startsWith("voice/"));n.length>10&&this.cache.delete(n[0])}}return this.cache.get(t)}play(t,e,n=1,i=1,s=!1,o=!1,a=0){if(!this.ready||!t||this.muted||a>=t.duration)return;let l=this.ctx,c=l.createBufferSource(),h=l.createGain();c.buffer=t,c.playbackRate.value=i,c.loop=s,h.gain.value=n,c.connect(h),h.connect(o?this.pa:this.bus[e]);let u={source:c,amp:h,stop:(f=.04)=>{let d=l.currentTime;h.gain.cancelScheduledValues(d),h.gain.setTargetAtTime(1e-4,d,f/3);try{c.stop(d+f+.02)}catch{}}};return this.active.add(u),c.onended=()=>{this.active.delete(u),c.disconnect(),h.disconnect()},c.start(0,a),u}async effect(t,e=1,n=1,i=.09){if(!this.ready||this.muted||!this.config.fx)return;let s=this.ctx.currentTime;if(s-(this.shots[t]??-10)<i)return;this.shots[t]=s;let o=this.run,a=await this.clip("fx/"+t);if(o===this.run&&this.ctx.currentTime-s<.45)return this.play(a,"fx",e,n)}suspend(){this.muted=!0,this.ctx?.suspend().catch(()=>{})}resume(){this.muted=!1,this.open()}silence(){this.run++;for(let t of this.active)t.stop();this.shots={}}},ld=class{constructor(t,e=document.getElementById("subtitle")){this.cfg=t,this.audio=new J0(t),this.cc=e,this.generation=0,this.reset()}reset(t=null,e=0){this.audio.silence(),this.generation++,this.prev=null,this.heard=new Set(t?.heard||[]),this.travel=t?.travel||0,this.request=null,this.turns=t?.turns||0,this.queue=[],this.voice=null,this.source=null,this.music=null,this.nextMusic=0,this.hall=null,this.free=.15,this.now=0,this.done=!1,this.stageIndex=0,this.paused=!1,this.activeAudio=!1,this.cc.hidden=!0,this.restoreSpeech=t?.voice,this.resumeQueue=t?.queue,t||k2[e].forEach(([n,i],s)=>this.enqueue(n,i,[2,13,24][s],[20,16,8][s]))}save(){let t=this.voice?{name:this.voice.name,elapsed:Math.max(0,this.now-this.voice.start)}:this.restoreSpeech||null,e=this.resumeQueue?.length?this.resumeQueue:this.queue.slice(0,10).map(({name:n,ready:i,expires:s,priority:o})=>({name:n,wait:Math.max(0,i-this.now),life:s-Math.max(i,this.now),priority:o}));return{heard:[...this.heard],travel:this.travel,turns:this.turns,voice:t,queue:e}}start(){if(this.audio.resume(),this.paused=!1,this.activeAudio){this.refresh(),this.voice&&!this.voice.playing&&this.playLine(this.voice),this.done&&!this.music&&!this.request&&this.score("matinee");return}if(this.activeAudio=!0,this.cfg.voice){let t=[this.restoreSpeech?.name,...(this.resumeQueue||this.queue).slice(0,3).map(e=>e.name)];for(let e of t)e&&this.audio.clip("voice/"+e)}for(let t of["latch","spring","pop","thud","snap","ding","bang"])this.audio.clip("fx/"+t);if(this.cfg.fx){let t=this.generation;this.audio.clip("score/hall").then(e=>{this.generation===t&&(this.hall=this.audio.play(e,"fx",.14,1,!0))})}}pause(){this.paused=!0,this.audio.suspend()}refresh(){if(this.audio.setLevels(!!this.voice),this.cfg.cc||(this.cc.hidden=!0),this.cfg.fx&&this.activeAudio&&!this.hall&&this.audio.ready&&!this.paused){let t=this.generation;this.audio.clip("score/hall").then(e=>{this.generation===t&&!this.hall&&(this.hall=this.audio.play(e,"fx",.14,1,!0))})}}async score(t){if(!this.cfg.music||!this.audio.ready)return;this.music?.stop?.(.76),this.music=null;let e=this.generation;this.nextMusic=1/0,this.request=t;let n="score/"+t,i=await this.audio.clip(n);this.generation!==e||this.request!==t||(this.audio.cache.delete(n),this.request=null,this.music=this.audio.play(i,"music",1,1),this.nextMusic=this.now+(this.music?i.duration+6.5:6))}enqueue(t,e=0,n=9,i=3,s=!1){this.heard.has(t)&&!s||this.queue.some(o=>o.name===t)||(this.cfg.voice&&e<8&&this.audio.clip("voice/"+t),this.queue.push({name:t,ready:this.now+e,expires:this.now+e+n,priority:i}))}stopVoice(){this.source?.stop(.085),this.voice=null,this.source=null,this.cc.hidden=!0,this.refresh()}say(t,e=0){let[n,,i]=_s[t],s=Math.max(.05,i-e);this.heard.add(t),t==="ticket"&&this.stage>=28&&!e&&this.enqueue("cereal",i+1,12,9);let o={name:t,finish:this.now+s,start:this.now-e,offset:e};this.voice=o,this.free=this.now+s+(this.done?.15:t==="intro"?.87:this.now<19?1.85:3.2+Math.sin(this.turns*39)*.89),e||this.turns++,this.refresh();let a=n==="PA";O_(this.cc.querySelector("b"),a?"PA":"MERLO"),this.caption(o),this.playLine(o)}caption(t){let e=_s[t.name][1],n=B2[t.name];if(n){let i=e.indexOf(n[1]);i>0&&(e=this.now-t.start<n[0]?e.slice(0,i).trimEnd():e.slice(i))}O_(this.cc.querySelector("span"),e),this.cc.hidden=!this.cfg.cc}playLine(t){if(!this.cfg.voice||this.paused||t.loading)return;t.loading=!0;let e=_s[t.name][0]==="PA";this.audio.clip("voice/"+t.name).then(n=>{if(t.loading=!1,this.voice!==t||!n||this.paused)return;let i=Math.min(.67,Math.max(0,this.now-t.start-t.offset));t.start+=i,t.finish+=i,this.free+=i,this.source=this.audio.play(n,"voice",e?1.1:.95,1,!1,e,Math.max(0,this.now-t.start)),t.playing=!!this.source})}nextLine(){if(this.voice&&this.now>=this.voice.finish&&this.stopVoice(),this.voice){this.caption(this.voice);return}if(this.now<this.free)return;this.queue=this.queue.filter(e=>this.now<e.expires);let t=this.queue.filter(e=>this.now>=e.ready).sort((e,n)=>n.priority-e.priority||e.ready-n.ready)[0];t&&(this.queue.splice(this.queue.indexOf(t),1),this.say(t.name))}react(t,e){let n=this.audio,i=t.pops>e.pops,s=t.landed>e.landed;if(t.charge>0&&!e.charge&&n.effect("spring",.37,1.74),t.charge===1&&e.charge<1&&n.effect("latch",.46,1.48),i&&(n.effect("pop",.46,.97+t.speed*.009),n.effect("crack",.38,1.08),t.pops===1&&this.enqueue("dent",.83,29,5),t.pops===5&&this.enqueue("watch",.5,8,3),t.pops===12&&t.stage<4&&this.enqueue("help",.4,8,8),t.pops===23&&this.enqueue("behold",.21,5,5),t.pops===45&&this.enqueue("here",.6,7,3)),t.snap&&!e.snap&&n.effect("snap",.58,1.12),t.deck>=0&&Math.abs(t.omega)>3&&!t.charge&&n.effect("roll",.31,1.31,1.46),t.vy<-16&&e.vy>=-16&&n.effect("fall",.42,.99,4.5),t.gust>5&&e.gust<=5&&n.effect("wind",.3,.93,2),t.stage>e.stage){let o=z2[t.stage];o&&t.stage!==28&&this.enqueue(o,.7,t.stage===27?22:11,t.stage===27?10:6),t.stage===28&&this.heard.has("ticket")&&this.enqueue("cereal",.7,13,9),t.stage%5===0&&n.effect("flap",.32,1.64,4),t.stage===30&&n.effect("jet",.48,1),t.stage===31&&this.enqueue("window",1.08,9,4)}if(t.express>e.express&&(n.effect("magic",.61,1.46),this.enqueue("purpose",.32,12,15,!0)),t.stamps!==e.stamps&&(n.effect("magic",.56,1.25),t.stamps===15?this.enqueue("four",.5,15,13):e.stamps===0?this.enqueue("where",.42,11,9):this.enqueue("ta",.12,5,6)),s){let o=.17+ve(t.impact/22)*.67;if(n.effect(t.grip?"bite":t.impact>15?"bang":"thud",o,1.12-ve(t.impact/27)*.25),t.grip)n.effect("ding",.62,1.43),this.enqueue(F_[(t.saves-1)%F_.length],.25,9,11,t.saves%7===0);else if(t.drop>2){let l=t.stage>=35&&t.drop>25&&!this.heard.has("briefly")?"briefly":this.heard.has("bite")?U_[(t.falls-2)%U_.length]:"bite";this.enqueue(l,.73,9,8,t.falls%11===0),t.drop>14&&n.effect("cards",.53,1.1)}else t.turns>e.turns&&this.enqueue("meant",.2,6,7)}t.show&&!e.show&&this.arrive(),t.show===2&&e.card!==t.card&&n.effect("latch",.45,1.6),t.show===3&&e.show!==3&&this.reveal(),t.show===3&&(t.finale>=1.12&&e.finale<1.12&&n.effect("magic",.85,.95),t.finale>=2.12&&e.finale<2.12&&n.effect("clap",.53,1.16))}arrive(){if(this.done=!0,this.stopVoice(),this.queue=[],this.free=this.now,this.audio.effect("ding",.55,.85),this.score("matinee"),this.enqueue("pip",.16,4,10,!0),this.enqueue("magic",4.41,10,9,!0),this.cfg.voice)for(let t of["works","delivered","again"])this.audio.clip("voice/"+t)}reveal(){this.queue=[];let t=Math.max(0,(this.voice?.finish||0)-this.now);this.free=this.now+t+.07,this.audio.effect("puff",.86,1.15),this.audio.effect("swish",.39,1.05),this.enqueue("works",.34,5,9,!0),t<.58&&this.enqueue("delivered",4.52,4,9,!0),this.enqueue("again",9.35,4,9,!0)}update(t,e){if(!this.paused){if(this.now+=t,this.travel+=t,this.stage=e.stage,this.prev)this.react(e,this.prev);else if(this.restoreSpeech||this.resumeQueue?.length){e.show&&(this.done=!0,this.score("matinee"));for(let n of this.resumeQueue||[])this.enqueue(n.name,n.wait,n.life,n.priority,!0);this.restoreSpeech&&this.say(this.restoreSpeech.name,this.restoreSpeech.elapsed),this.restoreSpeech=null,this.resumeQueue=null}else e.show===1||e.show===2?this.arrive():e.show>=3&&(this.done=!0,this.score("matinee"));this.now>=this.nextMusic&&!this.done&&this.cfg.music&&this.audio.ready&&this.score(N_[this.stageIndex++%N_.length]),this.nextLine(),this.prev??(this.prev={});for(let n of["pops","landed","charge","snap","vy","gust","stage","stamps","express","turns","show","card","finale"])this.prev[n]=e[n]}}};var B_={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"load",KeyW:"load",ArrowUp:"load",KeyZ:"load",ShiftLeft:"snap",ShiftRight:"snap",ArrowDown:"snap",KeyS:"snap",KeyX:"snap"},cd=class{constructor(t,e){this.canvas=t,this.handlers=e,this.keys=new Set,this.pointers=new Map,this.touch=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,this.input=this.touch?"touch":"keys",this.active=!1,this.padState=[],this.mouse=null,this.lock=!1,this.bindKeys(),this.bindPointers(),document.getElementById("touch").hidden=!this.touch,document.getElementById("hud").classList.toggle("touch",this.touch),addEventListener("gamepadconnected",()=>this.input="pad"),addEventListener("gamepaddisconnected",()=>this.lostPad())}lostPad(){this.active&&this.input==="pad"&&this.handlers.cancel(),this.input=this.touch?"touch":"keys",this.padState=[],this.connected=!1}bindKeys(){addEventListener("keydown",t=>{if(!(t.ctrlKey||t.metaKey||t.altKey)){if(t.code==="Escape"||t.code==="KeyP"){t.repeat||this.handlers.escape();return}if(!this.active){this.handlers.isTitle()&&["Space","Enter"].includes(t.code)&&!t.repeat&&!t.target.closest?.("button,a,input,select")&&(t.preventDefault(),this.handlers.play());return}B_[t.code]&&(t.preventDefault(),t.repeat||(this.keys.add(t.code),this.input="keys"))}}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>{this.handlers.cancel(),this.clear()})}bindPointers(){let t=this.canvas;t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("auxclick",n=>n.preventDefault());let e=n=>{!this.active||n.pointerType==="touch"||(this.input="mouse",this.mouse=n.buttons?{x:n.clientX,load:!!(n.buttons&1),snap:!!(n.buttons&2),roll:!!(n.buttons&4)}:null)};t.addEventListener("pointerdown",n=>{if(this.active){if(n.pointerType==="touch"){this.touch=!0,document.getElementById("touch").hidden=!1,document.getElementById("hud").classList.add("touch");return}n.preventDefault(),t.setPointerCapture(n.pointerId),e(n)}}),t.addEventListener("pointermove",n=>{this.mouse&&e(n)}),t.addEventListener("pointerup",e),t.addEventListener("pointercancel",()=>{this.mouse&&this.handlers.cancel(),this.mouse=null});for(let n of document.querySelectorAll("[data-action]")){n.addEventListener("contextmenu",i=>i.preventDefault()),n.addEventListener("pointerdown",i=>{this.active&&(i.preventDefault(),this.input="touch",this.pointers.set(i.pointerId,n.dataset.action),n.setPointerCapture(i.pointerId),n.classList.add("pressed"))});for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,s=>{i!=="pointerup"&&this.pointers.has(s.pointerId)&&this.handlers.cancel(),this.pointers.delete(s.pointerId),n.classList.remove("pressed")})}}clear(){this.keys.clear(),this.pointers.clear(),this.mouse=null,document.querySelectorAll(".pressed").forEach(t=>t.classList.remove("pressed"))}setActive(t){this.active=t,this.clear(),this.canvas.classList.toggle("active",t),t&&(this.lock=this.input==="pad",this.canvas.focus({preventScroll:!0}))}read(t){let e=0,n=!1,i=!1,s;try{s=Array.from(navigator.getGamepads?.()||[]).find(a=>a&&a.connected&&a.buttons.length>=10)}catch{}if(!s&&this.connected&&this.lostPad(),s){this.connected=!0;let a=s.buttons.map(u=>u.pressed),l=u=>a[u]&&!this.padState[u],c=s.axes[1]??0,h=s.axes[0]??0;if(a[20]=c<-.6,a[21]=c>.6,a[22]=h<-.6,a[23]=h>.6,a.some(Boolean)&&(this.input="pad"),this.active){if(this.lock&&!a.some(Boolean)&&(this.lock=!1),this.lock)return this.padState=a,[0,!1,!1];l(9)&&this.handlers.escape(),e=+!!a[15]-+!!a[14]||(Math.abs(h)>.15?h:0),n=a[0]||a[7],i=a[1]||a[2]||a[6]}else{let u=[...document.querySelectorAll("#title:not([hidden]) button:not([disabled]),#over:not([hidden]) button:not([disabled]),#over:not([hidden]) input,#over:not([hidden]) select,#reel:not([hidden]) button,#reel:not([hidden]) input")],f=u.indexOf(document.activeElement);if(l(12)||l(20)||l(13)||l(21)){let d=l(12)||l(20)?-1:1;u[f<0?0:(f+d+u.length)%u.length]?.focus()}if((l(14)||l(15)||l(22)||l(23))&&f>=0){let d=u[f],p=l(14)||l(22)?-1:1;d.type==="range"?d.value=ve(+d.value+(d.id==="scrub"?27:10)*p,+d.min,+d.max):d.tagName==="SELECT"&&(d.selectedIndex=ve(d.selectedIndex+p,0,d.length-1)),d.dispatchEvent(new Event("input",{bubbles:!0}))}(l(0)||l(9))&&u[f<0?0:f]?.click(),l(1)&&this.handlers.escape()}this.padState=a}if(!this.active)return[0,!1,!1];let o=new Set([...this.pointers.values(),...[...this.keys].map(a=>B_[a])]);if((o.has("left")||o.has("right"))&&(e=Number(o.has("right"))-Number(o.has("left"))),n=n||o.has("load"),i=i||o.has("snap"),this.mouse){let a=this.mouse.x-t;(this.mouse.load||this.mouse.roll)&&(e=ve(a/Math.min(176,this.canvas.clientWidth*.22),-1,1)),n=n||this.mouse.load,i=i||this.mouse.snap}return[e,!!n,!!i]}};var z_="encore-air-v"+fm+"-",hd=r=>{try{return JSON.parse(localStorage.getItem(z_+r))}catch{return null}},Qc=(r,t)=>{try{return localStorage.setItem(z_+r,JSON.stringify(t)),!0}catch{return!1}},ud=class{constructor(){let t=hd("crew")||{},e={music:46,voice:90,fx:80,cc:!0,large:!1,reduce:matchMedia("(prefers-reduced-motion:reduce)").matches,guide:!0,tips:!0,quality:"auto"};for(let[s,o]of Object.entries(e)){let a=t[s];typeof a==typeof o&&(typeof a=="number"&&(!Number.isFinite(a)||a<0||a>100)||s==="quality"&&!["auto","high","lite"].includes(a)||(e[s]=a))}this.cfg=e,this.available=Qc("crew",this.cfg);let n=hd("take");this.take=Number.isInteger(n)&&n>=0&&n<3?n:0;let i=hd("record");this.best=Number.isFinite(i)&&i>0?i:0}settings(){this.available=Qc("crew",this.cfg)}opening(){let t=this.take;return this.take=(t+1)%3,Qc("take",this.take),t}open(t){let e=hd("seat1a");if(!e||(Array.isArray(e.state)&&e.state.length===t.s.raw.length-1&&e.state.push(0),!t.restore(e.state)))return null;let n=e.audio||{},i={heard:Array.isArray(n.heard)?n.heard.filter(o=>typeof o=="string"&&Object.hasOwn(_s,o)):[],turns:Number.isFinite(n.turns)?n.turns:0,travel:Number.isFinite(n.travel)?n.travel:0};n.voice&&typeof n.voice.name=="string"&&Object.hasOwn(_s,n.voice.name)&&n.voice.elapsed>=0&&n.voice.elapsed<_s[n.voice.name][2]&&(i.voice={name:n.voice.name,elapsed:Number(n.voice.elapsed)}),Array.isArray(n.queue)&&(i.queue=n.queue.slice(0,10).filter(o=>o&&typeof o.name=="string"&&Object.hasOwn(_s,o.name)&&[o.wait,o.life,o.priority].every(a=>Number.isFinite(a)&&a>=0&&a<90)));let s={state:e.state,audio:i,height:Math.max(0,t.s.y-.385).toFixed(1),done:t.s.show===4};return t.reset(),s}persist(t){this.available=Qc("seat1a",t)}finish(t){t.t>0&&(!this.best||t.t<this.best)&&(this.best=t.t,Qc("record",t.t))}};var V2=["CHECK-IN","THE SORT","LOST PROPERTY","SECURITY","AIR MAIL","CAROUSEL","FLIGHT DECK","LAST CALL","ARRIVALS"],k_=r=>Math.abs(r)>9.1?null:r>-8.25&&r<3.02?0:Math.sign(r),th=r=>Math.max(0,r.y-.385),kr=r=>[1,2,4,8].filter(t=>r.stamps&t).length,eh=r=>Math.floor(r/60)+":"+String(Math.floor(r)%60).padStart(2,"0")+"."+Math.floor(r*10%10);function nh({s:r,decks:t}){let e=0;if(r.show)e=8;else if(r.deck>=0&&r.deck<39)e=Math.floor(r.deck/5);else for(;e<7&&r.y>=t[5*(e+1)].home_y-.52;)e++;return String(e+1).padStart(2,"0")+" / "+V2[e]}function G_(){let r=()=>{};if(window.parent===window||new URLSearchParams(location.search).get("broadcast")!=="1")return r;try{if(window.parent.location.origin!==location.origin)return r}catch{return r}let t=-1/0,e="";return(n,i,s,o)=>{let a=["game","replay","end"].includes(i)?i:i==="pause"||o==="pause"?"paused":"menu";if(a===e&&n-t<198)return;e=a,t=n;let{s:l}=s;window.parent.postMessage({type:"ipm:flight",v:1,mode:a,height:+th(l).toFixed(1),peak:+l.peak.toFixed(1),loss:+l.loss.toFixed(1),saves:l.saves,zone:nh(s)},location.origin)}}var ei=r=>document.getElementById(r),fd=(r,t)=>{ei(r).textContent!==t&&(ei(r).textContent=t)};function K0(r,t,e){let n=ei(r);if(n.textContent===t)return;let i=r!=="height"||Math.floor(Number(n.textContent))!==Math.floor(Number(t));n.textContent=t,i&&!e&&n.animate&&n.animate([{transform:"perspective(90px) rotateX(46deg)",opacity:.67},{transform:"perspective(90px) rotateX(0)",opacity:1}],{duration:123,easing:"ease-out"})}function H2(r,t){let e=r.s,n=t.input==="pad",i=t.input==="touch",s=t.input==="mouse",o=n?"A":i?"Wind":s?"left click":"Space",a=n?"B":i?"Snap":s?"right click":"Shift",l=n?"stick":i?"arrows":s?"cursor":"A / D";if(e.show===1)return"One ticket sold. Full house.";if(e.show===2)return e.charge>=.72?"Release "+o+" for your last trick.":l+" to choose a card \xB7 Hold "+o+" past the mark";if(e.show>2)return"";if(e.grip)return"Caught! Hold "+o+" to wind up, then release.";if(e.deck===0){let c=r.decks[1].x-e.x,h=c<0?"left":"right",u=k_(c);return u===0?s?"Hold left click over the case. Release to spring straight up.":"Straight up from here. Hold "+o+" without leaning, then release.":u===null?s?"Short pops "+h+" to get back to belt 01.":"Roll "+h+" toward belt 01 with "+l+".":s?"Hold left click to the "+h+" of the case. Release to pop.":e.charge>.9?"Release "+o+" and direction together to pop.":"Hold "+o+" + "+(n?"stick ":"")+(i||n?h:h==="left"?"A":"D")+" to wind the hinge. Release to pop."}return e.deck===1&&e.stage<3?"Wind up to the right again. A shorter wind-up travels less.":e.deck===2&&e.stage<4?"Reverse! Aim left with "+l+". Hold "+a+" to brake.":e.deck>=3&&e.deck<=4&&e.stage<6?"Missed the edge? Tap "+a+" as you pass the brass lip.":e.deck===5&&!e.stamps&&e.stage<7?"Optional act \xB7 Find and land on all four aces.":e.deck>=0&&r.decks[e.deck].gem?"Back to the numbered belts.":e.deck===44?"Express vent \xB7 Ride it up and try for the lip of 21.":e.deck>=0&&r.decks[e.deck].kind===5?"Release on the green light for extra lift.":e.deck===-1&&e.vy<-16&&e.saves===0?"Tap "+a+" beside a brass lip to catch it.":""}var dd=class{constructor(t,e,n,i){this.sim=t,this.view=e,this.input=n,this.cfg=i,this.suits=Array.from(ei("aces").children),this.reset()}reset(){this.timer=0,this.old=null,ei("message").hidden=!0,ei("gauge").hidden=!0,fd("tip","")}announce(t,e=1.74){this.timer=e,fd("message",t),ei("message").hidden=!1,this.cfg.reduce||ei("message").animate?.([{transform:"translate(-50%,-11%) scale(.78) rotate(-7deg)",opacity:.51},{transform:"translate(-50%,0) scale(1) rotate(-4deg)",opacity:1}],{duration:155,easing:"ease-out"})}events(t,e){if(this.timer-=e,(this.timer<=0||t.show)&&(ei("message").hidden=!0),this.old&&!t.show){let n=this.old;if(t.express>n.express)this.announce("Priority baggage!",2.14);else if(t.stamps!==n.stamps){let i=t.stamps&~n.stamps;this.announce(t.stamps===15?"Four of a kind!":"Ace of "+P_[Math.floor(Math.log2(i))]+"  \xB7  "+kr(t)+"/4",2.12)}else if(t.saves>n.saves)this.announce("Lip service!",1.05);else if(t.falls>n.falls){let i=t.drop>75?"Return to sender":t.drop>32?"Express descent":t.drop>14?"Mind the drop":"Unscheduled stop";this.announce(i+"  \u2193 "+t.drop.toFixed(1)+" m",t.drop>14?2.75:1.31)}else t.turns>n.turns&&t.landed>n.landed&&this.announce("Barrel roll!",1)}this.old??(this.old={});for(let n of["stamps","saves","turns","falls","landed","express"])this.old[n]=t[n]}render(t,e=!1){let n=this.sim,i=n.s,s=this.view,o=this.cfg.reduce;K0("height",th(i).toFixed(1),o),K0("loss",String(Math.round(i.loss)),o),K0("saves",String(i.saves).padStart(2,"0"),o),fd("zone",nh(n)),ei("aces").hidden=!i.stamps&&i.stage<5,(!this.old||this.old.stamps!==i.stamps||e)&&(this.suits.forEach((l,c)=>l.classList.toggle("won",!!(i.stamps&1<<c))),ei("aces").setAttribute("aria-label",kr(i)+" out of four aces")),e||this.events(i,t),ei("hud").classList.toggle("trick",!!i.show||!!i.grip),fd("tip",e?"":H2(n,this.input));let a=ei("gauge");if(a.hidden=!(i.charge>0||i.grip||i.bite>0)||i.show>=3,!a.hidden){let l=s.screen(i.x,i.y+1.96);a.style.left=ve(l.x,68,s.w-68)+"px",a.style.top=ve(l.y,64,s.h-80)+"px";let c=i.grip&&!i.charge,h=c?i.snap?1:ve(1-i.settled/1.3):i.charge||i.bite/.52;a.querySelector("span").style.width=100*h+"%",a.querySelector("b").textContent=c?"LIP LOCK":i.bite>0&&!i.charge?"SNAP":i.charge>=1?"FULL":"HINGE",a.classList.toggle("locking",!!c)}}};var Gr=Qi/2,da=Gr*10,pd=class{constructor(t){this.sim=t,this.ring=Array.from({length:da},()=>new Float64Array(t.s.raw.length)),this.reset()}reset(){this.live=null,this.at=0,this.size=0,this.parity=0,this.reels={},this.candidates={},this.lastLoss=this.sim.s.loss,this.lastSaves=this.sim.s.saves}sample(){let t=this.sim.s;if(!(this.live||!t.start||t.show>0)&&(this.parity^=1,!this.parity)){this.ring[this.at].set(t.raw),this.at=(this.at+1)%da,this.size=Math.min(da,this.size+1),t.loss>this.lastLoss&&t.loss>=3&&(this.candidates.fall={remaining:Gr*.9,amount:t.loss}),t.saves>this.lastSaves&&(this.candidates.save={remaining:Gr,amount:t.saves}),this.lastLoss=t.loss,this.lastSaves=t.saves;for(let e in this.candidates){let n=this.candidates[e];--n.remaining<=0&&(this.reels[e]=this.recent(e==="save"?6:10),delete this.candidates[e])}}}recent(t=10){let e=Math.min(this.size,t*Gr),n=(this.at+da-e)%da;return Array.from({length:e},(i,s)=>this.ring[(n+s)%da].slice())}get ready(){return this.size>=Gr*.6}get duration(){return this.frames?(this.frames.length-1)/Gr:0}open(t="recent"){return!this.ready||this.live?!1:(this.frames=this.reels[t]||this.recent(),this.live=this.sim.s.raw.slice(),this.running=!0,this.speed=.65,this.seek(0),!0)}seek(t){this.position=Math.min(this.duration,Math.max(0,t)),this.sim.s.raw.set(this.frames[Math.round(this.position*Gr)]),this.position>=this.duration&&(this.running=!1)}update(t){this.running&&this.seek(this.position+t*this.speed)}toggle(){this.position>=this.duration&&this.seek(0),this.running=!this.running}close(){this.live&&(this.sim.s.raw.set(this.live),this.frames=null,this.live=null)}};function W2(r){let t="#fff0c9",e="#0a293d",n="#b9331b",i="#007c8f",s="#ffc13a",l=document.createElement("canvas");l.width=1600,l.height=900;let c=l.getContext("2d"),h=(A,S,_,b,I,E=0)=>{c.beginPath(),c.roundRect(A,S,_,b,E),c.fillStyle=I,c.fill()},u=(A,S,_,b)=>{c.beginPath(),c.arc(A,S,_,0,Math.PI*2),c.fillStyle=b,c.fill()},f=(A,S,_,b,I=e,E="head",L=1500,F="left")=>{let N={head:"italic 900 "+b+'px "Barlow Condensed", sans-serif',plain:"900 "+b+'px "Barlow Condensed", sans-serif',body:"700 "+b+'px "DM Sans", sans-serif',mono:"600 "+b+'px "IBM Plex Mono", monospace',logo:"italic 900 "+b+"px Barlow, sans-serif"};c.font=N[E],c.textAlign=F,c.textBaseline="middle",c.fillStyle=I,c.fillText(A,S,_,L)};h(0,0,1600,900,i),c.save(),c.translate(0,390),c.rotate(-.19),[e,t,s,"#f45123"].forEach((A,S)=>h(-240,S*79,2260,81,A)),c.restore(),c.save(),c.translate(800,450),c.rotate(-.043),c.translate(-800,-450),h(104,111,1400,696,"#071d2c55",44),h(97,96,1400,696,t,44),c.save(),c.clip(),h(97,96,1400,112,s),h(97,208,1400,12,"#fb5525"),h(1170,96,327,696,e);for(let A=0;A<15;A++)h(99+76*A,755,54,40,s);c.restore();for(let A=0;A<38;A++)h(1168,112+A*18,4,10,"#7f9da6");u(1170,95,24,i),u(1170,795,24,i),u(174,154,35,e),c.save(),c.translate(172,154),c.scale(.69,.69),c.rotate(.117),c.fillStyle=s,c.fill(new Path2D("M-41 5l23 -3 -18 -20 12 -1 27 15 27 -4q11 0 14 5 -2 4-12 5l-31 5-23 15h-9l13-13-16 1ZM-6 -8Q-25 -30 -18 -30q9-3 18 20M2 -10Q-5 -35 6 -33q8 3 3 21")),c.restore(),f("ENCORE AIR",226,155,47,e,"logo",315),f(r.express?"PRIORITY  /  EA 001":"BAGGAGE CLAIM  /  EA 001",1098,157,30,e,"mono",509,"right");let d=r.show>0,p=r.loss>=2,x=d?r.stamps===15?"FOUR ACES. FULL HOUSE.":"ONE SOLD-OUT SEAT.":p?"I FELL "+r.loss.toFixed(1)+" M.":r.saves?"I BIT THE BELT.":"STILL IN TRANSIT.",g=r.express?"Skipped security. Kindly do not mention this.":d?"Contents received in person. All hugs accounted for.":r.loss>92?"My bag arrived before the rest of my bag.":r.loss>40?"I checked a magician. I received an accordion.":p?"Please collect your dignity at the oversize counter.":r.saves?"One small miracle. Weight in kilos pending.":"One magician. One rabbit. No room for trousers.";f(x,153,337,140,e,"head",942),f(g,162,449,39,n,"body",935),h(160,506,939,3,"#c4a881"),[["PEAK",r.peak.toFixed(1)+" M"],["DROP",r.loss.toFixed(1)+" M"],["SAVES",r.saves],["ACES",kr(r)+"/4"]].forEach(([A,S],_)=>{let b=160+_*238;f(A,b,557,26,i,"mono",202),f(String(S),b,627,73,e,"plain",204)}),f("I PACKED MYSELF    /    NEARBYCODER.GITHUB.IO/I-PACKED-MYSELF",164,708,24,e,"mono",936);let v=1334;f("CLAIM STUB",v,166,28,s,"mono",245,"center"),f(d?"ARR":"BAG",v,279,119,t,"head",246,"center"),f(eh(r.t),v,385,45,t,"mono",248,"center"),f(r.pops+(r.pops===1?" POP":" POPS"),v,447,31,s,"mono",248,"center");let M=String(r.pops*731+Math.round(10*r.peak)+r.stamps*107).padStart(6,"0");h(1218,514,230,175,t,6);let y=1234;for(let A=0;y<1426;A++){let S=2+2*((+M[A%M.length]+A)%4);h(y,533,S,98,e),y+=S+3+A%3}return f("EA "+M,v,658,23,e,"mono",195,"center"),f("KEEP THIS HALF",v,738,22,t,"mono",228,"center"),c.restore(),l}function V_(r){let t=W2(r),e=document.createElement("a");e.download="i-packed-myself-"+Math.round(r.loss)+"m-claim.png",e.href=t.toDataURL("image/png"),document.body.append(e),e.click(),e.remove()}var Qe=(r,t,e="secondary")=>'<button class="'+e+'" data-go="'+r+'">'+t+"</button>",$0=(r,t)=>'<div class="duo">'+r+t+"</div>",pa=(r,t)=>"<div><small>"+r+"</small><strong>"+t+"</strong></div>";function j0(r,t,e,n=!1){let{s:i}=r,o='<p class="flight-note">'+(n?i.stamps===15?"Four aces, one seat, no empty chairs.":"Seat 1A gave you a standing ovation.":"EA 001 &nbsp; \xB7 &nbsp; "+nh(r))+(i.express?" \xB7 Priority baggage":"")+'</p><div class="facts">'+pa("Best landing",i.highest.toFixed(1)+" m")+pa("Biggest drop",i.loss.toFixed(1)+" m")+pa("Lip saves",i.saves)+pa("Launches",i.pops)+pa("Aces",kr(i)+" / 4")+pa("Travel time",eh(i.t))+"</div>";return n&&(o+='<p class="record">'+(t.best===i.t?"Personal best":"Best time \xB7 "+eh(t.best))+" &nbsp; / &nbsp; "+(i.stamps===15?"Four-ace act":"Matinee")+"</p>"),t.available||(o+='<p class="warning">Browser storage unavailable. Keep this tab open to keep your place.</p>'),o+=n?Qe("encore","One more trick","primary"):Qe("resume","Resume","primary"),o+=$0(Qe("ticket","Claim tag \u2193"),e.ready?Qe("reels","Instant replay"):Qe("controls","Controls")),n?o+=Qe("new","Play again"):o+=e.ready?$0(Qe("controls","Controls"),Qe("settings","Settings")):Qe("settings","Settings"),o+=n?Qe("title","Back to title","quiet"):$0(Qe("reset","Start over","quiet"),Qe("title","Back to title","quiet")),o}function H_(r,t){let e="<p>Watch your last few seconds in slow motion. Your suitcase stays exactly where you left it.</p>"+Qe("recent","Last "+(r.size/60).toFixed(1)+" seconds","primary");return r.reels.fall&&(e+=Qe("fall","Biggest drop")),r.reels.save&&(e+=Qe("save","Last lip save")),e+Qe(t,"Go back","quiet")}function W_(r){return'<div class="briefing"><p><b>Rock or roll</b> with A / D or the left and right arrows. Hold Space and lean toward the next belt. Release both to follow the dots. Steer in the air to rotate.</p><p><b>Bite the lip.</b> Press Shift or S as you pass a brass end. Hold to brake. Wind up while hanging to spring away.</p><p><b>Mouse</b> \xB7 Hold the left button on either side of the bag to lean and wind. Drag to aim, release to pop. Right-click to snap. Drag with the middle button to roll.</p><p><b>Touch</b> \xB7 Hold Wind and a direction together. Release both. Tap Snap for the lip.</p><p><b>Gamepad</b> \xB7 Stick or D-pad, A to wind, B to snap, Start to pause. On keyboard, use Esc or P to pause.</p><p><b>Four-ace act</b> \xB7 For an extra challenge, land on all four side shelves that carry an ace. You keep your aces even after a fall.</p></div>'+Qe(r,"Got it","primary")}function X_(r,t){let e=(i,s)=>"<label>"+s+'<input type="checkbox" data-opt="'+i+'" '+(r[i]?"checked":"")+"></label>",n=(i,s)=>"<label>"+s+'<input type="range" data-opt="'+i+'" min="0" max="100" value="'+r[i]+'"></label>';return n("music","Music")+n("voice","Voices")+n("fx","Effects")+e("cc","English captions")+e("large","Larger captions")+e("reduce","Reduced motion")+e("tips","Handling tips")+e("guide","Dotted flight path")+'<label>Graphics<select data-opt="quality"><option value="auto">Auto</option><option value="high">High</option><option value="lite">Light</option></select></label>'+Qe(t,"Done","primary")}var ae=r=>document.getElementById(r),ji=new ud,Ni=ji.cfg,X2=G_(),ga=ae("dialog"),Pe,qe,xd,$i,Ee,Ys,We="boot",xi="title",gi,Q0=0,md=0,gd=0,xa=!1;function _d(r){We=r;let t=r==="replay";ae("title").hidden=r!=="title",ae("hud").hidden=r!=="game"&&!t,ae("hud").classList.toggle("reviewing",t),ae("reel").hidden=!t,ae("over").hidden=["game","title","replay"].includes(r),xd.setActive(r==="game"),We==="title"&&(ae("play").querySelector("span").textContent=gi?.done?"View result":gi?"Resume \xB7 "+gi.height+" m":"Check in",ae("start-text").innerHTML=ji.available?"A disappearing act went halfway.<br> Your matinee is 130 metres upstairs.":"Playing without storage. Keep this tab open to keep your place."),gd=0,Q0=performance.now()}function ma(r,t,e,n="Encore Air  /  EA 001"){_d(r),ga.innerHTML='<div class="kicker">'+n+'</div><h2 id="heading">'+t+"</h2>"+e,ae("over").scrollTop=0,ga.querySelector("button")?.focus({preventScroll:!0})}function vd(){Ee.live||!Pe.s.start&&!Pe.s.show||(gi={state:Pe.snapshot(),audio:$i.save(),height:th(Pe.s).toFixed(1),done:Pe.s.show===4},ji.persist(gi))}function _a(r=!1,t=!1){if(xa){location.reload();return}let e=We==="title";if(r||e||t){if(r?(Pe.reset(),gi=null,ji.persist(null)):e&&gi&&!Pe.restore(gi.state)&&(Pe.reset(),gi=null),t&&!Pe.encore())return;t||Ee.reset(),Ys.reset(),qe.pockets.clear();let n=gi?.audio;if(t?$i.reset({heard:n?.heard,travel:n?.travel,turns:n?.turns}):$i.reset(n,n?0:ji.opening()),Pe.s.show===4){tm();return}md=0,(gi||r||Ni.reduce)&&(qe.init=!0)}Pe.disarm(),xi="pause",_d("game"),$i.start(),Ys.render(0)}function va(){We==="game"&&($i.pause(),Pe.disarm(),vd()),xi="pause",ma("pause","In transit",j0(Pe,ji,Ee),"Baggage report")}function tm(){$i.pause(),Pe.disarm(),vd(),ji.finish(Pe.s),xi="end",ma("end","Full house.",j0(Pe,ji,Ee,!0),"Arrivals  /  The Great Merlo & Pip")}function q_(){let r=We!=="boot";$i.pause(),Pe.reset(),qe.init=!0,Ys.reset(),xi="title",_d("title"),r&&ae("play").focus({preventScroll:!0})}function q2(){We==="game"?va():We==="pause"?_a():We==="replay"?Y_():We!=="title"&&We!=="end"&&ih(xi)}function ih(r){switch(r){case"resume":return _a();case"pause":return va();case"end":return tm();case"title":return q_();case"ticket":return V_(Pe.s);case"reels":return ma("reels","Instant replay",H_(Ee,xi),"EA 001  /  Flight recorder");case"recent":case"fall":case"save":return Y2(r);case"reset":return ma("confirm","Repack?","<p>Your current climb will be replaced. Keep your place by going back.</p>"+Qe("pause","Go back","primary")+Qe("new","Start from check-in"));case"new":return _a(!0);case"encore":return _a(!1,!0);case"controls":return ma("controls","Safety briefing",W_(xi));case"settings":ma("settings","Settings",X_(Ni,xi)),ga.querySelector("select").value=Ni.quality}}function Y2(r){Ee.open(r)&&(_d("replay"),Ys.reset(),ae("scrub").max=Ee.frames.length-1,Z_(),ae("motion").focus({preventScroll:!0}),qe.pockets.clear(),qe.init=!0)}function Y_(){Ee.live&&(Ee.close(),Ys.reset(),qe.pockets.clear(),qe.draw(0,"game",!0),ih(xi))}function Z_(){let r=ae("speed");r.textContent=Ee.speed+"\xD7",r.setAttribute("aria-label",r.textContent+" \xB7 Change replay speed")}function Z2(){let r=ae("motion"),t=ae("scrub");r.onclick=()=>Ee.toggle(),t.oninput=()=>{Ee.running=!1,Ee.seek(+t.value/(Qi/2)),qe.init=!0},ae("speed").onclick=()=>{Ee.speed=Ee.speed===1?.35:Ee.speed===.35?.65:1,Z_()},ae("leave-reel").onclick=Y_,addEventListener("keydown",e=>{We==="replay"&&(e.code==="Space"&&(e.preventDefault(),e.repeat||Ee.toggle()),["ArrowLeft","ArrowRight"].includes(e.code)&&document.activeElement!==t&&(e.preventDefault(),Ee.seek(Ee.position+(e.code==="ArrowLeft"?-.4:.4)),qe.init=!0))})}function J2(r){Ee.update(r),ae("scrub").value=Math.round(Ee.position*Qi/2),ae("scrub").setAttribute("aria-valuetext",Ee.position.toFixed(1)+" seconds");let t=Ee.running?"\u2161":"\u25B6";ae("motion").textContent!==t&&(ae("motion").textContent=t),ae("motion").setAttribute("aria-label",Ee.running?"Pause replay":"Play replay"),(qe.init||Ee.running||Ee.position!==qe.prior)&&(qe.draw(r*Ee.speed,"replay"),Ys.render(r,!0),qe.prior=Ee.position)}function J_(){ae("hud").classList.toggle("large-cc",Ni.large),document.documentElement.classList.toggle("reduce",Ni.reduce),ae("hud").classList.toggle("no-tips",!Ni.tips)}function K2(){ae("play").onclick=()=>_a(),ae("pause").onclick=va,ae("learn").onclick=()=>ih("controls"),document.querySelector("[data-options]").onclick=()=>ih("settings"),ga.addEventListener("click",r=>{let t=r.target.closest("[data-go]");t&&ih(t.dataset.go)}),ga.addEventListener("input",r=>{let t=r.target,e=t.dataset.opt;!e||!Object.hasOwn(Ni,e)||(Ni[e]=t.type==="checkbox"?t.checked:t.type==="range"?+t.value:t.value,ji.settings(),$i.refresh(),J_(),e==="quality"&&(qe.configure(),qe.draw(0,xi==="title"?"title":"game",!0)))}),document.addEventListener("keydown",r=>{if(r.key!=="Tab")return;let t=We==="replay"?ae("reel"):ae("over").hidden?null:ga;if(!t)return;let e=[...t.querySelectorAll("button,input,select,a[href]")],n=e[0],i=e.at(-1),s=document.activeElement;(r.shiftKey&&s===n||!r.shiftKey&&s===i||!t.contains(s))&&(r.preventDefault(),(r.shiftKey?i:n)?.focus())}),Z2()}function K_(r){let t=Math.max(0,Math.min(.1,(r-Q0)/1e3));Q0=r;let e=xd.read(qe.screen(Pe.s.x,Pe.s.y).x);if(We==="game"&&!xa){for(gd+=t;gd+1e-10>=1/Qi;)Pe.step(...e),Ee.sample(),gd-=1/Qi;md+=t,md>.65&&(md=0,vd()),$i.update(t,Pe.s),qe.draw(t,"game"),Ys.render(t),Pe.s.show===4&&tm()}else We==="title"&&!xa?qe.draw(t,"title"):We==="replay"&&!xa&&J2(t);X2(r,We,Pe,xi),requestAnimationFrame(K_)}async function $2(){let[r]=await Promise.all([oh.load("./packed.wasm"),Promise.race([Promise.allSettled(['900 48px "Barlow Condensed"','italic 900 48px "Barlow Condensed"','600 16px "IBM Plex Mono"'].map(t=>document.fonts?.load(t))),new Promise(t=>setTimeout(t,1800))])]);$i=new ld(Ni),Pe=r,qe=new ad(ae("world"),Pe,Ni),xd=new cd(ae("world"),{escape:q2,play:()=>_a(),isTitle:()=>We==="title",cancel:()=>{We==="game"&&va()}}),Ee=new pd(Pe),Ys=new dd(Pe,qe,xd,Ni),gi=ji.open(Pe),K2(),J_(),addEventListener("resize",()=>{qe.resize(),xa||qe.draw(0,We==="title"||xi==="title"?"title":We==="replay"?"replay":"game",!0)}),addEventListener("pagehide",()=>{We==="game"&&(Pe.disarm(),vd())}),document.addEventListener("visibilitychange",()=>{document.hidden&&We==="game"&&va(),document.hidden&&We==="replay"&&(Ee.running=!1)}),ae("world").addEventListener("webglcontextlost",t=>{t.preventDefault(),We==="game"&&va(),xa=!0,ae("load").hidden=!1,ae("load").querySelector("h2").textContent="One moment, please.",ae("loadMsg").innerHTML='The display disconnected. <button id="retry">Reload the terminal</button>',ae("retry").onclick=()=>location.reload()}),ae("world").addEventListener("webglcontextrestored",()=>location.reload()),ae("load").hidden=!0,q_(),qe.draw(0,"title",!0),requestAnimationFrame(K_)}$2().catch(r=>{console.error(r),ae("load").hidden=!1,ae("load").querySelector("h2").textContent="The belt has stopped.";let t=r.code==="download"?"Flight data could not download. Check your connection and retry.":r.code==="wasm"?"Flight data could not start. Check that WebAssembly is supported and enabled.":/WebGL|context/i.test(r.message)?"Graphics could not start. Enable WebGL 2 and hardware acceleration.":"The terminal could not start. Check your connection and try reloading.";ae("loadMsg").innerHTML=t+'<br><button id="retry">Retry</button> or <a href="../">return to the terminal \u2197</a>',ae("retry").onclick=()=>location.reload()});
