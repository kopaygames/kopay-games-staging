import * as THREE from 'three'

/**
 * Lightweight procedural 3D mascot prototype for the KOPAY home screen.
 * No external model downloads: all geometry is generated locally.
 */
export function initHome3D(canvas) {
  if (!canvas || !window.WebGLRenderingContext) return

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power'
    })
  } catch (error) {
    canvas.parentElement?.classList.add('hero-3d-fallback')
    return
  }

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0.15, 8)

  const root = new THREE.Group()
  scene.add(root)

  const violet = new THREE.MeshStandardMaterial({ color: 0x9b7bff, roughness: 0.32, metalness: 0.18 })
  const cyan = new THREE.MeshStandardMaterial({ color: 0x42d9e8, roughness: 0.3, metalness: 0.2 })
  const dark = new THREE.MeshStandardMaterial({ color: 0x211b3c, roughness: 0.5, metalness: 0.12 })
  const white = new THREE.MeshStandardMaterial({ color: 0xf5f0ff, roughness: 0.25 })
  const black = new THREE.MeshStandardMaterial({ color: 0x171326, roughness: 0.35 })

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.68, 0.72, 6, 12), violet)
  body.position.y = -0.55
  root.add(body)

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.78, 40, 32), cyan)
  head.position.set(0, 0.72, 0.05)
  root.add(head)

  const earGeometry = new THREE.ConeGeometry(0.2, 0.48, 24)
  ;[-0.48, 0.48].forEach((x, index) => {
    const ear = new THREE.Mesh(earGeometry, index ? violet : cyan)
    ear.position.set(x, 1.42, 0)
    ear.rotation.z = index ? -0.35 : 0.35
    root.add(ear)
  })

  ;[-0.27, 0.27].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 16), white)
    eye.position.set(x, 0.82, 0.72)
    root.add(eye)
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 12), black)
    pupil.position.set(x, 0.81, 0.81)
    root.add(pupil)
  })

  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 24, Math.PI), black)
  smile.position.set(0, 0.47, 0.77)
  smile.rotation.z = Math.PI
  root.add(smile)

  const armGeometry = new THREE.CapsuleGeometry(0.13, 0.46, 4, 8)
  ;[-1, 1].forEach(side => {
    const arm = new THREE.Mesh(armGeometry, violet)
    arm.position.set(side * 0.78, -0.42, 0.04)
    arm.rotation.z = side * -0.7
    root.add(arm)
  })

  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.55, 0.16, 64),
    dark
  )
  platform.position.y = -1.55
  root.add(platform)

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(1.72, 0.018, 8, 100),
    cyan
  )
  halo.rotation.x = Math.PI / 2.35
  halo.position.y = -0.15
  root.add(halo)

  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.012, 8, 100),
    violet
  )
  orbit.rotation.set(1.05, 0.3, -0.35)
  root.add(orbit)

  const particles = new THREE.Group()
  const particleMaterial = new THREE.MeshBasicMaterial({ color: 0xa78bfa })
  for (let i = 0; i < 18; i += 1) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.025 + (i % 3) * 0.012, 8, 8), particleMaterial)
    const angle = (i / 18) * Math.PI * 2
    dot.position.set(Math.cos(angle) * (2.1 + (i % 2) * 0.3), Math.sin(angle * 2) * 0.65, Math.sin(angle) * 0.55)
    particles.add(dot)
  }
  root.add(particles)

  scene.add(new THREE.HemisphereLight(0xc9d8ff, 0x20142f, 2.1))
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.2)
  keyLight.position.set(3, 5, 6)
  scene.add(keyLight)
  const rimLight = new THREE.PointLight(0x7c5cff, 18, 12)
  rimLight.position.set(-3, 0, 3)
  scene.add(rimLight)
  const fillLight = new THREE.PointLight(0x22d3ee, 12, 10)
  fillLight.position.set(3, -1, 2)
  scene.add(fillLight)

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const pointer = { x: 0, y: 0 }
  const onPointerMove = event => {
    const bounds = canvas.getBoundingClientRect()
    pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
  }
  canvas.parentElement?.addEventListener('pointermove', onPointerMove, { passive: true })

  const resize = () => {
    const width = Math.max(1, canvas.clientWidth)
    const height = Math.max(1, canvas.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  const clock = new THREE.Clock()
  let frame = 0
  const animate = () => {
    frame = window.requestAnimationFrame(animate)
    const time = clock.getElapsedTime()
    if (!reducedMotion) {
      root.position.y = Math.sin(time * 1.15) * 0.12
      root.rotation.y += (pointer.x * 0.18 - root.rotation.y) * 0.025
      root.rotation.x += (-pointer.y * 0.08 - root.rotation.x) * 0.025
      halo.rotation.z = Math.sin(time * 0.35) * 0.16
      orbit.rotation.y += 0.0025
      particles.rotation.y -= 0.0015
    }
    renderer.render(scene, camera)
  }
  animate()

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    } else if (!document.hidden && !frame) {
      clock.start()
      animate()
    }
  })

  return () => {
    observer.disconnect()
    canvas.parentElement?.removeEventListener('pointermove', onPointerMove)
    if (frame) cancelAnimationFrame(frame)
    renderer.dispose()
    scene.traverse(object => {
      if (object.geometry) object.geometry.dispose()
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        materials.forEach(material => material.dispose())
      }
    })
  }
}
