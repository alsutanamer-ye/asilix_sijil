/**
 * Asilix Sijil - Management Dashboard Matrix (Vue 3)
 * High-fidelity record management command center.
 */

const SijilDashboard = {
    template: `
        <div class="sijil-matrix p-12 max-w-[1600px] mx-auto space-y-12">
            <!-- Header Blueprint -->
            <header class="bg-gray-950 text-white rounded-[4rem] p-16 shadow-6xl border border-white/5 relative overflow-hidden group">
                <div class="absolute inset-0 bg-indigo-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div class="flex items-center justify-between relative z-10">
                    <div class="flex items-center gap-12">
                        <div class="w-24 h-24 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl rotate-6 group-hover:rotate-0 transition-transform">
                            <i class="fas fa-folder-open text-5xl"></i>
                        </div>
                        <div>
                            <h1 class="text-5xl font-black tracking-tighter leading-none mb-4 uppercase italic">Sijil Matrix</h1>
                            <div class="flex items-center gap-4">
                                <span class="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                                <p class="text-xs font-black text-indigo-400 uppercase tracking-[0.4em] leading-none">Correspondence Cluster: Operational</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex items-center gap-6">
                        <button @click="$emit('new')" class="px-10 py-6 bg-white text-gray-950 rounded-[2rem] font-black uppercase tracking-[0.4em] text-[11px] shadow-2xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 active:scale-95">Initiate Mission</button>
                    </div>
                </div>
            </header>

            <!-- Stats Matrix Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                 <div v-for="stat in stats" :key="stat.label" class="bg-white rounded-[3.5rem] p-12 border border-gray-100 shadow-xl hover:shadow-5xl hover:scale-[1.03] transition-all group">
                     <div :class="stat.color" class="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl group-hover:rotate-12 transition-transform">
                         <i :class="stat.icon" class="text-2xl"></i>
                     </div>
                     <span class="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] block mb-2">{{ stat.label }} Signals</span>
                     <h3 class="text-5xl font-black text-gray-900 leading-none tabular-nums">{{ stat.value }}</h3>
                 </div>
            </div>

            <!-- Visualization Hub: Recent Discovery Signals -->
            <div class="bg-white rounded-[4rem] p-16 border border-gray-100 shadow-xl overflow-hidden relative group">
                 <div class="flex items-center justify-between mb-16 relative z-10">
                      <div>
                          <h4 class="text-2xl font-black text-gray-900 tracking-tighter mb-2">Recent Mission Discovery</h4>
                          <p class="text-gray-400 font-bold text-sm italic">Aggregate signals from the global correspondence matrix.</p>
                      </div>
                      <a href="/sijil/inbox" class="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline px-6 py-3 bg-indigo-50 rounded-full">Explore Inbox</a>
                 </div>
                 
                 <div class="space-y-6">
                      <div v-for="sig in recent" :key="sig.name" @click="$emit('view', sig.name)" class="flex items-center justify-between p-8 bg-gray-50 rounded-[2.5rem] hover:bg-gray-100 transition-all cursor-pointer group/node">
                           <div class="flex items-center gap-8">
                                <div class="w-16 h-16 bg-white rounded-3xl border border-gray-100 flex items-center justify-center text-gray-400 group-hover/node:text-indigo-600 group-hover/node:border-indigo-600 transition-all">
                                     <i class="fas fa-file-invoice text-xl"></i>
                                </div>
                                <div>
                                     <h5 class="text-lg font-black text-gray-900 leading-none mb-2 group-hover/node:text-indigo-600 transition-colors">{{ sig.subject }}</h5>
                                     <p class="text-[10px] font-black text-gray-300 uppercase tracking-widest leading-none">{{ sig.name }} • {{ sig.status }}</p>
                                </div>
                           </div>
                           <div class="text-right">
                                <p class="text-[11px] font-black text-gray-400 tabular-nums leading-none">{{ sig.modified }}</p>
                           </div>
                      </div>
                      <div v-if="!recent.length" class="text-center py-20 text-gray-300 font-black italic uppercase tracking-widest">No Signals Discovered in current session.</div>
                 </div>
            </div>
        </div>
    `,
    props: ['stats', 'recent'],
    emits: ['new', 'view']
};

window.SijilDashboard = SijilDashboard;
