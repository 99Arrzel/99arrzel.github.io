---
title: 'A cron monitor, one person, and the SaaS dream'
description: 'Healthchecks.io is a very simple product run by one person. It took about three years to earn real money, and now it makes $32K a month. Sharing it just for the dream.'
pubDate: 'Dec 06 2026'
topic: 'building'
---

Back in 2024 I found the [Healthchecks.io blog](https://blog.healthchecks.io/), and it has stuck with me since.

Some context. A couple of years before that, a friend and I used to dream about building a SaaS. We didn't have a problem we were burning to solve. We wanted the money, mostly so we wouldn't have to work anymore, lol. Back then I was earning about $500 a month.

Then I read Pēteris Caune's posts. He runs Healthchecks.io by himself, and the product is about as basic as it gets. Your cron job pings a URL every N minutes. If the ping doesn't arrive on time, you get an alert. That's the whole product: a status checker for jobs.

## The flat part is the long part

All of these numbers come from his own posts ([2018](https://blog.healthchecks.io/2018/08/my-one-person-saas-side-project-celebrates-its-third-birthday/), [2024](https://blog.healthchecks.io/2024/07/running-one-man-saas-9-years-in/)) and his [About page](https://healthchecks.io/about/):

| When | Where it was |
|---|---|
| Jul 2015 | Site goes live on a single $5 DigitalOcean droplet |
| Mar 2016 | First paying customer: $5 MRR |
| Oct 2016 | $100 MRR |
| Aug 2018 | ~$700 MRR, "still a hobby project". The bulk of it went back into running costs |
| Jan 2022 | Healthchecks.io becomes his only source of income (he still works on it part-time) |
| Jul 2024 | 652 paying customers, $14,043 MRR |
| Dec 2026 | 1,607 paying accounts, $32,600 MRR (his About page, updated Dec 1) |

That's about three years of basically breaking even, maybe bleeding a little. Here's his MRR graph from [the 2024 post](https://blog.healthchecks.io/2024/07/running-one-man-saas-9-years-in/). The line barely leaves zero until 2019, and after that it just keeps going up:

![Healthchecks.io MRR graph from 2016 to mid-2024: almost flat near $0 until 2019, then a steady climb to just over $14,000, next to his note that it covers 652 paying customers and 14,043 USD MRR](../../assets/vault/healthchecks/mrr-2024.png)

For a one-person business, that's exactly the thing we said we were aiming for.

## The jump I misread

His [October 2026 update](https://blog.healthchecks.io/2026/10/status-updates-october-2026/) has a bar chart that goes vertical around May 2026. I read it as revenue and got excited. I was sure he was close to a million a month.

It's signups, not revenue:

![Bar chart of Healthchecks.io signups per month, January 2025 to September 2026: under 2,000 a month through 2025, then climbing from April 2026 to about 31,000 in September. His text above it: registered users went from 112K to 143K in September alone, 27% growth in one month. Below it: "What changed? I'm … not sure. But it's intriguing."](../../assets/vault/healthchecks/signups-2026.png)

The revenue is on his [About page](https://healthchecks.io/about/), and he publishes it openly: $32,600 MRR, about $390K a year. That's not a million a month, but for one person working out of a garden office it's still very good.

![The Open Data table on the Healthchecks.io About page, last updated December 1, 2026: 11 years in business, 259,000 free accounts, 131 open source and non-profit accounts, 1,607 paying accounts, 32,600 USD monthly recurring revenue, 830,000 checks, 173 million pings a day and 306,000 notifications a day](../../assets/vault/healthchecks/about-2026.png)

## What he chooses not to do

This is the part of the [2024 post](https://blog.healthchecks.io/2024/07/running-one-man-saas-9-years-in/) I keep rereading:

- **No growth hacking on pricing.** He isn't tightening the free plans or raising prices. He started because the existing services were overpriced: "I think this can be done better and cheaper", and he's sticking with it.
- **No enterprise.** No PO billing, wire transfers, custom agreements or vendor portals. "'But you are leaving money on the table!' – yes, it is a conscious decision."
- **No scope creep.** No uptime monitoring, no hosted status pages, no APM.
- **No team.** "A large part of why I'm a 'solopreneur' is because I do not want to manage or be managed."
- **No chasing the number.** "I'm happy to see MRR gradually go up, but I'm not optimizing for it."

He calls the product "hobbit software" and the business a lifestyle business.

## What I take from it

- **The idea isn't the moat.** A cron monitor isn't clever. What made it work was eleven years of showing up and keeping it reliable.
- **Survive the flat part.** Three years at close to zero is where most people, me included, would quit and go chase the next shiny idea.
- **A generous free tier is the marketing.** The About page shows 259,000 free accounts against 1,607 paying ones. In his own words, the [main reason people upgrade](https://blog.healthchecks.io/2026/02/unlimited-team-sizes-for-all/) is hitting the check limit, so free users grow into customers on their own.
- **Boring infrastructure that he owns.** It runs on Hetzner bare metal with self-hosted Postgres, self-hosted email and, since 2026, self-hosted object storage. One person can run all of it because none of it is exotic.

It's amazing that something this simple can work this well. Sharing it just for the dream.
