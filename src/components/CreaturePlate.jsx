import CreatureSilhouette from './Silhouettes.jsx'

// Standardized creature plates — square, lit-niche, warm-sepia images generated
// from imgs/ by scripts/standardize-plates.sh. Vite bundles and hashes each webp;
// we map them back to a creature id so the data stays decoupled from file paths.
const plateModules = import.meta.glob('../assets/creatures/*.webp', {
  eager: true,
  import: 'default',
})
const PLATES = Object.fromEntries(
  Object.entries(plateModules).map(([path, url]) => [
    path.slice(path.lastIndexOf('/') + 1, -'.webp'.length),
    url,
  ]),
)

// Renders a beast's plate inside its frame. Falls back to the woodcut SVG
// silhouette for any id without a generated image.
export default function CreaturePlate({ id, name, className = '' }) {
  const src = PLATES[id]
  if (!src) return <CreatureSilhouette id={id} className={className} />

  return (
    <img
      src={src}
      alt={`Ilustração da besta ${name || id}`}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`block h-full w-full select-none object-cover ${className}`}
    />
  )
}
