import frappe
from frappe.model.document import Document
from frappe.utils import nowdate, getdate

class Correspondence(Document):
    def validate(self):
        """Signals validation mission before commitment to the Sijil matrix."""
        self.set_serial_number()
        self.validate_dates()

    def set_serial_number(self):
        """
        Orchestrates auto-sequencing based on Sijil Settings discovery.
        Format: {TypePrefix}-{Year}-{SequentialNumber}
        """
        if not self.serial:
            settings = frappe.get_single("Sijil Settings")
            type_doc = frappe.get_doc("Correspondence Type", self.type)
            
            year = getdate(self.date).year
            prefix = type_doc.prefix or "CORR"
            
            # Discovery mission for the next sequence number
            # We use a Naming Series or custom counter
            naming_series = f"{prefix}-{year}-.####"
            from frappe.model.naming import make_autoname
            self.serial = make_autoname(naming_series)

    def validate_dates(self):
        """Ensures deadline discovery is aligned with mission safety protocols."""
        if self.due_date and getdate(self.due_date) < getdate(self.date):
            frappe.throw("Mission Violation: Due date cannot be earlier than start date.")

    def on_update(self):
        """Signals the Anycast Workflow engine for state discovery."""
        pass

    def before_insert(self):
        """Initializes the historical action log for the Sijil node."""
        if not self.actions:
            self.append("actions", {
                "action_date": frappe.utils.now_datetime(),
                "action_type": "Create",
                "user": frappe.session.user,
                "comment": "Mission Initialized via Sijil Core."
            })
