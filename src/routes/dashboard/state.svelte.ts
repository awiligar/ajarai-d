import { fetchHealth } from "#lib/fetchers/index.ts"

export class DashboardPageState {
  status = $state('')
  checking = $state(false)

  onCheck = async () => {
    if (this.status === '') {
      this.checking = true
      const res = await fetchHealth()
      this.status = res.data!.status
      this.checking = false
    }
  }

  getNavBarActions = (lastPath: string): string[] => {
    switch (lastPath) {
      case 'academy':
        return ['add-academy-article']
      case 'add-academy-article':
        return ['schema-version']
      case 'ai-vibe-checks':
        return ['add-ai-vibe-check']
      case 'ai-vibe-checks':
        return ['add-ai-vibe-check']
      case 'platforms':
        return ['add-platform']
      case 'jobs':
        return ['add-job']
      default:
        return ['']
    }
  }
}