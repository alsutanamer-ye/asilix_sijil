app_name = "asilix_sijil"
app_title = "Asilix Sijil"
app_publisher = "Asilix Software Engineering"
app_description = "Integrated Correspondence & Workflow Platform"
app_email = "sijil@asilix.cloud"
app_license = "mit"

# Anycast Platform Prerequisites
required_apps = ["asilix_auth", "asilix_souq", "asilix_licenses", "eitemad"]

# UI Assets Lifecycle
app_include_js = "/assets/asilix_sijil/js/sijil.js"
app_include_css = "/assets/asilix_sijil/css/sijil.css"

# Correspondence Service Architecture
website_route_rules = [
    {"from_route": "/sijil/dashboard", "to_route": "dashboard"},
    {"from_route": "/sijil/inbox", "to_route": "inbox"},
    {"from_route": "/sijil/outgoing", "to_route": "outgoing"},
    {"from_route": "/sijil/reports", "to_route": "reports"}
]

# Intelligence Events & Mission Monitoring
scheduler_events = {
    "all": [
        "asilix_sijil.asilix_sijil.engine.workflow.process_pending_actions"
    ],
    "hourly": [
        "asilix_sijil.asilix_sijil.engine.workflow.check_deadlines" # Deadline Alerts Node
    ],
    "daily": [
        "asilix_sijil.asilix_sijil.engine.archiving.process_archival_node",
        "asilix_sijil.asilix_sijil.engine.reporting.generate_daily_summaries"
    ]
}

# Lifecycle Events Discovery
doc_events = {
    "Correspondence": {
        "on_update": "asilix_sijil.asilix_sijil.engine.workflow.handle_action_discovery",
        "after_insert": "asilix_sijil.asilix_sijil.engine.workflow.initialize_mission"
    }
}
