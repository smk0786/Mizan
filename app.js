var C=Object.freeze({name:"MIZAN",brand:"by AWF & Co.",tagline:"Your Money. Your Balance. Your Control.",version:"0.3.0",currency:"INR",currencySymbol:"\u20B9",locale:"en-IN"}),_e="mizan",me=1;var G=Object.freeze({financialYearStartMonth:4,safeToSpendPeriod:"month-end",cardMode:"simple",gstEnabled:!1,backupReminderDays:7,invoicePrefix:"INV"}),Xt=Object.freeze({approaching:75,caution:90,exceeded:100}),fe=Object.freeze({CASH_IN:{id:"cash_in",label:"Cash In",kind:"in"},CASH_OUT:{id:"cash_out",label:"Cash Out",kind:"out"},BANK_IN:{id:"bank_in",label:"Bank In",kind:"in"},BANK_OUT:{id:"bank_out",label:"Bank Out",kind:"out"},CASH_TO_BANK:{id:"cash_to_bank",label:"Cash to Bank",kind:"transfer"},BANK_TO_CASH:{id:"bank_to_cash",label:"Bank to Cash",kind:"transfer"},BANK_TO_BANK:{id:"bank_to_bank",label:"Bank to Bank",kind:"transfer"}}),W=Object.freeze([{id:"cash",label:"Cash"},{id:"upi",label:"UPI",needsBank:!0},{id:"bank_transfer",label:"Bank transfer",needsBank:!0},{id:"card",label:"Card",needsBank:!0},{id:"cheque",label:"Cheque",needsBank:!0},{id:"other",label:"Other"}]),Pe=Object.freeze([{id:"cat_salary",name:"Salary",kind:"income"},{id:"cat_business",name:"Business income",kind:"income"},{id:"cat_customer",name:"Customer payment",kind:"income"},{id:"cat_commission",name:"Commission",kind:"income"},{id:"cat_interest",name:"Interest",kind:"income"},{id:"cat_other_income",name:"Other income",kind:"income"},{id:"cat_loan_received",name:"Loan received",kind:"receipt"},{id:"cat_contribution",name:"Personal contribution",kind:"receipt"},{id:"cat_household",name:"Household expenses",kind:"expense"},{id:"cat_food",name:"Food",kind:"expense"},{id:"cat_purchases",name:"Purchases",kind:"expense"},{id:"cat_rent",name:"Rent",kind:"expense"},{id:"cat_salary_paid",name:"Salary paid",kind:"expense"},{id:"cat_travel",name:"Travel",kind:"expense"},{id:"cat_personal",name:"Personal expenses",kind:"expense"},{id:"cat_medical",name:"Medical expenses",kind:"expense"},{id:"cat_education",name:"Education",kind:"expense"},{id:"cat_emi",name:"EMI / Loan repayment",kind:"expense"},{id:"cat_other_expense",name:"Other expenses",kind:"expense"}]);var m=Object.freeze({settings:"settings",accounts:"accounts",categories:"categories",transactions:"transactions",attachments:"attachments",clients:"clients",invoices:"invoices",budgets:"budgets",expectedIncome:"expectedIncome",commitments:"commitments",commitmentDues:"commitmentDues",cashClosings:"cashClosings"}),He=Object.freeze({settings:[],accounts:[["type","type"],["active","active"]],categories:[["kind","kind"]],transactions:[["date","date"],["type","type"],["accountId","accountId"],["toAccountId","toAccountId"],["categoryId","categoryId"],["invoiceId","invoiceId"],["commitmentDueId","commitmentDueId"]],attachments:[["transactionId","transactionId"]],clients:[["name","name"]],invoices:[["clientId","clientId"],["date","date"],["status","status"],["fyNumber","fyNumber",{unique:!0}]],budgets:[["monthCategory","monthCategory",{unique:!0}],["month","month"]],expectedIncome:[["date","date"]],commitments:[["active","active"]],commitmentDues:[["commitmentId","commitmentId"],["dueDate","dueDate"],["commitmentDate","commitmentDate",{unique:!0}]],cashClosings:[["date","date",{unique:!0}]]});function Et(e,t){for(let[n,a]of Object.entries(t)){if(e.objectStoreNames.contains(n))continue;let s=e.createObjectStore(n,{keyPath:"id"});for(let[r,o,i]of a)s.createIndex(r,o,i||{})}}var Ct=[{version:1,description:"Initial schema: all v1 object stores and indexes",up(e){Et(e,He)}}];function Re(e,t,n,a){for(let s of Ct)s.version>n&&s.version<=a&&s.up(e,t)}function E(e=new Date){return qe(e)}function qe(e){let t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${a}`}function O(e){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[t,n,a]=e.split("-").map(Number),s=new Date(t,n-1,a);return s.getFullYear()===t&&s.getMonth()===n-1&&s.getDate()===a}function F(e,t){let[n,a,s]=e.split("-").map(Number);return qe(new Date(n,a-1,s+t))}function H(e){if(!O(e))return"";let[t,n,a]=e.split("-").map(Number);return`${a} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][n-1]} ${t}`}function ne(){return new Date().toISOString()}var ae=null;function X(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}function L(e=_e){return ae||(ae=new Promise((t,n)=>{if(!("indexedDB"in globalThis)){n(new Error("This browser does not support offline storage (IndexedDB)."));return}let a=indexedDB.open(e,me);a.onupgradeneeded=s=>Re(a.result,a.transaction,s.oldVersion,s.newVersion),a.onsuccess=()=>{let s=a.result;s.onversionchange=()=>{s.close(),ae=null},t(s)},a.onerror=()=>{ae=null,n(a.error)},a.onblocked=()=>n(new Error("Please close other MIZAN tabs and reopen the app."))}),ae)}async function R(e,t){let n=await L();return X(n.transaction(e).objectStore(e).get(t))}async function oe(e){let t=await L();return X(t.transaction(e).objectStore(e).getAll())}async function Ae(e,t,n){let a=await L();return X(a.transaction(e).objectStore(e).index(t).getAll(n))}async function q(e,t){if(!t||typeof t.id!="string"||!t.id)throw new Error(`Cannot save to "${e}": record has no id.`);let n=ne(),a={...t,createdAt:t.createdAt||n,updatedAt:n},s=await L();return await X(s.transaction(e,"readwrite").objectStore(e).put(a)),a}async function Ue(e,t){let n=await L();return X(n.transaction(e,"readwrite").objectStore(e).delete(t))}async function je(e){let t=await L();return X(t.transaction(e).objectStore(e).count())}async function Z(e,t){let n=await L();return new Promise((a,s)=>{let r=n.transaction(e,"readwrite"),o=Object.fromEntries(e.map(l=>[l,r.objectStore(l)])),i;r.oncomplete=()=>a(i),r.onerror=()=>s(r.error),r.onabort=()=>s(r.error||new Error("Operation cancelled."));try{i=t(o,r)}catch(l){r.abort(),s(l)}})}async function M(){return await R(m.settings,"app")||null}async function he(e){let t=await M()||{id:"app"};return q(m.settings,{...t,...e,id:"app"})}async function Fe(){await M()||await q(m.settings,{id:"app",setupComplete:!1,appVersion:C.version,financialYearStartMonth:G.financialYearStartMonth,safeToSpendPeriod:G.safeToSpendPeriod,cardMode:G.cardMode,gstEnabled:G.gstEnabled,backupReminderDays:G.backupReminderDays,lastBackupAt:null,pin:null,business:{name:"",address:"",phone:"",email:"",gstin:"",logoDataUrl:"",bankDetails:"",upiId:"",paymentTerms:"Due within 15 days"},invoicePrefix:G.invoicePrefix});let t=await L(),n=new Set(await X(t.transaction(m.categories).objectStore(m.categories).getAllKeys())),a=Pe.filter(r=>!n.has(r.id));if(!a.length)return;let s=ne();await Z([m.categories],({categories:r})=>{for(let o of a)r.add({...o,isDefault:!0,active:!0,createdAt:s,updatedAt:s})})}async function Ye(){if(!navigator.storage||!navigator.storage.persist)return null;try{return await navigator.storage.persisted()?!0:await navigator.storage.persist()}catch{return null}}function p(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var y=(e,t=document)=>t.querySelector(e),ze=(e,t=document)=>[...t.querySelectorAll(e)];function S(e){location.hash===e?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=e}function I(e,t="info"){let n=document.getElementById("toast-host");if(!n)return;let a=document.createElement("div");a.className=`toast toast-${t}`,a.setAttribute("role",t==="error"?"alert":"status"),a.textContent=e,n.appendChild(a),setTimeout(()=>a.remove(),3500)}async function U(e,t){if(e.dataset.busy!=="1"){e.dataset.busy="1",e.disabled=!0;try{return await t()}finally{e.dataset.busy="",e.disabled=!1}}}function Y(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:Math.round(e*100);if(typeof e!="string")return null;let t=e.replace(/[₹,\s]/g,"");if(!/^\d+(\.\d{1,2})?$/.test(t))return null;let[n,a=""]=t.split(".");return Number(n)*100+Number((a+"00").slice(0,2))}function Ke(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function f(e,{symbol:t=!0}={}){let n=e<0?"\u2212":"",a=Math.abs(e),s=Math.floor(a/100),r=String(a%100).padStart(2,"0");return`${n}${t?C.currencySymbol:""}${Dt(s)}.${r}`}function Dt(e){let t=String(e);if(t.length<=3)return t;let n=t.slice(-3);return`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${n}`}var Ve=1e10,J=Object.fromEntries(Object.values(fe).map(e=>[e.id,e])),Se=e=>J[e]||null,_=e=>J[e]?.kind==="transfer",Q=e=>J[e]?.kind==="in",Mt=e=>J[e]?.kind==="out";function Ge(e,t,n){if(!t)return null;if(e==="in")return t.type==="cash"?"cash_in":"bank_in";if(e==="out")return t.type==="cash"?"cash_out":"bank_out";if(e==="transfer"){if(!n||n.id===t.id)return null;if(t.type==="cash"&&n.type==="bank")return"cash_to_bank";if(t.type==="bank"&&n.type==="cash")return"bank_to_cash";if(t.type==="bank"&&n.type==="bank")return"bank_to_bank"}return null}function We(e){return J[e]?.kind||null}function ye(e){return e?e.type==="cash"?W.filter(t=>t.id==="cash"||t.id==="other"):W.filter(t=>t.id!=="cash"):[]}function Xe(e,t){let n=J[e.type]?.kind;if(n==="in")return e.accountId===t?e.amount:0;if(n==="out")return e.accountId===t?-e.amount:0;if(n==="transfer"){if(e.accountId===t)return-e.amount;if(e.toAccountId===t)return e.amount}return 0}function ge(e,t,n=null){if(n&&e.openingDate>n)return 0;let a=e.openingBalance||0;for(let s of t)n&&s.date>n||(a+=Xe(s,e.id));return a}function ee(e,t,n=null){let a={};for(let s of e)a[s.id]=ge(s,t,n);return a}function se(e,t){let n=0,a=0;for(let s of e)s.type==="cash"?n+=t[s.id]||0:a+=t[s.id]||0;return{cash:n,bank:a,total:n+a}}function ie(e,t,n){let a=0,s=0;for(let r of e)r.date<t||r.date>n||(Q(r.type)?a+=r.amount:Mt(r.type)&&(s+=r.amount));return{moneyIn:a,moneyOut:s}}function Ze(e,t,n){let a=[],s=J[e.type];if(!s)return["Choose Money in, Money out or Transfer."];!Number.isInteger(e.amount)||e.amount<=0?a.push("Enter an amount greater than zero."):e.amount>Ve&&a.push("That amount is too large for one entry. Check for extra zeros."),O(e.date)||a.push("Choose a valid date."),e.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time)&&a.push("Choose a valid time.");let r=t[e.accountId];if(r||a.push(s.kind==="transfer"?"Choose the account the money leaves from.":"Choose an account."),r){let o=e.type.startsWith("cash")?"cash":"bank";r.type!==o&&a.push("The account does not match the entry type."),O(e.date)&&e.date<r.openingDate&&a.push(`${r.name} starts on ${r.openingDate}. Entries before that date are already inside its opening balance.`)}if(s.kind==="transfer"){let o=t[e.toAccountId];if(!o)a.push("Choose the account the money goes to.");else if(r&&o.id===r.id)a.push("From and To must be different accounts.");else{let i=e.type.endsWith("cash")?"cash":"bank";o.type!==i&&a.push("The receiving account does not match the transfer type."),O(e.date)&&e.date<o.openingDate&&a.push(`${o.name} starts on ${o.openingDate}. Choose a later date.`)}e.categoryId&&a.push("Transfers do not use a category.")}else{e.toAccountId&&a.push("Only transfers have a receiving account.");let o=n[e.categoryId];o?(s.kind==="in"?["income","receipt"]:["expense","repayment"]).includes(o.kind)||a.push(s.kind==="in"?"Choose a money-in category.":"Choose a money-out category."):a.push("Choose a category.")}if(s.kind!=="transfer"||e.paymentMethod){let o=W.find(i=>i.id===e.paymentMethod);o?r&&!ye(r).some(i=>i.id===o.id)&&a.push(o.needsBank?`${o.label} must be linked to a bank account, not cash.`:`${o.label} can't be used with a bank account.`):a.push("Choose how it was paid.")}return a}function Te(e,t=[]){let n=[],a=(e.name||"").trim();return a?a.length>40?n.push("Keep the name under 40 characters."):t.some(s=>s.id!==e.id&&s.name.trim().toLowerCase()===a.toLowerCase())&&n.push(`You already have an account called "${a}".`):n.push("Enter a name for the account."),["cash","bank"].includes(e.type)||n.push("Account type must be Cash or Bank."),!Number.isInteger(e.openingBalance)||e.openingBalance<0?n.push("Opening balance must be zero or more."):e.openingBalance>Ve&&n.push("Opening balance is too large. Check for extra zeros."),O(e.openingDate)||n.push("Choose a valid opening date."),n}function Je(e,t,n={}){let a=(t.q||"").trim().toLowerCase(),{accountsById:s={},categoriesById:r={}}=n;return e.filter(o=>!(t.from&&o.date<t.from||t.to&&o.date>t.to||t.accountId&&o.accountId!==t.accountId&&o.toAccountId!==t.accountId||t.categoryId&&o.categoryId!==t.categoryId||t.method&&o.paymentMethod!==t.method||t.type&&o.type!==t.type||a&&![o.description,o.partyName,o.reference,o.notes,o.upiApp,r[o.categoryId]?.name,s[o.accountId]?.name,s[o.toAccountId]?.name,(o.amount/100).toFixed(2)].filter(Boolean).join(" ").toLowerCase().includes(a)))}function be(e){return[...e].sort((t,n)=>(n.date||"").localeCompare(t.date||"")||(n.time||"").localeCompare(t.time||"")||(n.createdAt||"").localeCompare(t.createdAt||""))}function Qe(e,t,n){let a=Bt(n,-1),s=n<e.openingDate?0:n===e.openingDate?e.openingBalance||0:ge(e,t,a),r=0,o=0,i=[];if(n>=e.openingDate)for(let l of t){if(l.date!==n)continue;let d=Xe(l,e.id);d>0?r+=d:d<0&&(o-=d),d!==0&&i.push(l)}return{opening:s,receipts:r,payments:o,closing:s+r-o,entries:i}}function et(e,t){return Number.isInteger(e)?e-t:null}function Bt(e,t){let[n,a,s]=e.split("-").map(Number),r=new Date(n,a-1,s+t);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function j(e){let t=globalThis.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,n=>{let a=Math.random()*16|0;return(n==="x"?a:a&3|8).toString(16)});return e?`${e}_${t}`:t}var k=class extends Error{constructor(t){super(t.join(" ")),this.errors=t}},tt=e=>Object.fromEntries(e.map(t=>[t.id,t]));async function x(){let[e,t,n]=await Promise.all([oe(m.accounts),oe(m.categories),oe(m.transactions)]);return e.sort((a,s)=>a.type===s.type?(a.sortOrder??0)-(s.sortOrder??0)||a.name.localeCompare(s.name):a.type==="cash"?-1:1),t.sort((a,s)=>a.name.localeCompare(s.name)),{accounts:e,categories:t,transactions:n,accountsById:tt(e),categoriesById:tt(t)}}async function nt({cash:e,banks:t}){let n=ne(),a=[{id:j("acc"),name:"Cash",type:"cash",openingBalance:e.openingBalance,openingDate:e.openingDate,active:!0,sortOrder:0},...t.map((o,i)=>({id:j("acc"),name:o.name.trim(),type:"bank",openingBalance:o.openingBalance,openingDate:o.openingDate,active:!0,sortOrder:i+1}))],s=[];if(a.forEach((o,i)=>Te(o,a.slice(0,i)).forEach(l=>s.push(l))),s.length)throw new k([...new Set(s)]);if((await oe(m.accounts)).length)throw new k(["Accounts are already set up. Use Accounts to add more."]);return await Z([m.accounts],({accounts:o})=>{for(let i of a)o.add({...i,createdAt:n,updatedAt:n})}),await he({setupComplete:!0}),a}async function at(e){let{accounts:t,transactions:n}=await x(),a=!e.id,s={active:!0,sortOrder:t.length,...e,id:e.id||j("acc"),name:(e.name||"").trim()},r=Te(s,t);if(!a){let i=n.filter(d=>d.accountId===s.id||d.toAccountId===s.id).map(d=>d.date).sort()[0];i&&s.openingDate>i&&r.push(`The opening date can't be after the first entry on this account (${i}).`);let l=t.find(d=>d.id===s.id);l&&l.type!==s.type&&r.push("An account's type can't be changed.")}if(r.length)throw new k(r);return q(m.accounts,s)}async function ot(e,t){let{accounts:n,transactions:a}=await x(),s=n.find(r=>r.id===e);if(!s)throw new k(["Account not found."]);if(!t){if(s.type==="cash")throw new k(["The Cash account can't be deactivated."]);if(ge(s,a)!==0)throw new k(["Move the remaining balance to another account first. Only accounts at \u20B90 can be deactivated."])}return q(m.accounts,{...s,active:t})}async function st(e){let{accounts:t,transactions:n}=await x(),a=t.find(s=>s.id===e);if(a){if(a.type==="cash")throw new k(["The Cash account can't be deleted."]);if(n.some(s=>s.accountId===e||s.toAccountId===e))throw new k(["This account has entries, so it can only be deactivated, not deleted."]);await Z([m.accounts],({accounts:s})=>{s.delete(e)})}}async function it(e,{receipt:t,isNew:n=!1}={}){let{accountsById:a,categoriesById:s}=await x(),r=n||!e.id,o=r?null:await R(m.transactions,e.id);if(!r&&!o)throw new k(["This entry no longer exists."]);let i={description:"",partyName:"",reference:"",notes:"",upiApp:"",invoiceId:null,commitmentDueId:null,attachmentIds:[],...o||{},...e,id:e.id||j("txn")};_(i.type)?i.categoryId=null:i.toAccountId=null,i.paymentMethod!=="upi"&&(i.upiApp="");for(let g of["description","partyName","reference","notes","upiApp"])i[g]=String(i[g]||"").trim().slice(0,500);let l=Ze(i,a,s);if(l.length)throw new k(l);let d=ne(),u=t!==void 0?o?.attachmentIds||[]:[],c=null;t?(c={id:j("att"),transactionId:i.id,...t,createdAt:d,updatedAt:d},i.attachmentIds=[c.id]):t===null&&(i.attachmentIds=[]);let v={...i,createdAt:o?.createdAt||d,updatedAt:d};try{await Z([m.transactions,m.attachments],({transactions:g,attachments:B})=>{r?g.add(v):g.put(v);for(let w of u)B.delete(w);c&&B.add(c)})}catch(g){throw g?.name==="ConstraintError"?new k(["This entry has already been saved."]):g}return v}async function rt(e){let t=await R(m.transactions,e);t&&await Z([m.transactions,m.attachments],({transactions:n,attachments:a})=>{n.delete(e);for(let s of t.attachmentIds||[])a.delete(s)})}async function ve(e){return R(m.transactions,e)}async function we(e){return Ae(m.attachments,"transactionId",e)}async function Ee(e){let t=await oe(m.categories),n=(e.name||"").trim(),a=[];n?n.length>40&&a.push("Keep the name under 40 characters."):a.push("Enter a category name."),["income","receipt","expense","repayment"].includes(e.kind)||a.push("Choose what kind of category this is."),t.some(r=>r.id!==e.id&&r.kind===e.kind&&r.name.toLowerCase()===n.toLowerCase())&&a.push(`"${n}" already exists.`);let s=e.id?t.find(r=>r.id===e.id):null;if(s?.isDefault&&s.kind!==e.kind&&a.push("A built-in category's kind can't be changed."),a.length)throw new k(a);return q(m.categories,{active:!0,isDefault:!1,...s||{},...e,name:n,id:e.id||j("cat")})}async function ct(e,t){let n=await R(m.categories,e);n&&await q(m.categories,{...n,active:t})}async function lt(e){let t=await R(m.categories,e);if(!t)return;if(t.isDefault)throw new k(["Built-in categories can be hidden but not deleted."]);let n=await Ae(m.transactions,"categoryId",e);if(n.length)throw new k([`Used by ${n.length} entr${n.length===1?"y":"ies"}. Hide it instead.`]);await Z([m.categories],({categories:a})=>{a.delete(e)})}function D(e,t){let n=e.querySelector(".form-errors");if(n||(n=document.createElement("div"),n.className="form-errors",n.setAttribute("role","alert"),e.prepend(n)),!t||!t.length){n.remove();return}n.innerHTML=t.length===1?`<p>${p(t[0])}</p>`:`<p>Please fix these:</p><ul>${t.map(a=>`<li>${p(a)}</li>`).join("")}</ul>`,n.scrollIntoView({block:"center",behavior:"smooth"})}function z({name:e,value:t=null,label:n,big:a=!1,required:s=!0,placeholder:r="0.00"}){let o=Number.isInteger(t)?Ke(t).replace(/\.00$/,""):"";return`
    <label class="field ${a?"field-amount":""}">
      <span class="field-label">${p(n)}</span>
      <span class="money-input"><span class="money-prefix" aria-hidden="true">\u20B9</span>
        <input name="${e}" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next"
          placeholder="${r}" value="${p(o)}" ${s?"required":""}>
      </span>
    </label>`}function de(e,t,{valueKey:n="id",labelKey:a="name",blank:s=null}={}){return(s!==null?`<option value="">${p(s)}</option>`:"")+e.map(o=>`<option value="${p(o[n])}" ${o[n]===t?"selected":""}>${p(o[a])}</option>`).join("")}function K({title:e,message:t,confirmLabel:n="Confirm",cancelLabel:a="Cancel",danger:s=!1}){return new Promise(r=>{let o=document.activeElement,i=document.createElement("div");i.className="modal-backdrop",i.innerHTML=`
      <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-msg">
        <h2 id="modal-title">${p(e)}</h2>
        <p id="modal-msg">${p(t)}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-act="cancel">${p(a)}</button>
          <button type="button" class="btn ${s?"btn-danger":""}" data-act="ok">${p(n)}</button>
        </div>
      </div>`;let l=u=>{i.remove(),document.removeEventListener("keydown",d),o?.focus?.(),r(u)},d=u=>{u.key==="Escape"&&l(!1)};i.addEventListener("click",u=>{u.target===i&&l(!1);let c=u.target.closest("[data-act]")?.dataset.act;c&&l(c==="ok")}),document.addEventListener("keydown",d),document.body.appendChild(i),i.querySelector('[data-act="cancel"]').focus()})}var Ce=100,A={q:"",from:"",to:"",accountId:"",categoryId:"",method:"",type:""},dt=e=>W.find(t=>t.id===e)?.label||"";function ut(e,t){return e.description?e.description:_(e.type)?Se(e.type).label:t.categoriesById[e.categoryId]?.name||"Entry"}function Nt(e,t){let n=t.accountsById[e.accountId]?.name||"?",a=[];_(e.type)?a.push(`${n} \u2192 ${t.accountsById[e.toAccountId]?.name||"?"}`):(e.description&&a.push(t.categoriesById[e.categoryId]?.name||""),a.push(n));let s=e.paymentMethod==="upi"&&e.upiApp?`UPI \xB7 ${e.upiApp}`:dt(e.paymentMethod);return s&&e.paymentMethod!=="cash"&&a.push(s),a.filter(Boolean).join(" \xB7 ")}function Ot(e){if(_(e.type))return`<span class="row-value">${f(e.amount)}</span>`;let t=Q(e.type);return`<span class="row-value ${t?"in":"out"}">${t?"+":"\u2212"}${f(e.amount)}</span>`}function ue(e,t){return`<a class="row row-link" href="#/entry/${encodeURIComponent(e.id)}">
    <span class="row-main"><span class="row-title">${p(ut(e,t))}${e.attachmentIds?.length?' <span class="chip">Photo</span>':""}</span>
    <span class="row-meta">${p(Nt(e,t))}</span></span>
    ${Ot(e)}</a>`}async function pt(e,t=[]){let n=await x();t[0]==="account"&&n.accountsById[t[1]]&&(Object.keys(A).forEach(l=>{A[l]=""}),A.accountId=t[1]);let a=Object.values(fe).map(l=>({id:l.id,name:l.label})),s=()=>["from","to","accountId","categoryId","method","type"].filter(l=>A[l]).length;if(e.innerHTML=`
    <div class="page-title"><h1>Entries</h1></div>
    ${n.transactions.length?`
    <form id="filter-form" class="filters" role="search" onsubmit="return false">
      <input type="search" name="q" placeholder="Search description, party, amount\u2026" value="${p(A.q)}" aria-label="Search entries">
      <details ${s()?"open":""}>
        <summary>Filters <span id="filter-count">${s()?`(${s()})`:""}</span></summary>
        <div class="quick-ranges">
          <button type="button" class="chip-btn" data-range="today">Today</button>
          <button type="button" class="chip-btn" data-range="7">Last 7 days</button>
          <button type="button" class="chip-btn" data-range="month">This month</button>
        </div>
        <div class="field-row">
          <label class="field"><span class="field-label">From</span><input type="date" name="from" value="${A.from}"></label>
          <label class="field"><span class="field-label">To</span><input type="date" name="to" value="${A.to}"></label>
        </div>
        <label class="field"><span class="field-label">Account</span><select name="accountId">${de(n.accounts,A.accountId,{blank:"All accounts"})}</select></label>
        <label class="field"><span class="field-label">Category</span><select name="categoryId">${de(n.categories,A.categoryId,{blank:"All categories"})}</select></label>
        <div class="field-row">
          <label class="field"><span class="field-label">Method</span><select name="method">${de(W,A.method,{labelKey:"label",blank:"All"})}</select></label>
          <label class="field"><span class="field-label">Type</span><select name="type">${de(a,A.type,{blank:"All"})}</select></label>
        </div>
        <button type="button" class="btn btn-secondary btn-block" id="clear-filters">Clear filters</button>
      </details>
    </form>
    <div id="summary" class="list-summary"></div>
    <div id="list"></div>`:`
    <div class="empty">
      <svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-balance"/></svg>
      <h2>No entries yet</h2>
      <p>Record money coming in, going out, or moving between your accounts.</p>
      <a class="btn" href="#/add/in">Add first entry</a>
    </div>`}`,!n.transactions.length)return;let r=y("#filter-form",e),o=Ce;function i(){let l=be(Je(n.transactions,A,n)),d=ie(l,"0000-01-01","9999-12-31");y("#summary",e).innerHTML=`
      <span>${l.length} entr${l.length===1?"y":"ies"}</span>
      <span><span class="in">+${f(d.moneyIn)}</span> &nbsp; <span class="out">\u2212${f(d.moneyOut)}</span></span>`;let u=s();if(y("#filter-count",e).textContent=u?`(${u})`:"",!l.length){y("#list",e).innerHTML='<div class="empty"><h2>Nothing matches</h2><p>Try a different search or clear the filters.</p></div>';return}let c="",v=null;for(let g of l.slice(0,o))g.date!==v&&(v&&(c+="</section>"),v=g.date,c+=`<h2 class="day-head">${g.date===E()?"Today":H(g.date)}</h2><section class="panel">`),c+=ue(g,n);c+="</section>",l.length>o&&(c+=`<button type="button" class="btn btn-secondary btn-block" id="more">Show more (${l.length-o} left)</button>`),y("#list",e).innerHTML=c}r.addEventListener("input",l=>{l.target.name in A&&(A[l.target.name]=l.target.value,o=Ce,i())}),e.addEventListener("click",l=>{l.target.id==="more"&&(o+=Ce,i()),l.target.id==="clear-filters"&&(Object.keys(A).forEach(u=>{A[u]=""}),r.reset(),r.querySelectorAll("input,select").forEach(u=>{u.value=""}),i());let d=l.target.dataset?.range;if(d){let u=E();A.to=u,A.from=d==="today"?u:d==="7"?F(u,-6):`${u.slice(0,8)}01`,r.from.value=A.from,r.to.value=A.to,i()}}),i()}async function mt(e,t){let n=await ve(t[0]);if(!n){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let a=await x(),s=n.attachmentIds?.length?await we(n.id):[],r=Se(n.type),o=a.accountsById[n.accountId],i=a.accountsById[n.toAccountId],l=(u,c)=>c?`<div><dt>${u}</dt><dd>${p(c)}</dd></div>`:"",d=_(n.type)?`Moved ${f(n.amount)} from ${o?.name} to ${i?.name}. Not income or expense.`:`${Q(n.type)?"Added to":"Taken from"} ${o?.name}.`;e.innerHTML=`
    <div class="detail-head">
      <p class="label">${p(r.label)}</p>
      <p class="figure ${_(n.type)?"":Q(n.type)?"in":"out"}">${_(n.type)?"":Q(n.type)?"+":"\u2212"}${f(n.amount)}</p>
      <p class="sub">${p(d)}</p>
    </div>
    <section class="panel"><div class="panel-body">
      <dl class="facts">
        ${l("Date",`${H(n.date)}${n.time?`, ${n.time}`:""}`)}
        ${l("Description",n.description)}
        ${_(n.type)?l("From",o?.name)+l("To",i?.name):l("Category",a.categoriesById[n.categoryId]?.name)+l("Account",o?.name)}
        ${l("Method",dt(n.paymentMethod))}
        ${l("UPI app",n.upiApp)}
        ${l(Q(n.type)?"Received from":"Paid to",n.partyName)}
        ${l("Reference",n.reference)}
        ${l("Notes",n.notes)}
      </dl>
    </div></section>
    ${s.map(u=>`<figure class="receipt"><img src="${u.dataUrl}" alt="Receipt photo"></figure>`).join("")}
    <div class="actions">
      <a class="btn btn-block" href="#/edit/${encodeURIComponent(n.id)}">Edit</a>
      <button type="button" class="btn btn-secondary btn-block danger-text" id="delete">Delete entry</button>
    </div>
    <p class="note meta-note">Created ${new Date(n.createdAt).toLocaleString("en-IN")}${n.updatedAt!==n.createdAt?` \xB7 edited ${new Date(n.updatedAt).toLocaleString("en-IN")}`:""}</p>`,y("#delete",e).addEventListener("click",async()=>{await K({title:"Delete this entry?",message:`${f(n.amount)} \xB7 ${ut(n,a)}. Balances will be recalculated. This can't be undone.`,confirmLabel:"Delete",danger:!0})&&(await rt(n.id),I("Entry deleted","success"),S("#/entries"))})}async function ft(e){let t=await M(),n=await x(),a=E(),s=ee(n.accounts,n.transactions,a),r=se(n.accounts,s),o=ie(n.transactions,a,a),i=be(n.transactions.filter(c=>c.date<=a)).slice(0,5),l=n.accounts.filter(c=>c.active||s[c.id]!==0),d=l.filter(c=>c.type==="bank"),u=!!t?.setupComplete;e.innerHTML=`
    <section class="balance-head" aria-label="Total available balance">
      <p class="label">Total available</p>
      <p class="figure ${r.total<0?"out":""}">${f(r.total)}</p>
      <div class="beam"></div>
      <p class="sub">${u?`Cash ${f(r.cash)} \xB7 Bank ${f(r.bank)}`:"No accounts yet"}</p>
    </section>

    <nav class="quick-actions" aria-label="Record money">
      <a class="qa qa-in" href="#/add/in">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow-in"/></svg><span>Money in</span>
      </a>
      <a class="qa qa-out" href="#/add/out">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow-out"/></svg><span>Money out</span>
      </a>
      <a class="qa qa-transfer" href="#/add/transfer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-transfer"/></svg><span>Transfer</span>
      </a>
    </nav>

    ${u?`
    <section class="panel">
      <div class="panel-head"><h2>Accounts</h2><a href="#/accounts">Edit balances</a></div>
      ${l.map(c=>`
        <a class="row row-link" href="#/entries/account/${encodeURIComponent(c.id)}">
          <span class="row-title">${p(c.name)}</span>
          <span class="row-value ${s[c.id]<0?"out":""}">${f(s[c.id])}</span>
        </a>`).join("")}
      ${d.length>1?`<div class="row row-total"><span class="row-title">Total bank</span><span class="row-value">${f(r.bank)}</span></div>`:""}
    </section>

    <section class="today" aria-label="Today">
      <div><span class="label">Received today</span><span class="num in">${f(o.moneyIn)}</span></div>
      <div><span class="label">Paid today</span><span class="num out">${f(o.moneyOut)}</span></div>
    </section>

    <nav class="tools" aria-label="Daily tools">
      <a class="row row-link" href="#/closing"><span class="row-main"><span class="row-title">Daily cash closing</span><span class="row-meta">Count your cash and check it matches</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
      <a class="row row-link" href="#/position"><span class="row-main"><span class="row-title">Financial position</span><span class="row-meta">All balances on any date</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
    </nav>

    <section class="panel">
      <div class="panel-head"><h2>Recent entries</h2>${i.length?'<a href="#/entries">See all</a>':""}</div>
      ${i.length?i.map(c=>ue(c,n)).join(""):`
        <div class="panel-body"><p class="note">No entries yet. Use Money in or Money out above to record your first one.</p></div>`}
    </section>`:`
    <section class="panel">
      <div class="panel-head"><h2>Set up your accounts</h2></div>
      <div class="panel-body">
        <p class="note">Add your cash and each bank account with its current balance. It takes a minute.</p>
        <a class="btn btn-block" href="#/setup" style="margin-top:14px">Set up accounts</a>
      </div>
    </section>`}

    <section class="panel">
      <div class="panel-head"><h2>Your data stays on this phone</h2></div>
      <div class="panel-body">
        <p class="note">MIZAN works without internet and does not upload your records anywhere. If the app is deleted or the phone is lost, records are gone unless you have a backup. Backups arrive in Phase 7.</p>
      </div>
    </section>

    <p class="brand-credit">${p(C.brand)}<span class="tagline">${p(C.tagline)}</span></p>
  `}var $e=[{id:"system",label:"Automatic"},{id:"light",label:"Light"},{id:"dark",label:"Dark"}];function ht(){try{return localStorage.getItem("mizan.theme")||"system"}catch{return"system"}}function Ie(e){let t=$e.some(s=>s.id===e)?e:"system",n=document.documentElement;t==="system"?n.removeAttribute("data-theme"):n.setAttribute("data-theme",t);try{localStorage.setItem("mizan.theme",t)}catch{}let a=t==="dark"||t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;return document.querySelector('meta[name="theme-color"]')?.setAttribute("content",a?"#16191B":"#F6F7F5"),t}function Lt(){return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0}async function _t(){let e={persisted:null,usedMB:null,quotaMB:null};if(navigator.storage?.persisted&&(e.persisted=await navigator.storage.persisted().catch(()=>null)),navigator.storage?.estimate){let t=await navigator.storage.estimate().catch(()=>null);t&&(e.usedMB=(t.usage/1048576).toFixed(2),e.quotaMB=Math.round(t.quota/1048576))}return e}async function yt(e){let[t,n,a]=await Promise.all([M(),_t(),je(m.categories)]),s=!!navigator.serviceWorker?.controller,r=n.persisted===!0?"Protected":n.persisted===!1?"Not protected \u2014 keep backups":"Unknown on this browser";e.innerHTML=`
    <div class="page-title"><h1>Settings</h1></div>

    <section class="panel">
      <a class="row row-link" href="#/accounts"><span class="row-title">Accounts</span><span class="row-meta">Cash and banks, opening balances</span></a>
      <a class="row row-link" href="#/closing"><span class="row-title">Daily cash closing</span><span class="row-meta">Count cash, see differences</span></a>
      <a class="row row-link" href="#/position"><span class="row-title">Financial position</span><span class="row-meta">Balances on any date</span></a>
      <a class="row row-link" href="#/categories"><span class="row-title">Categories</span><span class="row-meta">Add, rename, hide</span></a>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>Appearance</h2></div>
      <div class="panel-body">
        <div class="segmented" role="radiogroup" aria-label="Theme">
          ${$e.map(o=>`<label class="seg"><input type="radio" name="theme" value="${o.id}" ${(t?.theme||"system")===o.id?"checked":""}><span>${o.label}</span></label>`).join("")}
        </div>
        <p class="note" style="margin-top:8px">Automatic follows your phone's light or dark setting.</p>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>This device</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>Installed on home screen</dt><dd>${Lt()?"Yes":"No"}</dd></div>
          <div><dt>Works offline</dt><dd>${s?"Yes":"After next reopen"}</dd></div>
          <div><dt>Storage</dt><dd>${p(r)}</dd></div>
          <div><dt>Space used</dt><dd>${n.usedMB!==null?`${n.usedMB} MB`:"\u2014"}</dd></div>
          <div><dt>Categories ready</dt><dd>${a}</dd></div>
        </dl>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>About</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>App</dt><dd>${p(C.name)} ${p(C.version)}</dd></div>
          <div><dt>Database version</dt><dd>${me}</dd></div>
          <div><dt>Financial year starts</dt><dd>${t?.financialYearStartMonth===4?"April":t?.financialYearStartMonth}</dd></div>
        </dl>
      </div>
    </section>

    <p class="note">Invoice details, budgets, PIN lock and backups will appear here as each phase is completed.</p>
    <p class="brand-credit">${p(C.name)} ${p(C.brand)}<span class="tagline">${p(C.tagline)}</span></p>
  `,e.addEventListener("change",async o=>{o.target.name==="theme"&&(Ie(o.target.value),await he({theme:o.target.value}),I(`Theme: ${$e.find(i=>i.id===o.target.value).label}`,"success"))})}var Pt=["SBI","Federal Bank","HDFC Bank","ICICI Bank","Axis Bank","Canara Bank","South Indian Bank","Kotak Bank"];async function De(e,t,{next:n}={}){if((await M())?.setupComplete){S("#/accounts");return}let s=E();e.innerHTML=`
    <div class="page-title">
      <h1>Set up your accounts</h1>
      <p>Enter what you have right now. These are opening balances. They are not counted as income.</p>
    </div>
    <form id="setup-form" class="form" novalidate>
      <label class="field">
        <span class="field-label">Balances as on</span>
        <input type="date" name="openingDate" value="${s}" max="${s}" required>
        <span class="field-hint">Usually today. Only entries from this date onward are recorded.</span>
      </label>

      <section class="form-section">
        <h2>Cash in hand</h2>
        ${z({name:"cash",label:"Cash you have now",required:!1,placeholder:"0"})}
      </section>

      <section class="form-section">
        <h2>Bank accounts</h2>
        <p class="note">Add each bank you use. No account number is needed.</p>
        <div id="bank-rows"></div>
        <div class="suggest" aria-label="Quick add a bank">
          ${Pt.map(l=>`<button type="button" class="chip-btn" data-bank="${p(l)}">+ ${p(l)}</button>`).join("")}
        </div>
        <button type="button" class="btn btn-secondary btn-block" id="add-bank">Add another bank</button>
      </section>

      <button class="btn btn-block" type="submit">Save and start</button>
    </form>`;let r=y("#bank-rows",e),o=(l="")=>{let d=document.createElement("div");d.className="bank-row",d.innerHTML=`
      <label class="field"><span class="field-label">Bank name</span>
        <input name="bankName" type="text" maxlength="40" autocomplete="off" placeholder="e.g. SBI" value="${p(l)}"></label>
      ${z({name:"bankBalance",label:"Balance now",required:!1,placeholder:"0"})}
      <button type="button" class="icon-text-btn" data-remove aria-label="Remove this bank">Remove</button>`,r.appendChild(d),l?d.querySelector('[name="bankBalance"]').focus():d.querySelector("input").focus()};r.children.length||o(),e.addEventListener("click",l=>{let d=l.target.closest("[data-bank]");if(d){let u=[...r.querySelectorAll('[name="bankName"]')].find(c=>!c.value.trim());u?(u.value=d.dataset.bank,u.closest(".bank-row").querySelector('[name="bankBalance"]').focus()):o(d.dataset.bank),d.remove()}l.target.closest("#add-bank")&&o(),l.target.closest("[data-remove]")&&l.target.closest(".bank-row").remove()});let i=y("#setup-form",e);i.addEventListener("submit",l=>{l.preventDefault(),U(i.querySelector('[type="submit"]'),async()=>{let d=[],u=i.openingDate.value,c=i.cash.value.trim(),v=c===""?0:Y(c);v===null&&d.push("Cash amount: use numbers only, like 2500 or 2500.50.");let g=[];for(let B of r.querySelectorAll(".bank-row")){let w=B.querySelector('[name="bankName"]').value.trim(),re=B.querySelector('[name="bankBalance"]').value.trim();if(!w&&!re)continue;let te=re===""?0:Y(re);w||d.push("Every bank needs a name."),te===null&&d.push(`${w||"Bank"} balance: use numbers only.`),g.push({name:w,openingBalance:te??0,openingDate:u})}if(d.length)return D(i,d);try{await nt({cash:{openingBalance:v,openingDate:u},banks:g}),I("Accounts saved","success"),S(n||"#/home")}catch(B){D(i,B instanceof k?B.errors:[B.message])}})})}async function gt(e){if(!(await M())?.setupComplete){S("#/setup");return}let{accounts:n,transactions:a}=await x(),s=ee(n,a,E()),r=se(n,s),o=n.filter(d=>d.active),i=n.filter(d=>!d.active),l=d=>`
    <a class="row row-link" href="#/account/${encodeURIComponent(d.id)}">
      <span class="row-main">
        <span class="row-title">${p(d.name)}</span>
        <span class="row-meta">Opening ${f(d.openingBalance)} on ${H(d.openingDate)} \xB7 <span class="edit-hint">Edit</span></span>
      </span>
      <span class="row-value ${s[d.id]<0?"out":""}">${f(s[d.id])}</span>
    </a>`;e.innerHTML=`
    <div class="page-title"><h1>Accounts</h1><p>Tap an account to change its name, opening balance or opening date.</p></div>
    <section class="panel">
      ${o.map(l).join("")}
      <div class="row row-total"><span class="row-title">Total</span><span class="row-value">${f(r.total)}</span></div>
    </section>
    <a class="btn btn-secondary btn-block" href="#/account/new">Add bank account</a>
    ${i.length?`
      <h2 class="section-title">Deactivated</h2>
      <section class="panel muted">${i.map(l).join("")}</section>`:""}
  `}async function bt(e,t){let n=t[0],{accounts:a,transactions:s}=await x(),r=n==="new",o=r?{name:"",type:"bank",openingBalance:0,openingDate:E(),active:!0}:a.find(u=>u.id===n);if(!o){e.innerHTML='<div class="empty"><h2>Account not found</h2><p><a href="#/accounts">Back to accounts</a></p></div>';return}let i=!r&&s.some(u=>u.accountId===o.id||u.toAccountId===o.id),l=r?0:ee([o],s)[o.id];e.innerHTML=`
    <div class="page-title"><h1>${r?"Add bank account":`Edit ${p(o.name)}`}</h1>
      ${r?"":`<p>${o.type==="cash"?"Cash":"Bank"} \xB7 balance ${f(l)}${o.active?"":" \xB7 deactivated"}</p>`}</div>
    <form id="acc-form" class="form" novalidate>
      <label class="field"><span class="field-label">Name</span>
        <input name="name" type="text" maxlength="40" required value="${p(o.name)}" ${o.type==="cash"?"readonly":""} placeholder="e.g. HDFC Bank"></label>
      ${z({name:"openingBalance",value:o.openingBalance,label:"Opening balance",required:!1,placeholder:"0"})}
      <label class="field"><span class="field-label">Opening date</span>
        <input name="openingDate" type="date" required value="${o.openingDate}">
        <span class="field-hint">Changing the opening balance changes every balance after this date. It is never counted as income.</span></label>
      <button class="btn btn-block" type="submit">${r?"Add account":"Save changes"}</button>
    </form>
    ${r||o.type==="cash"?"":`
      <div class="danger-zone">
        <button type="button" class="btn btn-secondary btn-block" id="toggle-active">${o.active?"Deactivate account":"Reactivate account"}</button>
        ${i?"":'<button type="button" class="btn btn-secondary btn-block danger-text" id="delete-acc">Delete account</button>'}
        <p class="note">${i?"This account has entries, so it can be deactivated but not deleted. Its history stays in your records.":"This account has no entries yet."}</p>
      </div>`}
  `;let d=y("#acc-form",e);d.addEventListener("submit",u=>{u.preventDefault(),U(d.querySelector('[type="submit"]'),async()=>{let c=d.openingBalance.value.trim(),v=c===""?0:Y(c);if(v===null)return D(d,["Opening balance: use numbers only, like 2500 or 2500.50."]);try{await at({...o,id:r?void 0:o.id,name:d.name.value,openingBalance:v,openingDate:d.openingDate.value}),I(r?"Account added":"Account saved","success"),S("#/accounts")}catch(g){D(d,g.errors||[g.message])}})}),y("#toggle-active",e)?.addEventListener("click",async()=>{try{await ot(o.id,!o.active),I(o.active?"Account deactivated":"Account reactivated","success"),S("#/accounts")}catch(u){D(d,u.errors||[u.message])}}),y("#delete-acc",e)?.addEventListener("click",async()=>{if(await K({title:`Delete ${o.name}?`,message:"This account has no entries. It will be removed permanently.",confirmLabel:"Delete",danger:!0}))try{await st(o.id),I("Account deleted","success"),S("#/accounts")}catch(c){D(d,c.errors||[c.message])}})}async function vt(e){if(!e||!e.type.startsWith("image/"))throw new Error("Choose a photo (JPG or PNG).");if(e.size>15728640)throw new Error("That photo is too large (over 15 MB).");let t=URL.createObjectURL(e);try{let n=await new Promise((u,c)=>{let v=new Image;v.onload=()=>u(v),v.onerror=()=>c(new Error("This photo format can't be read. Try a JPG or PNG.")),v.src=t}),a=Math.min(1,1280/Math.max(n.naturalWidth,n.naturalHeight)),s=Math.round(n.naturalWidth*a),r=Math.round(n.naturalHeight*a),o=document.createElement("canvas");o.width=s,o.height=r;let i=o.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,s,r),i.drawImage(n,0,0,s,r);let l=o.toDataURL("image/jpeg",.72),d=Math.round((l.length-23)*.75);return{dataUrl:l,mimeType:"image/jpeg",sizeBytes:d}}finally{URL.revokeObjectURL(t)}}var Ht=["Google Pay","PhonePe","Paytm","BHIM","Other app"],Rt=[{id:"in",label:"Money in"},{id:"out",label:"Money out"},{id:"transfer",label:"Transfer"}],wt="mizan.lastAccount";function qt(e,t){try{localStorage.setItem(`${wt}.${e}`,t)}catch{}}function Ut(e){try{return localStorage.getItem(`${wt}.${e}`)}catch{return null}}function jt(){let e=new Date;return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}async function Me(e,t){let n=await x(),{accounts:a,categories:s,accountsById:r}=n,o=t[0]==="edit",i=o?await ve(t[1]):null;if(o&&!i){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let l=i?.attachmentIds?.length?(await we(i.id))[0]:null,d=a.filter(h=>h.active||h.id===i?.accountId||h.id===i?.toAccountId),u=h=>d.find(b=>b.id===h),c={mode:i?We(i.type):["in","out","transfer"].includes(t[0])?t[0]:"out",accountId:i?.accountId||null,toAccountId:i?.toAccountId||null,categoryId:i?.categoryId||"",method:i?.paymentMethod||"",upiApp:i?.upiApp||"",receipt:void 0,photoUrl:l?.dataUrl||null},v=i?.id||j("txn");function g(){if(!u(c.accountId)){let h=u(Ut(c.mode));c.accountId=(h&&h.active?h:d.find(b=>b.active))?.id||null}if(c.mode==="transfer"){let h=u(c.accountId);(!u(c.toAccountId)||c.toAccountId===c.accountId)&&(c.toAccountId=d.find(b=>b.active&&b.id!==c.accountId&&!(h?.type==="cash"&&b.type==="cash"))?.id||null)}B()}function B(){let h=u(c.accountId),b=ye(h).map($=>$.id);c.mode==="transfer"?c.method&&!b.includes(c.method)&&(c.method=""):b.includes(c.method)||(c.method=h?.type==="cash"?"cash":"upi")}e.innerHTML=`
    <div class="page-title"><h1>${o?"Edit entry":"New entry"}</h1></div>
    <form id="txn-form" class="form" novalidate>
      <div class="segmented" role="radiogroup" aria-label="Entry type">
        ${Rt.map(h=>`<label class="seg seg-${h.id}"><input type="radio" name="mode" value="${h.id}" ${c.mode===h.id?"checked":""}><span>${h.label}</span></label>`).join("")}
      </div>
      ${z({name:"amount",value:i?.amount??null,label:"Amount",big:!0})}
      <div id="dynamic"></div>
      <div class="field-row">
        <label class="field"><span class="field-label">Date</span>
          <input type="date" name="date" required value="${i?.date||E()}"></label>
        <label class="field"><span class="field-label">Time</span>
          <input type="time" name="time" value="${i?.time||jt()}"></label>
      </div>
      <label class="field"><span class="field-label">Description</span>
        <input type="text" name="description" maxlength="200" placeholder="What was it for?" value="${p(i?.description||"")}"></label>

      <details class="more" ${i&&(i.partyName||i.reference||i.notes||l)?"open":""}>
        <summary>More details (optional)</summary>
        <label class="field"><span class="field-label" id="party-label">Party name</span>
          <input type="text" name="partyName" maxlength="100" value="${p(i?.partyName||"")}"></label>
        <label class="field"><span class="field-label">Reference number</span>
          <input type="text" name="reference" maxlength="60" placeholder="UPI ref, cheque no., bill no." value="${p(i?.reference||"")}"></label>
        <label class="field"><span class="field-label">Notes</span>
          <textarea name="notes" rows="2" maxlength="500">${p(i?.notes||"")}</textarea></label>
        <div class="field"><span class="field-label">Receipt photo</span>
          <div id="photo-area"></div>
        </div>
      </details>

      <button class="btn btn-block btn-save" type="submit">${o?"Save changes":"Save entry"}</button>
    </form>`;let w=y("#txn-form",e),re=y("#dynamic",e);function te(h,b,$,V){return $.length?`<fieldset class="field"><legend class="field-label">${V}</legend><div class="chips">
      ${$.map(P=>`<label class="chip-radio"><input type="radio" name="${h}" value="${p(P.id)}" ${P.id===b?"checked":""}><span>${p(P.name)}</span></label>`).join("")}
    </div></fieldset>`:'<p class="note note-warn">No account available. <a href="#/accounts">Add one</a>.</p>'}function pe(){let h=u(c.accountId),b=d.filter(T=>T.active||T.id===c.accountId||T.id===c.toAccountId),$="";if(c.mode==="transfer"){$+=te("accountId",c.accountId,b,"From");let T=b.filter(N=>N.id!==c.accountId&&!(h?.type==="cash"&&N.type==="cash"));$+=te("toAccountId",c.toAccountId,T,"To"),$+='<p class="note">A transfer moves your own money. It is not counted as income or expense.</p>'}else{$+=te("accountId",c.accountId,b,c.mode==="in"?"Received into":"Paid from");let T=c.mode==="in"?["income","receipt"]:["expense","repayment"],N=s.filter(ce=>T.includes(ce.kind)&&(ce.active||ce.id===c.categoryId)),St=c.mode==="in"?[["Income","income"],["Not income (loans, own money)","receipt"]]:[["Expenses","expense"],["Repayments (not expense)","repayment"]];$+=`<label class="field"><span class="field-label">Category</span>
        <select name="categoryId" required><option value="">Choose a category</option>
        ${St.map(([ce,Tt])=>{let Le=N.filter(le=>le.kind===Tt);return Le.length?`<optgroup label="${p(ce)}">${Le.map(le=>`<option value="${p(le.id)}" ${le.id===c.categoryId?"selected":""}>${p(le.name)}</option>`).join("")}</optgroup>`:""}).join("")}
        </select>
        <a class="field-hint" href="#/categories">Manage categories</a></label>`}let V=ye(h);h&&($+=`<fieldset class="field"><legend class="field-label">${c.mode==="transfer"?"Method (optional)":"Payment method"}</legend><div class="chips">
        ${V.map(T=>`<label class="chip-radio"><input type="radio" name="method" value="${T.id}" ${T.id===c.method?"checked":""}><span>${T.label}</span></label>`).join("")}
      </div>
      ${h.type==="cash"&&c.mode!=="transfer"?'<span class="field-hint">UPI, card and cheque are linked to a bank. Choose a bank account to use them.</span>':""}
      </fieldset>`,c.method==="upi"&&($+=`<label class="field"><span class="field-label">UPI app (optional)</span>
          <select name="upiApp"><option value="">Not specified</option>
          ${Ht.map(T=>`<option ${T===c.upiApp?"selected":""}>${T}</option>`).join("")}</select>
          <span class="field-hint">Linked to ${p(h.name)}. UPI is not a separate balance.</span></label>`)),re.innerHTML=$;let P=y("#party-label",e);P&&(P.textContent=c.mode==="in"?"Received from":c.mode==="out"?"Paid to":"Party name"),w.classList.toggle("is-in",c.mode==="in"),w.classList.toggle("is-out",c.mode==="out")}function xe(){y("#photo-area",e).innerHTML=c.photoUrl?`<div class="photo-preview"><img src="${c.photoUrl}" alt="Receipt photo"><button type="button" class="btn btn-secondary" id="photo-remove">Remove photo</button></div>`:`<label class="btn btn-secondary photo-pick">Add photo<input type="file" accept="image/*" id="photo-input" hidden></label>
         <span class="field-hint">Photos are shrunk to save space.</span>`}w.addEventListener("change",async h=>{let{name:b,value:$}=h.target;if(b==="mode")c.mode=$,c.categoryId="",g(),pe();else if(b==="accountId")c.accountId=$,c.toAccountId===$&&(c.toAccountId=null),g(),pe();else if(b==="toAccountId")c.toAccountId=$;else if(b==="categoryId")c.categoryId=$;else if(b==="method")c.method=$,pe();else if(b==="upiApp")c.upiApp=$;else if(h.target.id==="photo-input"&&h.target.files[0])try{c.receipt=await vt(h.target.files[0]),c.photoUrl=c.receipt.dataUrl,xe()}catch(V){I(V.message,"error")}}),e.addEventListener("click",h=>{h.target.id==="photo-remove"&&(c.receipt=null,c.photoUrl=null,xe())}),w.addEventListener("submit",h=>{h.preventDefault(),U(w.querySelector('[type="submit"]'),async()=>{let b=Y(w.amount.value.trim());if(b===null||b===0){D(w,["Enter an amount greater than zero, using numbers only (e.g. 250 or 250.50)."]),w.amount.focus();return}let $=u(c.accountId),V=u(c.toAccountId),P=Ge(c.mode,$,V);if(!P)return D(w,[c.mode==="transfer"?"Choose two different accounts. Cash to cash is not a transfer.":"Choose an account."]);let T={id:v,type:P,amount:b,accountId:c.accountId,toAccountId:c.mode==="transfer"?c.toAccountId:null,categoryId:c.mode==="transfer"?null:w.categoryId?.value||"",paymentMethod:c.method||void 0,upiApp:c.method==="upi"?c.upiApp:"",date:w.date.value,time:w.time.value,description:w.description.value,partyName:w.partyName.value,reference:w.reference.value,notes:w.notes.value};try{let N=await it(T,{receipt:c.receipt,isNew:!o});qt(c.mode,c.accountId),I(o?"Entry updated":"Entry saved","success"),S(o?`#/entry/${encodeURIComponent(N.id)}`:"#/home")}catch(N){D(w,N instanceof k?N.errors:[`Could not save: ${N.message}`])}})}),g(),pe(),xe(),o||w.amount.focus({preventScroll:!0})}var ke=[{id:"income",label:"Income",hint:"Counted as income in reports."},{id:"receipt",label:"Money in, not income",hint:"Loans received, your own money added."},{id:"expense",label:"Expense",hint:"Counted as expense and used in budgets."},{id:"repayment",label:"Money out, not expense",hint:"e.g. lending money to someone."}];async function Be(e){let{categories:t,transactions:n}=await x(),a={};for(let o of n)o.categoryId&&(a[o.categoryId]=(a[o.categoryId]||0)+1);let s=o=>`
    <div class="row ${o.active?"":"is-hidden"}">
      <span class="row-main"><span class="row-title">${p(o.name)}</span>
        <span class="row-meta">${o.isDefault?"Built-in":"Custom"}${a[o.id]?` \xB7 ${a[o.id]} entr${a[o.id]===1?"y":"ies"}`:""}${o.active?"":" \xB7 hidden"}</span></span>
      <span class="row-actions">
        ${o.isDefault?"":`<button type="button" class="link-btn" data-rename="${p(o.id)}">Rename</button>`}
        <button type="button" class="link-btn" data-toggle="${p(o.id)}">${o.active?"Hide":"Show"}</button>
        ${!o.isDefault&&!a[o.id]?`<button type="button" class="link-btn danger-text" data-delete="${p(o.id)}">Delete</button>`:""}
      </span>
    </div>`;e.innerHTML=`
    <div class="page-title"><h1>Categories</h1><p>Hidden categories stay on old entries but are not offered for new ones.</p></div>
    <form id="cat-form" class="form panel pad" novalidate>
      <h2>Add a category</h2>
      <label class="field"><span class="field-label">Name</span><input name="name" type="text" maxlength="40" required placeholder="e.g. Fuel"></label>
      <label class="field"><span class="field-label">Kind</span>
        <select name="kind">${ke.map(o=>`<option value="${o.id}" ${o.id==="expense"?"selected":""}>${o.label}</option>`).join("")}</select>
        <span class="field-hint" id="kind-hint">${ke[2].hint}</span></label>
      <button class="btn btn-block" type="submit">Add category</button>
    </form>
    ${ke.map(o=>{let i=t.filter(l=>l.kind===o.id);return i.length?`<h2 class="section-title">${o.label}</h2><section class="panel">${i.map(s).join("")}</section>`:""}).join("")}`;let r=y("#cat-form",e);r.kind.addEventListener("change",()=>{y("#kind-hint",e).textContent=ke.find(o=>o.id===r.kind.value).hint}),r.addEventListener("submit",o=>{o.preventDefault(),U(r.querySelector('[type="submit"]'),async()=>{try{await Ee({name:r.name.value,kind:r.kind.value}),I("Category added","success"),$t(e)}catch(i){D(r,i.errors||[i.message])}})}),e.addEventListener("click",async o=>{let i=o.target.dataset||{},l=t.find(d=>d.id===(i.rename||i.toggle||i.delete));if(l)try{if(i.toggle&&await ct(l.id,!l.active),i.rename){let d=prompt("New name",l.name);if(d===null)return;await Ee({...l,name:d})}if(i.delete){if(!await K({title:`Delete "${l.name}"?`,message:"It has no entries.",confirmLabel:"Delete",danger:!0}))return;await lt(l.id)}$t(e)}catch(d){I(d.message,"error")}})}function $t(e){let t=document.createElement("div");return t.className="screen",e.replaceWith(t),Be(t)}async function It(e,t){let n=E(),a=O(t[0])&&t[0]<=n?t[0]:n,s=await x(),r=s.accounts.find(c=>c.type==="cash");if(!r){e.innerHTML='<div class="empty"><h2>No cash account</h2><p><a href="#/setup">Set up accounts</a></p></div>';return}let o=Qe(r,s.transactions,a),i=await R(m.cashClosings,`close_${a}`),l=i?et(i.countedAmount,o.closing):null,d=l===null?"":l===0?'<p class="diff diff-ok">Counted cash matches. No difference.</p>':`<p class="diff ${l<0?"diff-short":"diff-extra"}">${l<0?"Short":"Extra"} by ${f(Math.abs(l))}. Counted ${f(i.countedAmount)}, calculated ${f(o.closing)}.</p>`;e.innerHTML=`
    <div class="page-title"><h1>Daily cash closing</h1><p>${p(r.name)} on ${H(a)}</p></div>
    <div class="date-nav">
      <a class="btn btn-secondary" href="#/closing/${F(a,-1)}" aria-label="Previous day">\u2039</a>
      <input type="date" id="pick" value="${a}" max="${n}" aria-label="Choose date">
      ${a<n?`<a class="btn btn-secondary" href="#/closing/${F(a,1)}" aria-label="Next day">\u203A</a>`:'<span class="btn btn-secondary" aria-disabled="true">\u203A</span>'}
    </div>

    <section class="panel"><div class="panel-body">
      <dl class="facts">
        <div><dt>Opening cash</dt><dd class="num">${f(o.opening)}</dd></div>
        <div><dt>Cash received</dt><dd class="num in">+${f(o.receipts)}</dd></div>
        <div><dt>Cash paid</dt><dd class="num out">\u2212${f(o.payments)}</dd></div>
        <div class="facts-total"><dt>Calculated closing</dt><dd class="num">${f(o.closing)}</dd></div>
      </dl>
      <p class="note">Calculated from your entries. Cash moved to or from a bank is included.</p>
    </div></section>

    <form id="count-form" class="form panel pad" novalidate>
      <h2>Counted cash</h2>
      <p class="note">Count the cash in hand and enter it here. MIZAN shows any difference. It does not change your balance.</p>
      ${z({name:"counted",value:i?.countedAmount??null,label:"Cash counted",placeholder:"0"})}
      <label class="field"><span class="field-label">Note (optional)</span>
        <input type="text" name="note" maxlength="200" value="${p(i?.note||"")}"></label>
      ${d}
      <button class="btn btn-block" type="submit">${i?"Update count":"Save count"}</button>
      ${i?'<button type="button" class="btn btn-secondary btn-block" id="clear-count">Remove count</button>':""}
    </form>

    <h2 class="section-title">Cash entries on this day</h2>
    <section class="panel">${o.entries.length?o.entries.map(c=>ue(c,s)).join(""):'<div class="panel-body"><p class="note">No cash movement on this day.</p></div>'}</section>`,y("#pick",e).addEventListener("change",c=>{c.target.value&&S(`#/closing/${c.target.value}`)});let u=y("#count-form",e);u.addEventListener("submit",c=>{c.preventDefault(),U(u.querySelector('[type="submit"]'),async()=>{let v=Y(u.counted.value.trim());if(v===null)return D(u,["Enter the counted cash using numbers only, e.g. 4500 or 4500.50."]);await q(m.cashClosings,{...i||{},id:`close_${a}`,date:a,accountId:r.id,countedAmount:v,calculatedAmount:o.closing,note:u.note.value.trim()});let g=v-o.closing;I(g===0?"Count saved: matches":`Count saved: ${g<0?"short":"extra"} ${f(Math.abs(g))}`,g===0?"success":"info"),S(`#/closing/${a}`)})}),y("#clear-count",e)?.addEventListener("click",async()=>{await K({title:"Remove this count?",message:"Only the counted figure is removed. Entries are not affected.",confirmLabel:"Remove",danger:!0})&&(await Ue(m.cashClosings,`close_${a}`),I("Count removed","success"),S(`#/closing/${a}`))})}async function kt(e,t){let n=E(),a=O(t[0])&&t[0]<=n?t[0]:n,s=await x(),r=ee(s.accounts,s.transactions,a),o=s.accounts.filter(u=>u.openingDate<=a&&(u.active||r[u.id]!==0)),i=se(o,r),l=ie(s.transactions,a,a),d=(u,c,v="")=>`<div><dt>${u}</dt><dd class="num ${v}">${c}</dd></div>`;e.innerHTML=`
    <div class="page-title"><h1>Financial position</h1><p>${a===n?"Today":"End of"} ${H(a)}</p></div>
    <div class="date-nav">
      <a class="btn btn-secondary" href="#/position/${F(a,-1)}" aria-label="Previous day">\u2039</a>
      <input type="date" id="pick" value="${a}" max="${n}" aria-label="Choose date">
      ${a<n?`<a class="btn btn-secondary" href="#/position/${F(a,1)}" aria-label="Next day">\u203A</a>`:'<span class="btn btn-secondary" aria-disabled="true">\u203A</span>'}
    </div>

    <h2 class="section-title">Available money</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${o.map(u=>d(p(u.name),f(r[u.id]),r[u.id]<0?"out":"")).join("")}
      ${d("Cash total",f(i.cash))}
      ${d("Bank total",f(i.bank))}
      <div class="facts-total"><dt>Total available</dt><dd class="num">${f(i.total)}</dd></div>
    </dl></div></section>

    <h2 class="section-title">On this day</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${d("Received",`+${f(l.moneyIn)}`,"in")}
      ${d("Paid",`\u2212${f(l.moneyOut)}`,"out")}
    </dl>
    <p class="note">Transfers between your own accounts are not counted here.</p></div></section>

    <p class="note">Outstanding invoices (money owed to you) and upcoming EMIs will appear here as separate sections in later phases. They are never added to available money.</p>`,y("#pick",e).addEventListener("change",u=>{u.target.value&&S(`#/position/${u.target.value}`)})}var Oe={home:ft,settings:yt,setup:De,accounts:gt,account:bt,add:Me,edit:(e,t)=>Me(e,["edit",...t]),entries:pt,entry:mt,categories:Be,closing:It,position:kt,invoices:xt("Invoices","Create invoices, share them as PDF, and record payments against them.",4),reports:xt("Reports","Daily, monthly and category reports, with PDF and Excel export.",6)},Ft=new Set(["add","edit","entries","entry","accounts","account","closing","position"]),Yt={home:"home",add:"add",edit:"entries",entries:"entries",entry:"entries",invoices:"invoices",reports:"reports"},Ne=0;function xt(e,t,n){return a=>{a.innerHTML=`
      <div class="empty">
        <svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-balance"/></svg>
        <h2>${p(e)}</h2>
        <p>${p(t)} This screen arrives in Phase ${n}.</p>
      </div>`}}function zt(){let e=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);return{name:Oe[e[0]]?e[0]:"home",params:Oe[e[0]]?e.slice(1):[]}}async function At(){let{name:e,params:t}=zt(),n=y("#view"),a=Yt[e]||null;ze(".bottomnav a").forEach(o=>{o.dataset.route===a?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current")});let s=document.createElement("div");s.className="screen",n.replaceChildren(s);let r=++Ne;window.__mizanRendered=!1;try{let o=await M();if(r!==Ne)return;Ft.has(e)&&!o?.setupComplete?await De(s,[],{next:location.hash}):await Oe[e](s,t)}catch(o){console.error(o),s.innerHTML=`<div class="empty"><h2>This screen didn't load</h2>
      <p>${p(o.message||String(o))}. Close and reopen MIZAN. Your saved records are not affected.</p></div>`}r===Ne&&(window.__mizanRendered=!0),window.scrollTo(0,0)}function Kt(){let e=y("#offline-banner"),t=()=>{e.hidden=navigator.onLine};window.addEventListener("online",t),window.addEventListener("offline",t),t()}function Vt(){let e=y(".topbar");window.addEventListener("scroll",()=>e.classList.toggle("scrolled",window.scrollY>4),{passive:!0})}async function Gt(){if("serviceWorker"in navigator)try{let e=await navigator.serviceWorker.register("./service-worker.js");e.addEventListener("updatefound",()=>{let t=e.installing;t?.addEventListener("statechange",()=>{t.state==="installed"&&navigator.serviceWorker.controller&&I("MIZAN has been updated. Close and reopen the app to use the new version.")})})}catch(e){console.warn("Offline support could not start:",e)}}async function Wt(){document.title=C.name,Kt(),Vt();try{await L(),await Fe(),Ie((await M())?.theme||ht()),Ye()}catch(e){y("#view").innerHTML=`<div class="empty"><h2>Storage is not available</h2>
      <p>${p(e.message)} On iPhone, turn off Private Browsing. Then reopen MIZAN.</p></div>`;return}window.addEventListener("hashchange",At),await At(),Gt(),window.__mizanReady=!0}Wt();
