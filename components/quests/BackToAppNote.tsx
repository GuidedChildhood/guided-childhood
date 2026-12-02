// The way back from the Safari print page.
//
// Justin, 1 December 2026: "when I try to go back from print out it logs me
// out", and then that evening, of the button that replaced the link: "the
// back to app button kicks you out of app".
//
// This page is opened by the installed iPhone app in real Safari, because an
// installed app cannot print. Safari does not share the app's login, so a
// link to the dashboard lands on the login screen. The button that followed
// closed the tab, which leaves a parent looking at Safari's other tabs, no
// nearer the app. A web page cannot reopen an installed app at all.
//
// The one thing that always works is the iPhone's own back arrow, top left,
// which iOS shows whenever one app has opened another. So this is no longer
// a button. It is that instruction, drawn to be seen, and nothing to tap
// that could take anyone somewhere worse.
// 2 December 2026, Justin, with a screenshot of this note on his phone: "the
// back button at top still not working". Two things were wrong. The note drew
// a big arrow, so it read as a button and got tapped. And the iPhone's own
// arrow is not always there: his screenshot shows the status bar without it,
// a minute after he arrived. So the note has no arrow of its own now, and it
// names the way back that is always there, the app's own icon, before the
// arrow that only sometimes is.
export default function BackToAppNote() {
  return (
    <p style={{
      margin: '0 0 12px', padding: '10px 14px', maxWidth: 420,
      background: 'var(--butter-lt)', border: 'var(--edge)', borderRadius: 'var(--radius-tile)',
      fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.4,
    }}>
      <b style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>Finished? Go back to the Guided Childhood app on your Home Screen.</b>{' '}
      You are still signed in there. This page is Safari, so there is no back button here. If a small arrow shows at the very top left of your phone, that goes straight back too.
    </p>
  )
}
