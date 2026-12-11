import { fetchHealth, fetchShowHealthCheck } from "#lib/fetchers/index.ts"
import { app } from "#lib/shared.svelte.ts"

export class LandingPageState {
  showHealthCheck = $state(false)
  status = $state('')
  checking = $state(false)

  onResend = () => {
    app.formSendLinkSubmitted = false
    app.magicLinkSentTo = ''
    app.sendingEmail = false
  }

  onCheck = async () => {
    if (this.status === '') {
      this.checking = true
      const res = await fetchHealth()
      this.status = res.data!.status
      this.checking = false
    }
  }

  shouldShowHealthCheck = async () => {
    this.showHealthCheck = await fetchShowHealthCheck()
  }
}