export const LANDING_DATA = {
  hero: {
    announcement: "⚡ Flashh AI 2.0 is Live — Instant Conversational Automations",
    title: "Turn your words into live automations",
    titleHighlight: "in seconds.",
    subtitle: "Describe your goal in plain English. Flashh builds, tests, and deploys production-grade workflows across 500+ tools—without writing boilerplate or complex logic trees.",
    metrics: [
      { label: "Tasks automated daily", value: "10M+" },
      { label: "Execution reliability", value: "99.99%" },
      { label: "Time-to-deploy reduction", value: "10x" },
      { label: "Average setup time", value: "< 90s" }
    ]
  },
  demoPresets: [
    {
      id: "crm-sync",
      category: "Sales & Revenue",
      prompt: "When a new lead fills out Typeform, enrich it with Clearbit, add to HubSpot, and notify #sales in Slack with revenue potential.",
      apps: ["Typeform", "Clearbit", "HubSpot", "Slack"],
      nodes: [
        { id: 1, title: "Trigger: Typeform Submission", status: "Triggered", icon: "form", detail: "Form 'Enterprise Contact' received (acme.corp)" },
        { id: 2, title: "Enrichment: Clearbit AI", status: "Enriched", icon: "sparkles", detail: "Found 250+ employees, Series B, $15M ARR" },
        { id: 3, title: "CRM Sync: HubSpot Deals", status: "Created", icon: "database", detail: "Deal 'Acme Corp - $45k' staged in Pipeline" },
        { id: 4, title: "Notification: Slack Alert", status: "Sent", icon: "message-square", detail: "Posted high-priority badge to #sales-inbound" }
      ],
      outputSample: `{
  "status": "success",
  "execution_time": "382ms",
  "lead_id": "lead_98912x",
  "deal_value": "$45,000",
  "routing": "Tier-1 Enterprise Rep assigned"
}`
    },
    {
      id: "customer-support",
      category: "Customer Experience",
      prompt: "Analyze incoming Zendesk tickets with AI sentiment, auto-draft high-priority refund responses in Gmail, and create Jira bug if critical.",
      apps: ["Zendesk", "Flashh AI", "Gmail", "Jira"],
      nodes: [
        { id: 1, title: "Trigger: Zendesk Ticket #4920", status: "Triggered", icon: "inbox", detail: "Subject: 'Billing error in invoice July'" },
        { id: 2, title: "AI Analysis: Sentiment & Intent", status: "Processed", icon: "brain", detail: "Urgency: High (0.94), Sentiment: Frustrated" },
        { id: 3, title: "Action: Gmail Auto-Draft", status: "Drafted", icon: "mail", detail: "Personalized credit resolution draft generated" },
        { id: 4, title: "Action: Jira Ticket Created", status: "Created", icon: "check-circle", detail: "BUG-882: Stripe webhook mismatch tagged" }
      ],
      outputSample: `{
  "status": "success",
  "ticket_priority": "P1-CRITICAL",
  "draft_id": "draft_msg_8819",
  "jira_issue": "BUG-882"
}`
    },
    {
      id: "devops-incident",
      category: "DevOps & SRE",
      prompt: "When Datadog triggers a P1 alert, summarize stack trace with GPT-4, create a Linear incident issue, and page on-call via PagerDuty.",
      apps: ["Datadog", "OpenAI", "Linear", "PagerDuty"],
      nodes: [
        { id: 1, title: "Trigger: Datadog Webhook", status: "Triggered", icon: "alert-triangle", detail: "HTTP 500 error spike > 5% on checkout-api" },
        { id: 2, title: "AI Diagnostic: Stack Summarizer", status: "Diagnosed", icon: "cpu", detail: "Root cause: Connection pool exhaustion (db_cluster_prod)" },
        { id: 3, title: "Linear: Incident Board", status: "Logged", icon: "layers", detail: "ENG-1402 'Checkout DB Pool Timeout' assigned" },
        { id: 4, title: "PagerDuty: On-Call Page", status: "Dispatched", icon: "bell", detail: "Primary engineer alerted with 1-click runbook link" }
      ],
      outputSample: `{
  "incident_id": "INC-991",
  "status": "mitigating",
  "runbook": "scale_db_pool_v2.sh",
  "on_call": "sarah.eng@company.com"
}`
    }
  ],
  logos: [
    { name: "Vercel", label: "VERCEL" },
    { name: "Linear", label: "LINEAR" },
    { name: "Stripe", label: "STRIPE" },
    { name: "Supabase", label: "SUPABASE" },
    { name: "Notion", label: "NOTION" },
    { name: "Retool", label: "RETOOL" }
  ],
  features: [
    {
      id: "chat-orchestration",
      title: "Conversational Architecture",
      desc: "Speak naturally. Flashh maps your words into branching logic, conditional loops, error recovery steps, and authentication chains instantly.",
      badge: "Zero-Boilerplate",
      icon: "message-square"
    },
    {
      id: "app-ecosystem",
      title: "500+ Built-in Connectors",
      desc: "Native OAuth2 and API key authentication with tools you already use—Slack, Gmail, GitHub, Jira, Salesforce, Stripe, AWS, and more.",
      badge: "Zero-Config OAuth",
      icon: "boxes"
    },
    {
      id: "human-in-the-loop",
      title: "Autonomous Guardrails",
      desc: "Set approval thresholds. Sensitive steps like bank transfers, mass emails, or prod deployments pause and ask you in Slack or Telegram.",
      badge: "Enterprise Safe",
      icon: "shield-check"
    },
    {
      id: "self-healing",
      title: "Self-Healing Workflows",
      desc: "If an API endpoint changes, payloads shift, or rate limits hit, Flashh dynamically adapts payloads and auto-recovers without crashing.",
      badge: "99.99% Reliability",
      icon: "refresh-cw"
    },
    {
      id: "code-export",
      title: "Instant Code & API Export",
      desc: "Not a black box. Export any conversational workflow directly to clean Node.js, Python, cURL scripts, or deploy as a serverless webhook.",
      badge: "Developer Friendly",
      icon: "code"
    },
    {
      id: "realtime-observability",
      title: "Real-time Telemetry & Logs",
      desc: "Inspect every variable, API payload, execution timestamp, and AI reasoning trace with sub-millisecond fidelity.",
      badge: "Deep Visibility",
      icon: "activity"
    }
  ],
  audienceTabs: {
    nonTech: {
      title: "For Creators, Marketers & Ops Leads",
      tagline: "Build enterprise-grade automations without knowing Python, APIs, or JSON schemas.",
      points: [
        { title: "No coding needed ever", desc: "Just describe what you want done in plain conversational sentences." },
        { title: "Visual flow canvas", desc: "See your whole automation mapped out cleanly like a story diagram." },
        { title: "Pre-built templates", desc: "Kickstart workflows with 200+ ready-to-clone recipes for sales, marketing, and HR." },
        { title: "Human approvals", desc: "Get pinged on your phone whenever an automation is about to perform an important action." }
      ],
      quote: "Flashh allowed our 3-person marketing team to automate lead enrichment and customer routing that previously required two full-time software engineers.",
      author: "Elena Rostova",
      role: "VP of Growth, HyperScale"
    },
    tech: {
      title: "For Developers, Engineers & Architects",
      tagline: "Speed up pipeline building by 10x while maintaining full code-level control and extensibility.",
      points: [
        { title: "Custom JS/Python sandboxes", desc: "Inject raw custom code blocks anywhere in the execution graph." },
        { title: "Git & CI/CD sync", desc: "Version control workflows as YAML/JSON configs directly in GitHub or GitLab." },
        { title: "Serverless webhooks & Cron", desc: "Trigger flows via authenticated REST endpoints, GraphQL queries, or schedule crons." },
        { title: "Custom API & OpenAPI import", desc: "Drop your private Swagger/OpenAPI spec to instantly turn internal APIs into conversational tools." }
      ],
      quote: "Instead of writing boilerplate glue code for the 50th time, I just prompt Flashh, review the generated DAG, and deploy it as a serverless endpoint.",
      author: "Marcus Chen",
      role: "Principal Infrastructure Architect, ScaleFlow"
    }
  ],
  howItWorks: [
    {
      step: "01",
      title: "Describe your goal in conversation",
      desc: "Tell Flashh what you want: 'When an invoice is paid in Stripe, create an onboarding folder in Google Drive and send a welcome email.'",
      icon: "mic"
    },
    {
      step: "02",
      title: "Flashh generates and tests the logic",
      desc: "Our AI engine maps app connectors, builds data transformations, generates guardrails, and simulates test payloads automatically.",
      icon: "cpu"
    },
    {
      step: "03",
      title: "Deploy live with one click",
      desc: "Activate your flow on our globally distributed edge network. Monitor runs live with sub-second execution speeds.",
      icon: "rocket"
    }
  ],
  testimonials: [
    {
      content: "Flashh AI transformed our entire operations workflow. We automated customer onboarding, invoicing reconciliation, and Slack digests in an afternoon.",
      author: "Sarah Jenkins",
      role: "Head of Operations",
      company: "Aura Health",
      metric: "Saved 24 hrs/week"
    },
    {
      content: "As an engineering lead, I was skeptical of 'no-code'. But Flashh lets us inspect payloads, write custom TypeScript nodes, and export clean code. It's brilliant.",
      author: "David Kim",
      role: "Staff Engineer",
      company: "DataVibe",
      metric: "10x Faster Dev Speed"
    },
    {
      content: "The conversational prompt interface is so natural. My non-technical account managers build their own CRM automations without filing Jira tickets.",
      author: "Amara Okonjo",
      role: "VP Customer Success",
      company: "MetricHub",
      metric: "0 Engineering Tickets"
    }
  ],
  pricing: [
    {
      name: "Starter",
      badge: "Free Forever",
      priceMonthly: 0,
      priceAnnual: 0,
      desc: "Ideal for solo builders and freelancers automating personal tasks.",
      features: [
        "1,000 tasks / month",
        "Up to 5 active workflows",
        "Standard execution speed",
        "50+ community app connectors",
        "Community support & Discord"
      ],
      cta: "Start Free",
      highlight: false
    },
    {
      name: "Pro",
      badge: "Most Popular",
      priceMonthly: 29,
      priceAnnual: 24,
      desc: "For power creators, operators, and growing startups scaling automations.",
      features: [
        "50,000 tasks / month",
        "Unlimited active workflows",
        "Sub-second edge execution",
        "500+ full app ecosystem",
        "Human-in-the-loop approvals",
        "Custom Python / JS nodes",
        "Priority email & chat support"
      ],
      cta: "Claim 14-Day Free Trial",
      highlight: true
    },
    {
      name: "Enterprise",
      badge: "Dedicated Power",
      priceMonthly: 99,
      priceAnnual: 79,
      desc: "For organizations requiring custom connectors, SSO, and strict SLAs.",
      features: [
        "Unlimited custom tasks",
        "Dedicated edge infrastructure",
        "Private VPC & On-prem deployment",
        "Custom OpenAPI connector builder",
        "SOC2 Type II & HIPAA compliance",
        "99.99% SLA guarantee",
        "Dedicated Solutions Engineer"
      ],
      cta: "Contact Enterprise Sales",
      highlight: false
    }
  ],
  faqs: [
    {
      q: "How does Flashh AI build workflows from simple text?",
      a: "Flashh combines specialized LLMs trained on API protocols, OpenAPI specs, and workflow graphs. When you type an instruction, Flashh deconstructs your prompt into triggers, transformations, conditions, and actions, then connects them to verified API endpoints automatically."
    },
    {
      q: "Do I need programming knowledge to use Flashh?",
      a: "Not at all. Non-technical users can create complex multi-step automations purely through natural conversational instructions. If you are an engineer, you can unlock code nodes, OpenAPI imports, and Git sync whenever you want."
    },
    {
      q: "How secure is my data and third-party credentials?",
      a: "We utilize banking-grade AES-256 encryption for all stored credentials and OAuth tokens. Flashh executes workflows in isolated sandboxes and is fully SOC2 Type II compliant with zero data retention for training models."
    },
    {
      q: "What happens if an API in my workflow fails or changes?",
      a: "Flashh features built-in self-healing. It detects schema mismatches, applies exponential backoff on rate limits, and uses autonomous fallbacks so your business logic remains uninterrupted."
    },
    {
      q: "Can I export my automations as code?",
      a: "Yes! You are never locked in. Every workflow can be exported with one click as production-ready Node.js, Python, or standard Docker containers."
    }
  ]
};
