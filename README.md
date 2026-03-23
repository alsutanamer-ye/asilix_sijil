# Asilix Sijil (Integrated Correspondence & Workflow Matrix)

**Asilix Sijil** is the mission-control documentation engine for enterprises. It orchestrates official correspondence, multi-node workflows, and automated historical archival with Anycast fidelity.

## 📥 Correspondence Management Discovery

Managing documents in Sijil follows a clear mission lifecycle:

1.  **Draft Initializing**: Create a correspondence 'Draft' defining the subject, sender/receiver targets, and content payload.
2.  **Mission Sequence**: Upon creation, the system discovers the correct **Serial Number** based on the configured Anycast discovery rules.
3.  **Submission Hub**: Submitting a signal transitions it to 'Pending'. For types requiring external approval, an **Etimad Approval Request** is automatically dispatched.
4.  **Workflow Steering**: Correspondences are assigned (`Assign`) or forwarded (`Forward`) between nodes (users) until mission completion.
5.  **Terminal Settlement**: Once the correspondence is 'Completed', it resides in the active registry until the **Auto-Archival Mission** moves it to the permanent history matrix.

## ⚙️ Configuration & Discovery Rules

### 1. Correspondence Types
Define types in the **Correspondence Type** DocType:
- **Direction**: segment as Incoming ( الوارد ) or Outgoing ( الصادر ).
- **Prefix**: Set a unique discovery code (e.g., `ADM`, `SEC`, `FIN`).
- **Etimad Protocol**: Check `Requires Etimad Approval Signal` if external national synchronization is mandatory.

### 2. Anycast Serial Numbers
Serials are automatically discovered following the pattern: `{PREFIX}-{YEAR}-{SEQUENTIAL_NUMBER}`.
Configure the base sequence and reset intervals within **Sijil Settings**.

## 🔌 API Matrix (Discovery Points)

**Asilix Sijil** provides high-fidelity API nodes for external discovery and system integration:

| Endpoint | Payload Discovery | Role Authorization |
| :--- | :--- | :--- |
| `list_correspondence` | Filters by status/direction | Correspondence User |
| `create_correspondence` | Ingests mission data | Correspondence User |
| `submit_correspondence` | Signals workflow start | Correspondence User |
| `assign_correspondence` | Resource assignment | Correspondence Manager |
| `get_dashboard_stats` | Combined telemetry stats | Correspondence User |

---
© 2026 Asilix Software Engineering. Integrated Record Infrastructure.
