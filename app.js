var U=Object.freeze({name:"MIZAN",brand:"by AWF & Co.",tagline:"Your Money. Your Balance. Your Control.",version:"0.4.0",currency:"INR",currencySymbol:"\u20B9",locale:"en-IN"}),dt="mizan",Me=1;var re=Object.freeze({financialYearStartMonth:4,safeToSpendPeriod:"month-end",cardMode:"simple",gstEnabled:!1,backupReminderDays:7,invoicePrefix:"INV"}),Jn=Object.freeze({approaching:75,caution:90,exceeded:100}),Ne=Object.freeze({CASH_IN:{id:"cash_in",label:"Cash In",kind:"in"},CASH_OUT:{id:"cash_out",label:"Cash Out",kind:"out"},BANK_IN:{id:"bank_in",label:"Bank In",kind:"in"},BANK_OUT:{id:"bank_out",label:"Bank Out",kind:"out"},CASH_TO_BANK:{id:"cash_to_bank",label:"Cash to Bank",kind:"transfer"},BANK_TO_CASH:{id:"bank_to_cash",label:"Bank to Cash",kind:"transfer"},BANK_TO_BANK:{id:"bank_to_bank",label:"Bank to Bank",kind:"transfer"}}),ce=Object.freeze([{id:"cash",label:"Cash"},{id:"upi",label:"UPI",needsBank:!0},{id:"bank_transfer",label:"Bank transfer",needsBank:!0},{id:"card",label:"Card",needsBank:!0},{id:"cheque",label:"Cheque",needsBank:!0},{id:"other",label:"Other"}]),ut=Object.freeze([{id:"cat_salary",name:"Salary",kind:"income"},{id:"cat_business",name:"Business income",kind:"income"},{id:"cat_customer",name:"Customer payment",kind:"income"},{id:"cat_commission",name:"Commission",kind:"income"},{id:"cat_interest",name:"Interest",kind:"income"},{id:"cat_other_income",name:"Other income",kind:"income"},{id:"cat_loan_received",name:"Loan received",kind:"receipt"},{id:"cat_contribution",name:"Personal contribution",kind:"receipt"},{id:"cat_household",name:"Household expenses",kind:"expense"},{id:"cat_food",name:"Food",kind:"expense"},{id:"cat_purchases",name:"Purchases",kind:"expense"},{id:"cat_rent",name:"Rent",kind:"expense"},{id:"cat_salary_paid",name:"Salary paid",kind:"expense"},{id:"cat_travel",name:"Travel",kind:"expense"},{id:"cat_personal",name:"Personal expenses",kind:"expense"},{id:"cat_medical",name:"Medical expenses",kind:"expense"},{id:"cat_education",name:"Education",kind:"expense"},{id:"cat_emi",name:"EMI / Loan repayment",kind:"expense"},{id:"cat_other_expense",name:"Other expenses",kind:"expense"}]);var $=Object.freeze({settings:"settings",accounts:"accounts",categories:"categories",transactions:"transactions",attachments:"attachments",clients:"clients",invoices:"invoices",budgets:"budgets",expectedIncome:"expectedIncome",commitments:"commitments",commitmentDues:"commitmentDues",cashClosings:"cashClosings"}),pt=Object.freeze({settings:[],accounts:[["type","type"],["active","active"]],categories:[["kind","kind"]],transactions:[["date","date"],["type","type"],["accountId","accountId"],["toAccountId","toAccountId"],["categoryId","categoryId"],["invoiceId","invoiceId"],["commitmentDueId","commitmentDueId"]],attachments:[["transactionId","transactionId"]],clients:[["name","name"]],invoices:[["clientId","clientId"],["date","date"],["status","status"],["fyNumber","fyNumber",{unique:!0}]],budgets:[["monthCategory","monthCategory",{unique:!0}],["month","month"]],expectedIncome:[["date","date"]],commitments:[["active","active"]],commitmentDues:[["commitmentId","commitmentId"],["dueDate","dueDate"],["commitmentDate","commitmentDate",{unique:!0}]],cashClosings:[["date","date",{unique:!0}]]});function vn(e,n){for(let[t,a]of Object.entries(n)){if(e.objectStoreNames.contains(t))continue;let i=e.createObjectStore(t,{keyPath:"id"});for(let[o,s,c]of a)i.createIndex(o,s,c||{})}}var $n=[{version:1,description:"Initial schema: all v1 object stores and indexes",up(e){vn(e,pt)}}];function mt(e,n,t,a){for(let i of $n)i.version>t&&i.version<=a&&i.up(e,n)}function N(e=new Date){return ft(e)}function ft(e){let n=e.getFullYear(),t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${n}-${t}-${a}`}function K(e){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[n,t,a]=e.split("-").map(Number),i=new Date(n,t-1,a);return i.getFullYear()===n&&i.getMonth()===t-1&&i.getDate()===a}function te(e,n){let[t,a,i]=e.split("-").map(Number);return ft(new Date(t,a-1,i+n))}function ht(e,n=4){let[t,a]=e.split("-").map(Number),i=a>=n?t:t-1;return n===1?String(i):`${i}-${String((i+1)%100).padStart(2,"0")}`}function _(e){if(!K(e))return"";let[n,t,a]=e.split("-").map(Number);return`${a} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][t-1]} ${n}`}function be(){return new Date().toISOString()}var ge=null;function le(e){return new Promise((n,t)=>{e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}function ne(e=dt){return ge||(ge=new Promise((n,t)=>{if(!("indexedDB"in globalThis)){t(new Error("This browser does not support offline storage (IndexedDB)."));return}let a=indexedDB.open(e,Me);a.onupgradeneeded=i=>mt(a.result,a.transaction,i.oldVersion,i.newVersion),a.onsuccess=()=>{let i=a.result;i.onversionchange=()=>{i.close(),ge=null},n(i)},a.onerror=()=>{ge=null,t(a.error)},a.onblocked=()=>t(new Error("Please close other MIZAN tabs and reopen the app."))}),ge)}async function z(e,n){let t=await ne();return le(t.transaction(e).objectStore(e).get(n))}async function j(e){let n=await ne();return le(n.transaction(e).objectStore(e).getAll())}async function Qe(e,n,t){let a=await ne();return le(a.transaction(e).objectStore(e).index(n).getAll(t))}async function V(e,n){if(!n||typeof n.id!="string"||!n.id)throw new Error(`Cannot save to "${e}": record has no id.`);let t=be(),a={...n,createdAt:n.createdAt||t,updatedAt:t},i=await ne();return await le(i.transaction(e,"readwrite").objectStore(e).put(a)),a}async function bt(e,n){let t=await ne();return le(t.transaction(e,"readwrite").objectStore(e).delete(n))}async function gt(e){let n=await ne();return le(n.transaction(e).objectStore(e).count())}async function oe(e,n){let t=await ne();return new Promise((a,i)=>{let o=t.transaction(e,"readwrite"),s=Object.fromEntries(e.map(l=>[l,o.objectStore(l)])),c;o.oncomplete=()=>a(c),o.onerror=()=>i(o.error),o.onabort=()=>i(o.error||new Error("Operation cancelled."));try{c=n(s,o)}catch(l){o.abort(),i(l)}})}async function H(){return await z($.settings,"app")||null}async function ye(e){let n=await H()||{id:"app"};return V($.settings,{...n,...e,id:"app"})}async function yt(){await H()||await V($.settings,{id:"app",setupComplete:!1,appVersion:U.version,financialYearStartMonth:re.financialYearStartMonth,safeToSpendPeriod:re.safeToSpendPeriod,cardMode:re.cardMode,gstEnabled:re.gstEnabled,backupReminderDays:re.backupReminderDays,lastBackupAt:null,pin:null,business:{name:"",address:"",phone:"",email:"",gstin:"",logoDataUrl:"",bankDetails:"",upiId:"",paymentTerms:"Due within 15 days"},invoicePrefix:re.invoicePrefix});let n=await ne(),t=new Set(await le(n.transaction($.categories).objectStore($.categories).getAllKeys())),a=ut.filter(o=>!t.has(o.id));if(!a.length)return;let i=be();await oe([$.categories],({categories:o})=>{for(let s of a)o.add({...s,isDefault:!0,active:!0,createdAt:i,updatedAt:i})})}async function vt(){if(!navigator.storage||!navigator.storage.persist)return null;try{return await navigator.storage.persisted()?!0:await navigator.storage.persist()}catch{return null}}function p(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var x=(e,n=document)=>n.querySelector(e),$t=(e,n=document)=>[...n.querySelectorAll(e)];function L(e){location.hash===e?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=e}function S(e,n="info"){let t=document.getElementById("toast-host");if(!t)return;let a=document.createElement("div");a.className=`toast toast-${n}`,a.setAttribute("role",n==="error"?"alert":"status"),a.textContent=e,t.appendChild(a),setTimeout(()=>a.remove(),3500)}async function Y(e,n){if(e.dataset.busy!=="1"){e.dataset.busy="1",e.disabled=!0;try{return await n()}finally{e.dataset.busy="",e.disabled=!1}}}function Q(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:Math.round(e*100);if(typeof e!="string")return null;let n=e.replace(/[₹,\s]/g,"");if(!/^\d+(\.\d{1,2})?$/.test(n))return null;let[t,a=""]=n.split(".");return Number(t)*100+Number((a+"00").slice(0,2))}function Ae(e){let n=e<0?"-":"",t=Math.abs(e);return`${n}${Math.floor(t/100)}.${String(t%100).padStart(2,"0")}`}function g(e,{symbol:n=!0}={}){let t=e<0?"\u2212":"",a=Math.abs(e),i=Math.floor(a/100),o=String(a%100).padStart(2,"0");return`${t}${n?U.currencySymbol:""}${wn(i)}.${o}`}function wn(e){let n=String(e);if(n.length<=3)return n;let t=n.slice(-3);return`${n.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t}`}var Be=1e10,de=Object.fromEntries(Object.values(Ne).map(e=>[e.id,e])),We=e=>de[e]||null,ae=e=>de[e]?.kind==="transfer",X=e=>de[e]?.kind==="in",In=e=>de[e]?.kind==="out";function Pe(e,n,t){if(!n)return null;if(e==="in")return n.type==="cash"?"cash_in":"bank_in";if(e==="out")return n.type==="cash"?"cash_out":"bank_out";if(e==="transfer"){if(!t||t.id===n.id)return null;if(n.type==="cash"&&t.type==="bank")return"cash_to_bank";if(n.type==="bank"&&t.type==="cash")return"bank_to_cash";if(n.type==="bank"&&t.type==="bank")return"bank_to_bank"}return null}function wt(e){return de[e]?.kind||null}function ve(e){return e?e.type==="cash"?ce.filter(n=>n.id==="cash"||n.id==="other"):ce.filter(n=>n.id!=="cash"):[]}function It(e,n){let t=de[e.type]?.kind;if(t==="in")return e.accountId===n?e.amount:0;if(t==="out")return e.accountId===n?-e.amount:0;if(t==="transfer"){if(e.accountId===n)return-e.amount;if(e.toAccountId===n)return e.amount}return 0}function Oe(e,n,t=null){if(t&&e.openingDate>t)return 0;let a=e.openingBalance||0;for(let i of n)t&&i.date>t||(a+=It(i,e.id));return a}function ue(e,n,t=null){let a={};for(let i of e)a[i.id]=Oe(i,n,t);return a}function $e(e,n){let t=0,a=0;for(let i of e)i.type==="cash"?t+=n[i.id]||0:a+=n[i.id]||0;return{cash:t,bank:a,total:t+a}}function we(e,n,t){let a=0,i=0;for(let o of e)o.date<n||o.date>t||(X(o.type)?a+=o.amount:In(o.type)&&(i+=o.amount));return{moneyIn:a,moneyOut:i}}function xt(e,n,t){let a=[],i=de[e.type];if(!i)return["Choose Money in, Money out or Transfer."];!Number.isInteger(e.amount)||e.amount<=0?a.push("Enter an amount greater than zero."):e.amount>Be&&a.push("That amount is too large for one entry. Check for extra zeros."),K(e.date)||a.push("Choose a valid date."),e.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time)&&a.push("Choose a valid time.");let o=n[e.accountId];if(o||a.push(i.kind==="transfer"?"Choose the account the money leaves from.":"Choose an account."),o){let s=e.type.startsWith("cash")?"cash":"bank";o.type!==s&&a.push("The account does not match the entry type."),K(e.date)&&e.date<o.openingDate&&a.push(`${o.name} starts on ${o.openingDate}. Entries before that date are already inside its opening balance.`)}if(i.kind==="transfer"){let s=n[e.toAccountId];if(!s)a.push("Choose the account the money goes to.");else if(o&&s.id===o.id)a.push("From and To must be different accounts.");else{let c=e.type.endsWith("cash")?"cash":"bank";s.type!==c&&a.push("The receiving account does not match the transfer type."),K(e.date)&&e.date<s.openingDate&&a.push(`${s.name} starts on ${s.openingDate}. Choose a later date.`)}e.categoryId&&a.push("Transfers do not use a category.")}else{e.toAccountId&&a.push("Only transfers have a receiving account.");let s=t[e.categoryId];s?(i.kind==="in"?["income","receipt"]:["expense","repayment"]).includes(s.kind)||a.push(i.kind==="in"?"Choose a money-in category.":"Choose a money-out category."):a.push("Choose a category.")}if(i.kind!=="transfer"||e.paymentMethod){let s=ce.find(c=>c.id===e.paymentMethod);s?o&&!ve(o).some(c=>c.id===s.id)&&a.push(s.needsBank?`${s.label} must be linked to a bank account, not cash.`:`${s.label} can't be used with a bank account.`):a.push("Choose how it was paid.")}return a}function Ke(e,n=[]){let t=[],a=(e.name||"").trim();return a?a.length>40?t.push("Keep the name under 40 characters."):n.some(i=>i.id!==e.id&&i.name.trim().toLowerCase()===a.toLowerCase())&&t.push(`You already have an account called "${a}".`):t.push("Enter a name for the account."),["cash","bank"].includes(e.type)||t.push("Account type must be Cash or Bank."),!Number.isInteger(e.openingBalance)||e.openingBalance<0?t.push("Opening balance must be zero or more."):e.openingBalance>Be&&t.push("Opening balance is too large. Check for extra zeros."),K(e.openingDate)||t.push("Choose a valid opening date."),t}function kt(e,n,t={}){let a=(n.q||"").trim().toLowerCase(),{accountsById:i={},categoriesById:o={}}=t;return e.filter(s=>!(n.from&&s.date<n.from||n.to&&s.date>n.to||n.accountId&&s.accountId!==n.accountId&&s.toAccountId!==n.accountId||n.categoryId&&s.categoryId!==n.categoryId||n.method&&s.paymentMethod!==n.method||n.type&&s.type!==n.type||a&&![s.description,s.partyName,s.reference,s.notes,s.upiApp,o[s.categoryId]?.name,i[s.accountId]?.name,i[s.toAccountId]?.name,(s.amount/100).toFixed(2)].filter(Boolean).join(" ").toLowerCase().includes(a)))}function Re(e){return[...e].sort((n,t)=>(t.date||"").localeCompare(n.date||"")||(t.time||"").localeCompare(n.time||"")||(t.createdAt||"").localeCompare(n.createdAt||""))}function St(e,n,t){let a=xn(t,-1),i=t<e.openingDate?0:t===e.openingDate?e.openingBalance||0:Oe(e,n,a),o=0,s=0,c=[];if(t>=e.openingDate)for(let l of n){if(l.date!==t)continue;let r=It(l,e.id);r>0?o+=r:r<0&&(s-=r),r!==0&&c.push(l)}return{opening:i,receipts:o,payments:s,closing:i+o-s,entries:c}}function At(e,n){return Number.isInteger(e)?e-n:null}function xn(e,n){let[t,a,i]=e.split("-").map(Number),o=new Date(t,a-1,i+n);return`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`}function q(e){let n=globalThis.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{let a=Math.random()*16|0;return(t==="x"?a:a&3|8).toString(16)});return e?`${e}_${n}`:n}var Tt={draft:"Draft",unpaid:"Unpaid",partial:"Partially paid",paid:"Paid",overdue:"Overdue",cancelled:"Cancelled"};function Dt(e){let n=String(e??"").trim().replace(/,/g,"");if(!/^\d+(\.\d{1,2})?$/.test(n))return null;let t=Number(n);return t>0&&t<=1e6?t:null}function Ie(e,n){return Math.round(Math.round(e*100)*n/100)}function pe(e,n=0){let t=e.reduce((i,o)=>i+Ie(o.qty,o.rate),0),a=Number.isInteger(n)?n:0;return{subtotal:t,discount:a,total:t-a}}function me(e,n,t=null){return n.reduce((a,i)=>i.invoiceId===e&&i.id!==t?a+i.amount:a,0)}function Et(e,n,t){return e.status==="draft"?"draft":e.status==="cancelled"?"cancelled":n>=e.total&&e.total>0?"paid":e.dueDate&&e.dueDate<t?"overdue":n>0?"partial":"unpaid"}function Ct(e,n,t="INV"){let a=(t||"INV").toUpperCase().replace(/[^A-Z0-9/-]/g,"").slice(0,10)||"INV",i=0;for(let s of e){if(s.fy!==n||!s.number)continue;let c=s.number.match(/(\d+)$/);c&&(i=Math.max(i,Number(c[1])))}return`${a}-${String(i+1).padStart(4,"0")}`.slice(-16)}function Lt(e,n=4){return ht(e,n)}function Mt(e,{forIssue:n=!1,paid:t=0}={}){let a=[];e.client?.name?.trim()||a.push("Enter the client name."),K(e.date)||a.push("Choose the invoice date."),e.dueDate&&(!K(e.dueDate)||e.dueDate<e.date)&&a.push("The due date must be on or after the invoice date."),e.items?.length||a.push("Add at least one item."),(e.items||[]).forEach((o,s)=>{let c=e.items.length>1?` (item ${s+1})`:"";o.description?.trim()||a.push(`Describe the service${c}.`),o.qty>0||a.push(`Quantity must be more than 0${c}.`),(!Number.isInteger(o.rate)||o.rate<0)&&a.push(`Enter a valid rate${c}.`)});let i=pe(e.items||[],e.discount);return e.discount<0&&a.push("Discount cannot be negative."),e.discount>i.subtotal&&a.push("Discount cannot be more than the subtotal."),i.total>Be&&a.push("Invoice total is too large. Check for extra zeros."),n&&i.total<=0&&a.push("The invoice total must be more than \u20B90 to issue it."),t>0&&i.total<t&&a.push("The total cannot be less than what has already been paid."),a}function Nt(e){let n=[];return e?.name?.trim()||n.push("your business or personal name"),e?.address?.trim()||n.push("your address"),!e?.phone?.trim()&&!e?.email?.trim()&&n.push("a phone number or email"),n}function Bt(e,n,t){if(!e)return["That invoice no longer exists."];if(e.status==="draft")return["Issue the invoice before recording a payment."];if(e.status==="cancelled")return["This invoice is cancelled, so payments cannot be linked to it."];let a=e.total-t;return n>a?[a<=0?"This invoice is already fully paid.":`The payment is more than the amount due (\u20B9${(a/100).toFixed(2)}).`]:[]}var C=class extends Error{constructor(n){super(n.join(" ")),this.errors=n}},Pt=e=>Object.fromEntries(e.map(n=>[n.id,n]));async function B(){let[e,n,t]=await Promise.all([j($.accounts),j($.categories),j($.transactions)]);return e.sort((a,i)=>a.type===i.type?(a.sortOrder??0)-(i.sortOrder??0)||a.name.localeCompare(i.name):a.type==="cash"?-1:1),n.sort((a,i)=>a.name.localeCompare(i.name)),{accounts:e,categories:n,transactions:t,accountsById:Pt(e),categoriesById:Pt(n)}}async function Ot({cash:e,banks:n}){let t=be(),a=[{id:q("acc"),name:"Cash",type:"cash",openingBalance:e.openingBalance,openingDate:e.openingDate,active:!0,sortOrder:0},...n.map((s,c)=>({id:q("acc"),name:s.name.trim(),type:"bank",openingBalance:s.openingBalance,openingDate:s.openingDate,active:!0,sortOrder:c+1}))],i=[];if(a.forEach((s,c)=>Ke(s,a.slice(0,c)).forEach(l=>i.push(l))),i.length)throw new C([...new Set(i)]);if((await j($.accounts)).length)throw new C(["Accounts are already set up. Use Accounts to add more."]);return await oe([$.accounts],({accounts:s})=>{for(let c of a)s.add({...c,createdAt:t,updatedAt:t})}),await ye({setupComplete:!0}),a}async function Rt(e){let{accounts:n,transactions:t}=await B(),a=!e.id,i={active:!0,sortOrder:n.length,...e,id:e.id||q("acc"),name:(e.name||"").trim()},o=Ke(i,n);if(!a){let c=t.filter(r=>r.accountId===i.id||r.toAccountId===i.id).map(r=>r.date).sort()[0];c&&i.openingDate>c&&o.push(`The opening date can't be after the first entry on this account (${c}).`);let l=n.find(r=>r.id===i.id);l&&l.type!==i.type&&o.push("An account's type can't be changed.")}if(o.length)throw new C(o);return V($.accounts,i)}async function _t(e,n){let{accounts:t,transactions:a}=await B(),i=t.find(o=>o.id===e);if(!i)throw new C(["Account not found."]);if(!n){if(i.type==="cash")throw new C(["The Cash account can't be deactivated."]);if(Oe(i,a)!==0)throw new C(["Move the remaining balance to another account first. Only accounts at \u20B90 can be deactivated."])}return V($.accounts,{...i,active:n})}async function Ht(e){let{accounts:n,transactions:t}=await B(),a=n.find(i=>i.id===e);if(a){if(a.type==="cash")throw new C(["The Cash account can't be deleted."]);if(t.some(i=>i.accountId===e||i.toAccountId===e))throw new C(["This account has entries, so it can only be deactivated, not deleted."]);await oe([$.accounts],({accounts:i})=>{i.delete(e)})}}async function Te(e,{receipt:n,isNew:t=!1}={}){let{accountsById:a,categoriesById:i}=await B(),o=t||!e.id,s=o?null:await z($.transactions,e.id);if(!o&&!s)throw new C(["This entry no longer exists."]);let c={description:"",partyName:"",reference:"",notes:"",upiApp:"",invoiceId:null,commitmentDueId:null,attachmentIds:[],...s||{},...e,id:e.id||q("txn")};ae(c.type)?c.categoryId=null:c.toAccountId=null,c.paymentMethod!=="upi"&&(c.upiApp="");for(let f of["description","partyName","reference","notes","upiApp"])c[f]=String(c[f]||"").trim().slice(0,500);let l=xt(c,a,i);if(c.invoiceId)if(!X(c.type))l.push("A payment linked to an invoice must be money in.");else{let f=await z($.invoices,c.invoiceId),b=await j($.transactions);l.push(...Bt(f,c.amount,me(c.invoiceId,b,c.id)))}if(l.length)throw new C(l);let r=be(),u=n!==void 0?s?.attachmentIds||[]:[],d=null;n?(d={id:q("att"),transactionId:c.id,...n,createdAt:r,updatedAt:r},c.attachmentIds=[d.id]):n===null&&(c.attachmentIds=[]);let m={...c,createdAt:s?.createdAt||r,updatedAt:r};try{await oe([$.transactions,$.attachments],({transactions:f,attachments:b})=>{o?f.add(m):f.put(m);for(let h of u)b.delete(h);d&&b.add(d)})}catch(f){throw f?.name==="ConstraintError"?new C(["This entry has already been saved."]):f}return m}async function qt(e){let n=await z($.transactions,e);n&&await oe([$.transactions,$.attachments],({transactions:t,attachments:a})=>{t.delete(e);for(let i of n.attachmentIds||[])a.delete(i)})}async function _e(e){return z($.transactions,e)}async function He(e){return Qe($.attachments,"transactionId",e)}async function Ge(e){let n=await j($.categories),t=(e.name||"").trim(),a=[];t?t.length>40&&a.push("Keep the name under 40 characters."):a.push("Enter a category name."),["income","receipt","expense","repayment"].includes(e.kind)||a.push("Choose what kind of category this is."),n.some(o=>o.id!==e.id&&o.kind===e.kind&&o.name.toLowerCase()===t.toLowerCase())&&a.push(`"${t}" already exists.`);let i=e.id?n.find(o=>o.id===e.id):null;if(i?.isDefault&&i.kind!==e.kind&&a.push("A built-in category's kind can't be changed."),a.length)throw new C(a);return V($.categories,{active:!0,isDefault:!1,...i||{},...e,name:t,id:e.id||q("cat")})}async function Ut(e,n){let t=await z($.categories,e);t&&await V($.categories,{...t,active:n})}async function jt(e){let n=await z($.categories,e);if(!n)return;if(n.isDefault)throw new C(["Built-in categories can be hidden but not deleted."]);let t=await Qe($.transactions,"categoryId",e);if(t.length)throw new C([`Used by ${t.length} entr${t.length===1?"y":"ies"}. Hide it instead.`]);await oe([$.categories],({categories:a})=>{a.delete(e)})}function P(e,n){let t=e.querySelector(".form-errors");if(t||(t=document.createElement("div"),t.className="form-errors",t.setAttribute("role","alert"),e.prepend(t)),!n||!n.length){t.remove();return}t.innerHTML=n.length===1?`<p>${p(n[0])}</p>`:`<p>Please fix these:</p><ul>${n.map(a=>`<li>${p(a)}</li>`).join("")}</ul>`,t.scrollIntoView({block:"center",behavior:"smooth"})}function Z({name:e,value:n=null,label:t,big:a=!1,required:i=!0,placeholder:o="0.00"}){let s=Number.isInteger(n)?Ae(n).replace(/\.00$/,""):"";return`
    <label class="field ${a?"field-amount":""}">
      <span class="field-label">${p(t)}</span>
      <span class="money-input"><span class="money-prefix" aria-hidden="true">\u20B9</span>
        <input name="${e}" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next"
          placeholder="${o}" value="${p(s)}" ${i?"required":""}>
      </span>
    </label>`}function De(e,n,{valueKey:t="id",labelKey:a="name",blank:i=null}={}){return(i!==null?`<option value="">${p(i)}</option>`:"")+e.map(s=>`<option value="${p(s[t])}" ${s[t]===n?"selected":""}>${p(s[a])}</option>`).join("")}function J({title:e,message:n,confirmLabel:t="Confirm",cancelLabel:a="Cancel",danger:i=!1}){return new Promise(o=>{let s=document.activeElement,c=document.createElement("div");c.className="modal-backdrop",c.innerHTML=`
      <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-msg">
        <h2 id="modal-title">${p(e)}</h2>
        <p id="modal-msg">${p(n)}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-act="cancel">${p(a)}</button>
          <button type="button" class="btn ${i?"btn-danger":""}" data-act="ok">${p(t)}</button>
        </div>
      </div>`;let l=u=>{c.remove(),document.removeEventListener("keydown",r),s?.focus?.(),o(u)},r=u=>{u.key==="Escape"&&l(!1)};c.addEventListener("click",u=>{u.target===c&&l(!1);let d=u.target.closest("[data-act]")?.dataset.act;d&&l(d==="ok")}),document.addEventListener("keydown",r),document.body.appendChild(c),c.querySelector('[data-act="cancel"]').focus()})}var Ze=100,R={q:"",from:"",to:"",accountId:"",categoryId:"",method:"",type:""},Ft=e=>ce.find(n=>n.id===e)?.label||"";function zt(e,n){return e.description?e.description:ae(e.type)?We(e.type).label:n.categoriesById[e.categoryId]?.name||"Entry"}function kn(e,n){let t=n.accountsById[e.accountId]?.name||"?",a=[];ae(e.type)?a.push(`${t} \u2192 ${n.accountsById[e.toAccountId]?.name||"?"}`):(e.description&&a.push(n.categoriesById[e.categoryId]?.name||""),a.push(t));let i=e.paymentMethod==="upi"&&e.upiApp?`UPI \xB7 ${e.upiApp}`:Ft(e.paymentMethod);return i&&e.paymentMethod!=="cash"&&a.push(i),a.filter(Boolean).join(" \xB7 ")}function Sn(e){if(ae(e.type))return`<span class="row-value">${g(e.amount)}</span>`;let n=X(e.type);return`<span class="row-value ${n?"in":"out"}">${n?"+":"\u2212"}${g(e.amount)}</span>`}function Ee(e,n){return`<a class="row row-link" href="#/entry/${encodeURIComponent(e.id)}">
    <span class="row-main"><span class="row-title">${p(zt(e,n))}${e.attachmentIds?.length?' <span class="chip">Photo</span>':""}</span>
    <span class="row-meta">${p(kn(e,n))}</span></span>
    ${Sn(e)}</a>`}async function Vt(e,n=[]){let t=await B();n[0]==="account"&&t.accountsById[n[1]]&&(Object.keys(R).forEach(l=>{R[l]=""}),R.accountId=n[1]);let a=Object.values(Ne).map(l=>({id:l.id,name:l.label})),i=()=>["from","to","accountId","categoryId","method","type"].filter(l=>R[l]).length;if(e.innerHTML=`
    <div class="page-title"><h1>Entries</h1></div>
    ${t.transactions.length?`
    <form id="filter-form" class="filters" role="search" onsubmit="return false">
      <input type="search" name="q" placeholder="Search description, party, amount\u2026" value="${p(R.q)}" aria-label="Search entries">
      <details ${i()?"open":""}>
        <summary>Filters <span id="filter-count">${i()?`(${i()})`:""}</span></summary>
        <div class="quick-ranges">
          <button type="button" class="chip-btn" data-range="today">Today</button>
          <button type="button" class="chip-btn" data-range="7">Last 7 days</button>
          <button type="button" class="chip-btn" data-range="month">This month</button>
        </div>
        <div class="field-row">
          <label class="field"><span class="field-label">From</span><input type="date" name="from" value="${R.from}"></label>
          <label class="field"><span class="field-label">To</span><input type="date" name="to" value="${R.to}"></label>
        </div>
        <label class="field"><span class="field-label">Account</span><select name="accountId">${De(t.accounts,R.accountId,{blank:"All accounts"})}</select></label>
        <label class="field"><span class="field-label">Category</span><select name="categoryId">${De(t.categories,R.categoryId,{blank:"All categories"})}</select></label>
        <div class="field-row">
          <label class="field"><span class="field-label">Method</span><select name="method">${De(ce,R.method,{labelKey:"label",blank:"All"})}</select></label>
          <label class="field"><span class="field-label">Type</span><select name="type">${De(a,R.type,{blank:"All"})}</select></label>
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
    </div>`}`,!t.transactions.length)return;let o=x("#filter-form",e),s=Ze;function c(){let l=Re(kt(t.transactions,R,t)),r=we(l,"0000-01-01","9999-12-31");x("#summary",e).innerHTML=`
      <span>${l.length} entr${l.length===1?"y":"ies"}</span>
      <span><span class="in">+${g(r.moneyIn)}</span> &nbsp; <span class="out">\u2212${g(r.moneyOut)}</span></span>`;let u=i();if(x("#filter-count",e).textContent=u?`(${u})`:"",!l.length){x("#list",e).innerHTML='<div class="empty"><h2>Nothing matches</h2><p>Try a different search or clear the filters.</p></div>';return}let d="",m=null;for(let f of l.slice(0,s))f.date!==m&&(m&&(d+="</section>"),m=f.date,d+=`<h2 class="day-head">${f.date===N()?"Today":_(f.date)}</h2><section class="panel">`),d+=Ee(f,t);d+="</section>",l.length>s&&(d+=`<button type="button" class="btn btn-secondary btn-block" id="more">Show more (${l.length-s} left)</button>`),x("#list",e).innerHTML=d}o.addEventListener("input",l=>{l.target.name in R&&(R[l.target.name]=l.target.value,s=Ze,c())}),e.addEventListener("click",l=>{l.target.id==="more"&&(s+=Ze,c()),l.target.id==="clear-filters"&&(Object.keys(R).forEach(u=>{R[u]=""}),o.reset(),o.querySelectorAll("input,select").forEach(u=>{u.value=""}),c());let r=l.target.dataset?.range;if(r){let u=N();R.to=u,R.from=r==="today"?u:r==="7"?te(u,-6):`${u.slice(0,8)}01`,o.from.value=R.from,o.to.value=R.to,c()}}),c()}async function Yt(e,n){let t=await _e(n[0]);if(!t){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let a=await B(),i=t.attachmentIds?.length?await He(t.id):[],o=We(t.type),s=a.accountsById[t.accountId],c=a.accountsById[t.toAccountId],l=(u,d)=>d?`<div><dt>${u}</dt><dd>${p(d)}</dd></div>`:"",r=ae(t.type)?`Moved ${g(t.amount)} from ${s?.name} to ${c?.name}. Not income or expense.`:`${X(t.type)?"Added to":"Taken from"} ${s?.name}.`;e.innerHTML=`
    <div class="detail-head">
      <p class="label">${p(o.label)}</p>
      <p class="figure ${ae(t.type)?"":X(t.type)?"in":"out"}">${ae(t.type)?"":X(t.type)?"+":"\u2212"}${g(t.amount)}</p>
      <p class="sub">${p(r)}</p>
    </div>
    <section class="panel"><div class="panel-body">
      <dl class="facts">
        ${l("Date",`${_(t.date)}${t.time?`, ${t.time}`:""}`)}
        ${l("Description",t.description)}
        ${ae(t.type)?l("From",s?.name)+l("To",c?.name):l("Category",a.categoriesById[t.categoryId]?.name)+l("Account",s?.name)}
        ${l("Method",Ft(t.paymentMethod))}
        ${l("UPI app",t.upiApp)}
        ${l(X(t.type)?"Received from":"Paid to",t.partyName)}
        ${l("Reference",t.reference)}
        ${l("Notes",t.notes)}
      </dl>
      ${t.invoiceId?`<p class="note" style="margin-top:10px">Payment for an invoice. <a href="#/invoice/${encodeURIComponent(t.invoiceId)}">Open invoice</a></p>`:""}
    </div></section>
    ${i.map(u=>`<figure class="receipt"><img src="${u.dataUrl}" alt="Receipt photo"></figure>`).join("")}
    <div class="actions">
      <a class="btn btn-block" href="#/edit/${encodeURIComponent(t.id)}">Edit</a>
      <button type="button" class="btn btn-secondary btn-block danger-text" id="delete">Delete entry</button>
    </div>
    <p class="note meta-note">Created ${new Date(t.createdAt).toLocaleString("en-IN")}${t.updatedAt!==t.createdAt?` \xB7 edited ${new Date(t.updatedAt).toLocaleString("en-IN")}`:""}</p>`,x("#delete",e).addEventListener("click",async()=>{await J({title:"Delete this entry?",message:`${g(t.amount)} \xB7 ${zt(t,a)}. Balances will be recalculated.${t.invoiceId?" The linked invoice will show this amount as due again.":""} This can't be undone.`,confirmLabel:"Delete",danger:!0})&&(await qt(t.id),S("Entry deleted","success"),L("#/entries"))})}async function fe(){let[e,n,t]=await Promise.all([j($.invoices),j($.transactions),j($.clients)]),a=N(),i=e.map(o=>Qt(o,n,a));return i.sort((o,s)=>(s.date||"").localeCompare(o.date||"")||(s.number||"").localeCompare(o.number||"")),t.sort((o,s)=>o.name.localeCompare(s.name)),{invoices:i,transactions:n,clients:t}}function Qt(e,n,t=N()){let a=me(e.id,n),i=n.filter(o=>o.invoiceId===e.id).sort((o,s)=>o.date.localeCompare(s.date));return{...e,paid:a,outstanding:Math.max(0,e.total-a),view:Et(e,a,t),payments:i}}async function xe(e){let n=await z($.invoices,e);return n?Qt(n,await j($.transactions)):null}async function An(e){let n=await j($.clients),t=e.name.trim(),i={...n.find(o=>o.name.trim().toLowerCase()===t.toLowerCase())||{id:q("cli")},name:t,address:e.address||"",phone:e.phone||"",email:e.email||"",gstin:e.gstin||""};return await V($.clients,i),i}async function Wt(e,{issue:n=!1}={}){let t=await H(),a=e.id?await z($.invoices,e.id):null,i=await j($.transactions),o=a?me(a.id,i):0,s=n||a&&a.status!=="draft",c=Mt(e,{forIssue:s,paid:o});if(a?.status==="cancelled"&&c.push("Cancelled invoices cannot be edited."),c.length)throw new C(c);let l=await An(e.client),r=pe(e.items,e.discount),u={...a||{},id:a?.id||e.id||q("inv"),type:"non-gst",status:a?.status||"draft",date:e.date,dueDate:e.dueDate||null,clientId:l.id,clientSnapshot:{name:l.name,address:l.address,phone:l.phone,email:l.email,gstin:l.gstin},items:e.items.map(d=>({description:d.description.trim(),qty:d.qty,rate:d.rate})),discount:r.discount,subtotal:r.subtotal,total:r.total,paymentTerms:(e.paymentTerms||"").trim(),notes:(e.notes||"").trim()};if(u.status==="draft"&&(u.businessSnapshot=t.business),n&&u.status==="draft"){for(let d=0;d<3;d++){let m=await j($.invoices),f=Lt(u.date,t.financialYearStartMonth),b=Ct(m,f,t.invoicePrefix),h={...u,status:"issued",fy:f,number:b,fyNumber:`${f}|${b}`,issuedAt:new Date().toISOString(),businessSnapshot:t.business};try{return await V($.invoices,h)}catch(E){if(E?.name!=="ConstraintError")throw E}}throw new C(["Could not assign an invoice number. Please try again."])}return V($.invoices,u)}async function Kt(e){let n=await xe(e);if(n){if(n.paid>0)throw new C(["This invoice has payments. Delete or move those payments first."]);await V($.invoices,{...Tn(n),status:"cancelled",cancelledAt:new Date().toISOString()})}}async function Gt(e){let n=await z($.invoices,e);if(n){if(n.status!=="draft")throw new C(["Issued invoices cannot be deleted. Cancel it instead."]);await oe([$.invoices],({invoices:t})=>{t.delete(e)})}}function Tn(e){let{paid:n,outstanding:t,view:a,payments:i,...o}=e;return o}async function Zt(e,n={}){let t=await H();return ye({...n,business:{...t.business,...e}})}async function Xt(e){let n=await H(),t=await B(),a=N(),i=ue(t.accounts,t.transactions,a),o=$e(t.accounts,i),s=we(t.transactions,a,a),c=Re(t.transactions.filter(h=>h.date<=a)).slice(0,5),l=t.accounts.filter(h=>h.active||i[h.id]!==0),r=l.filter(h=>h.type==="bank"),u=!!n?.setupComplete,{invoices:d}=await fe(),m=d.filter(h=>["unpaid","partial","overdue"].includes(h.view)),f=m.reduce((h,E)=>h+E.outstanding,0),b=m.filter(h=>h.view==="overdue");e.innerHTML=`
    <section class="balance-head" aria-label="Total available balance">
      <p class="label">Total available</p>
      <p class="figure ${o.total<0?"out":""}">${g(o.total)}</p>
      <div class="beam"></div>
      <p class="sub">${u?`Cash ${g(o.cash)} \xB7 Bank ${g(o.bank)}`:"No accounts yet"}</p>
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
      ${l.map(h=>`
        <a class="row row-link" href="#/entries/account/${encodeURIComponent(h.id)}">
          <span class="row-title">${p(h.name)}</span>
          <span class="row-value ${i[h.id]<0?"out":""}">${g(i[h.id])}</span>
        </a>`).join("")}
      ${r.length>1?`<div class="row row-total"><span class="row-title">Total bank</span><span class="row-value">${g(o.bank)}</span></div>`:""}
    </section>

    <section class="today" aria-label="Today">
      <div><span class="label">Received today</span><span class="num in">${g(s.moneyIn)}</span></div>
      <div><span class="label">Paid today</span><span class="num out">${g(s.moneyOut)}</span></div>
    </section>

    ${m.length?`
    <a class="panel receivable" href="#/invoices">
      <span><span class="label">To receive from ${m.length} invoice${m.length>1?"s":""}</span>
      <span class="num">${g(f)}</span></span>
      <span class="label ${b.length?"out":""}">${b.length?`${b.length} overdue`:"None overdue"}</span>
    </a>
    <p class="note receivable-note">Not included in your available balance until received.</p>`:""}

    <nav class="tools" aria-label="Daily tools">
      <a class="row row-link" href="#/closing"><span class="row-main"><span class="row-title">Daily cash closing</span><span class="row-meta">Count your cash and check it matches</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
      <a class="row row-link" href="#/position"><span class="row-main"><span class="row-title">Financial position</span><span class="row-meta">All balances on any date</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
    </nav>

    <section class="panel">
      <div class="panel-head"><h2>Recent entries</h2>${c.length?'<a href="#/entries">See all</a>':""}</div>
      ${c.length?c.map(h=>Ee(h,t)).join(""):`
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

    <p class="brand-credit">${p(U.brand)}<span class="tagline">${p(U.tagline)}</span></p>
  `}var qe=[{id:"system",label:"Automatic"},{id:"light",label:"Light"},{id:"dark",label:"Dark"}];function Jt(){try{return localStorage.getItem("mizan.theme")||"system"}catch{return"system"}}function Ue(e){let n=qe.some(i=>i.id===e)?e:"system",t=document.documentElement;n==="system"?t.removeAttribute("data-theme"):t.setAttribute("data-theme",n);try{localStorage.setItem("mizan.theme",n)}catch{}let a=n==="dark"||n==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;return document.querySelector('meta[name="theme-color"]')?.setAttribute("content",a?"#16191B":"#F6F7F5"),n}function Dn(){return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0}async function En(){let e={persisted:null,usedMB:null,quotaMB:null};if(navigator.storage?.persisted&&(e.persisted=await navigator.storage.persisted().catch(()=>null)),navigator.storage?.estimate){let n=await navigator.storage.estimate().catch(()=>null);n&&(e.usedMB=(n.usage/1048576).toFixed(2),e.quotaMB=Math.round(n.quota/1048576))}return e}async function en(e){let[n,t,a]=await Promise.all([H(),En(),gt($.categories)]),i=!!navigator.serviceWorker?.controller,o=t.persisted===!0?"Protected":t.persisted===!1?"Not protected \u2014 keep backups":"Unknown on this browser";e.innerHTML=`
    <div class="page-title"><h1>Settings</h1></div>

    <section class="panel">
      <a class="row row-link" href="#/accounts"><span class="row-title">Accounts</span><span class="row-meta">Cash and banks, opening balances</span></a>
      <a class="row row-link" href="#/closing"><span class="row-title">Daily cash closing</span><span class="row-meta">Count cash, see differences</span></a>
      <a class="row row-link" href="#/position"><span class="row-title">Financial position</span><span class="row-meta">Balances on any date</span></a>
      <a class="row row-link" href="#/business"><span class="row-title">Invoice settings</span><span class="row-meta">Name, logo, bank, UPI</span></a>
      <a class="row row-link" href="#/categories"><span class="row-title">Categories</span><span class="row-meta">Add, rename, hide</span></a>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>Appearance</h2></div>
      <div class="panel-body">
        <div class="segmented" role="radiogroup" aria-label="Theme">
          ${qe.map(s=>`<label class="seg"><input type="radio" name="theme" value="${s.id}" ${(n?.theme||"system")===s.id?"checked":""}><span>${s.label}</span></label>`).join("")}
        </div>
        <p class="note" style="margin-top:8px">Automatic follows your phone's light or dark setting.</p>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>This device</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>Installed on home screen</dt><dd>${Dn()?"Yes":"No"}</dd></div>
          <div><dt>Works offline</dt><dd>${i?"Yes":"After next reopen"}</dd></div>
          <div><dt>Storage</dt><dd>${p(o)}</dd></div>
          <div><dt>Space used</dt><dd>${t.usedMB!==null?`${t.usedMB} MB`:"\u2014"}</dd></div>
          <div><dt>Categories ready</dt><dd>${a}</dd></div>
        </dl>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>About</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>App</dt><dd>${p(U.name)} ${p(U.version)}</dd></div>
          <div><dt>Database version</dt><dd>${Me}</dd></div>
          <div><dt>Financial year starts</dt><dd>${n?.financialYearStartMonth===4?"April":n?.financialYearStartMonth}</dd></div>
        </dl>
      </div>
    </section>

    <p class="note">Budgets, PIN lock and backups will appear here as each phase is completed.</p>
    <p class="brand-credit">${p(U.name)} ${p(U.brand)}<span class="tagline">${p(U.tagline)}</span></p>
  `,e.addEventListener("change",async s=>{s.target.name==="theme"&&(Ue(s.target.value),await ye({theme:s.target.value}),S(`Theme: ${qe.find(c=>c.id===s.target.value).label}`,"success"))})}var Cn=["SBI","Federal Bank","HDFC Bank","ICICI Bank","Axis Bank","Canara Bank","South Indian Bank","Kotak Bank"];async function Xe(e,n,{next:t}={}){if((await H())?.setupComplete){L("#/accounts");return}let i=N();e.innerHTML=`
    <div class="page-title">
      <h1>Set up your accounts</h1>
      <p>Enter what you have right now. These are opening balances. They are not counted as income.</p>
    </div>
    <form id="setup-form" class="form" novalidate>
      <label class="field">
        <span class="field-label">Balances as on</span>
        <input type="date" name="openingDate" value="${i}" max="${i}" required>
        <span class="field-hint">Usually today. Only entries from this date onward are recorded.</span>
      </label>

      <section class="form-section">
        <h2>Cash in hand</h2>
        ${Z({name:"cash",label:"Cash you have now",required:!1,placeholder:"0"})}
      </section>

      <section class="form-section">
        <h2>Bank accounts</h2>
        <p class="note">Add each bank you use. No account number is needed.</p>
        <div id="bank-rows"></div>
        <div class="suggest" aria-label="Quick add a bank">
          ${Cn.map(l=>`<button type="button" class="chip-btn" data-bank="${p(l)}">+ ${p(l)}</button>`).join("")}
        </div>
        <button type="button" class="btn btn-secondary btn-block" id="add-bank">Add another bank</button>
      </section>

      <button class="btn btn-block" type="submit">Save and start</button>
    </form>`;let o=x("#bank-rows",e),s=(l="")=>{let r=document.createElement("div");r.className="bank-row",r.innerHTML=`
      <label class="field"><span class="field-label">Bank name</span>
        <input name="bankName" type="text" maxlength="40" autocomplete="off" placeholder="e.g. SBI" value="${p(l)}"></label>
      ${Z({name:"bankBalance",label:"Balance now",required:!1,placeholder:"0"})}
      <button type="button" class="icon-text-btn" data-remove aria-label="Remove this bank">Remove</button>`,o.appendChild(r),l?r.querySelector('[name="bankBalance"]').focus():r.querySelector("input").focus()};o.children.length||s(),e.addEventListener("click",l=>{let r=l.target.closest("[data-bank]");if(r){let u=[...o.querySelectorAll('[name="bankName"]')].find(d=>!d.value.trim());u?(u.value=r.dataset.bank,u.closest(".bank-row").querySelector('[name="bankBalance"]').focus()):s(r.dataset.bank),r.remove()}l.target.closest("#add-bank")&&s(),l.target.closest("[data-remove]")&&l.target.closest(".bank-row").remove()});let c=x("#setup-form",e);c.addEventListener("submit",l=>{l.preventDefault(),Y(c.querySelector('[type="submit"]'),async()=>{let r=[],u=c.openingDate.value,d=c.cash.value.trim(),m=d===""?0:Q(d);m===null&&r.push("Cash amount: use numbers only, like 2500 or 2500.50.");let f=[];for(let b of o.querySelectorAll(".bank-row")){let h=b.querySelector('[name="bankName"]').value.trim(),E=b.querySelector('[name="bankBalance"]').value.trim();if(!h&&!E)continue;let v=E===""?0:Q(E);h||r.push("Every bank needs a name."),v===null&&r.push(`${h||"Bank"} balance: use numbers only.`),f.push({name:h,openingBalance:v??0,openingDate:u})}if(r.length)return P(c,r);try{await Ot({cash:{openingBalance:m,openingDate:u},banks:f}),S("Accounts saved","success"),L(t||"#/home")}catch(b){P(c,b instanceof C?b.errors:[b.message])}})})}async function tn(e){if(!(await H())?.setupComplete){L("#/setup");return}let{accounts:t,transactions:a}=await B(),i=ue(t,a,N()),o=$e(t,i),s=t.filter(r=>r.active),c=t.filter(r=>!r.active),l=r=>`
    <a class="row row-link" href="#/account/${encodeURIComponent(r.id)}">
      <span class="row-main">
        <span class="row-title">${p(r.name)}</span>
        <span class="row-meta">Opening ${g(r.openingBalance)} on ${_(r.openingDate)} \xB7 <span class="edit-hint">Edit</span></span>
      </span>
      <span class="row-value ${i[r.id]<0?"out":""}">${g(i[r.id])}</span>
    </a>`;e.innerHTML=`
    <div class="page-title"><h1>Accounts</h1><p>Tap an account to change its name, opening balance or opening date.</p></div>
    <section class="panel">
      ${s.map(l).join("")}
      <div class="row row-total"><span class="row-title">Total</span><span class="row-value">${g(o.total)}</span></div>
    </section>
    <a class="btn btn-secondary btn-block" href="#/account/new">Add bank account</a>
    ${c.length?`
      <h2 class="section-title">Deactivated</h2>
      <section class="panel muted">${c.map(l).join("")}</section>`:""}
  `}async function nn(e,n){let t=n[0],{accounts:a,transactions:i}=await B(),o=t==="new",s=o?{name:"",type:"bank",openingBalance:0,openingDate:N(),active:!0}:a.find(u=>u.id===t);if(!s){e.innerHTML='<div class="empty"><h2>Account not found</h2><p><a href="#/accounts">Back to accounts</a></p></div>';return}let c=!o&&i.some(u=>u.accountId===s.id||u.toAccountId===s.id),l=o?0:ue([s],i)[s.id];e.innerHTML=`
    <div class="page-title"><h1>${o?"Add bank account":`Edit ${p(s.name)}`}</h1>
      ${o?"":`<p>${s.type==="cash"?"Cash":"Bank"} \xB7 balance ${g(l)}${s.active?"":" \xB7 deactivated"}</p>`}</div>
    <form id="acc-form" class="form" novalidate>
      <label class="field"><span class="field-label">Name</span>
        <input name="name" type="text" maxlength="40" required value="${p(s.name)}" ${s.type==="cash"?"readonly":""} placeholder="e.g. HDFC Bank"></label>
      ${Z({name:"openingBalance",value:s.openingBalance,label:"Opening balance",required:!1,placeholder:"0"})}
      <label class="field"><span class="field-label">Opening date</span>
        <input name="openingDate" type="date" required value="${s.openingDate}">
        <span class="field-hint">Changing the opening balance changes every balance after this date. It is never counted as income.</span></label>
      <button class="btn btn-block" type="submit">${o?"Add account":"Save changes"}</button>
    </form>
    ${o||s.type==="cash"?"":`
      <div class="danger-zone">
        <button type="button" class="btn btn-secondary btn-block" id="toggle-active">${s.active?"Deactivate account":"Reactivate account"}</button>
        ${c?"":'<button type="button" class="btn btn-secondary btn-block danger-text" id="delete-acc">Delete account</button>'}
        <p class="note">${c?"This account has entries, so it can be deactivated but not deleted. Its history stays in your records.":"This account has no entries yet."}</p>
      </div>`}
  `;let r=x("#acc-form",e);r.addEventListener("submit",u=>{u.preventDefault(),Y(r.querySelector('[type="submit"]'),async()=>{let d=r.openingBalance.value.trim(),m=d===""?0:Q(d);if(m===null)return P(r,["Opening balance: use numbers only, like 2500 or 2500.50."]);try{await Rt({...s,id:o?void 0:s.id,name:r.name.value,openingBalance:m,openingDate:r.openingDate.value}),S(o?"Account added":"Account saved","success"),L("#/accounts")}catch(f){P(r,f.errors||[f.message])}})}),x("#toggle-active",e)?.addEventListener("click",async()=>{try{await _t(s.id,!s.active),S(s.active?"Account deactivated":"Account reactivated","success"),L("#/accounts")}catch(u){P(r,u.errors||[u.message])}}),x("#delete-acc",e)?.addEventListener("click",async()=>{if(await J({title:`Delete ${s.name}?`,message:"This account has no entries. It will be removed permanently.",confirmLabel:"Delete",danger:!0}))try{await Ht(s.id),S("Account deleted","success"),L("#/accounts")}catch(d){P(r,d.errors||[d.message])}})}async function je(e,{maxSide:n=1280}={}){if(!e||!e.type.startsWith("image/"))throw new Error("Choose a photo (JPG or PNG).");if(e.size>15728640)throw new Error("That photo is too large (over 15 MB).");let t=URL.createObjectURL(e);try{let a=await new Promise((d,m)=>{let f=new Image;f.onload=()=>d(f),f.onerror=()=>m(new Error("This photo format can't be read. Try a JPG or PNG.")),f.src=t}),i=Math.min(1,n/Math.max(a.naturalWidth,a.naturalHeight)),o=Math.round(a.naturalWidth*i),s=Math.round(a.naturalHeight*i),c=document.createElement("canvas");c.width=o,c.height=s;let l=c.getContext("2d");l.fillStyle="#fff",l.fillRect(0,0,o,s),l.drawImage(a,0,0,o,s);let r=c.toDataURL("image/jpeg",.72),u=Math.round((r.length-23)*.75);return{dataUrl:r,mimeType:"image/jpeg",sizeBytes:u}}finally{URL.revokeObjectURL(t)}}var Ln=["Google Pay","PhonePe","Paytm","BHIM","Other app"],Mn=[{id:"in",label:"Money in"},{id:"out",label:"Money out"},{id:"transfer",label:"Transfer"}],an="mizan.lastAccount";function Nn(e,n){try{localStorage.setItem(`${an}.${e}`,n)}catch{}}function Bn(e){try{return localStorage.getItem(`${an}.${e}`)}catch{return null}}function Pn(){let e=new Date;return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}async function Je(e,n){let t=await B(),{accounts:a,categories:i,accountsById:o}=t,s=n[0]==="edit",c=s?await _e(n[1]):null;if(s&&!c){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let l=c?.attachmentIds?.length?(await He(c.id))[0]:null,r=a.filter(y=>y.active||y.id===c?.accountId||y.id===c?.toAccountId),u=y=>r.find(w=>w.id===y),d={mode:c?wt(c.type):["in","out","transfer"].includes(n[0])?n[0]:"out",accountId:c?.accountId||null,toAccountId:c?.toAccountId||null,categoryId:c?.categoryId||"",method:c?.paymentMethod||"",upiApp:c?.upiApp||"",receipt:void 0,photoUrl:l?.dataUrl||null},m=c?.id||q("txn");function f(){if(!u(d.accountId)){let y=u(Bn(d.mode));d.accountId=(y&&y.active?y:r.find(w=>w.active))?.id||null}if(d.mode==="transfer"){let y=u(d.accountId);(!u(d.toAccountId)||d.toAccountId===d.accountId)&&(d.toAccountId=r.find(w=>w.active&&w.id!==d.accountId&&!(y?.type==="cash"&&w.type==="cash"))?.id||null)}b()}function b(){let y=u(d.accountId),w=ve(y).map(k=>k.id);d.mode==="transfer"?d.method&&!w.includes(d.method)&&(d.method=""):w.includes(d.method)||(d.method=y?.type==="cash"?"cash":"upi")}e.innerHTML=`
    <div class="page-title"><h1>${s?"Edit entry":"New entry"}</h1></div>
    <form id="txn-form" class="form" novalidate>
      <div class="segmented" role="radiogroup" aria-label="Entry type">
        ${Mn.map(y=>`<label class="seg seg-${y.id}"><input type="radio" name="mode" value="${y.id}" ${d.mode===y.id?"checked":""}><span>${y.label}</span></label>`).join("")}
      </div>
      ${Z({name:"amount",value:c?.amount??null,label:"Amount",big:!0})}
      <div id="dynamic"></div>
      <div class="field-row">
        <label class="field"><span class="field-label">Date</span>
          <input type="date" name="date" required value="${c?.date||N()}"></label>
        <label class="field"><span class="field-label">Time</span>
          <input type="time" name="time" value="${c?.time||Pn()}"></label>
      </div>
      <label class="field"><span class="field-label">Description</span>
        <input type="text" name="description" maxlength="200" placeholder="What was it for?" value="${p(c?.description||"")}"></label>

      <details class="more" ${c&&(c.partyName||c.reference||c.notes||l)?"open":""}>
        <summary>More details (optional)</summary>
        <label class="field"><span class="field-label" id="party-label">Party name</span>
          <input type="text" name="partyName" maxlength="100" value="${p(c?.partyName||"")}"></label>
        <label class="field"><span class="field-label">Reference number</span>
          <input type="text" name="reference" maxlength="60" placeholder="UPI ref, cheque no., bill no." value="${p(c?.reference||"")}"></label>
        <label class="field"><span class="field-label">Notes</span>
          <textarea name="notes" rows="2" maxlength="500">${p(c?.notes||"")}</textarea></label>
        <div class="field"><span class="field-label">Receipt photo</span>
          <div id="photo-area"></div>
        </div>
      </details>

      <button class="btn btn-block btn-save" type="submit">${s?"Save changes":"Save entry"}</button>
    </form>`;let h=x("#txn-form",e),E=x("#dynamic",e);function v(y,w,k,G){return k.length?`<fieldset class="field"><legend class="field-label">${G}</legend><div class="chips">
      ${k.map(A=>`<label class="chip-radio"><input type="radio" name="${y}" value="${p(A.id)}" ${A.id===w?"checked":""}><span>${p(A.name)}</span></label>`).join("")}
    </div></fieldset>`:'<p class="note note-warn">No account available. <a href="#/accounts">Add one</a>.</p>'}function I(){let y=u(d.accountId),w=r.filter(T=>T.active||T.id===d.accountId||T.id===d.toAccountId),k="";if(d.mode==="transfer"){k+=v("accountId",d.accountId,w,"From");let T=w.filter(O=>O.id!==d.accountId&&!(y?.type==="cash"&&O.type==="cash"));k+=v("toAccountId",d.toAccountId,T,"To"),k+='<p class="note">A transfer moves your own money. It is not counted as income or expense.</p>'}else{k+=v("accountId",d.accountId,w,d.mode==="in"?"Received into":"Paid from");let T=d.mode==="in"?["income","receipt"]:["expense","repayment"],O=i.filter(se=>T.includes(se.kind)&&(se.active||se.id===d.categoryId)),ee=d.mode==="in"?[["Income","income"],["Not income (loans, own money)","receipt"]]:[["Expenses","expense"],["Repayments (not expense)","repayment"]];k+=`<label class="field"><span class="field-label">Category</span>
        <select name="categoryId" required><option value="">Choose a category</option>
        ${ee.map(([se,Ye])=>{let lt=O.filter(Se=>Se.kind===Ye);return lt.length?`<optgroup label="${p(se)}">${lt.map(Se=>`<option value="${p(Se.id)}" ${Se.id===d.categoryId?"selected":""}>${p(Se.name)}</option>`).join("")}</optgroup>`:""}).join("")}
        </select>
        <a class="field-hint" href="#/categories">Manage categories</a></label>`}let G=ve(y);y&&(k+=`<fieldset class="field"><legend class="field-label">${d.mode==="transfer"?"Method (optional)":"Payment method"}</legend><div class="chips">
        ${G.map(T=>`<label class="chip-radio"><input type="radio" name="method" value="${T.id}" ${T.id===d.method?"checked":""}><span>${T.label}</span></label>`).join("")}
      </div>
      ${y.type==="cash"&&d.mode!=="transfer"?'<span class="field-hint">UPI, card and cheque are linked to a bank. Choose a bank account to use them.</span>':""}
      </fieldset>`,d.method==="upi"&&(k+=`<label class="field"><span class="field-label">UPI app (optional)</span>
          <select name="upiApp"><option value="">Not specified</option>
          ${Ln.map(T=>`<option ${T===d.upiApp?"selected":""}>${T}</option>`).join("")}</select>
          <span class="field-hint">Linked to ${p(y.name)}. UPI is not a separate balance.</span></label>`)),E.innerHTML=k;let A=x("#party-label",e);A&&(A.textContent=d.mode==="in"?"Received from":d.mode==="out"?"Paid to":"Party name"),h.classList.toggle("is-in",d.mode==="in"),h.classList.toggle("is-out",d.mode==="out")}function D(){x("#photo-area",e).innerHTML=d.photoUrl?`<div class="photo-preview"><img src="${d.photoUrl}" alt="Receipt photo"><button type="button" class="btn btn-secondary" id="photo-remove">Remove photo</button></div>`:`<label class="btn btn-secondary photo-pick">Add photo<input type="file" accept="image/*" id="photo-input" hidden></label>
         <span class="field-hint">Photos are shrunk to save space.</span>`}h.addEventListener("change",async y=>{let{name:w,value:k}=y.target;if(w==="mode")d.mode=k,d.categoryId="",f(),I();else if(w==="accountId")d.accountId=k,d.toAccountId===k&&(d.toAccountId=null),f(),I();else if(w==="toAccountId")d.toAccountId=k;else if(w==="categoryId")d.categoryId=k;else if(w==="method")d.method=k,I();else if(w==="upiApp")d.upiApp=k;else if(y.target.id==="photo-input"&&y.target.files[0])try{d.receipt=await je(y.target.files[0]),d.photoUrl=d.receipt.dataUrl,D()}catch(G){S(G.message,"error")}}),e.addEventListener("click",y=>{y.target.id==="photo-remove"&&(d.receipt=null,d.photoUrl=null,D())}),h.addEventListener("submit",y=>{y.preventDefault(),Y(h.querySelector('[type="submit"]'),async()=>{let w=Q(h.amount.value.trim());if(w===null||w===0){P(h,["Enter an amount greater than zero, using numbers only (e.g. 250 or 250.50)."]),h.amount.focus();return}let k=u(d.accountId),G=u(d.toAccountId),A=Pe(d.mode,k,G);if(!A)return P(h,[d.mode==="transfer"?"Choose two different accounts. Cash to cash is not a transfer.":"Choose an account."]);let T={id:m,type:A,amount:w,accountId:d.accountId,toAccountId:d.mode==="transfer"?d.toAccountId:null,categoryId:d.mode==="transfer"?null:h.categoryId?.value||"",paymentMethod:d.method||void 0,upiApp:d.method==="upi"?d.upiApp:"",date:h.date.value,time:h.time.value,description:h.description.value,partyName:h.partyName.value,reference:h.reference.value,notes:h.notes.value};try{let O=await Te(T,{receipt:d.receipt,isNew:!s});Nn(d.mode,d.accountId),S(s?"Entry updated":"Entry saved","success"),L(s?`#/entry/${encodeURIComponent(O.id)}`:"#/home")}catch(O){P(h,O instanceof C?O.errors:[`Could not save: ${O.message}`])}})}),f(),I(),D(),s||h.amount.focus({preventScroll:!0})}var Fe=[{id:"income",label:"Income",hint:"Counted as income in reports."},{id:"receipt",label:"Money in, not income",hint:"Loans received, your own money added."},{id:"expense",label:"Expense",hint:"Counted as expense and used in budgets."},{id:"repayment",label:"Money out, not expense",hint:"e.g. lending money to someone."}];async function et(e){let{categories:n,transactions:t}=await B(),a={};for(let s of t)s.categoryId&&(a[s.categoryId]=(a[s.categoryId]||0)+1);let i=s=>`
    <div class="row ${s.active?"":"is-hidden"}">
      <span class="row-main"><span class="row-title">${p(s.name)}</span>
        <span class="row-meta">${s.isDefault?"Built-in":"Custom"}${a[s.id]?` \xB7 ${a[s.id]} entr${a[s.id]===1?"y":"ies"}`:""}${s.active?"":" \xB7 hidden"}</span></span>
      <span class="row-actions">
        ${s.isDefault?"":`<button type="button" class="link-btn" data-rename="${p(s.id)}">Rename</button>`}
        <button type="button" class="link-btn" data-toggle="${p(s.id)}">${s.active?"Hide":"Show"}</button>
        ${!s.isDefault&&!a[s.id]?`<button type="button" class="link-btn danger-text" data-delete="${p(s.id)}">Delete</button>`:""}
      </span>
    </div>`;e.innerHTML=`
    <div class="page-title"><h1>Categories</h1><p>Hidden categories stay on old entries but are not offered for new ones.</p></div>
    <form id="cat-form" class="form panel pad" novalidate>
      <h2>Add a category</h2>
      <label class="field"><span class="field-label">Name</span><input name="name" type="text" maxlength="40" required placeholder="e.g. Fuel"></label>
      <label class="field"><span class="field-label">Kind</span>
        <select name="kind">${Fe.map(s=>`<option value="${s.id}" ${s.id==="expense"?"selected":""}>${s.label}</option>`).join("")}</select>
        <span class="field-hint" id="kind-hint">${Fe[2].hint}</span></label>
      <button class="btn btn-block" type="submit">Add category</button>
    </form>
    ${Fe.map(s=>{let c=n.filter(l=>l.kind===s.id);return c.length?`<h2 class="section-title">${s.label}</h2><section class="panel">${c.map(i).join("")}</section>`:""}).join("")}`;let o=x("#cat-form",e);o.kind.addEventListener("change",()=>{x("#kind-hint",e).textContent=Fe.find(s=>s.id===o.kind.value).hint}),o.addEventListener("submit",s=>{s.preventDefault(),Y(o.querySelector('[type="submit"]'),async()=>{try{await Ge({name:o.name.value,kind:o.kind.value}),S("Category added","success"),sn(e)}catch(c){P(o,c.errors||[c.message])}})}),e.addEventListener("click",async s=>{let c=s.target.dataset||{},l=n.find(r=>r.id===(c.rename||c.toggle||c.delete));if(l)try{if(c.toggle&&await Ut(l.id,!l.active),c.rename){let r=prompt("New name",l.name);if(r===null)return;await Ge({...l,name:r})}if(c.delete){if(!await J({title:`Delete "${l.name}"?`,message:"It has no entries.",confirmLabel:"Delete",danger:!0}))return;await jt(l.id)}sn(e)}catch(r){S(r.message,"error")}})}function sn(e){let n=document.createElement("div");return n.className="screen",e.replaceWith(n),et(n)}async function on(e,n){let t=N(),a=K(n[0])&&n[0]<=t?n[0]:t,i=await B(),o=i.accounts.find(d=>d.type==="cash");if(!o){e.innerHTML='<div class="empty"><h2>No cash account</h2><p><a href="#/setup">Set up accounts</a></p></div>';return}let s=St(o,i.transactions,a),c=await z($.cashClosings,`close_${a}`),l=c?At(c.countedAmount,s.closing):null,r=l===null?"":l===0?'<p class="diff diff-ok">Counted cash matches. No difference.</p>':`<p class="diff ${l<0?"diff-short":"diff-extra"}">${l<0?"Short":"Extra"} by ${g(Math.abs(l))}. Counted ${g(c.countedAmount)}, calculated ${g(s.closing)}.</p>`;e.innerHTML=`
    <div class="page-title"><h1>Daily cash closing</h1><p>${p(o.name)} on ${_(a)}</p></div>
    <div class="date-nav">
      <a class="btn btn-secondary" href="#/closing/${te(a,-1)}" aria-label="Previous day">\u2039</a>
      <input type="date" id="pick" value="${a}" max="${t}" aria-label="Choose date">
      ${a<t?`<a class="btn btn-secondary" href="#/closing/${te(a,1)}" aria-label="Next day">\u203A</a>`:'<span class="btn btn-secondary" aria-disabled="true">\u203A</span>'}
    </div>

    <section class="panel"><div class="panel-body">
      <dl class="facts">
        <div><dt>Opening cash</dt><dd class="num">${g(s.opening)}</dd></div>
        <div><dt>Cash received</dt><dd class="num in">+${g(s.receipts)}</dd></div>
        <div><dt>Cash paid</dt><dd class="num out">\u2212${g(s.payments)}</dd></div>
        <div class="facts-total"><dt>Calculated closing</dt><dd class="num">${g(s.closing)}</dd></div>
      </dl>
      <p class="note">Calculated from your entries. Cash moved to or from a bank is included.</p>
    </div></section>

    <form id="count-form" class="form panel pad" novalidate>
      <h2>Counted cash</h2>
      <p class="note">Count the cash in hand and enter it here. MIZAN shows any difference. It does not change your balance.</p>
      ${Z({name:"counted",value:c?.countedAmount??null,label:"Cash counted",placeholder:"0"})}
      <label class="field"><span class="field-label">Note (optional)</span>
        <input type="text" name="note" maxlength="200" value="${p(c?.note||"")}"></label>
      ${r}
      <button class="btn btn-block" type="submit">${c?"Update count":"Save count"}</button>
      ${c?'<button type="button" class="btn btn-secondary btn-block" id="clear-count">Remove count</button>':""}
    </form>

    <h2 class="section-title">Cash entries on this day</h2>
    <section class="panel">${s.entries.length?s.entries.map(d=>Ee(d,i)).join(""):'<div class="panel-body"><p class="note">No cash movement on this day.</p></div>'}</section>`,x("#pick",e).addEventListener("change",d=>{d.target.value&&L(`#/closing/${d.target.value}`)});let u=x("#count-form",e);u.addEventListener("submit",d=>{d.preventDefault(),Y(u.querySelector('[type="submit"]'),async()=>{let m=Q(u.counted.value.trim());if(m===null)return P(u,["Enter the counted cash using numbers only, e.g. 4500 or 4500.50."]);await V($.cashClosings,{...c||{},id:`close_${a}`,date:a,accountId:o.id,countedAmount:m,calculatedAmount:s.closing,note:u.note.value.trim()});let f=m-s.closing;S(f===0?"Count saved: matches":`Count saved: ${f<0?"short":"extra"} ${g(Math.abs(f))}`,f===0?"success":"info"),L(`#/closing/${a}`)})}),x("#clear-count",e)?.addEventListener("click",async()=>{await J({title:"Remove this count?",message:"Only the counted figure is removed. Entries are not affected.",confirmLabel:"Remove",danger:!0})&&(await bt($.cashClosings,`close_${a}`),S("Count removed","success"),L(`#/closing/${a}`))})}async function rn(e,n){let t=N(),a=K(n[0])&&n[0]<=t?n[0]:t,i=await B(),o=ue(i.accounts,i.transactions,a),s=i.accounts.filter(b=>b.openingDate<=a&&(b.active||o[b.id]!==0)),c=$e(s,o),l=we(i.transactions,a,a),{invoices:r}=await fe(),u=i.transactions.filter(b=>b.date<=a),d=r.filter(b=>b.status==="issued"&&b.date<=a).map(b=>({...b,due:b.total-me(b.id,u)})).filter(b=>b.due>0),m=d.reduce((b,h)=>b+h.due,0),f=(b,h,E="")=>`<div><dt>${b}</dt><dd class="num ${E}">${h}</dd></div>`;e.innerHTML=`
    <div class="page-title"><h1>Financial position</h1><p>${a===t?"Today":"End of"} ${_(a)}</p></div>
    <div class="date-nav">
      <a class="btn btn-secondary" href="#/position/${te(a,-1)}" aria-label="Previous day">\u2039</a>
      <input type="date" id="pick" value="${a}" max="${t}" aria-label="Choose date">
      ${a<t?`<a class="btn btn-secondary" href="#/position/${te(a,1)}" aria-label="Next day">\u203A</a>`:'<span class="btn btn-secondary" aria-disabled="true">\u203A</span>'}
    </div>

    <h2 class="section-title">Available money</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${s.map(b=>f(p(b.name),g(o[b.id]),o[b.id]<0?"out":"")).join("")}
      ${f("Cash total",g(c.cash))}
      ${f("Bank total",g(c.bank))}
      <div class="facts-total"><dt>Total available</dt><dd class="num">${g(c.total)}</dd></div>
    </dl></div></section>

    <h2 class="section-title">On this day</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${f("Received",`+${g(l.moneyIn)}`,"in")}
      ${f("Paid",`\u2212${g(l.moneyOut)}`,"out")}
    </dl>
    <p class="note">Transfers between your own accounts are not counted here.</p></div></section>

    <h2 class="section-title">Money owed to you (invoices)</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${d.map(b=>f(`${p(b.number)} \xB7 ${p(b.clientSnapshot?.name||"")}`,g(b.due))).join("")}
      <div class="facts-total"><dt>Total receivable</dt><dd class="num">${g(m)}</dd></div>
    </dl><p class="note">Not money you have yet. It is not added to available money.</p></div></section>

    <p class="note">Upcoming EMIs and commitments will appear here as a separate section in Phase 5.</p>`,x("#pick",e).addEventListener("change",b=>{b.target.value&&L(`#/position/${b.target.value}`)})}var On=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584],Rn=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584],ze={reg:{adv:636,d:"M51.76 -668.95 78.61 -729H585.45L558.59 -668.95H385.74Q424.32 -630.86 434.57 -567.87H585.45L558.59 -507.81H438.48Q436.04 -446.29 406.25 -404.79Q374.51 -359.38 313.48 -341.8Q345.21 -331.05 375 -295.9Q403.81 -262.7 435.55 -199.22L535.64 0H429.69L336.43 -187.01Q299.8 -260.74 266.6 -284.18Q232.42 -308.11 173.83 -308.11H66.41V-389.16H190.43Q261.72 -389.16 297.85 -421.88Q331.05 -452.15 333.98 -507.81H51.76L78.61 -567.87H328.61Q319.82 -600.59 297.85 -625.98Q261.72 -668.95 190.43 -668.95Z"},bold:{adv:696,d:"M50.29 -633.79 93.26 -729H646.97L604.98 -633.79H450.68Q466.31 -606.45 472.17 -570.31H646.97L604.98 -475.1H469.73Q461.43 -437.5 440.43 -409.18Q405.27 -362.79 334.96 -340.82Q373.54 -332.03 404.3 -300.78Q435.06 -269.53 465.82 -207.03L567.87 0H367.68L278.81 -181.15Q251.95 -235.84 224.37 -255.86Q196.78 -275.88 150.88 -275.88H77.64V-405.76H176.76Q235.84 -405.76 261.72 -438.48Q274.41 -454.59 280.76 -475.1H50.29L93.26 -570.31H279.3Q272.95 -588.38 261.72 -602.54Q235.84 -633.79 176.76 -633.79Z"}},cn={"\u2013":"-","\u2014":"-","\u2018":"'","\u2019":"'","\u201C":'"',"\u201D":'"',"\u2022":"-","\u20B9":"Rs.","\xA0":" ","\u2026":"..."};function nt(e){let n="";for(let t of String(e??"")){if(cn[t]!==void 0){n+=cn[t];continue}let a=t.codePointAt(0);a===10||a>=32&&a<=126||a>=160&&a<=255?n+=t:a===9?n+=" ":n+="?"}return n}function ie(e,n,t=!1){let a=t?Rn:On,i=0;for(let o of nt(e)){let s=o.charCodeAt(0);i+=s>=32&&s<=126?a[s-32]:556}return i*n/1e3}var _n=(e,n=!1)=>(n?ze.bold.adv:ze.reg.adv)*e/1e3;function Le(e,n,t,a=!1){let i=[];for(let o of nt(e).split(`
`)){let s="";for(let c of o.split(/\s+/).filter(Boolean)){let l=s?`${s} ${c}`:c;if(ie(l,t,a)<=n||!s)if(!s&&ie(c,t,a)>n){let r="";for(let u of c)ie(r+u,t,a)>n&&r&&(i.push(r),r=""),r+=u;s=r}else s=l;else i.push(s),s=c}i.push(s)}return i}function ln(e){let n="";for(let t of nt(e).replace(/\n/g," ")){let a=t.charCodeAt(0);t==="("||t===")"||t==="\\"?n+="\\"+t:a>126?n+="\\"+a.toString(8).padStart(3,"0"):n+=t}return n}var M=e=>(Math.round(e*100)/100).toString(),Ce=(e=[0,0,0])=>e.map(n=>M(n/255)).join(" ");function Hn(e,n,t,a){let i=e.match(/[MLHVQZ]|-?\d*\.?\d+/g),o=0,s="",c=0,l=0,r=[],u=f=>M(n+f*a),d=f=>M(t-f*a),m=()=>Number(i[o++]);for(;o<i.length;)if(/[MLHVQZ]/.test(i[o])&&(s=i[o++]),s==="M")c=m(),l=m(),r.push(`${u(c)} ${d(l)} m`),s="L";else if(s==="L")c=m(),l=m(),r.push(`${u(c)} ${d(l)} l`);else if(s==="H")c=m(),r.push(`${u(c)} ${d(l)} l`);else if(s==="V")l=m(),r.push(`${u(c)} ${d(l)} l`);else if(s==="Q"){let f=m(),b=m(),h=m(),E=m(),v=c+2/3*(f-c),I=l+2/3*(b-l),D=h+2/3*(f-h),y=E+2/3*(b-E);r.push(`${u(v)} ${d(I)} ${u(D)} ${d(y)} ${u(h)} ${d(E)} c`),c=h,l=E}else s==="Z"?(r.push("h"),s=""):o++;return r.join(" ")}var tt=class{constructor(n){this.doc=n,this.ops=[],this.images=new Set}text(n,t,a,{size:i=10,bold:o=!1,color:s=[35,39,42],align:c="left"}={}){let l=ie(n,i,o),r=c==="right"?t-l:c==="center"?t-l/2:t;return this.ops.push(`BT /${o?"F2":"F1"} ${M(i)} Tf ${Ce(s)} rg ${M(r)} ${M(a)} Td (${ln(n)}) Tj ET`),l}rupee(n,t,a,{bold:i=!1,color:o=[35,39,42]}={}){let s=i?ze.bold:ze.reg;return this.ops.push(`${Ce(o)} rg ${Hn(s.d,n,t,a/1e3)} f`),s.adv*a/1e3}money(n,t,a,i={}){let{size:o=10,bold:s=!1}=i,c=ie(n,o,s),l=n.startsWith("-"),r=l?n.slice(1):n,u=ie(r,o,s),d=_n(o,s)*.92,m=t-u-d-(l?ie("-",o,s):0);return l&&(m+=this.text("-",m,a,i)),this.rupee(m,a,o,i),this.text(r,t,a,{...i,align:"right"}),c+d}line(n,t,a,i,{width:o=.6,color:s=[210,214,211]}={}){this.ops.push(`${Ce(s)} RG ${M(o)} w ${M(n)} ${M(t)} m ${M(a)} ${M(i)} l S`)}rect(n,t,a,i,{fill:o=null,stroke:s=null,width:c=.6}={}){o&&this.ops.push(`${Ce(o)} rg ${M(n)} ${M(t)} ${M(a)} ${M(i)} re f`),s&&this.ops.push(`${Ce(s)} RG ${M(c)} w ${M(n)} ${M(t)} ${M(a)} ${M(i)} re S`)}image(n,t,a,i,o){this.images.add(n),this.ops.push(`q ${M(i)} 0 0 ${M(o)} ${M(t)} ${M(a)} cm /${n.name} Do Q`)}},Ve=class{constructor({width:n=595.28,height:t=841.89,title:a="Document"}={}){this.width=n,this.height=t,this.title=a,this.pages=[],this.jpegs=[]}addPage(){let n=new tt(this);return this.pages.push(n),n}addJpeg(n,t,a){let i={name:`Im${this.jpegs.length+1}`,bytes:n,pxW:t,pxH:a};return this.jpegs.push(i),i}toBytes(){let n=new TextEncoder,t=[],a=[],i=0,o=I=>{let D=typeof I=="string"?n.encode(I):I;t.push(D),i+=D.length},s=[],c=I=>(s.push(I),s.length),l=c(null),r=c(null),u=c(["<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"]),d=c(["<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"]),m={};for(let I of this.jpegs)m[I.name]=c([`<< /Type /XObject /Subtype /Image /Width ${I.pxW} /Height ${I.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${I.bytes.length} >>
stream
`,I.bytes,`
endstream`]);let f=[];for(let I of this.pages){let D=I.ops.join(`
`),y=n.encode(D),w=c([`<< /Length ${y.length} >>
stream
`,y,`
endstream`]),k=[...I.images].map(G=>`/${G.name} ${m[G.name]} 0 R`).join(" ");f.push(c([`<< /Type /Page /Parent ${r} 0 R /MediaBox [0 0 ${M(this.width)} ${M(this.height)}] /Contents ${w} 0 R /Resources << /Font << /F1 ${u} 0 R /F2 ${d} 0 R >>${k?` /XObject << ${k} >>`:""} >> >>`]))}s[l-1]=[`<< /Type /Catalog /Pages ${r} 0 R >>`],s[r-1]=[`<< /Type /Pages /Kids [${f.map(I=>`${I} 0 R`).join(" ")}] /Count ${f.length} >>`];let b=c([`<< /Title (${ln(this.title)}) /Producer (MIZAN by AWF & Co.) >>`]);o(`%PDF-1.4
%\xE2\xE3\xCF\xD3
`.replace(/[\x80-\xff]/g,"")),o(new Uint8Array([37,226,227,207,211,10])),s.forEach((I,D)=>{a[D]=i,o(`${D+1} 0 obj
`);for(let y of I)o(y);o(`
endobj
`)});let h=i;o(`xref
0 ${s.length+1}
0000000000 65535 f 
`);for(let I of a)o(`${String(I).padStart(10,"0")} 00000 n 
`);o(`trailer
<< /Size ${s.length+1} /Root ${l} 0 R /Info ${b} 0 R >>
startxref
${h}
%%EOF
`);let E=new Uint8Array(i),v=0;for(let I of t)E.set(I,v),v+=I.length;return E}};var at=[35,39,42],W=[90,97,102],ke=[138,145,149];var dn=[168,130,46],qn=[244,245,243],he=e=>g(e,{symbol:!1}),Un=e=>Number.isInteger(e)?String(e):e.toFixed(2).replace(/0$/,"");function jn(e){if(!e?.startsWith("data:image/jpeg;base64,"))return null;let n=atob(e.split(",")[1]),t=new Uint8Array(n.length);for(let a=0;a<n.length;a++)t[a]=n.charCodeAt(a);for(let a=2;a<t.length-9;){if(t[a]!==255){a++;continue}let i=t[a+1],o=t[a+2]<<8|t[a+3];if(i>=192&&i<=195)return{bytes:t,h:t[a+5]<<8|t[a+6],w:t[a+7]<<8|t[a+8]};a+=2+o}return null}function un(e,n=0){let t=e.businessSnapshot||{},a=e.clientSnapshot||{},i=new Ve({title:`Invoice ${e.number||"Draft"}`}),o=44,s=i.width-o,c=i.height-48,l=i.addPage(),r=c,u=o,d=jn(t.logoDataUrl);if(d){let T=Math.min(120,46*d.w/d.h);l.image(i.addJpeg(d.bytes,d.w,d.h),o,r-46+10,T,T*d.h/d.w>46?46:T*d.h/d.w),u=o+T+12}let m=r;l.text(t.name||"Your business name",u,m,{size:15,bold:!0}),m-=15;for(let A of Le(t.address||"",230,9))A&&(l.text(A,u,m,{size:9,color:W}),m-=11.5);let f=[t.phone,t.email].filter(Boolean).join("   ");f&&(l.text(f,u,m,{size:9,color:W}),m-=11.5),t.gstin&&(l.text(`GSTIN: ${t.gstin}`,u,m,{size:9,color:W}),m-=11.5),l.text(e.status==="draft"?"DRAFT INVOICE":"INVOICE",s,r,{size:18,bold:!0,align:"right",color:e.status==="cancelled"?ke:at});let b=r-20,h=[["Invoice no.",e.number||"-"],["Date",_(e.date)]];e.dueDate&&h.push(["Due date",_(e.dueDate)]),e.status==="cancelled"&&h.push(["Status","CANCELLED"]);for(let[A,T]of h)l.text(A,s-150,b,{size:9,color:ke}),l.text(T,s,b,{size:9.5,bold:!0,align:"right"}),b-=13;r=Math.min(m,b)-14,l.line(o,r,s,r,{width:1.2,color:dn}),r-=22,l.text("Bill to",o,r,{size:8.5,color:ke}),r-=13,l.text(a.name||"",o,r,{size:11,bold:!0}),r-=13;for(let A of Le(a.address||"",280,9.5))A&&(l.text(A,o,r,{size:9.5,color:W}),r-=12);let E=[a.phone,a.email].filter(Boolean).join("   ");E&&(l.text(E,o,r,{size:9.5,color:W}),r-=12),a.gstin&&(l.text(`GSTIN: ${a.gstin}`,o,r,{size:9.5,color:W}),r-=12),r-=14;let v={no:o+6,desc:o+30,qty:s-190,rate:s-100,amt:s-6},I=()=>{l.rect(o,r-7,s-o,22,{fill:qn}),l.text("#",v.no,r,{size:8.5,bold:!0,color:W}),l.text("Description",v.desc,r,{size:8.5,bold:!0,color:W}),l.text("Qty",v.qty,r,{size:8.5,bold:!0,color:W,align:"right"}),l.text("Rate",v.rate,r,{size:8.5,bold:!0,color:W,align:"right"}),l.text("Amount",v.amt,r,{size:8.5,bold:!0,color:W,align:"right"}),r-=24};I(),e.items.forEach((A,T)=>{let O=Le(A.description,v.qty-v.desc-50,9.5),ee=O.length*12+8;r-ee<150&&(l.text("Continued on next page",s,40,{size:8,color:ke,align:"right"}),l=i.addPage(),r=c,I()),l.text(String(T+1),v.no,r,{size:9.5,color:W}),O.forEach((se,Ye)=>l.text(se,v.desc,r-Ye*12,{size:9.5})),l.text(Un(A.qty),v.qty,r,{size:9.5,align:"right"}),l.money(he(A.rate),v.rate,r,{size:9.5}),l.money(he(Ie(A.qty,A.rate)),v.amt,r,{size:9.5}),r-=ee,l.line(o,r+4,s,r+4),r-=6}),r<190&&(l=i.addPage(),r=c);let D=pe(e.items,e.discount);r-=6;let y=s-200,w=(A,T,{bold:O=!1,size:ee=10,color:se=at}={})=>{l.text(A,y,r,{size:ee,bold:O,color:O?at:W}),l.money(T,v.amt,r,{size:ee,bold:O,color:se}),r-=ee+7};w("Subtotal",he(D.subtotal)),D.discount&&w("Discount",`-${he(D.discount)}`),l.line(y,r+10,s,r+10,{color:dn,width:1}),r-=4,w("Total",he(D.total),{bold:!0,size:12.5}),n>0&&e.status!=="draft"&&(w("Received",he(n)),w("Balance due",he(Math.max(0,D.total-n)),{bold:!0})),r-=10;let k=(A,T)=>{if(!T?.trim())return;let O=Le(T,s-o,9.5);r-(O.length*12+20)<60&&(l=i.addPage(),r=c),l.text(A,o,r,{size:9,bold:!0,color:W}),r-=13;for(let ee of O)l.text(ee,o,r,{size:9.5}),r-=12;r-=10},G=[t.bankDetails,t.upiId?`UPI ID: ${t.upiId}`:""].filter(Boolean).join(`
`);return k("Payment details",G),k("Payment terms",e.paymentTerms),k("Notes",e.notes),i.pages.forEach((A,T)=>{A.line(o,46,s,46),A.text("This is a computer-generated invoice.",o,32,{size:7.5,color:ke}),A.text(`Made with MIZAN by AWF & Co.${i.pages.length>1?`   Page ${T+1} of ${i.pages.length}`:""}`,s,32,{size:7.5,color:ke,align:"right"})}),new Blob([i.toBytes()],{type:"application/pdf"})}function st(e){let n=(e.clientSnapshot?.name||"client").replace(/[^A-Za-z0-9 _-]/g,"").trim().replace(/\s+/g,"-").slice(0,30)||"client";return`${(e.number||"Draft-invoice").replace(/[^A-Za-z0-9-]/g,"-")}_${n}.pdf`}async function pn(e,n,t){let a=new File([e],n,{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[a]}))try{return await navigator.share({files:[a],title:n,text:t}),"shared"}catch(i){if(i?.name==="AbortError")return"cancelled"}return ot(e,n),"downloaded"}function ot(e,n){let t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=n,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}var Fn={draft:"",unpaid:"chip-warn",partial:"chip-warn",overdue:"chip-bad",paid:"chip-ok",cancelled:""},mn=e=>`<span class="chip ${Fn[e]}">${Tt[e]}</span>`,zn=[["all","All"],["due","Unpaid"],["overdue","Overdue"],["paid","Paid"],["draft","Drafts"]],F={filter:"all",q:"",clientId:""};async function fn(e,n=[]){let{invoices:t,clients:a}=await fe();n[0]==="client"&&(F.clientId=n[1]||"",F.filter="all",F.q="");let i=a.find(r=>r.id===F.clientId),o=t.filter(r=>["unpaid","partial","overdue"].includes(r.view)),s=o.reduce((r,u)=>r+u.outstanding,0),c=o.filter(r=>r.view==="overdue");if(e.innerHTML=`
    <div class="page-title"><h1>Invoices</h1>${i?`<p>Client: <strong>${p(i.name)}</strong> \xB7 <a href="#/invoices" id="all-clients">All clients</a></p>`:""}</div>
    ${t.length?`
    <section class="today">
      <div><span class="label">To receive</span><span class="num">${g(s)}</span></div>
      <div><span class="label">Overdue</span><span class="num ${c.length?"out":""}">${c.length?g(c.reduce((r,u)=>r+u.outstanding,0)):"None"}</span></div>
    </section>
    <a class="btn btn-block" href="#/invoice/new">New invoice</a>
    <div class="filters" style="margin-top:14px">
      <input type="search" id="q" placeholder="Search number or client\u2026" value="${p(F.q)}" aria-label="Search invoices">
      <div class="chips" role="radiogroup" aria-label="Show">
        ${zn.map(([r,u])=>`<label class="chip-radio"><input type="radio" name="f" value="${r}" ${F.filter===r?"checked":""}><span>${u}</span></label>`).join("")}
      </div>
    </div>
    <div id="inv-list"></div>
    <p class="note" style="margin-top:12px"><a href="#/business">Invoice settings</a>: your name, address, logo, bank and UPI details.</p>`:`
    <div class="empty">
      <svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-doc"/></svg>
      <h2>No invoices yet</h2>
      <p>Create an invoice for your work, share it as a PDF, and record payments when they arrive.</p>
      <a class="btn" href="#/invoice/new">Create first invoice</a>
      <p class="note" style="margin-top:16px"><a href="#/business">Set your invoice details first</a></p>
    </div>`}`,!t.length)return;let l=()=>{let r=F.q.trim().toLowerCase(),u=t.filter(d=>(!F.clientId||d.clientId===F.clientId)&&(F.filter==="all"||F.filter==="due"&&["unpaid","partial","overdue"].includes(d.view)||d.view===F.filter)&&(!r||`${d.number||""} ${d.clientSnapshot?.name||""}`.toLowerCase().includes(r)));x("#inv-list",e).innerHTML=u.length?`<section class="panel">${u.map(d=>`
      <a class="row row-link" href="#/invoice/${encodeURIComponent(d.id)}">
        <span class="row-main"><span class="row-title">${p(d.clientSnapshot?.name||"")}</span>
          <span class="row-meta">${p(d.number||"Draft")} \xB7 ${_(d.date)} ${mn(d.view)}</span></span>
        <span class="row-value">${g(d.view==="paid"||d.view==="draft"||d.view==="cancelled"?d.total:d.outstanding)}</span>
      </a>`).join("")}</section>`:'<div class="empty"><p>No invoices match.</p></div>'};e.addEventListener("input",r=>{r.target.id==="q"&&(F.q=r.target.value,l())}),e.addEventListener("change",r=>{r.target.name==="f"&&(F.filter=r.target.value,l())}),x("#all-clients",e)?.addEventListener("click",()=>{F.clientId=""}),l()}async function it(e,n){let t=n[0]!=="new"?n[0]:null,a=await H(),{clients:i}=await fe(),o=t?await xe(t):null;if(t&&!o){e.innerHTML='<div class="empty"><h2>Invoice not found</h2><p><a href="#/invoices">Back to invoices</a></p></div>';return}if(o?.status==="cancelled"){L(`#/invoice/${o.id}`);return}let s=a.business||{},c=N(),l=a.invoiceDueDays??15,r=o?o.items.map(v=>({...v})):[{description:"",qty:1,rate:null}],u=Nt(s),d=o?.id||q("inv");e.innerHTML=`
    <div class="page-title"><h1>${o?o.number?`Edit ${p(o.number)}`:"Edit draft":"New invoice"}</h1>
      ${o?.number?"<p>The invoice number stays the same.</p>":""}</div>
    ${u.length?`<p class="note note-warn">Your invoice heading is missing ${u.join(", ")}. <a href="#/business">Add them in Invoice settings</a>.</p>`:""}
    <form id="inv-form" class="form" novalidate>
      <section class="form-section">
        <h2>Client</h2>
        <label class="field"><span class="field-label">Client name</span>
          <input name="cname" list="client-list" maxlength="80" required autocomplete="off" value="${p(o?.clientSnapshot?.name||"")}">
          <datalist id="client-list">${i.map(v=>`<option value="${p(v.name)}">`).join("")}</datalist>
          <span class="field-hint">Pick a past client to fill in their details.</span></label>
        <label class="field"><span class="field-label">Address (optional)</span><textarea name="caddress" rows="2" maxlength="300">${p(o?.clientSnapshot?.address||"")}</textarea></label>
        <div class="field-row">
          <label class="field"><span class="field-label">Phone</span><input name="cphone" type="tel" maxlength="20" value="${p(o?.clientSnapshot?.phone||"")}"></label>
          <label class="field"><span class="field-label">Email</span><input name="cemail" type="email" maxlength="80" value="${p(o?.clientSnapshot?.email||"")}"></label>
        </div>
      </section>
      <div class="field-row">
        <label class="field"><span class="field-label">Invoice date</span><input name="date" type="date" required value="${o?.date||c}"></label>
        <label class="field"><span class="field-label">Due date</span><input name="dueDate" type="date" value="${o?o.dueDate||"":te(c,l)}"></label>
      </div>
      <section class="form-section">
        <h2>Items</h2>
        <div id="items"></div>
        <button type="button" class="btn btn-secondary btn-block" id="add-item">Add item</button>
      </section>
      ${Z({name:"discount",value:o?.discount||null,label:"Discount (optional)",required:!1,placeholder:"0"})}
      <div class="inv-total" id="totals"></div>
      <label class="field"><span class="field-label">Payment terms</span><input name="terms" maxlength="200" value="${p(o?o.paymentTerms:s.paymentTerms||"")}"></label>
      <label class="field"><span class="field-label">Notes (optional)</span><textarea name="notes" rows="2" maxlength="500">${p(o?.notes||"")}</textarea></label>
      ${o&&o.status!=="draft"?'<button class="btn btn-block" type="submit" data-act="save">Save changes</button>':`<button class="btn btn-block" type="submit" data-act="issue">Issue invoice</button>
           <button class="btn btn-secondary btn-block" type="submit" data-act="draft">Save as draft</button>
           <p class="note">Issuing gives the invoice its number. Drafts have no number and can be deleted.</p>`}
    </form>`;let m=x("#inv-form",e),f=x("#items",e),b=()=>{f.innerHTML=r.map((v,I)=>`
      <div class="item-row" data-i="${I}">
        <label class="field"><span class="field-label">Description</span><input data-k="description" maxlength="200" value="${p(v.description)}" placeholder="e.g. Website design"></label>
        <div class="item-grid">
          <label class="field"><span class="field-label">Qty</span><input data-k="qty" inputmode="decimal" value="${v.qty??""}"></label>
          <label class="field"><span class="field-label">Rate (\u20B9)</span><input data-k="rate" inputmode="decimal" value="${Number.isInteger(v.rate)?Ae(v.rate).replace(/\.00$/,""):""}" placeholder="0"></label>
          <div class="field"><span class="field-label">Amount</span><span class="item-amt num" data-amt="${I}"></span></div>
        </div>
        ${r.length>1?`<button type="button" class="link-btn danger-text" data-del="${I}">Remove item</button>`:""}
      </div>`).join(""),h()},h=()=>{r.forEach((y,w)=>{let k=f.querySelector(`[data-amt="${w}"]`);k&&(k.textContent=y.qty>0&&Number.isInteger(y.rate)?g(Ie(y.qty,y.rate)):"\u2014")});let v=Q(m.discount.value.trim()||"0")??0,I=r.filter(y=>y.qty>0&&Number.isInteger(y.rate)),D=pe(I,v);x("#totals",e).innerHTML=`<span>Total</span><strong class="num">${g(D.total)}</strong>`};f.addEventListener("input",v=>{let I=v.target.closest(".item-row");if(!I)return;let D=r[Number(I.dataset.i)],y=v.target.dataset.k;y==="description"&&(D.description=v.target.value),y==="qty"&&(D.qty=Dt(v.target.value)??(v.target.value.trim()?NaN:null)),y==="rate"&&(D.rate=v.target.value.trim()===""?null:Q(v.target.value.trim())??NaN),h()}),e.addEventListener("click",v=>{v.target.id==="add-item"&&(r.push({description:"",qty:1,rate:null}),b(),f.querySelector(".item-row:last-child input")?.focus()),v.target.dataset.del!==void 0&&(r.splice(Number(v.target.dataset.del),1),b())}),m.discount.addEventListener("input",h),m.cname.addEventListener("change",()=>{let v=i.find(I=>I.name.toLowerCase()===m.cname.value.trim().toLowerCase());v&&(m.caddress.value||(m.caddress.value=v.address||""),m.cphone.value||(m.cphone.value=v.phone||""),m.cemail.value||(m.cemail.value=v.email||""))});let E="issue";m.addEventListener("click",v=>{v.target.dataset.act&&(E=v.target.dataset.act)}),m.addEventListener("submit",v=>{v.preventDefault();let I=v.submitter||m.querySelector(`[data-act="${E}"]`);I?.dataset.act&&(E=I.dataset.act),Y(I,async()=>{let D=[];r.forEach((w,k)=>{(Number.isNaN(w.qty)||w.qty===null)&&D.push(`Item ${k+1}: quantity must be a number above 0 (up to 2 decimals).`),(Number.isNaN(w.rate)||w.rate===null)&&D.push(`Item ${k+1}: enter the rate in numbers, e.g. 1500.`)});let y=m.discount.value.trim()?Q(m.discount.value.trim()):0;if(y===null&&D.push("Discount: numbers only."),D.length)return P(m,D);try{let w=await Wt({id:d,client:{name:m.cname.value,address:m.caddress.value.trim(),phone:m.cphone.value.trim(),email:m.cemail.value.trim()},date:m.date.value,dueDate:m.dueDate.value||null,items:r,discount:y,paymentTerms:m.terms.value,notes:m.notes.value},{issue:E==="issue"});S(E==="issue"?`Invoice ${w.number} issued`:E==="draft"?"Draft saved":"Invoice saved","success"),L(`#/invoice/${encodeURIComponent(w.id)}`)}catch(w){P(m,w instanceof C?w.errors:[w.message])}})}),b()}async function hn(e,n){if(n[1]==="edit")return it(e,[n[0]]);let t=await xe(n[0]);if(!t){e.innerHTML='<div class="empty"><h2>Invoice not found</h2><p><a href="#/invoices">Back to invoices</a></p></div>';return}let a=["unpaid","partial","overdue"].includes(t.view),i=await B();e.innerHTML=`
    <div class="detail-head">
      <p class="label">${p(t.number||"Draft invoice")} ${mn(t.view)}</p>
      <p class="figure">${g(t.total)}</p>
      <p class="sub">${p(t.clientSnapshot?.name||"")} \xB7 ${_(t.date)}${t.dueDate?` \xB7 due ${_(t.dueDate)}`:""}</p>
    </div>
    ${t.status==="issued"?`
    <section class="today">
      <div><span class="label">Received</span><span class="num in">${g(t.paid)}</span></div>
      <div><span class="label">Still due</span><span class="num ${t.outstanding?"out":""}">${g(t.outstanding)}</span></div>
    </section>`:""}
    <div class="actions">
      ${a?`<a class="btn btn-block" href="#/receive/${encodeURIComponent(t.id)}">Record payment</a>`:""}
      ${t.status!=="cancelled"?`<div class="btn-pair">
        <button type="button" class="btn btn-secondary" id="share">Share PDF</button>
        <button type="button" class="btn btn-secondary" id="download">Download PDF</button></div>`:""}
    </div>

    <section class="panel" style="margin-top:16px">
      ${t.items.map(s=>`<div class="row"><span class="row-main"><span class="row-title">${p(s.description)}</span>
        <span class="row-meta">${s.qty} \xD7 ${g(s.rate)}</span></span><span class="row-value">${g(Ie(s.qty,s.rate))}</span></div>`).join("")}
      ${t.discount?`<div class="row"><span class="row-title">Discount</span><span class="row-value">\u2212${g(t.discount)}</span></div>`:""}
      <div class="row row-total"><span class="row-title">Total</span><span class="row-value">${g(t.total)}</span></div>
    </section>

    ${t.status!=="draft"?`<h2 class="section-title">Payments</h2>
    <section class="panel">${t.payments.length?t.payments.map(s=>`
      <a class="row row-link" href="#/entry/${encodeURIComponent(s.id)}"><span class="row-main"><span class="row-title">${_(s.date)}</span>
      <span class="row-meta">Into ${p(i.accountsById[s.accountId]?.name||"?")}${s.reference?` \xB7 Ref ${p(s.reference)}`:""}</span></span>
      <span class="row-value in">+${g(s.amount)}</span></a>`).join(""):'<div class="panel-body"><p class="note">No payments yet. Creating an invoice does not change your balance. Only recorded payments do.</p></div>'}</section>`:""}

    <p class="note"><a href="#/invoices/client/${encodeURIComponent(t.clientId)}">All invoices for ${p(t.clientSnapshot?.name||"this client")}</a></p>

    <div class="danger-zone">
      ${t.status!=="cancelled"?`<a class="btn btn-secondary btn-block" href="#/invoice/${encodeURIComponent(t.id)}/edit">Edit invoice</a>`:""}
      ${t.status==="draft"?'<button type="button" class="btn btn-secondary btn-block danger-text" id="del">Delete draft</button>':""}
      ${t.status==="issued"&&t.paid===0?'<button type="button" class="btn btn-secondary btn-block danger-text" id="cancel">Cancel invoice</button><p class="note">Cancelled invoices stay in your records and the number is never reused.</p>':""}
      ${t.status==="issued"&&t.paid>0?'<p class="note">To change a payment, open it above. Editing or deleting it updates this invoice automatically.</p>':""}
    </div>`;let o=()=>un(t,t.paid);x("#share",e)?.addEventListener("click",async()=>{await pn(o(),st(t),`Invoice ${t.number||""} for ${g(t.total)}`)==="downloaded"&&S("Sharing is not available here, so the PDF was downloaded.")}),x("#download",e)?.addEventListener("click",()=>{ot(o(),st(t)),S("PDF downloaded","success")}),x("#del",e)?.addEventListener("click",async()=>{await J({title:"Delete this draft?",message:"Drafts have no number, so nothing is lost from your records.",confirmLabel:"Delete",danger:!0})&&(await Gt(t.id),S("Draft deleted","success"),L("#/invoices"))}),x("#cancel",e)?.addEventListener("click",async()=>{if(await J({title:`Cancel ${t.number}?`,message:"It stays in your records as Cancelled. Its number will not be reused.",confirmLabel:"Cancel invoice",cancelLabel:"Keep",danger:!0}))try{await Kt(t.id),S("Invoice cancelled","success"),L(`#/invoice/${t.id}`)}catch(s){S(s.message,"error")}})}async function bn(e){let n=await H(),t=n.business||{},a=t.logoDataUrl||"";e.innerHTML=`
    <div class="page-title"><h1>Invoice settings</h1><p>Shown at the top of every new invoice.</p></div>
    <form id="biz-form" class="form" novalidate>
      <label class="field"><span class="field-label">Business or your name</span><input name="name" maxlength="80" value="${p(t.name||"")}"></label>
      <label class="field"><span class="field-label">Address</span><textarea name="address" rows="3" maxlength="300">${p(t.address||"")}</textarea></label>
      <div class="field-row">
        <label class="field"><span class="field-label">Phone</span><input name="phone" type="tel" maxlength="20" value="${p(t.phone||"")}"></label>
        <label class="field"><span class="field-label">Email</span><input name="email" type="email" maxlength="80" value="${p(t.email||"")}"></label>
      </div>
      <div class="field"><span class="field-label">Logo (optional)</span><div id="logo-area"></div></div>
      <label class="field"><span class="field-label">Bank details for payment</span><textarea name="bank" rows="3" maxlength="300" placeholder="Account name, number, IFSC, bank">${p(t.bankDetails||"")}</textarea></label>
      <label class="field"><span class="field-label">UPI ID</span><input name="upi" maxlength="60" placeholder="name@okbank" value="${p(t.upiId||"")}"></label>
      <label class="field"><span class="field-label">Default payment terms</span><input name="terms" maxlength="200" value="${p(t.paymentTerms||"")}"></label>
      <div class="field-row">
        <label class="field"><span class="field-label">Number prefix</span><input name="prefix" maxlength="10" value="${p(n.invoicePrefix||"INV")}"></label>
        <label class="field"><span class="field-label">Due in (days)</span><input name="due" inputmode="numeric" maxlength="3" value="${n.invoiceDueDays??15}"></label>
      </div>
      <p class="note">Invoices are non-GST in this version. Issued invoices keep the details they were issued with.</p>
      <button class="btn btn-block" type="submit">Save invoice settings</button>
    </form>`;let i=()=>{x("#logo-area",e).innerHTML=a?`<div class="photo-preview"><img src="${a}" alt="Logo" style="max-height:80px"><button type="button" class="btn btn-secondary" id="logo-rm">Remove logo</button></div>`:'<label class="btn btn-secondary photo-pick">Add logo<input type="file" accept="image/*" id="logo-in" hidden></label>'};e.addEventListener("change",async s=>{if(!(s.target.id!=="logo-in"||!s.target.files[0]))try{a=(await je(s.target.files[0],{maxSide:400})).dataUrl,i()}catch(c){S(c.message,"error")}}),e.addEventListener("click",s=>{s.target.id==="logo-rm"&&(a="",i())});let o=x("#biz-form",e);o.addEventListener("submit",s=>{s.preventDefault(),Y(o.querySelector('[type="submit"]'),async()=>{let c=Number(o.due.value);if(!Number.isInteger(c)||c<0||c>365)return P(o,["Due in days: a whole number from 0 to 365."]);let l=o.prefix.value.trim().toUpperCase().replace(/[^A-Z0-9/-]/g,"");if(!l)return P(o,["Number prefix: use letters or numbers, e.g. INV."]);await Zt({name:o.name.value.trim(),address:o.address.value.trim(),phone:o.phone.value.trim(),email:o.email.value.trim(),logoDataUrl:a,bankDetails:o.bank.value.trim(),upiId:o.upi.value.trim(),paymentTerms:o.terms.value.trim()},{invoicePrefix:l,invoiceDueDays:c}),S("Invoice settings saved","success"),L("#/invoices")})}),i()}async function gn(e,n){let t=await xe(n[0]);if(!t){e.innerHTML='<div class="empty"><h2>Invoice not found</h2><p><a href="#/invoices">Back to invoices</a></p></div>';return}if(!["unpaid","partial","overdue"].includes(t.view)){L(`#/invoice/${t.id}`);return}let a=await B(),i=a.accounts.filter(u=>u.active),o={accountId:i.find(u=>u.type==="bank")?.id||i[0]?.id,method:""},s=q("txn"),c=a.transactions.filter(u=>X(u.type)&&!u.invoiceId&&u.amount<=t.outstanding&&["income","receipt"].includes(a.categoriesById[u.categoryId]?.kind)).sort((u,d)=>d.date.localeCompare(u.date)).slice(0,15);e.innerHTML=`
    <div class="page-title"><h1>Record payment</h1>
      <p>${p(t.number)} \xB7 ${p(t.clientSnapshot?.name||"")} \xB7 due ${g(t.outstanding)}</p></div>
    <form id="pay-form" class="form is-in" novalidate>
      ${Z({name:"amount",value:t.outstanding,label:"Amount received",big:!0})}
      <span class="field-hint" style="margin-top:-10px">Part payments are fine. The rest stays due.</span>
      <div id="acc"></div>
      <label class="field"><span class="field-label">Date received</span><input type="date" name="date" value="${N()}" max="${N()}" required></label>
      <label class="field"><span class="field-label">Reference (optional)</span><input name="reference" maxlength="60" placeholder="UPI ref, cheque no."></label>
      <label class="field"><span class="field-label">Notes (optional)</span><input name="notes" maxlength="200"></label>
      <button class="btn btn-block btn-save" type="submit">Save payment</button>
    </form>
    ${c.length?`
    <h2 class="section-title">Already recorded this money?</h2>
    <p class="note">If you already added it as Money in (for example an advance), link that entry instead. This avoids counting it twice.</p>
    <section class="panel">${c.map(u=>`
      <div class="row"><span class="row-main"><span class="row-title">${g(u.amount)} \xB7 ${_(u.date)}</span>
        <span class="row-meta">${p(u.description||a.categoriesById[u.categoryId]?.name||"")} \xB7 ${p(a.accountsById[u.accountId]?.name||"")}</span></span>
        <button type="button" class="btn btn-secondary" data-link="${p(u.id)}">Link</button></div>`).join("")}</section>`:""}`;let l=x("#pay-form",e),r=()=>{let u=a.accountsById[o.accountId],d=ve(u);d.some(m=>m.id===o.method)||(o.method=u?.type==="cash"?"cash":"upi"),x("#acc",e).innerHTML=`
      <fieldset class="field"><legend class="field-label">Received into</legend><div class="chips">
        ${i.map(m=>`<label class="chip-radio"><input type="radio" name="accountId" value="${p(m.id)}" ${m.id===o.accountId?"checked":""}><span>${p(m.name)}</span></label>`).join("")}
      </div></fieldset>
      <fieldset class="field"><legend class="field-label">Payment method</legend><div class="chips">
        ${d.map(m=>`<label class="chip-radio"><input type="radio" name="method" value="${m.id}" ${m.id===o.method?"checked":""}><span>${m.label}</span></label>`).join("")}
      </div></fieldset>`};l.addEventListener("change",u=>{u.target.name==="accountId"&&(o.accountId=u.target.value,r()),u.target.name==="method"&&(o.method=u.target.value)}),l.addEventListener("submit",u=>{u.preventDefault(),Y(l.querySelector('[type="submit"]'),async()=>{let d=Q(l.amount.value.trim());if(!d)return P(l,["Enter the amount received, e.g. 5000."]);let m=a.accountsById[o.accountId];try{await Te({id:s,type:Pe("in",m),amount:d,accountId:m?.id,categoryId:"cat_customer",paymentMethod:o.method,date:l.date.value,time:"",description:`Payment for ${t.number}`,partyName:t.clientSnapshot?.name||"",reference:l.reference.value,notes:l.notes.value,invoiceId:t.id},{isNew:!0});let f=t.outstanding-d;S(f>0?`Payment saved. ${g(f)} still due.`:"Payment saved. Invoice fully paid.","success"),L(`#/invoice/${t.id}`)}catch(f){P(l,f instanceof C?f.errors:[f.message])}})}),e.addEventListener("click",async u=>{let d=u.target.dataset?.link;if(!d)return;let m=a.transactions.find(f=>f.id===d);u.target.disabled=!0;try{await Te({...m,invoiceId:t.id}),S(`Linked ${g(m.amount)} to ${t.number}`,"success"),L(`#/invoice/${t.id}`)}catch(f){u.target.disabled=!1,S(f.message,"error")}}),r()}var ct={home:Xt,settings:en,setup:Xe,accounts:tn,account:nn,add:Je,edit:(e,n)=>Je(e,["edit",...n]),entries:Vt,entry:Yt,categories:et,closing:on,position:rn,invoices:fn,invoice:(e,n)=>n[0]==="new"?it(e,n):hn(e,n),receive:gn,business:bn,reports:Qn("Reports","Daily, monthly and category reports, with PDF and Excel export.",6)},Vn=new Set(["add","edit","entries","entry","accounts","account","closing","position","receive"]),Yn={home:"home",add:"add",edit:"entries",entries:"entries",entry:"entries",invoices:"invoices",invoice:"invoices",receive:"invoices",business:"invoices",reports:"reports"},rt=0;function Qn(e,n,t){return a=>{a.innerHTML=`
      <div class="empty">
        <svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-balance"/></svg>
        <h2>${p(e)}</h2>
        <p>${p(n)} This screen arrives in Phase ${t}.</p>
      </div>`}}function Wn(){let e=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);return{name:ct[e[0]]?e[0]:"home",params:ct[e[0]]?e.slice(1):[]}}async function yn(){let{name:e,params:n}=Wn(),t=x("#view"),a=Yn[e]||null;$t(".bottomnav a").forEach(s=>{s.dataset.route===a?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")});let i=document.createElement("div");i.className="screen",t.replaceChildren(i);let o=++rt;window.__mizanRendered=!1;try{let s=await H();if(o!==rt)return;Vn.has(e)&&!s?.setupComplete?await Xe(i,[],{next:location.hash}):await ct[e](i,n)}catch(s){console.error(s),i.innerHTML=`<div class="empty"><h2>This screen didn't load</h2>
      <p>${p(s.message||String(s))}. Close and reopen MIZAN. Your saved records are not affected.</p></div>`}o===rt&&(window.__mizanRendered=!0),window.scrollTo(0,0)}function Kn(){let e=x("#offline-banner"),n=()=>{e.hidden=navigator.onLine};window.addEventListener("online",n),window.addEventListener("offline",n),n()}function Gn(){let e=x(".topbar");window.addEventListener("scroll",()=>e.classList.toggle("scrolled",window.scrollY>4),{passive:!0})}async function Zn(){if("serviceWorker"in navigator)try{let e=await navigator.serviceWorker.register("./service-worker.js");e.addEventListener("updatefound",()=>{let n=e.installing;n?.addEventListener("statechange",()=>{n.state==="installed"&&navigator.serviceWorker.controller&&S("MIZAN has been updated. Close and reopen the app to use the new version.")})})}catch(e){console.warn("Offline support could not start:",e)}}async function Xn(){document.title=U.name,Kn(),Gn();try{await ne(),await yt(),Ue((await H())?.theme||Jt()),vt()}catch(e){x("#view").innerHTML=`<div class="empty"><h2>Storage is not available</h2>
      <p>${p(e.message)} On iPhone, turn off Private Browsing. Then reopen MIZAN.</p></div>`;return}window.addEventListener("hashchange",yn),await yn(),Zn(),window.__mizanReady=!0}Xn();
