/**
 * Asilix Sijil - Correspondence Signal Multi-Node List (Vue 3)
 * High-fidelity list view with status-based filtering.
 */

const SijilCorrespondenceList = {
    template: `
        <div class="sijil-matrix p-12 max-w-[1600px] mx-auto space-y-12">
            <!-- Header Blueprint -->
            <header class="bg-gray-950 text-white rounded-[4rem] p-12 shadow-6xl border border-white/5 relative overflow-hidden group">
                <div class="flex items-center justify-between relative z-10 px-8">
                    <div class="flex items-center gap-8">
                        <div class="w-16 h-16 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center text-white italic font-black text-xl hover:rotate-12 transition-transform">i</div>
                        <div>
                            <h1 class="text-3xl font-black tracking-tighter leading-none mb-2 uppercase italic">{{ title || 'Correspondence Discovery' }}</h1>
                            <p class="text-[9px] font-black text-indigo-400 uppercase tracking-[0.4em] leading-none">Filtering Strategy: Active Matrix</p>
                        </div>
                    </div>
                </div>
            </header>

            <!-- Filtering Matrix -->
            <div class="bg-white rounded-[3rem] p-8 border border-gray-100 shadow-xl flex items-center gap-6 overflow-x-auto whitespace-nowrap">
                 <button v-for="st in statuses" :key="st" @click="$emit('filter', st)" :class="currentFilter === st ? 'bg-indigo-600 text-white shadow-xl' : 'bg-gray-50 text-gray-300 hover:bg-gray-100 hover:text-gray-900'" class="px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all">{{ st }}</button>
            </div>

            <!-- Signal Table Matrix -->
            <div class="bg-white rounded-[4rem] overflow-hidden border border-gray-100 shadow-2xl relative">
                 <table class="w-full text-left border-collapse">
                      <thead class="bg-gray-50/50">
                           <tr>
                                <th v-for="col in columns" :key="col" class="px-12 py-8 text-[10px] font-black text-gray-300 uppercase tracking-widest">{{ col }}</th>
                           </tr>
                      </thead>
                      <tbody class="divide-y divide-gray-100">
                           <tr v-for="sig in signals" :key="sig.name" @click="$emit('view', sig.name)" class="hover:bg-indigo-600/5 transition-colors cursor-pointer group/row">
                                <td class="px-12 py-10">
                                     <span class="text-xs font-black text-gray-900 group-hover/row:text-indigo-600 transition-colors">{{ sig.serial }}</span>
                                </td>
                                <td class="px-12 py-10">
                                     <h6 class="text-sm font-black text-gray-900 leading-none mb-1 group-hover/row:text-indigo-600 transition-colors">{{ sig.subject }}</h6>
                                     <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">{{ sig.type }}</p>
                                </td>
                                <td class="px-12 py-10">
                                     <div class="flex items-center gap-3">
                                          <div class="w-2 h-2 rounded-full" :class="statusColor(sig.status)"></div>
                                          <span class="text-[10px] font-black uppercase tracking-widest text-gray-400">{{ sig.status }}</span>
                                     </div>
                                </td>
                                <td class="px-12 py-10">
                                     <span class="text-[11px] font-black text-gray-300 tabular-nums uppercase tracking-widest">{{ sig.modified }}</span>
                                </td>
                                <td class="px-12 py-10 text-right">
                                     <div class="flex items-center justify-end gap-4 opacity-0 group-hover/row:opacity-100 transition-opacity">
                                          <button class="w-10 h-10 rounded-xl bg-gray-50 text-gray-400 hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center">
                                               <i class="fas fa-eye text-xs"></i>
                                          </button>
                                          <button v-if="sig.status === 'Draft'" @click.stop="$emit('edit', sig.name)" class="w-10 h-10 rounded-xl bg-gray-50 text-gray-400 hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center">
                                               <i class="fas fa-pen text-xs"></i>
                                          </button>
                                     </div>
                                </td>
                           </tr>
                      </tbody>
                 </table>
                 <div v-if="!signals.length" class="p-40 text-center text-gray-300 font-extrabold italic uppercase tracking-[0.4em]">No Signals Discovered in matrix segment.</div>
            </div>
        </div>
    `,
    props: ['signals', 'title', 'currentFilter'],
    emits: ['view', 'edit', 'filter'],
    data() {
        return {
            statuses: ['Pending', 'Draft', 'In Progress', 'Completed', 'Archived', 'Cancelled'],
            columns: ['Serial', 'Signal Discovery', 'Status Node', 'Modified Discovery', 'Actions Hub']
        }
    },
    methods: {
        statusColor(status) {
            const colors = {
                'Pending': 'bg-orange-500',
                'Completed': 'bg-emerald-500',
                'In Progress': 'bg-indigo-600',
                'Draft': 'bg-gray-400',
                'Cancelled': 'bg-red-500'
            };
            return colors[status] || 'bg-gray-200';
        }
    }
};

window.SijilCorrespondenceList = SijilCorrespondenceList;
