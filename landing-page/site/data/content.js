/* Fleet — modular landing page content configuration.
 * Each item carries a concise default summary (visible on load) and rich
 * details (revealed on tap/click) so the page stays minimal while serving
 * both quick scanners and visitors exploring what AI agents can automate.
 */
(function (global) {
  "use strict";

  global.FLEET_CONTENT = {
    meta: {
      brand: "Fleet",
      email: "hello@fleet.example.com",
      formspreeEndpoint: "https://formspree.io/f/XXXXXXXX",
      copyright: "© 2026 Fleet. B2B AI Automation & Agent Engineering."
    },

    solutions: {
      agents: [
        {
          id: "triage",
          name: "Triage",
          category: "Support & Inbox",
          hue: "triage",
          badge: "Blueprint",
          shortSummary: "Drafts cited replies to routine emails & tickets; escalates exceptions.",
          headline: "Answers routine inbound emails and tickets using your own policies—and routes exceptions to your team.",
          pipeline: ["classify", "draft + cite", "safe actions", "escalate"],
          outcomes: [
            { lead: "Faster response times.", body: "Drafts grounded replies the moment a ticket or email lands across Gmail, Outlook, or your helpdesk." },
            { lead: "No copy-pasting the same answers.", body: "Resolves repetitive status checks and FAQs with citations to your internal docs." },
            { lead: "Human sign-off on high-stakes actions.", body: "Refunds, credits, and account changes always wait for your approval." }
          ],
          hasSample: true,
          liveDemoHref: "trial.html"
        },
        {
          id: "payable",
          name: "Payable",
          category: "Finance & AP",
          hue: "payable",
          badge: "Blueprint",
          shortSummary: "Extracts PDF invoices, matches POs, and flags duplicates before posting.",
          headline: "Reads vendor PDFs, validates line items against purchase orders, catches duplicates, and prepares entries for your books.",
          pipeline: ["extract PDF", "match PO + math", "flag duplicates", "approve"],
          outcomes: [
            { lead: "Zero manual data entry.", body: "Clean invoices flow straight into your accounting software or ERP; your team only reviews flagged exceptions." },
            { lead: "Stop double payments.", body: "Fingerprints every bill against payment history so duplicate invoices never slip through." },
            { lead: "Audit-ready records.", body: "Logs every extracted field, PO check, and human approval for clean month-end close." }
          ],
          hasSample: true
        },
        {
          id: "prospect",
          name: "Prospect",
          category: "Sales Research",
          hue: "prospect",
          badge: "Blueprint",
          shortSummary: "Researches accounts with sources, scores fit, and drafts outreach for review.",
          headline: "Researches inbound and target accounts, scores fit against your criteria, and drafts personalized outreach for review.",
          pipeline: ["research", "score fit", "draft w/ sources", "you approve"],
          outcomes: [
            { lead: "Minutes instead of an hour per account.", body: "Compiles company size, news, hiring signals, and contacts with live source links straight into your CRM." },
            { lead: "Relevant, not generic.", body: "Writes drafts grounded in verified account details instead of mail-merge templates." },
            { lead: "Nothing sends automatically.", body: "Every message queues in your CRM or inbox for human approval before sending." }
          ],
          hasSample: true
        },
        {
          id: "followthrough",
          name: "Follow-Through",
          category: "Ops & Meetings",
          hue: "followthrough",
          badge: "Blueprint",
          shortSummary: "Turns meetings into owned tasks and flags overdue commitments.",
          headline: "Turns client and internal meetings into owned action items, updates trackers, and flags overdue commitments.",
          pipeline: ["transcript in", "extract actions", "track carry-overs", "send digest"],
          outcomes: [
            { lead: "No more dropped handoffs.", body: "Assigns owners and due dates automatically in Slack, Teams, Asana, Jira, or your spreadsheet tracker." },
            { lead: "Cross-meeting memory.", body: "Surfaces unresolved promises from previous weeks so critical follow-ups don't stall." },
            { lead: "Safe external communication.", body: "Internal recaps post automatically; client-facing emails always wait for your sign-off." }
          ],
          hasSample: true
        },
        {
          id: "redline",
          name: "Redline",
          category: "Contract Review",
          hue: "redline",
          badge: "Blueprint",
          shortSummary: "First-pass NDA & contract checks against your playbook with clause citations.",
          headline: "Runs first-pass reviews of NDAs, vendor contracts, and MSAs against your playbook—citing every clause and rule.",
          pipeline: ["parse clauses", "check playbook", "rank risks + cite", "human review"],
          outcomes: [
            { lead: "Clear the contract backlog.", body: "Produces a severity-ranked review in minutes so leadership and counsel focus only on non-standard terms." },
            { lead: "Strict citation discipline.", body: "Every flag points to the exact contract clause and internal policy rule it conflicts with." },
            { lead: "Review assist, not legal advice.", body: "A qualified human reviews every report; the agent never signs or sends terms on its own." }
          ],
          footnote: "Redline is a review-assist workflow, not legal advice.",
          hasSample: true
        },
        {
          id: "custom",
          name: "Custom Workflow Agent",
          category: "Tailored Build",
          hue: "custom",
          badge: "Custom",
          shortSummary: "Built from scratch for any repetitive computer-based workflow in your stack.",
          headline: "We design and deploy custom agents tailored to any repetitive, rules-heavy workflow your team runs on a computer.",
          pipeline: ["map SOP", "connect tools", "test on real cases", "deploy + monitor"],
          outcomes: [
            { lead: "Built around your exact process.", body: "Order entry from WhatsApp/email to ERP, carrier rate reconciliations, compliance checks, or weekly reporting." },
            { lead: "Works inside your stack.", body: "Connects to legacy ERPs, shared inboxes, spreadsheets, portals, and internal databases via APIs or controlled automation." },
            { lead: "Expand as you see ROI.", body: "Start with one high-friction bottleneck and add additional agents on the same monitored foundation." }
          ],
          isCustom: true
        }
      ]
    },

    howWeWork: {
      steps: [
        {
          number: "01",
          title: "Workflow Audit",
          duration: "1 Week",
          shortSummary: "Map bottlenecks and deliver a clear ROI blueprint.",
          description:
            "We shadow your team, trace where hours are lost across emails, PDFs, and spreadsheets, and deliver a concrete ROI blueprint with target workflows and fixed build scope."
        },
        {
          number: "02",
          title: "Build & Integrate",
          duration: "2–4 Weeks",
          shortSummary: "Deploy agents into your tools with approval gates.",
          description:
            "Our engineers build, test against your historical cases, and deploy production agents directly into your existing tools with human-in-the-loop approvals."
        },
        {
          number: "03",
          title: "Monitor & Scale",
          duration: "Ongoing",
          shortSummary: "Track accuracy, control costs, and add workflows.",
          description:
            "We run continuous accuracy checks, control operating costs, handle edge cases as your business changes, and expand automation to the next bottleneck."
        }
      ]
    },

    industries: {
      verticals: [
        {
          slug: "logistics",
          name: "Logistics & Procurement",
          shortSummary: "Carrier invoices, supplier quotes, and ERP updates.",
          summary: "Freight brokers, 3PLs, distributors, and purchasing teams handling high-volume documents and status updates.",
          tasks: [
            "Reconciling carrier invoices against bills of lading, rate sheets, and delivery confirmations.",
            "Parsing supplier quotes from email/PDFs and updating purchase orders or shipment statuses in your ERP."
          ]
        },
        {
          slug: "operations",
          name: "Operations & Admin",
          shortSummary: "Shared inbox triage, tickets, and meeting follow-ups.",
          summary: "Multi-location businesses, property managers, and lean back-office teams coordinating across channels.",
          tasks: [
            "Triaging shared inboxes and WhatsApp/Slack requests into structured tickets with drafted replies.",
            "Turning weekly client and vendor calls into tracked tasks with automated follow-up reminders."
          ]
        },
        {
          slug: "finance",
          name: "Finance & Accounting",
          shortSummary: "Invoice extraction, PO matching, and duplicate checks.",
          summary: "Controllers, AP/AR teams, and bookkeeping firms processing recurring bills, statements, and approvals.",
          tasks: [
            "Extracting line items from PDF invoices, verifying totals against POs, and flagging duplicates before ledger entry.",
            "Chasing missing receipts, matching expense approvals, and preparing clean month-end exception summaries."
          ]
        },
        {
          slug: "agencies",
          name: "Agencies & Services",
          shortSummary: "Lead dossiers, CRM hygiene, and first-pass NDA review.",
          summary: "Consultancies, staffing firms, and B2B service teams balancing client delivery with admin overhead.",
          tasks: [
            "Building cited prospect dossiers and CRM updates before every sales call.",
            "Running first-pass NDA, SOW, and vendor contract checks against your standard playbook."
          ]
        }
      ]
    },

    production: {
      guarantees: [
        {
          tag: "Approval Gates",
          title: "Human-in-the-loop approvals",
          shortSummary: "High-stakes actions always pause for your sign-off.",
          description:
            "Payments, refunds, external emails, and contract changes never fire unsupervised. Approval thresholds are enforced in code—your team stays in command."
        },
        {
          tag: "Traceability",
          title: "Full audit trails",
          shortSummary: "Every read, decision, and action is logged with sources.",
          description:
            "Every document read, rule checked, draft written, and action taken is logged with timestamps and sources. When someone asks why an agent did something, you have the exact record."
        },
        {
          tag: "Security",
          title: "Strict data isolation",
          shortSummary: "Isolated infrastructure; never used to train shared models.",
          description:
            "Your emails, PDFs, and operational records stay isolated in dedicated cloud infrastructure. Your company data is never shared across clients or used to train public models."
        },
        {
          tag: "Accountability",
          title: "Accuracy & cost tracking",
          shortSummary: "Tested on real cases with clear monthly ROI reporting.",
          description:
            "Every agent is benchmarked on real historical examples before launch and monitored continuously after go-live—with transparent reporting on accuracy, hours saved, and run cost."
        }
      ]
    },

    contact: {
      submitLabel: "Book a Workflow Audit",
      successMessage: "Request received. Our engineering team will review your workflow and reply within one business day.",
      errorMessage: "Something went wrong sending your request. Please try again or email us directly."
    },

    samples: {
      triage: {
        name: "Triage",
        noun: "support & inbox workflows",
        lines: [
          { tag: "TICKET #4821", cls: "text-triage", text: '  "I was charged twice this month??"' },
          { tag: "─ classify", cls: "text-triage", text: "   intent=billing/duplicate-charge  priority=high  sentiment=upset" },
          { tag: "─ retrieve", cls: "text-triage", text: '   policy: "Duplicate charges & refunds" (§2) — cited' },
          { tag: "─ draft", cls: "text-triage", text: '      "Hi Maya — you\'re right, order #7731 was charged twice on\n             Jul 3. I\'ve flagged the duplicate for refund (3–5 business\n             days). Here\'s how to check status: …"  [cites Policy §2]' },
          { tag: "─ action", cls: "text-triage", text: "     issue_refund($49) → ", highlight: { cls: "text-amber-400", text: "HIGH-RISK" }, after: " → held for human approval" },
          { tag: "─ status", cls: "text-triage", text: "     ", highlight: { cls: "text-rose-400", text: "ESCALATED" }, after: " → ops queue (reason: refund above auto-approve limit)" },
          { tag: "", cls: "", text: "   response drafted in 41s · every step logged in audit trail" }
        ]
      },
      payable: {
        name: "Payable",
        noun: "invoice & AP workflows",
        lines: [
          { tag: "INVOICE", cls: "text-payable", text: "  acme-supplies_0117.pdf" },
          { tag: "─ extract", cls: "text-payable", text: "    vendor=Acme Supplies  no=INV-0117  total=$2,340.00  conf=0.98" },
          { tag: "─ validate", cls: "text-payable", text: "   line items sum ✓ · PO-88231 match ✓ · vendor on file ✓" },
          { tag: "─ duplicate", cls: "text-payable", text: "  ", highlight: { cls: "text-amber-400", text: "⚠" }, after: " fingerprint matches INV-0117 posted Jun 14 ($2,340.00)" },
          { tag: "─ status", cls: "text-payable", text: "     ", highlight: { cls: "text-rose-400", text: "DUPLICATE — HELD." }, after: "  Nothing posted to ERP/ledger." },
          { tag: "─ audit", cls: "text-payable", text: "      full trail saved: extraction, checks, decision, reviewer" },
          { tag: "", cls: "", text: "   clean invoices post straight through — only exceptions reach you" }
        ]
      },
      prospect: {
        name: "Prospect",
        noun: "lead & account research",
        lines: [
          { tag: "ACCOUNT", cls: "text-prospect", text: "  Dana Reyes — Head of Ops, Brightpath Logistics (brightpath.com)" },
          { tag: "─ research", cls: "text-prospect", text: "   industry=3PL logistics [1] · headcount≈120 [2] ·\n             signal: hiring 3 dispatchers [2] · stack: legacy TMS [3]" },
          { tag: "─ score", cls: "text-prospect", text: "      ICP fit 82/100 → Tier A  (explicit scoring rubric)" },
          { tag: "─ draft", cls: "text-prospect", text: '      "Dana — saw Brightpath is adding dispatch headcount [2].\n             Teams on legacy TMS usually feel routing pain first…"' },
          { tag: "─ status", cls: "text-prospect", text: "     ", highlight: { cls: "text-amber-400", text: "DRAFT PENDING APPROVAL" }, after: " — synced to CRM, nothing sent" },
          { tag: "", cls: "", text: "   [1][2][3] = live citations to the source pages" }
        ]
      },
      followthrough: {
        name: "Follow-Through",
        noun: "meeting & ops coordination",
        lines: [
          { tag: "MEETING", cls: "text-followthrough", text: '  "Weekly operations sync" — 34 min, 5 participants' },
          { tag: "─ actions", cls: "text-followthrough", text: "    ① Sam: update carrier rate sheet — Fri Jul 17 → task OPS-291 created\n             ② Priya: reply to Northwind pricing → ", highlight: { cls: "text-amber-400", text: "EXTERNAL EMAIL" }, after: ",\n               draft held for approval" },
          { tag: "─ memory", cls: "text-followthrough", text: "     ", highlight: { cls: "text-amber-400", text: "⚠" }, after: ' carry-over: "Alice: confirm customs broker SLA" (Jul 5) — STILL OPEN' },
          { tag: "─ digest", cls: "text-followthrough", text: "     summary + 2 new actions + 1 overdue → posted to Slack" },
          { tag: "", cls: "", text: "   nothing committed in a meeting gets quietly dropped" }
        ]
      },
      redline: {
        name: "Redline",
        noun: "contract & NDA review",
        lines: [
          { tag: "CONTRACT", cls: "text-redline", text: "  vendor-msa_draft3.docx — 41 clauses vs your playbook" },
          { tag: "─ CRITICAL", cls: "text-rose-400", text: '   §9 Indemnification — uncapped. Violates rule LIA-2\n             ("liability capped at 12 months of fees")  [cites §9 + LIA-2]\n             suggested edit: "…liability shall not exceed fees paid in\n             the twelve (12) months preceding the claim." (SUGGESTION)' },
          { tag: "─ HIGH", cls: "text-amber-400", text: "       §14 auto-renewal, 12-mo term, 90-day notice → rule REN-1" },
          { tag: "─ INFO", cls: "text-slate-400", text: "       governing law: Delaware ✓ matches playbook" },
          { tag: "─ status", cls: "text-redline", text: "     REPORT → HUMAN REVIEW. Review assist, not legal advice." },
          { tag: "", cls: "", text: "   every finding cites the exact clause and playbook rule" }
        ]
      }
    }
  };
})(window);
