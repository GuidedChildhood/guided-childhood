import { createAdminClient } from '@/lib/supabase/admin'
import type { GuideScriptData } from '@/components/guides/GuideScript'

// ONE SCRIPT, READ FROM THE DATABASE, FOR A PUBLIC ANSWER PAGE.
//
// Moved here from the guide page (15 December 2026) so /kids-app reads its one
// script exactly the way the rewritten guides do. Scripts live in the scripts
// table (non negotiable 6), never in the page.
//
// The same three parts the script's public page shows (/say/<id>). Null on any
// failure: a page without its script is still a full answer, and a page that
// will not build is not.
export async function scriptFor(id: string): Promise<GuideScriptData | null> {
  try {
    const { data } = await createAdminClient()
      .from('scripts')
      .select('id, title, situation, say_this, not_this')
      .eq('id', id)
      .maybeSingle()
    if (!data || !data.say_this || !data.not_this) return null
    return { id: data.id, title: data.title, situation: data.situation, sayThis: data.say_this, notThis: data.not_this }
  } catch { return null }
}
