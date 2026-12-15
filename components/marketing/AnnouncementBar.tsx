import Link from 'next/link'

// The ban date strip (9 December 2026). The date is now set: gov.uk said on
// 7 December that the minimum age for social media rises to 16 on 26 May 2027.
// The old strip was dark, said "Spring 2027", linked nowhere and could be
// closed, and on a phone it wrapped to three lines above the header. It is
// now one light line, and the whole line opens the parent guide, so the one
// thing a parent might want next is a tap away. No dismiss: there is nothing
// to close on a single quiet line. Ban neutral, in the guide's own words: the
// rules say when, nobody says how (15 December 2026: "rules", not "law",
// because both Houses still have to approve them). Styles live in globals.css (.announcement-bar)
// so the phone rule can swap the long line for the short one.
export default function AnnouncementBar() {
  return (
    <Link
      href="/guides/uk-social-media-ban-2027"
      className="announcement-bar"
      data-track="ban-date-strip"
    >
      <span className="ann-long">
        <strong>From 26 May 2027</strong> the minimum age for social media rises to 16.
        The rules say when, nobody says how. <span className="ann-link">Read the parent guide</span>
      </span>
      <span className="ann-short">
        <strong>26 May 2027:</strong> <span className="ann-link">what the ban means for your child</span>
      </span>
    </Link>
  )
}
