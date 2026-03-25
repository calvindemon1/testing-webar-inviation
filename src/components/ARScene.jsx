import { onMount, onCleanup } from "solid-js";
import * as THREE from "three";
import { MindARThree } from "mind-ar/dist/mindar-image-three.prod.js";
// Import loader buat model 3D (GLTF / GLB)
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export default function ARScene() {
  let containerRef;
  let mindarThree;
  let mixer; // Buat nyimpen mesin animasi 3D

  onMount(async () => {
    // 1. Inisialisasi MindAR
    // mindarThree = new MindARThree({
    //   container: containerRef,
    //   imageTargetSrc:
    //     "https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/card-example/card.mind",
    //   uiScanning: "no",
    //   uiLoading: "no",
    // });
    mindarThree = new MindARThree({
      container: containerRef,
      imageTargetSrc: "/bydm6.mind",
      uiScanning: "no",
      uiLoading: "no",
    });

    const { renderer, scene, camera } = mindarThree;

    // 2. Setup Lighting (Biar model 3D-nya gak gelap)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(0, 5, 5);
    scene.add(directionalLight);

    // 3. Anchor (Titik tengah gambar target lu)
    const anchor = mindarThree.addAnchor(0);

    // 4. Load Model 3D Keren (Animasi Rakun)
    const loader = new GLTFLoader();
    loader.load(
      "https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/band-example/raccoon/scene.gltf",
      (gltf) => {
        const model = gltf.scene;

        // Atur posisi dan ukuran model biar pas di kartu
        model.scale.set(0.1, 0.1, 0.1);
        model.position.set(0, -0.2, 0); // Agak diturunin dikit biar napak

        anchor.group.add(model);

        // Kalau modelnya punya animasi, kita jalanin!
        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          const action = mixer.clipAction(gltf.animations[0]);
          action.play(); // Play animasinya
        }
      },
      undefined,
      (error) => {
        console.error("Gagal load 3D model:", error);
      },
    );

    // 5. Mulai Engine AR
    await mindarThree.start();

    // Clock buat ngatur kecepatan FPS animasi
    const clock = new THREE.Clock();

    renderer.setAnimationLoop(() => {
      const delta = clock.getDelta();

      // Update animasi 3D setiap frame
      if (mixer) {
        mixer.update(delta);
      }

      renderer.render(scene, camera);
    });
  });

  onCleanup(() => {
    if (mindarThree) {
      mindarThree.stop();
      mindarThree.renderer.setAnimationLoop(null);
      mindarThree.renderer.dispose();
    }
    const videoElements = document.querySelectorAll("video");
    videoElements.forEach((vid) => vid.remove());
  });

  return (
    <div
      ref={containerRef}
      // Kita samain ukurannya sama border di OverlayUI (inset-4 sm:inset-6)
      // Tambahin clip-safari biar sudut videonya beneran kepotong melengkung
      class="absolute inset-4 sm:inset-6 rounded-3xl z-10 overflow-hidden bg-black flex items-center justify-center animate-fade-in clip-safari shadow-2xl"
      style={{ "animation-duration": "1.5s" }}
    ></div>
  );
}
