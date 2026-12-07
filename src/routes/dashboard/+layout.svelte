<script lang="ts">
  import { page } from '$app/state'
  import { fetchMe } from '#lib/fetchers/index.ts'
  import { app } from '#lib/shared.svelte.ts'
  import { onMount } from 'svelte'
  import DrawerSide from '#lib/components/DrawerSide.svelte'
  import SideBarContent from '#lib/components/SideBarContent.svelte'
  import FormLogOut from '#lib/components/FormLogOut.svelte'
  import UserRound from '#lib/components/icons/lucide/UserRound.svelte'
  import PanelLeftOpen from '#lib/components/icons/lucide/PanelLeftOpen.svelte'
  import type { LayoutProps } from '../$types'
  import Toasts from '#lib/components/Toasts.svelte'

  let { children }: LayoutProps = $props()

  const getUser = async () => {
    if (!!app.user.email) return
    const res = await fetchMe()
    app.user = res
  }

  onMount(() => getUser())
</script>

<Toasts />
<div class="drawer lg:drawer-open">
  <input id="my-drawer-4" type="checkbox" class="drawer-toggle inline" />
  <div class="drawer-content">
    <nav class="navbar sticky top-0 z-20 w-full border-b border-base-content/10 bg-base-100">
      <label for="my-drawer-4" aria-label="open sidebar" class="drawer-button btn btn-square btn-ghost">
        <PanelLeftOpen class="h-4 w-4" />
      </label>
      <div class="btn btn-ghost">
        <span class="first-letter:uppercase">
          {page.route.id?.split('/').at(-1)?.replaceAll('-', ' ')}
        </span>
      </div>
    </nav>
    {@render children()}
  </div>
  <DrawerSide>
    {#snippet sideBarContent()}
      <SideBarContent>
        {#snippet sideBarEnd()}
          {#if !!app.user.email}
            <button class="btn btn-circle" popovertarget="popover-1" style="anchor-name:--anchor-1">
              <UserRound class="h-4 w-4" />
            </button>
            <ul class="menu dropdown dropdown-top w-52 rounded-box bg-base-100 shadow-sm" popover id="popover-1" style="position-anchor:--anchor-1">
              <li><button disabled type="button"><span class="text-base-content/80">{app.user.email}</span></button></li>
              <li>
                <FormLogOut />
              </li>
            </ul>
          {/if}
        {/snippet}
      </SideBarContent>
    {/snippet}
  </DrawerSide>
</div>
