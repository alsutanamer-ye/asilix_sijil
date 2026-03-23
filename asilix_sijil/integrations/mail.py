import frappe
from frappe import _

def create_correspondence_from_email(email_doc):
    """
    Signals an Inbound Email Discovery Mission and converts it to a Sijil node.
    Typically triggered by Frappe Mail hooks.
    """
    try:
        # Discovery: Extract payload from inbound email signal
        subject = email_doc.get("subject") or _("Incoming Email Intelligence")
        sender = email_doc.get("sender")
        content = email_doc.get("content")
        
        # mission node creation protocol
        doc = frappe.get_doc({
            "doctype": "Correspondence",
            "subject": subject,
            "sender": sender,
            "content": content,
            "type": "General Incoming", # Fallback default
            "status": "Draft",
            "date": frappe.utils.nowdate()
        })
        doc.insert(ignore_permissions=True)
        
        # Mission Logging: Registering the origin signal
        doc.append("actions", {
            "action_date": frappe.utils.now_datetime(),
            "action_type": "Create",
            "user": "System (Frappe Mail)",
            "comment": _("Mission Ingested from Inbound Email Signal ({0}).").format(sender)
        })
        doc.save(ignore_permissions=True)
        
        return doc.name
    except Exception as e:
        frappe.log_error(f"Sijil Email Ingestion Failure: {str(e)}")
        return None

def send_correspondence_by_email(corr_id, recipient):
    """
    Signals an Outbound Mission: Transmitting Sijil payload via Anycast Email cluster.
    """
    doc = frappe.get_doc("Correspondence", corr_id)
    
    # Discovery: Prepare Email Signal Transmission
    frappe.sendmail(
        recipients=[recipient],
        subject=f"Correspondence Signal: {doc.subject} ({doc.serial or doc.name})",
        message=doc.content,
        reference_doctype="Correspondence",
        reference_name=doc.name
    )
    
    # Mission Logging: Recording the outbound transmission
    doc.append("actions", {
        "action_date": frappe.utils.now_datetime(),
        "action_type": "Forward",
        "user": frappe.session.user,
        "comment": _("Mission Transmitted to {0} via Outbound Email Cluster.").format(recipient)
    })
    doc.save(ignore_permissions=True)
    
    return {"status": "dispatched", "target": recipient}
