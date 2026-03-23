/**
 * Asilix Sijil - Correspondence Creation Mission Form (Vue 3)
 * High-fidelity form with dynamic type ingestion and Anycast design logic.
 */

const SijilCorrespondenceForm = {
    template: `
        <div class="sijil-matrix fixed inset-0 z-[100] flex items-center justify-center p-10 bg-gray-950/80 backdrop-blur-3xl overflow-y-auto">
            <div class="bg-white rounded-[4rem] max-w-4xl w-full p-20 shadow-6xl border border-gray-100 relative group my-20">
                 <!-- Mission Header Matrix -->
                 <div class="flex items-center justify-between mb-16 relative z-10">
                      <div class="flex items-center gap-8">
                           <div class="w-20 h-20 bg-emerald-600 rounded-[2rem] flex items-center justify-center text-white shadow-2xl rotate-6 group-hover:rotate-0 transition-transform">
                                <i class="fas fa-plus text-3xl"></i>
                           </div>
                           <div>
                                <h2 class="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase italic">{{ docname ? 'Edit Signal Mission' : 'New Correspondence Mission' }}</h2>
                                <p class="text-xs font-black text-emerald-500 uppercase tracking-widest leading-none">Initializing Anycast Record Registry Node...</p>
                           </div>
                      </div>
                      <button @click="$emit('close')" class="w-16 h-16 rounded-full bg-gray-50 text-gray-400 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center text-xl shadow-inner">×</button>
                 </div>

                 <!-- Form Matrix Matrix -->
                 <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                      <div class="form-group space-y-4">
                           <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Type Node</label>
                           <select v-model="form.type" class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-black uppercase text-sm tracking-widest text-gray-700">
                                <option disabled value="">Select Type Node</option>
                                <option v-for="t in types" :key="t.name" :value="t.name">{{ t.type_name }} ({{ t.direction }})</option>
                           </select>
                      </div>

                      <div class="form-group space-y-4">
                           <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Priority Tier</label>
                           <select v-model="form.priority" class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-orange-500/10 font-black uppercase text-sm tracking-widest text-gray-700">
                                <option value="Normal">Normal Discovery</option>
                                <option value="Urgent">Urgent Priority</option>
                                <option value="High">High Priority Mission</option>
                           </select>
                      </div>

                      <div class="form-group space-y-4 md:col-span-2">
                           <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Mission Subject</label>
                           <input v-model="form.subject" type="text" placeholder="Enter signal subject..." class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-black text-lg tracking-tight text-gray-900 placeholder:text-gray-200">
                      </div>

                      <div class="form-group space-y-4">
                           <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Signal Origin (Sender)</label>
                           <input v-model="form.sender" type="text" placeholder="Enter sender node..." class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-black text-sm tracking-widest text-gray-700">
                      </div>

                      <div class="form-group space-y-4">
                           <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Signal Target (Receiver)</label>
                           <input v-model="form.receiver" type="text" placeholder="Enter target node..." class="w-full bg-gray-50 p-6 rounded-[2rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-black text-sm tracking-widest text-gray-700">
                      </div>

                      <div class="form-group space-y-4 md:col-span-2">
                           <label class="text-[10px] font-black text-gray-300 uppercase tracking-widest block px-2">Mission Payload (Content)</label>
                           <textarea v-model="form.content" rows="6" placeholder="Describe the mission context..." class="w-full bg-gray-50 p-8 rounded-[3rem] border border-gray-100 outline-none focus:ring-4 ring-emerald-500/10 font-bold text-gray-700 leading-relaxed"></textarea>
                      </div>
                 </div>

                 <!-- Action Matrix -->
                 <div class="flex items-center justify-between pt-10 border-t border-gray-50 relative z-10">
                      <p class="text-[9px] font-black text-gray-300 uppercase tracking-[0.4em] leading-none mb-2">Protocol Authorization Required</p>
                      <div class="flex gap-6">
                           <button @click="$emit('close')" class="px-10 py-4 bg-gray-50 text-gray-400 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-gray-100 transition-all">Abort Mission</button>
                           <button @click="saveMission" :disabled="saving" class="px-12 py-5 bg-gray-950 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-[11px] shadow-6xl hover:bg-emerald-600 transition-all transform hover:scale-105 active:scale-95">
                                <span v-if="saving" class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                                <span v-else>Commit Initial Mission</span>
                           </button>
                      </div>
                 </div>
            </div>
        </div>
    `,
    props: ['docname'],
    emits: ['close', 'save'],
    data() {
        return {
            form: {
                type: '',
                subject: '',
                priority: 'Normal',
                sender: '',
                receiver: '',
                content: ''
            },
            types: [],
            saving: false
        }
    },
    mounted() {
        this.fetchTypes();
        if (this.docname) this.fetchExistingDoc();
    },
    methods: {
        async fetchTypes() {
             const res = await frappe.call('asilix_sijil.asilix_sijil.api.get_types');
             this.types = res.message || [];
        },
        async fetchExistingDoc() {
             const res = await frappe.call('asilix_sijil.asilix_sijil.api.get_correspondence', { corr_id: this.docname });
             this.form = res.message;
        },
        async saveMission() {
             this.saving = true;
             try {
                const method = this.docname ? 'asilix_sijil.asilix_sijil.api.update_correspondence' : 'asilix_sijil.asilix_sijil.api.create_correspondence';
                const args = this.docname ? { corr_id: this.docname, data: this.form } : { data: this.form };
                await frappe.call({ method, args });
                frappe.show_alert('Signal Mission Committed Successfully.', 'emerald');
                this.$emit('save');
             } finally { this.saving = false }
        }
    }
};

window.SijilCorrespondenceForm = SijilCorrespondenceForm;
