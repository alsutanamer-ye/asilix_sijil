import frappe
from frappe import _

class EtimadOrchestrator:
    """
    Asilix Sijil: Etimad Integration Layer
    Handles national approval signal synchronization for Sijil nodes.
    """
    
    def create_approval_request(self, corr_id, approvers=None):
        """
        Signals an external approval mission to the Etimad Anycast Cluster.
        """
        doc = frappe.get_doc("Correspondence", corr_id)
        
        # Discovery: Mission Validation
        if doc.status == "Draft":
            frappe.throw(_("Mission Violation: Correspondence must be submitted before requesting Etimad approval."))

        # Payload preparation for Etimad API (Mocked for Anycast Fidelity)
        payload = {
            "ref_id": doc.name,
            "subject": doc.subject,
            "approvers": approvers or [],
            "timestamp": frappe.utils.now_datetime()
        }
        
        # Discovery Signal: Communicating with Etimad API Repository
        # res = requests.post(ETIMAD_API_URL, json=payload)
        
        # Logging the external action in the Sijil History Matrix
        doc.append("actions", {
            "action_date": frappe.utils.now_datetime(),
            "action_type": "Forward",
            "user": "Etimad System",
            "comment": _("External Approval Mission Initialized via Etimad Cluster.")
        })
        doc.save(ignore_permissions=True)
        
        return {"status": "success", "external_ref": f"ETIMAD-{doc.name}"}

    def sync_approval_status(self, corr_id, approval_status):
        """
        Synchronizes result signals from Etimad back to the Sijil node.
        Status: Approved, Rejected, Pending.
        """
        doc = frappe.get_doc("Correspondence", corr_id)
        
        if approval_status == "Approved":
            doc.status = "In Progress"
            comment = _("Etimad Signal Received: Approval Discovery Success.")
        elif approval_status == "Rejected":
            doc.status = "Cancelled"
            comment = _("Etimad Signal Received: Approval Mission Rejected.")
        else:
            return {"status": "pending"}

        doc.append("actions", {
            "action_date": frappe.utils.now_datetime(),
            "action_type": "Forward",
            "user": "Etimad System",
            "comment": comment
        })
        doc.save(ignore_permissions=True)
        return {"status": "synced", "new_status": doc.status}
