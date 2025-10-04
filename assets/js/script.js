// === Scene Setup ===
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xFFFAE0);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 15);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Texture References
const loader = new THREE.TextureLoader();
const woodTexture = loader.load("textures/wood.png");

// Room Setup
const floorMaterial = new THREE.MeshStandardMaterial({ map: woodTexture });
const floor = new THREE.Mesh(new THREE.PlaneGeometry(25, 20), floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const wallMaterial = new THREE.MeshLambertMaterial({ color: 0xFFFBEB });
const rightwallBackgroundMaterial = new THREE.MeshLambertMaterial({ color: 0x75858F });
const backWall = new THREE.Mesh(new THREE.PlaneGeometry(25, 20), wallMaterial);
backWall.position.z = -10;
backWall.position.y = 5;
scene.add(backWall);

const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), rightwallBackgroundMaterial);
rightWall.rotation.y = -Math.PI / 2;
rightWall.position.x = 12;
rightWall.position.y = 5;
scene.add(rightWall);

const rightWallDetails = new THREE.Mesh(new THREE.BoxGeometry(2, 5, 20), wallMaterial);
rightWallDetails.position.set(10, 12.5, 0);
rightWallDetails.castShadow =true;
scene.add(rightWallDetails);

const leftWallDetails = new THREE.Mesh(new THREE.BoxGeometry(2, 2.5, 20), wallMaterial);
leftWallDetails.position.set(-10, 15, 0);
leftWallDetails.castShadow =true;
scene.add(leftWallDetails);

const wallBarMaterial = new THREE.MeshStandardMaterial({ color: 0xA17460});

const rightupperWallbar1 = new THREE.Mesh(new THREE.BoxGeometry(.25, .5, 30), wallBarMaterial);
rightupperWallbar1.position.set(10, 10, -5);
rightupperWallbar1.castShadow =true;
scene.add(rightupperWallbar1);

const rightupperWallbar2 = new THREE.Mesh(new THREE.BoxGeometry(.15, .25, 30), wallMaterial);
rightupperWallbar2.position.set(10, 2.5, -5);
rightupperWallbar2.castShadow =true;
scene.add(rightupperWallbar2);

const rightWallbar1 = new THREE.Mesh(new THREE.BoxGeometry(.25, 30, .5), wallBarMaterial);
rightWallbar1.position.set(10, 1.5, -9.5);
rightWallbar1.castShadow =true;
scene.add(rightWallbar1);

const rightWallbar2 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 30, 1.5), wallBarMaterial);
rightWallbar2.position.set(10, 1.5, -3);
rightWallbar2.castShadow =true;
scene.add(rightWallbar2);

const rightWallbar3 = new THREE.Mesh(new THREE.BoxGeometry(.25, 30, .5), wallBarMaterial);
rightWallbar3.position.set(10, 1.5, -2);
rightWallbar3.castShadow =true;
scene.add(rightWallbar3);

const leftWallbar1 = new THREE.Mesh(new THREE.BoxGeometry(.5, 30, .25), wallBarMaterial);
leftWallbar1.position.set(-10, 1.5, -9.5);
leftWallbar1.castShadow =true;
scene.add(leftWallbar1);

const leftWallbar2 = new THREE.Mesh(new THREE.BoxGeometry(.5, 30, .25), wallBarMaterial);
leftWallbar2.position.set(-10, 1.5, -3);
leftWallbar2.castShadow =true;
scene.add(leftWallbar2);

const leftWallbar3 = new THREE.Mesh(new THREE.BoxGeometry(.5, 30, .25), wallBarMaterial);
leftWallbar3.position.set(-10, 1.5, 3);
leftWallbar3.castShadow =true;
scene.add(leftWallbar3);

const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(20, 25), wallMaterial);
ceiling.rotation.x = Math.PI / 2;
ceiling.rotation.z = Math.PI / 2;
ceiling.position.x = 0;
ceiling.position.y = 15;
scene.add(ceiling);

// Kitchen stuffs
// Side stuff
const counterMaterial = new THREE.MeshStandardMaterial({ color: 0xA17460});
const sinkMaterial = new THREE.MeshStandardMaterial({ color: 0x4A4242});

// Damn im running out of words to label the parts
const sidecounter = new THREE.Mesh(new THREE.BoxGeometry(3, 2.5, 10), sinkMaterial);
sidecounter.position.set(-7, 1.5, 2);
sidecounter.castShadow =true;
sidecounter.receiveShadow =true;
scene.add(sidecounter);
const sidecounterbar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4, 20), counterMaterial);
sidecounterbar.position.set(-8.5, 1.5, 2);
sidecounterbar.castShadow =true;
sidecounterbar.receiveShadow =true;
scene.add(sidecounterbar);
const sidecounterlower = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.5, 20), counterMaterial);
sidecounterlower.position.set(-7.5, 1, 2);
sidecounterlower.castShadow =true;
sidecounterlower.receiveShadow =true;
scene.add(sidecounterlower);

//Middle Island stuffs
const islandcounter = new THREE.Mesh(new THREE.BoxGeometry(4, 1.75, 10), counterMaterial);
islandcounter.position.set(1, 1.75, 2);
islandcounter.receiveShadow =true;
scene.add(islandcounter);
const islandbase = new THREE.Mesh(new THREE.BoxGeometry(3.5, 2.5, 9), counterMaterial);
islandbase.position.set(1, 1.5, 2);
islandbase.receiveShadow =true;
scene.add(islandbase);
const islandcountertop = new THREE.Mesh(new THREE.BoxGeometry(4, .15, 10), sinkMaterial);
islandcountertop.position.set(1, 2.9, 2);
islandcountertop.receiveShadow =true;
scene.add(islandcountertop);

const lampMaterial = new THREE.MeshStandardMaterial({ color: 0x1C1C21});

const islandlamp = new THREE.Mesh(new THREE.CylinderGeometry( .05, .05, 5, 64 ), lampMaterial);
islandlamp.position.set(1, 10, 2);
islandlamp.receiveShadow =true;
scene.add(islandlamp);

const islandLampCone = new THREE.Mesh(new THREE.ConeGeometry( 0.5, 1, 64), lampMaterial);
islandLampCone.position.set(1, 7.5, 2);
islandLampCone.receiveShadow =true;
scene.add(islandLampCone);

const test = new THREE.PointLight(0xFFDD8F, 100, 20);
test.position.set(1, 5, 1);
scene.add(test);

// some stuffs

const plateMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff});

const islandPlate1 = new THREE.Mesh(new THREE.CylinderGeometry( 0.75, 0.75, .05, 64 ), plateMaterial);
islandPlate1.position.set(0, 3, -1.5);
islandPlate1.receiveShadow =true;
scene.add(islandPlate1);

const islandPlate2 = new THREE.Mesh(new THREE.CylinderGeometry( 0.75, 0.75, .05, 64 ), plateMaterial);
islandPlate2.position.set(2, 3, 4);
islandPlate2.receiveShadow =true;
scene.add(islandPlate2);

const islandPlate3 = new THREE.Mesh(new THREE.CylinderGeometry( 0.75, 0.75, .05, 64 ), plateMaterial);
islandPlate3.position.set(2, 3, -1.5);
islandPlate3.receiveShadow =true;
scene.add(islandPlate3);

// === Lights ===
// 1. Ambient light (overall brightness)
const ambientLight = new THREE.AmbientLight(0xFFB66E, .8);
scene.add(ambientLight);


let sideLightBrightness = 500;
let sideLightDistance = 500;

const sunlightHelper = new THREE.PointLight(0xFFFBEB, sideLightBrightness, sideLightDistance);
sunlightHelper.position.set(-20, 9, 0);
scene.add(sunlightHelper);

// 3. Directional light (sunlight through window)
const sunlight = new THREE.DirectionalLight(0xFFFAE0, 1);
sunlight.position.set(-5, 8, 0);
sunlight.castShadow = true; // <— important!
sunlight.shadow.mapSize.width = 2048;
sunlight.shadow.mapSize.height = 2048;
sunlight.shadow.camera.left = -20;
sunlight.shadow.camera.right = 20;
sunlight.shadow.camera.top = 20;
sunlight.shadow.camera.bottom = -20;
scene.add(sunlight);

// === Animation Loop ===
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

// === Resize Handling ===
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
