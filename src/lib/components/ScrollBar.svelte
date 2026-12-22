<script lang="ts">
  // Scrollbar overlaid on the content. Native scrolling (wheel, keyboard, touch)
  // is untouched: this thumb only reflects it.
  import { onMount } from "svelte"

  const inset = 4
  const minHeight = 40

  let height = $state(0)
  let top = $state(0)
  let dragging = $state(false)
  let dragStartY = 0
  let dragStartScroll = 0

  function metrics() {
    const root = document.documentElement
    const track = window.innerHeight - 2 * inset
    const maxScroll = root.scrollHeight - window.innerHeight
    const thumb = Math.max(
      minHeight,
      (track * window.innerHeight) / root.scrollHeight,
    )
    return { track, maxScroll, thumb }
  }

  function update() {
    const { track, maxScroll, thumb } = metrics()
    height = maxScroll > 0 ? thumb : 0
    top =
      maxScroll > 0 ? inset + ((track - thumb) * window.scrollY) / maxScroll : 0
  }

  function startDrag(event: PointerEvent) {
    dragging = true
    dragStartY = event.clientY
    dragStartScroll = window.scrollY
    ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  }

  function drag(event: PointerEvent) {
    if (!dragging) return
    const { track, maxScroll, thumb } = metrics()
    const delta = ((event.clientY - dragStartY) * maxScroll) / (track - thumb)
    window.scrollTo({ top: dragStartScroll + delta, behavior: "instant" })
  }

  onMount(() => {
    update()
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    return () => observer.disconnect()
  })
</script>

<svelte:window onscroll={update} onresize={update} />

{#if height}
  <div
    class="overlay-scrollbar-thumb"
    class:dragging
    style:height="{height}px"
    style:transform="translateY({top}px)"
    aria-hidden="true"
    onpointerdown={startDrag}
    onpointermove={drag}
    onpointerup={() => (dragging = false)}
    onpointercancel={() => (dragging = false)}
  ></div>
{/if}

<style>
  .overlay-scrollbar-thumb {
    position: fixed;
    top: 0;
    right: 4px;
    z-index: 100;
    width: 6px;
    border-radius: 999px;
    background: var(--caramel);
    box-shadow: 0 0 0 1px rgba(250, 245, 238, 0.5);
    opacity: 0.8;
    touch-action: none;
    transition:
      width 0.15s,
      background-color 0.15s,
      opacity 0.15s;
  }

  .overlay-scrollbar-thumb:hover,
  .overlay-scrollbar-thumb.dragging {
    width: 10px;
    background: var(--terracotta);
    opacity: 1;
  }
</style>
