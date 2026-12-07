export class DashboardPageState {
  getNavBarActions = (lastPath: string): string[] => {
    switch (lastPath) {
      case 'platforms':
        return ['add-platform']
      case 'jobs':
        return ['add-job']
      default:
        return ['']
    }
  }
}