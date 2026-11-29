import * as THREE from "three";

/*
 * MP4 → THREE texture, for projects whose moving thumbnail is a video instead of a GIF.
 * Returns the <video> itself (play / pause / currentTime / videoWidth already match what
 * the sphere expects from a GIF player) plus .texture and .destroy().
 */
export function isVideo(url) {
  return /\.(mp4|webm|mov)(\?|#|$)/i.test(url || "");
}

/** Resolves once the first frame is decodable; null on failure. */
export function loadVideo(url) {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = "auto";
    v.crossOrigin = "anonymous";
    const fail = () => resolve(null);
    v.addEventListener("error", fail, { once: true });
    v.addEventListener(
      "loadeddata",
      () => {
        const t = new THREE.VideoTexture(v);
        t.colorSpace = THREE.NoColorSpace;
        t.minFilter = THREE.LinearFilter;
        t.generateMipmaps = false;
        v.texture = t;
        v.destroy = () => {
          v.pause();
          t.dispose();
          v.removeAttribute("src");
          v.load();
        };
        resolve(v);
      },
      { once: true },
    );
    v.src = url;
    v.load();
  });
}
