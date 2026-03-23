import frappe
from frappe.utils import add_days, nowdate, getdate

def auto_archive():
    """
    Scheduled Mission for automated historical discovery and archival.
    Moves 'Completed' correspondences older than 'auto_archive_days' to the Sijil Archive.
    """
    settings = frappe.get_single("Sijil Settings")
    if not settings.auto_archive_days:
        return {"status": "skipped", "message": "Discovery Protocol: Auto-Archive Days not set."}

    # 1. Coordinate Discovery Filter
    # Current Date - Archival Retention Period
    archival_threshold = add_days(nowdate(), -settings.auto_archive_days)
    
    # 2. Extract Target Nodes (Completed state, beyond threshold)
    targets = frappe.get_all("Correspondence", filters={
        "status": "Completed",
        "modified": ["<", archival_threshold]
    })
    
    # 3. Synchronize Archival Status
    for target in targets:
        doc = frappe.get_doc("Correspondence", target.name)
        doc.status = "Archived"
        doc.append("actions", {
            "action_date": frappe.utils.now_datetime(),
            "action_type": "Forward",
            "user": "System",
            "comment": "Mission Settlement: Automated Anycast Archival Protocol."
        })
        doc.save(ignore_permissions=True)
    
    frappe.db.commit()
    return {"status": "success", "archived_nodes": len(targets)}
