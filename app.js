var S=Object.freeze({name:"MIZAN",brand:"by AWF & Co.",tagline:"Your Money. Your Balance. Your Control.",version:"0.2.0",currency:"INR",currencySymbol:"\u20B9",locale:"en-IN"}),Be="mizan",le=1;var H=Object.freeze({financialYearStartMonth:4,safeToSpendPeriod:"month-end",cardMode:"simple",gstEnabled:!1,backupReminderDays:7,invoicePrefix:"INV"}),Ut=Object.freeze({approaching:75,caution:90,exceeded:100}),de=Object.freeze({CASH_IN:{id:"cash_in",label:"Cash In",kind:"in"},CASH_OUT:{id:"cash_out",label:"Cash Out",kind:"out"},BANK_IN:{id:"bank_in",label:"Bank In",kind:"in"},BANK_OUT:{id:"bank_out",label:"Bank Out",kind:"out"},CASH_TO_BANK:{id:"cash_to_bank",label:"Cash to Bank",kind:"transfer"},BANK_TO_CASH:{id:"bank_to_cash",label:"Bank to Cash",kind:"transfer"},BANK_TO_BANK:{id:"bank_to_bank",label:"Bank to Bank",kind:"transfer"}}),q=Object.freeze([{id:"cash",label:"Cash"},{id:"upi",label:"UPI",needsBank:!0},{id:"bank_transfer",label:"Bank transfer",needsBank:!0},{id:"card",label:"Card",needsBank:!0},{id:"cheque",label:"Cheque",needsBank:!0},{id:"other",label:"Other"}]),Ne=Object.freeze([{id:"cat_salary",name:"Salary",kind:"income"},{id:"cat_business",name:"Business income",kind:"income"},{id:"cat_customer",name:"Customer payment",kind:"income"},{id:"cat_commission",name:"Commission",kind:"income"},{id:"cat_interest",name:"Interest",kind:"income"},{id:"cat_other_income",name:"Other income",kind:"income"},{id:"cat_loan_received",name:"Loan received",kind:"receipt"},{id:"cat_contribution",name:"Personal contribution",kind:"receipt"},{id:"cat_household",name:"Household expenses",kind:"expense"},{id:"cat_food",name:"Food",kind:"expense"},{id:"cat_purchases",name:"Purchases",kind:"expense"},{id:"cat_rent",name:"Rent",kind:"expense"},{id:"cat_salary_paid",name:"Salary paid",kind:"expense"},{id:"cat_travel",name:"Travel",kind:"expense"},{id:"cat_personal",name:"Personal expenses",kind:"expense"},{id:"cat_medical",name:"Medical expenses",kind:"expense"},{id:"cat_education",name:"Education",kind:"expense"},{id:"cat_emi",name:"EMI / Loan repayment",kind:"expense"},{id:"cat_other_expense",name:"Other expenses",kind:"expense"}]);var f=Object.freeze({settings:"settings",accounts:"accounts",categories:"categories",transactions:"transactions",attachments:"attachments",clients:"clients",invoices:"invoices",budgets:"budgets",expectedIncome:"expectedIncome",commitments:"commitments",commitmentDues:"commitmentDues",cashClosings:"cashClosings"}),Oe=Object.freeze({settings:[],accounts:[["type","type"],["active","active"]],categories:[["kind","kind"]],transactions:[["date","date"],["type","type"],["accountId","accountId"],["toAccountId","toAccountId"],["categoryId","categoryId"],["invoiceId","invoiceId"],["commitmentDueId","commitmentDueId"]],attachments:[["transactionId","transactionId"]],clients:[["name","name"]],invoices:[["clientId","clientId"],["date","date"],["status","status"],["fyNumber","fyNumber",{unique:!0}]],budgets:[["monthCategory","monthCategory",{unique:!0}],["month","month"]],expectedIncome:[["date","date"]],commitments:[["active","active"]],commitmentDues:[["commitmentId","commitmentId"],["dueDate","dueDate"],["commitmentDate","commitmentDate",{unique:!0}]],cashClosings:[["date","date",{unique:!0}]]});function vt(e,t){for(let[n,a]of Object.entries(t)){if(e.objectStoreNames.contains(n))continue;let s=e.createObjectStore(n,{keyPath:"id"});for(let[c,o,i]of a)s.createIndex(c,o,i||{})}}var wt=[{version:1,description:"Initial schema: all v1 object stores and indexes",up(e){vt(e,Oe)}}];function _e(e,t,n,a){for(let s of wt)s.version>n&&s.version<=a&&s.up(e,t)}function M(e=new Date){return Pe(e)}function Pe(e){let t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${a}`}function G(e){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[t,n,a]=e.split("-").map(Number),s=new Date(t,n-1,a);return s.getFullYear()===t&&s.getMonth()===n-1&&s.getDate()===a}function Le(e,t){let[n,a,s]=e.split("-").map(Number);return Pe(new Date(n,a-1,s+t))}function se(e){if(!G(e))return"";let[t,n,a]=e.split("-").map(Number);return`${a} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][n-1]} ${t}`}function W(){return new Date().toISOString()}var X=null;function Z(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}function P(e=Be){return X||(X=new Promise((t,n)=>{if(!("indexedDB"in globalThis)){n(new Error("This browser does not support offline storage (IndexedDB)."));return}let a=indexedDB.open(e,le);a.onupgradeneeded=s=>_e(a.result,a.transaction,s.oldVersion,s.newVersion),a.onsuccess=()=>{let s=a.result;s.onversionchange=()=>{s.close(),X=null},t(s)},a.onerror=()=>{X=null,n(a.error)},a.onblocked=()=>n(new Error("Please close other MIZAN tabs and reopen the app."))}),X)}async function U(e,t){let n=await P();return Z(n.transaction(e).objectStore(e).get(t))}async function J(e){let t=await P();return Z(t.transaction(e).objectStore(e).getAll())}async function ve(e,t,n){let a=await P();return Z(a.transaction(e).objectStore(e).index(t).getAll(n))}async function j(e,t){if(!t||typeof t.id!="string"||!t.id)throw new Error(`Cannot save to "${e}": record has no id.`);let n=W(),a={...t,createdAt:t.createdAt||n,updatedAt:n},s=await P();return await Z(s.transaction(e,"readwrite").objectStore(e).put(a)),a}async function Re(e){let t=await P();return Z(t.transaction(e).objectStore(e).count())}async function F(e,t){let n=await P();return new Promise((a,s)=>{let c=n.transaction(e,"readwrite"),o=Object.fromEntries(e.map(l=>[l,c.objectStore(l)])),i;c.oncomplete=()=>a(i),c.onerror=()=>s(c.error),c.onabort=()=>s(c.error||new Error("Operation cancelled."));try{i=t(o,c)}catch(l){c.abort(),s(l)}})}async function C(){return await U(f.settings,"app")||null}async function He(e){let t=await C()||{id:"app"};return j(f.settings,{...t,...e,id:"app"})}async function qe(){await C()||await j(f.settings,{id:"app",setupComplete:!1,appVersion:S.version,financialYearStartMonth:H.financialYearStartMonth,safeToSpendPeriod:H.safeToSpendPeriod,cardMode:H.cardMode,gstEnabled:H.gstEnabled,backupReminderDays:H.backupReminderDays,lastBackupAt:null,pin:null,business:{name:"",address:"",phone:"",email:"",gstin:"",logoDataUrl:"",bankDetails:"",upiId:"",paymentTerms:"Due within 15 days"},invoicePrefix:H.invoicePrefix});let t=await P(),n=new Set(await Z(t.transaction(f.categories).objectStore(f.categories).getAllKeys())),a=Ne.filter(c=>!n.has(c.id));if(!a.length)return;let s=W();await F([f.categories],({categories:c})=>{for(let o of a)c.add({...o,isDefault:!0,active:!0,createdAt:s,updatedAt:s})})}async function Ue(){if(!navigator.storage||!navigator.storage.persist)return null;try{return await navigator.storage.persisted()?!0:await navigator.storage.persist()}catch{return null}}function u(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var y=(e,t=document)=>t.querySelector(e),je=(e,t=document)=>[...t.querySelectorAll(e)];function B(e){location.hash===e?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=e}function T(e,t="info"){let n=document.getElementById("toast-host");if(!n)return;let a=document.createElement("div");a.className=`toast toast-${t}`,a.setAttribute("role",t==="error"?"alert":"status"),a.textContent=e,n.appendChild(a),setTimeout(()=>a.remove(),3500)}async function Y(e,t){if(e.dataset.busy!=="1"){e.dataset.busy="1",e.disabled=!0;try{return await t()}finally{e.dataset.busy="",e.disabled=!1}}}function Q(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:Math.round(e*100);if(typeof e!="string")return null;let t=e.replace(/[₹,\s]/g,"");if(!/^\d+(\.\d{1,2})?$/.test(t))return null;let[n,a=""]=t.split(".");return Number(n)*100+Number((a+"00").slice(0,2))}function Fe(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function I(e,{symbol:t=!0}={}){let n=e<0?"\u2212":"",a=Math.abs(e),s=Math.floor(a/100),c=String(a%100).padStart(2,"0");return`${n}${t?S.currencySymbol:""}${It(s)}.${c}`}function It(e){let t=String(e);if(t.length<=3)return t;let n=t.slice(-3);return`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${n}`}var Ye=1e10,z=Object.fromEntries(Object.values(de).map(e=>[e.id,e])),we=e=>z[e]||null,O=e=>z[e]?.kind==="transfer",K=e=>z[e]?.kind==="in",$t=e=>z[e]?.kind==="out";function ze(e,t,n){if(!t)return null;if(e==="in")return t.type==="cash"?"cash_in":"bank_in";if(e==="out")return t.type==="cash"?"cash_out":"bank_out";if(e==="transfer"){if(!n||n.id===t.id)return null;if(t.type==="cash"&&n.type==="bank")return"cash_to_bank";if(t.type==="bank"&&n.type==="cash")return"bank_to_cash";if(t.type==="bank"&&n.type==="bank")return"bank_to_bank"}return null}function Ke(e){return z[e]?.kind||null}function ue(e){return e?e.type==="cash"?q.filter(t=>t.id==="cash"||t.id==="other"):q.filter(t=>t.id!=="cash"):[]}function kt(e,t){let n=z[e.type]?.kind;if(n==="in")return e.accountId===t?e.amount:0;if(n==="out")return e.accountId===t?-e.amount:0;if(n==="transfer"){if(e.accountId===t)return-e.amount;if(e.toAccountId===t)return e.amount}return 0}function Ie(e,t,n=null){if(n&&e.openingDate>n)return 0;let a=e.openingBalance||0;for(let s of t)n&&s.date>n||(a+=kt(s,e.id));return a}function re(e,t,n=null){let a={};for(let s of e)a[s.id]=Ie(s,t,n);return a}function pe(e,t){let n=0,a=0;for(let s of e)s.type==="cash"?n+=t[s.id]||0:a+=t[s.id]||0;return{cash:n,bank:a,total:n+a}}function me(e,t,n){let a=0,s=0;for(let c of e)c.date<t||c.date>n||(K(c.type)?a+=c.amount:$t(c.type)&&(s+=c.amount));return{moneyIn:a,moneyOut:s}}function Ve(e,t,n){let a=[],s=z[e.type];if(!s)return["Choose Money in, Money out or Transfer."];!Number.isInteger(e.amount)||e.amount<=0?a.push("Enter an amount greater than zero."):e.amount>Ye&&a.push("That amount is too large for one entry. Check for extra zeros."),G(e.date)||a.push("Choose a valid date."),e.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time)&&a.push("Choose a valid time.");let c=t[e.accountId];if(c||a.push(s.kind==="transfer"?"Choose the account the money leaves from.":"Choose an account."),c){let o=e.type.startsWith("cash")?"cash":"bank";c.type!==o&&a.push("The account does not match the entry type."),G(e.date)&&e.date<c.openingDate&&a.push(`${c.name} starts on ${c.openingDate}. Entries before that date are already inside its opening balance.`)}if(s.kind==="transfer"){let o=t[e.toAccountId];if(!o)a.push("Choose the account the money goes to.");else if(c&&o.id===c.id)a.push("From and To must be different accounts.");else{let i=e.type.endsWith("cash")?"cash":"bank";o.type!==i&&a.push("The receiving account does not match the transfer type."),G(e.date)&&e.date<o.openingDate&&a.push(`${o.name} starts on ${o.openingDate}. Choose a later date.`)}e.categoryId&&a.push("Transfers do not use a category.")}else{e.toAccountId&&a.push("Only transfers have a receiving account.");let o=n[e.categoryId];o?(s.kind==="in"?["income","receipt"]:["expense","repayment"]).includes(o.kind)||a.push(s.kind==="in"?"Choose a money-in category.":"Choose a money-out category."):a.push("Choose a category.")}if(s.kind!=="transfer"||e.paymentMethod){let o=q.find(i=>i.id===e.paymentMethod);o?c&&!ue(c).some(i=>i.id===o.id)&&a.push(o.needsBank?`${o.label} must be linked to a bank account, not cash.`:`${o.label} can't be used with a bank account.`):a.push("Choose how it was paid.")}return a}function $e(e,t=[]){let n=[],a=(e.name||"").trim();return a?a.length>40?n.push("Keep the name under 40 characters."):t.some(s=>s.id!==e.id&&s.name.trim().toLowerCase()===a.toLowerCase())&&n.push(`You already have an account called "${a}".`):n.push("Enter a name for the account."),["cash","bank"].includes(e.type)||n.push("Account type must be Cash or Bank."),!Number.isInteger(e.openingBalance)||e.openingBalance<0?n.push("Opening balance must be zero or more."):e.openingBalance>Ye&&n.push("Opening balance is too large. Check for extra zeros."),G(e.openingDate)||n.push("Choose a valid opening date."),n}function Ge(e,t,n={}){let a=(t.q||"").trim().toLowerCase(),{accountsById:s={},categoriesById:c={}}=n;return e.filter(o=>!(t.from&&o.date<t.from||t.to&&o.date>t.to||t.accountId&&o.accountId!==t.accountId&&o.toAccountId!==t.accountId||t.categoryId&&o.categoryId!==t.categoryId||t.method&&o.paymentMethod!==t.method||t.type&&o.type!==t.type||a&&![o.description,o.partyName,o.reference,o.notes,o.upiApp,c[o.categoryId]?.name,s[o.accountId]?.name,s[o.toAccountId]?.name,(o.amount/100).toFixed(2)].filter(Boolean).join(" ").toLowerCase().includes(a)))}function fe(e){return[...e].sort((t,n)=>(n.date||"").localeCompare(t.date||"")||(n.time||"").localeCompare(t.time||"")||(n.createdAt||"").localeCompare(t.createdAt||""))}function L(e){let t=globalThis.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,n=>{let a=Math.random()*16|0;return(n==="x"?a:a&3|8).toString(16)});return e?`${e}_${t}`:t}var $=class extends Error{constructor(t){super(t.join(" ")),this.errors=t}},We=e=>Object.fromEntries(e.map(t=>[t.id,t]));async function A(){let[e,t,n]=await Promise.all([J(f.accounts),J(f.categories),J(f.transactions)]);return e.sort((a,s)=>a.type===s.type?(a.sortOrder??0)-(s.sortOrder??0)||a.name.localeCompare(s.name):a.type==="cash"?-1:1),t.sort((a,s)=>a.name.localeCompare(s.name)),{accounts:e,categories:t,transactions:n,accountsById:We(e),categoriesById:We(t)}}async function Xe({cash:e,banks:t}){let n=W(),a=[{id:L("acc"),name:"Cash",type:"cash",openingBalance:e.openingBalance,openingDate:e.openingDate,active:!0,sortOrder:0},...t.map((o,i)=>({id:L("acc"),name:o.name.trim(),type:"bank",openingBalance:o.openingBalance,openingDate:o.openingDate,active:!0,sortOrder:i+1}))],s=[];if(a.forEach((o,i)=>$e(o,a.slice(0,i)).forEach(l=>s.push(l))),s.length)throw new $([...new Set(s)]);if((await J(f.accounts)).length)throw new $(["Accounts are already set up. Use Accounts to add more."]);return await F([f.accounts],({accounts:o})=>{for(let i of a)o.add({...i,createdAt:n,updatedAt:n})}),await He({setupComplete:!0}),a}async function Ze(e){let{accounts:t,transactions:n}=await A(),a=!e.id,s={active:!0,sortOrder:t.length,...e,id:e.id||L("acc"),name:(e.name||"").trim()},c=$e(s,t);if(!a){let i=n.filter(d=>d.accountId===s.id||d.toAccountId===s.id).map(d=>d.date).sort()[0];i&&s.openingDate>i&&c.push(`The opening date can't be after the first entry on this account (${i}).`);let l=t.find(d=>d.id===s.id);l&&l.type!==s.type&&c.push("An account's type can't be changed.")}if(c.length)throw new $(c);return j(f.accounts,s)}async function Je(e,t){let{accounts:n,transactions:a}=await A(),s=n.find(c=>c.id===e);if(!s)throw new $(["Account not found."]);if(!t){if(s.type==="cash")throw new $(["The Cash account can't be deactivated."]);if(Ie(s,a)!==0)throw new $(["Move the remaining balance to another account first. Only accounts at \u20B90 can be deactivated."])}return j(f.accounts,{...s,active:t})}async function Qe(e){let{accounts:t,transactions:n}=await A(),a=t.find(s=>s.id===e);if(a){if(a.type==="cash")throw new $(["The Cash account can't be deleted."]);if(n.some(s=>s.accountId===e||s.toAccountId===e))throw new $(["This account has entries, so it can only be deactivated, not deleted."]);await F([f.accounts],({accounts:s})=>{s.delete(e)})}}async function et(e,{receipt:t,isNew:n=!1}={}){let{accountsById:a,categoriesById:s}=await A(),c=n||!e.id,o=c?null:await U(f.transactions,e.id);if(!c&&!o)throw new $(["This entry no longer exists."]);let i={description:"",partyName:"",reference:"",notes:"",upiApp:"",invoiceId:null,commitmentDueId:null,attachmentIds:[],...o||{},...e,id:e.id||L("txn")};O(i.type)?i.categoryId=null:i.toAccountId=null,i.paymentMethod!=="upi"&&(i.upiApp="");for(let g of["description","partyName","reference","notes","upiApp"])i[g]=String(i[g]||"").trim().slice(0,500);let l=Ve(i,a,s);if(l.length)throw new $(l);let d=W(),p=t!==void 0?o?.attachmentIds||[]:[],r=null;t?(r={id:L("att"),transactionId:i.id,...t,createdAt:d,updatedAt:d},i.attachmentIds=[r.id]):t===null&&(i.attachmentIds=[]);let w={...i,createdAt:o?.createdAt||d,updatedAt:d};try{await F([f.transactions,f.attachments],({transactions:g,attachments:D})=>{c?g.add(w):g.put(w);for(let b of p)D.delete(b);r&&D.add(r)})}catch(g){throw g?.name==="ConstraintError"?new $(["This entry has already been saved."]):g}return w}async function tt(e){let t=await U(f.transactions,e);t&&await F([f.transactions,f.attachments],({transactions:n,attachments:a})=>{n.delete(e);for(let s of t.attachmentIds||[])a.delete(s)})}async function he(e){return U(f.transactions,e)}async function ye(e){return ve(f.attachments,"transactionId",e)}async function ke(e){let t=await J(f.categories),n=(e.name||"").trim(),a=[];n?n.length>40&&a.push("Keep the name under 40 characters."):a.push("Enter a category name."),["income","receipt","expense","repayment"].includes(e.kind)||a.push("Choose what kind of category this is."),t.some(c=>c.id!==e.id&&c.kind===e.kind&&c.name.toLowerCase()===n.toLowerCase())&&a.push(`"${n}" already exists.`);let s=e.id?t.find(c=>c.id===e.id):null;if(s?.isDefault&&s.kind!==e.kind&&a.push("A built-in category's kind can't be changed."),a.length)throw new $(a);return j(f.categories,{active:!0,isDefault:!1,...s||{},...e,name:n,id:e.id||L("cat")})}async function nt(e,t){let n=await U(f.categories,e);n&&await j(f.categories,{...n,active:t})}async function at(e){let t=await U(f.categories,e);if(!t)return;if(t.isDefault)throw new $(["Built-in categories can be hidden but not deleted."]);let n=await ve(f.transactions,"categoryId",e);if(n.length)throw new $([`Used by ${n.length} entr${n.length===1?"y":"ies"}. Hide it instead.`]);await F([f.categories],({categories:a})=>{a.delete(e)})}function E(e,t){let n=e.querySelector(".form-errors");if(n||(n=document.createElement("div"),n.className="form-errors",n.setAttribute("role","alert"),e.prepend(n)),!t||!t.length){n.remove();return}n.innerHTML=t.length===1?`<p>${u(t[0])}</p>`:`<p>Please fix these:</p><ul>${t.map(a=>`<li>${u(a)}</li>`).join("")}</ul>`,n.scrollIntoView({block:"center",behavior:"smooth"})}function ee({name:e,value:t=null,label:n,big:a=!1,required:s=!0,placeholder:c="0.00"}){let o=Number.isInteger(t)?Fe(t).replace(/\.00$/,""):"";return`
    <label class="field ${a?"field-amount":""}">
      <span class="field-label">${u(n)}</span>
      <span class="money-input"><span class="money-prefix" aria-hidden="true">\u20B9</span>
        <input name="${e}" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next"
          placeholder="${c}" value="${u(o)}" ${s?"required":""}>
      </span>
    </label>`}function ie(e,t,{valueKey:n="id",labelKey:a="name",blank:s=null}={}){return(s!==null?`<option value="">${u(s)}</option>`:"")+e.map(o=>`<option value="${u(o[n])}" ${o[n]===t?"selected":""}>${u(o[a])}</option>`).join("")}function te({title:e,message:t,confirmLabel:n="Confirm",cancelLabel:a="Cancel",danger:s=!1}){return new Promise(c=>{let o=document.activeElement,i=document.createElement("div");i.className="modal-backdrop",i.innerHTML=`
      <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-msg">
        <h2 id="modal-title">${u(e)}</h2>
        <p id="modal-msg">${u(t)}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-act="cancel">${u(a)}</button>
          <button type="button" class="btn ${s?"btn-danger":""}" data-act="ok">${u(n)}</button>
        </div>
      </div>`;let l=p=>{i.remove(),document.removeEventListener("keydown",d),o?.focus?.(),c(p)},d=p=>{p.key==="Escape"&&l(!1)};i.addEventListener("click",p=>{p.target===i&&l(!1);let r=p.target.closest("[data-act]")?.dataset.act;r&&l(r==="ok")}),document.addEventListener("keydown",d),document.body.appendChild(i),i.querySelector('[data-act="cancel"]').focus()})}var xe=100,k={q:"",from:"",to:"",accountId:"",categoryId:"",method:"",type:""},ot=e=>q.find(t=>t.id===e)?.label||"";function st(e,t){return e.description?e.description:O(e.type)?we(e.type).label:t.categoriesById[e.categoryId]?.name||"Entry"}function xt(e,t){let n=t.accountsById[e.accountId]?.name||"?",a=[];O(e.type)?a.push(`${n} \u2192 ${t.accountsById[e.toAccountId]?.name||"?"}`):(e.description&&a.push(t.categoriesById[e.categoryId]?.name||""),a.push(n));let s=e.paymentMethod==="upi"&&e.upiApp?`UPI \xB7 ${e.upiApp}`:ot(e.paymentMethod);return s&&e.paymentMethod!=="cash"&&a.push(s),a.filter(Boolean).join(" \xB7 ")}function At(e){if(O(e.type))return`<span class="row-value">${I(e.amount)}</span>`;let t=K(e.type);return`<span class="row-value ${t?"in":"out"}">${t?"+":"\u2212"}${I(e.amount)}</span>`}function Ae(e,t){return`<a class="row row-link" href="#/entry/${encodeURIComponent(e.id)}">
    <span class="row-main"><span class="row-title">${u(st(e,t))}${e.attachmentIds?.length?' <span class="chip">Photo</span>':""}</span>
    <span class="row-meta">${u(xt(e,t))}</span></span>
    ${At(e)}</a>`}async function rt(e,t=[]){let n=await A();t[0]==="account"&&n.accountsById[t[1]]&&(Object.keys(k).forEach(l=>{k[l]=""}),k.accountId=t[1]);let a=Object.values(de).map(l=>({id:l.id,name:l.label})),s=()=>["from","to","accountId","categoryId","method","type"].filter(l=>k[l]).length;if(e.innerHTML=`
    <div class="page-title"><h1>Entries</h1></div>
    ${n.transactions.length?`
    <form id="filter-form" class="filters" role="search" onsubmit="return false">
      <input type="search" name="q" placeholder="Search description, party, amount\u2026" value="${u(k.q)}" aria-label="Search entries">
      <details ${s()?"open":""}>
        <summary>Filters <span id="filter-count">${s()?`(${s()})`:""}</span></summary>
        <div class="quick-ranges">
          <button type="button" class="chip-btn" data-range="today">Today</button>
          <button type="button" class="chip-btn" data-range="7">Last 7 days</button>
          <button type="button" class="chip-btn" data-range="month">This month</button>
        </div>
        <div class="field-row">
          <label class="field"><span class="field-label">From</span><input type="date" name="from" value="${k.from}"></label>
          <label class="field"><span class="field-label">To</span><input type="date" name="to" value="${k.to}"></label>
        </div>
        <label class="field"><span class="field-label">Account</span><select name="accountId">${ie(n.accounts,k.accountId,{blank:"All accounts"})}</select></label>
        <label class="field"><span class="field-label">Category</span><select name="categoryId">${ie(n.categories,k.categoryId,{blank:"All categories"})}</select></label>
        <div class="field-row">
          <label class="field"><span class="field-label">Method</span><select name="method">${ie(q,k.method,{labelKey:"label",blank:"All"})}</select></label>
          <label class="field"><span class="field-label">Type</span><select name="type">${ie(a,k.type,{blank:"All"})}</select></label>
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
    </div>`}`,!n.transactions.length)return;let c=y("#filter-form",e),o=xe;function i(){let l=fe(Ge(n.transactions,k,n)),d=me(l,"0000-01-01","9999-12-31");y("#summary",e).innerHTML=`
      <span>${l.length} entr${l.length===1?"y":"ies"}</span>
      <span><span class="in">+${I(d.moneyIn)}</span> &nbsp; <span class="out">\u2212${I(d.moneyOut)}</span></span>`;let p=s();if(y("#filter-count",e).textContent=p?`(${p})`:"",!l.length){y("#list",e).innerHTML='<div class="empty"><h2>Nothing matches</h2><p>Try a different search or clear the filters.</p></div>';return}let r="",w=null;for(let g of l.slice(0,o))g.date!==w&&(w&&(r+="</section>"),w=g.date,r+=`<h2 class="day-head">${g.date===M()?"Today":se(g.date)}</h2><section class="panel">`),r+=Ae(g,n);r+="</section>",l.length>o&&(r+=`<button type="button" class="btn btn-secondary btn-block" id="more">Show more (${l.length-o} left)</button>`),y("#list",e).innerHTML=r}c.addEventListener("input",l=>{l.target.name in k&&(k[l.target.name]=l.target.value,o=xe,i())}),e.addEventListener("click",l=>{l.target.id==="more"&&(o+=xe,i()),l.target.id==="clear-filters"&&(Object.keys(k).forEach(p=>{k[p]=""}),c.reset(),c.querySelectorAll("input,select").forEach(p=>{p.value=""}),i());let d=l.target.dataset?.range;if(d){let p=M();k.to=p,k.from=d==="today"?p:d==="7"?Le(p,-6):`${p.slice(0,8)}01`,c.from.value=k.from,c.to.value=k.to,i()}}),i()}async function it(e,t){let n=await he(t[0]);if(!n){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let a=await A(),s=n.attachmentIds?.length?await ye(n.id):[],c=we(n.type),o=a.accountsById[n.accountId],i=a.accountsById[n.toAccountId],l=(p,r)=>r?`<div><dt>${p}</dt><dd>${u(r)}</dd></div>`:"",d=O(n.type)?`Moved ${I(n.amount)} from ${o?.name} to ${i?.name}. Not income or expense.`:`${K(n.type)?"Added to":"Taken from"} ${o?.name}.`;e.innerHTML=`
    <div class="detail-head">
      <p class="label">${u(c.label)}</p>
      <p class="figure ${O(n.type)?"":K(n.type)?"in":"out"}">${O(n.type)?"":K(n.type)?"+":"\u2212"}${I(n.amount)}</p>
      <p class="sub">${u(d)}</p>
    </div>
    <section class="panel"><div class="panel-body">
      <dl class="facts">
        ${l("Date",`${se(n.date)}${n.time?`, ${n.time}`:""}`)}
        ${l("Description",n.description)}
        ${O(n.type)?l("From",o?.name)+l("To",i?.name):l("Category",a.categoriesById[n.categoryId]?.name)+l("Account",o?.name)}
        ${l("Method",ot(n.paymentMethod))}
        ${l("UPI app",n.upiApp)}
        ${l(K(n.type)?"Received from":"Paid to",n.partyName)}
        ${l("Reference",n.reference)}
        ${l("Notes",n.notes)}
      </dl>
    </div></section>
    ${s.map(p=>`<figure class="receipt"><img src="${p.dataUrl}" alt="Receipt photo"></figure>`).join("")}
    <div class="actions">
      <a class="btn btn-block" href="#/edit/${encodeURIComponent(n.id)}">Edit</a>
      <button type="button" class="btn btn-secondary btn-block danger-text" id="delete">Delete entry</button>
    </div>
    <p class="note meta-note">Created ${new Date(n.createdAt).toLocaleString("en-IN")}${n.updatedAt!==n.createdAt?` \xB7 edited ${new Date(n.updatedAt).toLocaleString("en-IN")}`:""}</p>`,y("#delete",e).addEventListener("click",async()=>{await te({title:"Delete this entry?",message:`${I(n.amount)} \xB7 ${st(n,a)}. Balances will be recalculated. This can't be undone.`,confirmLabel:"Delete",danger:!0})&&(await tt(n.id),T("Entry deleted","success"),B("#/entries"))})}async function ct(e){let t=await C(),n=await A(),a=M(),s=re(n.accounts,n.transactions,a),c=pe(n.accounts,s),o=me(n.transactions,a,a),i=fe(n.transactions.filter(r=>r.date<=a)).slice(0,5),l=n.accounts.filter(r=>r.active||s[r.id]!==0),d=l.filter(r=>r.type==="bank"),p=!!t?.setupComplete;e.innerHTML=`
    <section class="balance-head" aria-label="Total available balance">
      <p class="label">Total available</p>
      <p class="figure ${c.total<0?"out":""}">${I(c.total)}</p>
      <div class="beam"></div>
      <p class="sub">${p?`Cash ${I(c.cash)} \xB7 Bank ${I(c.bank)}`:"No accounts yet"}</p>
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

    ${p?`
    <section class="panel">
      <div class="panel-head"><h2>Accounts</h2><a href="#/accounts">Manage</a></div>
      ${l.map(r=>`
        <a class="row row-link" href="#/entries/account/${encodeURIComponent(r.id)}">
          <span class="row-title">${u(r.name)}</span>
          <span class="row-value ${s[r.id]<0?"out":""}">${I(s[r.id])}</span>
        </a>`).join("")}
      ${d.length>1?`<div class="row row-total"><span class="row-title">Total bank</span><span class="row-value">${I(c.bank)}</span></div>`:""}
    </section>

    <section class="today" aria-label="Today">
      <div><span class="label">Received today</span><span class="num in">${I(o.moneyIn)}</span></div>
      <div><span class="label">Paid today</span><span class="num out">${I(o.moneyOut)}</span></div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>Recent entries</h2>${i.length?'<a href="#/entries">See all</a>':""}</div>
      ${i.length?i.map(r=>Ae(r,n)).join(""):`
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

    <p class="brand-credit">${u(S.brand)}<span class="tagline">${u(S.tagline)}</span></p>
  `}function St(){return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0}async function Tt(){let e={persisted:null,usedMB:null,quotaMB:null};if(navigator.storage?.persisted&&(e.persisted=await navigator.storage.persisted().catch(()=>null)),navigator.storage?.estimate){let t=await navigator.storage.estimate().catch(()=>null);t&&(e.usedMB=(t.usage/1048576).toFixed(2),e.quotaMB=Math.round(t.quota/1048576))}return e}async function lt(e){let[t,n,a]=await Promise.all([C(),Tt(),Re(f.categories)]),s=!!navigator.serviceWorker?.controller,c=n.persisted===!0?"Protected":n.persisted===!1?"Not protected \u2014 keep backups":"Unknown on this browser";e.innerHTML=`
    <div class="page-title"><h1>Settings</h1></div>

    <section class="panel">
      <a class="row row-link" href="#/accounts"><span class="row-title">Accounts</span><span class="row-meta">Cash and banks, opening balances</span></a>
      <a class="row row-link" href="#/categories"><span class="row-title">Categories</span><span class="row-meta">Add, rename, hide</span></a>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>This device</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>Installed on home screen</dt><dd>${St()?"Yes":"No"}</dd></div>
          <div><dt>Works offline</dt><dd>${s?"Yes":"After next reopen"}</dd></div>
          <div><dt>Storage</dt><dd>${u(c)}</dd></div>
          <div><dt>Space used</dt><dd>${n.usedMB!==null?`${n.usedMB} MB`:"\u2014"}</dd></div>
          <div><dt>Categories ready</dt><dd>${a}</dd></div>
        </dl>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>About</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>App</dt><dd>${u(S.name)} ${u(S.version)}</dd></div>
          <div><dt>Database version</dt><dd>${le}</dd></div>
          <div><dt>Financial year starts</dt><dd>${t?.financialYearStartMonth===4?"April":t?.financialYearStartMonth}</dd></div>
        </dl>
      </div>
    </section>

    <p class="note">Invoice details, budgets, PIN lock and backups will appear here as each phase is completed.</p>
    <p class="brand-credit">${u(S.name)} ${u(S.brand)}<span class="tagline">${u(S.tagline)}</span></p>
  `}var Et=["SBI","Federal Bank","HDFC Bank","ICICI Bank","Axis Bank","Canara Bank","South Indian Bank","Kotak Bank"];async function Se(e,t,{next:n}={}){if((await C())?.setupComplete){B("#/accounts");return}let s=M();e.innerHTML=`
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
        ${ee({name:"cash",label:"Cash you have now",required:!1,placeholder:"0"})}
      </section>

      <section class="form-section">
        <h2>Bank accounts</h2>
        <p class="note">Add each bank you use. No account number is needed.</p>
        <div id="bank-rows"></div>
        <div class="suggest" aria-label="Quick add a bank">
          ${Et.map(l=>`<button type="button" class="chip-btn" data-bank="${u(l)}">+ ${u(l)}</button>`).join("")}
        </div>
        <button type="button" class="btn btn-secondary btn-block" id="add-bank">Add another bank</button>
      </section>

      <button class="btn btn-block" type="submit">Save and start</button>
    </form>`;let c=y("#bank-rows",e),o=(l="")=>{let d=document.createElement("div");d.className="bank-row",d.innerHTML=`
      <label class="field"><span class="field-label">Bank name</span>
        <input name="bankName" type="text" maxlength="40" autocomplete="off" placeholder="e.g. SBI" value="${u(l)}"></label>
      ${ee({name:"bankBalance",label:"Balance now",required:!1,placeholder:"0"})}
      <button type="button" class="icon-text-btn" data-remove aria-label="Remove this bank">Remove</button>`,c.appendChild(d),l?d.querySelector('[name="bankBalance"]').focus():d.querySelector("input").focus()};c.children.length||o(),e.addEventListener("click",l=>{let d=l.target.closest("[data-bank]");if(d){let p=[...c.querySelectorAll('[name="bankName"]')].find(r=>!r.value.trim());p?(p.value=d.dataset.bank,p.closest(".bank-row").querySelector('[name="bankBalance"]').focus()):o(d.dataset.bank),d.remove()}l.target.closest("#add-bank")&&o(),l.target.closest("[data-remove]")&&l.target.closest(".bank-row").remove()});let i=y("#setup-form",e);i.addEventListener("submit",l=>{l.preventDefault(),Y(i.querySelector('[type="submit"]'),async()=>{let d=[],p=i.openingDate.value,r=i.cash.value.trim(),w=r===""?0:Q(r);w===null&&d.push("Cash amount: use numbers only, like 2500 or 2500.50.");let g=[];for(let D of c.querySelectorAll(".bank-row")){let b=D.querySelector('[name="bankName"]').value.trim(),ne=D.querySelector('[name="bankBalance"]').value.trim();if(!b&&!ne)continue;let V=ne===""?0:Q(ne);b||d.push("Every bank needs a name."),V===null&&d.push(`${b||"Bank"} balance: use numbers only.`),g.push({name:b,openingBalance:V??0,openingDate:p})}if(d.length)return E(i,d);try{await Xe({cash:{openingBalance:w,openingDate:p},banks:g}),T("Accounts saved","success"),B(n||"#/home")}catch(D){E(i,D instanceof $?D.errors:[D.message])}})})}async function dt(e){if(!(await C())?.setupComplete){B("#/setup");return}let{accounts:n,transactions:a}=await A(),s=re(n,a,M()),c=pe(n,s),o=n.filter(d=>d.active),i=n.filter(d=>!d.active),l=d=>`
    <a class="row row-link" href="#/account/${encodeURIComponent(d.id)}">
      <span class="row-main">
        <span class="row-title">${u(d.name)}</span>
        <span class="row-meta">${d.type==="cash"?"Cash":"Bank"} \xB7 opened ${se(d.openingDate)}</span>
      </span>
      <span class="row-value ${s[d.id]<0?"out":""}">${I(s[d.id])}</span>
    </a>`;e.innerHTML=`
    <div class="page-title"><h1>Accounts</h1><p>Balances as of today.</p></div>
    <section class="panel">
      ${o.map(l).join("")}
      <div class="row row-total"><span class="row-title">Total</span><span class="row-value">${I(c.total)}</span></div>
    </section>
    <a class="btn btn-secondary btn-block" href="#/account/new">Add bank account</a>
    ${i.length?`
      <h2 class="section-title">Deactivated</h2>
      <section class="panel muted">${i.map(l).join("")}</section>`:""}
  `}async function ut(e,t){let n=t[0],{accounts:a,transactions:s}=await A(),c=n==="new",o=c?{name:"",type:"bank",openingBalance:0,openingDate:M(),active:!0}:a.find(p=>p.id===n);if(!o){e.innerHTML='<div class="empty"><h2>Account not found</h2><p><a href="#/accounts">Back to accounts</a></p></div>';return}let i=!c&&s.some(p=>p.accountId===o.id||p.toAccountId===o.id),l=c?0:re([o],s)[o.id];e.innerHTML=`
    <div class="page-title"><h1>${c?"Add bank account":u(o.name)}</h1>
      ${c?"":`<p>${o.type==="cash"?"Cash":"Bank"} \xB7 balance ${I(l)}${o.active?"":" \xB7 deactivated"}</p>`}</div>
    <form id="acc-form" class="form" novalidate>
      <label class="field"><span class="field-label">Name</span>
        <input name="name" type="text" maxlength="40" required value="${u(o.name)}" ${o.type==="cash"?"readonly":""} placeholder="e.g. HDFC Bank"></label>
      ${ee({name:"openingBalance",value:o.openingBalance,label:"Opening balance",required:!1,placeholder:"0"})}
      <label class="field"><span class="field-label">Opening date</span>
        <input name="openingDate" type="date" required value="${o.openingDate}">
        <span class="field-hint">Changing the opening balance changes every balance after this date. It is never counted as income.</span></label>
      <button class="btn btn-block" type="submit">${c?"Add account":"Save changes"}</button>
    </form>
    ${c||o.type==="cash"?"":`
      <div class="danger-zone">
        <button type="button" class="btn btn-secondary btn-block" id="toggle-active">${o.active?"Deactivate account":"Reactivate account"}</button>
        ${i?"":'<button type="button" class="btn btn-secondary btn-block danger-text" id="delete-acc">Delete account</button>'}
        <p class="note">${i?"This account has entries, so it can be deactivated but not deleted. Its history stays in your records.":"This account has no entries yet."}</p>
      </div>`}
  `;let d=y("#acc-form",e);d.addEventListener("submit",p=>{p.preventDefault(),Y(d.querySelector('[type="submit"]'),async()=>{let r=d.openingBalance.value.trim(),w=r===""?0:Q(r);if(w===null)return E(d,["Opening balance: use numbers only, like 2500 or 2500.50."]);try{await Ze({...o,id:c?void 0:o.id,name:d.name.value,openingBalance:w,openingDate:d.openingDate.value}),T(c?"Account added":"Account saved","success"),B("#/accounts")}catch(g){E(d,g.errors||[g.message])}})}),y("#toggle-active",e)?.addEventListener("click",async()=>{try{await Je(o.id,!o.active),T(o.active?"Account deactivated":"Account reactivated","success"),B("#/accounts")}catch(p){E(d,p.errors||[p.message])}}),y("#delete-acc",e)?.addEventListener("click",async()=>{if(await te({title:`Delete ${o.name}?`,message:"This account has no entries. It will be removed permanently.",confirmLabel:"Delete",danger:!0}))try{await Qe(o.id),T("Account deleted","success"),B("#/accounts")}catch(r){E(d,r.errors||[r.message])}})}async function pt(e){if(!e||!e.type.startsWith("image/"))throw new Error("Choose a photo (JPG or PNG).");if(e.size>15728640)throw new Error("That photo is too large (over 15 MB).");let t=URL.createObjectURL(e);try{let n=await new Promise((p,r)=>{let w=new Image;w.onload=()=>p(w),w.onerror=()=>r(new Error("This photo format can't be read. Try a JPG or PNG.")),w.src=t}),a=Math.min(1,1280/Math.max(n.naturalWidth,n.naturalHeight)),s=Math.round(n.naturalWidth*a),c=Math.round(n.naturalHeight*a),o=document.createElement("canvas");o.width=s,o.height=c;let i=o.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,s,c),i.drawImage(n,0,0,s,c);let l=o.toDataURL("image/jpeg",.72),d=Math.round((l.length-23)*.75);return{dataUrl:l,mimeType:"image/jpeg",sizeBytes:d}}finally{URL.revokeObjectURL(t)}}var Mt=["Google Pay","PhonePe","Paytm","BHIM","Other app"],Ct=[{id:"in",label:"Money in"},{id:"out",label:"Money out"},{id:"transfer",label:"Transfer"}],mt="mizan.lastAccount";function Dt(e,t){try{localStorage.setItem(`${mt}.${e}`,t)}catch{}}function Bt(e){try{return localStorage.getItem(`${mt}.${e}`)}catch{return null}}function Nt(){let e=new Date;return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}async function Te(e,t){let n=await A(),{accounts:a,categories:s,accountsById:c}=n,o=t[0]==="edit",i=o?await he(t[1]):null;if(o&&!i){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let l=i?.attachmentIds?.length?(await ye(i.id))[0]:null,d=a.filter(m=>m.active||m.id===i?.accountId||m.id===i?.toAccountId),p=m=>d.find(h=>h.id===m),r={mode:i?Ke(i.type):["in","out","transfer"].includes(t[0])?t[0]:"out",accountId:i?.accountId||null,toAccountId:i?.toAccountId||null,categoryId:i?.categoryId||"",method:i?.paymentMethod||"",upiApp:i?.upiApp||"",receipt:void 0,photoUrl:l?.dataUrl||null},w=i?.id||L("txn");function g(){if(!p(r.accountId)){let m=p(Bt(r.mode));r.accountId=(m&&m.active?m:d.find(h=>h.active))?.id||null}if(r.mode==="transfer"){let m=p(r.accountId);(!p(r.toAccountId)||r.toAccountId===r.accountId)&&(r.toAccountId=d.find(h=>h.active&&h.id!==r.accountId&&!(m?.type==="cash"&&h.type==="cash"))?.id||null)}D()}function D(){let m=p(r.accountId),h=ue(m).map(v=>v.id);r.mode==="transfer"?r.method&&!h.includes(r.method)&&(r.method=""):h.includes(r.method)||(r.method=m?.type==="cash"?"cash":"upi")}e.innerHTML=`
    <div class="page-title"><h1>${o?"Edit entry":"New entry"}</h1></div>
    <form id="txn-form" class="form" novalidate>
      <div class="segmented" role="radiogroup" aria-label="Entry type">
        ${Ct.map(m=>`<label class="seg seg-${m.id}"><input type="radio" name="mode" value="${m.id}" ${r.mode===m.id?"checked":""}><span>${m.label}</span></label>`).join("")}
      </div>
      ${ee({name:"amount",value:i?.amount??null,label:"Amount",big:!0})}
      <div id="dynamic"></div>
      <div class="field-row">
        <label class="field"><span class="field-label">Date</span>
          <input type="date" name="date" required value="${i?.date||M()}"></label>
        <label class="field"><span class="field-label">Time</span>
          <input type="time" name="time" value="${i?.time||Nt()}"></label>
      </div>
      <label class="field"><span class="field-label">Description</span>
        <input type="text" name="description" maxlength="200" placeholder="What was it for?" value="${u(i?.description||"")}"></label>

      <details class="more" ${i&&(i.partyName||i.reference||i.notes||l)?"open":""}>
        <summary>More details (optional)</summary>
        <label class="field"><span class="field-label" id="party-label">Party name</span>
          <input type="text" name="partyName" maxlength="100" value="${u(i?.partyName||"")}"></label>
        <label class="field"><span class="field-label">Reference number</span>
          <input type="text" name="reference" maxlength="60" placeholder="UPI ref, cheque no., bill no." value="${u(i?.reference||"")}"></label>
        <label class="field"><span class="field-label">Notes</span>
          <textarea name="notes" rows="2" maxlength="500">${u(i?.notes||"")}</textarea></label>
        <div class="field"><span class="field-label">Receipt photo</span>
          <div id="photo-area"></div>
        </div>
      </details>

      <button class="btn btn-block btn-save" type="submit">${o?"Save changes":"Save entry"}</button>
    </form>`;let b=y("#txn-form",e),ne=y("#dynamic",e);function V(m,h,v,R){return v.length?`<fieldset class="field"><legend class="field-label">${R}</legend><div class="chips">
      ${v.map(_=>`<label class="chip-radio"><input type="radio" name="${m}" value="${u(_.id)}" ${_.id===h?"checked":""}><span>${u(_.name)}</span></label>`).join("")}
    </div></fieldset>`:'<p class="note note-warn">No account available. <a href="#/accounts">Add one</a>.</p>'}function ce(){let m=p(r.accountId),h=d.filter(x=>x.active||x.id===r.accountId||x.id===r.toAccountId),v="";if(r.mode==="transfer"){v+=V("accountId",r.accountId,h,"From");let x=h.filter(N=>N.id!==r.accountId&&!(m?.type==="cash"&&N.type==="cash"));v+=V("toAccountId",r.toAccountId,x,"To"),v+='<p class="note">A transfer moves your own money. It is not counted as income or expense.</p>'}else{v+=V("accountId",r.accountId,h,r.mode==="in"?"Received into":"Paid from");let x=r.mode==="in"?["income","receipt"]:["expense","repayment"],N=s.filter(ae=>x.includes(ae.kind)&&(ae.active||ae.id===r.categoryId)),bt=r.mode==="in"?[["Income","income"],["Not income (loans, own money)","receipt"]]:[["Expenses","expense"],["Repayments (not expense)","repayment"]];v+=`<label class="field"><span class="field-label">Category</span>
        <select name="categoryId" required><option value="">Choose a category</option>
        ${bt.map(([ae,gt])=>{let De=N.filter(oe=>oe.kind===gt);return De.length?`<optgroup label="${u(ae)}">${De.map(oe=>`<option value="${u(oe.id)}" ${oe.id===r.categoryId?"selected":""}>${u(oe.name)}</option>`).join("")}</optgroup>`:""}).join("")}
        </select>
        <a class="field-hint" href="#/categories">Manage categories</a></label>`}let R=ue(m);m&&(v+=`<fieldset class="field"><legend class="field-label">${r.mode==="transfer"?"Method (optional)":"Payment method"}</legend><div class="chips">
        ${R.map(x=>`<label class="chip-radio"><input type="radio" name="method" value="${x.id}" ${x.id===r.method?"checked":""}><span>${x.label}</span></label>`).join("")}
      </div>
      ${m.type==="cash"&&r.mode!=="transfer"?'<span class="field-hint">UPI, card and cheque are linked to a bank. Choose a bank account to use them.</span>':""}
      </fieldset>`,r.method==="upi"&&(v+=`<label class="field"><span class="field-label">UPI app (optional)</span>
          <select name="upiApp"><option value="">Not specified</option>
          ${Mt.map(x=>`<option ${x===r.upiApp?"selected":""}>${x}</option>`).join("")}</select>
          <span class="field-hint">Linked to ${u(m.name)}. UPI is not a separate balance.</span></label>`)),ne.innerHTML=v;let _=y("#party-label",e);_&&(_.textContent=r.mode==="in"?"Received from":r.mode==="out"?"Paid to":"Party name"),b.classList.toggle("is-in",r.mode==="in"),b.classList.toggle("is-out",r.mode==="out")}function ge(){y("#photo-area",e).innerHTML=r.photoUrl?`<div class="photo-preview"><img src="${r.photoUrl}" alt="Receipt photo"><button type="button" class="btn btn-secondary" id="photo-remove">Remove photo</button></div>`:`<label class="btn btn-secondary photo-pick">Add photo<input type="file" accept="image/*" id="photo-input" hidden></label>
         <span class="field-hint">Photos are shrunk to save space.</span>`}b.addEventListener("change",async m=>{let{name:h,value:v}=m.target;if(h==="mode")r.mode=v,r.categoryId="",g(),ce();else if(h==="accountId")r.accountId=v,r.toAccountId===v&&(r.toAccountId=null),g(),ce();else if(h==="toAccountId")r.toAccountId=v;else if(h==="categoryId")r.categoryId=v;else if(h==="method")r.method=v,ce();else if(h==="upiApp")r.upiApp=v;else if(m.target.id==="photo-input"&&m.target.files[0])try{r.receipt=await pt(m.target.files[0]),r.photoUrl=r.receipt.dataUrl,ge()}catch(R){T(R.message,"error")}}),e.addEventListener("click",m=>{m.target.id==="photo-remove"&&(r.receipt=null,r.photoUrl=null,ge())}),b.addEventListener("submit",m=>{m.preventDefault(),Y(b.querySelector('[type="submit"]'),async()=>{let h=Q(b.amount.value.trim());if(h===null||h===0){E(b,["Enter an amount greater than zero, using numbers only (e.g. 250 or 250.50)."]),b.amount.focus();return}let v=p(r.accountId),R=p(r.toAccountId),_=ze(r.mode,v,R);if(!_)return E(b,[r.mode==="transfer"?"Choose two different accounts. Cash to cash is not a transfer.":"Choose an account."]);let x={id:w,type:_,amount:h,accountId:r.accountId,toAccountId:r.mode==="transfer"?r.toAccountId:null,categoryId:r.mode==="transfer"?null:b.categoryId?.value||"",paymentMethod:r.method||void 0,upiApp:r.method==="upi"?r.upiApp:"",date:b.date.value,time:b.time.value,description:b.description.value,partyName:b.partyName.value,reference:b.reference.value,notes:b.notes.value};try{let N=await et(x,{receipt:r.receipt,isNew:!o});Dt(r.mode,r.accountId),T(o?"Entry updated":"Entry saved","success"),B(o?`#/entry/${encodeURIComponent(N.id)}`:"#/home")}catch(N){E(b,N instanceof $?N.errors:[`Could not save: ${N.message}`])}})}),g(),ce(),ge(),o||b.amount.focus({preventScroll:!0})}var be=[{id:"income",label:"Income",hint:"Counted as income in reports."},{id:"receipt",label:"Money in, not income",hint:"Loans received, your own money added."},{id:"expense",label:"Expense",hint:"Counted as expense and used in budgets."},{id:"repayment",label:"Money out, not expense",hint:"e.g. lending money to someone."}];async function Ee(e){let{categories:t,transactions:n}=await A(),a={};for(let o of n)o.categoryId&&(a[o.categoryId]=(a[o.categoryId]||0)+1);let s=o=>`
    <div class="row ${o.active?"":"is-hidden"}">
      <span class="row-main"><span class="row-title">${u(o.name)}</span>
        <span class="row-meta">${o.isDefault?"Built-in":"Custom"}${a[o.id]?` \xB7 ${a[o.id]} entr${a[o.id]===1?"y":"ies"}`:""}${o.active?"":" \xB7 hidden"}</span></span>
      <span class="row-actions">
        ${o.isDefault?"":`<button type="button" class="link-btn" data-rename="${u(o.id)}">Rename</button>`}
        <button type="button" class="link-btn" data-toggle="${u(o.id)}">${o.active?"Hide":"Show"}</button>
        ${!o.isDefault&&!a[o.id]?`<button type="button" class="link-btn danger-text" data-delete="${u(o.id)}">Delete</button>`:""}
      </span>
    </div>`;e.innerHTML=`
    <div class="page-title"><h1>Categories</h1><p>Hidden categories stay on old entries but are not offered for new ones.</p></div>
    <form id="cat-form" class="form panel pad" novalidate>
      <h2>Add a category</h2>
      <label class="field"><span class="field-label">Name</span><input name="name" type="text" maxlength="40" required placeholder="e.g. Fuel"></label>
      <label class="field"><span class="field-label">Kind</span>
        <select name="kind">${be.map(o=>`<option value="${o.id}" ${o.id==="expense"?"selected":""}>${o.label}</option>`).join("")}</select>
        <span class="field-hint" id="kind-hint">${be[2].hint}</span></label>
      <button class="btn btn-block" type="submit">Add category</button>
    </form>
    ${be.map(o=>{let i=t.filter(l=>l.kind===o.id);return i.length?`<h2 class="section-title">${o.label}</h2><section class="panel">${i.map(s).join("")}</section>`:""}).join("")}`;let c=y("#cat-form",e);c.kind.addEventListener("change",()=>{y("#kind-hint",e).textContent=be.find(o=>o.id===c.kind.value).hint}),c.addEventListener("submit",o=>{o.preventDefault(),Y(c.querySelector('[type="submit"]'),async()=>{try{await ke({name:c.name.value,kind:c.kind.value}),T("Category added","success"),ft(e)}catch(i){E(c,i.errors||[i.message])}})}),e.addEventListener("click",async o=>{let i=o.target.dataset||{},l=t.find(d=>d.id===(i.rename||i.toggle||i.delete));if(l)try{if(i.toggle&&await nt(l.id,!l.active),i.rename){let d=prompt("New name",l.name);if(d===null)return;await ke({...l,name:d})}if(i.delete){if(!await te({title:`Delete "${l.name}"?`,message:"It has no entries.",confirmLabel:"Delete",danger:!0}))return;await at(l.id)}ft(e)}catch(d){T(d.message,"error")}})}function ft(e){let t=document.createElement("div");return t.className="screen",e.replaceWith(t),Ee(t)}var Ce={home:ct,settings:lt,setup:Se,accounts:dt,account:ut,add:Te,edit:(e,t)=>Te(e,["edit",...t]),entries:rt,entry:it,categories:Ee,invoices:ht("Invoices","Create invoices, share them as PDF, and record payments against them.",4),reports:ht("Reports","Daily, monthly and category reports, with PDF and Excel export.",6)},Ot=new Set(["add","edit","entries","entry","accounts","account"]),_t={home:"home",add:"add",edit:"entries",entries:"entries",entry:"entries",invoices:"invoices",reports:"reports"},Me=0;function ht(e,t,n){return a=>{a.innerHTML=`
      <div class="empty">
        <svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-balance"/></svg>
        <h2>${u(e)}</h2>
        <p>${u(t)} This screen arrives in Phase ${n}.</p>
      </div>`}}function Pt(){let e=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);return{name:Ce[e[0]]?e[0]:"home",params:Ce[e[0]]?e.slice(1):[]}}async function yt(){let{name:e,params:t}=Pt(),n=y("#view"),a=_t[e]||null;je(".bottomnav a").forEach(o=>{o.dataset.route===a?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current")});let s=document.createElement("div");s.className="screen",n.replaceChildren(s);let c=++Me;window.__mizanRendered=!1;try{let o=await C();if(c!==Me)return;Ot.has(e)&&!o?.setupComplete?await Se(s,[],{next:location.hash}):await Ce[e](s,t)}catch(o){console.error(o),s.innerHTML=`<div class="empty"><h2>This screen didn't load</h2>
      <p>${u(o.message||String(o))}. Close and reopen MIZAN. Your saved records are not affected.</p></div>`}c===Me&&(window.__mizanRendered=!0),window.scrollTo(0,0)}function Lt(){let e=y("#offline-banner"),t=()=>{e.hidden=navigator.onLine};window.addEventListener("online",t),window.addEventListener("offline",t),t()}function Rt(){let e=y(".topbar");window.addEventListener("scroll",()=>e.classList.toggle("scrolled",window.scrollY>4),{passive:!0})}async function Ht(){if("serviceWorker"in navigator)try{let e=await navigator.serviceWorker.register("./service-worker.js");e.addEventListener("updatefound",()=>{let t=e.installing;t?.addEventListener("statechange",()=>{t.state==="installed"&&navigator.serviceWorker.controller&&T("MIZAN has been updated. Close and reopen the app to use the new version.")})})}catch(e){console.warn("Offline support could not start:",e)}}async function qt(){document.title=S.name,Lt(),Rt();try{await P(),await qe(),Ue()}catch(e){y("#view").innerHTML=`<div class="empty"><h2>Storage is not available</h2>
      <p>${u(e.message)} On iPhone, turn off Private Browsing. Then reopen MIZAN.</p></div>`;return}window.addEventListener("hashchange",yt),await yt(),Ht(),window.__mizanReady=!0}qt();
