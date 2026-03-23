/**
 * Asilix Sijil - Correspondence Signal Detailed Discovery (Vue 3)
 * High-fidelity detail view with historical action telemetry.
 */

const SijilCorrespondenceDetail = {
    template: `
        <div class="sijil-matrix p-12 max-w-[1600px] mx-auto space-y-12">
            <!-- Header Blueprint -->
            <header class="bg-gray-950 text-white rounded-[4rem] p-16 shadow-6xl border border-white/5 relative overflow-hidden group">
                <div class="absolute inset-0 bg-indigo-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div class="flex items-center justify-between relative z-10 px-8">
                    <div class="flex items-center gap-10">
                        <div class="w-20 h-20 bg-white/5 rounded-3xl border border-white/20 flex items-center justify-center text-white italic font-black text-2xl rotate-6 group-hover:rotate-0 transition-transform">#</div>
                        <div>
                            <p class="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] leading-none mb-4">Signal Node Discovery: {{ doc.serial }}</p>
                            <h1 class="text-5xl font-black tracking-tighter leading-none mb-2 uppercase italic">{{ doc.subject }}</h1>
                        </div>
                    </div>
                </div>
            </header>

            <!-- Metadata Matrix Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-7 gap-10">
                 <!-- Main Content Matrix -->
                 <div class="lg:col-span-5 space-y-10">
                      <div class="bg-white rounded-[4rem] p-16 border border-gray-100 shadow-xl overflow-hidden relative group">
                           <div class="flex items-center justify-between mb-16 relative z-10">
                                <div>
                                     <h4 class="text-2xl font-black text-gray-900 tracking-tighter mb-2 italic">Signal Payload (Content)</h4>
                                     <p class="text-gray-400 font-bold text-sm">Synchronized context for the current discovery mission.</p>
                                </div>
                                <div class="px-8 py-3 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full">{{ doc.status }}</div>
                           </div>
                           <div class="text-lg font-bold text-gray-700 leading-relaxed py-10 border-t border-gray-50 whitespace-pre-wrap">{{ doc.content || 'No Content Discovered in mission payload.' }}</div>
                      </div>

                      <!-- Attachment Matrix -->
                      <div class="bg-white rounded-[4rem] p-12 border border-gray-100 shadow-xl group">
                           <h4 class="text-xl font-black text-gray-900 tracking-tighter mb-10 italic uppercase px-4">Anycast Attachments</h4>
                           <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div v-for="att in doc.attachments" :key="att.name" class="p-6 bg-gray-50 rounded-[2.5rem] border border-gray-100 hover:bg-gray-100 hover:border-indigo-600/30 transition-all flex items-center gap-6 cursor-pointer group/att">
                                     <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 group-hover/att:text-indigo-600 transition-all">
                                          <i class="fas fa-file-pdf text-xl"></i>
                                     </div>
                                     <div class="overflow-hidden">
                                          <p class="text-xs font-black text-gray-900 truncate group-hover/att:text-indigo-600 transition-all">{{ att.file_name }}</p>
                                          <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest">Discovery Document</p>
                                     </div>
                                </div>
                           </div>
                           <div v-if="!doc.attachments?.length" class="text-center py-10 text-gray-300 font-black italic uppercase tracking-widest text-xs">No Discovery Files Found.</div>
                      </div>
                 </div>

                 <!-- Sidebar History & Actions Hub -->
                 <div class="lg:col-span-2 space-y-10">
                      <!-- Workflow Actions Hub -->
                      <div class="bg-white rounded-[4rem] p-12 border border-gray-100 shadow-xl overflow-hidden relative group">
                           <h4 class="text-xl font-black text-gray-900 tracking-tighter mb-10 italic uppercase">Actions Hub</h4>
                           <div class="flex flex-col gap-6 pt-4">
                                <button v-if="doc.status === 'Draft'" @click="submit" class="w-full py-6 bg-indigo-600 text-white rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:scale-105 active:scale-95 transition-all">Submit Mission</button>
                                <button v-if="doc.status !== 'Completed' && doc.status !== 'Archived'" @click="forward" class="w-full py-6 bg-gray-900 text-white rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-emerald-600 transition-all">Forward Signal</button>
                                <button v-if="doc.status === 'In Progress'" @click="complete" class="w-full py-6 bg-emerald-600 text-white rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:scale-105 transition-all">Settle & Complete</button>
                                <button v-if="doc.status !== 'Cancelled'" @click="cancel" class="w-full py-6 bg-red-50 text-red-600/30 font-black uppercase tracking-[0.3em] text-[10px] hover:bg-red-500 hover:text-white transition-all rounded-[2.5rem]">Abort Mission</button>
                           </div>
                      </div>

                      <!-- Historical Discovery Matrix -->
                      <div class="bg-gray-900 rounded-[4rem] p-12 border border-white/5 shadow-6xl text-white overflow-hidden relative">
                           <div class="absolute inset-0 bg-indigo-500/5 blur-3xl"></div>
                           <h4 class="text-xl font-black tracking-tighter mb-10 italic uppercase relative z-10 px-4">Action History</h4>
                           <div class="space-y-10 relative z-10 px-4">
                                <div v-for="action in doc.actions" :key="action.name" class="flex gap-6 items-start relative pb-10 last:pb-0 group/hist">
                                     <div class="w-1 h-full bg-white/5 absolute left-3 top-0 group-last/hist:hidden"></div>
                                     <div class="w-6 h-6 rounded-full bg-white/10 border-4 border-gray-900 relative z-10 group-hover/hist:bg-indigo-600 group-hover/hist:scale-125 transition-all flex items-center justify-center">
                                          <div class="w-1 h-1 rounded-full bg-white"></div>
                                     </div>
                                     <div>
                                          <p class="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-2 leading-none">{{ action.action_type }} • {{ action.user }}</p>
                                          <p class="text-xs font-bold text-white/80 leading-relaxed group-hover/hist:text-white transition-colors">{{ action.comment }}</p>
                                          <p class="text-[9px] font-black text-white/30 uppercase tracking-widest mt-4 tabular-nums">{{ action.action_date }}</p>
                                     </div>
                                </div>
                           </div>
                      </div>
                 </div>
            </div>
        </div>
    `,
    props: ['docname'],
    data() {
        return {
            doc: { attachments: [], actions: [] }
        }
    },
    mounted() {
        this.fetchDoc();
    },
    methods: {
        async fetchDoc() {
             const res = await frappe.call('asilix_sijil.asilix_sijil.api.get_correspondence', { corr_id: this.docname });
             this.doc = res.message;
        },
        async submit() {
             await frappe.call('asilix_sijil.asilix_sijil.api.submit_correspondence', { corr_id: this.docname });
             this.fetchDoc();
             frappe.show_alert('Signal Mission Submitted to the Matrix.', 'indigo');
        },
        async forward() {
             frappe.show_alert('Discovery Forwarding Mission Initiated...', 'indigo');
             // Logic for forward dialog
        },
        async complete() {
             await frappe.call('asilix_sijil.asilix_sijil.api.complete_correspondence', { corr_id: this.docname });
             this.fetchDoc();
             frappe.show_alert('Mission Accomplished: Correspondence Settled.', 'emerald');
        },
        async cancel() {
             await frappe.call('asilix_sijil.asilix_sijil.api.cancel_correspondence', { corr_id: this.docname });
             this.fetchDoc();
             frappe.show_alert('Mission Aborted: Correspondence Cancelled.', 'red');
        }
    }
};

window.SijilCorrespondenceDetail = SijilCorrespondenceDetail;
