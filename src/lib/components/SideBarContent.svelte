<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'
  import BadgeCheck from './icons/lucide/BadgeCheck.svelte'
  import BookOpenCheck from './icons/lucide/BookOpenCheck.svelte'
  import Briefcase from './icons/lucide/Briefcase.svelte'
  import Gem from './icons/lucide/Gem.svelte'
  import House from './icons/lucide/House.svelte'
  import Newspaper from './icons/lucide/Newspaper.svelte'
  import Terminal from './icons/lucide/Terminal.svelte'

  const pages = [
    { id: 0, slug: 'dashboard', href: '/dashboard' },
    { id: 1, slug: 'platforms', href: '/dashboard/platforms' },
    { id: 2, slug: 'jobs', href: '/dashboard/jobs' },
    { id: 3, slug: 'academy', href: '/dashboard/academy' },
    { id: 4, slug: 'posts', href: '/dashboard/posts' },
    { id: 5, slug: 'ai-vibe-checks', href: '/dashboard/ai-vibe-checks' },
    { id: 6, slug: 'plans', href: '/dashboard/plans' }
  ]

  let { sideBarEnd } = $props()
</script>

<ul class="menu w-full">
  {#each pages as page (page.id)}
    {@const title = page.slug === 'ai-vibe-checks' ? 'AI vibe checks' : i18n(`pageTitles.${page.slug}`)}
    <li>
      <a class="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip={page.slug} href={page.href}>
        {#if page.slug === 'dashboard'}
          <House class="h-4 w-4" />
        {:else if page.slug === 'platforms'}
          <BadgeCheck class="h-4 w-4" />
        {:else if page.slug === 'jobs'}
          <Briefcase class="h-4 w-4" />
        {:else if page.slug === 'academy'}
          <BookOpenCheck class="h-4 w-4" />
        {:else if page.slug === 'posts'}
          <Newspaper class="h-4 w-4" />
        {:else if page.slug === 'ai-vibe-checks'}
          <Terminal class="h-4 w-4" />
        {:else if page.slug === 'plans'}
          <Gem class="h-4 w-4" />
        {:else}
          <div></div>
        {/if}
        <span class="line-clamp-1 text-xs is-drawer-close:hidden">{title}</span>
      </a>
    </li>
  {/each}
</ul>
<div class="p-2">
  {@render sideBarEnd()}
</div>
