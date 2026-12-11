export class DashboardPageState {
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