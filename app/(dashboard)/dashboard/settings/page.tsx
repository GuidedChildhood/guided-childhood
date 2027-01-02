'use client'
import { PLAY_PLAN_LINE } from '@/lib/play/app'
import { useState, useEffect } from 'react'
import SchoolLink from '@/components/digi/SchoolLink'
import { DEFAULT_REGION, isRegion, REGION_LABEL, REGION_NOTE } from '@/lib/learning/region'
import { SCHOOL_START_OPTIONS, HOME_OPTIONS, minutesLabel } from '@/lib/home/school-window'
import type { Region } from '@/lib/learning/holidays'
import DeleteAccount from '@/components/settings/DeleteAccount'
import YourAgreements from '@/components/settings/YourAgreements'
import SettingsLinks from '@/components/settings/SettingsLinks'
import RemoveChild from '@/components/settings/RemoveChild'
import CallsYouField from '@/components/settings/CallsYouField'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { AGE_BAND_OPTIONS, getStageFromAgeBand, type AgeBand } from '@/lib/content/stages'
import { bandForAge } from '@/lib/children/age'
import AskBoxSwitch from '@/components/settings/AskBoxSwitch'
import ShowPromise from '@/components/settings/ShowPromise'
import { inStarterTrial, hasOpenAccess, trialDaysLeft } from '@/lib/access'
import { isFounderRate, rateWords } from '@/lib/paywall/rate'
import Link from 'next/link'
import SchoolCodeBox from '@/components/school/SchoolCodeBox'

interface Profile {
  full_name: string | null
  email: string | null
  subscription_status: string
  subscription_tier: string | null
  is_founder: boolean
  // Joining is when the Terms and the Privacy Policy were agreed: signup says
  // so in as many words, so there is no separate column to keep and no second
  // tick box to pretend is more meaningful than the first.
  created_at: string | null
  // Article 9 consent for the weekly check in, asked separately and shown
  // separately. Null before migration 120 has run, which reads the same as not
  // consented and is the safe way round.
  wellbeing_consent_at: string | null
  // The trial clock and which of the two paths they took at sign up. Both are
  // read for one reason: a family inside their free days must be able to see,
  // on this page, that stopping now costs them nothing.
  //
  // Optional, because this page falls back to progressively narrower selects
  // when a column is missing, and a trial block that does not render is a far
  // smaller harm than a settings page that will not load.
  trial_ends_at?: string | null
  plan_choice?: string | null
  open_access_until?: string | null
}

interface Child {
  id: string
  name: string
  age_band: string
  date_of_birth: string | null
  interests: string | null
  is_primary: boolean
  // When school starts and when they are usually home, minutes from midnight
  // UK (migration 363). The before school and home from school card and push
  // land 50 minutes before the start and 15 after the home time.
  school_start_minutes: number | null
  home_minutes: number | null
}

interface ChildForm {
  name: string
  ageBand: AgeBand
  dob: string
  // What this child loves, so DiGi can point screens back at the real world:
  // a short free text (football, singing, crafts) that becomes a "for you"
  // tip on their pathway.
  interests: string
  // Month and year is plenty to work from: the toggle swaps the input to a
  // month picker and the save lands on the first of that month.
  monthOnly: boolean
  // The two school day times as select values, '' meaning the default.
  schoolStart: string
  home: string
  saving: boolean
  saved: boolean
}

export default function SettingsPage() {
  const router = useRouter()
  const supabase = createClient()

  const [profile, setProfile] = useState<Profile | null>(null)
  const [kids, setKids] = useState<Child[]>([])
  const [forms, setForms] = useState<Record<string, ChildForm>>({})
  // False when migration 083 has not run yet: the birthday field hides and
  // saves write the same columns they always did.
  const [dobSupported, setDobSupported] = useState(true)
  // False before migration 088: the interests field hides and saves skip it.
  const [interestsSupported, setInterestsSupported] = useState(true)
  // False before migration 363: the school day times hide and saves skip them.
  const [timesSupported, setTimesSupported] = useState(true)
  const [loading, setLoading] = useState(true)
  // The billing portal button: cancelling, and fixing a card that failed.
  const [portalBusy, setPortalBusy] = useState(false)
  const [portalNote, setPortalNote] = useState('')

  // Profile form
  const [name, setName] = useState('')
  // Which school holiday calendar this family keeps. Lands with migration 129,
  // so it fails soft to England and the control hides until the column exists.
  const [region, setRegion] = useState<Region>(DEFAULT_REGION)
  const [regionSupported, setRegionSupported] = useState(true)
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileSaved, setProfileSaved] = useState(false)

  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      // date_of_birth arrives with migration 083. Until that runs, the
      // column select fails, so we fail soft: load without it and the
      // birthday field simply waits. Nothing breaks either side of the
      // migration landing.
      // Cascade the child read so each new column fails soft on its own:
      // first the full set (with birthday and interests), then drop interests
      // if 088 has not run, then drop the birthday too if 083 has not run.
      // Same fail soft shape as the children read below: ask for the consent
      // column, and if migration 120 has not run here, drop back to the set
      // that has always existed rather than blanking the whole page.
      let [profileResult, childrenResult] = await Promise.all([
        supabase.from('profiles').select('full_name, email, subscription_status, subscription_tier, is_founder, created_at, wellbeing_consent_at, school_region, trial_ends_at, open_access_until, plan_choice').eq('id', user.id).single(),
        supabase.from('children').select('id, name, age_band, date_of_birth, interests, is_primary, school_start_minutes, home_minutes').eq('parent_id', user.id).order('is_primary', { ascending: false }),
      ])
      if (profileResult.error) {
        // school_region lands with 129 and wellbeing_consent_at with 120, so
        // step back one column at a time rather than blanking the whole page.
        const withConsent = await supabase.from('profiles').select('full_name, email, subscription_status, subscription_tier, is_founder, created_at, wellbeing_consent_at, trial_ends_at, plan_choice').eq('id', user.id).single() as typeof profileResult
        if (!withConsent.error) {
          profileResult = withConsent
          setRegionSupported(false)
        } else {
          profileResult = await supabase.from('profiles').select('full_name, email, subscription_status, subscription_tier, is_founder, created_at').eq('id', user.id).single() as typeof profileResult
          setRegionSupported(false)
        }
      }
      if (childrenResult.error) {
        // 363 (school day times) is the newest column, so it steps back first.
        setTimesSupported(false)
        const withInterests = await supabase.from('children').select('id, name, age_band, date_of_birth, interests, is_primary').eq('parent_id', user.id).order('is_primary', { ascending: false }) as typeof childrenResult
        if (!withInterests.error) childrenResult = withInterests
      }
      if (childrenResult.error) {
        const withDob = await supabase.from('children').select('id, name, age_band, date_of_birth, is_primary').eq('parent_id', user.id).order('is_primary', { ascending: false }) as typeof childrenResult
        if (!withDob.error) {
          childrenResult = withDob
          setInterestsSupported(false)
        } else {
          childrenResult = await supabase.from('children').select('id, name, age_band, is_primary').eq('parent_id', user.id).order('is_primary', { ascending: false }) as typeof childrenResult
          setDobSupported(false)
          setInterestsSupported(false)
        }
      }

      if (profileResult.data) {
        const p = profileResult.data as Partial<Profile>
        setProfile({
          full_name: p.full_name ?? null,
          email: p.email ?? null,
          subscription_status: p.subscription_status ?? 'free',
          subscription_tier: p.subscription_tier ?? null,
          is_founder: p.is_founder ?? false,
          created_at: p.created_at ?? null,
          wellbeing_consent_at: p.wellbeing_consent_at ?? null,
          // Undefined rather than null when a narrower fallback select ran, so
          // the free days block simply does not render instead of claiming a
          // trial that has already ended.
          trial_ends_at: p.trial_ends_at,
          plan_choice: p.plan_choice,
          open_access_until: p.open_access_until,
        })
        setName(p.full_name ?? '')
        const r = (p as { school_region?: unknown }).school_region
        if (isRegion(r)) setRegion(r)
      }
      const loadedKids = ((childrenResult.data ?? []) as Partial<Child>[]).map(k => ({
        id: k.id as string,
        name: k.name ?? 'Your child',
        age_band: k.age_band ?? '8-10',
        date_of_birth: k.date_of_birth ?? null,
        interests: k.interests ?? null,
        is_primary: k.is_primary ?? false,
        school_start_minutes: typeof k.school_start_minutes === 'number' ? k.school_start_minutes : null,
        home_minutes: typeof k.home_minutes === 'number' ? k.home_minutes : null,
      })) as Child[]
      setKids(loadedKids)
      setForms(Object.fromEntries(loadedKids.map(k => [k.id, {
        name: k.name === 'Your child' ? '' : k.name,
        ageBand: (k.age_band as AgeBand) || '8-10',
        dob: k.date_of_birth ?? '',
        interests: k.interests ?? '',
        monthOnly: false,
        schoolStart: k.school_start_minutes != null ? String(k.school_start_minutes) : '',
        home: k.home_minutes != null ? String(k.home_minutes) : '',
        saving: false,
        saved: false,
      }])))
      setLoading(false)
    }
    load()
  }, [])

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setSavingProfile(true)
    setError('')
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const patch: Record<string, unknown> = { full_name: name.trim() }
    if (regionSupported) patch.school_region = region
    const { error: err } = await supabase.from('profiles').update(patch).eq('id', user.id)
    if (err) { setError(err.message); setSavingProfile(false); return }
    setProfile(p => p ? { ...p, full_name: name.trim() } : p)
    setProfileSaved(true)
    setTimeout(() => setProfileSaved(false), 2500)
    setSavingProfile(false)
  }

  function patchForm(id: string, patch: Partial<ChildForm>) {
    setForms(f => ({ ...f, [id]: { ...f[id], ...patch } }))
  }

  async function saveChild(e: React.FormEvent, id: string) {
    e.preventDefault()
    const form = forms[id]
    if (!form) return
    patchForm(id, { saving: true })
    setError('')
    // A birthday takes over: the band and stage derive from it, today and
    // every day after, so everything grows up on its own. Without one, the
    // hand picked band stands. stage_id stores the stage slug (foundation,
    // builder, ...), the same value onboarding writes.
    // A month only birthday lands on the first of that month: month and year
    // is plenty to derive the band and grow the stage from.
    const dobFull = form.dob ? (form.dob.length === 7 ? `${form.dob}-01` : form.dob) : ''
    const band = (dobSupported ? bandForAge(dobFull || null) : null) ?? form.ageBand
    const stage = getStageFromAgeBand(band)
    const update: Record<string, string | number | null> = {
      name: form.name.trim() || 'Your child',
      age_band: band,
      stage_id: stage.name.toLowerCase(),
    }
    if (dobSupported) update.date_of_birth = dobFull || null
    if (interestsSupported) update.interests = form.interests.trim() || null
    if (timesSupported) {
      update.school_start_minutes = form.schoolStart ? Number(form.schoolStart) : null
      update.home_minutes = form.home ? Number(form.home) : null
    }
    const { error: err } = await supabase
      .from('children')
      .update(update)
      .eq('id', id)
    if (err) { setError(err.message); patchForm(id, { saving: false }); return }
    setKids(ks => ks.map(k => k.id === id ? { ...k, name: form.name.trim() || 'Your child', age_band: band, date_of_birth: dobFull || null, interests: form.interests.trim() || null, school_start_minutes: form.schoolStart ? Number(form.schoolStart) : null, home_minutes: form.home ? Number(form.home) : null } : k))
    patchForm(id, { saving: false, saved: true, ageBand: band })
    setTimeout(() => patchForm(id, { saved: false }), 2500)
  }

  // Cancelling and card changes both live in Stripe's own hosted portal. See
  // app/api/stripe/portal/route.ts for why it is hosted rather than built here.
  async function openBilling() {
    setPortalBusy(true)
    setPortalNote('')
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' })
      const data = await res.json().catch(() => null)
      if (res.ok && data?.url) { window.location.href = data.url; return }
      // NOTHING TO MANAGE MEANS SEND THEM WHERE THEY CAN BUY, not a dead end.
      // Justin, 12 August 2026: "manage my plan and upgrade are not working,
      // they should take to a payment page." He was right, and the reason was
      // this branch: an account with no Stripe customer got the sentence
      // "there is no paid subscription on this account, so there is nothing to
      // cancel." True, and useless. Somebody who taps Manage plan wants to do
      // something about their plan, and for a parent without one the only
      // thing worth doing is start one.
      if (data?.error === 'no_subscription') { router.push('/dashboard/upgrade'); return }
      // Say what actually happened. A parent trying to cancel and hitting a
      // dead button will reasonably assume they are being made to jump through
      // hoops, which is the exact opposite of the promise on the upgrade page.
      setPortalNote(
        data?.error === 'portal_not_configured'
          ? 'The billing page is not switched on yet. Email hello@guidedchildhood.com and I will sort it the same day.'
          : 'Could not open the billing page. Email hello@guidedchildhood.com and I will sort it the same day.'
      )
    } catch {
      setPortalNote('Could not open the billing page. Email hello@guidedchildhood.com and I will sort it the same day.')
    } finally {
      setPortalBusy(false)
    }
  }

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '36px', height: '36px', border: '3px solid var(--border)', borderTopColor: 'var(--terracotta)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  const isPaid = profile?.subscription_status === 'active'
  const tierLabel = profile?.is_founder ? 'Founder' : profile?.subscription_tier === 'annual' ? 'Annual' : 'Monthly'

  // inStarterTrial is the same helper the DiGi cap and the scripts policy use,
  // so this block appears for exactly the window those limits apply in. A
  // parent told they are on free days by one screen and charged by another is
  // the failure this whole flow exists to avoid.
  const inTrialNow = inStarterTrial(profile) || hasOpenAccess(profile)
  const trialDaysLeftNow = trialDaysLeft(profile)
  const trialEndLabel = profile?.trial_ends_at
    ? new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(profile.trial_ends_at))
    : 'the end of your free days'

  return (
    <div style={{ maxWidth: '540px', margin: '0 auto', padding: '24px 20px 40px' }}>

      <div style={{ marginBottom: '28px' }}>
        <p className="eyebrow" style={{ marginBottom: '4px' }}>Your account</p>
        <h1 style={{ fontSize: 'clamp(1.9rem, 6vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 0 }}>Settings</h1>
      </div>

      {error && (
        <div style={{ background: 'var(--stage-1)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: '10px', padding: '12px 16px', marginBottom: '20px', fontSize: 'var(--text-md)', color: 'var(--ink)' }}>
          {error}
        </div>
      )}

      {/* Profile section */}
      {/* The first welcome, again. The walkthrough runs once at the end of
          setup; a parent who skipped it, or wants to show a co parent what
          the app does, gets the same cards back from here. */}
      <section style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '18px 22px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '2px', color: 'var(--ink)' }}>How it works</h2>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: 0 }}>The day, step by step, and how DiGi works. One minute.</p>
        </div>
        <Link href="/dashboard/how-it-works" className="btn" style={{ padding: '10px 18px', fontSize: 'var(--text-sm)', textDecoration: 'none', flexShrink: 0 }}>Show me</Link>
      </section>
      {/* Give £5, get £5 (migration 360). Open to every account, paying or not. */}
      <section data-pay style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '18px 22px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '2px', color: 'var(--ink)' }}>Give £5, get £5</h2>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', margin: 0 }}>Your friend gets £5 off. You get £5 when they stay.</p>
        </div>
        <Link href="/dashboard/settings/refer" className="btn" style={{ padding: '10px 18px', fontSize: 'var(--text-sm)', textDecoration: 'none', flexShrink: 0 }}>Share</Link>
      </section>
      <section style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '16px' }}>
        <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '18px', color: 'var(--ink)' }}>Your profile</h2>
        <form onSubmit={saveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
              Your name
            </label>
            <input
              className="input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
              Email
            </label>
            <input
              className="input"
              value={profile?.email ?? ''}
              disabled
              style={{ opacity: 0.5, cursor: 'not-allowed' }}
            />
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: '4px' }}>
              To change your email, contact support.
            </p>
          </div>
          {/* School holidays. Two full sets of windows existed in the code and
              nothing could pick between them, so a family in the US quietly got
              English half terms: relaxed in late October while their child was
              at school, term time through the whole of Thanksgiving week.

              Never guessed from location. A holiday calendar chosen by IP is
              wrong for anyone travelling, on a VPN or living abroad, and it is
              wrong in the direction that changes a child's screen time without
              anybody asking. */}
          {regionSupported && (
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                School holidays
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {(['uk', 'us'] as const).map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    aria-pressed={region === r}
                    style={{
                      padding: '10px 16px', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                      border: `2px solid ${region === r ? 'var(--terracotta)' : 'var(--ink)'}`,
                      background: region === r ? 'var(--terracotta-lt)' : '#fff',
                      fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--ink)',
                    }}
                  >
                    {REGION_LABEL[r]}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: '8px', lineHeight: 1.5 }}>
                {REGION_NOTE[region]} It sets when the screen guide relaxes, and when saved holiday minutes can be spent.
              </p>
            </div>
          )}
          <button
            type="submit"
            className="btn btn-green"
            disabled={savingProfile}
            style={{ alignSelf: 'flex-start', padding: '10px 24px', fontSize: 'var(--text-md)' }}
          >
            {profileSaved ? 'Saved' : savingProfile ? 'Saving...' : 'Save profile'}
          </button>
        </form>
      </section>

      {/* Children: every child in the family, each with their own details.
          The birthday is the growing up switch: once set, the band and stage
          derive from it daily and the hand picked band below steps back. */}
      {/* Anchored so Everything else can land straight on the children,
          which is what a parent means by "child details". */}
      <div id="children" style={{ scrollMarginTop: 84 }} />
      {/* Said out loud, because a parent has no other way to check it and
          because DiGi counts these rows. When DiGi says "your two children" it
          is reading this list, so this is where you come to see whether the
          list is right. */}
      {kids.length > 1 && (
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-muted)', margin: '0 0 12px' }}>
          {kids.length} children on this account
        </p>
      )}
      {kids.map(kid => {
        const form = forms[kid.id]
        if (!form) return null
        const hasDob = dobSupported && !!form.dob
        const derivedBand = hasDob ? bandForAge(form.dob) : null
        return (
        <section key={kid.id} style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '16px' }}>
          <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '18px', color: 'var(--ink)' }}>
            {kids.length > 1 ? (kid.name && kid.name !== 'Your child' ? kid.name : 'Your child') : 'Your child'}
          </h2>
          <form onSubmit={e => saveChild(e, kid.id)} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                Child's name (optional)
              </label>
              <input
                className="input"
                value={form.name}
                onChange={e => patchForm(kid.id, { name: e.target.value })}
                placeholder="Your child"
              />
            </div>
            <CallsYouField childId={kid.id} childName={form.name.trim() || kid.name} />
            {interestsSupported && (
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                What they love (optional)
              </label>
              <input
                className="input"
                value={form.interests}
                onChange={e => patchForm(kid.id, { interests: e.target.value })}
                placeholder="Football, singing, crafts..."
              />
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: '4px' }}>
                DiGi turns this into a for you tip on their pathway.
              </p>
            </div>
            )}
            {dobSupported && (
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                Birthday
              </label>
              <input
                className="input"
                type={form.monthOnly ? 'month' : 'date'}
                value={form.monthOnly ? form.dob.slice(0, 7) : form.dob}
                onChange={e => patchForm(kid.id, { dob: e.target.value })}
                max={new Date().toISOString().slice(0, form.monthOnly ? 7 : 10)}
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: '7px', marginTop: '7px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={form.monthOnly}
                  onChange={e => patchForm(kid.id, { monthOnly: e.target.checked, dob: form.dob.slice(0, e.target.checked ? 7 : 10) })}
                />
                <span style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)' }}>
                  Month and year only.
                </span>
              </label>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: '4px' }}>
                Set the birthday and everything grows up with them on its own.
              </p>
              {derivedBand && (
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-soft)', marginTop: '2px' }}>
                  From this birthday: {AGE_BAND_OPTIONS.find(o => o.value === derivedBand)?.label} · {AGE_BAND_OPTIONS.find(o => o.value === derivedBand)?.sub}
                </p>
              )}
            </div>
            )}
            {timesSupported && (
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                Their school day
              </label>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>
                  School starts
                  <select className="input" value={form.schoolStart} onChange={e => patchForm(kid.id, { schoolStart: e.target.value })} style={{ minHeight: 44 }}>
                    <option value="">Not set (8:20am)</option>
                    {SCHOOL_START_OPTIONS.map(m => <option key={m} value={String(m)}>{minutesLabel(m)}</option>)}
                  </select>
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 'var(--text-sm)', color: 'var(--ink-soft)' }}>
                  Usually home by
                  <select className="input" value={form.home} onChange={e => patchForm(kid.id, { home: e.target.value })} style={{ minHeight: 44 }}>
                    <option value="">Not set (3:15pm)</option>
                    {HOME_OPTIONS.map(m => <option key={m} value={String(m)}>{minutesLabel(m)}</option>)}
                  </select>
                </label>
              </div>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: '4px', lineHeight: 1.5 }}>
                The before school card lands 50 minutes before the start, the home from school card 15 minutes after they are in. School days only, in your region's calendar.
              </p>
            </div>
            )}
            {!hasDob && (
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '10px' }}>
                Age band
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {AGE_BAND_OPTIONS.map(opt => (
                  <label
                    key={opt.value}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 14px',
                      border: `2px solid ${form.ageBand === opt.value ? 'var(--terracotta)' : 'var(--ink)'}`,
                      borderRadius: '10px',
                      cursor: 'pointer',
                      background: form.ageBand === opt.value ? 'var(--terracotta-lt)' : 'var(--cream)',
                      transition: 'border-color 0.15s, background 0.15s',
                    }}
                  >
                    <input
                      type="radio"
                      name={`age_band_${kid.id}`}
                      value={opt.value}
                      checked={form.ageBand === opt.value}
                      onChange={() => patchForm(kid.id, { ageBand: opt.value })}
                      style={{ accentColor: 'var(--terracotta)' }}
                    />
                    <span style={{ flex: 1 }}>
                      <span style={{ fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--ink)' }}>{opt.label}</span>
                      <span style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)', marginTop: '1px' }}>{opt.sub}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
            )}
            <button
              type="submit"
              className="btn btn-green"
              disabled={form.saving}
              style={{ alignSelf: 'flex-start', padding: '10px 24px', fontSize: 'var(--text-md)' }}
            >
              {form.saved ? 'Saved' : form.saving ? 'Saving...' : 'Save child details'}
            </button>
          </form>
          {/* The promise behind "I need to show you something" (migration 442). */}
          <ShowPromise childId={kid.id} childName={kid.name} />
          {/* Tell me what is happening (DiGi feature G): per child, off by
              default, drawn only while the KID_ASK_BOX flag is on. */}
          <AskBoxSwitch childId={kid.id} childName={kid.name} />
          {/* Outside the form on purpose: removing a child is not a way of
              saving one, and a stray Enter must never reach it. */}
          <RemoveChild
            childId={kid.id}
            name={kid.name}
            isPrimary={kid.is_primary}
            siblingCount={kids.length}
            promoteToId={kids.find(k => k.id !== kid.id)?.id ?? null}
            onRemoved={id => {
              setKids(ks => {
                const left = ks.filter(k => k.id !== id)
                // Whoever we promoted in the database is promoted here too, so
                // the screen and the row agree without a reload.
                return kid.is_primary && left.length > 0
                  ? left.map((k, i) => i === 0 ? { ...k, is_primary: true } : k)
                  : left
              })
              setForms(f => { const { [id]: _gone, ...rest } = f; return rest })
            }}
          />
        </section>
        )
      })}

      {/* ── THE FREE DAYS, AND THE WAY OUT OF THEM, IN ONE STEP ──────────────
          Justin, 14 August 2026: "Cancelling during the trial means zero
          charge, both paths, no exceptions. Cancel must be reachable from
          account settings in one step."

          It was not. The only way to stop a payment was Manage billing or
          Manage your plan, three sections down, both of which read like admin
          rather than an exit, and neither of which said the thing that
          actually matters: right now it costs nothing.

          So the trial gets its own block, at the top of Membership, and the
          button says what it does. One tap from here to Stripe's own cancel
          page, no retention maze in between.

          The two paths need different words because they are genuinely
          different situations. Path one has a card and a date. Path two has
          nothing to cancel, and telling that parent to go and cancel something
          would invent an anxiety rather than settle one. */}
      {inTrialNow && (
        <section data-pay style={{ background: 'var(--stage-1)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '16px' }}>
          <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '6px', color: 'var(--ink)' }}>Your free days</h2>
          {profile?.plan_choice === 'founder' ? (
            <>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', marginBottom: '16px', lineHeight: 1.55 }}>
                {trialDaysLeftNow === 1 ? 'Your last free day.' : `${trialDaysLeftNow} free days left.`} {isFounderRate(profile?.subscription_tier) ? 'Your founder rate of' : 'Your membership at'} {rateWords(profile?.subscription_tier)} starts on {trialEndLabel}. Cancel before then and you pay nothing at all.
              </p>
              <button
                onClick={openBilling}
                disabled={portalBusy}
                style={{
                  background: '#fff', border: 'var(--edge)', borderRadius: 'var(--radius-btn)',
                  padding: '12px 24px', fontSize: 'var(--text-md)',
                  fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--ink)',
                  cursor: portalBusy ? 'default' : 'pointer', opacity: portalBusy ? 0.6 : 1,
                }}
              >
                {portalBusy ? 'Opening…' : 'Cancel and pay nothing'}
              </button>
              {portalNote && (
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: '12px' }}>{portalNote}</p>
              )}
            </>
          ) : (
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink)', marginBottom: 0, lineHeight: 1.55 }}>
              {trialDaysLeftNow === 1 ? 'Your last free day.' : `${trialDaysLeftNow} free days left.`} No card was taken, so nothing is charged on {trialEndLabel} and there is nothing here to cancel.
            </p>
          )}
        </section>
      )}

      {/* Your school (27 November 2026): the code from the school's letter, for
          families who signed up without the school's link. */}
      <SchoolCodeBox />

      {/* Inside the Google Play app the billing sections are gone (data-pay,
          lib/play/app.ts) and this one line stands in for them. Hidden
          everywhere else by the same rule in globals.css. */}
      <section data-play-only style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '16px' }}>
        <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '6px', color: 'var(--ink)' }}>Your plan</h2>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)', margin: 0, lineHeight: 1.5 }}>{PLAY_PLAN_LINE}</p>
      </section>

      {/* Billing section */}
      <section data-pay style={{ background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '16px' }}>
        <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '6px', color: 'var(--ink)' }}>Membership</h2>

        {isPaid ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700, background: 'var(--stage-2)', color: 'var(--terracotta)', padding: '3px 10px', borderRadius: 'var(--radius-pill)' }}>
                {tierLabel} member
              </span>
              {profile?.is_founder && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                  Founder rate locked for life
                </span>
              )}
            </div>

            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', lineHeight: 1.45, margin: '0 0 12px' }}>
              This opens Stripe&apos;s secure page, where your card details are kept.
            </p>

            {/* A BUTTON, NOT A LINK, and this was a dead control.
                It was <a href="/api/stripe/portal">, which is a GET. That route
                only exports POST, so every tap returned 405 Method Not Allowed
                and dumped a parent on a blank error page. It never worked, in
                any environment, since the day it was written.
                openBilling is the handler next door that already does this
                properly: POST, read the url, and say something true when it
                cannot open. */}
            <button
              onClick={openBilling}
              disabled={portalBusy}
              className="btn btn-green"
              style={{ padding: '10px 24px', fontSize: 'var(--text-md)', cursor: portalBusy ? 'default' : 'pointer', opacity: portalBusy ? 0.6 : 1 }}
            >
              {portalBusy ? 'Opening…' : 'Manage billing'}
            </button>
          </>
        ) : (
          <>
            <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)', marginBottom: '16px', lineHeight: 1.5 }}>
              Your free days are up. A membership opens all five stages, unlimited DiGi and every script. The daily path, the jobs and the stars carry on either way.
            </p>
            <Link href="/dashboard/upgrade" className="btn btn-gold" style={{ display: 'inline-block', padding: '10px 24px', fontSize: 'var(--text-md)', textDecoration: 'none' }}>
              Upgrade now
            </Link>
          </>
        )}
      </section>

      {/* The way out to devices, notifications and the child app, none of
          which Settings holds itself and all of which parents come here
          looking for. */}
      <SettingsLinks />

      {/* What was agreed, when, and the button that takes the Article 9
          consent back. */}
      <YourAgreements joinedAt={profile?.created_at ?? null} consentAt={profile?.wellbeing_consent_at ?? null} />

      {/* Your plan: the one place to change the card or stop paying.
          The upgrade page has promised "cancel any time" since it was written
          and there was no way to do it, which made the promise a trap. Shown
          only to people who actually pay, because there is nothing here to
          manage otherwise. */}
      {isPaid && (
        <section id="billing" data-pay style={{ scrollMarginTop: 84, background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px', marginBottom: '24px' }}>
          <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '6px', color: 'var(--ink)' }}>Your plan</h2>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)', marginBottom: '16px' }}>
            Change your card, see your invoices, or cancel. Everything your family has done is kept if you come back.
          </p>
          <button
            onClick={openBilling}
            disabled={portalBusy}
            style={{
              background: '#fff',
              border: 'var(--edge)',
              boxShadow: 'var(--lift)',
              borderRadius: 'var(--radius-btn)',
              padding: '10px 24px',
              fontSize: 'var(--text-md)',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              color: 'var(--ink-muted)',
              cursor: portalBusy ? 'default' : 'pointer',
              opacity: portalBusy ? 0.6 : 1,
            }}
          >
            {portalBusy ? 'Opening…' : 'Manage your plan'}
          </button>
          {portalNote && (
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-soft)', marginTop: '12px' }}>{portalNote}</p>
          )}
        </section>
      )}

      {/* Sign out */}
      <section id="sign-out" style={{ scrollMarginTop: 84, background: 'var(--cream)', border: 'var(--edge)', boxShadow: 'var(--lift)', borderRadius: 'var(--radius-btn)', padding: '22px' }}>
        <h2 style={{ fontSize: 'var(--text-md)', marginBottom: '6px', color: 'var(--ink)' }}>Sign out</h2>
        <p style={{ fontSize: 'var(--text-md)', color: 'var(--ink-muted)', marginBottom: '16px' }}>
          You will be signed out on this device.
        </p>
        <button
          onClick={signOut}
          style={{
            background: '#fff',
            border: 'var(--edge)',
            boxShadow: 'var(--lift)',
            borderRadius: 'var(--radius-btn)',
            padding: '10px 24px',
            fontSize: 'var(--text-md)',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            color: 'var(--ink-muted)',
            cursor: 'pointer',
          }}
        >
          Sign out
        </button>
      </section>

      <section style={{ marginTop: '24px' }}>
        <SchoolLink />
      </section>

      <DeleteAccount />
    </div>
  )
}
