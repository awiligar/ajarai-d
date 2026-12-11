<script lang="ts">
  import BadgeCheck from './icons/lucide/BadgeCheck.svelte'
  import BookOpenCheck from './icons/lucide/BookOpenCheck.svelte'
  import Briefcase from './icons/lucide/Briefcase.svelte'
  import House from './icons/lucide/House.svelte'
  import Newspaper from './icons/lucide/Newspaper.svelte'
  import Terminal from './icons/lucide/Terminal.svelte'

  const pages = [
    { id: 0, title: 'Home', href: '/dashboard' },
    { id: 1, title: 'Platforms', href: '/dashboard/platforms' },
    { id: 2, title: 'Jobs', href: '/dashboard/jobs' },
    { id: 3, title: 'Academy', href: '/dashboard/academy' },
    { id: 4, title: 'Articles', href: '/dashboard/posts' },
    { id: 5, title: 'AI vibe checks', href: '/dashboard/ai-vibe-checks' }
  ]

  let { sideBarEnd } = $props()
</script>

<ul class="menu w-full">
  {#each pages as page (page.id)}
    <li>
      <a class="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip={page.title} href={page.href}>
        {#if page.href === '/dashboard'}
          <House class="h-4 w-4" />
        {:else if page.href === '/dashboard/platforms'}
          <BadgeCheck class="h-4 w-4" />
        {:else if page.href === '/dashboard/jobs'}
          <Briefcase class="h-4 w-4" />
        {:else if page.href === '/dashboard/academy'}
          <BookOpenCheck class="h-4 w-4" />
        {:else if page.href === '/dashboard/posts'}
          <Newspaper class="h-4 w-4" />
        {:else if page.href === '/dashboard/ai-vibe-checks'}
          <Terminal class="h-4 w-4" />
        {:else}
          <House class="h-4 w-4" />
        {/if}
        <span class="line-clamp-1 text-xs is-drawer-close:hidden">{page.title}</span>
      </a>
    </li>
  {/each}
</ul>
<div class="p-2">
  {@render sideBarEnd()}
</div>
