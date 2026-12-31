const _boxintro = function _1(md){return(
md`# Strong Glueless Lazer Cut Box`
)};
const _boxviewer = function _boxViewer(THREE, invalidation)
{
  const element = document.createElement("div");
  element.style.cssText = [
    "position:relative",
    "width:100%",
    "height:min(360px, 55vh)",
    "min-height:220px",
    "box-sizing:border-box",
    "border-radius:8px",
    "overflow:hidden",
    "border:1px solid var(--theme-foreground-fainter, rgba(0,0,0,.12))",
    "background:var(--theme-background-b, #f4efe6)",
    "cursor:grab",
    "touch-action:none",
    "user-select:none"
  ].join(";");
  const hint = document.createElement("div");
  hint.textContent = "drag to orbit · scroll to zoom";
  hint.style.cssText = "position:absolute;right:10px;bottom:8px;font:11px/1.2 var(--monospace, monospace);color:var(--theme-foreground-faint, rgba(0,0,0,.45));pointer-events:none;opacity:.8";
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (error) {
    element.textContent = "3D preview needs WebGL.";
    element.appendChild(hint);
    return { element, update() {} };
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  element.appendChild(renderer.domElement);
  element.appendChild(hint);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 5000);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x9c8975, 2.1);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff1dc, 3.0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  scene.add(key);
  scene.add(key.target);
  const fill = new THREE.DirectionalLight(0xc4dbff, 1.0);
  scene.add(fill);
  scene.add(fill.target);
  const under = new THREE.DirectionalLight(0xfff1dc, 0.7);
  scene.add(under);
  scene.add(under.target);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShadowMaterial({ opacity: 0.2 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const wood = new THREE.MeshStandardMaterial({ color: 0xdfb17a, roughness: 0.74, metalness: 0, side: THREE.DoubleSide });
  const combMat = new THREE.MeshStandardMaterial({ color: 0xb47d48, roughness: 0.7, metalness: 0, side: THREE.DoubleSide });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x5c3e22, transparent: true, opacity: 0.55 });
  const engraveMat = new THREE.LineBasicMaterial({ color: 0x3b2414 });
  const box = new THREE.Group();
  scene.add(box);

  const target = new THREE.Vector3();
  let radius = 100;
  let theta = 0.65;
  let phi = 0.45;
  const phiMin = -Math.PI / 2 + 0.01;
  const phiMax = Math.PI / 2 - 0.01;
  let zoom = 1;
  let viewWidth = 0;
  let viewHeight = 0;
  let ready = false;

  const placeCamera = () => {
    const halfV = Math.tan((camera.fov * Math.PI) / 360);
    const halfH = halfV * camera.aspect;
    const dist = (radius * 0.95) / Math.sin(Math.atan(Math.min(halfV, halfH))) * zoom;
    const horizontal = Math.cos(phi) * dist;
    camera.position.set(
      target.x + horizontal * Math.sin(theta),
      target.y + Math.sin(phi) * dist,
      target.z + horizontal * Math.cos(theta)
    );
    camera.near = Math.max(0.1, dist / 100);
    camera.far = Math.max(5000, dist * 20);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
  };
  const render = () => {
    if (!ready || !viewWidth || !viewHeight) return;
    renderer.render(scene, camera);
  };
  const resize = () => {
    const w = Math.max(1, element.clientWidth || 640);
    const h = Math.max(1, element.clientHeight || 340);
    if (w === viewWidth && h === viewHeight) return;
    viewWidth = w;
    viewHeight = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    placeCamera();
    render();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(element);

  const canvas = renderer.domElement;
  let drag = null;
  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
    element.style.cursor = "grabbing";
    event.preventDefault();
  };
  const onPointerMove = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    theta -= dx * 0.008;
    phi = Math.max(phiMin, Math.min(phiMax, phi + dy * 0.008));
    placeCamera();
    render();
  };
  const endDrag = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    drag = null;
    try {
      canvas.releasePointerCapture(event.pointerId);
    } catch {}
    element.style.cursor = "grab";
  };
  const onWheel = (event) => {
    event.preventDefault();
    zoom = Math.max(0.45, Math.min(2.4, zoom * Math.exp(event.deltaY * 0.001)));
    placeCamera();
    render();
  };
  const onDoubleClick = () => {
    theta = 0.65;
    phi = 0.45;
    zoom = 1;
    placeCamera();
    render();
  };
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", onDoubleClick);

  const addLoop = (path, points, project) => {
    for (let i = 0; i < points.length; i++) {
      const [x, y] = project(points[i][0], points[i][1]);
      if (i === 0) path.moveTo(x, y);
      else path.lineTo(x, y);
    }
    path.closePath();
  };
  const shapeFrom = (part, project) => {
    const shape = new THREE.Shape();
    addLoop(shape, part.outline, project);
    for (const hole of part.holes) {
      const path = new THREE.Path();
      addLoop(path, hole, project);
      shape.holes.push(path);
    }
    return shape;
  };
  const identity = (geometry) => geometry;
  const rotateY90 = (geometry) => geometry.rotateY(Math.PI / 2);
  const rotateXNeg90 = (geometry) => geometry.rotateX(-Math.PI / 2);
  const flat = (x, y) => [x, y];
  const addPiece = (part, project, orient, position, material, thickness, engraveZ = null) => {
    if (!part) return;
    const geometry = new THREE.ExtrudeGeometry(shapeFrom(part, project), {
      depth: thickness,
      bevelEnabled: false
    });
    orient(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const positions = [];
    for (const loop of [part.outline, ...part.holes]) {
      for (let i = 0; i < loop.length; i++) {
        const a = loop[i];
        const b = loop[(i + 1) % loop.length];
        for (const z of [0, thickness]) {
          const [ax, ay] = project(a[0], a[1]);
          const [bx, by] = project(b[0], b[1]);
          positions.push(ax, ay, z, bx, by, z);
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    orient(lineGeometry);
    mesh.add(new THREE.LineSegments(lineGeometry, edgeMat));
    if (engraveZ !== null && part.engrave?.length) {
      const z = engraveZ === 0 ? -0.03 : thickness + 0.03;
      const engraving = [];
      for (const [x1, y1, x2, y2] of part.engrave) {
        const [ax, ay] = project(x1, y1);
        const [bx, by] = project(x2, y2);
        engraving.push(ax, ay, z, bx, by, z);
      }
      const engraveGeometry = new THREE.BufferGeometry();
      engraveGeometry.setAttribute("position", new THREE.Float32BufferAttribute(engraving, 3));
      orient(engraveGeometry);
      mesh.add(new THREE.LineSegments(engraveGeometry, engraveMat));
    }
    box.add(mesh);
  };

  const update = (parts, options) => {
    const { width: W, depth: D, thickness: t, skirt } = options;
    box.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
    });
    box.clear();

    addPiece(parts.front, flat, identity, [0, 0, t], wood, t, 0);
    addPiece(parts.front, flat, identity, [0, 0, D - 2 * t], wood, t, t);
    addPiece(parts.side, (u, v) => [-u, v], rotateY90, [0, 0, 0], wood, t, 0);
    addPiece(parts.side, (u, v) => [-u, v], rotateY90, [W - t, 0, 0], wood, t, t);
    addPiece(parts.bottom, (x, y) => [x, -y], rotateXNeg90, [0, skirt, 0], wood, t, t);

    addPiece(parts.comb, (u, v) => [u - 3 * t, v], rotateY90, [-t, 0, 0], combMat, t);
    addPiece(parts.comb, (u, v) => [u - 3 * t, v], rotateY90, [W, 0, 0], combMat, t);
    addPiece(parts.comb, (u, v) => [3 * t - D - u, v], rotateY90, [-t, 0, 0], combMat, t);
    addPiece(parts.comb, (u, v) => [3 * t - D - u, v], rotateY90, [W, 0, 0], combMat, t);

    box.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(box);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const span = Math.max(size.x, size.y, size.z, 1);
    target.copy(center);
    radius = size.length() / 2;
    ground.position.y = bounds.min.y - 0.2;
    ground.scale.set(span * 3.2, span * 3.2, 1);
    key.position.set(center.x + span * 1.3, center.y + span * 2.1, center.z + span * 1.7);
    key.target.position.copy(center);
    key.target.updateMatrixWorld();
    fill.position.set(center.x - span * 1.4, center.y + span * 0.7, center.z - span * 1.0);
    fill.target.position.copy(center);
    fill.target.updateMatrixWorld();
    under.position.set(center.x - span * 0.8, center.y - span * 1.5, center.z - span * 0.8);
    under.target.position.copy(center);
    under.target.updateMatrixWorld();
    const shadowCam = key.shadow.camera;
    shadowCam.left = -span * 1.2;
    shadowCam.right = span * 1.2;
    shadowCam.top = span * 1.2;
    shadowCam.bottom = -span * 1.2;
    shadowCam.near = 0.1;
    shadowCam.far = span * 6;
    shadowCam.updateProjectionMatrix();
    ready = true;
    resize();
    placeCamera();
    render();
  };

  invalidation.then(() => {
    resizeObserver.disconnect();
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", endDrag);
    canvas.removeEventListener("pointercancel", endDrag);
    canvas.removeEventListener("wheel", onWheel);
    canvas.removeEventListener("dblclick", onDoubleClick);
    box.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
    });
    ground.geometry.dispose();
    ground.material.dispose();
    wood.dispose();
    combMat.dispose();
    edgeMat.dispose();
    engraveMat.dispose();
    renderer.dispose();
  });

  return { element, update };
};
const _box3d = function _box3d(boxViewer, viewerParts, boxOptions, dimensions){return(
(boxViewer.update(viewerParts, boxOptions(dimensions)), boxViewer.element)
)};
const _boxcontrols = function _controls(){return(
{
  thickness: { label: "wood thickness (mm)", range: [1, 6], value: 3, step: 0.1 },
  width: { label: "box width (mm)", range: [50, 300], value: 120, step: 1 },
  depth: { label: "box depth (mm)", range: [50, 300], value: 100, step: 1 },
  height: { label: "box height (mm)", range: [50, 300], value: 90, step: 1 },
  engrave: { label: "engrave Asanoha pattern", value: true, toggle: true },
  stacking: { label: "stacking tabs", value: true, toggle: true },
  fingerRatio: { label: "tenon spacing ÷ thickness", range: [1.5, 5], value: 2.5, step: 0.5 },
  tuskWidthRatio: { label: "tusk width ÷ thickness", range: [0.5, 1.5], value: 1.5, step: 0.1 },
  tuskMargin: { label: "material around tusk (mm)", range: [0.5, 5], value: 3, step: 0.5 },
  tenonRadius: { label: "tenon corner radius (mm)", range: [0, 4], value: 0.8, step: 0.1 },
  cutCorrection: { label: "45° corner cut (mm)", range: [0, 1], value: 0.2, step: 0.05 },
  skirt: { label: "bottom plate height above table (mm)", range: [3, 40], value: 3, step: 1 },
  stackDepth: { label: "stack tab depth (mm)", range: [1, 10], value: 5, step: 0.5 },
  stackWidth: { label: "stack tab width (mm)", range: [2, 10], value: 8, step: 1 },
  stackTaperRatio: { label: "stack tab taper ÷ width", range: [0, 0.45], value: 0.3, step: 0.05 },
  stackCount: { label: "stack tabs per side", range: [1, 4], value: 2, step: 1 },
  kerf: { label: "kerf (mm)", range: [0, 0.4], value: 0, step: 0.01 }
}
)};
const _boxdims = function _dimensions(Inputs,controls){return(
Inputs.form(Object.fromEntries(Object.entries(controls).map(([key, c]) => [
  key,
  c.toggle
    ? Inputs.toggle({ label: c.label, value: c.value })
    : Inputs.range(c.range, { label: c.label, value: c.value, step: c.step })
])))
)};
const _boxdimv = (G, _) => G.input(_);
const _boxfronthead = function _6(md){return(
md`## Front and back (cut 2)`
)};
const _boxfront = function _pot_front(drawPart,parts){return(
drawPart(parts.front)
)};
const _boxsidehead = function _8(md){return(
md`## Sides (cut 2)`
)};
const _boxside = function _pot_side(drawPart,parts){return(
drawPart(parts.side)
)};
const _boxbottomhead = function _10(md){return(
md`## Bottom (cut 1)`
)};
const _boxbottom = function _pot_bottom(drawPart,parts){return(
drawPart(parts.bottom)
)};
const _boxcombhead = function _12(md){return(
md`## Corner tusk comb (cut 4)`
)};
const _boxcomb = function _pot_comb(drawPart,parts){return(
drawPart(parts.comb)
)};
const _boxoptions = function _boxOptions(){return(
(dimensions) => ({
  ...dimensions,
  fingerWidth: dimensions.fingerRatio * dimensions.thickness,
  tuskWidth: dimensions.tuskWidthRatio * dimensions.thickness,
  stackTaper: dimensions.stackTaperRatio * dimensions.stackWidth
})
)};
const _boxparts = function _parts(plantBox,boxOptions,dimensions){return(
plantBox(boxOptions(dimensions))
)};
const _boxnominal = function _nominalBox(plantBox,boxOptions){return(
(dimensions) => plantBox({ ...boxOptions(dimensions), kerf: 0 })
)};
const _boxviewparts = function _viewerParts(nominalBox,dimensions){return(
nominalBox(dimensions)
)};
const _boxhow = function _20(md){return(
md`## Features

Each part is a list of closed outlines, made before anything is drawn.

- **Corners.** Each vertical edge is split into an odd number of equal cells; every second cell is a tenon.
  A wall's tenons and the mortise wall's holes are made from the same cell list. Tenon tips are rounded by
  \`tenonRadius\` (default 0.8 mm), clamped to fit the tenon and stay clear of the tusk holes.
- **Enclosed mortises.** The mortise wall keeps a full-thickness border in front of the tenon wall, so every
  mortise is a closed hole rather than an open notch.
- **Tusk holes and combs.** Each corner tenon has one hole one material thickness deep, flush with the
  mortise wall's outer face. Its width and the wood left around it are options. The holes on an edge line up,
  and one comb lies flat on the outer face, is glued there, and threads them at once. Its crossbar is one
  material thickness wide, flush with the perpendicular wall face, and spans the corner tenon interval top
  to bottom. Its teeth are two thicknesses deep, protruding one thickness past the hole.
- **Bottom plate.** The plate is raised by the skirt height. Its tenons are flush: one thickness deep, sitting
  in enclosed mortises in the lower part of the walls with no tusk holes or bottom combs, since the walls trap
  the plate. The raised plate leaves room under it for the stack tabs of a box below.
- **Stacking.** With \`stacking\` on, each side wall loses the same trapezoid spaces from its bottom edge
  that it gains as tabs on top; the taper makes them easier to seat. Stack tabs are rounded by the same
  \`tenonRadius\`, clamped to fit the tab tip, and the bottom notches are rounded by the same radius so the
  profiles match. The outer stack tabs sit near the corners of each edge, and the grooves sit between the
  bottom-plate tenons, so when the bottom plate is low the groove passes in front of the plate edge and the
  plate backs the stack tab. Switched off, the top and bottom edges are plain and the stack options do nothing.
- **Engraving.** With \`engrave\` on, the front, side and bottom faces get Asanoha linework: a triakis
  triangular lattice with one vertex on the face centre, cut off at the face edges and around holes and
  notches. The bottom plate is flipped so its engraving faces up into the box.
- **Kerf.** Outlines move outwards by half a kerf and holes get smaller by half a kerf.
- **45° corner cut.** Every inside corner of a cut path gets a small slit along the diagonal into the
  material, clamped so it cannot leave the part or cross another cut.`
)};
const _boxasanoha = function _asanohaLines()
{
  return (x0, y0, x1, y1) => {
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const hw = (x1 - x0) / 2;
    const hh = (y1 - y0) / 2;
    if (!(hw > 2 && hh > 2)) return [];
    const L = 20;
    const hx = (L * Math.sqrt(3)) / 2;
    const off = (k) => ((k % 2) + 2) % 2 ? L / 2 : 0;
    const k0 = Math.floor(-hw / hx) - 2;
    const k1 = Math.ceil(hw / hx) + 2;
    const row0 = Math.floor(-hh / L) - 2;
    const row1 = Math.ceil(hh / L) + 2;
    const segs = new Map();
    const add = (ax, ay, bx, by) => {
      const ka = `${ax.toFixed(6)},${ay.toFixed(6)}`;
      const kb = `${bx.toFixed(6)},${by.toFixed(6)}`;
      const key = ka < kb ? ka + "|" + kb : kb + "|" + ka;
      if (!segs.has(key)) segs.set(key, [ax, ay, bx, by]);
    };
    const tri = (ax, ay, bx, by, px, py) => {
      add(ax, ay, bx, by);
      add(bx, by, px, py);
      add(px, py, ax, ay);
      const gx = (ax + bx + px) / 3;
      const gy = (ay + by + py) / 3;
      add(ax, ay, gx, gy);
      add(bx, by, gx, gy);
      add(px, py, gx, gy);
    };
    for (let k = k0; k < k1; k++) {
      const xa = k * hx;
      const xb = (k + 1) * hx;
      for (let j = row0; j <= row1; j++) {
        const ya = j * L + off(k);
        tri(xa, ya, xa, ya + L, xb, ya + L / 2);
        const yb = j * L + off(k + 1);
        tri(xb, yb, xb, yb + L, xa, yb + L / 2);
      }
    }
    const clip = (ax, ay, bx, by) => {
      let t0 = 0, t1 = 1;
      const dx = bx - ax;
      const dy = by - ay;
      for (const [p, q] of [[-dx, ax + hw], [dx, hw - ax], [-dy, ay + hh], [dy, hh - ay]]) {
        if (Math.abs(p) < 1e-12) {
          if (q < 0) return null;
          continue;
        }
        const r = q / p;
        if (p < 0) {
          if (r > t1) return null;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return null;
          if (r < t1) t1 = r;
        }
      }
      if (!(t1 > t0)) return null;
      return [ax + t0 * dx, ay + t0 * dy, ax + t1 * dx, ay + t1 * dy];
    };
    const out = [];
    for (const [ax, ay, bx, by] of segs.values()) {
      const c = clip(ax, ay, bx, by);
      if (c) out.push([c[0] + cx, c[1] + cy, c[2] + cx, c[3] + cy]);
    }
    return out;
  };
};
const _boxfn = function _plantBox(tabCells,offsetLoop,edgeSlots,roundCorners,asanohaPattern)
{
  return ({
    width: W = 120,
    depth: D = 100,
    height: H = 90,
    thickness: t = 3,
    fingerWidth = 2.5 * t,
    tuskWidth = 1.5 * t,
    tuskMargin = t,
    tenonRadius = 0.8,
    cutCorrection = 0.2,
    kerf = 0,
    skirt = 3,
    stackDepth = 5,
    stackWidth = 8,
    stackTaper = 0.3 * stackWidth,
    stackCount = 2,
    edgeMargin = t,
    engrave = true,
    stacking = true
  } = {}) => {
    const border = Math.max(0.5, t / 3);
    const p = t + tuskMargin;
    for (const [name, value] of Object.entries({
      width: W, depth: D, height: H, thickness: t, fingerWidth, tuskWidth, tuskMargin,
      tenonRadius, cutCorrection, kerf, skirt, stackDepth,
      stackWidth, stackTaper, stackCount, edgeMargin
    }))
      if (!Number.isFinite(value)) throw new Error(`${name} must be a finite number`);
    if (!(t > 0 && fingerWidth > 0)) throw new Error("thickness and fingerWidth must be more than 0");
    if (!(tuskWidth > 0 && tuskMargin > 0)) throw new Error("tusk width and material around it must be more than 0");
    if (!(tenonRadius >= 0 && tenonRadius <= 4)) throw new Error("tenon radius must be between 0 and 4 mm");
    if (!(W > 2 * t && D > 4 * t && H > 2 * t)) throw new Error("box is too small for this thickness");
    if (!(Number.isInteger(stackCount) && stackCount > 0)) throw new Error("stackCount must be a positive whole number");
    if (!(stackWidth > 0 && stackDepth > 0)) throw new Error("stack width and depth must be more than 0");
    if (!(stackTaper >= 0 && stackTaper < stackWidth / 2)) throw new Error("stack taper must leave a tab tip wider than 0");
    if (!(skirt > 0)) throw new Error("bottom plate height must be more than 0");
    if (!(skirt + t < H - edgeMargin)) throw new Error(`height ${H} is too small for skirt ${skirt}`);
    if (!(t - kerf > 0 && tuskWidth - kerf > 0.05)) throw new Error(`tusk width ${tuskWidth} is too small after ${kerf} kerf`);

    const minTenon = tuskWidth + 2 * tuskMargin;
    const cornerFrom = stacking ? Math.max(edgeMargin, stackDepth + edgeMargin) : edgeMargin;
    const cornerTo = H - edgeMargin;
    if (!(cornerTo - cornerFrom > fingerWidth)) throw new Error("height is too small for corner tenons");
    const cornerZ = tabCells(cornerFrom, cornerTo, fingerWidth, minTenon);

    const bottomXFrom = t + edgeMargin;
    const bottomXTo = W - t - edgeMargin;
    if (!(bottomXTo - bottomXFrom > fingerWidth)) throw new Error("width is too small for bottom tenons");
    const xEdge = stacking
      ? edgeSlots(bottomXFrom, bottomXTo, stackCount, stackWidth, 0, fingerWidth)
      : { tabs: tabCells(bottomXFrom, bottomXTo, fingerWidth, 0), notches: [] };
    const bottomX = xEdge.tabs;
    const stackX = xEdge.notches;

    const bottomYFrom = 2 * t + edgeMargin;
    const bottomYTo = D - 2 * t - edgeMargin;
    if (!(bottomYTo - bottomYFrom > fingerWidth)) throw new Error("depth is too small for bottom tenons");
    const yEdge = stacking
      ? edgeSlots(bottomYFrom, bottomYTo, stackCount, stackWidth, 0, fingerWidth)
      : { tabs: tabCells(bottomYFrom, bottomYTo, fingerWidth, 0), notches: [] };
    const bottomY = yEdge.tabs;
    const stackY = yEdge.notches;
    const tenonWidth = Math.min(
      cornerZ[0][1] - cornerZ[0][0],
      bottomX[0][1] - bottomX[0][0],
      bottomY[0][1] - bottomY[0][0]
    );
    const holeWidths = cornerZ.map(([a, b]) => b - a);
    const holeLimit = Math.min(...holeWidths.map((w) => {
      const g = (w - tuskWidth) / 2;
      return g > 0 ? (tuskMargin + g - Math.sqrt(2 * tuskMargin * g)) * 0.9 : 0;
    }));
    const filletRadius = Math.max(0, Math.min(tenonRadius, holeLimit, tenonWidth * 0.45, t * 0.9));
    const stackTipWidth = stackWidth - 2 * stackTaper;
    const stackSlant = Math.hypot(stackTaper, stackDepth);
    const stackTan = Math.tan(Math.acos(-stackTaper / stackSlant) / 2);
    const stackRadius = Math.max(0, Math.min(tenonRadius, 0.9 * stackTan * Math.min(stackTipWidth / 2, stackSlant)));

    const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    const cross2 = (ax, ay, bx, by) => ax * by - ay * bx;
    const insidePoly = (x, y, poly) => {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [ax, ay] = poly[i], [bx, by] = poly[j];
        if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
      }
      return inside;
    };
    const obstacle = (poly) => {
      const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
      return { poly, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
    };
    const notchPolygons = (outline, slots) => {
      const same = (p, x, y) => Math.abs(p[0] - x) < 1e-9 && Math.abs(p[1] - y) < 1e-9;
      const out = [];
      for (const [a, b] of slots) {
        const i = outline.findIndex((p) => same(p, a, 0));
        if (i < 0) continue;
        const j = outline.findIndex((p, k) => k > i && same(p, b, 0));
        if (j < 0) continue;
        out.push(outline.slice(i, j + 1));
      }
      return out;
    };
    const segmentIntervals = (x1, y1, x2, y2, poly) => {
      const dx = x2 - x1, dy = y2 - y1;
      const ts = [0, 1];
      for (let i = 0; i < poly.length; i++) {
        const [ax, ay] = poly[i], [bx, by] = poly[(i + 1) % poly.length];
        const ex = bx - ax, ey = by - ay;
        const den = cross2(dx, dy, ex, ey);
        if (Math.abs(den) < 1e-12) continue;
        const qx = ax - x1, qy = ay - y1;
        const tt = cross2(qx, qy, ex, ey) / den;
        const ss = cross2(qx, qy, dx, dy) / den;
        if (tt > 1e-9 && tt < 1 - 1e-9 && ss >= -1e-9 && ss <= 1 + 1e-9) ts.push(tt);
      }
      ts.sort((a, b) => a - b);
      const out = [];
      for (let i = 0; i < ts.length - 1; i++) {
        const a = ts[i], b = ts[i + 1];
        if (!(b - a > 1e-9)) continue;
        const m = (a + b) / 2;
        if (insidePoly(x1 + dx * m, y1 + dy * m, poly)) out.push([a, b]);
      }
      return out;
    };
    const subtractIntervals = (intervals, cuts) => {
      let out = intervals;
      for (const [c0, c1] of cuts) {
        const next = [];
        for (const [a, b] of out) {
          if (c1 <= a || c0 >= b) next.push([a, b]);
          else {
            if (c0 > a) next.push([a, c0]);
            if (c1 < b) next.push([c1, b]);
          }
        }
        out = next;
      }
      return out;
    };
    const clipEngraving = (segments, obstacles) => {
      const out = [];
      for (const [x1, y1, x2, y2] of segments) {
        const bx0 = Math.min(x1, x2), bx1 = Math.max(x1, x2);
        const by0 = Math.min(y1, y2), by1 = Math.max(y1, y2);
        let intervals = [[0, 1]];
        for (const ob of obstacles) {
          if (ob.x1 < bx0 || ob.x0 > bx1 || ob.y1 < by0 || ob.y0 > by1) continue;
          const cuts = segmentIntervals(x1, y1, x2, y2, ob.poly);
          if (cuts.length) intervals = subtractIntervals(intervals, cuts);
          if (!intervals.length) break;
        }
        const dx = x2 - x1, dy = y2 - y1;
        for (const [a, b] of intervals)
          if (b - a > 1e-6) out.push([x1 + dx * a, y1 + dy * a, x1 + dx * b, y1 + dy * b]);
      }
      return out;
    };
    const faceEngrave = (x0, y0, x1, y1, obstacles = []) => {
      if (!engrave || !(x1 - x0 > 4 && y1 - y0 > 4)) return [];
      const raw = asanohaPattern(x0, y0, x1, y1);
      if (!raw.length) return [];
      const near = obstacles
        .map(obstacle)
        .filter((ob) => ob.x1 > x0 && ob.x0 < x1 && ob.y1 > y0 && ob.y0 < y1);
      return clipEngraving(raw, near);
    };

    // front/back wall, sheet plane x,z
    const frontRaw = [[t, 0]];
    const frontCorners = [];
    const frontStackCorners = [];
    const frontNotchCorners = [];
    if (stacking) {
      for (const [a, b] of stackX) {
        frontRaw.push([a, 0], [a + stackTaper, stackDepth], [b - stackTaper, stackDepth], [b, 0]);
        frontNotchCorners.push([a + stackTaper, stackDepth], [b - stackTaper, stackDepth]);
      }
    }
    frontRaw.push([W - t, 0]);
    for (const [z0, z1] of cornerZ) {
      frontRaw.push([W - t, z0], [W + p, z0], [W + p, z1], [W - t, z1]);
      frontCorners.push([W + p, z0], [W + p, z1], [-p, z0], [-p, z1]);
    }
    frontRaw.push([W - t, H]);
    if (stacking) {
      for (const [a, b] of [...stackX].reverse()) {
        frontRaw.push([b, H], [b - stackTaper, H + stackDepth], [a + stackTaper, H + stackDepth], [a, H]);
        frontStackCorners.push([a + stackTaper, H + stackDepth], [b - stackTaper, H + stackDepth]);
      }
    }
    frontRaw.push([t, H]);
    for (const [z0, z1] of [...cornerZ].reverse()) frontRaw.push([t, z1], [-p, z1], [-p, z0], [t, z0]);
    frontRaw.push([t, 0]);
    const frontPts = roundCorners(roundCorners(frontRaw, filletRadius, frontCorners), stackRadius,
      [...frontStackCorners, ...frontNotchCorners]);

    const frontHoles = [];
    for (const [a, b] of bottomX) frontHoles.push(rect(a, skirt, b, skirt + t));
    for (const [z0, z1] of cornerZ) {
      const zc = (z0 + z1) / 2;
      frontHoles.push(rect(-t, zc - tuskWidth / 2, 0, zc + tuskWidth / 2));
      frontHoles.push(rect(W, zc - tuskWidth / 2, W + t, zc + tuskWidth / 2));
    }

    // side wall, sheet plane y,z
    const sideRaw = [[0, 0]];
    const sideStackCorners = [];
    const sideNotchCorners = [];
    if (stacking) {
      for (const [a, b] of stackY) {
        sideRaw.push([a, 0], [a + stackTaper, stackDepth], [b - stackTaper, stackDepth], [b, 0]);
        sideNotchCorners.push([a + stackTaper, stackDepth], [b - stackTaper, stackDepth]);
      }
    }
    sideRaw.push([D, 0], [D, H]);
    if (stacking) {
      for (const [a, b] of [...stackY].reverse()) {
        sideRaw.push([b, H], [b - stackTaper, H + stackDepth], [a + stackTaper, H + stackDepth], [a, H]);
        sideStackCorners.push([a + stackTaper, H + stackDepth], [b - stackTaper, H + stackDepth]);
      }
    }
    sideRaw.push([0, H], [0, 0]);
    const sidePts = roundCorners(sideRaw, stackRadius, [...sideStackCorners, ...sideNotchCorners]);

    const sideHoles = [];
    for (const [z0, z1] of cornerZ) {
      sideHoles.push(rect(t, z0, 2 * t, z1));
      sideHoles.push(rect(D - 2 * t, z0, D - t, z1));
    }
    for (const [a, b] of bottomY) sideHoles.push(rect(a, skirt, b, skirt + t));

    // bottom plate, sheet plane x,y
    const bottomRaw = [[t, 2 * t]];
    const bottomCorners = [];
    for (const [a, b] of bottomX) {
      bottomRaw.push([a, 2 * t], [a, t], [b, t], [b, 2 * t]);
      bottomCorners.push([a, t], [b, t], [a, D - t], [b, D - t]);
    }
    bottomRaw.push([W - t, 2 * t]);
    for (const [a, b] of bottomY) {
      bottomRaw.push([W - t, a], [W, a], [W, b], [W - t, b]);
      bottomCorners.push([0, a], [0, b], [W, a], [W, b]);
    }
    bottomRaw.push([W - t, D - 2 * t]);
    for (const [a, b] of [...bottomX].reverse()) bottomRaw.push([b, D - 2 * t], [b, D - t], [a, D - t], [a, D - 2 * t]);
    bottomRaw.push([t, D - 2 * t]);
    for (const [a, b] of [...bottomY].reverse()) bottomRaw.push([t, b], [0, b], [0, a], [t, a]);
    bottomRaw.push([t, 2 * t]);
    const bottomPts = roundCorners(bottomRaw, filletRadius, bottomCorners);

    // vertical corner comb, sheet plane y,z: spine at left, teeth to the right
    const combSpine = t;
    const combToothLength = 2 * t;
    const toothZ = cornerZ.map(([a, b]) => {
      const zc = (a + b) / 2;
      return [zc - tuskWidth / 2, zc + tuskWidth / 2];
    });
    const zLow = cornerZ[0][0];
    const zHigh = cornerZ.at(-1)[1];
    const combPts = [[0, zLow], [combSpine, zLow]];
    for (const [a, b] of toothZ) combPts.push([combSpine, a], [combSpine + combToothLength, a], [combSpine + combToothLength, b], [combSpine, b]);
    combPts.push([combSpine, zHigh], [0, zHigh], [0, zLow]);

    const dimensionTag = `${+W.toFixed(3)}x${+D.toFixed(3)}x${+H.toFixed(3)}`;
    const part = (name, count, outline, holes = [], engraving = []) => ({
      name,
      filename: `${name}-${dimensionTag}`,
      count,
      outline: offsetLoop(outline, kerf / 2),
      holes: holes.map((l) => offsetLoop(l, -kerf / 2)),
      engrave: engraving,
      cutCorrection
    });

    return {
      front: part("front", 2, frontPts, frontHoles,
        faceEngrave(t, 0, W - t, H, [...notchPolygons(frontPts, stackX), ...frontHoles])),
      side: part("side", 2, sidePts, sideHoles,
        faceEngrave(0, 0, D, H, [...notchPolygons(sidePts, stackY), ...sideHoles])),
      bottom: part("bottom", 1, bottomPts, [], faceEngrave(t, 2 * t, W - t, D - 2 * t)),
      comb: part("comb", 4, combPts),
      layout: { cornerZ, bottomX, bottomY, stackX, stackY, stackTaper, stackDepth, height: H, skirt, thickness: t, tenonRadius: filletRadius, stackRadius }
    };
  };
};
const _boxtabs = function _tabCells(){return(
(from, to, fingerWidth, minWidth = 0) => {
  // Every second cell of an odd number of equal cells, so both ends are gaps
  const span = to - from;
  let cells = Math.max(3, 2 * Math.round((span / fingerWidth - 1) / 2) + 1);
  while (cells > 3 && span / cells < minWidth) cells -= 2;
  const size = span / cells;
  if (!(size >= minWidth)) throw new Error(`a ${span.toFixed(1)} mm edge is too short for a tab at least ${minWidth.toFixed(1)} mm wide`);
  return Array.from({ length: (cells - 1) / 2 }, (_, i) => [from + (2 * i + 1) * size, from + (2 * i + 2) * size]);
}
)};
const _boxround = function _roundCorners(){return(
(points, radius, corners) => {
  if (!(radius > 0) || !corners.length) return points;
  const selected = (p) => corners.some((q) => Math.abs(q[0] - p[0]) < 1e-9 && Math.abs(q[1] - p[1]) < 1e-9);
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (!selected(p)) { out.push(p); continue; }
    const a = points[(i - 1 + points.length) % points.length];
    const b = points[(i + 1) % points.length];
    const ux = a[0] - p[0], uy = a[1] - p[1], la = Math.hypot(ux, uy);
    const vx = b[0] - p[0], vy = b[1] - p[1], lb = Math.hypot(vx, vy);
    if (!(la > 1e-9 && lb > 1e-9)) { out.push(p); continue; }
    const u = [ux / la, uy / la], v = [vx / lb, vy / lb];
    const dot = Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]));
    const half = Math.acos(dot) / 2;
    const tangent = radius / Math.tan(half);
    const center = radius / Math.sin(half);
    const bx = u[0] + v[0], by = u[1] + v[1], bl = Math.hypot(bx, by);
    if (!(bl > 1e-9)) { out.push(p); continue; }
    const cx = p[0] + (bx / bl) * center, cy = p[1] + (by / bl) * center;
    const t1 = [p[0] + u[0] * tangent, p[1] + u[1] * tangent];
    const t2 = [p[0] + v[0] * tangent, p[1] + v[1] * tangent];
    const a1 = Math.atan2(t1[1] - cy, t1[0] - cx);
    const a2 = Math.atan2(t2[1] - cy, t2[0] - cx);
    let da = a2 - a1;
    while (da > Math.PI) da -= 2 * Math.PI;
    while (da < -Math.PI) da += 2 * Math.PI;
    const segments = 8;
    for (let j = 0; j <= segments; j++) {
      const ang = a1 + (da * j) / segments;
      out.push([cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius]);
    }
  }
  return out;
}
)};
const _boxoff = function _offsetLoop(){return(
(points, distance) => {
  // Move every edge outwards by distance (inwards when negative), after dropping repeated and in-line points
  const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
  let loop = points.filter((p, i) => !same(p, points[(i + 1) % points.length]));
  loop = loop.filter((p, i) => Math.abs(cross(loop.at(i - 1), p, loop[(i + 1) % loop.length])) > 1e-9);
  if (!distance) return loop;
  const area = loop.reduce((s, [x, y], i) => {
    const [u, v] = loop[(i + 1) % loop.length];
    return s + x * v - u * y;
  }, 0);
  const k = distance * Math.sign(area);
  const normal = (a, b) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[1] - a[1]) / l, (a[0] - b[0]) / l];
  };
  return loop.map((p, i) => {
    const a = normal(loop.at(i - 1), p);
    const b = normal(p, loop[(i + 1) % loop.length]);
    const s = k / (1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] + s * (a[0] + b[0]), p[1] + s * (a[1] + b[1])];
  });
}
)};
const _boxspread = function _edgeSlots(){return(
(from, to, count, width, minWidth = 0, fingerWidth = 10) => {
  const span = to - from;
  if (![from, to, count, width, minWidth, fingerWidth].every(Number.isFinite))
    throw new Error("edge slots need finite dimensions");
  if (!(span > 0 && count > 0 && width > 0 && fingerWidth > 0)) throw new Error("edge slots need a positive span, count, width and finger width");
  const guard = 0.05;
  let cells = Math.max(3, 2 * Math.round((span / fingerWidth - 1) / 2) + 1);
  while (cells > 3 && span / cells < minWidth) cells -= 2;
  let tabs = Math.max(1, (cells - 1) / 2);
  let tabWidth, gap;
  for (;;) {
    tabWidth = span / (2 * tabs + 1);
    const gaps = tabs + count + 1;
    const room = span - tabs * tabWidth - count * width - gaps * guard;
    if (tabWidth >= minWidth - 1e-9 && room >= -1e-9) break;
    if (tabs > 1) { tabs--; continue; }
    const avail = span - count * width - gaps * guard;
    if (avail >= Math.max(minWidth, 1e-6) && tabWidth > avail) { tabWidth = avail; break; }
    throw new Error(`a ${span.toFixed(1)} mm edge cannot fit ${count} stack tabs of ${width} mm and a bottom tenon at least ${minWidth.toFixed(1)} mm wide`);
  }
  gap = (span - tabs * tabWidth - count * width) / (tabs + count + 1);
  if (!(gap > 0)) throw new Error(`stack tabs leave no material on a ${span.toFixed(1)} mm edge`);
  const perGap = Array(tabs + 1).fill(0);
  let remaining = count;
  if (remaining % 2 === 1) {
    perGap[tabs % 2 === 0 ? tabs / 2 : Math.floor(tabs / 2)]++;
    remaining--;
  }
  const pairs = [];
  for (let i = 0; i < tabs - i; i++) pairs.push([i, tabs - i]);
  pairs.sort((a, b) => Math.abs(b[0] - tabs / 2) - Math.abs(a[0] - tabs / 2));
  for (let p = 0; remaining > 0; p = (p + 1) % pairs.length) {
    const [a, b] = pairs[p];
    perGap[a]++;
    perGap[b]++;
    remaining -= 2;
  }
  const sequence = [];
  for (let g = 0; g <= tabs; g++) {
    for (let n = 0; n < perGap[g]; n++) sequence.push(["notch", width]);
    if (g < tabs) sequence.push(["tab", tabWidth]);
  }
  const tabsOut = [], notchesOut = [];
  let x = from + gap;
  for (const [kind, w] of sequence) {
    (kind === "tab" ? tabsOut : notchesOut).push([x, x + w]);
    x += w + gap;
  }
  return { tabs: tabsOut, notches: notchesOut };
}
)};
const _boxrelief = function _relieveLoop(){return(
(points, size, isHole = false, barriers = [points]) => {
  if (!(size > 0) || points.length < 3) return points;
  const area = points.reduce((s, [x, y], i) => {
    const [u, v] = points[(i + 1) % points.length];
    return s + x * v - u * y;
  }, 0);
  const sign = Math.sign(area);
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const prev = points.at(i - 1);
    const next = points[(i + 1) % points.length];
    out.push(p);
    const ax = prev[0] - p[0], ay = prev[1] - p[1];
    const bx = next[0] - p[0], by = next[1] - p[1];
    const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
    if (!(la > 1e-9 && lb > 1e-9)) continue;
    const cross = (p[0] - prev[0]) * (next[1] - p[1]) - (p[1] - prev[1]) * (next[0] - p[0]);
    const polyConvex = cross * sign > 0;
    const materialReflex = isHole ? polyConvex : !polyConvex;
    if (!materialReflex) continue;
    let dx = -(ax / la + bx / lb), dy = -(ay / la + by / lb);
    const len = Math.hypot(dx, dy);
    if (!(len > 1e-9)) continue;
    const dirx = dx / len, diry = dy / len;
    let hit = Infinity;
    for (const poly of barriers) {
      for (let j = 0; j < poly.length; j++) {
        const a = poly[j], b = poly[(j + 1) % poly.length];
        const ex = b[0] - a[0], ey = b[1] - a[1];
        const den = dirx * ey - diry * ex;
        if (Math.abs(den) < 1e-12) continue;
        const qx = a[0] - p[0], qy = a[1] - p[1];
        const t = (qx * ey - qy * ex) / den;
        const u = (qx * diry - qy * dirx) / den;
        if (t > 1e-7 && u >= -1e-9 && u <= 1 + 1e-9 && t < hit) hit = t;
      }
    }
    const cut = hit <= size ? hit * 0.9 : size;
    if (!(cut > 1e-6)) continue;
    out.push([p[0] + dirx * cut, p[1] + diry * cut], p);
  }
  return out;
}
)};
const _boxpath = function _partPath(relieveLoop){return(
(part) => {
  const number = (v) => String(+v.toFixed(3));
  const loop = (pts) => "M " + pts.map((p) => p.map(number).join(" ")).join(" L ") + " Z";
  const barriers = [part.outline, ...part.holes];
  const outer = relieveLoop(part.outline, part.cutCorrection, false, barriers);
  const holes = part.holes.map((h) => relieveLoop(h, part.cutCorrection, true, barriers));
  return [outer, ...holes].map(loop).join(" ");
}
)};
const _boxdraw = function _drawPart(htl,partPath)
{
  return (part, { margin = 5 } = {}) => {
    const xs = part.outline.map((p) => p[0]);
    const ys = part.outline.map((p) => p[1]);
    const x = Math.min(...xs) - margin;
    const y = Math.min(...ys) - margin;
    const w = Math.max(...xs) + margin - x;
    const h = Math.max(...ys) + margin - y;
    const filename = part.filename || part.name;
    const engrave = (part.engrave ?? []).map(([x1, y1, x2, y2]) =>
      `M ${+x1.toFixed(3)} ${+y1.toFixed(3)} L ${+x2.toFixed(3)} ${+y2.toFixed(3)}`
    ).join(" ");
    const paths = [];
    if (engrave) paths.push(htl.svg`<path class="engrave" stroke="blue" d=${engrave} />`);
    paths.push(htl.svg`<path d=${partPath(part)} />`);
    const svg = htl.svg`<svg
      xmlns="http://www.w3.org/2000/svg"
      class="lzr"
      filename=${filename}
      width=${w + "mm"}
      height=${h + "mm"}
      viewBox=${[x, y, w, h].join(" ")}
      fill="none"
      stroke="red"
      stroke-width="0.4"
    >${paths}</svg>`;
    const file = "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    return htl.html`<div style="overflow: auto">${svg}<div><a download=${filename + ".svg"} href=${file}>Save ${filename}.svg</a></div></div>`;
  };
};
const _boxiswood = function _isWood(){return(
(part, x, y) => {
  const inside = (points) => {
    let odd = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [a, b] = points[i];
      const [c, d] = points[j];
      if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) odd = !odd;
    }
    return odd;
  };
  return inside(part.outline) && !part.holes.some(inside);
}
)};
const _boxtests = function _md(md){return(
md`## Tests

The tests put the cut walls, bottom and comb pieces together in space and look for wood that overlaps, for
tenons that miss their mortises and for comb teeth that miss a tusk hole. The others check that holes are
enclosed, that no lines cross, that relief cuts stay in the wood, the kerf, the 45° corner cuts, every
slider endpoint, the saved drawing, and that the Asanoha engraving is centred and mirrored on every face
and kept clear of holes and edges.`
)};
const _boxsweep = function _testBoxes()
{
  const base = (o = {}) => {
    const thickness = o.thickness ?? 3;
    return {
      width: o.width ?? 120,
      depth: o.depth ?? 100,
      height: o.height ?? 90,
      thickness,
      fingerWidth: (o.fingerRatio ?? 2.5) * thickness,
      tuskWidth: (o.tuskWidthRatio ?? 1.5) * thickness,
      tuskMargin: o.tuskMargin ?? thickness,
      cutCorrection: o.cutCorrection ?? 0.2,
      kerf: o.kerf ?? 0,
      skirt: o.skirt ?? 3,
      stackDepth: o.stackDepth ?? 5,
      stackWidth: o.stackWidth ?? 8,
      stackTaper: o.stackTaper ?? 0.3 * (o.stackWidth ?? 8),
      stackCount: o.stackCount ?? 2,
      edgeMargin: o.edgeMargin ?? thickness
    };
  };
  return [
    base(),
    base({ width: 160, depth: 120, height: 150, thickness: 4 }),
    base({ width: 90, depth: 90, height: 90 }),
    base({ width: 50, depth: 50, height: 50 }),
    base({ thickness: 6, height: 120 }),
    base({ width: 200, depth: 150, height: 110, thickness: 4, fingerRatio: 2 }),
    base({ kerf: 0.2 }),
    base({ kerf: 0.5, thickness: 4 }),
    base({ stackCount: 3, stackWidth: 10, stackDepth: 6, skirt: 16 }),
    base({ width: 80, depth: 80, height: 90, thickness: 2.5, stackCount: 1, stackWidth: 8 }),
    base({ width: 77, depth: 190, height: 120, thickness: 4.2 }),
    base({ thickness: 2.7, fingerRatio: 3, tuskWidthRatio: 1.2, tuskMargin: 2.16 }),
    base({ thickness: 1 }),
    base({ tuskMargin: 0.1, height: 25.2 }),
    base({ thickness: 8, width: 300, depth: 300, height: 300, skirt: 20, stackDepth: 8 }),
    base({ width: 60, height: 120, thickness: 8, stackCount: 1, stackWidth: 8 })
  ];
}
const _boxtestpoints = function _testPoints(){return(
(count, seed = 1) => {
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => [next(), next(), next()]);
}
)};
const _boxoccupants = function _boxOccupants(isWood){return(
(parts, options, x, y, z) => {
  const { width: W, depth: D, thickness: t, skirt } = options;
  const inBand = (v, a, b) => v >= a - 1e-9 && v <= b + 1e-9;
  const out = [];
  if (inBand(x, 0, t) && isWood(parts.side, y, z)) out.push("side-left");
  if (inBand(x, W - t, W) && isWood(parts.side, y, z)) out.push("side-right");
  if (inBand(y, t, 2 * t) && isWood(parts.front, x, z)) out.push("front");
  if (inBand(y, D - 2 * t, D - t) && isWood(parts.front, x, z)) out.push("back");
  if (inBand(z, skirt, skirt + t) && isWood(parts.bottom, x, y)) out.push("bottom");
  const cornerCombs = [
    ["comb-front-left", -t / 2, (yy) => yy],
    ["comb-front-right", W + t / 2, (yy) => yy],
    ["comb-back-left", -t / 2, (yy) => D - yy],
    ["comb-back-right", W + t / 2, (yy) => D - yy]
  ];
  for (const [name, cx, uMap] of cornerCombs)
    if (inBand(x, cx - t / 2, cx + t / 2) && isWood(parts.comb, uMap(y), z)) out.push(name);
  return out;
}
)};
const _boxt1 = function _test_tenons_pass_through_mortises(testBoxes,plantBox,isWood)
{
  for (const pot of testBoxes) {
    const parts = plantBox({ ...pot, kerf: 0 });
    const { cornerZ, bottomX, bottomY } = parts.layout;
    const { width: W, depth: D, thickness: t, skirt } = pot;
    const margin = pot.tuskMargin;
    const must = (cond, msg) => { if (!cond) throw new Error(msg + " in " + JSON.stringify(pot)); };
    for (const [z0, z1] of cornerZ) {
      const zc = (z0 + z1) / 2;
      for (const [xWall, sideY, label] of [[t / 2, 1.5 * t, "front-left"], [W - t / 2, 1.5 * t, "front-right"]]) {
        must(isWood(parts.front, xWall, zc), `front tenon missing through ${label} mortise`);
        must(!isWood(parts.side, sideY, zc), `${label} mortise is not open`);
      }
      must(isWood(parts.front, -t - margin / 2, zc), "left corner tenon does not protrude");
      must(isWood(parts.front, W + t + margin / 2, zc), "right corner tenon does not protrude");
      for (const yBack of [D - 1.5 * t]) must(!isWood(parts.side, yBack, zc), "back mortise is not open");
    }
    for (const [a, b] of bottomX) {
      const xc = (a + b) / 2;
      must(!isWood(parts.front, xc, skirt + t / 2), "front bottom mortise is not open");
      must(isWood(parts.bottom, xc, 1.5 * t), "front bottom tenon does not reach the wall");
      must(!isWood(parts.bottom, xc, t - 0.05), "front bottom tenon protrudes beyond the wall");
    }
    for (const [a, b] of bottomY) {
      const yc = (a + b) / 2;
      must(!isWood(parts.side, yc, skirt + t / 2), "side bottom mortise is not open");
      must(isWood(parts.bottom, t / 2, yc), "side bottom tenon does not reach the wall");
      must(!isWood(parts.bottom, -0.05, yc), "side bottom tenon protrudes beyond the wall");
    }
  }
  return `${testBoxes.length} boxes`;
}
const _boxt2 = function _test_parts_do_not_overlap(testBoxes,plantBox,testPoints,boxOccupants)
{
  for (const pot of testBoxes) {
    const parts = plantBox({ ...pot, kerf: 0 });
    const { width: W, depth: D, height: H, thickness: t, stackDepth } = pot;
    const pad = t + pot.tuskMargin + 2;
    for (const [rx, ry, rz] of testPoints(3000)) {
      const x = -pad + rx * (W + 2 * pad);
      const y = -pad + ry * (D + 2 * pad);
      const z = -pad + rz * (H + stackDepth + 2 * pad);
      if (!(boxOccupants(parts, pot, x, y, z).length <= 1))
        throw new Error(`overlap at ${[x, y, z]} in ${JSON.stringify(pot)}`);
    }
  }
  return `${testBoxes.length} boxes`;
}
const _boxt3 = function _test_holes_are_enclosed(testBoxes,plantBox,isWood)
{
  let count = 0;
  for (const pot of testBoxes) {
    const parts = plantBox({ ...pot, kerf: 0 });
    for (const part of [parts.front, parts.side, parts.bottom]) {
      for (const hole of part.holes) {
        const xs = hole.map((p) => p[0]), ys = hole.map((p) => p[1]);
        const x0 = Math.min(...xs), x1 = Math.max(...xs);
        const y0 = Math.min(...ys), y1 = Math.max(...ys);
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        if (isWood(part, cx, cy)) throw new Error(`${part.name} hole centre is wood in ${JSON.stringify(pot)}`);
        const probe = Math.min(0.2, pot.tuskMargin / 2);
        for (const [x, y] of [[x0 - probe, cy], [x1 + probe, cy], [cx, y0 - probe], [cx, y1 + probe]])
          if (!isWood(part, x, y)) throw new Error(`${part.name} hole is not enclosed at ${[x, y]} in ${JSON.stringify(pot)}`);
        count++;
      }
    }
  }
  return `${count} holes`;
}
const _boxt4 = function _test_lines_do_not_cross(testBoxes,plantBox)
{
  const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  let parts = 0;
  for (const pot of testBoxes)
    for (const kerf of [0, 0.5]) {
      const built = plantBox({ ...pot, kerf });
      for (const part of Object.values(built)) {
        if (!part || !part.outline) continue;
        const loops = [part.outline, ...part.holes];
        const lines = loops
          .flatMap((l) => l.map((p, i) => [p, l[(i + 1) % l.length]]))
          .filter(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-9)
          .map(([a, b]) => (a[0] <= b[0] ? [a, b] : [b, a]))
          .sort((a, b) => a[0][0] - b[0][0]);
        lines.forEach(([a, b], i) => {
          for (let j = i + 1; j < lines.length; j++) {
            const [c, d] = lines[j];
            if (c[0] > b[0]) break;
            if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0)
              throw new Error(`${part.name}: ${[a, b]} crosses ${[c, d]} in ${JSON.stringify({ ...pot, kerf })}`);
          }
        });
        parts++;
      }
    }
  return `${parts} parts`;
}
const _boxt5 = function _test_kerf_tightens_the_joints(plantBox)
{
  const size = (points, axis) => Math.max(...points.map((p) => p[axis])) - Math.min(...points.map((p) => p[axis]));
  const exact = plantBox();
  const cut = plantBox({ kerf: 0.2 });
  const near = (got, want, what) => {
    if (Math.abs(got - want) > 1e-6) throw new Error(`${what}: ${got}, expected ${want}`);
  };
  near(size(cut.side.outline, 0) - size(exact.side.outline, 0), 0.2, "growth of the side");
  near(size(cut.bottom.outline, 0) - size(exact.bottom.outline, 0), 0.2, "growth of the bottom");
  const holeWidth = (part) => {
    const xs = part.holes[0].map((p) => p[0]);
    return Math.max(...xs) - Math.min(...xs);
  };
  near(holeWidth(exact.side) - holeWidth(cut.side), 0.2, "shrink of a side mortise");
  return "outline +0.2, mortise -0.2";
}
const _boxt6 = function _test_cut_correction_is_45_degrees(relieveLoop)
{
  const loop = [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]];
  const out = relieveLoop(loop, 0.4, false);
  if (out.length !== loop.length + 2) throw new Error("one inside corner should add one 45 degree cut");
  const tip = out.find((p) => !loop.some((q) => Math.abs(q[0] - p[0]) < 1e-9 && Math.abs(q[1] - p[1]) < 1e-9));
  if (!tip) throw new Error("no cut tip");
  const d = 0.4 / Math.SQRT2;
  if (Math.abs(tip[0] - (1 - d)) > 1e-9 || Math.abs(tip[1] - (1 - d)) > 1e-9)
    throw new Error(`tip is ${tip}, expected diagonal into the material`);
  return "diagonal ✓";
}
const _boxt7 = function _test_drawing_is_the_part_in_mm(plantBox,drawPart)
{
  const part = plantBox({ width: 100, depth: 80, thickness: 4 }).front;
  const drawing = drawPart(part);
  const svg = drawing.querySelector("svg");
  if (!svg) throw new Error("no svg");
  if (!svg.getAttribute("width").endsWith("mm")) throw new Error("width is not in mm");
  if (!svg.getAttribute("height").endsWith("mm")) throw new Error("height is not in mm");
  const cut = [...svg.querySelectorAll("path")].find((el) => el.getAttribute("class") !== "engrave");
  const d = cut.getAttribute("d");
  if (!/^(M [-\d.]+ [-\d.]+( L [-\d.]+ [-\d.]+)+ Z ?)+$/.test(d)) throw new Error("path is not a list of closed outlines");
  if (svg.getAttribute("filename") !== "front-100x80x90") throw new Error("svg filename lacks dimensions");
  const link = drawing.querySelector("a[download='front-100x80x90.svg']");
  if (!link) throw new Error("download filename lacks dimensions");
  const file = decodeURIComponent(link.getAttribute("href"));
  if (!file.startsWith("data:image/svg+xml,<svg") || !file.includes(d)) throw new Error("the saved file is not the drawing");
  return svg.getAttribute("width");
};
const _boxt8 = function _test_combs_lock_every_tenon(testBoxes,plantBox,boxOccupants)
{
  let count = 0;
  for (const pot of testBoxes) {
    const parts = plantBox({ ...pot, kerf: 0 });
    const { cornerZ, bottomX, bottomY } = parts.layout;
    const { width: W, depth: D, thickness: t, skirt } = pot;
    const at = (x, y, z) => boxOccupants(parts, pot, x, y, z);
    const mustBe = (x, y, z, name) => {
      const occ = at(x, y, z);
      if (!occ.includes(name)) throw new Error(`${name} does not reach ${[x, y, z]} in ${JSON.stringify(pot)}`);
      if (occ.some((n) => !n.startsWith("comb")))
        throw new Error(`box wood closes the tusk hole at ${[x, y, z]} in ${JSON.stringify(pot)}`);
      count++;
    };
    for (const [z0, z1] of cornerZ) {
      const zc = (z0 + z1) / 2;
      mustBe(-t / 2, 1.5 * t, zc, "comb-front-left");
      mustBe(W + t / 2, 1.5 * t, zc, "comb-front-right");
      mustBe(-t / 2, D - 1.5 * t, zc, "comb-back-left");
      mustBe(W + t / 2, D - 1.5 * t, zc, "comb-back-right");
    }
    if (parts.combX || parts.combY) throw new Error("bottom combs should not exist");
    if (parts.bottom.holes.length) throw new Error("bottom plate should have no tusk holes");
  }
  return `${count} tusk holes`;
}
const _boxt10 = function _test_stack_tabs_are_trapezoids(plantBox,isWood)
{
  const pot = plantBox();
  const { stackX, stackTaper, stackDepth, height: H } = pot.layout;
  const { front } = pot;
  for (const [a, b] of stackX) {
    const root = H + 0.1, tip = H + stackDepth - 0.05;
    if (!isWood(front, a + 0.05, root)) throw new Error("top tab is not wide at its root");
    if (isWood(front, a + 0.05, tip)) throw new Error("top tab did not taper");
    if (!isWood(front, (a + b) / 2, tip)) throw new Error("top tab tip is missing");
    const tipSample = a + stackTaper + (b - a - 2 * stackTaper) / 4;
    if (!isWood(front, tipSample, tip)) throw new Error("top tab tip is narrower than the taper");
    const low = 0.05, high = stackDepth - 0.05;
    if (isWood(front, (a + b) / 2, low) || isWood(front, (a + b) / 2, high)) throw new Error("bottom stack notch is not open");
    if (isWood(front, a + 0.05, low)) throw new Error("bottom notch is not wide at its mouth");
    if (!isWood(front, a + 0.05, high)) throw new Error("bottom notch did not taper");
  }
  return "trapezoid";
}
const _boxt14 = function _test_side_walls_have_no_fake_tenons(testBoxes,plantBox,isWood)
{
  let count = 0;
  for (const pot of testBoxes) {
    const parts = plantBox({ ...pot, kerf: 0 });
    const { cornerZ } = parts.layout;
    const { thickness: t, depth: D } = pot;
    const must = (cond, msg) => { if (!cond) throw new Error(msg + " in " + JSON.stringify(pot)); };
    for (const [z0, z1] of cornerZ) {
      const zc = (z0 + z1) / 2;
      must(!isWood(parts.side, -t / 2, zc), "left side has a fake tenon");
      must(!isWood(parts.side, D + t / 2, zc), "right side has a fake tenon");
      count++;
    }
  }
  return `${count} side edges clear`;
}
const _boxt15 = function _test_tenon_radius_rounds_tenon_tips(plantBox,isWood,controls)
{
  if (!(controls.tenonRadius.range[0] === 0 && controls.tenonRadius.range[1] === 4))
    throw new Error("tenon radius range is not 0 to 4 mm");
  const sharp = plantBox({ tenonRadius: 0 });
  const rounded = plantBox({ tenonRadius: 1 });
  const t = 3, margin = 3, p = t + margin;
  const { cornerZ, bottomX } = rounded.layout;
  const [z0, z1] = cornerZ[0];
  const zc = (z0 + z1) / 2;
  const must = (cond, msg) => { if (!cond) throw new Error(msg); };
  must(isWood(sharp.front, p + 120 - 0.05, z0 + 0.05), "sharp front tenon corner is missing");
  must(isWood(sharp.front, -p + 0.05, z0 + 0.05), "sharp left tenon corner is missing");
  must(!isWood(rounded.front, p + 120 - 0.05, z0 + 0.05), "front tenon corner is not rounded");
  must(!isWood(rounded.front, -p + 0.05, z0 + 0.05), "left front tenon corner is not rounded");
  must(isWood(rounded.front, -p + 0.05, zc), "front tenon tip is missing");
  const [a, b] = bottomX[0];
  const tipY = t;
  must(isWood(sharp.bottom, a + 0.05, tipY + 0.05), "sharp bottom tenon corner is missing");
  must(!isWood(rounded.bottom, a + 0.05, tipY + 0.05), "bottom tenon corner is not rounded");
  must(isWood(rounded.bottom, (a + b) / 2, tipY + 0.05), "bottom tenon tip is missing");
  must(!isWood(rounded.bottom, (a + b) / 2, tipY - 0.05), "bottom tenon is not flush");
  let threw = false;
  try { plantBox({ tenonRadius: 100 }); } catch (e) { threw = true; }
  must(threw, "an oversized tenon radius was accepted");
  const tight = plantBox({ tuskMargin: 0.1, height: 25.2 });
  must(tight.layout.tenonRadius < 1, "the radius is not clamped clear of the tusk hole");
  return "tenon tips rounded";
}
const _boxt16 = function _test_stack_radius_rounds_tabs(plantBox,isWood)
{
  const sharp = plantBox({ tenonRadius: 0 });
  const rounded = plantBox({ tenonRadius: 1 });
  const { stackX, stackTaper, stackDepth, height: H, stackRadius } = rounded.layout;
  if (!(stackRadius > 0)) throw new Error("stack radius is zero with radius 1 mm");
  const [a, b] = stackX[0];
  const tipX = a + stackTaper;
  const must = (cond, msg) => { if (!cond) throw new Error(msg); };
  must(isWood(sharp.front, tipX + 0.05, H + stackDepth - 0.05), "sharp stack tab tip corner is missing");
  must(!isWood(rounded.front, tipX + 0.05, H + stackDepth - 0.05), "stack tab tip corner is not rounded");
  must(isWood(rounded.front, (a + b) / 2, H + stackDepth - 0.05), "stack tab tip is missing");
  for (let j = 1; j < 10; j++) {
    const t = stackDepth * (j / 10);
    const left = a + stackTaper * (t / stackDepth);
    const right = b - stackTaper * (t / stackDepth);
    for (const f of [0.02, 0.1, 0.25, 0.5, 0.75, 0.9, 0.98]) {
      const x = left + (right - left) * f;
      if (isWood(rounded.front, x, H + t) !== !isWood(rounded.front, x, t))
        throw new Error(`stack tab and notch differ at ${[x, t]}`);
    }
  }
  return "stack tabs rounded and notches match";
}
const _boxt12 = function _test_relief_does_not_leave_the_part(testBoxes,plantBox,relieveLoop,isWood,partPath)
{
  const isVertex = (loop, p) => loop.some((q) => Math.abs(q[0] - p[0]) < 1e-9 && Math.abs(q[1] - p[1]) < 1e-9);
  const check = (pot) => {
    const parts = plantBox({ ...pot, kerf: 0 });
    for (const part of Object.values(parts)) {
      if (!part || !part.outline) continue;
      const loops = [[part.outline, false], ...part.holes.map((h) => [h, true])];
      const barriers = loops.map(([loop]) => loop);
      for (const [loop, isHole] of loops) {
        const rel = relieveLoop(loop, part.cutCorrection, isHole, barriers);
        for (let i = 0; i < rel.length; i++) {
          const a = rel[i], b = rel[(i + 1) % rel.length];
          if (isVertex(loop, a) && isVertex(loop, b)) continue;
          for (const s of [0.1, 0.3, 0.5, 0.7, 0.9]) {
            const x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s;
            if (!isWood(part, x, y))
              throw new Error(`${part.name} relief leaves the wood at ${[x, y]} in ${JSON.stringify(pot)}`);
          }
        }
      }
      if (!partPath(part).includes("Z")) throw new Error(`${part.name} path has no closed loop`);
    }
  };
  for (const pot of testBoxes) check(pot);
  check({ thickness: 1, cutCorrection: 1 });
  check({ thickness: 1, tuskWidth: 0.5, kerf: 0.4, cutCorrection: 1 });
  return `${testBoxes.length + 2} boxes`;
}
const _boxt13 = function _test_non_finite_options_throw(plantBox)
{
  for (const options of [{ width: Infinity }, { thickness: NaN }, { tuskMargin: Infinity }]) {
    let threw = false;
    try { plantBox(options); } catch (e) { threw = true; }
    if (!threw) throw new Error(`accepted non-finite options ${JSON.stringify(options)}`);
  }
  return "non-finite options rejected";
}
const _boxt11 = function _test_stack_grooves_meet_the_bottom_plate(plantBox,isWood,controls)
{
  const pot = plantBox();
  const W = controls.width.value, D = controls.depth.value;
  const { bottomX, bottomY, stackX, stackY, stackDepth, skirt, thickness: t } = pot.layout;
  if (!(controls.skirt.range[0] <= 3 && skirt <= 3)) throw new Error("the bottom plate cannot sit at 3 mm");
  if (!(stackDepth > skirt)) throw new Error("stack grooves do not reach the bottom plate");
  const overlap = (a, b, c, d) => a < d - 1e-9 && c < b - 1e-9;
  for (const [a, b] of stackX) {
    for (const [c, d] of bottomX)
      if (overlap(a, b, c, d)) throw new Error("a stack groove crosses a front bottom mortise");
    const x = (a + b) / 2, z = skirt + t / 2;
    if (isWood(pot.front, x, z)) throw new Error("front stack groove is not open at the plate");
    if (!isWood(pot.bottom, x, 2 * t + 0.1)) throw new Error("front stack groove has no bottom plate behind it");
    if (!isWood(pot.bottom, x, D - 2 * t - 0.1)) throw new Error("back stack groove has no bottom plate behind it");
  }
  for (const [a, b] of stackY) {
    for (const [c, d] of bottomY)
      if (overlap(a, b, c, d)) throw new Error("a stack groove crosses a side bottom mortise");
    const y = (a + b) / 2, z = skirt + t / 2;
    if (isWood(pot.side, y, z)) throw new Error("side stack groove is not open at the plate");
    if (!isWood(pot.bottom, t + 0.1, y)) throw new Error("left stack groove has no bottom plate behind it");
    if (!isWood(pot.bottom, W - t - 0.1, y)) throw new Error("right stack groove has no bottom plate behind it");
  }
  return "backed by the plate";
}
const _boxt9 = function _test_slider_endpoints_make_parts(plantBox,boxOptions,controls)
{
  const keys = Object.keys(controls);
  const endpoints = (k) => {
    const c = controls[k];
    return c.toggle ? [true, false] : [c.range[0], c.range[1]];
  };
  const ui = (overrides = {}) => {
    const out = {};
    for (const k of keys) out[k] = k in overrides ? overrides[k] : controls[k].value;
    return out;
  };
  if (!(controls.width.range[0] === 50 && controls.depth.range[0] === 50 && controls.height.range[0] === 50))
    throw new Error("box dimensions do not go down to 50 mm");
  let tight = 0;
  const check = (overrides) => {
    try {
      plantBox(boxOptions(ui(overrides)));
    } catch (error) {
      if (!/(too small|too short|cannot fit|leave no material)/.test(error.message)) throw error;
      tight++;
    }
  };
  let count = 0;
  check({});
  count++;
  for (const k of keys)
    for (const v of endpoints(k)) {
      check({ [k]: v });
      count++;
    }
  for (let i = 0; i < keys.length; i++)
    for (let j = i + 1; j < keys.length; j++)
      for (const vi of endpoints(keys[i]))
        for (const vj of endpoints(keys[j])) {
          check({ [keys[i]]: vi, [keys[j]]: vj });
          count++;
        }
  const all = (pick) => Object.fromEntries(keys.map((k) => [k, pick(endpoints(k))]));
  check(all((vs) => vs[0]));
  check(all((vs) => vs.at(-1)));
  check({ width: 50, depth: 50, height: 50 });
  count += 3;
  return `${count} combinations, ${tight} too tight`;
}
const _boxt17 = function _test_3d_view_uses_nominal_kerf(plantBox,boxOptions,nominalBox,controls)
{
  const ui = {};
  for (const k of Object.keys(controls)) ui[k] = controls[k].value;
  ui.kerf = 0.4;
  const view = nominalBox(ui);
  const nominal = plantBox({ ...boxOptions(ui), kerf: 0 });
  const compensated = plantBox(boxOptions(ui));
  const same = (a, b) => a.length === b.length && a.every((p, i) =>
    Math.abs(p[0] - b[i][0]) < 1e-9 && Math.abs(p[1] - b[i][1]) < 1e-9);
  for (const name of Object.keys(nominal)) {
    const part = nominal[name];
    if (!part || !part.outline) continue;
    if (!same(view[name].outline, part.outline))
      throw new Error(`3D ${name} outline is not nominal at kerf ${ui.kerf}`);
  }
  if (same(view.front.outline, compensated.front.outline))
    throw new Error("3D view used kerf-compensated geometry");
  return "nominal 3D geometry";
}
const _boxt18 = function _test_stack_tabs_sit_near_the_corners(plantBox)
{
  for (const width of [50, 90, 120, 220, 300]) {
    const pot = plantBox({ width, depth: 100, stackCount: 2 });
    const { stackX, stackY } = pot.layout;
    const x0 = (stackX[0][0] + stackX[0][1]) / 2;
    const x1 = (stackX.at(-1)[0] + stackX.at(-1)[1]) / 2;
    if (!(x0 < width * 0.3 && x1 > width * 0.7))
      throw new Error(`front stack tabs are not near the corners at width ${width}: ${x0}, ${x1}`);
    const y0 = (stackY[0][0] + stackY[0][1]) / 2;
    const y1 = (stackY.at(-1)[0] + stackY.at(-1)[1]) / 2;
    if (!(y0 < 20 && y1 > 80))
      throw new Error(`side stack tabs are not near the corners: ${y0}, ${y1}`);
  }
  return "stack tabs near corners";
}
const _boxt19 = function _test_comb_matches_material_thickness(plantBox,isWood,controls)
{
  if ("combSpineRatio" in controls || "combToothRatio" in controls)
    throw new Error("comb spine and tooth parameters should be removed");
  for (const thickness of [1, 3, 6]) {
    const pot = plantBox({ thickness });
    const { cornerZ } = pot.layout;
    const comb = pot.comb;
    const z0 = cornerZ[0][0];
    const z1 = cornerZ.at(-1)[1];
    const zc = (cornerZ[0][0] + cornerZ[0][1]) / 2;
    const must = (cond, msg) => { if (!cond) throw new Error(msg + ` at thickness ${thickness}`); };
    must(isWood(comb, thickness / 2, z0 + 0.05), "crossbar does not reach the lowest tenon");
    must(!isWood(comb, thickness / 2, z0 - 0.05), "crossbar passes the lowest tenon");
    must(isWood(comb, thickness / 2, z1 - 0.05), "crossbar does not reach the highest tenon");
    must(!isWood(comb, thickness / 2, z1 + 0.05), "crossbar passes the highest tenon");
    must(isWood(comb, thickness - 0.05, z0 + 0.05), "crossbar is narrower than material thickness");
    must(!isWood(comb, thickness + 0.05, z0 + 0.05), "crossbar is wider than material thickness");
    must(isWood(comb, thickness + 0.05, zc), "tooth is missing");
    must(isWood(comb, 3 * thickness - 0.05, zc), "tooth is not two thicknesses deep");
    must(!isWood(comb, 3 * thickness + 0.05, zc), "tooth is more than two thicknesses deep");
  }
  return "crossbar and teeth fixed to thickness";
}

const _boxt20 = function _test_asanoha_engraving_is_centered(plantBox,isWood,controls,drawPart,asanohaPattern)
{
  if (!(controls.engrave && controls.engrave.toggle === true))
    throw new Error("engrave is not a tick box control");
  const q = (v) => Math.round(v * 1000) / 1000;
  const segKey = (s) => {
    const a = `${q(s[0])},${q(s[1])}`;
    const b = `${q(s[2])},${q(s[3])}`;
    return a < b ? `${a}|${b}` : `${b}|${a}`;
  };
  const mirrorBoth = (segs, cx, cy, where) => {
    const keys = new Set(segs.map(segKey));
    for (const [x1, y1, x2, y2] of segs) {
      if (!keys.has(segKey([2 * cx - x1, y1, 2 * cx - x2, y2])))
        throw new Error(`${where} pattern is not mirrored about x = ${cx}`);
      if (!keys.has(segKey([x1, 2 * cy - y1, x2, 2 * cy - y2])))
        throw new Error(`${where} pattern is not mirrored about y = ${cy}`);
    }
  };
  const cases = [
    {},
    { width: 200, depth: 150, height: 110, thickness: 4 },
    { width: 50, depth: 50, height: 50 },
    { thickness: 1 },
    { thickness: 6, height: 90 }
  ];
  let count = 0;
  for (const opts of cases) {
    const box = { width: 120, depth: 100, height: 90, thickness: 3, ...opts };
    const t = box.thickness;
    const built = plantBox({ ...opts, engrave: true });
    const plain = plantBox({ ...opts, engrave: false });
    const faces = [
      ["front", t, 0, box.width - t, box.height],
      ["side", 0, 0, box.depth, box.height],
      ["bottom", t, 2 * t, box.width - t, box.depth - 2 * t]
    ];
    for (const [name, x0, y0, x1, y1] of faces) {
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      mirrorBoth(asanohaPattern(x0, y0, x1, y1), cx, cy, `${name} raw`);
      const part = built[name];
      const segs = part.engrave;
      if (!(segs && segs.length)) throw new Error(`${name} has no engraving in ${JSON.stringify(opts)}`);
      if (plain[name].engrave.length) throw new Error(`${name} still engraved when off`);
      let xmin = Infinity, xmax = -Infinity, ymin = Infinity, ymax = -Infinity, touchCentre = 0;
      for (const s of segs) {
        const [sx1, sy1, sx2, sy2] = s;
        xmin = Math.min(xmin, sx1, sx2); xmax = Math.max(xmax, sx1, sx2);
        ymin = Math.min(ymin, sy1, sy2); ymax = Math.max(ymax, sy1, sy2);
        for (const f of [0.1, 0.3, 0.5, 0.7, 0.9]) {
          const x = sx1 + (sx2 - sx1) * f, y = sy1 + (sy2 - sy1) * f;
          if (!isWood(part, x, y)) throw new Error(`${name} engraving leaves the wood at ${[x, y]}`);
        }
        if (Math.hypot(sx1 - cx, sy1 - cy) < 1e-6 || Math.hypot(sx2 - cx, sy2 - cy) < 1e-6) touchCentre++;
        count++;
      }
      if (Math.abs(xmin - x0) > 1e-6 || Math.abs(xmax - x1) > 1e-6 ||
          Math.abs(ymin - y0) > 1e-6 || Math.abs(ymax - y1) > 1e-6)
        throw new Error(`${name} engraving does not reach the face edges: ${[xmin, xmax, ymin, ymax]}`);
      if (touchCentre !== 12) throw new Error(`${name} face centre is not a lattice vertex: ${touchCentre} rays`);
    }
  }
  const part = plantBox({ width: 100, depth: 80, thickness: 4, engrave: true }).front;
  const plainPart = plantBox({ width: 100, depth: 80, thickness: 4, engrave: false }).front;
  const svg = drawPart(part).querySelector("svg");
  const paths = [...svg.querySelectorAll("path")];
  const engrave = paths.find((el) => el.getAttribute("class") === "engrave");
  const cut = paths.find((el) => el !== engrave);
  if (!cut || !engrave) throw new Error("saved drawing lacks a red cut path or a blue engrave path");
  if (paths.at(-1) !== cut) throw new Error("red cut path is not drawn on top of the engraving");
  if (svg.getAttribute("stroke") !== "red" || cut.getAttribute("stroke"))
    throw new Error("cut path is not red");
  if (engrave.getAttribute("stroke") !== "blue")
    throw new Error("engraving is not blue");
  if (engrave.getAttribute("d").includes("Z"))
    throw new Error("engraving path is not open linework");
  const plainSvg = drawPart(plainPart).querySelector("svg");
  if ([...plainSvg.querySelectorAll("path")].some((el) => el.getAttribute("class") === "engrave"))
    throw new Error("plain drawing has an engraving path");
  return `${count} segments centred, edge to edge and clear`;
}
const _boxt21 = function _test_stacking_tabs_are_optional(plantBox,isWood,controls)
{
  if (!(controls.stacking && controls.stacking.toggle === true))
    throw new Error("stacking is not a tick box control");
  const on = plantBox({ stacking: true });
  const off = plantBox({ stacking: false });
  const H = controls.height.value;
  const t = off.layout.thickness;
  if (!(on.layout.stackX.length && on.layout.stackY.length))
    throw new Error("stacking on has no stack slots");
  if (off.layout.stackX.length || off.layout.stackY.length)
    throw new Error("stacking off still has stack slots");
  const [a, b] = on.layout.stackX[0];
  const x = (a + b) / 2;
  if (isWood(on.front, x, 0.05)) throw new Error("stack slot missing when stacking is on");
  if (!isWood(on.front, x, H + 0.05)) throw new Error("stack tab missing when stacking is on");
  if (!isWood(off.front, x, 0.05)) throw new Error("stack slot remains when stacking is off");
  if (!isWood(off.front, x, H - 0.05)) throw new Error("front top edge is not wood when stacking is off");
  if (isWood(off.front, x, H + 0.05)) throw new Error("stack tab remains when stacking is off");
  const [sa, sb] = on.layout.stackY[0];
  const y = (sa + sb) / 2;
  if (isWood(on.side, y, 0.05)) throw new Error("side stack slot missing when stacking is on");
  if (!isWood(on.side, y, H + 0.05)) throw new Error("side stack tab missing when stacking is on");
  if (!isWood(off.side, y, 0.05)) throw new Error("side stack slot remains when stacking is off");
  if (!isWood(off.side, y, H - 0.05) || isWood(off.side, y, H + 0.05))
    throw new Error("side stack features remain when stacking is off");
  const [bx0, bx1] = off.layout.bottomX[0];
  if (!isWood(off.bottom, (bx0 + bx1) / 2, 1.5 * t))
    throw new Error("bottom tenons disappear when stacking is off");
  return "stacking tabs optional";
}
export default function define(runtime, observer) {
  const main = runtime.module();
  const $def = (pid, name, deps, fn) => {
    main.variable(observer(name)).define(name, deps, fn).pid = pid;
  };

  main.define("module @tomlarkworthy/three-0-160-0", async () => runtime.module((await import("/@tomlarkworthy/three-0-160-0.js?v=4")).default));
  main.define("THREE", ["module @tomlarkworthy/three-0-160-0", "@variable"], (_, v) => v.import("THREE", _));

  $def("_boxintro", null, ["md"], _boxintro);
  $def("_box3d", "box3d", ["boxViewer","viewerParts","boxOptions","dimensions"], _box3d);
  $def("_boxcontrols", "controls", [], _boxcontrols);
  $def("_boxdims", "viewof dimensions", ["Inputs","controls"], _boxdims);
  $def("_boxdimv", "dimensions", ["Generators","viewof dimensions"], _boxdimv);
  $def("_boxfronthead", null, ["md"], _boxfronthead);
  $def("_boxfront", "pot_front", ["drawPart","parts"], _boxfront);
  $def("_boxsidehead", null, ["md"], _boxsidehead);
  $def("_boxside", "pot_side", ["drawPart","parts"], _boxside);
  $def("_boxbottomhead", null, ["md"], _boxbottomhead);
  $def("_boxbottom", "pot_bottom", ["drawPart","parts"], _boxbottom);
  $def("_boxcombhead", null, ["md"], _boxcombhead);
  $def("_boxcomb", "pot_comb", ["drawPart","parts"], _boxcomb);
  $def("_boxoptions", "boxOptions", [], _boxoptions);
  $def("_boxparts", "parts", ["plantBox","boxOptions","dimensions"], _boxparts);
  $def("_boxnominal", "nominalBox", ["plantBox","boxOptions"], _boxnominal);
  $def("_boxviewparts", "viewerParts", ["nominalBox","dimensions"], _boxviewparts);
  $def("_boxhow", null, ["md"], _boxhow);
  $def("_boxfn", "plantBox", ["tabCells","offsetLoop","edgeSlots","roundCorners","asanohaPattern"], _boxfn);
  $def("_boxtabs", "tabCells", [], _boxtabs);
  $def("_boxoff", "offsetLoop", [], _boxoff);
  $def("_boxspread", "edgeSlots", [], _boxspread);
  $def("_boxround", "roundCorners", [], _boxround);
  $def("_boxasanoha", "asanohaPattern", [], _boxasanoha);
  $def("_boxrelief", "relieveLoop", [], _boxrelief);
  $def("_boxpath", "partPath", ["relieveLoop"], _boxpath);
  $def("_boxdraw", "drawPart", ["htl","partPath"], _boxdraw);
  $def("_boxiswood", "isWood", [], _boxiswood);
  $def("_boxviewer", "boxViewer", ["THREE","invalidation"], _boxviewer);
  $def("_boxtests", null, ["md"], _boxtests);
  $def("_boxsweep", "testBoxes", [], _boxsweep);
  $def("_boxtestpoints", "testPoints", [], _boxtestpoints);
  $def("_boxoccupants", "boxOccupants", ["isWood"], _boxoccupants);
  $def("_boxt1", "test_tenons_pass_through_mortises", ["testBoxes","plantBox","isWood"], _boxt1);
  $def("_boxt2", "test_parts_do_not_overlap", ["testBoxes","plantBox","testPoints","boxOccupants"], _boxt2);
  $def("_boxt3", "test_holes_are_enclosed", ["testBoxes","plantBox","isWood"], _boxt3);
  $def("_boxt4", "test_lines_do_not_cross", ["testBoxes","plantBox"], _boxt4);
  $def("_boxt5", "test_kerf_tightens_the_joints", ["plantBox"], _boxt5);
  $def("_boxt6", "test_cut_correction_is_45_degrees", ["relieveLoop"], _boxt6);
  $def("_boxt7", "test_drawing_is_the_part_in_mm", ["plantBox","drawPart"], _boxt7);
  $def("_boxt8", "test_combs_lock_every_tenon", ["testBoxes","plantBox","boxOccupants"], _boxt8);
  $def("_boxt9", "test_slider_endpoints_make_parts", ["plantBox","boxOptions","controls"], _boxt9);
  $def("_boxt10", "test_stack_tabs_are_trapezoids", ["plantBox","isWood"], _boxt10);
  $def("_boxt11", "test_stack_grooves_meet_the_bottom_plate", ["plantBox","isWood","controls"], _boxt11);
  $def("_boxt12", "test_relief_does_not_leave_the_part", ["testBoxes","plantBox","relieveLoop","isWood","partPath"], _boxt12);
  $def("_boxt13", "test_non_finite_options_throw", ["plantBox"], _boxt13);
  $def("_boxt14", "test_side_walls_have_no_fake_tenons", ["testBoxes","plantBox","isWood"], _boxt14);
  $def("_boxt15", "test_tenon_radius_rounds_tenon_tips", ["plantBox","isWood","controls"], _boxt15);
  $def("_boxt16", "test_stack_radius_rounds_tabs", ["plantBox","isWood"], _boxt16);
  $def("_boxt17", "test_3d_view_uses_nominal_kerf", ["plantBox","boxOptions","nominalBox","controls"], _boxt17);
  $def("_boxt18", "test_stack_tabs_sit_near_the_corners", ["plantBox"], _boxt18);
  $def("_boxt19", "test_comb_matches_material_thickness", ["plantBox","isWood","controls"], _boxt19);
  $def("_boxt20", "test_asanoha_engraving_is_centered", ["plantBox","isWood","controls","drawPart","asanohaPattern"], _boxt20);
  $def("_boxt21", "test_stacking_tabs_are_optional", ["plantBox","isWood","controls"], _boxt21);
  return main;
}
