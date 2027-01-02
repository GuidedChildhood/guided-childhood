-- What parents who stopped told us, for the Friday board (read only).
-- Our own test accounts have a plus in the address and are left out.
-- No name, address or account id comes back: "parent" is only a number.
-- Never commit the result. It holds parents' own words.
select
  dense_rank() over (order by coalesce(a.user_id, a.lead_id)) as parent,
  case when a.lead_id is null then 'made an account' else 'stage check only' end as who,
  a.question,
  a.answer,
  a.updated_at::date as day,
  a.updated_at > now() - interval '7 days' as new_this_week
from public.parent_answers a
left join auth.users u on u.id = a.user_id
left join public.starter_leads l on l.id = a.lead_id
where coalesce(u.email, l.email, '') not like '%+%'
order by parent, a.question;
