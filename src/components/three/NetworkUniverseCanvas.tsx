import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, Html, OrbitControls, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { NodeProject } from '../../data/portfolioData'

interface UniverseSceneProps {
  nodes: NodeProject[]
  selectedId: string
  faultNodeId: string | null
  highlightDomain: NodeProject['domain'] | 'all'
  cameraTargetPos: [number, number, number]
  globeSpeed: number
  isMobile: boolean
  reducedMotion: boolean
  lowQuality: boolean
  onSelectNode: (node: NodeProject) => void
}

function InstancedStarField({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const stars = useMemo(() => {
    const arr: { pos: [number, number, number]; scale: number }[] = []
    for (let i = 0; i < count; i++) {
      // Deterministic spherical distribution without expensive runtime allocations
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const radius = 6.5 + (i % 7) * 0.85
      arr.push({
        pos: [
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi) * 0.8,
          radius * Math.sin(phi) * Math.sin(theta),
        ],
        scale: 0.018 + (i % 4) * 0.009,
      })
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!meshRef.current) return
    if (!reducedMotion) {
      meshRef.current.rotation.y += delta * 0.018
    }
    // Populate transforms once on first frame or keep synced cleanly
    if (state.clock.elapsedTime < 0.25) {
      for (let i = 0; i < stars.length; i++) {
        dummy.position.set(...stars[i].pos)
        dummy.scale.setScalar(stars[i].scale)
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, dummy.matrix)
      }
      meshRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#94A3B8" transparent opacity={0.55} />
    </instancedMesh>
  )
}

function ConnectionArc({
  start,
  end,
  color,
  opacity,
}: {
  start: [number, number, number]
  end: [number, number, number]
  color: string
  opacity: number
}) {
  const lineObject = useMemo(() => {
    const vStart = new THREE.Vector3(...start)
    const vEnd = new THREE.Vector3(...end)
    const mid = vStart.clone().add(vEnd).multiplyScalar(0.5).normalize().multiplyScalar(2.05)
    const curve = new THREE.QuadraticBezierCurve3(vStart, mid, vEnd)
    const points = curve.getPoints(24)
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
    return new THREE.Line(geo, mat)
  }, [start, end, color, opacity])

  useEffect(() => {
    return () => {
      lineObject.geometry.dispose()
      ;(lineObject.material as THREE.Material).dispose()
    }
  }, [lineObject])

  return <primitive object={lineObject} />
}

function FloatingNode({
  node,
  isSelected,
  isFault,
  dimmed,
  reducedMotion,
  onSelect,
  onHoverChange,
}: {
  node: NodeProject
  isSelected: boolean
  isFault: boolean
  dimmed: boolean
  reducedMotion: boolean
  onSelect: (node: NodeProject) => void
  onHoverChange: (node: NodeProject | null) => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const colorHex = isFault ? '#FB7185' : node.accent === 'amber' ? '#FBBF24' : '#22D3EE'

  useFrame((state) => {
    if (!groupRef.current) return
    const targetScale = isSelected || hovered || isFault ? 1.32 : dimmed ? 0.78 : 1.0
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      reducedMotion ? 1 : 0.14,
    )
    if (!reducedMotion && isFault) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 5) * 0.12
      groupRef.current.scale.multiplyScalar(pulse)
    }
  })

  return (
    <group position={node.position3D}>
      <group
        ref={groupRef}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(node)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          onHoverChange(node)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          onHoverChange(null)
          document.body.style.cursor = 'auto'
        }}
      >
        <mesh>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color={colorHex}
            emissive={colorHex}
            emissiveIntensity={isSelected || isFault ? 1.35 : 0.55}
            roughness={0.25}
            metalness={0.4}
            transparent
            opacity={dimmed && !isSelected && !isFault ? 0.45 : 1}
          />
        </mesh>

        {(isSelected || isFault) && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.2, 0.24, 24]} />
            <meshBasicMaterial color={colorHex} side={THREE.DoubleSide} transparent opacity={0.85} />
          </mesh>
        )}
      </group>
    </group>
  )
}

function PersistentNodeLabel({
  node,
  prefix,
  visible,
}: {
  node: NodeProject | null
  prefix: string
  visible: boolean
}) {
  const pos: [number, number, number] = node
    ? [node.position3D[0], node.position3D[1] + 0.28, node.position3D[2]]
    : [0, 0, 0]

  return (
    <group position={pos}>
      <Html distanceFactor={8} center style={{ pointerEvents: 'none' }}>
        <div
          style={{ display: visible && node ? 'block' : 'none' }}
          className="whitespace-nowrap rounded border border-space-border bg-space-panel/95 px-2 py-0.5 font-mono text-[11px] font-semibold text-space-text shadow-lg"
        >
          {node ? `${prefix}${node.code}` : ''}
        </div>
      </Html>
    </group>
  )
}

function CameraRig({
  targetPos,
  reducedMotion,
}: {
  targetPos: [number, number, number]
  reducedMotion: boolean
}) {
  const { camera } = useThree()
  const vec = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const px = reducedMotion ? 0 : state.pointer.x * 0.25
    const py = reducedMotion ? 0 : state.pointer.y * 0.18
    vec.set(targetPos[0] + px, targetPos[1] + py, targetPos[2])
    camera.position.lerp(vec, reducedMotion ? 1 : 0.06)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function NetworkGlobeCore({
  nodes,
  selectedId,
  faultNodeId,
  highlightDomain,
  cameraTargetPos,
  globeSpeed,
  isMobile,
  reducedMotion,
  lowQuality,
  onSelectNode,
}: UniverseSceneProps) {
  const globeRef = useRef<THREE.Group>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const [hoveredNode, setHoveredNode] = useState<NodeProject | null>(null)

  useFrame((_, delta) => {
    if (reducedMotion) return
    if (globeRef.current) globeRef.current.rotation.y += delta * globeSpeed
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.08
    if (ringBRef.current) ringBRef.current.rotation.x -= delta * 0.06
  })

  const arcPairs = useMemo(() => {
    const pairs: { a: NodeProject; b: NodeProject }[] = []
    for (let i = 0; i < nodes.length; i++) {
      pairs.push({ a: nodes[i], b: nodes[(i + 1) % nodes.length] })
      if (i % 2 === 0) {
        pairs.push({ a: nodes[i], b: nodes[(i + 3) % nodes.length] })
      }
    }
    return pairs
  }, [nodes])

  const starCount = lowQuality ? 90 : isMobile ? 120 : 220
  const selectedNode = nodes.find((n) => n.id === selectedId) || null
  const faultNode = nodes.find((n) => n.id === faultNodeId) || null
  const activeCalloutNode = hoveredNode || selectedNode

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 4, 6]} intensity={1.1} color="#F1F5F9" />
      <pointLight position={[-4, -3, -4]} intensity={0.75} color="#22D3EE" />
      <pointLight position={[3, 2, -3]} intensity={0.55} color="#F59E0B" />

      <InstancedStarField count={starCount} reducedMotion={reducedMotion} />

      <group ref={globeRef}>
        {/* Inner globe sphere */}
        <mesh>
          <sphereGeometry args={[1.18, isMobile ? 18 : 26, isMobile ? 18 : 26]} />
          <meshStandardMaterial
            color="#0B1324"
            roughness={0.75}
            metalness={0.2}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Low-poly geodesic network wireframe */}
        <mesh>
          <icosahedronGeometry args={[1.24, 2]} />
          <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.24} />
        </mesh>

        {/* Orbital telemetry rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.98, 0.008, 6, 72]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.35} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-Math.PI / 4, 0.4, 0.2]}>
          <torusGeometry args={[2.22, 0.007, 6, 72]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.28} />
        </mesh>

        {/* Interconnected network arcs */}
        {arcPairs.map(({ a, b }) => {
          const isFaultLink = faultNodeId === a.id || faultNodeId === b.id
          const isActiveLink = selectedId === a.id || selectedId === b.id
          const color = isFaultLink ? '#FB7185' : isActiveLink ? '#22D3EE' : '#334155'
          const opacity = isFaultLink || isActiveLink ? 0.78 : 0.35
          return (
            <ConnectionArc
              key={`${a.id}-${b.id}`}
              start={a.position3D}
              end={b.position3D}
              color={color}
              opacity={opacity}
            />
          )
        })}

        {/* Interactive floating project nodes */}
        {nodes.map((node) => {
          const dimmed = highlightDomain !== 'all' && node.domain !== highlightDomain
          return (
            <FloatingNode
              key={node.id}
              node={node}
              isSelected={selectedId === node.id}
              isFault={faultNodeId === node.id}
              dimmed={dimmed}
              reducedMotion={reducedMotion}
              onSelect={onSelectNode}
              onHoverChange={setHoveredNode}
            />
          )
        })}

        <PersistentNodeLabel
          node={activeCalloutNode}
          prefix=""
          visible={Boolean(activeCalloutNode && activeCalloutNode.id !== faultNodeId)}
        />
        <PersistentNodeLabel
          node={faultNode}
          prefix="GANGGUAN: "
          visible={Boolean(faultNode)}
        />
      </group>

      <CameraRig targetPos={cameraTargetPos} reducedMotion={reducedMotion} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.55}
      />
    </>
  )
}

export default function NetworkUniverseCanvas(
  props: Omit<UniverseSceneProps, 'lowQuality'>,
) {
  const [lowQuality, setLowQuality] = useState(false)

  return (
    <Canvas
      dpr={props.isMobile ? 1 : [1, 1.5]}
      camera={{ position: props.cameraTargetPos, fov: props.isMobile ? 52 : 44 }}
      gl={{ antialias: !props.isMobile, powerPreference: 'high-performance' }}
      fallback={
        <div className="flex h-full items-center justify-center p-4 text-sm text-space-muted">
          WebGL tidak tersedia pada perangkat ini.
        </div>
      }
    >
      <PerformanceMonitor onDecline={() => setLowQuality(true)} onIncline={() => setLowQuality(false)} />
      <AdaptiveDpr pixelated />
      <NetworkGlobeCore {...props} lowQuality={lowQuality} />
    </Canvas>
  )
}
