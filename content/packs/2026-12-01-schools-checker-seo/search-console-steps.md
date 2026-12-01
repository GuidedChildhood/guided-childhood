# Google Search Console: the checker pages

Do this only after the switch is on and the deploy has finished (see README.md, step 1). Your Domain property `guidedchildhood.com` was connected on 30 November and already covers the schools site, so nothing needs verifying.

## 1. Check the switch is live

Open `https://schools.guidedchildhood.com/sitemap.xml`. You should see the eight new addresses, all starting `https://schools.guidedchildhood.com/check/`. If they are not there, stop: the deploy has not landed yet.

## 2. Send the sitemap again

1. Go to search.google.com/search-console and pick `guidedchildhood.com` at the top left.
2. Left menu, **Sitemaps**.
3. If `https://schools.guidedchildhood.com/sitemap.xml` is already in the list, click it and check it says **Success**. If it is not in the list, type it in the box at the top and press **Submit**.

## 3. Ask Google to look at the eight pages

Google allows about ten of these a day. For each address below: paste it into the search bar at the very top of Search Console, wait for the result, then click **Request indexing**.

1. `https://schools.guidedchildhood.com/check/ofsted-online-safety`
2. `https://schools.guidedchildhood.com/check/mobile-phones-in-schools`
3. `https://schools.guidedchildhood.com/check/rshe-online-safety`
4. `https://schools.guidedchildhood.com/check/area/north-somerset`
5. `https://schools.guidedchildhood.com/check/area/bristol`
6. `https://schools.guidedchildhood.com/check/area/bath-and-north-east-somerset`
7. `https://schools.guidedchildhood.com/check/area/somerset`
8. `https://schools.guidedchildhood.com/check/area/south-gloucestershire`

If one says "URL is not on Google" with "Excluded by noindex", the switch has not deployed yet: wait and try again.

## 4. Look again in two weeks

**Pages** (left menu) shows whether each one is indexed. **Performance**, filtered to pages containing `/check/`, shows what heads searched to find them. A Claude session can read both for you with `npm run seo -- report`.

## Bing, optional

Bing Webmaster Tools can copy your whole Google setup in one click (**Import from Google Search Console**). IndexNow already tells Bing about the pages, so this only adds Bing's own reports.
