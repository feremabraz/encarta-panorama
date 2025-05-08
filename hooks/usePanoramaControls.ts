import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PanoramaControlsOptions {
  initialFov: number;
  minFov: number;
  maxFov: number;
}

const usePanoramaControls = (
  camera: THREE.PerspectiveCamera,
  domElement: HTMLElement,
  options: PanoramaControlsOptions
) => {
  // biome-ignore lint/correctness/noUnusedVariables: <explanation>
  const { initialFov, minFov, maxFov } = options;
  const isUserInteracting = useRef(false);
  const onPointerDownMouseX = useRef(0);
  const onPointerDownMouseY = useRef(0);
  const lon = useRef(0);
  const lat = useRef(0);
  const onPointerDownLon = useRef(0);
  const onPointerDownLat = useRef(0);
  const phi = useRef(0);
  const theta = useRef(0);
  const distance = useRef(50);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.isPrimary === false) return;

      isUserInteracting.current = true;

      onPointerDownMouseX.current = event.clientX;
      onPointerDownMouseY.current = event.clientY;

      onPointerDownLon.current = lon.current;
      onPointerDownLat.current = lat.current;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.isPrimary === false) return;

      if (isUserInteracting.current) {
        lon.current =
          (onPointerDownMouseX.current - event.clientX) * 0.1 + onPointerDownLon.current;
        lat.current =
          (event.clientY - onPointerDownMouseY.current) * 0.1 + onPointerDownLat.current;
      }
    };

    const onPointerUp = () => {
      isUserInteracting.current = false;
    };

    const onWheel = (event: WheelEvent) => {
      const fov = camera.fov + event.deltaY * 0.05;
      camera.fov = THREE.MathUtils.clamp(fov, minFov, maxFov);
      camera.updateProjectionMatrix();
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 1) {
        onPointerDown(event.touches[0] as unknown as PointerEvent);
      }
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length === 1) {
        onPointerMove(event.touches[0] as unknown as PointerEvent);
      }
    };

    const onTouchEnd = () => {
      onPointerUp();
    };

    domElement.addEventListener('pointerdown', onPointerDown);
    domElement.addEventListener('pointermove', onPointerMove);
    domElement.addEventListener('pointerup', onPointerUp);
    domElement.addEventListener('wheel', onWheel);
    domElement.addEventListener('touchstart', onTouchStart);
    domElement.addEventListener('touchmove', onTouchMove);
    domElement.addEventListener('touchend', onTouchEnd);

    return () => {
      domElement.removeEventListener('pointerdown', onPointerDown);
      domElement.removeEventListener('pointermove', onPointerMove);
      domElement.removeEventListener('pointerup', onPointerUp);
      domElement.removeEventListener('wheel', onWheel);
      domElement.removeEventListener('touchstart', onTouchStart);
      domElement.removeEventListener('touchmove', onTouchMove);
      domElement.removeEventListener('touchend', onTouchEnd);
    };
  }, [camera, domElement, minFov, maxFov]);

  const update = () => {
    lat.current = Math.max(-85, Math.min(85, lat.current));
    phi.current = THREE.MathUtils.degToRad(90 - lat.current);
    theta.current = THREE.MathUtils.degToRad(lon.current);

    const x = distance.current * Math.sin(phi.current) * Math.cos(theta.current);
    const y = distance.current * Math.cos(phi.current);
    const z = distance.current * Math.sin(phi.current) * Math.sin(theta.current);

    camera.lookAt(x, y, z);
  };

  return { update };
};

export default usePanoramaControls;
