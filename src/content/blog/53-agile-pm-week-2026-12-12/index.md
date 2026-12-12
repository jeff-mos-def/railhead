---
title: "AI Didn't Kill the Agile Manifesto, It Just Exposed Who Isn't Governing It"
description: "This week's Agile/PM roundup: a Capgemini exec says the Agile Manifesto is dead, Scrum.org and Kent Beck disagree, and new survey data shows most orgs can't actually control the AI agents they've already deployed."
date: "2026-12-12"
tags: ["agile", "project-management"]
draft: false
---

Every item in this week's roundup is really the same story told from a different seat: AI adoption in delivery work has outrun everyone's ability to say what it actually changes. A Capgemini exec wants to rewrite the Agile Manifesto. A credentialing body wants to certify people in AI governance they don't fully know how to do themselves. A survey of 1,754 executives found almost all of them have already had an AI agent incident. None of these groups are wrong exactly. They're just each holding a different corner of the same unfinished argument.

## Does AI Make the Agile Manifesto Obsolete?

Steve Jones, an EVP at Capgemini, argued the Agile Manifesto is outdated because AI agents can now build working software faster than a team can plan a two-week sprint, pointing to apps assembled during a transcontinental flight as proof the standard sprint cadence is quaint. He wants a new manifesto, not a patch on the old one. Scrum.org pushed back immediately, arguing AI didn't kill agility, it moved the bottleneck from writing code to reviewing and steering it. Kent Beck, who co-authored the original manifesto in 2001, is now reframing agile as being about vision and human oversight rather than code syntax, which is a real shift in how he talks about his own document.

Source: [Does AI Make the Agile Manifesto Obsolete?](https://www.infoq.com/news/2026/02/ai-agile-manifesto-debate)

## Scrum and AI: Strategy Matters More Than Tools

Scrum.org followed up days later with a post arguing that once every team has access to the same AI models, AI stops being a differentiator on its own, using the Formula 1 comparison that Mercedes and McLaren run the same engine supplier but only one of them wins titles. It ties the point back to the Manifesto's first line, individuals and interactions over processes and tools, and argues teams chasing the newest AI feature while ignoring how they collaborate are optimizing the wrong variable. It's a reasonable corrective, though it's also the predictable position for the group that sells "how people work together" training to take. Still, access to AI is now basically universal, so it genuinely can't explain why some teams are pulling ahead and others aren't.

Source: [Scrum and AI: Strategy Matters More Than Tools](https://www.scrum.org/node/112899)

## AI4Agile Practitioners Report 2026

Stefan Wolpers' 289-person survey found 83% of agile practitioners now use AI tools, but adoption is shallow: most spend 10% or less of their actual working time with it, largely because they're not sure where it fits into their role. Productivity, reduced cognitive load, and sharper focus all scored above 70% among regular users, which is a real signal. The more interesting worry in the data is cultural, not technical: practitioners are concerned about what AI does to team collaboration and agile values, and that's much harder to measure than a productivity bump. Today's adoption numbers read like a snapshot of a transition in progress, not a steady state.

Source: [AI4Agile Practitioners Report 2026](https://age-of-product.com/ai4agile-practitioners-report-2026/)

## Exclusive: AI agents are outrunning corporate guardrails

EY and Oxford Economics surveyed 1,754 senior leaders across more than two dozen countries and found 99% of organizations using AI agents had at least one failure or near miss requiring intervention in the past year. The more useful number is 6%, which is the share of organizations with a full "agentic chain of control," meaning real-time monitoring, unauthorized-behavior detection, and a working kill switch all linked together and actually tested end to end. Meanwhile 41% of these organizations already let agents make or approve material business decisions. This is a PMO problem now, not just an IT risk one: anyone greenlighting agentic AI pilots inside delivery workflows should be asking whether their org looks anything like that 6% before expanding scope.

Source: [Exclusive: AI agents are outrunning corporate guardrails](https://axios.com/2026/12/03/ey-ai-agents-governance-failures-survey)

## APM launches two AI certificates as 88% of project managers identify AI as a critical future skill

APM rolled out an entry-level AI Awareness for Project Professionals credential and a practitioner-level Working with AI in Project Teams certificate, timed to its 2026 Skills Survey finding 88% of over 2,000 project professionals now rank AI capability as the top skill for the next five years. The practitioner certificate is the more interesting of the two, built around governance and evaluating AI opportunities inside live delivery rather than just tool literacy. That's a tacit admission that most PMs don't actually know how to govern AI use on their projects, they just use it. Worth watching whether PMI's competing AI credentials converge with APM's approach to governance or diverge on what the word even means in practice.

Source: [APM launches two AI certificates as 88% of project managers identify AI as a critical future skill](https://www.globalprojectleader.co.uk/2026/11/apm-launches-two-ai-certificates-as-88-of-project-managers-identify-ai-as-a-critical-future-skill)

## AI Fluency Plus Human Judgment

PMI announced a partnership with change management firm Prosci, framed around the idea that AI fluency alone doesn't deliver business value, organizational change management does. The release leans on Prosci's 2026 State of AI Adoption study of over 1,500 US and UK workers, finding roughly two-thirds now use AI regularly at work. PMI's read is that most organizations have solved the tooling problem and are stuck on the people problem, getting teams to actually change how they work instead of using AI as a faster version of the old process. The partnership is short on specifics so far, so this one is worth revisiting once PMI publishes actual curriculum or certification details.

Source: [AI Fluency Plus Human Judgment](https://www.pmi.org/about/press-media/2026/project-management-institute-helps-a-growing-profession-deliver-greater-value)

## monday.com: 'There's confusion buying AI, implementing AI'

monday.com posted Q3 revenue of $377.5 million, up 19% year over year, with AI ARR hitting $36 million and its agents crossing 6 million interactions, alongside a move to consumption-based pricing that blends per-seat licensing with AI credit usage. What's more telling than the numbers is what the company's own leadership said alongside them: there's genuine confusion among buyers about how to purchase AI and how to actually implement it once they have it. Every PM tooling vendor has shipped agents at this point, but usage and trust haven't caught up to the feature rollout. A pricing model built around consumption is a bet that gap closes, not proof that it already has.

Source: [monday.com: 'There's confusion buying AI, implementing AI'](https://www.constellationr.com/insights/news/mondaycom-theres-confusion-buying-ai-implementing-ai)

## Lumivero launches POLI AI agents for portfolio planning

Lumivero launched POLI, a set of AI agents built into its SharpCloud portfolio platform, letting PMOs run "what if" scenarios against live portfolio data and flag at-risk projects before committing resources instead of working off a stale monthly status report. It can point at your own LLM or Lumivero's, configured against your org's own risk frameworks rather than a generic model, and the approval step reportedly stays with a human. That human-approval claim is the right call to make in a launch announcement and the hardest one to hold once the tool is in a PMO's hands under deadline pressure. This fits a broader pattern of portfolio and PPM vendors bolting agentic features onto existing platforms rather than building agent-first products from the ground up.

Source: [Lumivero launches POLI AI agents for portfolio planning](https://itbrief.com.au/story/lumivero-launches-poli-ai-agents-for-portfolio-planning)

## The thread connecting all of it

Put these side by side and a pattern falls out that none of them state directly. Adoption is nearly universal and governance is nearly nonexistent, whether you're talking about a Scrum team, a PMO running a portfolio tool, or a Fortune 500 board that just found out 94% of its agent deployments had an incident. The Manifesto debate is really a proxy fight over the same gap: Capgemini wants new rules for a world that's already changed, Scrum.org wants to argue the old rules still apply if you read them right, and both are talking past the actual problem, which is that almost nobody has built the operational muscle to catch it when the AI is wrong. That's the gap the next year of certifications, partnerships, and vendor features will actually be tested against.
