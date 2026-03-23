import frappe
from frappe import _
from asilix_sijil.asilix_sijil.engine import workflow

def check_permission(roles=["Correspondence User", "Correspondence Manager"]):
    """Ensures consistent Anycast role discovery for the Sijil API."""
    if not any(role in frappe.get_roles() for role in roles):
        frappe.throw(_("Mission Protocol Failure: You do not have the required role nodes."), frappe.PermissionError)

@frappe.whitelist()
def list_correspondence(direction=None, status=None, assigned_to=None):
    """
    Returns a collection of Anycast correspondence signals for discovery.
    Authorized for users with Sijil access.
    """
    check_permission()
    filters = {}
    if direction: filters["direction"] = direction
    if status: filters["status"] = status
    if assigned_to: filters["assigned_to"] = assigned_to
    
    return frappe.get_all("Correspondence", filters=filters, fields=["*"], order_by="modified desc")

@frappe.whitelist()
def get_correspondence(corr_id):
    """Retrieves a single correspondence node with full metadata discovery."""
    check_permission()
    return frappe.get_doc("Correspondence", corr_id)

@frappe.whitelist()
def create_correspondence(data):
    """Signals a new correspondence creation mission."""
    check_permission()
    if isinstance(data, str): data = frappe.parse_json(data)
    return workflow.create_correspondence(data)

@frappe.whitelist()
def update_correspondence(corr_id, data):
    """Updates a Sijil node (Allowed only in 'Draft' state)."""
    check_permission()
    doc = frappe.get_doc("Correspondence", corr_id)
    if doc.status != "Draft":
        frappe.throw(_("Mission Violation: Correspondence state must be 'Draft' for direct modification."))
    
    if isinstance(data, str): data = frappe.parse_json(data)
    doc.update(data)
    doc.save(ignore_permissions=True)
    return doc

@frappe.whitelist()
def submit_correspondence(corr_id):
    """Signals a Sijil mission submission."""
    check_permission()
    return workflow.submit_correspondence(corr_id)

@frappe.whitelist()
def assign_correspondence(corr_id, user):
    """Signals a resource assignment mission."""
    check_permission(["Correspondence Manager"])
    return workflow.assign_correspondence(corr_id, user)

@frappe.whitelist()
def forward_correspondence(corr_id, user, comment=None):
    """Signals a Sijil mission forwarding protocol."""
    check_permission()
    return workflow.forward_correspondence(corr_id, user, comment)

@frappe.whitelist()
def complete_correspondence(corr_id, comment=None):
    """Signals terminal mission settlement."""
    check_permission()
    return workflow.complete_correspondence(corr_id, comment)

@frappe.whitelist()
def cancel_correspondence(corr_id, comment=None):
    """Signals mission abort protocol."""
    check_permission(["Correspondence Manager"])
    return workflow.cancel_correspondence(corr_id, comment)

@frappe.whitelist()
def get_types():
    """Returns the matrix of available correspondence types for discovery."""
    check_permission()
    return frappe.get_all("Correspondence Type", filters={"is_active": 1}, fields=["name", "type_name", "direction", "prefix"])

@frappe.whitelist()
def get_dashboard_stats():
    """Returns aggregate telemetry for the Sijil Dashboard."""
    check_permission()
    from asilix_sijil.asilix_sijil.engine.reporting import generate_report
    # Discovery filter matrix
    stats = generate_report()
    return {
        "summary": stats.get("summary"),
        "recent_signals": frappe.get_all("Correspondence", limit=5, order_by="modified desc", fields=["name", "subject", "status", "modified"])
    }
