/* ==========================================================================
   Azaadi Movement 2.0 - Core Frontend Script Engine (Dual-Language Enabled)
   ========================================================================== */

// 1. Dual-Language System Explorer Content Matrix
const tabData = {
    en: {
        1: {
            old: "Absolute political control. Citizens only vote once in 5 years with no direct control over loopholed law creation.",
            new: "Direct citizen referencing. Laws are filtered by preinformative judicial scrutiny before implementation with unified Indian identity."
        },
        4: {
            old: "Netao ke jhoothe bhashan aur jhoothe vaade chalte rehte hain. Janta 5 saal tak bina kisi counter power ke majboor rehti hai.",
            new: "Annual Digital Vote based on verified promises tracker. If performance falls below configurations, the seat is reset instantly."
        },
        5: {
            old: "Judges appoint judges (Collegium System). Retirement ke baad political posts aur ministries reward ke roop mein milti hain.",
            new: "CJI election handled transparently via neutral consensus panel. Strict lifetime ban on joining any active political party or ministry."
        },
        6: {
            old: "Bureaucrats are bullied by ruling politicians. Frequent revenge transfers force compliance, keeping system records opaque.",
            new: "Administrative execution body is insulated from political transfers. Rigorous independent public audit on finance & interactions."
        }
    },
    hi: {
        1: {
            old: "पूर्ण राजनीतिक नियंत्रण। नागरिक 5 साल में केवल एक बार मतदान करते हैं, बीच में कानूनों के लूपहोल्स पर कोई नियंत्रण नहीं होता।",
            new: "प्रत्यक्ष नागरिक जनमत संग्रह। कोई भी कानून बनने से पहले न्यायिक समीक्षा (Judicial Scrutiny) से गुजरेगा और पहचान सिर्फ 'भारतीय' होगी।"
        },
        4: {
            old: "नेताओं के झूठे वादे और भाषण चलते रहते हैं। जनता 5 साल तक बिना किसी वापस बुलाने के अधिकार (Counter Power) के लाचार रहती है।",
            new: "वार्षिक डिजिटल वादा ट्रैकर। यदि जनप्रतिनिधि का प्रदर्शन तय मापदंडों से नीचे गिरा, तो डिजिटल वोटिंग द्वारा सीट तुरंत खाली कर दी जाएगी।"
        },
        5: {
            old: "जज ही जजों की नियुक्ति करते हैं (कोलेजियम सिस्टम)। सेवानिवृत्ति के बाद राजनीतिक पद और मंत्रालयों के प्रलोभन बने रहते हैं।",
            new: "मुख्य न्यायाधीश (CJI) का चयन निष्पक्ष पैनल द्वारा पारदर्शी रूप से होगा। सेवानिवृत्ति के बाद किसी भी राजनीतिक दल या मंत्रालय से जुड़ने पर पूर्ण प्रतिबंध।"
        },
        6: {
            old: "प्रशासनिक अधिकारियों को सत्ताधारी नेताओं द्वारा डराया जाता है। ईमानदार अधिकारियों के बार-बार तबादले करके रिकॉर्ड्स को अपारदर्शी रखा जाता है।",
            new: "प्रशासनिक व्यवस्था राजनीतिक हस्तक्षेप और ट्रांसफर से सुरक्षित रहेगी। उनके वित्तीय रिकॉर्ड और लोक-संवाद का स्वतंत्र ऑडिट होगा।"
        }
    }
};

const pillarNames = {
    en: {
        1: "Preamble Sthiti & One Identity",
        2: "Restructuring of Absolute Laws",
        3: "Direct Citizen Referendums",
        4: "Subsidiary Active (Right to Recall)",
        5: "Accountable Judicial Scrutiny",
        6: "Protected Administration Audit"
    },
    hi: {
        1: "प्रस्तावना की स्थिति एवं अखंड भारतीय पहचान",
        2: "सशक्त और सर्वोपरि कानूनों का ढांचा",
        3: "प्रत्यक्ष नागरिक जनमत संग्रह प्रणाली",
        4: "सक्रिय प्रतिनिधित्व (राइट टू रिकॉल)",
        5: "पारदर्शी एवं जवाबदेह न्यायिक समीक्षा",
        6: "सुरक्षित प्रशासनिक सार्वजनिक ऑडिट"
    }
};

/**
 * Handles tab switching in the System Comparison Section
 * @param {number} pillarNum - The ID of the selected pillar
 */
function switchTab(pillarNum) {
    window.currentActiveTab = pillarNum; // Cache active state globally
    
    // Determine active interface language state dynamically
    const isHindi = document.body.classList.contains('hindi-mode');
    const langKey = isHindi ? 'hi' : 'en';

    // Active tabs button visual states reset
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-accent-green', 'text-black');
        btn.classList.add('text-zinc-400');
    });

    const activeBtn = document.getElementById(`tab-btn-${pillarNum}`);
    if (activeBtn) {
        activeBtn.classList.add('bg-accent-green', 'text-black');
    }
    
    const contentArea = document.getElementById('tab-content-area');
    if (contentArea && tabData[langKey][pillarNum]) {
        const titleOld = langKey === 'hi' ? 'आज की दोषपूर्ण व्यवस्था' : 'Legacy System Specs';
        const titleNew = langKey === 'hi' ? 'आज़ादी 2.0 फ्रेमवर्क' : 'Azaadi 2.0 Architecture';

        contentArea.innerHTML = `
            <div class="p-6 border border-zinc-900 bg-black/40 opacity-0 animate-[fadeIn_0.3s_ease-out_forwards]">
                <h4 class="text-xs font-bold tracking-widest uppercase accent-orange mb-3">${titleOld}</h4>
                <p class="text-zinc-400 text-sm leading-relaxed">${tabData[langKey][pillarNum].old}</p>
            </div>
            <div class="p-6 border border-accent-green bg-zinc-950 opacity-0 animate-[fadeIn_0.3s_ease-out_forwards]">
                <h4 class="text-xs font-bold tracking-widest uppercase accent-green mb-3">${titleNew}</h4>
                <p class="text-white text-sm leading-relaxed font-semibold">${tabData[langKey][pillarNum].new}</p>
            </div>
        `;
    }
}

/**
 * Fetches real-time consensus dashboard metric states from Flask Backend server API
 */
async function loadDashboardMetrics() {
    const isHindi = document.body.classList.contains('hindi-mode');
    const langKey = isHindi ? 'hi' : 'en';

    try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        
        if (data.status === 'success') {
            const supporterDisplay = document.getElementById('total-supporters-count');
            if (supporterDisplay) {
                const labelSuffix = langKey === 'hi' ? ' नागरिक' : ' Citizens';
                supporterDisplay.innerText = Number(data.total_supporters).toLocaleString('en-IN') + labelSuffix;
            }
            
            const container = document.getElementById('voting-pillars-container');
            if (container) {
                container.innerHTML = '';
                
                for (let i = 1; i <= 6; i++) {
                    const stats = data.pillars[i] || { yes: 0, no: 0 };
                    const total = stats.yes + stats.no;
                    const yesPercentage = total > 0 ? Math.round((stats.yes / total) * 100) : 50;
                    
                    const btnYesLabel = langKey === 'hi' ? 'हाँ' : 'YES';
                    const btnNoLabel = langKey === 'hi' ? 'नहीं' : 'NO';
                    const supportLabel = langKey === 'hi' ? 'जन समर्थन' : 'Public Support';
                    const dissentLabel = langKey === 'hi' ? 'असंतोष' : 'Dissent';

                    const blockHtml = `
                        <div class="border-b border-zinc-900/50 pb-6 last:border-none last:pb-0">
                            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
                                <h3 class="font-bold text-sm uppercase tracking-wider text-zinc-300">Pillar 0${i}: ${pillarNames[langKey][i]}</h3>
                                <div class="flex gap-2">
                                    <button onclick="castSystemVote(${i}, 'yes')" class="px-4 py-1.5 text-xs font-bold bg-zinc-900 border border-zinc-800 hover:border-accent-green hover:text-accent-green text-white transition-all duration-200">${btnYesLabel} (${stats.yes})</button>
                                    <button onclick="castSystemVote(${i}, 'no')" class="px-4 py-1.5 text-xs font-bold bg-zinc-900 border border-zinc-800 hover:border-accent-orange hover:text-accent-orange text-white transition-all duration-200">${btnNoLabel} (${stats.no})</button>
                                </div>
                            </div>
                            <div class="w-full bg-zinc-900 h-2 rounded-none overflow-hidden flex">
                                <div class="bg-accent-green h-full transition-all duration-500" style="width: ${yesPercentage}%"></div>
                                <div class="bg-accent-orange h-full transition-all duration-500" style="width: ${100 - yesPercentage}%"></div>
                            </div>
                            <div class="flex justify-between text-[10px] text-zinc-500 uppercase font-bold tracking-widest mt-1">
                                <span>${supportLabel}: ${yesPercentage}%</span>
                                <span>${dissentLabel}: ${100 - yesPercentage}%</span>
                            </div>
                        </div>
                    `;
                    container.innerHTML += blockHtml;
                }
            }
        }
    } catch (error) {
        console.warn("Backend engine offline. Running standalone client sandbox visualization.");
        const supporterDisplay = document.getElementById('total-supporters-count');
        if (supporterDisplay) {
            supporterDisplay.innerText = langKey === 'hi' ? "10,000,000+ नागरिक" : "10,000,000+ Citizens";
        }
    }
}

async function castSystemVote(pillarId, voteType) {
    try {
        const response = await fetch('/api/vote', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pillar_id: pillarId, vote_type: voteType })
        });
        const result = await response.json();
        if (result.status === 'success') {
            loadDashboardMetrics();
        }
    } catch (error) {
        const msg = document.body.classList.contains('hindi-mode') 
            ? "वोट सबमिट करने में विफल। डेटाबेस को कनेक्ट करने के लिए अपना Flask सर्वर चलाएं।" 
            : "Vote processing failed. Launch your active Flask server app architecture to store entries.";
        alert(msg);
    }
}

// 3. System Startup Bootstrap Initialization Execution Routine
document.addEventListener('DOMContentLoaded', () => {
    switchTab(1);
    loadDashboardMetrics();
});