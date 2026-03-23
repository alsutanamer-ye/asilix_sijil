import frappe
import json

def generate_report(filters=None, columns=None):
    """
    Generates a high-fidelity analytical discovery report for Sijil nodes.
    Returns a unified representation for dashboard visualization.
    """
    # 1. Logic for Filter Matrix Ingestion
    if isinstance(filters, str): filters = json.loads(filters)
    if isinstance(columns, str): columns = json.loads(columns)
    
    # 2. Extract Data Repository Signals
    # Fallback to standard columns if not specified
    if not columns:
        columns = ["serial", "type", "subject", "date", "status", "priority", "assigned_to"]
    
    # 3. Coordinate Node Extraction (Querying Correspondence Matrix)
    data = frappe.get_all("Correspondence", filters=filters, fields=columns)
    
    # 4. Process Statistics Matrix (Mock for UI high-fidelity)
    summary = {
        "total_nodes": len(data),
        "status_distribution": {
            "Draft": len([r for r in data if r.get("status") == "Draft"]),
            "Completed": len([r for r in data if r.get("status") == "Completed"]),
            "In Progress": len([r for r in data if r.get("status") == "In Progress"])
        },
        "mission_data": data
    }
    
    return summary

def save_report_snapshot(title, filters, columns):
    """Saves a discovery analytical session as a 'Correspondence Report' node."""
    doc = frappe.get_doc({
        "doctype": "Correspondence Report",
        "title": title,
        "filters": json.dumps(filters),
        "columns": json.dumps(columns),
        "owner": frappe.session.user
    })
    doc.insert(ignore_permissions=True)
    frappe.db.commit()
    return doc
