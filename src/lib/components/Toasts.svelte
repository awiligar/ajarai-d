<script lang="ts">
  import { toaster } from '#lib/shared.svelte.ts'

  let toastHistory = [] as App.Toast[]

  const removeToast = (id = '') => {
    toaster.toasts = toaster.toasts.filter((toast) => toast.id !== id)
  }

  $effect(() => {
    toastHistory = toastHistory.filter((h) => toaster.toasts.some((toast) => toast.id === h.id))

    const newToast = toaster.toasts.filter((toast) => !toastHistory.some((h) => h.id === toast.id))

    newToast.forEach((toast) => {
      toastHistory.push(toast)

      if (!toast.duration) return

      setTimeout(() => {
        removeToast(toast.id)
      }, toast.duration)
    })
  })
</script>

<div class="toast toast-end toast-top z-30">
  {#each toaster.toasts as toast (toast.id)}
    <div class="alert shadow">
      <span>{toast.message}</span>
    </div>
  {/each}
</div>
