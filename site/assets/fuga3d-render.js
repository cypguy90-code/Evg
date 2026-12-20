// La Fuga (QG) : rendu Three.js. ÉTAPE 1 : scène, route, caméra (+ formes provisoires pour rester jouable).
// Lit l'état g de la simulation sans jamais le modifier. Réglages : window.FUGA3D_CFG.
import * as THREE from "three";

export function create(CFG) {
  const road2d = document.getElementById("f-road");
  const stage = road2d.parentElement;
  const canvas = document.createElement("canvas");
  canvas.id = "f-3d";
  canvas.setAttribute("aria-hidden", "true");
  stage.insertBefore(canvas, road2d);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = CFG.exposure;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CFG.camera.fov, 1, 0.3, 1400);
  const reduced = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } })();
  const LW = CFG.laneW;
  const ROAD_HALF = LW * 1.14;

  // ---------- monde courbé : x += bend·z², y -= drop·z² (le gameplay reste droit) ----------
  const curve = { uBend: { value: 0 }, uDrop: { value: CFG.curve.drop }, uCamZ: { value: 0 } };
  function curved(mat) {
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, curve);
      sh.vertexShader = "uniform float uBend;uniform float uDrop;uniform float uCamZ;\n" + sh.vertexShader.replace(
        "#include <project_vertex>",
        `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
mvPosition = instanceMatrix * mvPosition;
#endif
vec4 wpos = modelMatrix * mvPosition;
float dz = max(0.0, uCamZ - wpos.z);
wpos.x += uBend * dz * dz;
wpos.y -= uDrop * dz * dz;
mvPosition = viewMatrix * wpos;
gl_Position = projectionMatrix * mvPosition;`,
      );
    };
    mat.customProgramCacheKey = () => "curved";
    return mat;
  }
  const lambert = (o) => curved(new THREE.MeshLambertMaterial(o));
  const basic = (o) => curved(new THREE.MeshBasicMaterial(Object.assign({ toneMapped: false }, o)));

  // ---------- lumières : une directionnelle + une hémisphérique ----------
  const hemi = new THREE.HemisphereLight(0xffc4e8, 0x2a1638, 1.1);
  const sun = new THREE.DirectionalLight(0xffb48a, 1.4);
  sun.position.set(-30, 40, -60);
  scene.add(hemi, sun);

  // ---------- ciel : dégradé coucher de soleil → nuit (couleurs de sky()) ----------
  const C = (h) => new THREE.Color(h);
  const skyU = {
    d0: { value: C("#301557") }, d1: { value: C("#b8388f") }, d2: { value: C("#ff8860") }, d3: { value: C("#ffcb72") },
    n0: { value: C("#060c27") }, n1: { value: C("#21205d") }, n2: { value: C("#663394") }, n3: { value: C("#ea4380") },
    night: { value: 0 },
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyU,
    vertexShader: "varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying float h;uniform vec3 d0,d1,d2,d3,n0,n1,n2,n3;uniform float night;
      vec3 ramp(vec3 a,vec3 b,vec3 c,vec3 d,float t){return t<.333?mix(d,c,t*3.):t<.666?mix(c,b,(t-.333)*3.):mix(b,a,(t-.666)*3.);}
      void main(){float t=clamp(h/.45,0.,1.);vec3 day=ramp(d0,d1,d2,d3,t),nt=ramp(n0,n1,n2,n3,t);gl_FragColor=vec4(mix(day,nt,night),1.);}`,
  }));
  sky.renderOrder = -10;
  scene.add(sky);

  // soleil synthwave rayé (il descend sous l'horizon à la tombée de la nuit)
  const sunU = { night: { value: 0 } };
  const sunDisc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: sunU,
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v;uniform float night;void main(){vec2 p=v*2.-1.;float r=length(p);if(r>1.)discard;
      float y=v.y;vec3 c=mix(vec3(1.,.3,.45),vec3(1.,.97,.65),y);
      if(y<.55){float s=fract(y*11.);if(s<(.55-y)*1.6)discard;}
      float glow=smoothstep(1.,.85,r);gl_FragColor=vec4(c,glow*(1.-night*.25));}`,
  }));
  sunDisc.scale.setScalar(CFG.sky.sunSize);
  sunDisc.renderOrder = -9;
  scene.add(sunDisc);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(9, 24), new THREE.MeshBasicMaterial({ color: 0xfff2d6, transparent: true, opacity: 0, depthWrite: false }));
  moon.renderOrder = -9;
  scene.add(moon);

  // étoiles
  const starGeo = new THREE.BufferGeometry();
  const sp = new Float32Array(CFG.sky.stars * 3);
  for (let i = 0; i < CFG.sky.stars; i++) {
    const a = Math.random() * Math.PI - Math.PI / 2, e = 0.08 + Math.random() * 0.9;
    sp[i * 3] = Math.sin(a) * Math.cos(e) * 1000; sp[i * 3 + 1] = Math.sin(e) * 1000; sp[i * 3 + 2] = -Math.cos(a) * Math.cos(e) * 1000;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false }));
  stars.renderOrder = -9;
  scene.add(stars);

  // ---------- skyline de Saragosse (InstancedMesh, fenêtres émissives) ----------
  const winTex = (() => {
    const cv = document.createElement("canvas"); cv.width = 64; cv.height = 128;
    const x = cv.getContext("2d");
    x.fillStyle = "#000"; x.fillRect(0, 0, 64, 128);
    for (let r = 0; r < 16; r++) for (let k = 0; k < 4; k++) if (Math.random() > 0.3) { x.fillStyle = Math.random() < 0.5 ? "#ffbf6b" : "#ff8683"; x.fillRect(6 + k * 15, 4 + r * 8, 7, 3); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  })();
  const skyline = [];
  for (const [layer, color, dist, n] of [[0, "#65235e", 260, 70], [1, "#211437", 420, 90]]) {
    const mat = lambert({ color: C(color), emissive: 0xffffff, emissiveMap: winTex, emissiveIntensity: layer ? 0.5 : 0.8 });
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), mat, n);
    const m = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1, w = 14 + Math.random() * 22, h = (layer ? 30 : 18) + Math.random() * (layer ? 70 : 45);
      const x = side * (ROAD_HALF + 28 + Math.random() * 120 + layer * 60), z = -(40 + (i / n) * dist + Math.random() * 20);
      m.compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion(), new THREE.Vector3(w, h, w * 0.8));
      im.setMatrixAt(i, m);
    }
    scene.add(im);
    skyline.push(im);
  }

  // Basílica del Pilar au loin : nef, dômes verts et jaunes, quatre tours.
  const pilar = new THREE.Group();
  {
    const stone = lambert({ color: 0x3a2346 }), tile = lambert({ color: 0x1f5a4a }), gold = lambert({ color: 0x7a5a24 });
    const nave = new THREE.Mesh(new THREE.BoxGeometry(60, 26, 28), stone); nave.position.y = 13; pilar.add(nave);
    for (const [x, r, m] of [[0, 9, tile], [-17, 6, gold], [17, 6, gold], [-8.5, 4.5, tile], [8.5, 4.5, tile]]) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), m); d.position.set(x, 26 + r * 0.5, 0); pilar.add(d);
      const l = new THREE.Mesh(new THREE.ConeGeometry(r * 0.2, r * 1.1, 8), stone); l.position.set(x, 26 + r * 1.6, 0); pilar.add(l);
    }
    for (const x of [-28, 28]) for (const z of [-12, 12]) { const t = new THREE.Mesh(new THREE.BoxGeometry(5, 58, 5), stone); t.position.set(x, 29, z); pilar.add(t); }
  }
  pilar.position.set(CFG.sky.pilarX, 0, -CFG.sky.pilarZ);
  scene.add(pilar);

  // ---------- route infinie en tronçons recyclés ----------
  const SEG = CFG.road.segment, NSEG = CFG.road.segments;
  const roadMat = [curved(new THREE.MeshPhongMaterial({ color: 0x292339, shininess: 4, specular: 0x111111 })), curved(new THREE.MeshPhongMaterial({ color: 0x2e263e, shininess: 4, specular: 0x111111 }))];
  const kerbMat = [basic({ color: 0xff3a84 }), basic({ color: 0xffcf91 })];
  const darkMat = lambert({ color: 0x110f28 });
  const neonMat = basic({ color: 0xe259bd });
  const dashMat = basic({ color: 0xf9deb7 });
  const wetMat = basic({ color: 0xa964c7, transparent: true, opacity: 0.18, depthWrite: false });
  const plane = (w, l) => new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2);
  const segs = [];
  for (let i = 0; i < NSEG; i++) {
    const g = new THREE.Group();
    const asphalt = new THREE.Mesh(plane(LW * 2, SEG), roadMat[0]);
    g.add(asphalt);
    const kerbs = [], dashes = [], wets = [];
    for (const d of [-1, 1]) {
      const k = new THREE.Mesh(plane(LW * 0.07, SEG), kerbMat[0]); k.position.set(d * LW * 1.005, 0.02, 0); g.add(k); kerbs.push(k);
      const da = new THREE.Mesh(plane(LW * 0.02, SEG * 0.55), dashMat); da.position.set(d * LW * 0.335, 0.02, 0); g.add(da); dashes.push(da);
      const w = new THREE.Mesh(plane(LW * 0.12, SEG * 0.7), wetMat); w.position.set(d * LW * 0.78, 0.025, 0); g.add(w); wets.push(w);
    }
    scene.add(g);
    segs.push({ g, asphalt, kerbs, dashes, wets });
  }

  // Ce qui ne change pas d'un tronçon à l'autre : une seule bande sur toute la longueur (moins d'appels de dessin).
  {
    const L = SEG * NSEG + 40, zc = -L / 2 + 20;
    const sideMat = lambert({ color: 0x1a0f2c });
    for (const d of [-1, 1]) {
      const dk = new THREE.Mesh(plane(LW * 0.1, L), darkMat); dk.position.set(d * LW * 1.09, 0.01, zc);
      const ne = new THREE.Mesh(plane(LW * 0.02, L), neonMat); ne.position.set(d * LW * 1.13, 0.03, zc);
      const sd = new THREE.Mesh(plane(80, L), sideMat); sd.position.set(d * (ROAD_HALF + 40), -0.02, zc);
      scene.add(dk, ne, sd);
    }
  }

  // ---------- formes provisoires (remplacées à l'étape 2) ----------
  const carGeo = (() => {
    const body = new THREE.BoxGeometry(1.9, 0.7, 4.2).translate(0, 0.55, 0);
    const cab = new THREE.BoxGeometry(1.6, 0.6, 2.1).translate(0, 1.15, 0.3);
    return [body, cab];
  })();
  const carMats = new Map();
  const carMat = (hex) => { if (!carMats.has(hex)) carMats.set(hex, lambert({ color: C(hex) })); return carMats.get(hex); };
  const glassMat = lambert({ color: 0x1a1430 });
  function makeCar(hex) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(carGeo[0], carMat(hex)), new THREE.Mesh(carGeo[1], glassMat));
    for (const d of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.05), basic({ color: 0xff3a5a })); l.position.set(d * 0.65, 0.65, 2.11); g.add(l); }
    g.userData.paint = g.children[0];
    scene.add(g);
    return g;
  }
  const hero = makeCar("#fb3387");
  const chase = makeCar("#dadff9");
  const sirens = [0xff255c, 0x19c7ff].map((c, i) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.3), basic({ color: c })); s.position.set(i ? 0.3 : -0.3, 1.55, 0.3); return s; });
  chase.add(...sirens);
  const orbGeo = new THREE.IcosahedronGeometry(0.7, 1), orbMat = basic({ color: 0x43ffee });
  const herseGeo = new THREE.BoxGeometry(LW * 0.55, 0.15, 0.5).translate(0, 0.08, 0), herseMat = basic({ color: 0xe42056 });
  const EMOJI = { beer: "🍺", ring: "💍", dress: "👰", bottle: "🍾", pills: "💊", striker: "⚽", cake: "🎂", duck: "🦆", slipper: "🩴", ball: "⚽", kebab: "🥙" };
  const emojiTex = new Map();
  function emoji(type) {
    if (emojiTex.has(type)) return emojiTex.get(type);
    const cv = document.createElement("canvas"); cv.width = cv.height = 128;
    const x = cv.getContext("2d"); x.font = "96px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(EMOJI[type] || "❓", 64, 70);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; emojiTex.set(type, t); return t;
  }
  const pool = { car: [], orb: [], herse: [], joke: [] };
  const used = { car: 0, orb: 0, herse: 0, joke: 0 };
  function take(kind) {
    let list = pool[kind], o = list[used[kind]];
    if (!o) {
      if (kind === "car") o = makeCar("#ff773a");
      else if (kind === "orb") { o = new THREE.Mesh(orbGeo, orbMat); scene.add(o); }
      else if (kind === "herse") { o = new THREE.Mesh(herseGeo, herseMat); scene.add(o); }
      else { o = new THREE.Sprite(new THREE.SpriteMaterial({ map: emoji("beer"), depthWrite: false })); o.scale.set(1.4, 1.4, 1); scene.add(o); }
      list.push(o);
    }
    used[kind]++;
    o.visible = true;
    return o;
  }

  // ---------- taille, résolution dynamique ----------
  let scale = 1, slow = 0, fast = 0, lastT = 0, cw = 0, ch = 0;
  function fit() {
    const w = road2d.clientWidth, h = road2d.clientHeight;
    canvas.style.left = road2d.offsetLeft + "px"; canvas.style.top = road2d.offsetTop + "px";
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    const dpr = Math.min(CFG.maxDpr, devicePixelRatio || 1) * scale;
    if (w !== cw || h !== ch || renderer.getPixelRatio() !== dpr) {
      cw = w; ch = h;
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    }
  }
  function adapt(now) {
    if (lastT) {
      const ms = now - lastT;
      if (ms > CFG.perf.slowMs) { if (++slow > 8 && scale > CFG.perf.minScale) { scale = Math.max(CFG.perf.minScale, scale * 0.85); slow = 0; } fast = 0; }
      else if (ms < CFG.perf.fastMs) { if (++fast > 180 && scale < 1) { scale = Math.min(1, scale * 1.1); fast = 0; } slow = 0; }
    }
    lastT = now;
  }

  // ---------- rendu d'une image ----------
  const camPos = new THREE.Vector3(0, CFG.camera.height, CFG.camera.back), look = new THREE.Vector3();
  const tmpC = new THREE.Color();
  let fov = CFG.camera.fov, lastWet = null, active = false;
  function render(g, bend) {
    if (!active) { active = true; canvas.style.display = "block"; }
    const now = performance.now();
    adapt(now);
    fit();
    const t = g.t, night = Math.min(1, Math.max(0, (t - 20) / 45));
    curve.uBend.value = bend * CFG.curve.bend;

    // ciel, soleil, lune, étoiles
    skyU.night.value = night;
    sunDisc.position.set(CFG.sky.sunX - bend * 40, CFG.sky.sunY - night * CFG.sky.sunY * 1.3, -900);
    moon.position.set(CFG.sky.sunX + 60, 150, -880); moon.material.opacity = Math.max(0, (night - 0.44) / 0.56);
    stars.material.opacity = night;
    for (const s of skyline) s.material.emissiveIntensity = (s === skyline[0] ? 0.5 : 0.3) + night * 0.7;
    hemi.intensity = 1.1 - night * 0.5; sun.intensity = 1.4 * (1 - night * 0.8);
    tmpC.set(0xffb48a).lerp(C("#8c7cff"), night); sun.color.copy(tmpC);

    // route : chaque tronçon porte le numéro absolu du morceau de chaussée qu'il représente
    const wet = t > 56;
    if (wet !== lastWet) {
      lastWet = wet;
      for (const m of roadMat) { m.shininess = wet ? CFG.road.wetShine : 4; m.specular.set(wet ? 0x6a5a9a : 0x111111); }
      neonMat.color.set(wet ? 0x56eafa : 0xe259bd);
    }
    const off = g.m % SEG;
    for (let i = 0; i < NSEG; i++) {
      const s = segs[i], zc = -(i * SEG - off) + SEG / 2 - SEG;
      s.g.position.z = zc;
      const n = Math.floor((g.m - zc) / SEG);
      s.asphalt.material = roadMat[n & 1];
      for (const k of s.kerbs) k.material = kerbMat[n & 1];
      for (const d of s.dashes) d.visible = n % 3 !== 0;
      for (const w of s.wets) { w.visible = wet; w.scale.x = 0.7 + 0.3 * Math.sin(i * 0.36 + g.m * 0.13); }
    }

    // héros et poursuivant (formes provisoires)
    const hx = g.x * LW;
    hero.position.set(hx, 0, 0);
    hero.rotation.set(0, -Math.max(-0.35, Math.min(0.35, g.v * 0.06)), Math.max(-0.08, Math.min(0.08, g.v * 0.02)));
    hero.visible = !(g.safe > 0) || Math.sin(t * 28) > -0.3;
    chase.visible = !!g.chase;
    if (g.chase) { chase.position.set(g.tail * LW, 0, 6); sirens[0].visible = t * 6 % 1 < 0.5; sirens[1].visible = !sirens[0].visible; }

    // objets de la simulation (o.z en mètres devant Thomas)
    used.car = used.orb = used.herse = used.joke = 0;
    for (const o of g.objects) {
      if (o.z < -12 || o.z > CFG.drawDistance) continue;
      const x = o.x * LW, z = -o.z;
      if (o.type === "cop" && t >= 30) { const h = take("herse"); h.position.set(x, 0, z); }
      else if (o.type === "orb") { const b = take("orb"); b.position.set(x, 1.1, z); b.rotation.y = t * 2; }
      else if (EMOJI[o.type]) { const s = take("joke"); s.material.map = emoji(o.type); s.position.set(x, 0.9, z); }
      else { const c = take("car"); c.position.set(x, 0, z); c.userData.paint.material = carMat(o.type === "cop" ? "#dadff9" : o.color || "#ff773a"); }
    }
    for (const k in pool) for (let i = used[k]; i < pool[k].length; i++) pool[k][i].visible = false;

    // caméra de poursuite amortie, qui suit g.camera ; FOV 60 → 72 en nitro ; secousse
    const tx = g.camera * LW * CFG.camera.follow;
    camPos.x += (tx - camPos.x) * Math.min(1, CFG.camera.damping);
    camPos.y = CFG.camera.height; camPos.z = CFG.camera.back;
    camera.position.copy(camPos);
    if (g.shake > 0 && !reduced) { camera.position.x += CFG.camera.shake * Math.sin(t * 125); camera.position.y += CFG.camera.shake * 0.75 * Math.cos(t * 145); }
    look.set(camPos.x * 0.55, CFG.camera.lookY, -CFG.camera.lookAhead);
    camera.lookAt(look);
    const want = g.boost > 0 ? CFG.camera.fovNitro : CFG.camera.fov;
    fov += (want - fov) * 0.08;
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    curve.uCamZ.value = camera.position.z;
    sky.position.copy(camera.position);
    stars.position.copy(camera.position);

    renderer.render(scene, camera);
    return true;
  }
  function hide() { if (active) { active = false; canvas.style.display = "none"; } }
  function dispose() {
    hide();
    scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { x.map?.dispose?.(); x.dispose?.(); }); });
    winTex.dispose();
    renderer.dispose();
    canvas.remove();
  }
  window.addEventListener("resize", () => { cw = 0; });
  return { render, hide, dispose, get scale() { return scale; }, renderer };
}
