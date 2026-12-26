/** A final IME key can arrive just after compositionend on some browsers.
 * https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event#keydown_events_with_ime
 */
export function isImeKey(event: KeyboardEvent) {
  return event.isComposing || event.keyCode === 229
}
