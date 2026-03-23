/**
 * Asilix Sijil - Analytical Discovery Reports (Vue 3)
 * High-fidelity reporting matrix for record management telemetry.
 */

const SijilReports = {
    template: `
        <div class="sijil-matrix p-12 max-w-[1600px] mx-auto space-y-12">
            <!-- Header Blueprint -->
            <header class="bg-gray-950 text-white rounded-[4rem] p-16 shadow-6xl border border-white/5 relative overflow-hidden group">
                <div class="absolute inset-0 bg-emerald-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div class="flex items-center justify-between relative z-10">
                    <div class="flex items-center gap-12">
                        <div class="w-24 h-24 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl rotate-6 group-hover:rotate-0 transition-transform">
                            <i class="fas fa-chart-line text-5xl"></i>
                        </div>
                        <div>
                            <h1 class="text-5xl font-black tracking-tighter leading-none mb-4 uppercase italic">Analytical Matrix</h1>
                            <p class="text-[9px] font-black text-emerald-400 uppercase tracking-[0.4em] leading-none">Discovery Report Discovery: Synchronized</p>
                        </div>
                    </div>
                    
                    <button @click="generateDiscoveryReport" class="px-10 py-6 bg-white text-gray-950 rounded-[2rem] font-black uppercase tracking-[0.4em] text-[11px] shadow-2xl hover:bg-emerald-600 hover:text-white transition-all transform hover:scale-105 active:scale-95">Initiate Discovery Mission</button>
                </div>
            </header>

            <!-- Filtering Hub -->
            <div class="bg-white rounded-[4rem] p-12 border border-gray-100 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-10">
                 <div class="form-group space-y-4">
                      <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Mission Start Date</label>
                      <input type="date" v-model="filters.from_date" class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-black uppercase text-sm tracking-widest text-gray-700">
                 </div>
                 <div class="form-group space-y-4">
                      <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Mission End Date</label>
                      <input type="date" v-model="filters.to_date" class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-black uppercase text-sm tracking-widest text-gray-700">
                 </div>
                 <div class="form-group space-y-4">
                      <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Status Node Selection</label>
                      <select v-model="filters.status" class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-black uppercase text-sm tracking-widest text-gray-700">
                           <option value="">All Operational Modes</option>
                           <option v-for="st in statuses" :key="st" :value="st">{{ st }}</option>
                      </select>
                 </div>
            </div>

            <!-- Discovery Result Table Matrix -->
            <div v-if="reportData.mission_data && reportData.mission_data.length" class="bg-white rounded-[4rem] overflow-hidden border border-gray-100 shadow-2xl">
                 <table class="w-full text-left border-collapse">
                      <thead class="bg-gray-50/50">
                           <tr>
                                <th class="px-12 py-8 text-[10px] font-black text-gray-300 uppercase tracking-widest">Signal Serial</th>
                                <th class="px-12 py-8 text-[10px] font-black text-gray-300 uppercase tracking-widest">Discovery Mission Subject</th>
                                <th class="px-12 py-8 text-[10px] font-black text-gray-300 uppercase tracking-widest">Status Matrix</th>
                                <th class="px-12 py-8 text-[10px] font-black text-gray-300 uppercase tracking-widest">Mission Modification</th>
                           </tr>
                      </thead>
                      <tbody class="divide-y divide-gray-100">
                           <tr v-for="sig in reportData.mission_data" :key="sig.name" class="hover:bg-emerald-600/5 transition-colors group/row">
                                <td class="px-12 py-10 font-black text-xs text-gray-900 tabular-nums uppercase">{{ sig.serial }}</td>
                                <td class="px-12 py-10 font-black text-sm text-gray-700 leading-none italic">{{ sig.subject }}</td>
                                <td class="px-12 py-10">
                                     <span class="px-4 py-2 rounded-full bg-emerald-50 text-[9px] font-black text-emerald-600 uppercase tracking-widest shadow-sm">{{ sig.status }}</span>
                                </td>
                                <td class="px-12 py-10 font-black text-xs text-gray-300 tabular-nums uppercase">{{ sig.modified }}</td>
                           </tr>
                      </tbody>
                 </table>
            </div>
            <div v-else class="p-40 bg-white rounded-[4rem] text-center text-gray-200 font-extrabold italic uppercase tracking-[0.6em] border border-gray-100">Synchronize Discovery Filters to View Analytical Mission Data.</div>
        </div>
    `,
    data() {
        return {
            filters: { from_date: '', to_date: '', status: '' },
            reportData: { mission_data: [] },
            statuses: ['Pending', 'In Progress', 'Completed', 'Archived', 'Cancelled']
        }
    },
    methods: {
        async generateDiscoveryReport() {
             frappe.show_alert('Initializing Analytical Discovery Mission...', 'emerald');
             const res = await frappe.call({
                 method: 'asilix_sijil.asilix_sijil.engine.reporting.generate_report',
                 args: { filters: this.filters }
             });
             this.reportData = res.message;
        }
    }
};

window.SijilReports = SijilReports;
