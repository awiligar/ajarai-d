<script lang="ts">
  let { sideBarContent } = $props()
</script>

<div class="drawer-side z-30 border-r border-base-content/10 xl:sticky xl:top-0 is-drawer-close:overflow-visible">
  <label for="my-drawer-4" aria-label="close sidebar" class="drawer-overlay"></label>
  <div class="flex min-h-full flex-col items-start justify-between bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
    {@render sideBarContent()}
  </div>
</div>
