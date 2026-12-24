/* Larkmoor Console prototype: the starting data.
   The same people, numbers and story as the pattern clips. The app copies this into its own state,
   keeps changes in this browser, and "Reset demo data" brings this back. */
window.SEED = {
  today: "Sun 22 Nov 2026",
  me: { name: "Lavanya Sienna", initials: "LS", titles: { admin: "Harbormaster", member: "Apprentice harbormaster" } },
  role: "admin",

  /* ---------- People ---------- */
  people: [
    { id: "tobin", name: "Tobin Marrowby", initials: "TM", title: "Pilot", team: "Copper Wing", license: "Console + AI", by: "Gale Wing (group)", last: "Today", status: "active", groups: ["Gale Wing"] },
    { id: "thea", name: "Thea Farrow", initials: "TF", title: "Storm Ops lead", team: "Storm Ops", license: "Console + AI", by: "Individual", last: "Today", status: "active", groups: ["Storm Ops"] },
    { id: "hollis", name: "Hollis Kinloch", initials: "HK", title: "Pilot", team: "Fleet", license: "Console", by: "Fleet (group)", last: "Yesterday", status: "active", groups: ["Fleet", "Gale Wing"] },
    { id: "cal", name: "Cal Alder", initials: "CA", title: "Patrol lead", team: "Fleet", license: "Console", by: "Fleet (group)", last: "3 days ago", status: "active", groups: ["Fleet"] },
    { id: "dario", name: "Dario Quenby", initials: "DQ", title: "Inspector", team: "First Light", license: "Console", by: "Individual", last: "Today", status: "active", groups: ["Intelligence"] },
    { id: "isra", name: "Isra Fenwillow", initials: "IF", title: "Scout", team: "First Light", license: "Console", by: "Individual", last: "Today", status: "active", groups: ["Intelligence"] },
    { id: "vastwell", name: "Capt. Orrin Vastwell", initials: "OV", title: "Command", team: "Command", license: "Console + AI", by: "Individual", last: "Today", status: "active", groups: ["Security admins"] },
    { id: "thrum", name: "Odalys Thrum", initials: "OT", title: "Finance", team: "Council liaison", license: "Console", by: "Individual", last: "Today", status: "active", groups: [] },
    { id: "pell", name: "Jasper Pell", initials: "JP", title: "Pilot", team: "Copper Wing", license: "Console", by: "Individual", last: "120 days ago", status: "active", groups: ["Gale Wing"], inactive: true },
    { id: "dane", name: "Dane Rallis", initials: "DR", title: "Rigger", team: "Gale Wing", license: "Console", by: "Individual", last: "92 days ago", status: "active", groups: ["Gale Wing"], inactive: true },
    { id: "tyrus", name: "Tyrus Calder", initials: "TC", title: "Pilot", team: "Gale Wing", license: "Console", by: "Gale Wing (group)", last: "88 days ago", status: "active", groups: ["Gale Wing"], inactive: true },
    { id: "zane", name: "Zane Sorrell", initials: "ZS", title: "Pilot", team: "Fleet", license: "Console", by: "Fleet (group)", last: "61 days ago", status: "active", groups: ["Fleet"], locked: true, inactive: true },
    { id: "wil", name: "Wil Jarrow", initials: "WJ", title: "Rigger", team: "Fleet", license: "Console + AI", by: "Fleet (group)", last: "Today", status: "active", groups: ["Fleet", "Storm Ops"] },
    { id: "brock", name: "Brock Dellow", initials: "BD", title: "Security officer", team: "Fleet", license: "Console", by: "Fleet (group)", last: "30 days ago", status: "deactivated", groups: ["Fleet"] },
    { id: "jess", name: "Jess Gilmoor", initials: "JG", title: "Pilot", team: "Fleet", license: "Console", by: "Fleet (group)", last: "2 days ago", status: "active", groups: ["Fleet"] },
    { id: "vern", name: "Vern Foxley", initials: "VF", title: "Mechanic", team: "Fleet", license: "Console", by: "Fleet (group)", last: "Today", status: "active", groups: ["Fleet", "Hangar 3"] },
    { id: "bastian", name: "Bastian Dunmere", initials: "BD", title: "Pilot", team: "Copper Wing", license: "Console", by: "Gale Wing (group)", last: "74 days ago", status: "deactivated", groups: ["Gale Wing"], manager: "Capt. Orrin Vastwell",
      offboarding: { deactivated: true, signedOut: true, transferred: false, groupsRemoved: false } }
  ],
  groups: [
    { id: "gale-wing", name: "Gale Wing", desc: "Airship pilots", members: 12, owner: "Tobin Marrowby", license: "Console + AI" },
    { id: "frostmere", name: "Frostmere Evacuation", desc: "Evacuation crews, Nov 2026", members: 64, owner: "Capt. Reddick", license: "Console" },
    { id: "fleet", name: "Fleet", desc: "Transports and escorts", members: 82, owner: "Capt. Reddick", license: "Console" },
    { id: "shield", name: "Storm Ops", desc: "Storm wall crew", members: 19, owner: "Thea Farrow", license: "Console" },
    { id: "intel", name: "Intelligence", desc: "Analysts and scouts", members: 41, owner: "Capt. Maddox", license: "Console" },
    { id: "secadmins", name: "Security admins", desc: "Audit and access reviews", members: 6, owner: "Lavanya Sienna", license: "Console + AI" }
  ],
  roles: [
    { id: "content-admin", name: "Content admin", desc: "Manage content, tags and sharing", members: 8, perms: 24, scope: "Larkmoor / Operations" },
    { id: "security-admin", name: "Security admin", desc: "Audit, alerts and access reviews", members: 6, perms: 31, scope: "Whole org" },
    { id: "billing-viewer", name: "Billing viewer", desc: "See plan and invoices", members: 2, perms: 4, scope: "Billing" },
    { id: "viewer", name: "Viewer", desc: "Read-only access", members: 140, perms: 6, scope: "Whole org" }
  ],
  // what depends on a role, shown before it is deleted (Cascading impact)
  roleDeps: { "content-admin": { sets: ["Ops review", "Content audit"], integration: "Windwire sync" } },
  invite: { file: "first-light-pilot.csv", count: 38, group: "First Light pilot", outside: 2, domain: "firstlight.example" },

  /* ---------- Access ---------- */
  requests: [
    { id: "suri", who: "Suri Kestrane", initials: "SK", title: "Commander", what: "Windwire relay keys", level: "Editor · 30 days", why: "Rotate keys after the Port Maren breach", waiting: "2d 4h", note: "Escalates in 3h", risk: "High", status: "pending" },
    { id: "tobin-logs", who: "Tobin Marrowby", initials: "TM", title: "Pilot, Copper Wing", what: "Airship flight logs", level: "Viewer · 7 days", why: "Debrief prep, Emberwick run", waiting: "1d 6h", risk: "Low", status: "pending" },
    { id: "bastian-logs", who: "Bastian Dunmere", initials: "BD", title: "Pilot, Copper Wing", what: "Airship flight logs", level: "Viewer · 7 days", why: "Same debrief, flying as Tobin's wingman", waiting: "1d 5h", risk: "Low", status: "pending" },
    { id: "dario-man", who: "Dario Quenby", initials: "DQ", title: "Inspector", what: "Emberwick manifests", level: "Viewer · 7 days", why: "Trace crates missing from the last supply run", waiting: "20h", risk: "Low", status: "pending" },
    { id: "bowen", who: "Bowen Rusk", initials: "BR", title: "Cargo pilot · contractor", what: "Storm wall telemetry", level: "Editor · 1 day", why: "Recalibrate the coolant sensor readings", waiting: "6h", risk: "High", status: "pending", detail: true },
    { id: "isra-plans", who: "Isra Fenwillow", initials: "IF", title: "Scout", what: "Storm Engine blueprints · archive", level: "Viewer · 7 days", why: "Cross-check the valve data", waiting: "2h", risk: "High", status: "pending" }
  ],
  grants: [
    { id: "g1", what: "Airship flight logs", level: "Editor", by: "Copper Wing", ends: null, endsLabel: "No end date" },
    { id: "g2", what: "Storm Engine blueprints · archive", level: "Viewer", by: "Capt. Vastwell", ends: "Today, 18:00", inLabel: "in 30 min", soon: true, extendable: true },
    { id: "g3", what: "Storm wall telemetry", level: "Viewer", by: "Harbor Engineering", ends: "Fri 27 Nov, 09:00", inLabel: "in 5 days", extendable: true },
    { id: "g4", what: "Emberwick manifests", level: "Viewer", by: "Logistics", ends: "Mon 1 Dec, 12:00", inLabel: "in 9 days", extendable: true }
  ],
  myRequests: [],
  review: {
    name: "Q4 access review · Lantern Office archives", due: "Fri 5 Dec", done: 38, total: 52,
    items: [
      { id: "r1", who: "Bastian Dunmere", initials: "BD", team: "Moved to Slate Wing", what: "Storm Engine blueprints", level: "Read and download", last: "142 days ago", why: "Not used in 90 days", suggest: "remove", decision: null },
      { id: "r2", who: "Jasper Pell", initials: "JP", team: "Copper Wing", what: "Hangar 3 schedules", level: "Add and change files", last: "210 days ago", why: "Not used in 90 days", suggest: "remove", decision: null },
      { id: "r3", who: "Bramble-6", initials: "B6", team: "First Light", what: "Windwire relay keys", level: "Add and change files", last: "3 days ago", why: "Unusual: 1 of 8 on First Light has this", suggest: "keep", decision: null }
    ]
  },

  /* ---------- Settings › Organization ---------- */
  org: { name: "Larkmoor", domain: "larkmoor.example", tz: "Frostmere Standard (UTC−5)", owner: "Lavanya Sienna", plan: "Enterprise · 412 seats", region: "Outer Isles · Frostmere",
    publicLinks: 38, linksReset: null, sandbox: { name: "Larkmoor Sandbox", files: "1,204", integrations: 3, users: 18, state: "live" } },

  /* ---------- Content ---------- */
  files: [
    { id: "stormengine", name: "Storm Engine blueprints.pdf", type: "PDF", owner: "Isra Fenwillow", ownerSub: "Lantern Office", sharing: "Restricted", last: "2 days ago", size: "48 MB", tags: ["Restricted"] },
    { id: "layout", name: "Larkmoor layout.dwg", type: "DWG", owner: "Harbor Engineering", ownerSub: "Team", sharing: "Internal", last: "5 hours ago", size: "212 MB", tags: [] },
    { id: "poster", name: "Recruitment poster.png", type: "PNG", owner: "Odalys Thrum", ownerSub: "Council liaison", sharing: "Public link", last: "3 hours ago", size: "6 MB", tags: [] },
    { id: "patrol", name: "Frostmere patrol routes.xlsx", type: "XLS", owner: "Bastian Dunmere", ownerSub: "Deactivated", deact: true, sharing: "Public link", last: "41 days ago", size: "1 MB", label: "Confidential", tags: ["Frostmere", "Patrol"] },
    { id: "supply", name: "Supply run notes.md", type: "MD", owner: "Dario Quenby", ownerSub: "Intelligence", sharing: "Specific people", last: "Yesterday", size: "24 KB", tags: [] },
    { id: "valve", name: "Valve test briefing.mp4", type: "MP4", owner: "Capt. Vastwell", ownerSub: "Command", sharing: "Internal", last: "4 days ago", size: "1.2 GB", tags: [] },
    { id: "roster", name: "Copper Wing roster.pdf", type: "PDF", owner: "Jasper Pell", ownerSub: "Deactivated", deact: true, sharing: "Public link", last: "63 days ago", size: "2 MB", tags: [] },
    { id: "evac", name: "Frostmere evacuation plan.docx", type: "DOC", owner: "Capt. Reddick", ownerSub: "Command", sharing: "Internal", last: "Today", size: "48 KB", label: "Internal", tags: ["Frostmere", "Operations"], versions: true }
  ],
  versions: [
    { n: 12, note: "Replaced 42 pages with an empty template", who: "Windwire sync bot", initials: "SB", when: "Today 09:14", pages: 1 },
    { n: 11, note: "Added Frostmere evacuation routes", who: "Capt. Reddick", initials: "CR", when: "Yesterday 18:02", pages: 43 },
    { n: 10, note: "Updated storm gate schedule", who: "Thea Farrow", initials: "TF", when: "19 Nov, 11:40", pages: 41 },
    { n: 9, note: "Added transport loading order", who: "Capt. Reddick", initials: "CR", when: "18 Nov, 16:05", pages: 38 },
    { n: 8, note: "First draft", who: "Capt. Reddick", initials: "CR", when: "17 Nov, 09:30", pages: 22 }
  ],
  sharing: { mode: "anyone", domains: ["freeisles.example", "coralbay.example", "frostmere-relief.example"], moreDomains: 12, expire: true, password: true, newLinks: "People in Larkmoor", publicLinks: 38, partnerShares: 412 },
  tags: [
    { id: "frostmere", name: "Frostmere", color: "#3b82f6", uses: 1240, last: "Today" },
    { id: "frostmere2", name: "frostmere", color: "#3b82f6", uses: 86, last: "Yesterday" },
    { id: "frostmere3", name: "Frostmere ", color: "#3b82f6", uses: 12, last: "19 Nov", trailing: true },
    { id: "fernhollow", name: "Fernhollow", color: "#16a34a", uses: 430, last: "18 Nov" },
    { id: "emberwick", name: "Emberwick Isle", color: "#f59e0b", uses: 310, last: "12 Nov" },
    { id: "oldops", name: "old-ops", color: "#a3a3a3", uses: 0, last: "2 Mar" }
  ],

  /* ---------- AI ---------- */
  features: [
    { id: "search", name: "Windwire search assist", what: "Suggests answers from the Windwire archives as you search.", status: "On for 4 groups", who: "96 people", adoption: "62% active", groups: ["First Light", "Copper Wing", "Harbor Engineering", "Intelligence"] },
    { id: "brief", name: "Briefing summaries", what: "Sums up long mission briefings in five points. Uses only briefings the person can already open.", status: "Pilot · 1 group", who: "First Light · 8 people", adoption: "7 of 8 using", groups: ["First Light"] },
    { id: "translate", name: "Protocol translation", what: "Translates messages between languages and cog dialects.", status: "Off", who: "No one", adoption: "—", groups: [] },
    { id: "cog", name: "Cog summaries", what: "Writes a short summary of each cog's mission log.", status: "Off", who: "Arrives 2 Dec", adoption: "—", groups: [], isNew: true }
  ],
  aiData: { retention: "30", labels: ["Top secret", "Medical", "Personnel files"], regions: [["Inner Isles", "Highspire"], ["Outer Isles", "Emberwick"]] },
  models: { mode: "approved", region: "Outer Isles", list: [
    { id: "astro", name: "Clockwork Fast", ver: "rv-2026.3", desc: "Quick answers and short summaries", provider: "Kettle AI", powers: "Briefing titles", speed: "Fast", quality: "Good", cost: "$", where: "Emberwick", on: true },
    { id: "arch", name: "Archivist Large", ver: "v4.2", desc: "Careful, longer answers for briefings", provider: "Kettle AI", powers: "Briefing summaries", speed: "Slower", quality: "Best", cost: "$$$", where: "Emberwick", on: true },
    { id: "holo", name: "Almanac Open", ver: "h-7b", desc: "Fast, low-cost search answers", provider: "Outer Isles Labs", powers: "Windwire search assist", speed: "Fast", quality: "Good", cost: "$", where: "Middle Isles", outside: true, on: true }
  ] },
  usage: { used: 4120, budget: 6000, forecast: 5900, requests: 18400, saved: 310, groups: [
    { id: "firstlight", name: "First Light", cc: "CC-114", req: 7900, credits: 1980, budget: 2000, spike: "3× usual on 20 Nov" },
    { id: "red", name: "Copper Wing", cc: "CC-108", req: 5200, credits: 1040, budget: 1500 },
    { id: "eng", name: "Harbor Engineering", cc: "CC-201", req: 3100, credits: 720, budget: 1500 },
    { id: "log", name: "Logistics", cc: "CC-305", req: 2200, credits: 380, budget: 1000 }
  ] },
  safety: { strength: "standard", topics: ["Liftdrive schematics", "Harbor coordinates", "Fleet movements"], resolved: 23, reports: [
    { id: "s1", kind: "Blocked by mistake", text: "Asked for the supply drop's coordinates on Frostmere. It was blocked.", who: "Tobin Marrowby", when: "21 Nov", feature: "Windwire search assist", matched: "Harbor coordinates", open: true },
    { id: "s2", kind: "Wrong facts", text: "Summary said the valve test was on Fernhollow.", who: "Bastian Dunmere", when: "20 Nov", feature: "Briefing summaries", open: true },
    { id: "s3", kind: "Wrong facts", text: "Listed the wrong hangar for Brass Wing.", who: "Hollis Kinloch", when: "19 Nov", feature: "Windwire search assist", open: true },
    { id: "s4", kind: "Tone", text: "The answer was curt with a new recruit.", who: "Cal Alder", when: "18 Nov", feature: "Windwire search assist", open: true }
  ] },

  /* ---------- Compliance ---------- */
  events: [
    { id: "ai1", kind: "ai", time: "09:43:10", date: "Nov 22", actor: "Tobin Marrowby", type: "via Windwire Assistant", via: true, text: "The AI rerouted Bright Finch to the Port Maren route", code: "fleet_tracker.reroute_ship · write · approved by Tobin", target: "Bright Finch · Fleet Tracker", ok: true },
    { id: "ai2", kind: "ai", time: "09:41:52", date: "Nov 22", actor: "Tobin Marrowby", type: "via Windwire Assistant", via: true, text: "The AI found 3 ships on the Frostmere route", code: "fleet_tracker.search_ships · read", target: "Fleet Tracker", ok: true },
    { id: "ai3", kind: "ai", time: "09:38:04", date: "Nov 22", actor: "fleet-svc", type: "Shared account", text: "The Ops agent updated Linnet’s manifest · no person attached", code: "fleet_tracker.update_manifest · write", target: "Linnet · Fleet Tracker", ok: true },
    { id: "ai4", kind: "ai", time: "09:35:40", date: "Nov 22", actor: "Bastian Dunmere", type: "via Windwire Assistant", via: true, text: "The AI tried to cancel shipment 4471", code: "fleet_tracker.cancel_shipment · delete", target: "Shipment 4471", ok: false, reason: "blocked by admin" },
    { id: "ai5", kind: "ai", time: "09:20:13", date: "Nov 22", actor: "Lavanya Sienna", type: "Admin", text: "Lavanya Sienna set Hold shipment to Needs approval", code: "connector.tool.update", target: "Fleet Tracker · connector", ok: true },
    { id: "ai6", kind: "ai", time: "08:57:31", date: "Nov 22", actor: "Thea Farrow", type: "via Cog Code", via: true, text: "The AI read 4 pages in Supply Depot", code: "supply_depot.read_page · read", target: "Supply Depot", ok: true },
    { id: "e1", time: "09:42:10", date: "Nov 22", actor: "Thea Farrow", type: "Admin", text: "Thea Farrow removed Cal Alder from Storm Ops", code: "group.member.remove", target: "Storm Ops · group", ok: true },
    { id: "e2", time: "09:40:55", ms: ".312", date: "Nov 22", actor: "archive-sync", type: "API key", text: "archive-sync tried to download Storm Engine blueprints.pdf", code: "file.download", target: "Storm Engine blueprints · archive", ok: false, reason: "no access",
      ctx: { ip: "10.4.22.8", where: "Outer Isles relay · new for this key", ua: "archive-sync/2.3 python-requests", session: "ses_41c9e2 · started 08:58:30", req: "req_7f3a90b1 · also in Storage service" }, why: "Blocked because the key's scopes don't include Storm Engine blueprints · archive." },
    { id: "e3", time: "09:40:51", date: "Nov 22", actor: "archive-sync", type: "API key", text: "archive-sync tried to download Storm Engine blueprints.pdf", code: "file.download", target: "Storm Engine blueprints · archive", ok: false, reason: "no access" },
    { id: "e4", time: "09:40:48", date: "Nov 22", actor: "archive-sync", type: "API key", text: "archive-sync tried to open Storm Engine blueprints · archive", code: "folder.open", target: "Storm Engine blueprints · archive", ok: false, reason: "no access" },
    { id: "e5", time: "09:31:02", date: "Nov 22", actor: "Retention rule", type: "Automation", text: "Retention rule deleted 212 expired files", code: "retention.purge", target: "Trash", ok: true },
    { id: "e6", time: "09:14:00", date: "Nov 22", actor: "Windwire sync bot", type: "System", text: "Windwire sync bot updated Frostmere evacuation plan.docx", code: "file.version.create", target: "Frostmere evacuation plan.docx", ok: true },
    { id: "e7", time: "08:58:30", date: "Nov 22", actor: "archive-sync", type: "API key", text: "archive-sync signed in from a new IP address", code: "auth.token.use", target: "10.4.22.8", ok: true },
    { id: "e8", time: "17:20:04", ms: ".880", date: "Nov 21", actor: "Thea Farrow", type: "Admin", text: "Thea Farrow changed archive-sync's API key settings", code: "apikey.update", target: "archive-sync · API key", ok: true,
      changes: [["Allowed IPs", "Larkmoor network", "Any IP address", "Changed"], ["Expires", "31 Dec 2026", "Never", "Changed"], ["Secret", null, "Rotated · value not shown", "Rotated"]],
      ctx: { ip: "10.0.1.14 · Larkmoor", ua: "Console · Chrome 131", req: "req_2b81c4de" } },
    { id: "e9", time: "22:14:03", date: "Nov 20", actor: "archive-sync", type: "API key", text: "archive-sync tried to open Storm Engine blueprints · archive", code: "folder.open", target: "Storm Engine blueprints · archive", ok: false, reason: "no access", old: 2 },
    { id: "e10", time: "03:02:41", date: "Nov 18", actor: "archive-sync", type: "API key", text: "archive-sync tried to download Skyglass shipments.xlsx", code: "file.download", target: "Skyglass logistics", ok: false, reason: "no access", old: 4 },
    { id: "e11", time: "11:20:09", date: "Nov 17", actor: "archive-sync", type: "API key", text: "archive-sync tried to export the member list", code: "people.export", target: "People", ok: false, reason: "no access", old: 5 }
  ],
  views: [],
  streams: [
    { id: "splunk", name: "Security SIEM", dest: "Splunk", what: "all events", state: "healthy", last: "4 seconds ago", rate: "1.2M events an hour" },
    { id: "s3", name: "Archive bucket", dest: "Amazon S3", what: "failed and admin events only", state: "delayed", delay: 14, buffered: 38210, since: "09:26 PT", bucket: "larkmoor-audit" }
  ],
  alerts: [
    { id: "a1", name: "Admin role granted", builtin: true, when: "Any admin role grant", to: "Email · #sec-alerts", week: 2 },
    { id: "a2", name: "Mass deletion", builtin: true, when: "500+ files deleted in 10 min", to: "PagerDuty", week: 0 },
    { id: "a3", name: "New sign-in location", builtin: true, when: "Any new location", to: "Email", week: 41, muted: "Muted until 26 Nov · by Thea Farrow, 19 Nov: VPN rollout" }
  ],
  alertHistory: [
    { when: "Nov 21 · 17:20 PT", name: "Admin role granted", text: "Thea Farrow gave Cal Alder the Content admin role.", sent: "Sent to email, #sec-alerts" }
  ],
  policies: [
    { id: "frostmere-ops", name: "Frostmere operations · restricted", owner: "Odalys Thrum", applies: "Larkmoor / Operations", template: "Restricted data handling v3", review: "Every 90 days" },
    { id: "contractor", name: "Contractor access", owner: "Thea Farrow", applies: "Contractors group", template: "Contractor access v2", review: "Every 60 days" },
    { id: "hold", name: "Legal hold · Thornquay inquiry", owner: "Capt. Maddox", applies: "4 people, 2 folders", template: "Legal hold v1", review: "Until released" }
  ],
  templates: [
    { id: "restricted", name: "Restricted data handling", desc: "Restricted label, internal sharing only, 7-year retention.", owner: "Odalys Thrum", initials: "OT", v: 3, required: "Required for Restricted folders",
      sets: [["Classification", "Restricted"], ["Sharing", "Internal only"], ["External links", "Off"], ["Retention", "7 years"]], review: 90 },
    { id: "contractor", name: "Contractor access", desc: "Time-bound access, no downloads, 60-day review.", owner: "Thea Farrow", initials: "TF", v: 2,
      sets: [["Access", "Time-bound, 30 days max"], ["Downloads", "Off"], ["Sharing", "Internal only"]], review: 60 },
    { id: "hold", name: "Legal hold", desc: "Preserves content and blocks deletion until released.", owner: "Capt. Maddox", initials: "CM", v: 1,
      sets: [["Deletion", "Blocked"], ["Retention", "Until released"], ["Notice", "Custodians are told"]], review: 0 }
  ],
  builtinTemplates: ["Data retention, 7 years", "Public sharing off", "Guest access", "Device sign-in", "Export controls", "Two-person delete"],

  /* ---------- Billing ---------- */
  plan: { name: "Free Isles Business", perSeat: 18, renews: "1 March 2027", cancelBy: "1 February 2027", period: "1 March 2026 – 28 February 2027", seats: 250, ai: { used: 64, of: 80 }, daysLeft: 99, card: { brand: "Visa", last4: "4417", exp: "12/26" } },
  deps: [["Operations", 99], ["Fleet", 82], ["Intelligence", 41], ["Engineering", 24]],
  invoices: [
    { id: "i3", date: "3 Jun 2026", what: "AI add-on, 80 seats", amount: 8640, status: "Paid" },
    { id: "i2", date: "14 Apr 2026", what: "2 seats removed in the first 30 days", amount: -432, status: "Refunded", credit: true },
    { id: "i1", date: "1 Mar 2026", what: "Annual renewal, 250 seats", amount: 54000, status: "Paid" }
  ],
  billingDetails: { entity: "Free Isles · Larkmoor", entities: 2, address: "Larkmoor, North Ridge, Frostmere", tax: "RA-VAT 4471 09", po: "PO-7781", contacts: "Odalys Thrum, Lavanya Sienna" },

  /* ---------- Settings ---------- */
  integrations: [
    { id: "splunk", name: "Splunk", logo: "SP", state: "Connected", desc: "Streams audit events to the Security SIEM." },
    { id: "ledger", name: "Windwire Ledger", logo: "WL", state: "draft", desc: "Finance system for invoices and seat counts.", draft: { by: "Thea Farrow", step: 2, account: "isles-finance@windwire" } },
    { id: "comms", name: "SkyComms", logo: "SC", state: "Connected", desc: "Sends alerts to #sec-alerts." },
    { id: "pd", name: "PagerDuty", logo: "PD", state: "Connected", desc: "Pages Security on-call." }
  ],
  connectorPolicy: "approved",
  connectorEnforce: { web: true, desktop: true, mobile: true, code: false },
  connectors: [
    { id: "windwire", name: "Windwire Docs", publisher: "Larkmoor", type: "Built-in", can: "Reads", status: "Published · everyone", published: true, health: ["Connected", "Last call 2 min ago"] },
    { id: "mission", name: "Mission Board", publisher: "Corrin Systems", type: "Partner", can: "Reads and writes", status: "Published · 3 groups", published: true, health: ["Failing", "Last worked 09:40"],
      failing: { since: "09:40", lastOk: "09:39:58 · Find cards", failed: "42 in the last hour · the server returned errors", usedBy: "3 groups · 61 people", people: 61,
        changes: [["Added", "Delete board", "A delete tool · held off until reviewed"], ["Changed", "Update card", "Its description now asks for full board access"], ["Server", "Moved to a new address", "mcp.missionboard.example → api.mb-cloud.example"]] } },
    { id: "supply", name: "Supply Depot", publisher: "Larkmoor", type: "Built-in", can: "Reads and writes", status: "Published · Logistics", published: true, health: ["Connected", "Last call 5 min ago"] },
    { id: "comms", name: "Comms Relay", publisher: "Bramley Networks", type: "Partner", can: "Reads", status: "Draft · tested Nov 20", published: false }
  ],
  connectorCatalog: [
    { id: "mission", name: "Mission Board", publisher: "Corrin Systems", label: "Verified partner", can: "Reads and writes" },
    { id: "comms", name: "Comms Relay", publisher: "Bramley Networks", label: "Verified partner", can: "Reads" },
    { id: "ledger-mcp", name: "Windwire Ledger", publisher: "Mossgate Banking", label: "Verified partner", can: "Reads and writes" },
    { id: "cog", name: "Cog Workshop", publisher: "Ironwick Automata", label: "Community · not reviewed", can: "Reads" },
    { id: "fleetcmd", name: "Fleet Command", publisher: "Skyfleet Systems", label: "Verified partner", can: "Reads" },
    { id: "fleet", name: "Fleet Tracker", publisher: "Kelder Logistics", label: "Community · not reviewed", can: "Reads, writes and deletes", url: "https://mcp.fleettracker.example/mcp", runs: "Kelder Logistics servers · Outer Isles",
      published: false, connected: false, tested: false, signin: "person",
      access: [
        { id: "logistics", who: "Logistics", sub: "24 people", how: "Group", tools: "same" },
        { id: "opsleads", who: "Harbor Ops leads", sub: "6 people", how: "Role", tools: "same" },
        { id: "bastian", who: "Bastian Dunmere", sub: "First Light", how: "Person", tools: "same", memberOf: "First Light" }
      ],
      tools: [
        { id: "search_ships", name: "Find ships", what: "Finds ships by name or route", kind: "read", on: "Chat · Agents", set: "allowed" },
        { id: "get_manifest", name: "Get manifest", what: "Shows what a ship is carrying", kind: "read", on: "Chat · Agents", set: "allowed" },
        { id: "list_routes", name: "List routes", what: "Lists routes and their status", kind: "read", on: "Chat", set: "allowed" },
        { id: "update_manifest", name: "Update manifest", what: "Changes what a ship is carrying", kind: "write", on: "Agents", set: "approval" },
        { id: "reroute_ship", name: "Reroute ship", what: "Sends a ship on a different route", kind: "write", on: "Agents", set: "approval" },
        { id: "cancel_shipment", name: "Cancel shipment", what: "Cancels a shipment for good", kind: "delete", on: "Off", set: "blocked" }
      ],
      laterTool: { id: "hold_shipment", name: "Hold shipment", what: "Stops a shipment from leaving", kind: "write", on: "Agents", set: null, isNew: true }
    }
  ]
};
