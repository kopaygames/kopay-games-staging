import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const GRIF_MODEL_URL = 'https://app-uploads.krea.ai/public/609fab74-d041-4225-9b89-5ea3c7833ee6.glb'

/**
 * Renders the approved KOPAY Grif GLB only.
 * There is deliberately no procedural character fallback: if the approved
 * asset cannot load, the canvas stays empty and exposes an error state.
 */
export function initHome3D(canvas) {
  if (!canvas || !window.WebGLRenderingContext) {
    if (canvas) canvas.dataset.modelState = 'webgl-unavailable'
    return
  }

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power'
    })
  } catch (error) {
    canvas.dataset.modelState = 'webgl-error'
    canvas.parentElement?.classList.add('grif-load-error')
    console.warn('Grif 3D renderer could not be initialized.', error)
    return
  }

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera( thirtyFive(), 1, 0.1, 100 )
  camera.position.set(0, 0.05, 5.2)

  const stage = new THREE.Group()
  scene.add(stage)

  const modelRoot = new THREE.Group()
  stage.add(modelRoot)

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xb58cff,
    transparent: true,
    opacity: 0.72
  })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.012, 8, 96), ringMaterial)
  ring.rotation.x = Math.PI * 0.38
  ring.position.y = -1.08
  stage.add(ring)

  scene.add(new THREE.HemisphereLight(0xe4e8ff, 0x21142f, 2.2))
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.1)
  keyLight.position.set(3, 5, 6)
  scene.add(keyLight)
  const violetLight = new THREE.PointLight(0x8757ff, 16, 10)
  violetLight.position.set(-2.5, 0.4, 3)
  scene.add(violetLight)
  const cyanLight = new THREE.PointLight(0x22d3ee, 8, 8)
  cyanLight.position.set(2.5, -1, 2)
  scene.add(cyanLight)

  const particles = new THREE.Group()
  const particleMaterial = new THREE.MeshBasicMaterial({ color: 0xc4a5ff })
  for (let i = 0; i < 14; i += 1) {
    const angle = (i / 14) * Math.PI * 2
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.018 + (i % 3) * 0.008, 8, 8),
      particleMaterial
    )
    dot.position.set(Math.cos(angle) * 1.65, Math.sin(angle * 2) * 0.62, Math.sin(angle) * 0.28)
    particles.add(dot)
  }
  stage.add(particles)

  const clock = new THREE.Clock()
  const pointer = { x: 0, y: 0, lastX: 0, lastY: 0 }
  let mixer = null
  let loaded = false
  let disposed = false
  let frame = 0
  let reaction = 'idle'
  let reactionStartedAt = 0
  let reactionDuration = 0

  const triggerReaction = (name, duration = 1.5) => {
    reaction = name
    reactionStartedAt = clock.elapsedTime
    reactionDuration = duration
  }

  const modelStatus = canvas.parentElement?.querySelector('.grif-card-line')
  canvas.dataset.modelState = 'loading-approved-grif'
  if (modelStatus) modelStatus.textContent = 'ГРИФ / ЗАГРУЗКА'

  const loader = new GLTFLoader()
  loader.load(
    GRIF_MODEL_URL,
    (gltf) => {
      if (disposed) return
      const model = gltf.scene
      model.updateMatrixWorld(true)

      const bounds = new THREE.Box3().setFromObject(model)
      const size = bounds.getSize(new THREE.Vector3())
      const center = bounds.getCenter(new THREE.Vector3())
      const maxDimension = Math.max(size.x, size.y, size.z) || 1
      const fitScale = 3.15 / maxDimension

      model.scale.setScalar(fitScale)
      model.position.set(-center.x * fitScale, -center.y * fitScale - 0.08, -center.z * fitScale)
      modelRoot.add(model)
      modelRoot.scale.setScalar(1)
      if (gltf.animations?.length) {
        mixer = new THREE.AnimationMixer(model)
        gltf.animations.forEach((clip) => mixer.clipAction(clip).play())
      }

      loaded = true
      canvas.dataset.modelState = 'approved-grif-loaded'
      canvas.parentElement?.classList.remove('grif-load-error')
      if (modelStatus) modelStatus.textContent = 'ГРИФ'
    },
    undefined,
    (error) => {
      if (disposed) return
      canvas.dataset.modelState = 'approved-grif-load-error'
      canvas.parentElement?.classList.add('grif-load-error')
      if (modelStatus) modelStatus.textContent = 'ГРИФ НЕ ЗАГРУЗИЛСЯ'
      console.error('Approved Grif GLB failed to load. No substitute mascot will be shown.', error)
    }
  )

  const interactionSurface = canvas.parentElement
  const onPointerMove = (event) => {
    const bounds = canvas.getBoundingClientRect()
    if (bounds.width && bounds.height) {
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    }
    const speed = Math.hypot(event.clientX - pointer.lastX, event.clientY - pointer.lastY)
    if (loaded && speed > 95 && reaction === 'idle') triggerReaction('surprised', 0.8)
    pointer.lastX = event.clientX
    pointer.lastY = event.clientY
  }
  const onPointerEnter = (event) => {
    pointer.lastX = event.clientX
    pointer.lastY = event.clientY
    if (loaded) triggerReaction('greet', 1.65)
  }
  const onClick = () => {
    if (loaded) triggerReaction('victory', 1.9)
  }
  const onKeyDown = (event) => {
    if (loaded && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      triggerReaction('victory', 1.9)
    }
  }

  interactionSurface?.addEventListener('pointermove', onPointerMove, { passive: true })
  interactionSurface?.addEventListener('pointerenter', onPointerEnter)
  canvas.addEventListener('click', onClick)
  canvas.addEventListener('keydown', onKeyDown)
  canvas.setAttribute('role', 'button')
  canvas.setAttribute('tabindex', '0')
  canvas.setAttribute('aria-label', 'Гриф — утверждённый 3D-маскот KOPAY GAMES. Нажмите для реакции.')
  canvas.style.pointerEvents = 'auto'
  canvas.style.cursor = 'pointer'

  const resize = () => {
    const width = Math.max(1, canvas.clientWidth)
    const height = Math.max(1, canvas.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.position.z = width < height ? 5.5 : 5.2
    camera.updateProjectionMatrix()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const animate = () => {
    if (disposed) return
    frame = window.requestAnimationFrame(animate)
    const delta = Math.min(clock.getDelta(), 0.05)
    const time = clock.elapsedTime
    if (!reducedMotion) {
      const elapsed = time - reactionStartedAt
      if (reaction !== 'idle' && elapsed > reactionDuration) reaction = 'idle'
      const activeReaction = reaction === 'greet' || reaction === 'victory'
      const pulse = activeReaction ? Math.max(0, Math.sin(elapsed * 10)) : 0
      const surprise = reaction === 'surprised' ? Math.sin(Math.min(1, elapsed / reactionDuration) * Math.PI) : 0

      if (loaded) {
        modelRoot.position.y = Math.sin(time * (activeReaction ? 8 : 1.55)) * (activeReaction ? 0.22 : 0.045)
        modelRoot.rotation.y += (pointer.x * 0.18 - modelRoot.rotation.y) * 0.035
        modelRoot.rotation.x += (-pointer.y * 0.08 - modelRoot.rotation.x) * 0.035
        modelRoot.rotation.z = Math.sin(time * 0.85) * 0.018 + surprise * 0.06
        const scalePulse = 1 + surprise * 0.035 + pulse * (reaction === 'victory' ? 0.035 : 0.018)
        modelRoot.scale.setScalar(scalePulse)
        mixer?.update(delta)
      }
      stage.position.y = Math.sin(time * 1.1) * 0.025 + (reaction === 'victory' ? pulse * 0.08 : 0)
      ring.rotation.z = Math.sin(time * 0.38) * 0.12
      particles.rotation.y += delta * 0.12
    } else if (loaded) {
      mixer?.update(delta)
    }
    renderer.render(scene, camera)
  }
  animate()

  const onVisibilityChange = () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    } else if (!document.hidden && !frame) {
      clock.getDelta()
      animate()
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange)

  return () => {
    disposed = true
    document.removeEventListener('visibilitychange', onVisibilityChange)
    observer.disconnect()
    interactionSurface?.removeEventListener('pointermove', onPointerMove)
    interactionSurface?.removeEventListener('pointerenter', onPointerEnter)
    canvas.removeEventListener('click', onClick)
    canvas.removeEventListener('keydown', onKeyDown)
    if (frame) cancelAnimationFrame(frame)
    renderer.dispose()
    scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose()
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        materials.forEach((material) => material.dispose())
      }
    })
  }
}

function thirtyFive() {
  return 35
}
