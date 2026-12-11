<script lang="ts">
  import { clock } from '#lib/shared.svelte.ts'
  import type { ClassValue } from 'svelte/elements'
  import { formatDateTime, formatRelative, toDatetimeAttr, type DateInput } from '../utils'

  interface Props {
    class?: ClassValue
    date: DateInput
    todayAsLabel?: boolean
  }

  let { class: className, date, todayAsLabel = false }: Props = $props()

  const label = $derived(formatRelative(date, { now: clock.now, todayAsLabel }))
</script>

<time class={[className]} datetime={toDatetimeAttr(date)} title={formatDateTime(date)}>{label}</time>
