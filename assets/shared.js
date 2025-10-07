
(function(w){
  const D={ar:{title:"منصة حصيف — Hasseef",tag:"البوابة الوطنية للتكامل التنموي",about:"عن المنصة",privacy:"الخصوصية",terms:"الاتفاقية",contact:"تواصل",lang:"اللغة",cta:"ابدأ الآن",accounts:"أنواع الحسابات",partners:"الشركاء الاستراتيجيون",hero:"نربط التحديات بالحلول والتمويل والتنفيذ وقياس الأثر — عبر حسابات لكل قطاع وشركاء استراتيجيين.",kps:"مشاريع",kpf:"تمويل",kpe:"فعاليات",kv:"متطوعون",ki:"متدربون",services:"خدمات الحساب"},en:{title:"Hasseef Platform",tag:"National Gateway for Developmental Integration",about:"About",privacy:"Privacy",terms:"Terms",contact:"Contact",lang:"Language",cta:"Get Started",accounts:"Accounts",partners:"Strategic Partners",hero:"Linking challenges with solutions, funding, execution and impact — via role-based accounts and strategic partners.",kps:"Projects",kpf:"Funding",kpe:"Events",kv:"Volunteers",ki:"Interns",services:"Account Services"}};
  const ACC={ar:{gov:"الجهات الحكومية",emirate:"الإمارات",private:"القطاع الخاص",nonprofit:"القطاع غير الربحي",university:"الجامعات",individual:"الأفراد",donor:"الجهات المانحة",partners_acc:"الشركاء الاستراتيجيون"},en:{gov:"Government",emirate:"Emirates",private:"Private Sector",nonprofit:"Nonprofit",university:"Universities",individual:"Individuals",donor:"Donors",partners_acc:"Strategic Partners"}};
  const PART=["sdb","monshaat","ncnp","hrsd","mc","mep","rdia","ndf","asda","adaa"];
  const $=(s,r=document)=>r.querySelector(s);
  const kpi=(t,v)=>`<div class="kpi"><div class="text-sm">${t}</div><div class="text-2xl font-extrabold">${v}</div></div>`;
  async function data(){try{const r=await fetch("./assets/demo.json?v=2");return await r.json()}catch{return{}}}
  function header(l){const t=D[l];return `<header class="header"><div class="container py-3 flex items-center justify-between"><a class="flex items-center gap-3" href="./"><img class="logo" src="./assets/hasseef-logo.svg" alt="حصيف"><div><div class="text-xl font-extrabold">${t.title}</div><div class="text-xs text-slate-500">${t.tag}</div></div></a><nav class="hidden md:flex items-center gap-2 text-sm"><a class="btn" href="./about.html">${t.about}</a><a class="btn" href="./privacy.html">${t.privacy}</a><a class="btn" href="./terms.html">${t.terms}</a><a class="btn" href="./contact.html">${t.contact}</a><div class="btn" id="langBtn">${t.lang}</div></nav></div></header>`}
  function social(){return `<div class="social"><img class="icon" src="./assets/icons/icon-x.svg"/><img class="icon" src="./assets/icons/icon-snap.svg"/><img class="icon" src="./assets/icons/icon-tiktok.svg"/><img class="icon" src="./assets/icons/icon-telegram.svg"/></div>`}
  function partnersRail(){return '<div class="logo-rail">'+PART.map(p=>`<a class="cell" href="./partner.html?slug=${p}"><img src="./assets/partners/${p}.svg" alt="${p}"><div><b>${p.toUpperCase()}</b></div></a>`).join('')+'</div>'}
  function gridAccounts(l){const a=ACC[l];const keys=["gov","emirate","private","nonprofit","university","individual","donor","partners_acc"];return '<div class="grid4">'+keys.map(k=>`<a class="card hover:shadow" href="./account.html?type=${k}">${a[k]}</a>`).join('')+'</div>'}
  function home(l,d){const t=D[l],m=$('main');m.innerHTML='';m.insertAdjacentHTML('beforeend',`<section class="card"><div class="section-title">${t.title}</div><p class="text-slate-700">${t.hero}</p><div class="grid3 mt-3">${kpi(t.kps+':',d.kpis?.projects??'—')}${kpi(t.kpf+':',d.kpis?.funding??'—')}${kpi(t.kpe+':',d.kpis?.events??'—')}</div><div class="mt-2"><span class="badge">${t.kv}: ${d.kpis?.volunteers??'—'}</span> <span class="badge">${t.ki}: ${d.kpis?.interns??'—'}</span></div></section>`);m.insertAdjacentHTML('beforeend',`<section class="card mt-4"><div class="section-title">${t.accounts}</div>${gridAccounts(l)}</section>`);m.insertAdjacentHTML('beforeend',`<section class="card mt-4"><div class="section-title">${t.partners}</div>${partnersRail()}</section>`);m.insertAdjacentHTML('beforeend',`<footer class="footer container text-center">© Hasseef — v24.7 ${social()}</footer>`)}  
  function table(head,rows){return `<table class="table"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`}
  function buildAccount(l,d){const q=new URLSearchParams(location.search);const t=q.get('type')||'gov';const a=ACC[l][t]||ACC[l].gov;const m=$('main');m.innerHTML='';m.insertAdjacentHTML('beforeend',`<section class="card"><div class="section-title">${a}</div><p class="text-slate-700">عرض تجريبي مخصص حسب الحساب.</p></section>`);
    // Common panels
    const prows=(d.projects||[]).map(p=>`<tr><td>${p.title}</td><td>${p.owner}</td><td>${p.budget}</td><td>${p.status}</td></tr>`);
    const frows=(d.facilities||[]).map(f=>`<tr><td>${f.name}</td><td>${f.city}</td><td>${f.capacity}</td><td>${f.status}</td></tr>`);
    const srows=(d.speakers||[]).map(s=>`<tr><td>${s.name}</td><td>${s.topic}</td><td>${s.screening}</td></tr>`);
    const panels={
      kpis:`<section class="card"><div class="section-title">لوحة مؤشرات</div><div class="grid3">${kpi('مشاريع',d.kpis?.projects??'—')}${kpi('تمويل',d.kpis?.funding??'—')}${kpi('فعاليات',d.kpis?.events??'—')}</div></section>`,
      projects:`<section class="card"><div class="section-title">المشاريع والمحفظة</div>${table(['المشروع','الجهة المالكة','الميزانية','الحالة'], prows.length?prows:['<tr><td colspan="4">لا بيانات</td></tr>'])}</section>`,
      solutions:`<section class="card"><div class="section-title">سوق الحلول</div><div class="grid2"><input class="search" placeholder="ابحث عن حل"><select class="search"><option>حوكمة</option><option>أثر اجتماعي</option><option>تقني</option></select></div></section>`,
      facilities:`<section class="card"><div class="section-title">المرافق والفعاليات</div>${table(['المرفق','المدينة','السعة','الحالة'], frows.length?frows:['<tr><td colspan="4">لا بيانات</td></tr>'])}<div class="mt-3"><div class="section-title">المتحدثون (مسح أمني)</div>${table(['الاسم','التخصص','الحالة'], srows.length?srows:['<tr><td colspan="3">لا بيانات</td></tr>'])}</div></section>`,
      consult:`<section class="card"><div class="section-title">الاستشارات</div><div class="grid2"><input class="search" placeholder="عنوان الاستشارة"><select class="search"><option>حوكمة</option><option>مالية</option><option>تقنية</option></select></div><div class="mt-2"><button class="btn btn-primary">إنشاء طلب</button></div></section>`,
      jobs:`<section class="card"><div class="section-title">التوظيف/التدريب/التطوع</div><div class="grid3"><button class="btn btn-primary">نشر فرصة</button><button class="btn">استيراد</button><button class="btn">تصدير</button></div></section>`,
      documents:`<section class="card"><div class="section-title">المستندات</div><input type="file"/></section>`,
      rbac:`<section class="card"><div class="section-title">الصلاحيات</div>${table(['الدور','قراءة','إنشاء','اعتماد','صرف'],['<tr><td>مشرف</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>','<tr><td>مدير مشروع</td><td>✓</td><td>✓</td><td>—</td><td>—</td></tr>'])}</section>`,
      profile:`<section class="card"><div class="section-title">الملف الشخصي</div><div class="grid2"><input class="search" placeholder="الاسم"><input class="search" placeholder="البريد"><input class="search" placeholder="الجوال"><select class="search"><option>العربية</option><option>English</option></select></div><div class="mt-2"><button class="btn btn-primary">حفظ</button></div></section>`,
      settings:`<section class="card"><div class="section-title">الإعدادات</div><div class="grid2"><select class="search"><option>الرياض (GMT+3)</option><option>UTC</option></select><select class="search"><option>تنبيهات: بريد</option><option>رسائل</option><option>بريد + رسائل</option></select></div><div class="mt-2"><button class="btn">نسخة احتياطية</button> <button class="btn btn-primary">حفظ</button></div></section>`
    };
    // Specialization block
    const spec=d.special?.[t]; if(spec){ 
      const list=spec.extra?.map(x=>`<li>${x}</li>`).join('')||'';
      m.insertAdjacentHTML('beforeend', `<section class="card ok"><b>مزايا مخصصة لهذا الحساب:</b><ul style="margin:6px 18px 0 0">${list}</ul></section>`);
      if(spec.permits){ m.insertAdjacentHTML('beforeend', `<section class="card alert"><div class="section-title">التصاريح/الموافقات</div><p>نموذج موحّد لإدارة الطلبات والتحقق واعتماد الجهات.</p><div class="mt-2"><button class="btn btn-primary">فتح النموذج</button></div></section>`); }
    }
    // Build layout (side tabs + panels)
    const layout=document.createElement('div'); layout.className='layout';
    const content=document.createElement('section'); content.className='space-y-3'; content.id='content';
    const side=document.createElement('aside'); side.className='sidebar';
    side.innerHTML = `<div class="section-title">${D[l].services}</div>
    <nav class="space-y-1">
      <a class="btn w-full" data-tab="kpis">لوحة مؤشرات</a>
      <a class="btn w-full" data-tab="projects">المشاريع والمحفظة</a>
      <a class="btn w-full" data-tab="solutions">سوق الحلول</a>
      <a class="btn w-full" data-tab="facilities">المرافق والفعاليات</a>
      <a class="btn w-full" data-tab="consult">الاستشارات</a>
      <a class="btn w-full" data-tab="jobs">التوظيف/التدريب/التطوع</a>
      <a class="btn w-full" data-tab="documents">المستندات</a>
      <a class="btn w-full" data-tab="rbac">الصلاحيات</a>
      <a class="btn w-full" data-tab="profile">الملف الشخصي</a>
      <a class="btn w-full" data-tab="settings">الإعدادات</a>
    </nav>`;
    content.insertAdjacentHTML('beforeend', panels.kpis);
    layout.appendChild(content); layout.appendChild(side); m.appendChild(layout);
    // tab click
    side.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{
      const id=b.getAttribute('data-tab');
      const cards=content.querySelectorAll('.card'); for(let i=0;i<cards.length;i++){ if(i>0) cards[i].remove(); }
      content.insertAdjacentHTML('beforeend', panels[id]);
      side.querySelectorAll('[data-tab]').forEach(x=>x.classList.remove('btn-primary')); b.classList.add('btn-primary');
    }));
  }
  function buildPartner(l,d){const slug=new URLSearchParams(location.search).get('slug')||'sdb';const m=$('main');m.innerHTML='';m.insertAdjacentHTML('beforeend',`<section class="card"><div class="section-title">شريك: ${slug.toUpperCase()}</div><p class="text-slate-700">لوحة الشراكة — مؤشرات التكامل/التمويل/الامتثال.</p></section>`);buildAccount(l,d)}
  async function boot(){const l=(localStorage.getItem('hs_lang')||'ar');document.body.innerHTML=header(l)+'<main class="container py-6"></main>';$('#langBtn')?.addEventListener('click',()=>{localStorage.setItem('hs_lang',l==='ar'?'en':'ar');location.reload()});const d=await data();const p=location.pathname.toLowerCase();if(p.endsWith('/account.html'))buildAccount(l,d);else if(p.endsWith('/partner.html'))buildPartner(l,d);else home(l,d)}
  document.addEventListener('DOMContentLoaded', boot);
})(window);
