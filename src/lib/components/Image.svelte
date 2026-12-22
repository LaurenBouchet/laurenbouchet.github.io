<script lang="ts">
  let {
    name,
    widths,
    width,
    height,
    alt,
    sizes = "100vw",
    eager = false,
    class: className = "",
  }: {
    name: string
    widths: number[]
    width: number
    height: number
    alt: string
    sizes?: string
    eager?: boolean
    class?: string
  } = $props()

  const srcset = $derived(
    widths.map((w) => `/images/${name}-${w}.avif ${w}w`).join(", "),
  )
</script>

<img
  class={className}
  src={`/images/${name}-${widths[0]}.avif`}
  {srcset}
  {sizes}
  {alt}
  {width}
  {height}
  loading={eager ? "eager" : "lazy"}
  fetchpriority={eager ? "high" : undefined}
  decoding="async"
/>
