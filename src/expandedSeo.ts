import type { PromptCard } from './promptLibrary.ts';
/** Additional supplied SEO Q&A. Existing catalog IDs remain stable. */
export const expandedSeoCards:PromptCard[]=[
{
  "id": "audit-cadence",
  "category": "seo",
  "examples": [
    "How often should I run an SEO audit?",
    "Is one SEO audit enough?",
    "When should we re-audit the site?"
  ],
  "response": "A quarterly review can be a useful starting point, with extra checks after a redesign, migration, or unexpected traffic drop. The right schedule depends on how often the site changes.",
  "followup": "We can set a review schedule around releases and important business periods rather than treating one audit as a permanent all-clear.",
  "source": "https://developers.google.com/search/docs/monitor-debug/monitor-debug-intro",
  "referenceId": "P043"
, "patterns":[/\b(?:how often|how frequently|re.audit|one (?:seo )?audit enough|audit (?:cadence|frequency))\b/]} ,
{
  "id": "audit-priorities",
  "category": "seo",
  "examples": [
    "What should I fix first from the audit?",
    "How do I prioritize audit issues?",
    "What are the biggest quick wins?"
  ],
  "response": "We can prioritise confirmed problems affecting important pages, especially access, indexing, and server errors. Broken internal links and unclear or slow key pages can come next. Is there a particular issue from the report you’d like us to work through?",
  "followup": "The page’s importance, the evidence, and the effort involved help us decide what deserves attention first.",
  "source": "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops",
  "referenceId": "P044"
, "patterns":[/\b(?:prioriti[sz]e.*audit|audit.*prioriti|fix first.*audit|quick wins|biggest.*wins)\b/]} ,
{
  "id": "audit-site-impact",
  "category": "seo",
  "examples": [
    "Will running an audit break or slow down my website?",
    "Does an SEO audit change anything on our site?"
  ],
  "response": "The audit won’t edit your pages or change your settings. Visitors can continue using the site while it runs.",
  "followup": "Any changes to the website would be a separate task. The report itself doesn’t apply fixes.",
  "source": "Application behaviour: src/audit.ts and src/App.tsx",
  "referenceId": "P045"
, "patterns":[/\b(?:(?:audit|running an audit).*(?:break\b|slow down|alter|change anything|change.*site)|(?:break\b|slow down).*audit)\b/]} ,
{
  "id": "small-site-audit",
  "category": "seo",
  "examples": [
    "Do small websites really need an SEO audit?",
    "We only have 10 pages, is an audit worth it?"
  ],
  "response": "Small sites can still have indexing blocks, broken redirects, or pages that are difficult to use. An audit can help organise those checks, even when there are only a few pages.",
  "followup": "The pages that matter to your visitors deserve attention first. A small page count doesn’t rule out an important issue.",
  "source": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  "referenceId": "P046"
, "patterns":[/\b(?:small (?:web)?sites?.*(?:need|audit)|(?:only have|have|even a) \d+ pages.*audit|10.page.*audit)\b/]} ,
{
  "id": "audit-score-differences",
  "category": "seo",
  "examples": [
    "Why does this score differ from another SEO tool?",
    "Another tool gave us a different health score"
  ],
  "response": "Tools can crawl different URLs and use different scoring rules, so their health scores aren’t directly comparable. We can focus on the actual issues and affected pages rather than trying to make every score match. Which issue are you comparing?",
  "followup": "A finding supported by an affected URL and reproducible evidence is more useful than a score alone.",
  "source": "Authored interpretation of tool-specific scores; no universal score or live comparison is claimed.",
  "referenceId": "P047"
, "patterns":[/\b(?:(?:score|scores).*(?:differ|another|tools?)|another tool.*(?:health|score)|different health score)\b/]} ,
{
  "id": "broken-links",
  "category": "seo",
  "examples": [
    "How do I fix broken links?",
    "Our audit found 404 errors, what should we do?",
    "Are 404 pages bad for SEO?"
  ],
  "response": "A broken internal link can leave visitors at a dead end. A permanent redirect can help when there’s a genuinely equivalent replacement. If a page is gone without a replacement, a 404 or 410 can be appropriate, with internal links updated. Which URLs are involved?",
  "followup": "An unrelated redirect, such as sending every missing page to the homepage, can confuse visitors and be treated as a soft 404.",
  "source": "https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors",
  "referenceId": "P048"
, "patterns":[/\b(?:broken (?:internal )?links?|404 (?:errors?|pages?)|audit found 404)\b/]} ,
{
  "id": "redirect-chains",
  "category": "seo",
  "examples": [
    "What is a redirect chain?",
    "Why do redirect loops matter?",
    "How many redirects is too many?"
  ],
  "response": "A redirect chain passes through several URLs before reaching the destination. A loop never reaches it. We can usually simplify a chain by pointing directly to the intended final page; a permanent move commonly uses a 301 or 308.",
  "followup": "Shorter chains reduce extra requests and make troubleshooting easier. A loop needs correcting so the destination can be reached.",
  "source": "https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors",
  "referenceId": "P049"
, "patterns":[/\b(?:redirect (?:chains?|loops?)|how many redirects)\b/]} ,
{
  "id": "orphan-pages",
  "category": "seo",
  "examples": [
    "What are orphan pages?",
    "Why does the audit say we have unlinked pages?"
  ],
  "response": "Orphan pages have no internal links leading to them. Relevant links from navigation, category pages, or related content can help visitors and crawlers discover them.",
  "followup": "A sitemap can help discovery too, but it doesn’t replace useful links between pages.",
  "source": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  "referenceId": "P050"
, "patterns":[/\b(?:orphan pages?|unlinked pages?)\b/]} ,
{
  "id": "accidental-noindex",
  "category": "seo",
  "examples": [
    "What does accidental noindex mean?",
    "We just launched our redesigned site and traffic vanished",
    "Our staging settings carried over"
  ],
  "response": "A leftover noindex rule or staging restriction is one possibility after a launch, though it isn’t a diagnosis. We can check the live page’s rules and Search Console’s URL Inspection. A robots.txt block and noindex do different jobs.",
  "followup": "Google needs to be able to crawl a page to see its noindex instruction. The live response and rendered page help us check what is actually being served.",
  "source": "https://developers.google.com/search/docs/crawling-indexing/block-indexing",
  "referenceId": "P051"
, "patterns":[/\b(?:accidental noindex|staging (?:settings|blocks?)|(?:launched|redesigned).*(?:traffic vanished|traffic disappeared)|noindex.*(?:launch|staging))\b/]} ,
{
  "id": "http-status-codes",
  "category": "seo",
  "examples": [
    "What do 301, 404, and 500 errors mean in an audit?",
    "What is a 5xx server error?"
  ],
  "response": "200 means the request succeeded. A 301 is a permanent redirect, 404 means not found, 410 means gone, and 5xx indicates a server error. Persistent server errors on important pages deserve attention; a valid redirect or a genuinely removed page isn’t automatically a fault.",
  "followup": "A 200 response doesn’t guarantee indexing. What the page contains and whether it can be processed still matter.",
  "source": "https://developers.google.com/crawling/docs/troubleshooting/http-status-codes",
  "referenceId": "P052"
, "patterns":[/\b(?:http status|status codes?|5xx|(?:301|404|410|500).*(?:301|404|410|500))\b/]} ,
{
  "id": "https-mixed-content",
  "category": "seo",
  "examples": [
    "What is mixed content?",
    "Why is HTTPS part of an SEO audit?",
    "Our site shows a not secure warning"
  ],
  "response": "HTTPS protects the connection. Mixed content occurs when an HTTPS page requests resources over HTTP; browsers may upgrade or block those requests. We can identify the affected resources and check whether secure versions are available.",
  "followup": "A browser’s security and network panels can help distinguish an insecure resource from a certificate or connection problem.",
  "source": "https://web.dev/articles/fixing-mixed-content",
  "referenceId": "P053"
, "patterns":[/\b(?:mixed content|https.*(?:audit|seo)|not secure warning)\b/]} ,
{
  "id": "javascript-rendering",
  "category": "seo",
  "examples": [
    "Can Google read JavaScript websites?",
    "Why is Google missing content loaded by JavaScript?"
  ],
  "response": "Google can render JavaScript, but essential content and links need to be accessible without a user interaction. We can compare the rendered page with what Search Console’s inspection tools can access.",
  "followup": "Scripts, resources, or interaction-dependent content can affect what is visible to a crawler. A rendered-page check helps us investigate rather than guess.",
  "source": "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
  "referenceId": "P054"
, "patterns":[/\b(?:google.*(?:read|render|missing).*javascript|content loaded by javascript|javascript.*(?:index|render))\b/]} ,
{
  "id": "thin-content",
  "category": "seo",
  "examples": [
    "What is thin content?",
    "How do I fix pages with low word count?"
  ],
  "response": "Thin content offers little useful information for its purpose. Word count alone doesn’t tell us whether a page is helpful. Clear answers, useful examples, or a better focus may help; overlapping pages may be worth reviewing together.",
  "followup": "We can assess what a visitor needs from the page before deciding whether to expand, combine, or remove anything.",
  "source": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  "referenceId": "P055"
, "patterns":[/\b(?:thin content|low word count)\b/]} ,
{
  "id": "duplicate-content-help",
  "category": "seo",
  "examples": [
    "How do I fix duplicate content?",
    "Is duplicate content a Google penalty?"
  ],
  "response": "Ordinary duplicate content isn’t automatically a spam penalty. For similar URLs, we can consider a canonical when both must stay accessible, or a permanent redirect when an extra URL is no longer needed. The appropriate choice depends on the pages.",
  "followup": "A canonical is a preference signal; a redirect moves people and crawlers. We can choose based on whether both URLs still serve a purpose.",
  "source": "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
  "referenceId": "P056"
, "patterns":[/\b(?:fix duplicate content|duplicate content.*penalty)\b/]} ,
{
  "id": "keyword-cannibalization",
  "category": "seo",
  "examples": [
    "What is keyword cannibalization?",
    "Why are two of my pages competing for the same search?"
  ],
  "response": "Multiple pages can answer the same search intent, but that doesn’t automatically mean they are harming each other. We can compare their purpose, queries, and performance before deciding whether to combine them or give each a distinct focus.",
  "followup": "Pages serving different needs can coexist. Search Console’s page and query data can help us understand whether the overlap is useful or confusing.",
  "source": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  "referenceId": "P057"
, "patterns":[/\b(?:keyword cannibali[sz]ation|two.*pages competing.*same search)\b/]} ,
{
  "id": "heading-hierarchy",
  "category": "seo",
  "examples": [
    "Do H1 tags matter for SEO?",
    "Can a page have more than one H1?",
    "How should I structure headings?"
  ],
  "response": "Clear headings make a page easier to follow. One descriptive main heading is a useful convention, with subheadings organised by topic. Multiple H1s aren’t automatically an SEO penalty, and heading levels shouldn’t be chosen only for font size.",
  "followup": "We can use headings to describe the page’s main topic and the relationship between its sections.",
  "source": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  "referenceId": "P058"
, "patterns":[/\b(?:h[123] (?:tags?|matter)|more than one h1|structure headings|heading hierarchy)\b/]} ,
{
  "id": "image-optimization",
  "category": "seo",
  "examples": [
    "Do images affect SEO?",
    "What is image alt text?",
    "How do I optimize images for search?"
  ],
  "response": "Image size and format can affect loading, while appropriate alt text helps describe an image’s purpose. We can review dimensions, compression, and formats such as WebP or AVIF. Decorative images generally use empty alt text rather than a forced description.",
  "followup": "The image’s role matters: an informative image needs an appropriate text alternative, while decoration shouldn’t add unnecessary screen-reader noise.",
  "source": "https://developers.google.com/search/docs/appearance/google-images",
  "referenceId": "P059"
, "patterns":[/\b(?:images affect seo|image alt text|optimi[sz]e images|image optimi[sz]ation)\b/]} ,
{
  "id": "internal-linking",
  "category": "seo",
  "examples": [
    "How do internal links help SEO?",
    "What anchor text should I use for internal links?"
  ],
  "response": "Internal links help visitors and search engines find related pages. Relevant links and descriptive anchor text give useful context about the destination. We can focus on links that genuinely help someone continue their task.",
  "followup": "A crawlable link normally uses an anchor element with an href. Its wording should make sense for the destination.",
  "source": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
  "referenceId": "P060"
, "patterns":[/\b(?:internal links.*(?:help|seo)|anchor text.*internal links|internal linking)\b/]} ,
{
  "id": "mobile-first",
  "category": "seo",
  "examples": [
    "What is mobile-first indexing?",
    "Why does my desktop site look fine while mobile SEO fails?"
  ],
  "response": "Google uses the mobile version of a site’s content for indexing and ranking. We can check that important content, links, and structured data are available on mobile too, alongside how usable the page is on a phone.",
  "followup": "Missing mobile content can affect what Google indexes. A cramped button is a usability concern, but it doesn’t by itself prove a ranking problem.",
  "source": "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing",
  "referenceId": "P061"
, "patterns":[/\b(?:mobile.first indexing|desktop.*mobile seo fails)\b/]} ,
{
  "id": "schema-audit-help",
  "category": "seo",
  "examples": [
    "What is schema markup?",
    "Do I need structured data for SEO?",
    "How do I get rich snippets on Google?"
  ],
  "response": "Schema markup is structured data describing details such as products or business information. Supported, accurate markup can make a page eligible for certain rich results. It doesn’t guarantee a richer appearance or a ranking increase.",
  "followup": "The markup needs to match the visible page and a result type Google currently supports.",
  "source": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
  "referenceId": "P062"
, "patterns":[/\b(?:what is schema markup|need structured data.*seo|rich snippets.*google)\b/]} ,
{
  "id": "ai-search-overviews",
  "category": "seo",
  "examples": [
    "How do I show up in Google AI Overviews?",
    "What is GEO or AI search optimization?"
  ],
  "response": "GEO is often used to mean generative engine optimization. For Google’s AI search features, the usual SEO fundamentals still apply: accessible pages and helpful, reliable content. There’s no special AI schema requirement or guaranteed way to be included.",
  "followup": "We can focus on whether important information is accessible, clear, and useful. Inclusion in an AI answer isn’t something an audit can promise.",
  "source": "https://developers.google.com/search/docs/appearance/ai-features",
  "referenceId": "P063"
, "patterns":[/\b(?:ai overviews|\bgeo\b|ai search optimi[sz]ation|ai search visibility)\b/]} ,
{
  "id": "vitals-thresholds",
  "category": "seo",
  "examples": [
    "What is a good Core Web Vitals score?",
    "What do LCP, INP, and CLS targets look like?"
  ],
  "response": "The good thresholds are LCP at 2.5 seconds or less, INP at 200 milliseconds or less, and CLS at 0.1 or less. They’re assessed at the 75th percentile of real-user visits, with mobile and desktop considered separately.",
  "followup": "Field data reflects real visits; a lab test is useful for debugging but doesn’t replace that assessment. Good scores don’t guarantee rankings.",
  "source": "https://web.dev/articles/vitals",
  "referenceId": "P064"
, "patterns":[/\b(?:good core web vitals score|(?:lcp|inp|cls).*(?:targets?|thresholds?)|core web vitals.*(?:good|threshold|target))\b/]} ,
{
  "id": "disavow-links",
  "category": "seo",
  "examples": [
    "Should I disavow spammy backlinks?",
    "Our audit found weird links pointing to us, are we in trouble?"
  ],
  "response": "Random spam links don’t automatically mean there’s a problem. Google says most sites don’t need the disavow tool. It’s generally for substantial artificial links linked to a manual action or a likely one, and using it incorrectly can harm performance.",
  "followup": "We can review the evidence and any manual-action notice before considering removal or disavowal. A tool’s toxicity score alone isn’t enough.",
  "source": "https://support.google.com/webmasters/answer/2648487",
  "referenceId": "P065"
, "patterns":[/\b(?:disavow|spammy backlinks|weird links pointing)\b/]} ,
{
  "id": "content-freshness",
  "category": "seo",
  "examples": [
    "Should I delete old blog posts or update them?",
    "Does updating old content help SEO?"
  ],
  "response": "Updating genuinely outdated information can make a page more useful, but changing its date alone doesn’t help. Before deleting an old post, we can consider its usefulness, links, and purpose. Low traffic by itself isn’t a reason to remove it.",
  "followup": "A relevant replacement may justify combining pages or redirecting a retired URL. Age alone doesn’t determine a page’s value.",
  "source": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  "referenceId": "P066"
, "patterns":[/\b(?:(?:delete|update|updating|refresh|old).*(?:old blog|old content|old posts|blog posts)|content freshness)\b/]} ,
{
  "id": "local-nap",
  "category": "seo",
  "examples": [
    "What is NAP consistency in local SEO?",
    "Why does our address format matter across directories?"
  ],
  "response": "NAP means Name, Address, and Phone number. Accurate business details across your site, Business Profile, and relevant directories help people identify and contact the right business. Minor formatting differences aren’t the same as conflicting information.",
  "followup": "We can focus on substantive differences, such as an old address or wrong phone number, rather than punctuation alone.",
  "source": "https://support.google.com/business/answer/3038177",
  "referenceId": "P067"
, "patterns":[/\b(?:nap consistency|address format.*directories|name.address.phone)\b/]} ,
{
  "id": "report-sharing",
  "category": "seo",
  "examples": [
    "Can I share this SEO audit with my client or developer?",
    "How do I export the audit report?"
  ],
  "response": "Yes. Once an audit finishes, the SEO Audit Report card lets you open, share, or download the PDF. We can use it to discuss findings with a client or developer.",
  "followup": "The report’s Share and Download buttons are beside its title. Opening the title displays the PDF.",
  "source": "Application behaviour: src/AuditCards.tsx and src/App.tsx",
  "referenceId": "P068"
, "patterns":[/\b(?:(?:share|export|hand|send).*(?:seo audit|audit (?:report|pdf)|the report)|(?:share|hand|send) (?:this|the|an?).*(?:client|developer))\b/]} ,
{
  "id": "ai-search-crawlers",
  "category": "seo",
  "examples": [
    "Should I block GPTBot in robots.txt?"
  ],
  "response": "GPTBot is used for training, while OAI-SearchBot is used for ChatGPT search. Their robots.txt controls are independent. Allowing or blocking one doesn’t automatically make the same choice for the other.",
  "followup": "The right setting depends on whether you want to allow training, search inclusion, or both. Other services have their own crawlers and controls.",
  "source": "https://developers.openai.com/api/docs/bots",
  "referenceId": "P063"
, "patterns":[/\bgptbot|oai.searchbot\b/]} ,
{
  "id": "audit-scope",
  "category": "seo",
  "examples": [
    "What is an SEO audit?",
    "Can you explain an SEO audit?",
    "Could you describe an SEO audit?",
    "can you walk me through what's involved in an SEO Audit?",
    "Could you talk me through an SEO audit?",
    "Give me an overview of an SEO audit",
    "How do I run an SEO audit?"
  ],
  "response": "An SEO audit brings together checks of crawling, analytics, site health, content, links, authority, and benchmarks. It helps us organise potential issues and decide what deserves attention.",
  "followup": "We can work through what each audit area means.",
  "source": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
,"patterns":[/\b(?:how.*(?:seo )?audit.*works?|what (?:is|does).*(?:seo )?audit|what.*included.*audit|what areas.*audit|what will you look at|what an? audit covers|(?:explain|describe|walk (?:me|us) through|talk (?:me|us) through|(?:overview|explanation|breakdown) of|how.*(?:run|conduct|perform|work)).*(?:seo )?audit)\b/]},
{
  "id": "audit-need",
  "category": "seo",
  "examples": [
    "how do know if I need an SEO audit",
    "How do I know if I need an SEO audit?",
    "How can we tell whether we need an SEO audit?",
    "Do I need an SEO audit?"
  ],
  "response": "An SEO audit can be useful after a redesign or migration, an unexplained drop in search traffic, or signs that important pages aren’t appearing in search. It can also give us a baseline if the site hasn’t been reviewed recently. Those are reasons to investigate, rather than proof that something is wrong.",
  "followup": "We can consider what has changed, which pages matter most, and whether there’s a particular concern you’d like to understand.",
  "source": "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops"
,"patterns":[/\b(?:(?:how (?:do|can)(?: i| we)? (?:know|tell)|how to know).*need.*audit|(?:do i|do we|does (?:my|our) site) need.*audit|why should (?:i|we) run.*audit|(?:signs|when).*(?:need.*audit|audit needed))\b/]},
{
  "id": "audit-duration",
  "category": "seo",
  "examples": [
    "How long does an SEO audit take?"
  ],
  "response": "The audit takes about 21 seconds. I’ll show its progress and bring up the report when it’s ready.",
  "followup": "The progress card shows each stage. We can stop a running task using the square Stop button.",
  "source": "Application behaviour: src/audit.ts"
,"patterns":[/\bhow (?:long|much time).*(?:audit|audit take)|how fast.*report|audit.*long time\b/]} ,
{
  "id": "audit-help",
  "category": "seo",
  "examples": [
    "How can you help with an SEO audit?"
  ],
  "response": "I can run an SEO audit for the customer or website we’re discussing, show its progress, and bring up the report. Then we can work through what the checks mean and discuss possible next steps.",
  "followup": "Naming a website in your audit request sets the target. The selected customer is the default. I’ll show progress in the chat and provide the report card when it finishes. Its controls let you open, share, or download the PDF.",
  "source": "Application behaviour: src/App.tsx and src/AuditCards.tsx"
,"patterns":[/\bhow can you help.*seo audit\b/]},
{
  "id": "capabilities",
  "category": "first-use",
  "examples": [
    "What can you do to help me?"
  ],
  "response": "I can guide us through an SEO audit, prospecting, outbound marketing, adding account context, and account summaries.",
  "followup": "For an audit, I use the customer or website you name, show progress, and bring up the report. We can also work through SEO and marketing questions here.",
  "source": "Application behaviour: src/App.tsx"
,"patterns":[/^what can you do to help me$/]},
{
  "id": "audit-start-guide",
  "category": "seo",
  "examples": [
    "How do I start an SEO audit?",
    "How can I conduct an SEO audit here?"
  ],
  "response": "You can ask me to run an SEO audit in this chat. This workflow uses the selected customer by default. Naming a website in your request sets the audit target. I’ll show progress and bring up the report when it’s ready.",
  "followup": "For example, “Run an SEO audit for example.com” starts an audit for that website. The report card then lets you open, share, or download the PDF.",
  "source": "Application behaviour: src/App.tsx and src/AuditCards.tsx"
,"patterns":[/\bhow (?:do|can|should) (?:i|we) (?:start|conduct|run|perform) (?:an? )?seo audit\b/]},
{
  "id": "search-diagnosis",
  "category": "seo",
  "examples": [
    "What’s wrong with example.org?",
    "Why aren’t my pages ranking?",
    "Why is example.org underperforming in search?",
    "Help me figure out why example.org isn’t getting organic clicks"
  ],
  "response": "We can investigate search performance by reviewing crawl and indexing access, content, search queries, and the underlying traffic data. A symptom alone doesn’t establish the cause. We can work through the evidence before deciding what needs fixing.",
  "followup": "The affected pages, date range, and search or analytics data help us separate a technical problem from a change in demand or measurement.",
  "source": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
,"patterns":[/\b(?:what(?:.s| is) wrong with|why.*(?:underperform|pages ranking|not ranking|aren.t.*ranking)|help.*figure out.*organic clicks)\b/]},
{
  "id": "search-readiness",
  "category": "seo",
  "examples": [
    "Is example.org set up well for search?",
    "How does example.org look from an SEO standpoint?"
  ],
  "response": "A useful SEO baseline considers whether important pages can be crawled and indexed, whether their content answers visitor needs, and how the site performs. We would need evidence from those checks to assess the site, rather than infer its health from the domain alone.",
  "followup": "We can discuss the checks without starting an audit automatically.",
  "source": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
,"patterns":[/\b(?:set up well for search|look from an seo standpoint|how(?:'s| is) (?:the )?seo looking)\b/]},
{
  "id": "search-visibility-guidance",
  "category": "seo",
  "examples": [
    "How can we improve search visibility for Miik?"
  ],
  "response": "We can review crawl and indexing access, useful content, clear navigation, and the search queries that matter to the business. Search Console data can help prioritise pages and measure whether changes improve visibility.",
  "followup": "A business goal and evidence from the important pages help us choose the next improvement.",
  "source": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
,"patterns":[/\bhow.*improve search visibility\b/]},
];

// Topic relationships drive short follow-ups without matching a specific transcript.
for(const topic of expandedSeoCards){
 if(/^(?:audit-(?:scope|need|cadence|priorities|site-impact|score-differences|duration|help|start-guide)|small-site-audit|report-sharing)$/.test(topic.id)){topic.contextFamily='audit';topic.followups={how:'audit-help',help:'audit-help',why:'audit-need',steps:'audit-start-guide'};if(topic.id==='audit-help')delete topic.followups.how;}
}
