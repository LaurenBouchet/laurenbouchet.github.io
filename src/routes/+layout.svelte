<script lang="ts">
  import { page } from "$app/state"
  import ScrollBar from "#lib/components/ScrollBar.svelte"
  import "../app.css"

  let { children } = $props()
</script>

{#key page.url.pathname}
  <div class="page-enter">
    {@render children()}
  </div>
{/key}

<ScrollBar />
