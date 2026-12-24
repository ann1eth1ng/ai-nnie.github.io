import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const experiences = [
  {
    id: "origin", number: "01", title: "起点", period: "CHAPTER 01 · 待补充年份", summary: "一切从一个小小的好奇心开始。", body: "这里会放你的第一段真实经历。我们可以写成一段简短、像关卡开场旁白一样的故事。", tags: ["好奇心", "起点"], position: [-4.4, 0.58, 2.7], color: 0xffd452 },
  {
    id: "explore", number: "02", title: "探索", period: "CHAPTER 02 · 待补充年份", summary: "走出熟悉的地图，开始做自己的选择。", body: "这里会放你的第二段真实经历。可以加入地点、角色、你做过的事，以及这一关留下的能力徽章。", tags: ["探索", "成长"], position: [-1.1, 0.66, -1.1], color: 0xf48d68 },
  {
    id: "collab", number: "03", title: "协作", period: "CHAPTER 03 · 待补充年份", summary: "遇见一起把想法变成现实的人。", body: "这里会放一段团队、项目或合作经历。卡片可以链接到作品、照片或项目页面。", tags: ["协作", "作品"], position: [2.2, 0.72, 1.5], color: 0x68cbb8 },
  {
    id: "ai", number: "04", title: "AI 实验", period: "CHAPTER 04 · 正在发生", summary: "和 AI 一起，把下一种可能做出来。", body: "这里会放你正在探索的 AI、创作或个人项目。它可以是一关没有终点的开放地图。", tags: ["AI", "进行中"], position: [4.5, 0.8, -2.1], color: 0x8f9df4 },
];

const canvas = document.querySelector("#scene");
const loading = document.querySelector("#loading");
const stageList = document.querySelector("#stageList");
const panel = document.querySelector("#stagePanel");
const closePanel = document.querySelector("#closePanel");
const nextStage = document.querySelector("#nextStage");
const reducedMotion = document.querySelector("#reducedMotion");
const transitionWipe = document.querySelector("#transitionWipe");

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x8ad9e8, 18, 39);
scene.background = new THREE.Color(0x8ad9e8);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;

const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(11.6, 16.5, 16.5);
camera.lookAt(0, 0, 0);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.enablePan = false;
controls.enableZoom = false;
controls.minPolarAngle = 0.76;
controls.maxPolarAngle = 0.95;
controls.minAzimuthAngle = -0.08;
controls.maxAzimuthAngle = 0.08;
controls.target.set(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xfff6d8, 0x3d8091, 2.3));
const keyLight = new THREE.DirectionalLight(0xfff0c2, 4.0);
keyLight.position.set(-8, 14, 10);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.left = -18;
keyLight.shadow.camera.right = 18;
keyLight.shadow.camera.top = 18;
keyLight.shadow.camera.bottom = -18;
scene.add(keyLight);

const world = new THREE.Group();
scene.add(world);

const water = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 0.18, 64), new THREE.MeshStandardMaterial({ color: 0x38b7d3, roughness: 0.72, metalness: 0.02 }));
water.position.y = -0.44;
water.receiveShadow = true;
world.add(water);

function island(x, z, sx, sz, rotation = 0) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotation;
  const earth = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.05, 0.75, 12), new THREE.MeshStandardMaterial({ color: 0x9b6849, roughness: 1 }));
  earth.scale.set(sx, 1, sz);
  earth.castShadow = earth.receiveShadow = true;
  group.add(earth);
  const grass = new THREE.Mesh(new THREE.CylinderGeometry(2.26, 2.0, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0x80c969, roughness: 0.92 }));
  grass.position.y = 0.48;
  grass.scale.set(sx, 1, sz);
  grass.receiveShadow = true;
  group.add(grass);
  for (let i = 0; i < 4; i += 1) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16 + Math.random() * 0.13, 0), new THREE.MeshStandardMaterial({ color: 0x7f8f88, roughness: 1 }));
    const angle = Math.random() * Math.PI * 2;
    const radius = 1.0 + Math.random() * 1.4;
    rock.position.set(Math.cos(angle) * radius * sx, 0.67, Math.sin(angle) * radius * sz);
    rock.scale.y = 0.55;
    rock.castShadow = true;
    group.add(rock);
  }
  world.add(group);
  return group;
}

island(-3.8, 2.6, 1.35, .95, -0.3);
island(-1.2, -1.3, 1.25, .95, 0.4);
island(2.2, 1.55, 1.26, .92, -0.4);
island(4.4, -2.2, 1.3, .88, 0.28);
island(0.0, 2.75, .7, .55, 0.1);

function makePath(points) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.095, 8, false), new THREE.MeshStandardMaterial({ color: 0xf3c877, roughness: .95 }));
  tube.castShadow = true;
  world.add(tube);
  return curve;
}

const route = makePath([
  [-4.35, .74, 2.55], [-3.1, .85, 1.15], [-1.18, .83, -1.1], [.45, .87, .15], [2.2, .88, 1.47], [3.35, .95, -.2], [4.48, 1.0, -2.05],
]);

function createCloud(x, y, z, scale) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.scale.setScalar(scale);
  for (let i = 0; i < 4; i += 1) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(.55 + Math.random() * .35, 12, 8), new THREE.MeshStandardMaterial({ color: 0xf8ffff, roughness: 1, transparent: true, opacity: .82 }));
    puff.position.set((i - 1.5) * .55, Math.random() * .25, Math.sin(i) * .18);
    puff.scale.y = .62;
    group.add(puff);
  }
  world.add(group);
  return group;
}
const clouds = [createCloud(-6, 2.7, -3.4, 1.3), createCloud(5.8, 3.0, 3.3, 1.1), createCloud(-1.2, 3.4, 4.2, .8)];

function createTree(x, z, scale = 1) {
  const group = new THREE.Group();
  group.position.set(x, .6, z);
  group.scale.setScalar(scale);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.1, .15, .65, 7), new THREE.MeshStandardMaterial({ color: 0x8b5c3b, roughness: 1 }));
  trunk.position.y = .32;
  const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(.48, 1), new THREE.MeshStandardMaterial({ color: 0x54ad62, roughness: .9 }));
  crown.position.y = .82;
  crown.castShadow = true;
  group.add(trunk, crown);
  world.add(group);
  return group;
}
createTree(-5.0, 2.9, .9); createTree(-3.3, 3.25, .72); createTree(-.45, -1.75, .9); createTree(2.75, 1.95, .8); createTree(4.8, -2.7, .84);

function createNode(experience, index) {
  const group = new THREE.Group();
  group.position.set(...experience.position);
  group.userData.stageIndex = index;
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(.46, .56, .18, 12), new THREE.MeshStandardMaterial({ color: 0xfff3cb, roughness: .8 }));
  pedestal.castShadow = pedestal.receiveShadow = true;
  group.add(pedestal);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), new THREE.MeshStandardMaterial({ color: experience.color, emissive: experience.color, emissiveIntensity: .2, roughness: .45 }));
  beacon.position.y = .42;
  beacon.castShadow = true;
  group.add(beacon);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.42, .045, 8, 28), new THREE.MeshBasicMaterial({ color: experience.color, transparent: true, opacity: .78 }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = .08;
  group.add(ring);
  const flag = new THREE.Mesh(new THREE.BoxGeometry(.045, .64, .045), new THREE.MeshStandardMaterial({ color: 0x774f41 }));
  flag.position.set(.28, .38, 0);
  const flagTop = new THREE.Mesh(new THREE.BoxGeometry(.35, .2, .05), new THREE.MeshStandardMaterial({ color: experience.color, roughness: .7 }));
  flagTop.position.set(.43, .59, 0);
  group.add(flag, flagTop);
  group.userData.beacon = beacon;
  group.userData.ring = ring;
  world.add(group);
  return group;
}
const nodes = experiences.map(createNode);

function createCar() {
  const car = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(.74, .25, .45), new THREE.MeshStandardMaterial({ color: 0xf07b52, roughness: .68 }));
  body.position.y = .2;
  body.castShadow = true;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(.37, .23, .38), new THREE.MeshStandardMaterial({ color: 0x4e8fba, roughness: .32, metalness: .08 }));
  cabin.position.set(-.03, .42, 0);
  cabin.castShadow = true;
  car.add(body, cabin);
  [-.25, .25].forEach((x) => [-.25, .25].forEach((z) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.105, .105, .08, 12), new THREE.MeshStandardMaterial({ color: 0x273a4b, roughness: 1 }));
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, .1, z);
    car.add(wheel);
  }));
  const light = new THREE.PointLight(0xffdf8a, 1.5, 2.5);
  light.position.set(.4, .27, 0);
  car.add(light);
  world.add(car);
  car.position.copy(nodes[0].position);
  car.position.y += .08;
  return car;
}
const car = createCar();
let blenderWorld = null;
let blenderMixer = null;
let blenderCar = null;
let blenderNodes = [];
let activeCar = car;

function loadBlenderWorld() {
  const loader = new GLTFLoader();
  loader.load("./assets/ai_nnie_map.glb", (gltf) => {
    blenderWorld = gltf.scene;
    blenderWorld.name = "BlenderWorld";
    blenderWorld.position.set(0, 0, 0);
    // glTF converts Blender's Y-up-authored map to Z-up coordinates.
    // Rotate it back so the map's elevation becomes Three.js Y.
    blenderWorld.rotation.x = Math.PI / 2;
    blenderWorld.scale.setScalar(0.92);
    blenderWorld.position.set(0, 2.1, 0);
    scene.add(blenderWorld);
    const blenderBounds = new THREE.Box3().setFromObject(blenderWorld);
    console.info('Blender world loaded ' + JSON.stringify([blenderBounds.min.toArray(), blenderBounds.max.toArray()]));
    world.visible = false;
    blenderCar = blenderWorld.getObjectByName("AI-nnie_Vehicle");
    // Use the car authored in Blender when the GLB is available.
    activeCar = blenderCar || car;
    blenderWorld.traverse((object) => {
      if (object.isMesh) {
        const objectName = object.name.toLowerCase();
        let color = 0xc5e6b3;
        if (objectName.includes('water')) color = 0x3ebbd1;
        else if (objectName.includes('earth')) color = 0x8f5b43;
        else if (objectName.includes('grass')) color = 0x86cf67;
        else if (objectName.includes('road')) color = 0xf3c575;
        else if (objectName.includes('rock')) color = 0x82939a;
        else if (objectName.includes('cloud')) color = 0xf5fbfa;
        else if (objectName.includes('vehicle_body')) color = 0xf07a52;
        else if (objectName.includes('vehicle_cabin')) color = 0x4d8fba;
        else if (objectName.includes('vehicle_wheel')) color = 0x253743;
        else if (objectName.includes('beacon')) color = 0xffc950;
        object.material = new THREE.MeshStandardMaterial({ color, roughness: .88, side: THREE.DoubleSide });
        object.castShadow = true;
        object.receiveShadow = true;
      }
      const match = object.name.match(/Stage_(\d+)_Beacon/);
      if (match) {
        object.userData.stageIndex = Number(match[1]) - 1;
        blenderNodes.push(object);
      }
    });
    let blenderMeshCount = 0;
    blenderWorld.traverse((object) => { if (object.isMesh) blenderMeshCount += 1; });
    console.info('Blender mesh count ' + blenderMeshCount + ' visible ' + blenderWorld.visible + ' children ' + blenderWorld.children.length);
    if (gltf.animations.length) {
      blenderMixer = new THREE.AnimationMixer(blenderWorld);
      gltf.animations.forEach((clip) => {
        if (!clip.name.toLowerCase().includes('car_drive')) blenderMixer.clipAction(clip).play();
      });
    }
    loading.classList.add("done");
  }, undefined, (error) => {
    console.warn("Blender GLB failed to load. Using the interactive fallback scene.", error);
    loading.classList.add("done");
  });
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let selectedIndex = 0;
let moving = false;
let moveStart = 0;
let moveFrom = new THREE.Vector3();
let moveTo = new THREE.Vector3();

function populateStageList() {
  stageList.innerHTML = experiences.map((experience, index) => `<button class="stage-button" data-stage="${index}" type="button"><span class="stage-number">${experience.number}</span><span><strong>${experience.title}</strong><small>${experience.period.replace("CHAPTER ", "")}</small></span></button>`).join("");
  stageList.querySelectorAll("[data-stage]").forEach((button) => button.addEventListener("click", () => selectStage(Number(button.dataset.stage))));
}

function updateActiveButton() {
  stageList.querySelectorAll(".stage-button").forEach((button, index) => button.classList.toggle("active", index === selectedIndex));
}

function openPanel(index) {
  const experience = experiences[index];
  document.querySelector("#panelKicker").textContent = experience.period;
  document.querySelector("#panelTitle").textContent = experience.title;
  document.querySelector("#panelPeriod").textContent = `关卡 ${experience.number}  ·  AINNIE ODYSSEY`;
  document.querySelector("#panelSummary").textContent = experience.summary;
  document.querySelector("#panelBody").textContent = experience.body;
  document.querySelector("#panelTags").innerHTML = experience.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
  panel.setAttribute("aria-hidden", "false");
  panel.classList.add("open");
}

function closeStagePanel() { panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); }

function selectStage(index) {
  if (!experiences[index] || moving) return;
  selectedIndex = index;
  updateActiveButton();
  moving = true;
  moveStart = performance.now();
  moveFrom.copy(activeCar.position);
  if (blenderWorld && blenderNodes[index]) {
    const targetWorld = blenderNodes[index].getWorldPosition(new THREE.Vector3());
    targetWorld.y -= .32;
    moveTo.copy(blenderWorld.worldToLocal(targetWorld));
  } else {
    moveTo.copy(nodes[index].position);
    moveTo.y += .08;
  }
  closeStagePanel();
  transitionWipe.classList.remove("recede");
  transitionWipe.classList.add("active");
  window.setTimeout(() => transitionWipe.classList.add("recede"), 470);
  window.setTimeout(() => transitionWipe.classList.remove("active", "recede"), 1150);
}

function animateCar(now) {
  if (!moving) return;
  const raw = Math.min((now - moveStart) / 900, 1);
  const eased = 1 - Math.pow(1 - raw, 3);
  activeCar.position.lerpVectors(moveFrom, moveTo, eased);
  activeCar.position.y += Math.sin(raw * Math.PI) * .12;
  if (raw >= 1) { moving = false; openPanel(selectedIndex); }
}

function pointerToNdc(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

canvas.addEventListener("pointerup", (event) => {
  pointerToNdc(event);
  raycaster.setFromCamera(pointer, camera);
  const hitTargets = blenderNodes.length ? blenderNodes : nodes;
  const hits = raycaster.intersectObjects(hitTargets, true);
  const node = hits.find((hit) => hit.object.parent?.userData?.stageIndex !== undefined || hit.object.parent?.parent?.userData?.stageIndex !== undefined);
  if (!node) return;
  let target = node.object;
  while (target.parent && target.userData.stageIndex === undefined) target = target.parent;
  selectStage(target.userData.stageIndex);
});

closePanel.addEventListener("click", closeStagePanel);
nextStage.addEventListener("click", () => selectStage((selectedIndex + 1) % experiences.length));
document.querySelector("#mapToggle").addEventListener("click", () => stageList.classList.toggle("show-mobile"));

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", onResize);

populateStageList();
updateActiveButton();
loadBlenderWorld();
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (prefersReducedMotion) reducedMotion.hidden = false;

let startTime = performance.now();
function tick(now) {
  const time = (now - startTime) / 1000;
  clouds.forEach((cloud, index) => { cloud.position.x += Math.sin(time * .08 + index) * .0009; cloud.position.y += Math.sin(time * .35 + index) * .00045; });
  nodes.forEach((node, index) => {
    const pulse = 1 + Math.sin(time * 2.2 + index) * .06;
    node.userData.beacon.scale.setScalar(pulse);
    node.userData.ring.rotation.z = time * (.55 + index * .04);
    node.userData.ring.material.opacity = .44 + (Math.sin(time * 2.1 + index) + 1) * .13;
  });
  animateCar(now);
  if (blenderMixer) blenderMixer.update(0.016);
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame((now) => { loading.classList.add("done"); tick(now); });
