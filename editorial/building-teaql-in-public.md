# Monetizing TeaQL in Public series conventions

This series documents the development of TeaQL's own developer and billing consoles.
Its second goal is to give other SaaS builders designs and working components they
can take into their own products, rather than only a progress diary.
The launch entry is dated 2026-11-25. Dates follow Asia/Shanghai.

## Naming and discovery

- Title: `Monetizing TeaQL in Public — Day N: <specific topic>`.
- Start at Day 0. Increment by published entry, not elapsed calendar days; do not renumber existing entries.
- Keep future entries in `editorial/day-N/blog.md` and their social drafts in `editorial/day-N/social.md`.
- Required tags: `teaql`, `build-in-public`, `teaql-saas`; add topic tags only where helpful.
- The [official-site archive](https://teaql.io/blog/tags/teaql-saas/) preserves the links to Day 0–9. New work stays with the Workbench project.
- Social series hashtag: `#MonetizingTeaQL`; optionally add `#BuildInPublic`.
- Use an actual publication date and retain a dated update note for material later corrections.

## Editorial approach

Day 0 is a design/start announcement, not a shipped feature guide or runnable tutorial.
For subsequent feature articles, follow repository AGENTS.md: build and run the minimal
example first, write or update its developer guide, then derive the blog from that evidence.
Do not introduce guessed generated APIs, invented benchmark numbers, or synthetic output
presented as actual execution.

An implementation entry should introduce one concrete problem, demonstrate a complete
scenario, explain the model and key code, link reproducible verification, acknowledge
remaining limits, and identify the next useful step. Include allowed and denied paths
for permissions, tenant isolation, and payment-state changes where relevant.

Link adjacent entries once they exist; do not publish dead Day 1 links. Keep shared
series tags stable. Use synthetic models and identities. Never publish credentials,
customer data, or private support material. Planned UI, roles, capabilities, and product
rules must remain visibly distinguished from implemented and verified behavior.

## Reusable takeaways

Each entry must include a concrete takeaway. Day 0 provides a proposed permission
matrix and ownership checks. Implementation entries should provide the relevant
model, application code, tests, and reproducible setup once verified. Explain the
business rule separately so readers using other frameworks can adapt the design.

Prefer examples that can be extracted without private production configuration.
Identify dependencies, versions, extension points, and license terms before calling
code reusable. Do not claim an open-source starter, public repository, or specific
license exists before it does. Consult the applicable license in this repository for any reuse.
Include at least one negative or failure case when it materially defines the rule.

## Publication

Keep drafts and verification with the project. Review links and evidence before publishing an article. Day 0 preceded the working console.

Day 0 retains its already-published building-teaql URL for compatibility; new entries use monetizing-teaql.
