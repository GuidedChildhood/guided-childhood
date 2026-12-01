import AfterSchoolList from '@/app/(dashboard)/dashboard/quests/after-school/AfterSchoolList'

// The After school list with no parent session, for screenshots and tapping
// through. The page reads /api/quests like the real one; the Playwright check
// answers those calls with fixture data (Teo, Alma and Olga, Justin's own
// example from 30 November 2026), so every button can be pressed safely.
export default function DevAfterSchool() {
  return <AfterSchoolList initialChild={null} />
}
