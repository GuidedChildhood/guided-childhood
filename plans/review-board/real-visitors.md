# Real visitors: the filter every stage check number uses

Found 21 December 2026. Most stage check "traffic" in December was automated.
PostHog labels it Regular, so `$virt_traffic_type` alone does not catch it.

## The pattern

No referrer, desktop, a 1920 wide screen with a 720 high viewport, mostly from
Brazil, Argentina, Colombia, Peru and Mexico. It opens /starter-pack, taps an
age, and stops. By week (distinct visitors with a `stage_check_step`):

| Week starting | All | The pattern | Of those, past question 2 |
| --- | --- | --- | --- |
| 22 Nov | 193 | 0 | 0 |
| 29 Nov | 72 | 4 | 0 |
| 6 Dec | 122 | 19 | 0 |
| 13 Dec | 422 | 201 | 0 |
| 20 Dec (two days) | 160 | 144 | 0 |

Not one visit matching it has ever gone past question 2, so excluding it
removes no real parent's result. It was first read as a broken funnel
("298 parents reached question 2, 6 went on"); most of the 298 were these.

## The rule

Add this to the WHERE of any PostHog query on `stage_check_step`, `$pageview`
of /starter-pack, or `account_created`:

```sql
AND coalesce(properties.$virt_traffic_type, 'Regular') != 'Automation'
AND NOT (
  coalesce(properties.$referring_domain, '$direct') = '$direct'
  AND properties.$device_type = 'Desktop'
  AND toString(properties.$screen_width) = '1920'
  AND toString(properties.$viewport_height) = '720'
)
```

A real parent on a 1920 by 720 desktop with no referrer is dropped too. That is
a rare screen and an accepted cost. If the pattern changes shape, update the
rule and the table here, in one place.

## The server side count

The count of stage check starts by source (migration 379,
`/api/video-link/started`) applies the same test since 21 December 2026: the
page sends its window shape with the start and `looksLikeFarm` in
lib/video/human.ts leaves the pattern out. Starts recorded under `direct`
before that date still include these visits, so compare weeks across that date
with care.

## Reporting

Always give the filtered number. Give the raw one beside it only when the gap
is the point.
