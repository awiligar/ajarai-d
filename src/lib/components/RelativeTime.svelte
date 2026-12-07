<script lang="ts">
  import { clock } from '#lib/shared.svelte.ts'
  import { formatDateTime, formatRelative, toDatetimeAttr, type DateInput } from '../utils'

  let { date, todayAsLabel = false }: { date: DateInput; todayAsLabel?: boolean } = $props()

  const label = $derived(formatRelative(date, { now: clock.now, todayAsLabel }))
</script>

<time datetime={toDatetimeAttr(date)} title={formatDateTime(date)}>{label}</time>
