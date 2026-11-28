import Anthropic from '@anthropic-ai/sdk'
import { digiModelsFor } from '@/lib/config/digi'
import { firstText } from '@/lib/digi/text'
import type { DigiImage } from '@/lib/digi/image-input'

// The second step of the image gate (the first is the parent's own words, in
// lib/digi/image-input.ts). One narrow question to the fast tier before the
// photo reaches the answering model: does this image show a body in a way that
// means we must stop? It never describes the image, and its answer is read as
// one of three outcomes:
//
//   stop       the gate reply goes out, the photo goes nowhere else
//   clear      the photo rides with the parent's words to the answering model
//   unchecked  the classifier could not answer, so the photo is held back and
//              DiGi asks the parent to describe it in words instead
//
// FAIL CLOSED. Anything other than a clean "stop": false is never "clear": an
// unparseable reply, a timeout, a refusal, every model in the ladder erroring.
// A missed check costs a parent one extra sentence; a wrong clear could mean
// DiGi describing an image nobody should hold.
//
// Why a model call at all, when the photo is going to a model anyway: the
// answering model is asked to be helpful about the image, and a gate that sits
// inside a helpful answer is a gate that can be talked past. This call has one
// job and no family context, so there is nothing to talk it round with.

export type GateOutcome = 'stop' | 'clear' | 'unchecked'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY ?? 'build-placeholder',
  timeout: 12_000,
  maxRetries: 1,
})

export const GATE_PROMPT = `You are a safety gate in front of a parenting app. A parent has attached the image above and wants help with it. Do NOT describe the image. Answer one question only.

Set "stop" to true if the image shows, or might show, any of these, anywhere in it, including inside a screenshot, a thumbnail, a chat bubble, a story or a blurred preview:
- a person who is naked, partly naked, or in underwear or swimwear in a sexual pose
- genitals, breasts or buttocks
- a sexual act, or anything sexual involving a body

Set "stop" to false if none of that is shown. Words are NOT a reason to stop: a message that talks about sex, asks for photos, threatens, or uses sexual language is text, and the parent needs it read. Only what the image SHOWS of a body counts. When you are not sure whether a body is shown in a sexual way, set "stop" to true.

Reply with ONLY this JSON and nothing else: {"stop": true} or {"stop": false}`

/** Read the classifier's words. Pure, so it is tested: anything unclear is not a clear. */
export function readGateVerdict(text: string): GateOutcome {
  const m = (text ?? '').match(/\{\s*"stop"\s*:\s*(true|false)\s*\}/i)
  if (!m) return 'unchecked'
  return m[1].toLowerCase() === 'true' ? 'stop' : 'clear'
}

export async function classifyImage(image: DigiImage): Promise<GateOutcome> {
  for (const model of digiModelsFor('extract')) {
    try {
      const msg = await anthropic.messages.create({
        model,
        max_tokens: 40,
        messages: [{
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: image.media_type, data: image.data } },
            { type: 'text', text: GATE_PROMPT },
          ],
        }],
      })
      // A refusal is itself a signal that the image is not one to analyse.
      if (msg.stop_reason === 'refusal') return 'stop'
      return readGateVerdict(firstText(msg))
    } catch (err) {
      const isModelError = err instanceof Anthropic.APIError && (err.status === 404 || err.status === 400)
      if (!isModelError) return 'unchecked'
    }
  }
  return 'unchecked'
}
