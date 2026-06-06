import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { MutableRefObject } from 'react'
import type { NormalizedLandmark } from '../hooks/useFaceMesh'
import audifonosUrl from '../assets/audifonos.glb'

useGLTF.preload(audifonosUrl)

// Tuning constants
const DIST_SCALE  = 1.4   // depth multiplier (increase = model farther from camera)
const MODEL_SCALE = 3.0   // world-unit size at typical IPD (increase = bigger model)
const LERP_FACTOR = 0.2   // smoothing (lower = smoother but more lag)

interface HeadphonesOverlayProps {
  landmarksRef: MutableRefObject<NormalizedLandmark[] | null>
}

export default function HeadphonesOverlay({ landmarksRef }: HeadphonesOverlayProps) {
  const groupRef = useRef<THREE.Group>(null)
  const { camera } = useThree()
  const { scene } = useGLTF(audifonosUrl)

  const clonedScene = useMemo(() => {
    const clone = scene.clone()

    // Step 1: normalize scale so the model fits in a 1-unit bounding box.
    // The GLB was 11×12×4 units — 3× larger than the visible frustum.
    const box1 = new THREE.Box3().setFromObject(clone)
    const size = box1.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    clone.scale.setScalar(1 / maxDim)

    // Step 2: recompute bounding box AFTER scaling, then center at local origin.
    // (Centering before scaling would leave an offset after scale is applied.)
    const box2 = new THREE.Box3().setFromObject(clone)
    const center = box2.getCenter(new THREE.Vector3())
    clone.position.sub(center)

    // Step 3: force double-sided materials so inverted normals can't hide the mesh.
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
        mats.forEach(m => { (m as THREE.Material).side = THREE.DoubleSide })
      }
    })

    return clone
  }, [scene])

  useFrame(() => {
    const landmarks = landmarksRef.current
    if (!landmarks || !groupRef.current) return

    const forehead = landmarks[10]
    const earLeft  = landmarks[234]
    const earRight = landmarks[454]

    if (!forehead || !earLeft || !earRight) return

    // MediaPipe [0,1] → NDC [-1,1]; negate X to match mirrored video
    const ndcX = -(forehead.x * 2 - 1)
    const ndcY = -(forehead.y * 2 - 1)

    // Ray from camera through this NDC point
    const nearPoint = new THREE.Vector3(ndcX, ndcY, -1).unproject(camera)
    const rayDir = nearPoint.sub(camera.position).normalize()

    // Depth: larger IPD → face closer → smaller dist
    const ipdNorm = Math.hypot(earLeft.x - earRight.x, earLeft.y - earRight.y)
    const dist = THREE.MathUtils.clamp(DIST_SCALE / ipdNorm, 2, 12)

    const targetPos = camera.position.clone().addScaledVector(rayDir, dist)
    const yawAngle  = -Math.atan2(earRight.y - earLeft.y, earRight.x - earLeft.x)
    const targetScale = dist * MODEL_SCALE * ipdNorm

    groupRef.current.position.lerp(targetPos, LERP_FACTOR)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      yawAngle,
      LERP_FACTOR
    )
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, LERP_FACTOR)
    )
  })

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />
    </group>
  )
}
