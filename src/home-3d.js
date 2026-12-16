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

  const robe = new THREE.MeshStandardMaterial({ color: 0x171323, roughness: 0.62 })
  const hood = new THREE.MeshStandardMaterial({ color: 0x292039, roughness: 0.48 })
  const purple = new THREE.MeshStandardMaterial({ color: 0x7d35b8, roughness: 0.32, metalness: 0.16 })
  const trim = new THREE.MeshStandardMaterial({ color: 0xc084fc, roughness: 0.3, metalness: 0.22 })
  const face = new THREE.MeshStandardMaterial({ color: 0xf3d9b0, roughness: 0.72 })
  const beak = new THREE.MeshStandardMaterial({ color: 0x5b3b73, roughness: 0.36, metalness: 0.12 })
  const gold = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x7a3d08, emissiveIntensity: 0.28 })
  const shadow = new THREE.MeshStandardMaterial({ color: 0x211b3c, roughness: 0.6, metalness: 0.12 })

  const mascot = new THREE.Group()
  root.add(mascot)

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.7, 0.85, 8, 18), robe)
  body.position.set(0, -0.62, 0)
  mascot.add(body)

  const mantle = new THREE.Mesh(new THREE.ConeGeometry(1.02, 1.15, 48, 1, true), hood)
  mantle.position.set(0, -0.83, -0.02)
  mantle.rotation.x = Math.PI
  mascot.add(mantle)

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.88, 48, 36), hood)
  head.scale.set(1.02, 0.94, 0.82)
  head.position.set(-0.02, 0.62, 0.03)
  mascot.add(head)

  const facePatch = new THREE.Mesh(new THREE.SphereGeometry(0.52, 36, 28), face)
  facePatch.scale.set(0.78, 0.62, 0.34)
  facePatch.position.set(0.1, 0.49, 0.69)
  mascot.add(facePatch)

  const eyeGroup = new THREE.Group()
  eyeGroup.position.set(0.02, 0.73, 0.97)
  mascot.add(eyeGroup)
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.105, 24, 20), gold)
  eyeGroup.add(eye)
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.043, 16, 12), shadow)
  pupil.position.set(0.025, 0, 0.09)
  eyeGroup.add(pupil)
  const eyelid = new THREE.Mesh(new THREE.SphereGeometry(0.112, 24, 20), hood)
  eyelid.scale.set(1.05, 0.12, 0.8)
  eyelid.position.y = 0.105
  eyeGroup.add(eyelid)
  const eyeGlow = new THREE.PointLight(0xffbf4b, 0.55, 1.2)
  eyeGlow.position.set(0.02, 0.75, 1.08)
  mascot.add(eyeGlow)

  const beakMesh = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.05, 5), beak)
  beakMesh.rotation.z = -Math.PI / 2
  beakMesh.rotation.y = Math.PI / 2
  beakMesh.scale.set(0.78, 1, 0.72)
  beakMesh.position.set(0.77, 0.35, 0.62)
  mascot.add(beakMesh)

  const beakLower = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.82, 5), trim)
  beakLower.rotation.z = -Math.PI / 2
  beakLower.rotation.y = Math.PI / 2
  beakLower.scale.set(0.55, 1, 0.6)
  beakLower.position.set(0.74, 0.12, 0.58)
  mascot.add(beakLower)

  const crest = new THREE.Group()
  ;[
    { x: -0.42, y: 1.43, h: 0.48, r: -0.35 },
    { x: -0.12, y: 1.55, h: 0.62, r: -0.08 },
    { x: 0.2, y: 1.48, h: 0.52, r: 0.2 },
    { x: 0.48, y: 1.36, h: 0.42, r: 0.42 }
  ].forEach((item, index) => {
    const feather = new THREE.Mesh(new THREE.ConeGeometry(0.17, item.h, 7), index % 2 ? purple : trim)
    feather.position.set(item.x, item.y, 0.02)
    feather.rotation.z = item.r
    crest.add(feather)
  })
  mascot.add(crest)

  const wings = []
  const wingGeometry = new THREE.CapsuleGeometry(0.16, 0.56, 5, 10)
  ;[-1, 1].forEach(side => {
    const wing = new THREE.Mesh(wingGeometry, robe)
    wing.position.set(side * 0.76, -0.47, 0.02)
    wing.rotation.z = side * -0.68
    mascot.add(wing)
    wings.push({ mesh: wing, side })
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 20), purple)
    cuff.position.set(side * 0.92, -0.76, 0.05)
    cuff.rotation.y = Math.PI / 2
    mascot.add(cuff)
  })

  const chestMark = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 32), trim)
  chestMark.position.set(0, -0.5, 0.66)
  chestMark.rotation.x = 0.2
  mascot.add(chestMark)

  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.55, 0.16, 64),
    shadow
  )
  platform.position.y = -1.55
  root.add(platform)

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(1.72, 0.018, 8, 100),
    trim
  )
  halo.rotation.x = Math.PI / 2.35
  halo.position.y = -0.15
  root.add(halo)

  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.012, 8, 100),
    purple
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
  const pointer = { x: 0, y: 0, lastX: 0, lastY: 0 }
  let reaction = 'idle'
  let reactionStartedAt = 0
  let reactionDuration = 0
  const triggerReaction = (name, duration) => {
    reaction = name
    reactionStartedAt = clock.getElapsedTime()
    reactionDuration = duration
  }
  const interactionSurface = canvas.parentElement
  const onPointerMove = event => {
    const bounds = canvas.getBoundingClientRect()
    pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    const speed = Math.hypot(event.clientX - pointer.lastX, event.clientY - pointer.lastY)
    if (speed > 95 && reaction === 'idle') triggerReaction('surprised', 0.85)
    pointer.lastX = event.clientX
    pointer.lastY = event.clientY
  }
  const onPointerEnter = event => {
    pointer.lastX = event.clientX
    pointer.lastY = event.clientY
    triggerReaction('greet', 1.65)
  }
  const onMascotClick = () => triggerReaction('victory', 1.9)
  interactionSurface?.addEventListener('pointermove', onPointerMove, { passive: true })
  interactionSurface?.addEventListener('pointerenter', onPointerEnter)
  canvas.addEventListener('click', onMascotClick)
  canvas.setAttribute('role', 'button')
  canvas.setAttribute('tabindex', '0')
  canvas.setAttribute('aria-label', 'Гриф. Нажмите, чтобы увидеть праздничную анимацию.')
  canvas.style.pointerEvents = 'auto'
  canvas.style.cursor = 'pointer'
  const onKeyDown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      triggerReaction('victory', 1.9)
    }
  }
  canvas.addEventListener('keydown', onKeyDown)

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
  let blinkStartedAt = -10
  const animate = () => {
    frame = window.requestAnimationFrame(animate)
    const time = clock.getElapsedTime()
    if (!reducedMotion) {
      root.position.y = Math.sin(time * 1.15) * 0.12
      body.scale.y = 1 + Math.sin(time * 2.1) * 0.012
      const reactionTime = time - reactionStartedAt
      if (reaction !== 'idle' && reactionTime > reactionDuration) reaction = 'idle'
      const greetPulse = reaction === 'greet' ? Math.sin(reactionTime * 10) * Math.max(0, 1 - reactionTime / reactionDuration) : 0
      const victoryPulse = reaction === 'victory' ? Math.sin(reactionTime * 13) * Math.max(0, 1 - reactionTime / reactionDuration) : 0
      const surprisedPulse = reaction === 'surprised' ? Math.sin((reactionTime / reactionDuration) * Math.PI) : 0
      wings.forEach(({ mesh, side }) => {
        const idleWing = Math.sin(time * 1.8 + side) * 0.045
        const wave = side === 1 ? greetPulse * 0.62 : greetPulse * 0.12
        const cheer = victoryPulse * 0.5
        mesh.rotation.z = side * (-0.68 + idleWing + wave + cheer)
      })
      mascot.rotation.z = Math.sin(time * 0.8) * 0.025 + surprisedPulse * 0.13
      mascot.scale.setScalar(1 + surprisedPulse * 0.055 + Math.max(0, victoryPulse) * 0.035)
      root.position.y += Math.max(0, victoryPulse) * 0.22
      crest.rotation.z = Math.sin(time * 1.35) * 0.035 + surprisedPulse * 0.12
      const blinkCycle = time % 4.7
      if (blinkCycle > 4.35 && blinkStartedAt < time - 0.2) blinkStartedAt = time
      const blinkProgress = time - blinkStartedAt
      const blink = blinkProgress >= 0 && blinkProgress < 0.18
        ? Math.sin((blinkProgress / 0.18) * Math.PI)
        : 0
      eye.scale.y = 1 - blink * 0.92
      pupil.scale.y = 1 - blink * 0.92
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
    interactionSurface?.removeEventListener('pointermove', onPointerMove)
    interactionSurface?.removeEventListener('pointerenter', onPointerEnter)
    canvas.removeEventListener('click', onMascotClick)
    canvas.removeEventListener('keydown', onKeyDown)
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
