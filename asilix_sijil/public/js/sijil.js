/**
 * Asilix Sijil: Correspondence Anycast Orchestration (Vue 3 Entry Point)
 * Mission Control Hub for record discovery and workflow lifecycle.
 */

const { createApp, ref, onMounted } = Vue;

const SijilApp = {
    setup() {
        const currentView = ref('dashboard');
        const dashboardStats = ref({ summary: {}, recent_signals: [] });
        const correspondenceSignals = ref([]);
        const showForm = ref(false);
        const selectedDoc = ref(null);
        const filterStatus = ref('');

        const fetchDashboard = async () => {
            const res = await frappe.call('asilix_sijil.asilix_sijil.api.get_dashboard_stats');
            dashboardStats.value = res.message;
        };

        const fetchInbox = async (status = null) => {
            filterStatus.value = status;
            const res = await frappe.call('asilix_sijil.asilix_sijil.api.list_correspondence', { direction: 'Incoming', status });
            correspondenceSignals.value = res.message;
            currentView.value = 'inbox';
        };

        const fetchOutgoing = async (status = null) => {
            filterStatus.value = status;
            const res = await frappe.call('asilix_sijil.asilix_sijil.api.list_correspondence', { direction: 'Outgoing', status });
            correspondenceSignals.value = res.message;
            currentView.value = 'outgoing';
        };

        const viewDetail = (name) => {
            selectedDoc.value = name;
            currentView.value = 'detail';
        };

        const openForm = (name = null) => {
            selectedDoc.value = name;
            showForm.value = true;
        };

        onMounted(() => {
            fetchDashboard();
        });

        return {
            currentView, dashboardStats, correspondenceSignals, showForm, selectedDoc, filterStatus,
            fetchDashboard, fetchInbox, fetchOutgoing, viewDetail, openForm
        };
    }
};

const app = createApp(SijilApp);

// Register Global Discovery Components
app.component('sijil-dashboard', SijilDashboard);
app.component('sijil-list', SijilCorrespondenceList);
app.component('sijil-form', SijilCorrespondenceForm);
app.component('sijil-detail', SijilCorrespondenceDetail);
app.component('sijil-reports', SijilReports);

app.mount('#sijil-app');
