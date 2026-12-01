# Prompt research and response catalog

Date:27 November2026. Implemented in src/promptLibrary.ts and src/conversation.ts.

## Research method and limits

Reviewed primary human–AI interaction and conversation-design guidance plus Google Search Central, Google Business Profile and Google Ads documentation. These sources support interaction categories and subject-matter accuracy; they do not provide a ranked dataset of the most frequent user prompts. The example utterances below are authored coverage cases, not participant transcripts or measured usage frequencies. This is a curated browser-only system, not unrestricted natural-language generation.

## Research findings applied

- Initial use includes greeting/testing connection, identifying the assistant, discovering capabilities, asking how to phrase a request, understanding memory/privacy, and recovering from misunderstanding. Keep the participant in control and offer help when requested.
- Domain prompts mix definitions, comparisons, goal-setting, symptom reports, and execution requests. A question containing SEO or a customer domain must not silently start an audit.
- Use context for confirmation, customer clarification, and educational follow-ups; permit correction and cancellation.
- Never infer a live diagnosis or ranking guarantee from a question. Marketing planning replies ask for audience, objective and constraints; publishing/account access stay unavailable.

## Primary interaction sources

- [Microsoft human–AI guidelines](https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/)
- [Microsoft HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/)
- [Google conversation greetings](https://developers.google.com/assistant/conversation-design/greetings)
- [Google conversation confirmations](https://developers.google.com/assistant/conversation-design/confirmations)
- [Google intent/agent design guidance](https://docs.cloud.google.com/dialogflow/es/docs/agents-design)

These inform the interaction design. Workspace descriptions and marketing-brief questions are authored for this application rather than attributed as factual claims from HAX. SEO/metric cards list their subject-matter reference below.

## Existing conversational and task families retained

| Family | Examples | Behavior |
|---|---|---|
| Greeting/small talk | Hi; Hello there, WSI+; how are you? | Collaborative greeting without SEO suggestion |
| General help | Can I get your help with something?; good, can you help me? | Ask what we should work on |
| Capability discovery | What can you do? | Explain visible functions without automatically choosing a task |
| Explicit audit | Run an SEO audit for Miik | Start the named supported customer's audit |
| Broad website goal | Help improve my website | Ask about the goal before offering an action |
| Concern | My traffic is down | Relevant offer with confirmation; no automatic execution |
| Information seeking | Why did traffic fall? | Explain diagnostic approach without inventing a cause |
| Confirmation/decline | Yes please; not now | Only confirm a pending offer; decline clears it |
| Customer clarification | Miik; that one | Resolve an already requested task, not an unrelated FAQ |
| Progress/stop | How's it going?; stop it | Actual run stage or cancellation |
| Repeat/explain | Again; tell me more | Repeat/explain current knowledge topic; do not start a task from an explanation |
| Unknown input | Unrecognised wording | Specific clarification without an SEO default |

## New response catalog

42 topics; 126 authored example prompts. Responses reviewed for warmth, brevity, clear grammar, and one useful next question.

### connection (first-use)

Example prompts:

- Is this working?
- Can you see my message?
- Can you hear me?

Response:

I can read your message. How can I help?

Follow-up:

I’m here whenever you’re ready.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### orientation (first-use)

Example prompts:

- I’m new here. Where do I start?
- How do I use this?
- Show me around

Response:

Welcome! Tell me what we’re working on, ask a question, or choose a tool on the left. You’ll find the customer’s performance summary on the right.

Follow-up:

What would you like to tackle first?

Reference: [Primary reference](https://developers.google.com/assistant/conversation-design/greetings)

### prompting (first-use)

Example prompts:

- What should I type?
- Do I have to use special commands?
- Can I talk normally?

Response:

There’s no special wording to learn. Tell me your goal and, if relevant, the customer or website. We can work out the details together.

Follow-up:

For example, try “Help us choose a marketing goal” or “Explain conversion rate.”

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### examples (first-use)

Example prompts:

- Give me some examples
- What questions can I ask?
- Suggest some prompts

Response:

Try “Help us choose a marketing goal,” “What does conversion rate mean?” or “How do paid and organic traffic differ?” You can also start with your own question.

Follow-up:

Start with whatever matters to you. We can take it from there.

Reference: [Primary reference](https://developers.google.com/assistant/conversation-design/greetings)

### identity (first-use)

Example prompts:

- Are you a real person?
- Are you a bot?
- Are you human?

Response:

I’m WSI+, a digital marketing assistant—not a person. I can help with questions and tasks in this workspace.

Follow-up:

Tell me what you’d like to achieve, and we can take the next step together.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### memory (first-use)

Example prompts:

- Will you remember this?
- Is my chat saved?
- Do you remember me?

Response:

I remember our conversation during this session. Refreshing the page, resetting the workspace, or opening a new session clears it, including any questions awaiting an answer.

Follow-up:

Our chat history isn’t saved in browser storage or sent to an LLM service.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### privacy (first-use)

Example prompts:

- Where do my messages go?
- Do you send my chat to an API?
- Is this private?

Response:

Our chat runs in your browser and isn’t sent to an LLM service. Refreshing clears the conversation. Please leave passwords and sensitive customer details out of chat.

Follow-up:

Reports and other links may open external pages, which have their own privacy practices.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### stop-help (first-use)

Example prompts:

- How do I stop a task?
- Can I pause and resume?
- How can I cancel an audit?

Response:

To stop a running task, press the square Stop button or type “stop.” We can start a new task whenever you’re ready. Pausing and resuming aren’t available.

Follow-up:

The stopped audit stays in our conversation, but it won’t produce a report.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### reset-help (first-use)

Example prompts:

- How do I reset this?
- Can we start over?
- Clear the conversation

Response:

To start fresh, refresh the page or open Settings and choose Reset demo. This clears our conversation, task history, and unanswered questions.

Follow-up:

The new session begins with Pela Case selected.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### repair (first-use)

Example prompts:

- That is not what I meant
- You misunderstood me
- That makes no sense

Response:

Thanks for letting me know. What did you mean?

Follow-up:

Tell me the goal another way, and we can try again.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### limitations (first-use)

Example prompts:

- Can you change my website?
- Can you publish the fixes?
- What can’t you do?

Response:

I can help you plan improvements and work through an audit. I can’t publish website changes or connect external accounts here.

Follow-up:

Which page, issue, or goal would you like us to tackle?

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### audit-value (seo)

Example prompts:

- Is an SEO audit worth it?
- What would you review on pelacase.com?
- What does checking Miik involve?

Response:

An audit helps us review crawling, analytics, site health, content, links, authority, and benchmarks. We can discuss it first; asking a question won’t start an audit.

Follow-up:

I’ll wait for you to ask before starting an audit.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### seo-definition (seo)

Example prompts:

- What’s SEO?
- What does SEO mean?
- Explain search engine optimization

Response:

SEO means search engine optimization: helping search engines understand our pages so people can find useful content through search.

Follow-up:

We can think about it in three parts: accessible pages, useful content, and a clear site structure.

Reference: [Primary reference](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

### rankings (seo)

Example prompts:

- How can I improve my rankings?
- How do we rank higher on Google?
- Can you guarantee first place?

Response:

We can work on useful content, accessible pages, and clear navigation, but no one can guarantee a Google ranking. Which page and search query matter most to you?

Follow-up:

Let’s start with the audience and search query, then track the page’s usefulness and search performance over time.

Reference: [Primary reference](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

### seo-timing (seo)

Example prompts:

- How long until SEO works?
- When will rankings improve?
- How quickly will Google see changes?

Response:

SEO changes take time to appear in search results, and there’s no fixed timeline. We can record what changed and compare results over time.

Follow-up:

What changed, and when did it go live?

Reference: [Primary reference](https://developers.google.com/search/docs/monitor-debug/search-console-start)

### traffic-diagnosis (seo)

Example prompts:

- Why did my traffic fall yesterday?
- What changed in my traffic?
- Why am I losing organic visitors?

Response:

We can investigate together, but I’d need the underlying data to identify a cause. Let’s compare dates, channels, pages, and queries, then check tracking and indexing. When did the drop begin?

Follow-up:

Compare similar periods and distinguish search clicks from website sessions. That helps us separate changes in demand, visibility, and tracking.

Reference: [Primary reference](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)

### search-console (seo)

Example prompts:

- What is Google Search Console?
- How is Search Console different from Analytics?
- Where can I see search queries?

Response:

Search Console shows how your site appears in Google Search, including queries, clicks, impressions, and indexing. Analytics shows what visitors do on your site. Both can help us understand performance.

Follow-up:

For search questions, start with a page and date range in Search Console. For on-site activity and conversions, use Analytics.

Reference: [Primary reference](https://developers.google.com/search/docs/monitor-debug/search-console-start)

### robots-sitemap (seo)

Example prompts:

- Do I need robots.txt or a sitemap?
- Is robots.txt a sitemap?
- What is the difference between robots and sitemaps?

Response:

They serve different purposes: robots.txt gives crawlers instructions about fetching URLs; a sitemap helps them discover important URLs. Neither guarantees indexing.

Follow-up:

A page blocked from crawling can still be listed in search. Removing a page from results needs an appropriate indexing or access-control approach.

Reference: [Primary reference](https://developers.google.com/search/docs/crawling-indexing/robots/intro)

### robots (seo)

Example prompts:

- What is robots.txt?
- Does robots.txt hide a page from Google?
- How do crawlers use robots.txt?

Response:

robots.txt manages crawler access to URLs. It isn’t a reliable way to hide a page from search results or protect private content.

Follow-up:

Private content needs access controls. A noindex rule is different from a robots.txt crawl block.

Reference: [Primary reference](https://developers.google.com/search/docs/crawling-indexing/robots/intro)

### sitemap (seo)

Example prompts:

- What is an XML sitemap?
- Do sitemaps guarantee indexing?
- How do I submit a sitemap?

Response:

A sitemap lists important URLs to help search engines discover them. It can be useful for large or hard-to-discover sites, but it doesn’t guarantee crawling, indexing, or rankings.

Follow-up:

Keep it focused on the URLs we want indexed, and use Search Console to submit and monitor it.

Reference: [Primary reference](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)

### canonical (seo)

Example prompts:

- Is a canonical the same as a redirect?
- What is a canonical URL?
- What should I do about duplicate URLs?

Response:

A canonical indicates a preferred URL among similar pages; a redirect sends people and crawlers to another URL. They aren’t interchangeable, and Google may choose a different canonical.

Follow-up:

We should decide whether duplicate URLs need to remain accessible before choosing a canonical or redirect.

Reference: [Primary reference](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

### indexing (seo)

Example prompts:

- Why isn’t my site on Google?
- What is indexing?
- My pages are not indexed

Response:

Crawling means discovering or fetching a page. Indexing means deciding whether to include it in the search index. We can use URL Inspection to check access, indexing rules, and Google’s reported status.

Follow-up:

Which URL is missing? Even if Google can crawl a page, indexing isn’t guaranteed.

Reference: [Primary reference](https://developers.google.com/search/help/crawling-index-faq)

### backlinks (seo)

Example prompts:

- Should I buy backlinks?
- What are backlinks?
- How do I build links?

Response:

Backlinks are links from other sites. Focus on useful content and legitimate relationships; buying links to manipulate rankings can violate Google’s spam policies.

Follow-up:

We can start by identifying resources our audience would genuinely want to reference.

Reference: [Primary reference](https://developers.google.com/search/docs/essentials/spam-policies)

### speed (seo)

Example prompts:

- What are Core Web Vitals?
- Why is my website slow?
- What do LCP INP and CLS mean?

Response:

Core Web Vitals measure loading, responsiveness, and visual stability: LCP, INP, and CLS. Let’s look at real-user measurements, where available, before choosing fixes.

Follow-up:

Which page feels slow, and on which device? Good scores can improve the experience, but they don’t guarantee search rankings.

Reference: [Primary reference](https://developers.google.com/search/docs/appearance/core-web-vitals)

### titles (seo)

Example prompts:

- How do I write page titles?
- What is an SEO title tag?
- Why did Google change my title?

Response:

Write a clear, concise title that describes the page. Use distinct titles for distinct pages and avoid keyword stuffing. Google may still display a different title in search.

Follow-up:

What does the page offer its intended audience?

Reference: [Primary reference](https://developers.google.com/search/docs/appearance/title-link)

### descriptions (seo)

Example prompts:

- What is a meta description?
- How do I write search snippets?
- Does Google always use my description?

Response:

A meta description summarises a page. Google may use it in search results, but the snippet can change with the query. Keep it specific and helpful.

Follow-up:

Let’s describe the page’s value in plain language, without a list of repeated keywords.

Reference: [Primary reference](https://developers.google.com/search/docs/appearance/snippet)

### keywords (seo)

Example prompts:

- How do I choose keywords?
- What is search intent?
- How many keywords should I repeat?

Response:

Start with your audience’s questions and the words they use. Choose relevant topics and answer them clearly, without repeating keywords unnecessarily.

Follow-up:

Which product and customer question would you like us to focus on?

Reference: [Primary reference](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

### local (seo)

Example prompts:

- How do I improve local SEO?
- How do I show up on Google Maps?
- What is Google Business Profile?

Response:

Let’s keep your Business Profile accurate and your location details clear on the website. Which location would you like us to focus on?

Follow-up:

Local results depend on relevance, distance, and prominence. We can improve business information, but we can’t control a searcher’s location.

Reference: [Primary reference](https://support.google.com/business/answer/7091)

### seo-plan (seo)

Example prompts:

- How can I improve SEO?
- What should we fix first for SEO?
- Can you give me an SEO checklist?

Response:

Let’s check access and indexing first, followed by useful content and clear navigation. Which website and business goal should guide us?

Follow-up:

We should confirm each issue before making changes, then check whether those changes helped.

Reference: [Primary reference](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

### marketing-goal (marketing)

Example prompts:

- How do I make a digital marketing plan?
- What should my marketing strategy be?
- Which marketing channel should I choose?

Response:

Let’s start with the result you want. Then we can work through the audience, offer, budget, timeframe, and channels. What matters most right now?

Follow-up:

A focused plan links one audience and offer to a measurable result. We don’t need every channel at once.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### paid-organic (marketing)

Example prompts:

- What is paid versus organic traffic?
- Is SEO the same as PPC?
- Should I use ads or SEO?

Response:

Paid traffic comes from advertising; organic search traffic comes from unpaid search results. Their costs, timelines, and measurement differ. What’s your goal, and when do you need results?

Follow-up:

We can compare the outcomes of each channel. Clicks alone don’t tell us its business value.

Reference: [Primary reference](https://support.google.com/google-ads/answer/6270625)

### ctr (marketing)

Example prompts:

- What does CTR mean?
- How is click-through rate calculated?
- Is a 2% CTR good?

Response:

CTR is clicks divided by impressions, expressed as a percentage. Whether it’s good depends on the channel, audience, and placement; there isn’t one universal benchmark.

Follow-up:

For example, 20 clicks from 1,000 impressions gives a 2% CTR.

Reference: [Primary reference](https://support.google.com/google-ads/answer/2615875)

### cpc (marketing)

Example prompts:

- What is CPC?
- How do I calculate cost per click?
- Why is CPC different from CPA?

Response:

Average CPC is total click cost divided by clicks. CPA measures cost per conversion, so the two answer different questions.

Follow-up:

A lower CPC isn’t automatically better if those clicks don’t support our goal.

Reference: [Primary reference](https://support.google.com/google-ads/answer/14074)

### roas (marketing)

Example prompts:

- What is ROAS?
- Is ROAS the same as ROI?
- How do I calculate return on ad spend?

Response:

ROAS compares attributed revenue with ad spend. ROI also considers the relevant costs and profit. Neither tells the whole story without reliable attribution and a defined period.

Follow-up:

For example, $500 attributed revenue from $100 ad spend is 5× ROAS; it doesn’t establish profit.

Reference: [Primary reference](https://support.google.com/google-ads/answer/6270625)

### cpa (marketing)

Example prompts:

- What is CPA?
- What does customer acquisition cost mean?
- How much does a lead cost?

Response:

CPA is advertising cost divided by measured conversions. Customer acquisition cost can include wider sales and marketing expenses. Let’s first define the result we want to measure.

Follow-up:

Are we measuring leads, purchases, or new customers?

Reference: [Primary reference](https://support.google.com/google-ads/answer/6270625)

### conversions (marketing)

Example prompts:

- What is a conversion?
- Why do clicks not become sales?
- How do I improve conversion rate?

Response:

A conversion is a useful action, such as a purchase or enquiry. Let’s check that tracking works and agree on the action we want, then look at where people leave.

Follow-up:

Which action would you like to improve, and where does it happen?

Reference: [Primary reference](https://support.google.com/google-ads/answer/6270625)

### measurement (marketing)

Example prompts:

- What is the difference between sessions and users?
- What are clicks and impressions?
- What should I measure?

Response:

Sessions group visits or interactions; users estimate distinct visitors. Impressions count appearances, and clicks count selections. Let’s choose the result we care about, then the measures that explain it.

Follow-up:

Which report are we looking at? Different tools can define these measures differently.

Reference: [Primary reference](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console)

### email (marketing)

Example prompts:

- Can you help with email marketing?
- How do I improve email campaigns?
- What should I put in a newsletter?

Response:

Let’s build the email around one useful message and a clear next step. Who will receive it, and what would you like them to do?

Follow-up:

We can plan the email here. I can’t send campaigns or access your mailing list.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### social (marketing)

Example prompts:

- How should I use social media?
- Can you create an Instagram campaign?
- What should I post on LinkedIn?

Response:

Let’s start with the audience and platform. What would you like people to understand or do after seeing the post?

Follow-up:

We can plan the campaign here. I can’t publish posts or access your social accounts.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### content (marketing)

Example prompts:

- Help me write a blog post
- Can you draft marketing copy?
- How do I make a content plan?

Response:

Let’s shape the content together. Who is it for, and which question should it answer?

Follow-up:

Share the topic and key points, and we can discuss a suitable structure.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### leads (marketing)

Example prompts:

- How do I get more leads?
- How do I find new customers?
- What is lead generation?

Response:

Let’s define the ideal customer and a relevant offer, then decide what makes a lead worthwhile. Which audience and product should we focus on?

Follow-up:

We can explore the prospecting tool. I can’t retrieve contact lists or send outreach here.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

### competitors (marketing)

Example prompts:

- Can you compare us with competitors?
- How do I do competitor research?
- Who is outranking my business?

Response:

We can compare audiences, offers, content, and search visibility. Which businesses and market matter to you? I haven’t retrieved current competitor data.

Follow-up:

Let’s choose a few comparable pages or offers and assess each using the same measures.

Reference: Authored workspace behavior and marketing-brief response; interaction research is documented in PROMPT-RESEARCH.md

## Constraints and verification

- No LLM API, external chat service or persistent conversation storage. Refresh/new session/Reset clear context; customer switching clears pending questions.
- No participant-facing use of the term forbidden by the user.
- Factual responses are general guidance, not live site inspection, current market analysis or account access.
- Test every catalog example; independently vary sentence structures and classify questions versus actions. Test topic follow-ups, named sites, declined offers, negative requests, reset and no steering.
- Regression coverage: tests/prompt-library.test.mjs, tests/conversation.test.mjs and independent tests/prompt-coverage-check.mjs. Browser verification is recorded separately in qa.


## Expanded SEO audit Q&A, 30 November 2026

All 26 supplied reference topics are represented in src/expandedSeo.ts. GPTBot controls have a separate subtopic from Google AI search features. Existing catalog IDs remain stable; the conversational inventory records the supplied P043–P068 identifiers alongside the implementation identifiers.

Responses were adapted to avoid unsolicited audit execution, imperative copy, estimated-duration claims, invented findings, universal audit schedules, guaranteed ranking effects, or claims that a single H1, a toxicity score, or word count alone determines SEO health. Educational follow-ups retain the topic. Explicit execution still wins over topic keywords, and scope phrases cannot become extra target websites.

Primary technical references checked:

- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.openai.com/api/docs/bots
- https://web.dev/articles/vitals
- https://support.google.com/webmasters/answer/2648487
- https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
- https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://support.google.com/business/answer/3038177

Each topic also retains its own source reference in code. Cadence and tool-score guidance are practical authored guidance rather than universal search-engine requirements.
