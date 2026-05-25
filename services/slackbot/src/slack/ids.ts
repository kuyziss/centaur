const SLACK_STREAM_RECIPIENT_USER_ID_RE = /^[UW][A-Z0-9]{2,}$/

export function slackStreamRecipientUserId(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return SLACK_STREAM_RECIPIENT_USER_ID_RE.test(trimmed) ? trimmed : undefined
}
