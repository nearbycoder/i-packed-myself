import { T } from './atelier.js'

// One optical pass, used only on capable devices. Work in scene-linear HDR.
// The depth texture gives each contact a small occlusion shadow. The narrow
// band around the playable ribbon stays sharp from edge to edge.
export class Lens {
  constructor(renderer) {
    this.renderer = renderer
    this.camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.scene = new T.Scene()
    this.target = new T.WebGLRenderTarget(16, 16, {
      type: T.HalfFloatType,
      depthBuffer: true,
      samples: 4,
      depthTexture: new T.DepthTexture(16, 16, T.UnsignedIntType),
    })
    this.uniforms = {
      image: { value: this.target.texture },
      zBuffer: { value: this.target.depthTexture },
      invSize: { value: new T.Vector2() },
      projection: { value: new T.Vector2() },
      nearFar: { value: new T.Vector2() },
      distanceInFocus: { value: 10 },
      clarity: { value: 1 },
    }
    const material = new T.ShaderMaterial({
      uniforms: this.uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `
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
      `,
    })
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2), material)
    this.quad.frustumCulled = false
    this.scene.add(this.quad)
  }
  draw(scene, camera, distance, still) {
    const r = this.renderer,
      u = this.uniforms
    const w = r.domElement.width,
      h = r.domElement.height
    this.target.setSize(w, h)
    u.invSize.value.set(1 / w, 1 / h)
    u.projection.value.set(1 / camera.projectionMatrix.elements[0], 1 / camera.projectionMatrix.elements[5])
    u.nearFar.value.set(camera.near, camera.far)
    u.distanceInFocus.value = distance
    u.clarity.value = still ? 0.8 : 1.2
    r.setRenderTarget(this.target)
    r.render(scene, camera)
    r.setRenderTarget(null)
    r.render(this.scene, this.camera)
  }
}
