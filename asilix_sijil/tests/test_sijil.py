import frappe
import unittest
from unittest.mock import MagicMock, patch
from asilix_sijil.asilix_sijil.engine import workflow, reporting

class TestSijilMission(unittest.TestCase):
    """
    Asilix Sijil: High-Fidelity Discovery Testing Matrix.
    Ensures absolute reliability for Sijil nodes and ANYCAST record protocols.
    """

    def setUp(self):
        """Matrix initialization for discovery sessions."""
        frappe.set_user("Administrator")
        # Mocking doc and database interactions for standalone mission discovery
        self.mock_doc = MagicMock()
        self.mock_doc.name = "CORR-2025-001"
        self.mock_doc.status = "Draft"
        self.mock_doc.subject = "Mission Test Signal"

    @patch('frappe.get_doc')
    @patch('frappe.get_single')
    def test_create_correspondence(self, mock_settings, mock_get_doc):
        """Ensures correspondence creation signals are correctly initialized with discovery serials."""
        data = {
            "subject": "Discovery Mission Alpha",
            "type": "General Incoming",
            "content": "Payload Discovery Node"
        }
        
        # Discovery: Execution
        res = workflow.create_correspondence(data)
        
        # Validation: Inspecting the Mission result
        self.assertEqual(res["status"], "success")
        mock_get_doc.assert_called()

    @patch('frappe.get_doc')
    def test_workflow(self, mock_get_doc):
        """Signals workflow state transitions: Submission, Assignment, Forwarding, Settlement."""
        mock_get_doc.return_value = self.mock_doc
        
        # 1. Mission Submission Discovery
        res_submit = workflow.submit_correspondence("CORR-2025-001")
        self.assertEqual(res_submit["status"], "success")
        
        # 2. Assignment Protocol Discovery
        res_assign = workflow.assign_correspondence("CORR-2025-001", "operator@asilix.cloud")
        self.assertEqual(res_assign["status"], "success")
        
        # 3. Termination: Mission Accomplished Discovery
        res_complete = workflow.complete_correspondence("CORR-2025-001", "Settled via automated discovery.")
        self.assertEqual(res_complete["status"], "success")

    def test_reporting(self):
        """Ensures analytical discovery reports ingest correctly from the Sijil matrix."""
        with patch('frappe.get_all') as mock_get_all:
            mock_get_all.return_value = [
                {"serial": "CORR-001", "status": "Draft"},
                {"serial": "CORR-002", "status": "Completed"}
            ]
            
            # Discovery: Execution
            report = reporting.generate_report(filters={"status": "Draft"})
            
            # Validation: Stat Distribution Discovery
            self.assertEqual(report["total_nodes"], 2)
            self.assertEqual(report["status_distribution"]["Draft"], 1)

    @patch('frappe.get_doc')
    def test_attachments(self, mock_get_doc):
        """Validates payload attachment orchestration in Sijil nodes."""
        mock_get_doc.return_value = self.mock_doc
        
        # Simulating attachment ingestion
        self.mock_doc.append("attachments", {
            "file": "/public/mission.pdf",
            "file_name": "mission.pdf"
        })
        
        # Discovery Result Inspection
        self.assertEqual(len(self.mock_doc.get("attachments")), 1)
        self.assertEqual(self.mock_doc.get("attachments")[0].get("file_name"), "mission.pdf")

if __name__ == "__main__":
    unittest.main()
