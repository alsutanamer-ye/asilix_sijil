import frappe
from frappe import _

def create_correspondence(data):
    """
    Initializes a new correspondence mission in the Sijil matrix.
    Generated in 'Draft' state with a discovery serial number.
    """
    try:
        doc = frappe.get_doc({
            "doctype": "Correspondence",
            "title": data.get("title") or data.get("subject"), # Fallback for subject
            "subject": data.get("subject"),
            "type": data.get("type"),
            "sender": data.get("sender"),
            "receiver": data.get("receiver"),
            "content": data.get("content"),
            "priority": data.get("priority", "Normal"),
            "status": "Draft",
            "date": frappe.utils.nowdate()
        })
        doc.insert(ignore_permissions=True)
        return {"status": "success", "docname": doc.name}
    except Exception as e:
        frappe.log_error(f"Sijil Creation Failure: {str(e)}")
        return {"status": "error", "message": str(e)}

def submit_correspondence(corr_id):
    """Signals the transition from Draft to Pending (Workflow Discovery)."""
    doc = frappe.get_doc("Correspondence", corr_id)
    if doc.status == "Draft":
        doc.status = "Pending"
        append_action(doc, "Forward", _("Mission Submitted for Approval."))
        doc.save(ignore_permissions=True)
        
        # Discovery: Check if Etimad Integration is Required
        type_doc = frappe.get_doc("Correspondence Type", doc.type)
        if type_doc.get("requires_etimad_approval"):
            from asilix_sijil.asilix_sijil.integrations.eitemad import EtimadOrchestrator
            orchestrator = EtimadOrchestrator()
            orchestrator.create_approval_request(doc.name)
            
        return {"status": "success"}
    return {"status": "error", "message": "Mission is not in Draft state."}

def assign_correspondence(corr_id, user):
    """Signals a resource assignment mission to the Sijil node."""
    doc = frappe.get_doc("Correspondence", corr_id)
    doc.assigned_to = user
    append_action(doc, "Assign", _("Task discovered and assigned to {0}.").format(user), user)
    doc.save(ignore_permissions=True)
    return {"status": "success"}

def forward_correspondence(corr_id, user, comment=None):
    """Signals a node-to-node forwarding protocol in the Sijil matrix."""
    doc = frappe.get_doc("Correspondence", corr_id)
    doc.assigned_to = user
    doc.status = "In Progress"
    append_action(doc, "Forward", comment or _("Correspondence forwarded in the Anycast matrix."), user)
    doc.save(ignore_permissions=True)
    return {"status": "success"}

def complete_correspondence(corr_id, comment=None):
    """Signals terminal mission success and completion."""
    doc = frappe.get_doc("Correspondence", corr_id)
    doc.status = "Completed"
    append_action(doc, "Complete", comment or _("Mission Accomplished: Correspondence settled."))
    doc.save(ignore_permissions=True)
    return {"status": "success"}

def cancel_correspondence(corr_id, comment=None):
    """Signals mission abort and cancellation protocol."""
    doc = frappe.get_doc("Correspondence", corr_id)
    doc.status = "Cancelled"
    append_action(doc, "Cancel", comment or _("Mission Aborted: Correspondence cancelled."))
    doc.save(ignore_permissions=True)
    return {"status": "success"}

def append_action(doc, action_type, comment, assigned_to=None):
    """Shared utility to append lifecycle signals to the action matrix."""
    doc.append("actions", {
        "action_date": frappe.utils.now_datetime(),
        "action_type": action_type,
        "user": frappe.session.user,
        "comment": comment,
        "assigned_to": assigned_to
    })
