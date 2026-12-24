// ===== BRAINFIT APP: FINAL RELIABILITY V5 =====
console.log("BrainFit: Script booting...");

// 1. DATA (SITE_DATA for grid, TESTIMONIALS for slider)
var SITE_DATA = {
  social: {
    badges: ["Üniversitelerde araştırılmış program", "Kişiye özel plan", "20+ yıllık marka", "İzmir merkezli uzman ekip"],
    quotes: [
      { text: "Oğlumun dikkati 6. haftada belirgin şekilde arttı; öğretmeni fark etti.", name: "Ayşe K.", role: "İlkokul velisi" },
      { text: "Üniversite sınavı hazırlığında odak sürem 2 katına çıktı.", name: "Mert D.", role: "12. sınıf öğrenci" },
      { text: "Online seanslarla bile oğlumun planlama becerileri ve hafızası belirginleşti.", name: "Mehmet A.", role: "8. sınıf velisi" },
      { text: "Haftada iki seansla odaklanma süresi uzadı, ödevlere direnç azaldı.", name: "İlker S.", role: "4. sınıf velisi" },
      { text: "Dikkat egzersizleri sonrası sınavda süre yönetimi çok iyileşti.", name: "Gizem Y.", role: "YKS velisi" },
      { text: "Küçük yaşta başladık, el-göz koordinasyonu ve dil gelişimi hızlandı.", name: "Esra B.", role: "Okul öncesi velisi" },
      { text: "Takip raporları sayesinde evde ne yapacağımızı net biliyoruz; süreç şeffaf.", name: "Hakan T.", role: "7. sınıf velisi" }
    ]
  },
  problems: [
    "Ders çalışırken hızla dikkat dağılıyor",
    "Okuduğunu anlamada ve hafızada zorluk",
    "Sınav ve sunumlarda heyecanlanmak, kendine güvenmekte zorlanmak",
    "El-göz koordinasyonu ve el yazısında zorlanmak",
    "Bildiği soruda dikkati dağılıp yanlış yapıyor"
  ],
  programs: [
    { name: "Brainfit Baby Programı", ages: "0-3 yaş", benefits: ["Erken beyin gelişimi uyarımı", "Duyusal motor beceriler", "Motor beceri gelişimi", "Ebeveyn rehberliği", "Dil gelişimi"], cta: "Bilgi Al" },
    { name: "Brainfit Scholar Programı", ages: "4-99 yaş", benefits: ["Dikkat becerileri", "Okuduğunu anlama & hız", "Odaklanma ve sınava hazırlık becerileri", "Ev ödevinde bağımsızlık", "Hafıza ve öğrenme becerileri"], cta: "Bilgi Al" }
  ],
  process: [
    "Zihin Check-Up: <br>dikkat, hareket, duygu & işitsel/görsel beceri profili",
    "Kişisel egzersiz planı: <br>4 aylık, haftada 2 seans",
    "Takip ve haftalık geri bildirim",
    "Ölçme - değerlendirme ve gelişim görüşmesi"
  ],
  faq: [
    { q: "Çocuğum neden derslerde motivasyonsuz görünüyor?", a: "Bunun birden fazla nedeni olabilir: konunun zor gelmesi, çabuk dağılmak ya da hata yapmaktan çekinmek gibi. Biz önce öğrenme becerilerinin profilini çıkarıp hangi becerilere çalışacağımızı birlikte belirliyoruz." },
    { q: "İçsel ve dışsal motivasyon farkı ne?", a: "İçsel motivasyon merak ve öğrenme isteğinden, dışsal motivasyon ödül/not gibi etkenlerden gelir; ikisinin dengesi öğrenmeyi destekler." },
    { q: "İlkokula hazır mı, nasıl anlarım?", a: "Rutinleri takip edebilme, duygularını ifade etme, kısa süre odaklanabilme ve akranlarıyla iletişim temel göstergelerdir. CognitiveMAP ile okula hazırlık becerilerine birlikte bakabiliriz." },
    { q: "Okula hazırlığa ne zaman başlamalıyım?", a: "Okul öncesi yıllar iyi bir başlangıç dönemidir; BrainFit Baby ve Scholar programları oyun temelli egzersizlerle temel becerileri destekler." },
    { q: "Dikkat ve odaklanma becerileri çalışarak geliştirilebilir mi?", a: "Programımızda dikkat ve odaklanma becerileri üzerinde düzenli egzersizlerle çalışıyoruz; sonuçlar kişiden kişiye değişir. BrainFit'te gelişim uygulamaları yapılır; tıbbi tanı veya tedavi hizmeti verilmez. Sağlıkla ilgili bir sorunuz varsa doktorunuza danışın." },
    { q: "Hangi uygulamaları yapıyorsunuz?", a: "Programlarımızda Fast ForWord, BrainFit zihin egzersizleri ve hareket temelli ilkel refleks entegrasyonu uygulamaları yer alır. Plan, kişinin beceri profiline göre hazırlanır." },
    { q: "Kullandığınız programlar araştırıldı mı?", a: "Programlarımızdan Fast ForWord, aralarında Stanford, MIT ve Harvard Tıp Fakültesi'nden araştırmacıların da bulunduğu ekiplerin hakemli dergilerde yayımlanan çalışmalarında incelenmiştir. Bu, üniversitelerin programı onayladığı anlamına gelmez. Sonuçlar çalışmadan çalışmaya ve kişiden kişiye değişir. Kaynaklar: <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC151431/\" target=\"_blank\" rel=\"noopener\" class=\"consent-link\">PNAS, 2003</a>, <a href=\"https://pubmed.ncbi.nlm.nih.gov/17943007/\" target=\"_blank\" rel=\"noopener\" class=\"consent-link\">Restorative Neurology and Neuroscience, 2007</a>, <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC3061204/\" target=\"_blank\" rel=\"noopener\" class=\"consent-link\">Journal of Child Psychology and Psychiatry, 2011</a>.<br><br>BrainFit zihin egzersizleri, 2017'de yayımlanan ve İzmir'deki BrainFit merkezlerinde 60 ilkokul öğrencisiyle yapılan bir çalışmada incelenmiştir. Dört ay egzersiz yapan 32 öğrencinin dikkat testi puanları, yapmayan 28 öğrencininkinden yüksek bulunmuş; görsel hızda fark görülmemiştir. Çalışma küçüktür ve gruplar rastgele oluşturulmamıştır. Kaynak: <a href=\"https://iiste.org/Journals/index.php/JEP/article/view/39738\" target=\"_blank\" rel=\"noopener\" class=\"consent-link\">Çetin, Uysal ve İşeri, 2017</a>." },
    { q: "CognitiveMAP nedir?", a: "Görsel, işitsel, dikkat-hafıza, hareket ve duygu düzenleme becerilerinin profilini çıkaran bir beceri değerlendirmesidir. Tıbbi bir test değildir; kişiye özel egzersiz planını hazırlamak için kullanılır." },
    { q: "Utangaç çocuk okulda zorlanır mı?", a: "Her utangaç çocuk zorlanmaz; bazı çocukların ısınmak için daha çok zamana ihtiyacı olur. Programımızda duygularını ifade etme ve özgüven becerileri üzerinde de çalışıyoruz." }
  ]
};

// 2. LONG TESTIMONIALS (Restored the 2 long original ones)
var TESTIMONIALS = [
  { 
    text: "Brainfit ailesiyle tanışmamız nasıl oldu biliyor musunuz? Oğlum 4 yaşındaydı. Hayatımızdaki dönüm noktalarından... Çocuğunu isteyerek doğurup dünyaya getiren anneler, çocuklarına çok emek verirler. Çocuğunuz küçükken ona yapacağınız dokunuşlarla ne kadar ileriye gideceğine tanık oluyorsunuz. İşte bunların en başında geliyor Brainfit ailesi. İyi ki varsınız. İyi ki sizleri tanıdım. Oğlum şimdi burslu bir okulda okuyor. Tam 11 yaşında. Teşekkürler.", 
    name: "Bayan MD", 
    role: "11 yaşındaki çocuğun annesi." 
  },
  { 
    text: "Brainfit’le tanıştığımızda kızım ilkokuldaydı. Akademik ve sosyal açıdan sıkıntılar yaşıyorduk. Brainfit ile birlikte çok yol katettik. Brainfit’in bize ilk kazandırdığı şey sorumluluk. Kızımı daha önce derslerine oturtamazken Brainfit’ten sonra derslerini yapmadan uyumaz oldu farkındalığı arttı. Şimdi 6. sınıfa geçti matematik en sevdiği dersler arasında. Brainfit + Aile = Mutlu Başarılı Çocuk 🤗 Teşekkürler Brainfit Ailesi sizi seviyoruz ❤️", 
    name: "Bayan FS", 
    role: "İlkokul velisi" 
  }
];

// 3. CONFIG
var SUPABASE_URL = 'https://nthegxecvlonzzlleltn.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50aGVneGVjdmxvbnp6bGxlbHRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM4Mzk0NTQsImV4cCI6MjA4OTQxNTQ1NH0.pGnDJMxPo9qgApXs8reTzKd6wqj8EQi9nz-LrXOevzM';
var supabase_client = null;

function getSB() {
  if (supabase_client) return supabase_client;
  if (window.supabase) {
    try {
      supabase_client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      return supabase_client;
    } catch (e) { console.error("Supabase init error:", e); }
  }
  return null;
}

// 4. HYDRATION ENGINE
function hydrate() {
  console.log("BrainFit: Hydration start.");
  var d = SITE_DATA;

  // Badges
  var bRow = document.getElementById('badges');
  if (bRow) {
    bRow.innerHTML = '';
    for (var i=0; i<d.social.badges.length; i++) {
        var span = document.createElement('span');
        span.className = 'badge';
        span.textContent = d.social.badges[i];
        bRow.appendChild(span);
    }
  }

  // Social Grid (The 10 short quotes)
  var qGrid = document.getElementById('quotes');
  if (qGrid) {
    qGrid.innerHTML = '';
    for (var j=0; j<d.social.quotes.length; j++) {
        var q = d.social.quotes[j];
        var div = document.createElement('div');
        div.className = 'quote';
        div.innerHTML = '<p>"' + q.text + '"</p><div class="name">' + q.name + '</div><div class="role">' + q.role + '</div>';
        qGrid.appendChild(div);
    }
  }

  // Problems
  var pRow = document.getElementById('problems');
  if (pRow) {
    pRow.innerHTML = '';
    for (var k=0; k<d.problems.length; k++) {
        var ps = document.createElement('span');
        ps.className = 'pill';
        ps.textContent = d.problems[k];
        pRow.appendChild(ps);
    }
  }

  // Programs
  var pGrid = document.getElementById('programGrid');
  if (pGrid) {
    pGrid.innerHTML = '';
    var iconMap = {
      'Brainfit Baby Programı': 'images/baby_bw.png',
      'Brainfit Scholar Programı': 'images/baby-icon.webp'
    };
    for (var l=0; l<d.programs.length; l++) {
        var prog = d.programs[l];
        var card = document.createElement('div');
        card.className = 'program';
        var html = '<div class="program-head">';
        html += '<div class="program-icon-wrap"><img class="program-icon" src="' + (iconMap[prog.name] || 'images/baby-icon.webp') + '" /></div>';
        html += '<div><div class="ages">' + prog.ages + '</div><h3>' + prog.name + '</h3></div></div>';
        html += '<ul>' + prog.benefits.map(function(b) { return '<li>' + b + '</li>'; }).join('') + '</ul>';
        html += '<a class="ghost" href="#lead">' + prog.cta + '</a>';
        card.innerHTML = html;
        pGrid.appendChild(card);
    }
  }

  // Process
  var prList = document.getElementById('process');
  if (prList) {
    prList.innerHTML = '';
    var icons = [
      '<img src="images/zihin-checkup.png" style="width:80%; height:80%; object-fit:contain;">',
      '<svg viewBox="0 0 24 24" width="32" height="32"><path d="M9 5h6M9 9h6M9 13h4M7 3h10a2 2 0 0 1 2 2v14l-4-2-4 2-4-2-4 2V5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
      '<svg viewBox="0 0 24 24" width="32" height="32"><path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 0 3 3m-3-3-3 3M12 2v2m0 16v2m8-10h2M2 12h2m15.657-5.657-1.414 1.414M7.757 16.243l-1.414 1.414m0-12.728 1.414 1.414m11.486 11.486-1.414-1.414" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
      '<svg viewBox="0 0 24 24" width="32" height="32"><path d="M4 19h16M6 17V7m4 10V5m4 12V9m4 10v-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
    ];
    for (var n=0; n<d.process.length; n++) {
        var li = document.createElement('li');
        li.innerHTML = '<div class="process-icon">' + icons[n] + '</div><div class="process-text">' + d.process[n] + '</div>';
        prList.appendChild(li);
    }
  }
  
  // SSS / FAQ
  var faq = document.getElementById('faq');
  if (faq && d.faq) {
    faq.innerHTML = '';
    for (var y=0; y<d.faq.length; y++) {
        var item = d.faq[y];
        var div = document.createElement('div');
        div.className = 'faq-item';
        div.innerHTML = '<h4>' + item.q + '</h4><p>' + item.a + '</p>';
        faq.appendChild(div);
    }
  }
  
  console.log("BrainFit: Hydration complete.");
}

// 5. UTILS & HANDLERS
function formatPh(val) {
  var digits = val.replace(/\D/g, '').slice(0, 11);
  var p = [digits.slice(0, 4), digits.slice(4, 7), digits.slice(7, 9), digits.slice(9, 11)];
  return p.filter(function(x){ return x; }).join(' ').trim();
}

function readCookie(name) {
  var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  if (!m) return undefined;
  try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
}

// OpenAI reklam eşleştirme kodları; ziyaretçi çerezleri reddettiyse boş döner
function openaiRefs() {
  try {
    if (localStorage.getItem('bf_cookie_choice_v1') === 'rejected') return {};
  } catch (e) { return {}; }
  return { oppref: readCookie('__oppref'), obref: readCookie('__obref') };
}

// Başvuruyu OpenAI Ads'e bildirir. Buradaki bir hata formu asla engellememeli.
function reportLead(leadId) {
  try {
    if (localStorage.getItem('bf_cookie_choice_v1') === 'rejected') return;
    sessionStorage.setItem('bf_lead_event_id', leadId); // teşekkür sayfasındaki pixel kullanır
    var refs = openaiRefs();
    navigator.sendBeacon(SUPABASE_URL + '/functions/v1/openai-lead', JSON.stringify({
      lead_id: leadId, oppref: refs.oppref, obref: refs.obref
    }));
  } catch (e) { console.error('OpenAI bildirimi gönderilemedi', e); }
}

async function onFormSub(e) {
  e.preventDefault();
  var f = e.target;
  var c1 = f.querySelector('input[name="kvkk"]');
  var c2 = f.querySelector('input[name="kvkk_notice"]');
  if (!c1.checked || !c2.checked) { alert('Lütfen tüm onay kutularını işaretleyin.'); return; }
  var phVal = f.phone.value.replace(/\D/g, '');
  if (phVal.length !== 11) { alert('Lütfen 11 haneli telefon numaranızı girin (05xx)'); return; }
  var btn = f.querySelector('button[type="submit"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Gönderiliyor...'; }
  var payload = { name: f.name.value, phone: f.phone.value, email: f.email.value, city: f.city.value, applicant_type: f.applicantType.value };
  // Kayıt kimliği, OpenAI'da tarayıcı ve sunucu olaylarının tek dönüşüm sayılmasını sağlar
  var leadId = window.crypto && crypto.randomUUID ? crypto.randomUUID() : null;
  if (leadId) payload.id = leadId;
  // Randevu alınırsa reklamla eşleştirmek için; çerezleri reddedenlerde boş kalır
  var refs = openaiRefs();
  if (refs.oppref) payload.oppref = refs.oppref;
  if (refs.obref) payload.obref = refs.obref;
  try {
    var sb = getSB();
    if (sb) {
      var res = await sb.from('leads').insert([payload]);
      if (res.error) throw res.error;
      if (leadId) reportLead(leadId);
      
      // Redirect to thank you page for Google Ads conversion tracking
      window.location.href = 'tesekkur-ederiz.html';
    } else { throw new Error('No SB'); }
  } catch (err) { console.error(err); alert('Hata oluştu.'); if (btn) { btn.disabled = false; btn.textContent = 'Formu Gönder'; } }
}

// 6. BOOT & SLIDER
function boot() {
  console.log("BrainFit: Booting...");
  hydrate();

  // Testimonial Slider (Only the 2 long ones)
  var tIdx = 0;
  var txt = document.getElementById('testimonialText');
  var auth = document.getElementById('testimonialAuthor');
  var dts = document.getElementById('testimonialDots');
  function updateT(idx) {
    if (!txt || !auth || !dts) return;
    txt.textContent = TESTIMONIALS[idx].text;
    auth.textContent = TESTIMONIALS[idx].name + " - " + TESTIMONIALS[idx].role;
    dts.innerHTML = '';
    for (var i=0; i<TESTIMONIALS.length; i++) {
        var dot = document.createElement('div');
        dot.className = 'dot' + (i === idx ? ' active' : '');
        dot.onclick = (function(ii) { return function() { tIdx = ii; updateT(tIdx); }; })(i);
        dts.appendChild(dot);
    }
  }
  updateT(tIdx);
  if (document.getElementById('nextTestimonial')) document.getElementById('nextTestimonial').onclick = function() { tIdx = (tIdx + 1) % TESTIMONIALS.length; updateT(tIdx); };
  if (document.getElementById('prevTestimonial')) document.getElementById('prevTestimonial').onclick = function() { tIdx = (tIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; updateT(tIdx); };

  // Other listeners
  var ph = document.getElementById('phoneInput');
  if (ph) ph.addEventListener('input', function(e) { e.target.value = formatPh(e.target.value); });
  if (document.getElementById('leadForm')) document.getElementById('leadForm').addEventListener('submit', onFormSub);
  // Video
  document.querySelectorAll('.video-thumb').forEach(function(el) {
    el.onclick = function(e) {
      e.preventDefault();
      var m = this.href.match(/(?:youtu\.be\/|youtube\.com\/(?:v\/|u\/\w\/|embed\/|watch\?v=))([^#&?]*)/);
      if (m && m[1].length === 11) this.innerHTML = '<iframe style="position: absolute; top:0; left:0; width:100%; height:100%; z-index:10;" src="https://www.youtube.com/embed/' + m[1] + '?autoplay=1" frameborder="0" allowfullscreen></iframe>';
    };
  });

  console.log("BrainFit: App Ready.");
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
