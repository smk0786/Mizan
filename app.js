var K=Object.freeze({name:"MIZAN",brand:"by AWF & Co.",tagline:"Your Money. Your Balance. Your Control.",version:"0.5.0",currency:"INR",currencySymbol:"\u20B9",locale:"en-IN"}),Lt="mizan",Ve=1;var ye=Object.freeze({financialYearStartMonth:4,safeToSpendPeriod:"month-end",cardMode:"simple",gstEnabled:!1,backupReminderDays:7,invoicePrefix:"INV"}),es=Object.freeze({approaching:75,caution:90,exceeded:100}),Ye=Object.freeze({CASH_IN:{id:"cash_in",label:"Cash In",kind:"in"},CASH_OUT:{id:"cash_out",label:"Cash Out",kind:"out"},BANK_IN:{id:"bank_in",label:"Bank In",kind:"in"},BANK_OUT:{id:"bank_out",label:"Bank Out",kind:"out"},CASH_TO_BANK:{id:"cash_to_bank",label:"Cash to Bank",kind:"transfer"},BANK_TO_CASH:{id:"bank_to_cash",label:"Bank to Cash",kind:"transfer"},BANK_TO_BANK:{id:"bank_to_bank",label:"Bank to Bank",kind:"transfer"}}),ge=Object.freeze([{id:"cash",label:"Cash"},{id:"upi",label:"UPI",needsBank:!0},{id:"bank_transfer",label:"Bank transfer",needsBank:!0},{id:"card",label:"Card",needsBank:!0},{id:"cheque",label:"Cheque",needsBank:!0},{id:"other",label:"Other"}]),Mt=Object.freeze([{id:"cat_salary",name:"Salary",kind:"income"},{id:"cat_business",name:"Business income",kind:"income"},{id:"cat_customer",name:"Customer payment",kind:"income"},{id:"cat_commission",name:"Commission",kind:"income"},{id:"cat_interest",name:"Interest",kind:"income"},{id:"cat_other_income",name:"Other income",kind:"income"},{id:"cat_loan_received",name:"Loan received",kind:"receipt"},{id:"cat_contribution",name:"Personal contribution",kind:"receipt"},{id:"cat_household",name:"Household expenses",kind:"expense"},{id:"cat_food",name:"Food",kind:"expense"},{id:"cat_purchases",name:"Purchases",kind:"expense"},{id:"cat_rent",name:"Rent",kind:"expense"},{id:"cat_salary_paid",name:"Salary paid",kind:"expense"},{id:"cat_travel",name:"Travel",kind:"expense"},{id:"cat_personal",name:"Personal expenses",kind:"expense"},{id:"cat_medical",name:"Medical expenses",kind:"expense"},{id:"cat_education",name:"Education",kind:"expense"},{id:"cat_emi",name:"EMI / Loan repayment",kind:"expense"},{id:"cat_other_expense",name:"Other expenses",kind:"expense"}]);var g=Object.freeze({settings:"settings",accounts:"accounts",categories:"categories",transactions:"transactions",attachments:"attachments",clients:"clients",invoices:"invoices",budgets:"budgets",expectedIncome:"expectedIncome",commitments:"commitments",commitmentDues:"commitmentDues",cashClosings:"cashClosings"}),Nt=Object.freeze({settings:[],accounts:[["type","type"],["active","active"]],categories:[["kind","kind"]],transactions:[["date","date"],["type","type"],["accountId","accountId"],["toAccountId","toAccountId"],["categoryId","categoryId"],["invoiceId","invoiceId"],["commitmentDueId","commitmentDueId"]],attachments:[["transactionId","transactionId"]],clients:[["name","name"]],invoices:[["clientId","clientId"],["date","date"],["status","status"],["fyNumber","fyNumber",{unique:!0}]],budgets:[["monthCategory","monthCategory",{unique:!0}],["month","month"]],expectedIncome:[["date","date"]],commitments:[["active","active"]],commitmentDues:[["commitmentId","commitmentId"],["dueDate","dueDate"],["commitmentDate","commitmentDate",{unique:!0}]],cashClosings:[["date","date",{unique:!0}]]});function bn(e,a){for(let[t,n]of Object.entries(a)){if(e.objectStoreNames.contains(t))continue;let i=e.createObjectStore(t,{keyPath:"id"});for(let[s,o,r]of n)i.createIndex(s,o,r||{})}}var yn=[{version:1,description:"Initial schema: all v1 object stores and indexes",up(e){bn(e,Nt)}}];function Pt(e,a,t,n){for(let i of yn)i.version>t&&i.version<=n&&i.up(e,a)}function T(e=new Date){return Re(e)}function Re(e){let a=e.getFullYear(),t=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${a}-${t}-${n}`}function W(e){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[a,t,n]=e.split("-").map(Number),i=new Date(a,t-1,n);return i.getFullYear()===a&&i.getMonth()===t-1&&i.getDate()===n}function Qe(e){let[a,t]=e.split("-").map(Number);return Re(new Date(a,t,0))}function q(e,a){let[t,n,i]=e.split("-").map(Number);return Re(new Date(t,n-1,i+a))}function Bt(e,a=4){let[t,n]=e.split("-").map(Number),i=n>=a?t:t-1;return a===1?String(i):`${i}-${String((i+1)%100).padStart(2,"0")}`}function C(e){if(!W(e))return"";let[a,t,n]=e.split("-").map(Number);return`${n} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][t-1]} ${a}`}function ee(){return new Date().toISOString()}var Ee=null;function ve(e){return new Promise((a,t)=>{e.onsuccess=()=>a(e.result),e.onerror=()=>t(e.error)})}function ie(e=Lt){return Ee||(Ee=new Promise((a,t)=>{if(!("indexedDB"in globalThis)){t(new Error("This browser does not support offline storage (IndexedDB)."));return}let n=indexedDB.open(e,Ve);n.onupgradeneeded=i=>Pt(n.result,n.transaction,i.oldVersion,i.newVersion),n.onsuccess=()=>{let i=n.result;i.onversionchange=()=>{i.close(),Ee=null},a(i)},n.onerror=()=>{Ee=null,t(n.error)},n.onblocked=()=>t(new Error("Please close other MIZAN tabs and reopen the app."))}),Ee)}async function Y(e,a){let t=await ie();return ve(t.transaction(e).objectStore(e).get(a))}async function O(e){let a=await ie();return ve(a.transaction(e).objectStore(e).getAll())}async function rt(e,a,t){let n=await ie();return ve(n.transaction(e).objectStore(e).index(a).getAll(t))}async function X(e,a){if(!a||typeof a.id!="string"||!a.id)throw new Error(`Cannot save to "${e}": record has no id.`);let t=ee(),n={...a,createdAt:a.createdAt||t,updatedAt:t},i=await ie();return await ve(i.transaction(e,"readwrite").objectStore(e).put(n)),n}async function Ot(e,a){let t=await ie();return ve(t.transaction(e,"readwrite").objectStore(e).delete(a))}async function Rt(e){let a=await ie();return ve(a.transaction(e).objectStore(e).count())}async function Q(e,a){let t=await ie();return new Promise((n,i)=>{let s=t.transaction(e,"readwrite"),o=Object.fromEntries(e.map(l=>[l,s.objectStore(l)])),r;s.oncomplete=()=>n(r),s.onerror=()=>i(s.error),s.onabort=()=>i(s.error||new Error("Operation cancelled."));try{r=a(o,s)}catch(l){s.abort(),i(l)}})}async function H(){return await Y(g.settings,"app")||null}async function $e(e){let a=await H()||{id:"app"};return X(g.settings,{...a,...e,id:"app"})}async function _t(){await H()||await X(g.settings,{id:"app",setupComplete:!1,appVersion:K.version,financialYearStartMonth:ye.financialYearStartMonth,safeToSpendPeriod:ye.safeToSpendPeriod,cardMode:ye.cardMode,gstEnabled:ye.gstEnabled,backupReminderDays:ye.backupReminderDays,lastBackupAt:null,pin:null,business:{name:"",address:"",phone:"",email:"",gstin:"",logoDataUrl:"",bankDetails:"",upiId:"",paymentTerms:"Due within 15 days"},invoicePrefix:ye.invoicePrefix});let a=await ie(),t=new Set(await ve(a.transaction(g.categories).objectStore(g.categories).getAllKeys())),n=Mt.filter(s=>!t.has(s.id));if(!n.length)return;let i=ee();await Q([g.categories],({categories:s})=>{for(let o of n)s.add({...o,isDefault:!0,active:!0,createdAt:i,updatedAt:i})})}async function qt(){if(!navigator.storage||!navigator.storage.persist)return null;try{return await navigator.storage.persisted()?!0:await navigator.storage.persist()}catch{return null}}function m(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var I=(e,a=document)=>a.querySelector(e),Ht=(e,a=document)=>[...a.querySelectorAll(e)];function E(e){location.hash===e?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=e}function x(e,a="info"){let t=document.getElementById("toast-host");if(!t)return;let n=document.createElement("div");for(n.className=`toast toast-${a}`,n.setAttribute("role",a==="error"?"alert":"status"),n.textContent=e,t.appendChild(n);t.children.length>2;)t.firstElementChild.remove();setTimeout(()=>n.remove(),3500)}async function z(e,a){if(e.dataset.busy!=="1"){e.dataset.busy="1",e.disabled=!0;try{return await a()}finally{e.dataset.busy="",e.disabled=!1}}}function V(e){if(typeof e=="number")return!Number.isFinite(e)||e<0?null:Math.round(e*100);if(typeof e!="string")return null;let a=e.replace(/[₹,\s]/g,"");if(!/^\d+(\.\d{1,2})?$/.test(a))return null;let[t,n=""]=a.split(".");return Number(t)*100+Number((n+"00").slice(0,2))}function _e(e){let a=e<0?"-":"",t=Math.abs(e);return`${a}${Math.floor(t/100)}.${String(t%100).padStart(2,"0")}`}function y(e,{symbol:a=!0}={}){let t=e<0?"\u2212":"",n=Math.abs(e),i=Math.floor(n/100),s=String(n%100).padStart(2,"0");return`${t}${a?K.currencySymbol:""}${gn(i)}.${s}`}function gn(e){let a=String(e);if(a.length<=3)return a;let t=a.slice(-3);return`${a.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t}`}var pe=1e10,we=Object.fromEntries(Object.values(Ye).map(e=>[e.id,e])),ct=e=>we[e]||null,re=e=>we[e]?.kind==="transfer",te=e=>we[e]?.kind==="in",Te=e=>we[e]?.kind==="out";function Ce(e,a,t){if(!a)return null;if(e==="in")return a.type==="cash"?"cash_in":"bank_in";if(e==="out")return a.type==="cash"?"cash_out":"bank_out";if(e==="transfer"){if(!t||t.id===a.id)return null;if(a.type==="cash"&&t.type==="bank")return"cash_to_bank";if(a.type==="bank"&&t.type==="cash")return"bank_to_cash";if(a.type==="bank"&&t.type==="bank")return"bank_to_bank"}return null}function Ut(e){return we[e]?.kind||null}function me(e){return e?e.type==="cash"?ge.filter(a=>a.id==="cash"||a.id==="other"):ge.filter(a=>a.id!=="cash"):[]}function jt(e,a){let t=we[e.type]?.kind;if(t==="in")return e.accountId===a?e.amount:0;if(t==="out")return e.accountId===a?-e.amount:0;if(t==="transfer"){if(e.accountId===a)return-e.amount;if(e.toAccountId===a)return e.amount}return 0}function We(e,a,t=null){if(t&&e.openingDate>t)return 0;let n=e.openingBalance||0;for(let i of a)t&&i.date>t||(n+=jt(i,e.id));return n}function ue(e,a,t=null){let n={};for(let i of e)n[i.id]=We(i,a,t);return n}function fe(e,a){let t=0,n=0;for(let i of e)i.type==="cash"?t+=a[i.id]||0:n+=a[i.id]||0;return{cash:t,bank:n,total:t+n}}function Le(e,a,t){let n=0,i=0;for(let s of e)s.date<a||s.date>t||(te(s.type)?n+=s.amount:Te(s.type)&&(i+=s.amount));return{moneyIn:n,moneyOut:i}}function Ft(e,a,t){let n=[],i=we[e.type];if(!i)return["Choose Money in, Money out or Transfer."];!Number.isInteger(e.amount)||e.amount<=0?n.push("Enter an amount greater than zero."):e.amount>pe&&n.push("That amount is too large for one entry. Check for extra zeros."),W(e.date)||n.push("Choose a valid date."),e.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time)&&n.push("Choose a valid time.");let s=a[e.accountId];if(s||n.push(i.kind==="transfer"?"Choose the account the money leaves from.":"Choose an account."),s){let o=e.type.startsWith("cash")?"cash":"bank";s.type!==o&&n.push("The account does not match the entry type."),W(e.date)&&e.date<s.openingDate&&n.push(`${s.name} starts on ${s.openingDate}. Entries before that date are already inside its opening balance.`)}if(i.kind==="transfer"){let o=a[e.toAccountId];if(!o)n.push("Choose the account the money goes to.");else if(s&&o.id===s.id)n.push("From and To must be different accounts.");else{let r=e.type.endsWith("cash")?"cash":"bank";o.type!==r&&n.push("The receiving account does not match the transfer type."),W(e.date)&&e.date<o.openingDate&&n.push(`${o.name} starts on ${o.openingDate}. Choose a later date.`)}e.categoryId&&n.push("Transfers do not use a category.")}else{e.toAccountId&&n.push("Only transfers have a receiving account.");let o=t[e.categoryId];o?(i.kind==="in"?["income","receipt"]:["expense","repayment"]).includes(o.kind)||n.push(i.kind==="in"?"Choose a money-in category.":"Choose a money-out category."):n.push("Choose a category.")}if(i.kind!=="transfer"||e.paymentMethod){let o=ge.find(r=>r.id===e.paymentMethod);o?s&&!me(s).some(r=>r.id===o.id)&&n.push(o.needsBank?`${o.label} must be linked to a bank account, not cash.`:`${o.label} can't be used with a bank account.`):n.push("Choose how it was paid.")}return n}function lt(e,a=[]){let t=[],n=(e.name||"").trim();return n?n.length>40?t.push("Keep the name under 40 characters."):a.some(i=>i.id!==e.id&&i.name.trim().toLowerCase()===n.toLowerCase())&&t.push(`You already have an account called "${n}".`):t.push("Enter a name for the account."),["cash","bank"].includes(e.type)||t.push("Account type must be Cash or Bank."),!Number.isInteger(e.openingBalance)||e.openingBalance<0?t.push("Opening balance must be zero or more."):e.openingBalance>pe&&t.push("Opening balance is too large. Check for extra zeros."),W(e.openingDate)||t.push("Choose a valid opening date."),t}function zt(e,a,t={}){let n=(a.q||"").trim().toLowerCase(),{accountsById:i={},categoriesById:s={}}=t;return e.filter(o=>!(a.from&&o.date<a.from||a.to&&o.date>a.to||a.accountId&&o.accountId!==a.accountId&&o.toAccountId!==a.accountId||a.categoryId&&o.categoryId!==a.categoryId||a.method&&o.paymentMethod!==a.method||a.type&&o.type!==a.type||n&&![o.description,o.partyName,o.reference,o.notes,o.upiApp,s[o.categoryId]?.name,i[o.accountId]?.name,i[o.toAccountId]?.name,(o.amount/100).toFixed(2)].filter(Boolean).join(" ").toLowerCase().includes(n)))}function Ge(e){return[...e].sort((a,t)=>(t.date||"").localeCompare(a.date||"")||(t.time||"").localeCompare(a.time||"")||(t.createdAt||"").localeCompare(a.createdAt||""))}function Vt(e,a,t){let n=vn(t,-1),i=t<e.openingDate?0:t===e.openingDate?e.openingBalance||0:We(e,a,n),s=0,o=0,r=[];if(t>=e.openingDate)for(let l of a){if(l.date!==t)continue;let c=jt(l,e.id);c>0?s+=c:c<0&&(o-=c),c!==0&&r.push(l)}return{opening:i,receipts:s,payments:o,closing:i+s-o,entries:r}}function Yt(e,a){return Number.isInteger(e)?e-a:null}function vn(e,a){let[t,n,i]=e.split("-").map(Number),s=new Date(t,n-1,i+a);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`}function U(e){let a=globalThis.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{let n=Math.random()*16|0;return(t==="x"?n:n&3|8).toString(16)});return e?`${e}_${a}`:a}var Qt={draft:"Draft",unpaid:"Unpaid",partial:"Partially paid",paid:"Paid",overdue:"Overdue",cancelled:"Cancelled"};function Wt(e){let a=String(e??"").trim().replace(/,/g,"");if(!/^\d+(\.\d{1,2})?$/.test(a))return null;let t=Number(a);return t>0&&t<=1e6?t:null}function Me(e,a){return Math.round(Math.round(e*100)*a/100)}function Ie(e,a=0){let t=e.reduce((i,s)=>i+Me(s.qty,s.rate),0),n=Number.isInteger(a)?a:0;return{subtotal:t,discount:n,total:t-n}}function xe(e,a,t=null){return a.reduce((n,i)=>i.invoiceId===e&&i.id!==t?n+i.amount:n,0)}function Gt(e,a,t){return e.status==="draft"?"draft":e.status==="cancelled"?"cancelled":a>=e.total&&e.total>0?"paid":e.dueDate&&e.dueDate<t?"overdue":a>0?"partial":"unpaid"}function Kt(e,a,t="INV"){let n=(t||"INV").toUpperCase().replace(/[^A-Z0-9/-]/g,"").slice(0,10)||"INV",i=0;for(let o of e){if(o.fy!==a||!o.number)continue;let r=o.number.match(/(\d+)$/);r&&(i=Math.max(i,Number(r[1])))}return`${n}-${String(i+1).padStart(4,"0")}`.slice(-16)}function Zt(e,a=4){return Bt(e,a)}function Xt(e,{forIssue:a=!1,paid:t=0}={}){let n=[];e.client?.name?.trim()||n.push("Enter the client name."),W(e.date)||n.push("Choose the invoice date."),e.dueDate&&(!W(e.dueDate)||e.dueDate<e.date)&&n.push("The due date must be on or after the invoice date."),e.items?.length||n.push("Add at least one item."),(e.items||[]).forEach((s,o)=>{let r=e.items.length>1?` (item ${o+1})`:"";s.description?.trim()||n.push(`Describe the service${r}.`),s.qty>0||n.push(`Quantity must be more than 0${r}.`),(!Number.isInteger(s.rate)||s.rate<0)&&n.push(`Enter a valid rate${r}.`)});let i=Ie(e.items||[],e.discount);return e.discount<0&&n.push("Discount cannot be negative."),e.discount>i.subtotal&&n.push("Discount cannot be more than the subtotal."),i.total>pe&&n.push("Invoice total is too large. Check for extra zeros."),a&&i.total<=0&&n.push("The invoice total must be more than \u20B90 to issue it."),t>0&&i.total<t&&n.push("The total cannot be less than what has already been paid."),n}function Jt(e){let a=[];return e?.name?.trim()||a.push("your business or personal name"),e?.address?.trim()||a.push("your address"),!e?.phone?.trim()&&!e?.email?.trim()&&a.push("a phone number or email"),a}function ea(e,a,t){if(!e)return["That invoice no longer exists."];if(e.status==="draft")return["Issue the invoice before recording a payment."];if(e.status==="cancelled")return["This invoice is cancelled, so payments cannot be linked to it."];let n=e.total-t;return a>n?[n<=0?"This invoice is already fully paid.":`The payment is more than the amount due (\u20B9${(n/100).toFixed(2)}).`]:[]}var ce=e=>e.slice(0,7);function ke(e,a){let[t,n]=e.split("-").map(Number),i=new Date(t,n-1+a,1);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}`}var na=e=>typeof e=="string"&&/^\d{4}-(0[1-9]|1[0-2])$/.test(e);function qe(e){let[a,t]=e.split("-").map(Number);return`${["January","February","March","April","May","June","July","August","September","October","November","December"][t-1]} ${a}`}var se=Object.freeze({income:"_plan_income",expense:"_plan_expense",savings:"_plan_savings"}),pt=(e,a)=>`bud_${e}_${a}`;function sa(e,a){if(!a||a<=0)return{pct:0,level:"none",label:""};let t=Math.floor(e*100/a);return t>=100?{pct:t,level:"exceeded",label:"Budget exceeded"}:t>=90?{pct:t,level:"caution",label:"Caution"}:t>=75?{pct:t,level:"approaching",label:"Approaching limit"}:{pct:t,level:"ok",label:"On track"}}function oa(e,a,t){let n={};for(let i of e)!Te(i.type)||ce(i.date)!==t||a[i.categoryId]?.kind==="expense"&&(n[i.categoryId]=(n[i.categoryId]||0)+i.amount);return n}function $n(e,a,t){let n={};for(let i of e)!te(i.type)||ce(i.date)!==t||a[i.categoryId]?.kind==="income"&&(n[i.categoryId]=(n[i.categoryId]||0)+i.amount);return n}var ta=e=>Object.values(e).reduce((a,t)=>a+t,0);function ia(e,a,t,n){let i=r=>e.find(l=>l.month===n&&l.categoryId===r)?.limit||0,s=ta($n(a,t,n)),o=ta(oa(a,t,n));return{income:{planned:i(se.income),actual:s},expense:{planned:i(se.expense),actual:o},savings:{planned:i(se.savings),actual:s-o}}}function ut(e,a,t,n){let i=oa(a,t,n);return e.filter(s=>s.month===n&&!s.categoryId.startsWith("_plan_")&&s.limit>0).map(s=>({...s,name:t[s.categoryId]?.name||"Category",spent:i[s.categoryId]||0,...sa(i[s.categoryId]||0,s.limit)})).sort((s,o)=>o.pct-s.pct||s.name.localeCompare(o.name))}var He=Object.freeze([{id:"home_loan",label:"Home loan EMI",categoryId:"cat_emi"},{id:"personal_loan",label:"Personal loan EMI",categoryId:"cat_emi"},{id:"vehicle_loan",label:"Vehicle loan EMI",categoryId:"cat_emi"},{id:"credit_card",label:"Credit card payment",categoryId:"cat_other_expense"},{id:"rent",label:"Rent",categoryId:"cat_rent"},{id:"insurance",label:"Insurance",categoryId:"cat_other_expense"},{id:"subscription",label:"Subscription",categoryId:"cat_other_expense"},{id:"other",label:"Other",categoryId:"cat_other_expense"}]),Ue=Object.freeze([{id:"monthly",label:"Every month",months:1},{id:"quarterly",label:"Every 3 months",months:3},{id:"half-yearly",label:"Every 6 months",months:6},{id:"yearly",label:"Every year",months:12},{id:"weekly",label:"Every week",days:7},{id:"once",label:"One time only"}]),ra=e=>He.find(a=>a.id===e)?.label||"Other",ca=e=>Ue.find(a=>a.id===e)?.label||"",mt=(e,a)=>`due_${e}_${a}`;function wn(e,a){let[t,n,i]=e.split("-").map(Number),s=new Date(t,n-1+a+1,0).getDate();return Re(new Date(t,n-1+a,Math.min(i,s)))}function la(e,a,t){let n=Ue.find(s=>s.id===e.frequency);if(!n||!W(e.startDate))return[];let i=[];if(e.frequency==="once")return e.startDate>=a&&e.startDate<=t?[e.startDate]:[];for(let s=0;s<2e3&&i.length<400;s++){let o=n.days?q(e.startDate,s*n.days):wn(e.startDate,s*n.months);if(o>t)break;o>=a&&i.push(o)}return i}var le=(e,a)=>a.find(t=>t.commitmentDueId===e)||null;function ft(e,a,t,n=3){return le(e.id,a)?"paid":e.status==="skipped"?"skipped":e.dueDate<t?"overdue":e.dueDate<=q(t,n)?"due":"upcoming"}var da={paid:"Paid",skipped:"Skipped",overdue:"Overdue",due:"Due soon",upcoming:"Upcoming"};function pa(e){let a=[];String(e.name||"").trim()||a.push('Enter a name, e.g. "Car loan EMI".'),!Number.isInteger(e.amount)||e.amount<=0?a.push("Enter the amount, e.g. 12500."):e.amount>pe&&a.push("Amount is too large."),W(e.startDate)||a.push("Choose the next due date."),Ue.some(n=>n.id===e.frequency)||a.push("Choose how often it repeats."),He.some(n=>n.id===e.type)||a.push("Choose a type.");let t=Number(e.reminderDaysBefore);return(!Number.isInteger(t)||t<0||t>30)&&a.push("Reminder days must be 0 to 30."),a}function ua(e,a,t){let n=[];return e?(Te(a.type)||n.push("A commitment payment must be money out."),e.status==="skipped"&&n.push("This due was skipped. Undo skip first."),t.find(s=>s.commitmentDueId===e.id&&s.id!==a.id)&&n.push("This due is already paid. It cannot be paid twice."),n):["This due no longer exists."]}function ma(e,a="month-end"){return a==="next-30-days"?q(e,30):Qe(e)}function fa({available:e,dues:a,transactions:t,today:n,end:i}){let s=a.filter(r=>r.dueDate<=i&&!le(r.id,t)&&r.status!=="skipped").sort((r,l)=>r.dueDate.localeCompare(l.dueDate)),o=s.reduce((r,l)=>r+l.amount,0);return{available:e,items:s,committed:o,safe:e-o,end:i}}var aa=e=>e.replaceAll("-",""),dt=e=>String(e||"").replace(/[\\;,]/g,a=>`\\${a}`).replace(/\r?\n/g,"\\n");function ha(e,a){let t={monthly:"FREQ=MONTHLY",quarterly:"FREQ=MONTHLY;INTERVAL=3","half-yearly":"FREQ=MONTHLY;INTERVAL=6",yearly:"FREQ=YEARLY",weekly:"FREQ=WEEKLY"}[e.frequency],n=aa(q(e.startDate,1)),i=Number(e.reminderDaysBefore)||0;return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//AWF & Co.//MIZAN//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",`UID:${e.id}@mizan`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z`,`DTSTART;VALUE=DATE:${aa(e.startDate)}`,`DTEND;VALUE=DATE:${n}`,...t?[`RRULE:${t}`]:[],`SUMMARY:${dt(`${e.name} due \xB7 ${a}`)}`,`DESCRIPTION:${dt(`${e.description||""}
Record the payment in MIZAN.`.trim())}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${dt(`${e.name} due`)}`,`TRIGGER:${i?`-PT${i*24-9}H`:"PT9H"}`,"END:VALARM","END:VEVENT","END:VCALENDAR",""].join(`\r
`)}var S=class extends Error{constructor(a){super(a.join(" ")),this.errors=a}},ba=e=>Object.fromEntries(e.map(a=>[a.id,a]));async function P(){let[e,a,t]=await Promise.all([O(g.accounts),O(g.categories),O(g.transactions)]);return e.sort((n,i)=>n.type===i.type?(n.sortOrder??0)-(i.sortOrder??0)||n.name.localeCompare(i.name):n.type==="cash"?-1:1),a.sort((n,i)=>n.name.localeCompare(i.name)),{accounts:e,categories:a,transactions:t,accountsById:ba(e),categoriesById:ba(a)}}async function ya({cash:e,banks:a}){let t=ee(),n=[{id:U("acc"),name:"Cash",type:"cash",openingBalance:e.openingBalance,openingDate:e.openingDate,active:!0,sortOrder:0},...a.map((o,r)=>({id:U("acc"),name:o.name.trim(),type:"bank",openingBalance:o.openingBalance,openingDate:o.openingDate,active:!0,sortOrder:r+1}))],i=[];if(n.forEach((o,r)=>lt(o,n.slice(0,r)).forEach(l=>i.push(l))),i.length)throw new S([...new Set(i)]);if((await O(g.accounts)).length)throw new S(["Accounts are already set up. Use Accounts to add more."]);return await Q([g.accounts],({accounts:o})=>{for(let r of n)o.add({...r,createdAt:t,updatedAt:t})}),await $e({setupComplete:!0}),n}async function ga(e){let{accounts:a,transactions:t}=await P(),n=!e.id,i={active:!0,sortOrder:a.length,...e,id:e.id||U("acc"),name:(e.name||"").trim()},s=lt(i,a);if(!n){let r=t.filter(c=>c.accountId===i.id||c.toAccountId===i.id).map(c=>c.date).sort()[0];r&&i.openingDate>r&&s.push(`The opening date can't be after the first entry on this account (${r}).`);let l=a.find(c=>c.id===i.id);l&&l.type!==i.type&&s.push("An account's type can't be changed.")}if(s.length)throw new S(s);return X(g.accounts,i)}async function va(e,a){let{accounts:t,transactions:n}=await P(),i=t.find(s=>s.id===e);if(!i)throw new S(["Account not found."]);if(!a){if(i.type==="cash")throw new S(["The Cash account can't be deactivated."]);if(We(i,n)!==0)throw new S(["Move the remaining balance to another account first. Only accounts at \u20B90 can be deactivated."])}return X(g.accounts,{...i,active:a})}async function $a(e){let{accounts:a,transactions:t}=await P(),n=a.find(i=>i.id===e);if(n){if(n.type==="cash")throw new S(["The Cash account can't be deleted."]);if(t.some(i=>i.accountId===e||i.toAccountId===e))throw new S(["This account has entries, so it can only be deactivated, not deleted."]);await Q([g.accounts],({accounts:i})=>{i.delete(e)})}}async function he(e,{receipt:a,isNew:t=!1}={}){let{accountsById:n,categoriesById:i}=await P(),s=t||!e.id,o=s?null:await Y(g.transactions,e.id);if(!s&&!o)throw new S(["This entry no longer exists."]);let r={description:"",partyName:"",reference:"",notes:"",upiApp:"",invoiceId:null,commitmentDueId:null,attachmentIds:[],...o||{},...e,id:e.id||U("txn")};re(r.type)?r.categoryId=null:r.toAccountId=null,r.paymentMethod!=="upi"&&(r.upiApp="");for(let h of["description","partyName","reference","notes","upiApp"])r[h]=String(r[h]||"").trim().slice(0,500);let l=Ft(r,n,i);if(r.invoiceId)if(!te(r.type))l.push("A payment linked to an invoice must be money in.");else{let h=await Y(g.invoices,r.invoiceId),b=await O(g.transactions);l.push(...ea(h,r.amount,xe(r.invoiceId,b,r.id)))}if(r.commitmentDueId){let h=await Y(g.commitmentDues,r.commitmentDueId);l.push(...ua(h,r,await O(g.transactions)))}if(l.length)throw new S(l);let c=ee(),p=a!==void 0?o?.attachmentIds||[]:[],d=null;a?(d={id:U("att"),transactionId:r.id,...a,createdAt:c,updatedAt:c},r.attachmentIds=[d.id]):a===null&&(r.attachmentIds=[]);let u={...r,createdAt:o?.createdAt||c,updatedAt:c};try{await Q([g.transactions,g.attachments],({transactions:h,attachments:b})=>{s?h.add(u):h.put(u);for(let v of p)b.delete(v);d&&b.add(d)})}catch(h){throw h?.name==="ConstraintError"?new S(["This entry has already been saved."]):h}return u}async function wa(e){let a=await Y(g.transactions,e);a&&await Q([g.transactions,g.attachments],({transactions:t,attachments:n})=>{t.delete(e);for(let i of a.attachmentIds||[])n.delete(i)})}async function Ke(e){return Y(g.transactions,e)}async function Ze(e){return rt(g.attachments,"transactionId",e)}async function ht(e){let a=await O(g.categories),t=(e.name||"").trim(),n=[];t?t.length>40&&n.push("Keep the name under 40 characters."):n.push("Enter a category name."),["income","receipt","expense","repayment"].includes(e.kind)||n.push("Choose what kind of category this is."),a.some(s=>s.id!==e.id&&s.kind===e.kind&&s.name.toLowerCase()===t.toLowerCase())&&n.push(`"${t}" already exists.`);let i=e.id?a.find(s=>s.id===e.id):null;if(i?.isDefault&&i.kind!==e.kind&&n.push("A built-in category's kind can't be changed."),n.length)throw new S(n);return X(g.categories,{active:!0,isDefault:!1,...i||{},...e,name:t,id:e.id||U("cat")})}async function Ia(e,a){let t=await Y(g.categories,e);t&&await X(g.categories,{...t,active:a})}async function xa(e){let a=await Y(g.categories,e);if(!a)return;if(a.isDefault)throw new S(["Built-in categories can be hidden but not deleted."]);let t=await rt(g.transactions,"categoryId",e);if(t.length)throw new S([`Used by ${t.length} entr${t.length===1?"y":"ies"}. Hide it instead.`]);await Q([g.categories],({categories:n})=>{n.delete(e)})}function B(e,a){let t=e.querySelector(".form-errors");if(t||(t=document.createElement("div"),t.className="form-errors",t.setAttribute("role","alert"),e.prepend(t)),!a||!a.length){t.remove();return}t.innerHTML=a.length===1?`<p>${m(a[0])}</p>`:`<p>Please fix these:</p><ul>${a.map(n=>`<li>${m(n)}</li>`).join("")}</ul>`,t.scrollIntoView({block:"center",behavior:"smooth"})}function j({name:e,value:a=null,label:t,big:n=!1,required:i=!0,placeholder:s="0.00"}){let o=Number.isInteger(a)?_e(a).replace(/\.00$/,""):"";return`
    <label class="field ${n?"field-amount":""}">
      <span class="field-label">${m(t)}</span>
      <span class="money-input"><span class="money-prefix" aria-hidden="true">\u20B9</span>
        <input name="${e}" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next"
          placeholder="${s}" value="${m(o)}" ${i?"required":""}>
      </span>
    </label>`}function ne(e,a,{valueKey:t="id",labelKey:n="name",blank:i=null}={}){return(i!==null?`<option value="">${m(i)}</option>`:"")+e.map(o=>`<option value="${m(o[t])}" ${o[t]===a?"selected":""}>${m(o[n])}</option>`).join("")}function G({title:e,message:a,confirmLabel:t="Confirm",cancelLabel:n="Cancel",danger:i=!1}){return new Promise(s=>{let o=document.activeElement,r=document.createElement("div");r.className="modal-backdrop",r.innerHTML=`
      <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-msg">
        <h2 id="modal-title">${m(e)}</h2>
        <p id="modal-msg">${m(a)}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-act="cancel">${m(n)}</button>
          <button type="button" class="btn ${i?"btn-danger":""}" data-act="ok">${m(t)}</button>
        </div>
      </div>`;let l=p=>{r.remove(),document.removeEventListener("keydown",c),o?.focus?.(),s(p)},c=p=>{p.key==="Escape"&&l(!1)};r.addEventListener("click",p=>{p.target===r&&l(!1);let d=p.target.closest("[data-act]")?.dataset.act;d&&l(d==="ok")}),document.addEventListener("keydown",c),document.body.appendChild(r),r.querySelector('[data-act="cancel"]').focus()})}var bt=100,_={q:"",from:"",to:"",accountId:"",categoryId:"",method:"",type:""},ka=e=>ge.find(a=>a.id===e)?.label||"";function Da(e,a){return e.description?e.description:re(e.type)?ct(e.type).label:a.categoriesById[e.categoryId]?.name||"Entry"}function In(e,a){let t=a.accountsById[e.accountId]?.name||"?",n=[];re(e.type)?n.push(`${t} \u2192 ${a.accountsById[e.toAccountId]?.name||"?"}`):(e.description&&n.push(a.categoriesById[e.categoryId]?.name||""),n.push(t));let i=e.paymentMethod==="upi"&&e.upiApp?`UPI \xB7 ${e.upiApp}`:ka(e.paymentMethod);return i&&e.paymentMethod!=="cash"&&n.push(i),n.filter(Boolean).join(" \xB7 ")}function xn(e){if(re(e.type))return`<span class="row-value">${y(e.amount)}</span>`;let a=te(e.type);return`<span class="row-value ${a?"in":"out"}">${a?"+":"\u2212"}${y(e.amount)}</span>`}function je(e,a){return`<a class="row row-link" href="#/entry/${encodeURIComponent(e.id)}">
    <span class="row-main"><span class="row-title">${m(Da(e,a))}${e.attachmentIds?.length?' <span class="chip">Photo</span>':""}</span>
    <span class="row-meta">${m(In(e,a))}</span></span>
    ${xn(e)}</a>`}async function Sa(e,a=[]){let t=await P();a[0]==="account"&&t.accountsById[a[1]]&&(Object.keys(_).forEach(l=>{_[l]=""}),_.accountId=a[1]),a[0]==="category"&&t.categoriesById[a[1]]&&(Object.keys(_).forEach(l=>{_[l]=""}),_.categoryId=a[1],/^\d{4}-\d{2}$/.test(a[2]||"")&&(_.from=`${a[2]}-01`,_.to=Qe(`${a[2]}-01`)));let n=Object.values(Ye).map(l=>({id:l.id,name:l.label})),i=()=>["from","to","accountId","categoryId","method","type"].filter(l=>_[l]).length;if(e.innerHTML=`
    <div class="page-title"><h1>Entries</h1></div>
    ${t.transactions.length?`
    <form id="filter-form" class="filters" role="search" onsubmit="return false">
      <input type="search" name="q" placeholder="Search description, party, amount\u2026" value="${m(_.q)}" aria-label="Search entries">
      <details ${i()?"open":""}>
        <summary>Filters <span id="filter-count">${i()?`(${i()})`:""}</span></summary>
        <div class="quick-ranges">
          <button type="button" class="chip-btn" data-range="today">Today</button>
          <button type="button" class="chip-btn" data-range="7">Last 7 days</button>
          <button type="button" class="chip-btn" data-range="month">This month</button>
        </div>
        <div class="field-row">
          <label class="field"><span class="field-label">From</span><input type="date" name="from" value="${_.from}"></label>
          <label class="field"><span class="field-label">To</span><input type="date" name="to" value="${_.to}"></label>
        </div>
        <label class="field"><span class="field-label">Account</span><select name="accountId">${ne(t.accounts,_.accountId,{blank:"All accounts"})}</select></label>
        <label class="field"><span class="field-label">Category</span><select name="categoryId">${ne(t.categories,_.categoryId,{blank:"All categories"})}</select></label>
        <div class="field-row">
          <label class="field"><span class="field-label">Method</span><select name="method">${ne(ge,_.method,{labelKey:"label",blank:"All"})}</select></label>
          <label class="field"><span class="field-label">Type</span><select name="type">${ne(n,_.type,{blank:"All"})}</select></label>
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
    </div>`}`,!t.transactions.length)return;let s=I("#filter-form",e),o=bt;function r(){let l=Ge(zt(t.transactions,_,t)),c=Le(l,"0000-01-01","9999-12-31");I("#summary",e).innerHTML=`
      <span>${l.length} entr${l.length===1?"y":"ies"}</span>
      <span><span class="in">+${y(c.moneyIn)}</span> &nbsp; <span class="out">\u2212${y(c.moneyOut)}</span></span>`;let p=i();if(I("#filter-count",e).textContent=p?`(${p})`:"",!l.length){I("#list",e).innerHTML='<div class="empty"><h2>Nothing matches</h2><p>Try a different search or clear the filters.</p></div>';return}let d="",u=null;for(let h of l.slice(0,o))h.date!==u&&(u&&(d+="</section>"),u=h.date,d+=`<h2 class="day-head">${h.date===T()?"Today":C(h.date)}</h2><section class="panel">`),d+=je(h,t);d+="</section>",l.length>o&&(d+=`<button type="button" class="btn btn-secondary btn-block" id="more">Show more (${l.length-o} left)</button>`),I("#list",e).innerHTML=d}s.addEventListener("input",l=>{l.target.name in _&&(_[l.target.name]=l.target.value,o=bt,r())}),e.addEventListener("click",l=>{l.target.id==="more"&&(o+=bt,r()),l.target.id==="clear-filters"&&(Object.keys(_).forEach(p=>{_[p]=""}),s.reset(),s.querySelectorAll("input,select").forEach(p=>{p.value=""}),r());let c=l.target.dataset?.range;if(c){let p=T();_.to=p,_.from=c==="today"?p:c==="7"?q(p,-6):`${p.slice(0,8)}01`,s.from.value=_.from,s.to.value=_.to,r()}}),r()}async function Aa(e,a){let t=await Ke(a[0]);if(!t){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let n=await P(),i=t.attachmentIds?.length?await Ze(t.id):[],s=ct(t.type),o=n.accountsById[t.accountId],r=n.accountsById[t.toAccountId],l=(p,d)=>d?`<div><dt>${p}</dt><dd>${m(d)}</dd></div>`:"",c=re(t.type)?`Moved ${y(t.amount)} from ${o?.name} to ${r?.name}. Not income or expense.`:`${te(t.type)?"Added to":"Taken from"} ${o?.name}.`;e.innerHTML=`
    <div class="detail-head">
      <p class="label">${m(s.label)}</p>
      <p class="figure ${re(t.type)?"":te(t.type)?"in":"out"}">${re(t.type)?"":te(t.type)?"+":"\u2212"}${y(t.amount)}</p>
      <p class="sub">${m(c)}</p>
    </div>
    <section class="panel"><div class="panel-body">
      <dl class="facts">
        ${l("Date",`${C(t.date)}${t.time?`, ${t.time}`:""}`)}
        ${l("Description",t.description)}
        ${re(t.type)?l("From",o?.name)+l("To",r?.name):l("Category",n.categoriesById[t.categoryId]?.name)+l("Account",o?.name)}
        ${l("Method",ka(t.paymentMethod))}
        ${l("UPI app",t.upiApp)}
        ${l(te(t.type)?"Received from":"Paid to",t.partyName)}
        ${l("Reference",t.reference)}
        ${l("Notes",t.notes)}
      </dl>
      ${t.invoiceId?`<p class="note" style="margin-top:10px">Payment for an invoice. <a href="#/invoice/${encodeURIComponent(t.invoiceId)}">Open invoice</a></p>`:""}
      ${t.commitmentDueId?'<p class="note" style="margin-top:10px">Payment for a commitment due. <a href="#/commitments">Open commitments</a></p>':""}
    </div></section>
    ${i.map(p=>`<figure class="receipt"><img src="${p.dataUrl}" alt="Receipt photo"></figure>`).join("")}
    <div class="actions">
      <a class="btn btn-block" href="#/edit/${encodeURIComponent(t.id)}">Edit</a>
      <button type="button" class="btn btn-secondary btn-block danger-text" id="delete">Delete entry</button>
    </div>
    <p class="note meta-note">Created ${new Date(t.createdAt).toLocaleString("en-IN")}${t.updatedAt!==t.createdAt?` \xB7 edited ${new Date(t.updatedAt).toLocaleString("en-IN")}`:""}</p>`,I("#delete",e).addEventListener("click",async()=>{await G({title:"Delete this entry?",message:`${y(t.amount)} \xB7 ${Da(t,n)}. Balances will be recalculated.${t.invoiceId?" The linked invoice will show this amount as due again.":""}${t.commitmentDueId?" The commitment due will show as unpaid again.":""} This can't be undone.`,confirmLabel:"Delete",danger:!0})&&(await wa(t.id),x("Entry deleted","success"),E("#/entries"))})}async function De(){let[e,a,t]=await Promise.all([O(g.invoices),O(g.transactions),O(g.clients)]),n=T(),i=e.map(s=>Ea(s,a,n));return i.sort((s,o)=>(o.date||"").localeCompare(s.date||"")||(o.number||"").localeCompare(s.number||"")),t.sort((s,o)=>s.name.localeCompare(o.name)),{invoices:i,transactions:a,clients:t}}function Ea(e,a,t=T()){let n=xe(e.id,a),i=a.filter(s=>s.invoiceId===e.id).sort((s,o)=>s.date.localeCompare(o.date));return{...e,paid:n,outstanding:Math.max(0,e.total-n),view:Gt(e,n,t),payments:i}}async function Ne(e){let a=await Y(g.invoices,e);return a?Ea(a,await O(g.transactions)):null}async function kn(e){let a=await O(g.clients),t=e.name.trim(),i={...a.find(s=>s.name.trim().toLowerCase()===t.toLowerCase())||{id:U("cli")},name:t,address:e.address||"",phone:e.phone||"",email:e.email||"",gstin:e.gstin||""};return await X(g.clients,i),i}async function Ta(e,{issue:a=!1}={}){let t=await H(),n=e.id?await Y(g.invoices,e.id):null,i=await O(g.transactions),s=n?xe(n.id,i):0,o=a||n&&n.status!=="draft",r=Xt(e,{forIssue:o,paid:s});if(n?.status==="cancelled"&&r.push("Cancelled invoices cannot be edited."),r.length)throw new S(r);let l=await kn(e.client),c=Ie(e.items,e.discount),p={...n||{},id:n?.id||e.id||U("inv"),type:"non-gst",status:n?.status||"draft",date:e.date,dueDate:e.dueDate||null,clientId:l.id,clientSnapshot:{name:l.name,address:l.address,phone:l.phone,email:l.email,gstin:l.gstin},items:e.items.map(d=>({description:d.description.trim(),qty:d.qty,rate:d.rate})),discount:c.discount,subtotal:c.subtotal,total:c.total,paymentTerms:(e.paymentTerms||"").trim(),notes:(e.notes||"").trim()};if(p.status==="draft"&&(p.businessSnapshot=t.business),a&&p.status==="draft"){for(let d=0;d<3;d++){let u=await O(g.invoices),h=Zt(p.date,t.financialYearStartMonth),b=Kt(u,h,t.invoicePrefix),v={...p,status:"issued",fy:h,number:b,fyNumber:`${h}|${b}`,issuedAt:new Date().toISOString(),businessSnapshot:t.business};try{return await X(g.invoices,v)}catch(A){if(A?.name!=="ConstraintError")throw A}}throw new S(["Could not assign an invoice number. Please try again."])}return X(g.invoices,p)}async function Ca(e){let a=await Ne(e);if(a){if(a.paid>0)throw new S(["This invoice has payments. Delete or move those payments first."]);await X(g.invoices,{...Dn(a),status:"cancelled",cancelledAt:new Date().toISOString()})}}async function La(e){let a=await Y(g.invoices,e);if(a){if(a.status!=="draft")throw new S(["Issued invoices cannot be deleted. Cancel it instead."]);await Q([g.invoices],({invoices:t})=>{t.delete(e)})}}function Dn(e){let{paid:a,outstanding:t,view:n,payments:i,...s}=e;return s}async function Ma(e,a={}){let t=await H();return $e({...a,business:{...t.business,...e}})}var Sn=62;async function Se(){let[e,a]=await Promise.all([O(g.budgets),O(g.expectedIncome)]);return{budgets:e,expected:a}}async function Na(e,{plan:a,limits:t}){let n={[se.income]:a.income,[se.expense]:a.expense,[se.savings]:a.savings,...t};if(Object.values(n).some(r=>r!=null&&(!Number.isInteger(r)||r<0||r>pe)))throw new S(["Check the amounts. Use numbers only, e.g. 5000."]);let s=ee(),o=(await O(g.budgets)).filter(r=>r.month===e);await Q([g.budgets],({budgets:r})=>{for(let[l,c]of Object.entries(n)){let p=pt(e,l),d=o.find(u=>u.id===p);if(!c){d&&r.delete(p);continue}r.put({id:p,month:e,categoryId:l,monthCategory:`${e}|${l}`,limit:c,createdAt:d?.createdAt||s,updatedAt:s})}})}async function Pa(e,a){let t=await O(g.budgets),n=t.filter(r=>r.month===e),i=new Set(t.filter(r=>r.month===a).map(r=>r.categoryId)),s=ee(),o=n.filter(r=>!i.has(r.categoryId));return await Q([g.budgets],({budgets:r})=>{for(let l of o)r.put({...l,id:pt(a,l.categoryId),month:a,monthCategory:`${a}|${l.categoryId}`,createdAt:s,updatedAt:s})}),o.length}async function Ba(e){let a=[];if((!Number.isInteger(e.amount)||e.amount<=0||e.amount>pe)&&a.push("Enter the expected amount, e.g. 30000."),e.date||a.push("Choose the expected date."),a.length)throw new S(a);let t=ee(),n={description:"",categoryId:"cat_other_income",receivedTransactionId:null,...e,id:e.id||U("exp"),createdAt:e.createdAt||t,updatedAt:t};return n.description=String(n.description).trim().slice(0,100),await Q([g.expectedIncome],({expectedIncome:i})=>{e.id?i.put(n):i.add(n)}),n}async function Oa(e){await Q([g.expectedIncome],({expectedIncome:a})=>a.delete(e))}function An(e,a,t){return{id:mt(e.id,a),commitmentId:e.id,dueDate:a,commitmentDate:`${e.id}|${a}`,amount:e.amount,status:"unpaid",transactionId:null,createdAt:t,updatedAt:t}}async function Pe(e=T()){let[a,t]=await Promise.all([O(g.commitments),O(g.commitmentDues)]),n=new Set(t.map(r=>r.id)),i=q(e,Sn),s=ee(),o=[];for(let r of a.filter(l=>l.active))for(let l of la(r,r.startDate,i))n.has(mt(r.id,l))||o.push(An(r,l,s));return o.length&&(await Q([g.commitmentDues],({commitmentDues:r})=>{for(let l of o)r.put(l)}),t.push(...o)),a.sort((r,l)=>Number(l.active)-Number(r.active)||r.name.localeCompare(l.name)),{commitments:a,dues:t,commitmentsById:Object.fromEntries(a.map(r=>[r.id,r]))}}async function Ra(e){let a={description:"",accountId:null,reminderDaysBefore:3,active:!0,...e};a.name=String(a.name||"").trim().slice(0,60),a.description=String(a.description||"").trim().slice(0,200),a.reminderDaysBefore=Number(a.reminderDaysBefore);let t=pa(a);if(t.length)throw new S(t);let n=!a.id;a.id=a.id||U("com");let i=n?null:await Y(g.commitments,a.id),s=ee(),o=T(),r={...a,dayOfMonth:Number(a.startDate.slice(8)),createdAt:i?.createdAt||s,updatedAt:s},l=i&&(i.amount!==r.amount||i.startDate!==r.startDate||i.frequency!==r.frequency||i.active!==r.active),c=[];if(l){let[p,d]=await Promise.all([O(g.commitmentDues),O(g.transactions)]);c=p.filter(u=>u.commitmentId===a.id&&!le(u.id,d)&&(u.dueDate>=o||!r.active||i.startDate!==r.startDate))}return await Q([g.commitments,g.commitmentDues],({commitments:p,commitmentDues:d})=>{n?p.add(r):p.put(r);for(let u of c)d.delete(u.id)}),r}async function _a(e){let[a,t]=await Promise.all([O(g.commitmentDues),O(g.transactions)]),n=a.filter(i=>i.commitmentId===e);if(n.some(i=>le(i.id,t)))throw new S(["This has payment history. Turn it off instead, so the history is kept."]);await Q([g.commitments,g.commitmentDues],({commitments:i,commitmentDues:s})=>{i.delete(e);for(let o of n)s.delete(o.id)})}async function yt(e,a){let t=await Y(g.commitmentDues,e);if(!t)throw new S(["This due no longer exists."]);let n=await O(g.transactions);if(le(e,n))throw new S(["This due is already paid."]);await Q([g.commitmentDues],({commitmentDues:i})=>i.put({...t,status:a?"skipped":"unpaid",updatedAt:ee()}))}var qa=e=>Y(g.commitmentDues,e);var Ha=e=>`<span class="chip chip-${e}">${da[e]}</span>`;async function Je(e=T()){let[a,t,n]=await Promise.all([P(),Pe(e),H()]),i=t.dues.filter(c=>t.commitmentsById[c.commitmentId]).map(c=>{let p=t.commitmentsById[c.commitmentId];return{...c,name:p.name,commitment:p,state:ft(c,a.transactions,e,p.reminderDaysBefore??3)}}).sort((c,p)=>c.dueDate.localeCompare(p.dueDate)),s=ue(a.accounts,a.transactions),o=fe(a.accounts.filter(c=>c.active||s[c.id]!==0),s).total,r=ma(e,n?.safeToSpendPeriod),l=fa({available:o,dues:i.filter(c=>c.commitment.active||le(c.id,a.transactions)),transactions:a.transactions,today:e,end:r});return{L:a,C:t,settings:n,dues:i,sts:l,today:e}}var Xe=(e,{pay:a=!0}={})=>`
  <div class="row due-row">
    <span class="row-main"><span class="row-title">${m(e.name)} ${Ha(e.state)}</span>
      <span class="row-meta">${C(e.dueDate)} \xB7 ${y(e.amount)}</span></span>
    ${a&&["overdue","due","upcoming"].includes(e.state)?`<a class="btn btn-secondary btn-sm" href="#/pay-due/${encodeURIComponent(e.id)}">Pay</a>`:""}
  </div>`;async function Ua(e){let a=await Je(),{C:t,dues:n,sts:i,today:s,L:o}=a,r=n.filter(u=>u.commitment.active&&["overdue","due","upcoming"].includes(u.state)),l=r.filter(u=>u.state!=="upcoming"),c=r.filter(u=>u.state==="upcoming"&&u.dueDate<=q(s,30)),d=(await Se()).expected.filter(u=>u.date>=s&&u.date<=q(s,30)).sort((u,h)=>u.date.localeCompare(h.date));e.innerHTML=`
    <div class="page-title"><h1>Commitments</h1><p>EMIs, rent, bills. Unpaid ones are not expenses yet.</p></div>
    <a class="panel safe-card" href="#/safe">
      <span><span class="label">Safe to spend until ${C(i.end)}</span><span class="num ${i.safe<0?"out":""}">${y(i.safe)}</span></span>
      <span class="label">See how</span></a>
    <a class="btn btn-block" href="#/commitment/new">Add commitment</a>

    <h2 class="section-title">Due now</h2>
    ${l.length?`<section class="panel">${l.map(u=>Xe(u)).join("")}</section>`:'<p class="note">Nothing due in the next few days.</p>'}
    <h2 class="section-title">Next 30 days</h2>
    ${c.length?`<section class="panel">${c.map(u=>Xe(u)).join("")}</section>`:'<p class="note">Nothing else in the next 30 days.</p>'}
    ${d.length?`<h2 class="section-title">Expected income (next 30 days)</h2><section class="panel">${d.map(u=>`
      <div class="row"><span class="row-main"><span class="row-title">${m(u.description||o.categoriesById[u.categoryId]?.name||"Expected")}</span>
      <span class="row-meta">${C(u.date)} \xB7 expected, not received</span></span><span class="row-value num">${y(u.amount)}</span></div>`).join("")}</section>`:""}

    <h2 class="section-title">All commitments</h2>
    ${t.commitments.length?`<section class="panel">${t.commitments.map(u=>`
      <a class="row row-link" href="#/commitment/${encodeURIComponent(u.id)}">
        <span class="row-main"><span class="row-title">${m(u.name)}${u.active?"":' <span class="chip chip-skipped">Off</span>'}</span>
        <span class="row-meta">${m(ra(u.type))} \xB7 ${m(ca(u.frequency))}</span></span>
        <span class="row-value num">${y(u.amount)}</span></a>`).join("")}</section>`:'<div class="empty"><p>Add your EMIs, rent and bills to see what is coming and how much is safe to spend.</p></div>'}
    <p class="note">Reminders show inside the app (on Home). For phone alerts, open a commitment and tap "Add to calendar".</p>`}async function ja(e,a){let t=a[0]==="new",[n,i]=await Promise.all([P(),Pe()]),s=t?{type:"personal_loan",frequency:"monthly",reminderDaysBefore:3,active:!0,startDate:T()}:i.commitmentsById[a[0]];if(!s){e.innerHTML='<div class="empty"><h2>Not found</h2><p><a href="#/commitments">Back</a></p></div>';return}let o=T(),r=t?[]:i.dues.filter(p=>p.commitmentId===s.id).map(p=>({...p,name:C(p.dueDate),state:ft(p,n.transactions,o,s.reminderDaysBefore)})).filter(p=>p.dueDate<=q(o,31)).sort((p,d)=>d.dueDate.localeCompare(p.dueDate)).slice(0,24),l=n.accounts.filter(p=>p.active);e.innerHTML=`
    <div class="page-title"><h1>${t?"Add commitment":`Edit ${m(s.name)}`}</h1></div>
    <form id="com-form" class="form" novalidate>
      <label class="field"><span class="field-label">Name</span><input name="name" maxlength="60" value="${m(s.name||"")}" placeholder="e.g. Car loan EMI" required></label>
      <label class="field"><span class="field-label">Type</span><select name="type">${ne(He.map(p=>({id:p.id,name:p.label})),s.type)}</select></label>
      ${j({name:"amount",value:s.amount??null,label:"Amount each time"})}
      <label class="field"><span class="field-label">${t?"Next due date":"First due date"}</span><input type="date" name="startDate" value="${s.startDate}" required></label>
      <label class="field"><span class="field-label">Repeats</span><select name="frequency">${ne(Ue.map(p=>({id:p.id,name:p.label})),s.frequency)}</select></label>
      <label class="field"><span class="field-label">Usually paid from (optional)</span><select name="accountId">${ne(l,s.accountId,{blank:"Choose when paying"})}</select></label>
      <label class="field"><span class="field-label">Remind me (days before)</span><input name="reminderDaysBefore" inputmode="numeric" value="${s.reminderDaysBefore??3}"></label>
      <label class="field"><span class="field-label">Notes (optional)</span><input name="description" maxlength="200" value="${m(s.description||"")}"></label>
      ${t?"":`<label class="check"><input type="checkbox" name="active" ${s.active?"checked":""}> <span>Active (turn off when the loan is closed)</span></label>`}
      <button class="btn btn-block btn-save" type="submit">${t?"Save commitment":"Save changes"}</button>
    </form>
    ${t?"":`
    <div class="actions">
      <button class="btn btn-secondary btn-block" id="ics">Add to calendar</button>
      <button class="btn btn-secondary btn-block danger-text" id="del">Delete</button>
    </div>
    <h2 class="section-title">Payment history</h2>
    ${r.length?`<section class="panel">${r.map(p=>{let d=le(p.id,n.transactions);return`<div class="row"><span class="row-main"><span class="row-title">${C(p.dueDate)} ${Ha(p.state)}</span>
        <span class="row-meta">${y(p.amount)}${d?` \xB7 paid ${C(d.date)} from ${m(n.accountsById[d.accountId]?.name||"")}`:""}</span></span>
        ${d?`<a class="btn btn-secondary btn-sm" href="#/entry/${encodeURIComponent(d.id)}">Entry</a>`:p.state==="skipped"?`<button class="btn btn-secondary btn-sm" data-unskip="${m(p.id)}">Undo skip</button>`:`<a class="btn btn-secondary btn-sm" href="#/pay-due/${encodeURIComponent(p.id)}">Pay</a>`}</div>`}).join("")}</section>`:'<p class="note">No dues yet.</p>'}`}`;let c=I("#com-form",e);c.addEventListener("submit",p=>{p.preventDefault(),z(c.querySelector('[type="submit"]'),async()=>{let d=V(c.amount.value.trim());try{await Ra({...t?{}:s,name:c.name.value,type:c.type.value,amount:d??NaN,startDate:c.startDate.value,frequency:c.frequency.value,accountId:c.accountId.value||null,reminderDaysBefore:Number(c.reminderDaysBefore.value),description:c.description.value,active:t?!0:c.active.checked}),x(t?"Commitment added":"Changes saved","success"),E("#/commitments")}catch(u){B(c,u instanceof S?u.errors:[u.message])}})}),!t&&(I("#ics",e).addEventListener("click",()=>{let p=new Blob([ha(s,y(s.amount))],{type:"text/calendar"}),d=document.createElement("a");d.href=URL.createObjectURL(p),d.download=`${s.name.replace(/[^\w ]+/g,"").trim()||"commitment"}.ics`,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),4e3),x("Calendar file downloaded. Open it to add reminders.","success")}),I("#del",e).addEventListener("click",async()=>{if(await G({title:`Delete ${s.name}?`,message:"Its upcoming dues are removed. Entries are not changed.",confirmLabel:"Delete",danger:!0}))try{await _a(s.id),x("Deleted","success"),E("#/commitments")}catch(p){x(p.message,"error")}}),e.addEventListener("click",async p=>{let d=p.target.dataset?.unskip;d&&(await yt(d,!1),x("Skip undone","success"),E(`#/commitment/${s.id}`))}))}async function Fa(e,a){let t=await qa(a[0]),[n,i]=await Promise.all([P(),Pe()]),s=t&&i.commitmentsById[t.commitmentId];if(!t||!s){e.innerHTML='<div class="empty"><h2>Not found</h2><p><a href="#/commitments">Back</a></p></div>';return}if(le(t.id,n.transactions)){x("This due is already paid","info"),E(`#/commitment/${s.id}`);return}let o=n.accounts.filter(b=>b.active),r={accountId:(o.some(b=>b.id===s.accountId)?s.accountId:null)||o.find(b=>b.type==="bank")?.id||o[0]?.id,method:""},l=U("txn"),c=He.find(b=>b.id===s.type)?.categoryId||"cat_other_expense",p=n.transactions.filter(b=>Te(b.type)&&!b.commitmentDueId&&Math.abs(new Date(b.date)-new Date(t.dueDate))<=20*864e5).sort((b,v)=>v.date.localeCompare(b.date)).slice(0,10),d=t.status==="skipped";if(e.innerHTML=`
    <div class="page-title"><h1>Pay ${m(s.name)}</h1><p>Due ${C(t.dueDate)} \xB7 ${y(t.amount)}</p></div>
    ${d?'<p class="note">This due was skipped. Undo the skip from the commitment page to pay it.</p>':`
    <form id="pay-form" class="form is-out" novalidate>
      ${j({name:"amount",value:t.amount,label:"Amount paid",big:!0})}
      <div id="acc"></div>
      <label class="field"><span class="field-label">Category</span><select name="categoryId">${ne(n.categories.filter(b=>b.kind==="expense"||b.kind==="repayment"),c)}</select></label>
      <label class="field"><span class="field-label">Date paid</span><input type="date" name="date" value="${T()}" max="${T()}" required></label>
      <label class="field"><span class="field-label">Reference (optional)</span><input name="reference" maxlength="60"></label>
      <button class="btn btn-block btn-save" type="submit">Save payment</button>
    </form>
    <button class="btn btn-secondary btn-block" id="skip" style="margin-top:10px">Skip this due (not paying)</button>
    ${p.length?`
    <h2 class="section-title">Already entered this payment?</h2>
    <p class="note">Link the existing entry instead. This avoids counting it twice.</p>
    <section class="panel">${p.map(b=>`
      <div class="row"><span class="row-main"><span class="row-title">${y(b.amount)} \xB7 ${C(b.date)}</span>
        <span class="row-meta">${m(b.description||n.categoriesById[b.categoryId]?.name||"")} \xB7 ${m(n.accountsById[b.accountId]?.name||"")}</span></span>
        <button type="button" class="btn btn-secondary" data-link="${m(b.id)}">Link</button></div>`).join("")}</section>`:""}`}`,d)return;let u=I("#pay-form",e),h=()=>{let b=me(n.accountsById[r.accountId]);b.some(v=>v.id===r.method)||(r.method=n.accountsById[r.accountId]?.type==="cash"?"cash":"upi"),I("#acc",e).innerHTML=`
      <fieldset class="field"><legend class="field-label">Paid from</legend><div class="chips">
        ${o.map(v=>`<label class="chip-radio"><input type="radio" name="accountId" value="${m(v.id)}" ${v.id===r.accountId?"checked":""}><span>${m(v.name)}</span></label>`).join("")}
      </div></fieldset>
      <fieldset class="field"><legend class="field-label">Payment method</legend><div class="chips">
        ${b.map(v=>`<label class="chip-radio"><input type="radio" name="method" value="${v.id}" ${v.id===r.method?"checked":""}><span>${v.label}</span></label>`).join("")}
      </div></fieldset>`};u.addEventListener("change",b=>{b.target.name==="accountId"&&(r.accountId=b.target.value,h()),b.target.name==="method"&&(r.method=b.target.value)}),u.addEventListener("submit",b=>{b.preventDefault(),z(u.querySelector('[type="submit"]'),async()=>{let v=V(u.amount.value.trim());if(!v)return B(u,["Enter the amount paid, e.g. 12500."]);try{await he({id:l,type:Ce("out",n.accountsById[r.accountId]),amount:v,accountId:r.accountId,categoryId:u.categoryId.value,paymentMethod:r.method,date:u.date.value,time:"",description:`${s.name} (${C(t.dueDate)})`,reference:u.reference.value,commitmentDueId:t.id},{isNew:!0}),x("Payment saved","success"),E("#/commitments")}catch(A){B(u,A instanceof S?A.errors:[A.message])}})}),I("#skip",e).addEventListener("click",async()=>{await G({title:"Skip this due?",message:"Use this if this month is not being paid (e.g. moratorium). It is removed from Safe-to-Spend.",confirmLabel:"Skip"})&&(await yt(t.id,!0),x("Skipped","success"),E("#/commitments"))}),e.addEventListener("click",async b=>{let v=b.target.dataset?.link;if(!v)return;let A=n.transactions.find($=>$.id===v);b.target.disabled=!0;try{await he({...A,commitmentDueId:t.id}),x("Linked. Due marked paid.","success"),E("#/commitments")}catch($){b.target.disabled=!1,x($.message,"error")}}),h()}async function za(e){let{sts:a}=await Je();e.innerHTML=`
    <div class="page-title"><h1>Safe to spend</h1><p>Until ${C(a.end)}</p></div>
    <div class="detail-head"><p class="figure ${a.safe<0?"out":""}">${y(a.safe)}</p></div>
    <section class="panel"><div class="panel-body"><dl class="facts">
      <div><dt>Money you have now (cash + banks)</dt><dd class="num">${y(a.available)}</dd></div>
      ${a.items.map(t=>`<div><dt>\u2212 ${m(t.name)} \xB7 ${C(t.dueDate)}${t.state==="overdue"?" (overdue)":""}</dt><dd class="num out">\u2212${y(t.amount)}</dd></div>`).join("")}
      <div class="facts-total"><dt>Safe to spend</dt><dd class="num">${y(a.safe)}</dd></div>
    </dl></div></section>
    <p class="note">This is an estimate, not a guarantee. It subtracts unpaid EMIs and bills due until ${C(a.end)}. Paid or skipped dues are not subtracted, and budgets are plans, so they are not subtracted either. Money owed to you by invoices is not added.</p>
    <p class="note">Change the period (month end or next 30 days) in <a href="#/settings">Settings</a>.</p>`}var gt=e=>na(e)?e:ce(T()),En=(e,a)=>`<div class="bar bar-${a}" role="progressbar" aria-valuenow="${Math.min(e,100)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${Math.min(e,100)}%"></span></div>`;async function Va(e,a){let t=gt(a[0]),[n,i]=await Promise.all([P(),Se()]),s=i.budgets.filter(h=>h.month===t),o=ia(s,n.transactions,n.categoriesById,t),r=ut(s,n.transactions,n.categoriesById,t),l=i.expected.filter(h=>ce(h.date)===t).sort((h,b)=>h.date.localeCompare(b.date)),c=l.reduce((h,b)=>h+b.amount,0),p=i.budgets.some(h=>h.month===ke(t,-1)),d=ce(T()),u=(h,b,v)=>{let A=b.actual-b.planned;return`<div class="plan-line"><span class="row-title">${h}</span>
      <span class="num">${y(b.actual)}</span>
      <span class="row-meta">${b.planned?`Planned ${y(b.planned)} \xB7 ${A===0?"on plan":`${y(Math.abs(A))} ${A>0===v?"better":"short"}`}`:"Not planned"}</span></div>`};e.innerHTML=`
    <div class="page-title"><h1>Monthly plan</h1><p>${qe(t)}</p></div>
    <div class="date-nav">
      <a class="btn btn-secondary" href="#/plan/${ke(t,-1)}" aria-label="Previous month">\u2039</a>
      <span class="month-name">${qe(t)}</span>
      ${t<ke(d,12)?`<a class="btn btn-secondary" href="#/plan/${ke(t,1)}" aria-label="Next month">\u203A</a>`:"<span></span>"}
    </div>

    <section class="panel"><div class="panel-body">
      ${u("Income received",o.income,!0)}
      ${u("Spent",{...o.expense},!1)}
      ${u("Saved",o.savings,!0)}
      <p class="note">Actual figures come from your entries. Plans never change your balances.</p>
    </div></section>
    <a class="btn btn-block" href="#/plan-edit/${t}">${s.length?"Edit plan and budgets":"Set plan and budgets"}</a>
    ${!s.length&&p?`<button class="btn btn-secondary btn-block" id="copy" style="margin-top:10px">Copy budgets from ${qe(ke(t,-1))}</button>`:""}

    <h2 class="section-title">Category budgets</h2>
    ${r.length?`<section class="panel">${r.map(h=>`
      <a class="row row-link budget-row" href="#/entries/category/${encodeURIComponent(h.categoryId)}/${t}">
        <span class="row-main"><span class="row-title">${m(h.name)}</span>
          <span class="row-meta">${y(h.spent)} of ${y(h.limit)} \xB7 ${h.pct}%${h.level!=="ok"?` \xB7 <b class="lvl-${h.level}">${h.label}</b>`:""}</span>
          ${En(h.pct,h.level)}</span></a>`).join("")}</section>`:'<p class="note">No budgets for this month yet. Tap "Set plan and budgets".</p>'}

    <h2 class="section-title">Expected income</h2>
    <section class="panel">
      ${l.map(h=>`<div class="row"><span class="row-main"><span class="row-title">${m(h.description||n.categoriesById[h.categoryId]?.name||"Expected")}</span>
        <span class="row-meta">${C(h.date)} \xB7 ${m(n.categoriesById[h.categoryId]?.name||"")}</span></span>
        <span class="row-value num">${y(h.amount)}</span>
        <button type="button" class="link-btn danger-text" data-del-exp="${m(h.id)}" aria-label="Remove">Remove</button></div>`).join("")}
      <div class="panel-body"><dl class="facts">
        <div><dt>Expected</dt><dd class="num">${y(c)}</dd></div>
        <div><dt>Actually received (income entries)</dt><dd class="num in">${y(o.income.actual)}</dd></div>
      </dl><p class="note">Expected income is a reminder only. It is not added to your balance.</p></div>
    </section>
    <a class="btn btn-secondary btn-block" href="#/expected/${t}">Add expected income</a>`,I("#copy",e)?.addEventListener("click",async()=>{let h=await Pa(ke(t,-1),t);x(`${h} budgets copied`,"success"),E(`#/plan/${t}`)}),e.addEventListener("click",async h=>{let b=h.target.dataset?.delExp;b&&await G({title:"Remove expected income?",message:"Only the reminder is removed. No entries change.",confirmLabel:"Remove",danger:!0})&&(await Oa(b),x("Removed","success"),E(`#/plan/${t}`))})}async function Ya(e,a){let t=gt(a[0]),[n,i]=await Promise.all([P(),Se()]),s=l=>i.budgets.find(c=>c.month===t&&c.categoryId===l)?.limit??null,o=n.categories.filter(l=>l.kind==="expense"&&(l.active!==!1||s(l.id)));e.innerHTML=`
    <div class="page-title"><h1>Plan for ${qe(t)}</h1><p>Leave a box empty if you don't want to plan it.</p></div>
    <form id="plan-form" class="form" novalidate>
      <h2 class="section-title">Month totals</h2>
      ${j({name:"p_income",value:s(se.income),label:"Expected income",required:!1,placeholder:""})}
      ${j({name:"p_expense",value:s(se.expense),label:"Expected expenses",required:!1,placeholder:""})}
      ${j({name:"p_savings",value:s(se.savings),label:"Savings goal",required:!1,placeholder:""})}
      <h2 class="section-title">Category limits</h2>
      <p class="note">You get a warning at 75%, 90% and 100% of each limit.</p>
      ${o.map(l=>j({name:`c_${l.id}`,value:s(l.id),label:l.name,required:!1,placeholder:""})).join("")}
      <button class="btn btn-block btn-save" type="submit">Save plan</button>
    </form>`;let r=I("#plan-form",e);r.addEventListener("submit",l=>{l.preventDefault(),z(r.querySelector('[type="submit"]'),async()=>{let c=u=>{let h=r[u].value.trim();if(!h)return 0;let b=V(h);return b===null?NaN:b},p={income:c("p_income"),expense:c("p_expense"),savings:c("p_savings")},d=Object.fromEntries(o.map(u=>[u.id,c(`c_${u.id}`)]));if([...Object.values(p),...Object.values(d)].some(Number.isNaN))return B(r,["Check the amounts. Use numbers only, e.g. 5000."]);try{await Na(t,{plan:p,limits:d}),x("Plan saved","success"),E(`#/plan/${t}`)}catch(u){B(r,u instanceof S?u.errors:[u.message])}})})}async function Qa(e,a){let t=gt(a[0]),n=await P(),i=T(),s=ce(i)===t?i:`${t}-01`;e.innerHTML=`
    <div class="page-title"><h1>Expected income</h1><p>A reminder of money you expect. It does not change balances.</p></div>
    <form id="exp-form" class="form is-in" novalidate>
      ${j({name:"amount",label:"Amount expected",big:!0})}
      <label class="field"><span class="field-label">Type</span><select name="categoryId">${ne(n.categories.filter(r=>r.kind==="income"&&r.active!==!1),"cat_salary")}</select></label>
      <label class="field"><span class="field-label">Expected on</span><input type="date" name="date" value="${s}" required></label>
      <label class="field"><span class="field-label">Description (optional)</span><input name="description" maxlength="100" placeholder="e.g. December salary"></label>
      <button class="btn btn-block btn-save" type="submit">Save</button>
    </form>`;let o=I("#exp-form",e);o.addEventListener("submit",r=>{r.preventDefault(),z(o.querySelector('[type="submit"]'),async()=>{try{let l=await Ba({amount:V(o.amount.value.trim()),categoryId:o.categoryId.value,date:o.date.value,description:o.description.value});x("Expected income saved","success"),E(`#/plan/${ce(l.date)}`)}catch(l){B(o,l instanceof S?l.errors:[l.message])}})})}function Wa(e,a,t){return ut(e,a.transactions,a.categoriesById,t).filter(n=>["approaching","caution","exceeded"].includes(n.level))}async function Ga(e){let a=await H(),t=await P(),n=T(),i=ue(t.accounts,t.transactions,n),s=fe(t.accounts,i),o=Le(t.transactions,n,n),r=Ge(t.transactions.filter(f=>f.date<=n)).slice(0,5),l=t.accounts.filter(f=>f.active||i[f.id]!==0),c=l.filter(f=>f.type==="bank"),p=!!a?.setupComplete,{invoices:d}=await De(),u=d.filter(f=>["unpaid","partial","overdue"].includes(f.view)),h=u.reduce((f,D)=>f+D.outstanding,0),b=u.filter(f=>f.view==="overdue"),v=p?await Je(n):null,A=v?v.dues.filter(f=>f.commitment.active&&["overdue","due"].includes(f.state)):[],$=p?Wa((await Se()).budgets,t,ce(n)):[];e.innerHTML=`
    <section class="balance-head" aria-label="Total available balance">
      <p class="label">Total available</p>
      <p class="figure ${s.total<0?"out":""}">${y(s.total)}</p>
      <div class="beam"></div>
      <p class="sub">${p?`Cash ${y(s.cash)} \xB7 Bank ${y(s.bank)}`:"No accounts yet"}</p>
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
      <div class="panel-head"><h2>Accounts</h2><a href="#/accounts">Edit balances</a></div>
      ${l.map(f=>`
        <a class="row row-link" href="#/entries/account/${encodeURIComponent(f.id)}">
          <span class="row-title">${m(f.name)}</span>
          <span class="row-value ${i[f.id]<0?"out":""}">${y(i[f.id])}</span>
        </a>`).join("")}
      ${c.length>1?`<div class="row row-total"><span class="row-title">Total bank</span><span class="row-value">${y(s.bank)}</span></div>`:""}
    </section>

    <section class="today" aria-label="Today">
      <div><span class="label">Received today</span><span class="num in">${y(o.moneyIn)}</span></div>
      <div><span class="label">Paid today</span><span class="num out">${y(o.moneyOut)}</span></div>
    </section>

    ${v?`
    <a class="panel safe-card" href="#/safe">
      <span><span class="label">Safe to spend until ${m(C(v.sts.end))}</span>
      <span class="num ${v.sts.safe<0?"out":""}">${y(v.sts.safe)}</span></span>
      <span class="label">${v.sts.items.length?`After ${v.sts.items.length} due${v.sts.items.length>1?"s":""}`:"No dues"}</span>
    </a>`:""}

    ${A.length?`
    <section class="panel reminders">
      <div class="panel-head"><h2>Payments due</h2><a href="#/commitments">All</a></div>
      ${A.map(f=>Xe(f)).join("")}
    </section>`:""}

    ${$.length?`
    <section class="panel">
      <div class="panel-head"><h2>Budget warnings</h2><a href="#/plan">Plan</a></div>
      ${$.map(f=>`<a class="row row-link" href="#/plan"><span class="row-main"><span class="row-title">${m(f.name)}</span>
        <span class="row-meta"><b class="lvl-${f.level}">${f.label}</b> \xB7 ${y(f.spent)} of ${y(f.limit)} (${f.pct}%)</span></span></a>`).join("")}
    </section>`:""}

    ${u.length?`
    <a class="panel receivable" href="#/invoices">
      <span><span class="label">To receive from ${u.length} invoice${u.length>1?"s":""}</span>
      <span class="num">${y(h)}</span></span>
      <span class="label ${b.length?"out":""}">${b.length?`${b.length} overdue`:"None overdue"}</span>
    </a>
    <p class="note receivable-note">Not included in your available balance until received.</p>`:""}

    <nav class="tools" aria-label="Daily tools">
      <a class="row row-link" href="#/closing"><span class="row-main"><span class="row-title">Daily cash closing</span><span class="row-meta">Count your cash and check it matches</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
      <a class="row row-link" href="#/position"><span class="row-main"><span class="row-title">Financial position</span><span class="row-meta">All balances on any date</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
      <a class="row row-link" href="#/plan"><span class="row-main"><span class="row-title">Monthly plan</span><span class="row-meta">Budgets, planned vs actual</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
      <a class="row row-link" href="#/commitments"><span class="row-main"><span class="row-title">Commitments</span><span class="row-meta">EMIs, rent, bills and dues</span></span><span class="chev" aria-hidden="true">\u203A</span></a>
    </nav>

    <section class="panel">
      <div class="panel-head"><h2>Recent entries</h2>${r.length?'<a href="#/entries">See all</a>':""}</div>
      ${r.length?r.map(f=>je(f,t)).join(""):`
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

    <p class="brand-credit">${m(K.brand)}<span class="tagline">${m(K.tagline)}</span></p>
  `}var et=[{id:"system",label:"Automatic"},{id:"light",label:"Light"},{id:"dark",label:"Dark"}];function Ka(){try{return localStorage.getItem("mizan.theme")||"system"}catch{return"system"}}function tt(e){let a=et.some(i=>i.id===e)?e:"system",t=document.documentElement;a==="system"?t.removeAttribute("data-theme"):t.setAttribute("data-theme",a);try{localStorage.setItem("mizan.theme",a)}catch{}let n=a==="dark"||a==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;return document.querySelector('meta[name="theme-color"]')?.setAttribute("content",n?"#16191B":"#F6F7F5"),a}function Tn(){return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0}async function Cn(){let e={persisted:null,usedMB:null,quotaMB:null};if(navigator.storage?.persisted&&(e.persisted=await navigator.storage.persisted().catch(()=>null)),navigator.storage?.estimate){let a=await navigator.storage.estimate().catch(()=>null);a&&(e.usedMB=(a.usage/1048576).toFixed(2),e.quotaMB=Math.round(a.quota/1048576))}return e}async function Za(e){let[a,t,n]=await Promise.all([H(),Cn(),Rt(g.categories)]),i=!!navigator.serviceWorker?.controller,s=t.persisted===!0?"Protected":t.persisted===!1?"Not protected \u2014 keep backups":"Unknown on this browser";e.innerHTML=`
    <div class="page-title"><h1>Settings</h1></div>

    <section class="panel">
      <a class="row row-link" href="#/accounts"><span class="row-title">Accounts</span><span class="row-meta">Cash and banks, opening balances</span></a>
      <a class="row row-link" href="#/closing"><span class="row-title">Daily cash closing</span><span class="row-meta">Count cash, see differences</span></a>
      <a class="row row-link" href="#/position"><span class="row-title">Financial position</span><span class="row-meta">Balances on any date</span></a>
      <a class="row row-link" href="#/plan"><span class="row-title">Monthly plan</span><span class="row-meta">Budgets and expected income</span></a>
      <a class="row row-link" href="#/commitments"><span class="row-title">Commitments</span><span class="row-meta">EMIs, rent, bills</span></a>
      <a class="row row-link" href="#/business"><span class="row-title">Invoice settings</span><span class="row-meta">Name, logo, bank, UPI</span></a>
      <a class="row row-link" href="#/categories"><span class="row-title">Categories</span><span class="row-meta">Add, rename, hide</span></a>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>Appearance</h2></div>
      <div class="panel-body">
        <div class="segmented" role="radiogroup" aria-label="Theme">
          ${et.map(o=>`<label class="seg"><input type="radio" name="theme" value="${o.id}" ${(a?.theme||"system")===o.id?"checked":""}><span>${o.label}</span></label>`).join("")}
        </div>
        <p class="note" style="margin-top:8px">Automatic follows your phone's light or dark setting.</p>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>Safe to spend</h2></div>
      <div class="panel-body">
        <div class="segmented" role="radiogroup" aria-label="Safe to spend period">
          ${[["month-end","Until month end"],["next-30-days","Next 30 days"]].map(([o,r])=>`<label class="seg"><input type="radio" name="stsPeriod" value="${o}" ${(a?.safeToSpendPeriod||"month-end")===o?"checked":""}><span>${r}</span></label>`).join("")}
        </div>
        <p class="note" style="margin-top:8px">Which unpaid dues are subtracted from your money.</p>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>This device</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>Installed on home screen</dt><dd>${Tn()?"Yes":"No"}</dd></div>
          <div><dt>Works offline</dt><dd>${i?"Yes":"After next reopen"}</dd></div>
          <div><dt>Storage</dt><dd>${m(s)}</dd></div>
          <div><dt>Space used</dt><dd>${t.usedMB!==null?`${t.usedMB} MB`:"\u2014"}</dd></div>
          <div><dt>Categories ready</dt><dd>${n}</dd></div>
        </dl>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head"><h2>About</h2></div>
      <div class="panel-body">
        <dl class="facts">
          <div><dt>App</dt><dd>${m(K.name)} ${m(K.version)}</dd></div>
          <div><dt>Database version</dt><dd>${Ve}</dd></div>
          <div><dt>Financial year starts</dt><dd>${a?.financialYearStartMonth===4?"April":a?.financialYearStartMonth}</dd></div>
        </dl>
      </div>
    </section>

    <p class="note">PIN lock and backups will appear here as each phase is completed.</p>
    <p class="brand-credit">${m(K.name)} ${m(K.brand)}<span class="tagline">${m(K.tagline)}</span></p>
  `,e.addEventListener("change",async o=>{if(o.target.name==="stsPeriod"){await $e({safeToSpendPeriod:o.target.value}),x("Safe to spend period saved","success");return}o.target.name==="theme"&&(tt(o.target.value),await $e({theme:o.target.value}),x(`Theme: ${et.find(r=>r.id===o.target.value).label}`,"success"))})}var Ln=["SBI","Federal Bank","HDFC Bank","ICICI Bank","Axis Bank","Canara Bank","South Indian Bank","Kotak Bank"];async function vt(e,a,{next:t}={}){if((await H())?.setupComplete){E("#/accounts");return}let i=T();e.innerHTML=`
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
        ${j({name:"cash",label:"Cash you have now",required:!1,placeholder:"0"})}
      </section>

      <section class="form-section">
        <h2>Bank accounts</h2>
        <p class="note">Add each bank you use. No account number is needed.</p>
        <div id="bank-rows"></div>
        <div class="suggest" aria-label="Quick add a bank">
          ${Ln.map(l=>`<button type="button" class="chip-btn" data-bank="${m(l)}">+ ${m(l)}</button>`).join("")}
        </div>
        <button type="button" class="btn btn-secondary btn-block" id="add-bank">Add another bank</button>
      </section>

      <button class="btn btn-block" type="submit">Save and start</button>
    </form>`;let s=I("#bank-rows",e),o=(l="")=>{let c=document.createElement("div");c.className="bank-row",c.innerHTML=`
      <label class="field"><span class="field-label">Bank name</span>
        <input name="bankName" type="text" maxlength="40" autocomplete="off" placeholder="e.g. SBI" value="${m(l)}"></label>
      ${j({name:"bankBalance",label:"Balance now",required:!1,placeholder:"0"})}
      <button type="button" class="icon-text-btn" data-remove aria-label="Remove this bank">Remove</button>`,s.appendChild(c),l?c.querySelector('[name="bankBalance"]').focus():c.querySelector("input").focus()};s.children.length||o(),e.addEventListener("click",l=>{let c=l.target.closest("[data-bank]");if(c){let p=[...s.querySelectorAll('[name="bankName"]')].find(d=>!d.value.trim());p?(p.value=c.dataset.bank,p.closest(".bank-row").querySelector('[name="bankBalance"]').focus()):o(c.dataset.bank),c.remove()}l.target.closest("#add-bank")&&o(),l.target.closest("[data-remove]")&&l.target.closest(".bank-row").remove()});let r=I("#setup-form",e);r.addEventListener("submit",l=>{l.preventDefault(),z(r.querySelector('[type="submit"]'),async()=>{let c=[],p=r.openingDate.value,d=r.cash.value.trim(),u=d===""?0:V(d);u===null&&c.push("Cash amount: use numbers only, like 2500 or 2500.50.");let h=[];for(let b of s.querySelectorAll(".bank-row")){let v=b.querySelector('[name="bankName"]').value.trim(),A=b.querySelector('[name="bankBalance"]').value.trim();if(!v&&!A)continue;let $=A===""?0:V(A);v||c.push("Every bank needs a name."),$===null&&c.push(`${v||"Bank"} balance: use numbers only.`),h.push({name:v,openingBalance:$??0,openingDate:p})}if(c.length)return B(r,c);try{await ya({cash:{openingBalance:u,openingDate:p},banks:h}),x("Accounts saved","success"),E(t||"#/home")}catch(b){B(r,b instanceof S?b.errors:[b.message])}})})}async function Xa(e){if(!(await H())?.setupComplete){E("#/setup");return}let{accounts:t,transactions:n}=await P(),i=ue(t,n,T()),s=fe(t,i),o=t.filter(c=>c.active),r=t.filter(c=>!c.active),l=c=>`
    <a class="row row-link" href="#/account/${encodeURIComponent(c.id)}">
      <span class="row-main">
        <span class="row-title">${m(c.name)}</span>
        <span class="row-meta">Opening ${y(c.openingBalance)} on ${C(c.openingDate)} \xB7 <span class="edit-hint">Edit</span></span>
      </span>
      <span class="row-value ${i[c.id]<0?"out":""}">${y(i[c.id])}</span>
    </a>`;e.innerHTML=`
    <div class="page-title"><h1>Accounts</h1><p>Tap an account to change its name, opening balance or opening date.</p></div>
    <section class="panel">
      ${o.map(l).join("")}
      <div class="row row-total"><span class="row-title">Total</span><span class="row-value">${y(s.total)}</span></div>
    </section>
    <a class="btn btn-secondary btn-block" href="#/account/new">Add bank account</a>
    ${r.length?`
      <h2 class="section-title">Deactivated</h2>
      <section class="panel muted">${r.map(l).join("")}</section>`:""}
  `}async function Ja(e,a){let t=a[0],{accounts:n,transactions:i}=await P(),s=t==="new",o=s?{name:"",type:"bank",openingBalance:0,openingDate:T(),active:!0}:n.find(p=>p.id===t);if(!o){e.innerHTML='<div class="empty"><h2>Account not found</h2><p><a href="#/accounts">Back to accounts</a></p></div>';return}let r=!s&&i.some(p=>p.accountId===o.id||p.toAccountId===o.id),l=s?0:ue([o],i)[o.id];e.innerHTML=`
    <div class="page-title"><h1>${s?"Add bank account":`Edit ${m(o.name)}`}</h1>
      ${s?"":`<p>${o.type==="cash"?"Cash":"Bank"} \xB7 balance ${y(l)}${o.active?"":" \xB7 deactivated"}</p>`}</div>
    <form id="acc-form" class="form" novalidate>
      <label class="field"><span class="field-label">Name</span>
        <input name="name" type="text" maxlength="40" required value="${m(o.name)}" ${o.type==="cash"?"readonly":""} placeholder="e.g. HDFC Bank"></label>
      ${j({name:"openingBalance",value:o.openingBalance,label:"Opening balance",required:!1,placeholder:"0"})}
      <label class="field"><span class="field-label">Opening date</span>
        <input name="openingDate" type="date" required value="${o.openingDate}">
        <span class="field-hint">Changing the opening balance changes every balance after this date. It is never counted as income.</span></label>
      <button class="btn btn-block" type="submit">${s?"Add account":"Save changes"}</button>
    </form>
    ${s||o.type==="cash"?"":`
      <div class="danger-zone">
        <button type="button" class="btn btn-secondary btn-block" id="toggle-active">${o.active?"Deactivate account":"Reactivate account"}</button>
        ${r?"":'<button type="button" class="btn btn-secondary btn-block danger-text" id="delete-acc">Delete account</button>'}
        <p class="note">${r?"This account has entries, so it can be deactivated but not deleted. Its history stays in your records.":"This account has no entries yet."}</p>
      </div>`}
  `;let c=I("#acc-form",e);c.addEventListener("submit",p=>{p.preventDefault(),z(c.querySelector('[type="submit"]'),async()=>{let d=c.openingBalance.value.trim(),u=d===""?0:V(d);if(u===null)return B(c,["Opening balance: use numbers only, like 2500 or 2500.50."]);try{await ga({...o,id:s?void 0:o.id,name:c.name.value,openingBalance:u,openingDate:c.openingDate.value}),x(s?"Account added":"Account saved","success"),E("#/accounts")}catch(h){B(c,h.errors||[h.message])}})}),I("#toggle-active",e)?.addEventListener("click",async()=>{try{await va(o.id,!o.active),x(o.active?"Account deactivated":"Account reactivated","success"),E("#/accounts")}catch(p){B(c,p.errors||[p.message])}}),I("#delete-acc",e)?.addEventListener("click",async()=>{if(await G({title:`Delete ${o.name}?`,message:"This account has no entries. It will be removed permanently.",confirmLabel:"Delete",danger:!0}))try{await $a(o.id),x("Account deleted","success"),E("#/accounts")}catch(d){B(c,d.errors||[d.message])}})}async function at(e,{maxSide:a=1280}={}){if(!e||!e.type.startsWith("image/"))throw new Error("Choose a photo (JPG or PNG).");if(e.size>15728640)throw new Error("That photo is too large (over 15 MB).");let t=URL.createObjectURL(e);try{let n=await new Promise((d,u)=>{let h=new Image;h.onload=()=>d(h),h.onerror=()=>u(new Error("This photo format can't be read. Try a JPG or PNG.")),h.src=t}),i=Math.min(1,a/Math.max(n.naturalWidth,n.naturalHeight)),s=Math.round(n.naturalWidth*i),o=Math.round(n.naturalHeight*i),r=document.createElement("canvas");r.width=s,r.height=o;let l=r.getContext("2d");l.fillStyle="#fff",l.fillRect(0,0,s,o),l.drawImage(n,0,0,s,o);let c=r.toDataURL("image/jpeg",.72),p=Math.round((c.length-23)*.75);return{dataUrl:c,mimeType:"image/jpeg",sizeBytes:p}}finally{URL.revokeObjectURL(t)}}var Mn=["Google Pay","PhonePe","Paytm","BHIM","Other app"],Nn=[{id:"in",label:"Money in"},{id:"out",label:"Money out"},{id:"transfer",label:"Transfer"}],en="mizan.lastAccount";function Pn(e,a){try{localStorage.setItem(`${en}.${e}`,a)}catch{}}function Bn(e){try{return localStorage.getItem(`${en}.${e}`)}catch{return null}}function On(){let e=new Date;return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}async function $t(e,a){let t=await P(),{accounts:n,categories:i,accountsById:s}=t,o=a[0]==="edit",r=o?await Ke(a[1]):null;if(o&&!r){e.innerHTML='<div class="empty"><h2>Entry not found</h2><p>It may have been deleted. <a href="#/entries">Go to entries</a></p></div>';return}let l=r?.attachmentIds?.length?(await Ze(r.id))[0]:null,c=n.filter(w=>w.active||w.id===r?.accountId||w.id===r?.toAccountId),p=w=>c.find(k=>k.id===w),d={mode:r?Ut(r.type):["in","out","transfer"].includes(a[0])?a[0]:"out",accountId:r?.accountId||null,toAccountId:r?.toAccountId||null,categoryId:r?.categoryId||"",method:r?.paymentMethod||"",upiApp:r?.upiApp||"",receipt:void 0,photoUrl:l?.dataUrl||null},u=r?.id||U("txn");function h(){if(!p(d.accountId)){let w=p(Bn(d.mode));d.accountId=(w&&w.active?w:c.find(k=>k.active))?.id||null}if(d.mode==="transfer"){let w=p(d.accountId);(!p(d.toAccountId)||d.toAccountId===d.accountId)&&(d.toAccountId=c.find(k=>k.active&&k.id!==d.accountId&&!(w?.type==="cash"&&k.type==="cash"))?.id||null)}b()}function b(){let w=p(d.accountId),k=me(w).map(L=>L.id);d.mode==="transfer"?d.method&&!k.includes(d.method)&&(d.method=""):k.includes(d.method)||(d.method=w?.type==="cash"?"cash":"upi")}e.innerHTML=`
    <div class="page-title"><h1>${o?"Edit entry":"New entry"}</h1></div>
    <form id="txn-form" class="form" novalidate>
      <div class="segmented" role="radiogroup" aria-label="Entry type">
        ${Nn.map(w=>`<label class="seg seg-${w.id}"><input type="radio" name="mode" value="${w.id}" ${d.mode===w.id?"checked":""}><span>${w.label}</span></label>`).join("")}
      </div>
      ${j({name:"amount",value:r?.amount??null,label:"Amount",big:!0})}
      <div id="dynamic"></div>
      <div class="field-row">
        <label class="field"><span class="field-label">Date</span>
          <input type="date" name="date" required value="${r?.date||T()}"></label>
        <label class="field"><span class="field-label">Time</span>
          <input type="time" name="time" value="${r?.time||On()}"></label>
      </div>
      <label class="field"><span class="field-label">Description</span>
        <input type="text" name="description" maxlength="200" placeholder="What was it for?" value="${m(r?.description||"")}"></label>

      <details class="more" ${r&&(r.partyName||r.reference||r.notes||l)?"open":""}>
        <summary>More details (optional)</summary>
        <label class="field"><span class="field-label" id="party-label">Party name</span>
          <input type="text" name="partyName" maxlength="100" value="${m(r?.partyName||"")}"></label>
        <label class="field"><span class="field-label">Reference number</span>
          <input type="text" name="reference" maxlength="60" placeholder="UPI ref, cheque no., bill no." value="${m(r?.reference||"")}"></label>
        <label class="field"><span class="field-label">Notes</span>
          <textarea name="notes" rows="2" maxlength="500">${m(r?.notes||"")}</textarea></label>
        <div class="field"><span class="field-label">Receipt photo</span>
          <div id="photo-area"></div>
        </div>
      </details>

      <button class="btn btn-block btn-save" type="submit">${o?"Save changes":"Save entry"}</button>
    </form>`;let v=I("#txn-form",e),A=I("#dynamic",e);function $(w,k,L,ae){return L.length?`<fieldset class="field"><legend class="field-label">${ae}</legend><div class="chips">
      ${L.map(M=>`<label class="chip-radio"><input type="radio" name="${w}" value="${m(M.id)}" ${M.id===k?"checked":""}><span>${m(M.name)}</span></label>`).join("")}
    </div></fieldset>`:'<p class="note note-warn">No account available. <a href="#/accounts">Add one</a>.</p>'}function f(){let w=p(d.accountId),k=c.filter(N=>N.active||N.id===d.accountId||N.id===d.toAccountId),L="";if(d.mode==="transfer"){L+=$("accountId",d.accountId,k,"From");let N=k.filter(F=>F.id!==d.accountId&&!(w?.type==="cash"&&F.type==="cash"));L+=$("toAccountId",d.toAccountId,N,"To"),L+='<p class="note">A transfer moves your own money. It is not counted as income or expense.</p>'}else{L+=$("accountId",d.accountId,k,d.mode==="in"?"Received into":"Paid from");let N=d.mode==="in"?["income","receipt"]:["expense","repayment"],F=i.filter(de=>N.includes(de.kind)&&(de.active||de.id===d.categoryId)),oe=d.mode==="in"?[["Income","income"],["Not income (loans, own money)","receipt"]]:[["Expenses","expense"],["Repayments (not expense)","repayment"]];L+=`<label class="field"><span class="field-label">Category</span>
        <select name="categoryId" required><option value="">Choose a category</option>
        ${oe.map(([de,it])=>{let Ct=F.filter(Oe=>Oe.kind===it);return Ct.length?`<optgroup label="${m(de)}">${Ct.map(Oe=>`<option value="${m(Oe.id)}" ${Oe.id===d.categoryId?"selected":""}>${m(Oe.name)}</option>`).join("")}</optgroup>`:""}).join("")}
        </select>
        <a class="field-hint" href="#/categories">Manage categories</a></label>`}let ae=me(w);w&&(L+=`<fieldset class="field"><legend class="field-label">${d.mode==="transfer"?"Method (optional)":"Payment method"}</legend><div class="chips">
        ${ae.map(N=>`<label class="chip-radio"><input type="radio" name="method" value="${N.id}" ${N.id===d.method?"checked":""}><span>${N.label}</span></label>`).join("")}
      </div>
      ${w.type==="cash"&&d.mode!=="transfer"?'<span class="field-hint">UPI, card and cheque are linked to a bank. Choose a bank account to use them.</span>':""}
      </fieldset>`,d.method==="upi"&&(L+=`<label class="field"><span class="field-label">UPI app (optional)</span>
          <select name="upiApp"><option value="">Not specified</option>
          ${Mn.map(N=>`<option ${N===d.upiApp?"selected":""}>${N}</option>`).join("")}</select>
          <span class="field-hint">Linked to ${m(w.name)}. UPI is not a separate balance.</span></label>`)),A.innerHTML=L;let M=I("#party-label",e);M&&(M.textContent=d.mode==="in"?"Received from":d.mode==="out"?"Paid to":"Party name"),v.classList.toggle("is-in",d.mode==="in"),v.classList.toggle("is-out",d.mode==="out")}function D(){I("#photo-area",e).innerHTML=d.photoUrl?`<div class="photo-preview"><img src="${d.photoUrl}" alt="Receipt photo"><button type="button" class="btn btn-secondary" id="photo-remove">Remove photo</button></div>`:`<label class="btn btn-secondary photo-pick">Add photo<input type="file" accept="image/*" id="photo-input" hidden></label>
         <span class="field-hint">Photos are shrunk to save space.</span>`}v.addEventListener("change",async w=>{let{name:k,value:L}=w.target;if(k==="mode")d.mode=L,d.categoryId="",h(),f();else if(k==="accountId")d.accountId=L,d.toAccountId===L&&(d.toAccountId=null),h(),f();else if(k==="toAccountId")d.toAccountId=L;else if(k==="categoryId")d.categoryId=L;else if(k==="method")d.method=L,f();else if(k==="upiApp")d.upiApp=L;else if(w.target.id==="photo-input"&&w.target.files[0])try{d.receipt=await at(w.target.files[0]),d.photoUrl=d.receipt.dataUrl,D()}catch(ae){x(ae.message,"error")}}),e.addEventListener("click",w=>{w.target.id==="photo-remove"&&(d.receipt=null,d.photoUrl=null,D())}),v.addEventListener("submit",w=>{w.preventDefault(),z(v.querySelector('[type="submit"]'),async()=>{let k=V(v.amount.value.trim());if(k===null||k===0){B(v,["Enter an amount greater than zero, using numbers only (e.g. 250 or 250.50)."]),v.amount.focus();return}let L=p(d.accountId),ae=p(d.toAccountId),M=Ce(d.mode,L,ae);if(!M)return B(v,[d.mode==="transfer"?"Choose two different accounts. Cash to cash is not a transfer.":"Choose an account."]);let N={id:u,type:M,amount:k,accountId:d.accountId,toAccountId:d.mode==="transfer"?d.toAccountId:null,categoryId:d.mode==="transfer"?null:v.categoryId?.value||"",paymentMethod:d.method||void 0,upiApp:d.method==="upi"?d.upiApp:"",date:v.date.value,time:v.time.value,description:v.description.value,partyName:v.partyName.value,reference:v.reference.value,notes:v.notes.value};try{let F=await he(N,{receipt:d.receipt,isNew:!o});Pn(d.mode,d.accountId),x(o?"Entry updated":"Entry saved","success"),E(o?`#/entry/${encodeURIComponent(F.id)}`:"#/home")}catch(F){B(v,F instanceof S?F.errors:[`Could not save: ${F.message}`])}})}),h(),f(),D(),o||v.amount.focus({preventScroll:!0})}var nt=[{id:"income",label:"Income",hint:"Counted as income in reports."},{id:"receipt",label:"Money in, not income",hint:"Loans received, your own money added."},{id:"expense",label:"Expense",hint:"Counted as expense and used in budgets."},{id:"repayment",label:"Money out, not expense",hint:"e.g. lending money to someone."}];async function wt(e){let{categories:a,transactions:t}=await P(),n={};for(let o of t)o.categoryId&&(n[o.categoryId]=(n[o.categoryId]||0)+1);let i=o=>`
    <div class="row ${o.active?"":"is-hidden"}">
      <span class="row-main"><span class="row-title">${m(o.name)}</span>
        <span class="row-meta">${o.isDefault?"Built-in":"Custom"}${n[o.id]?` \xB7 ${n[o.id]} entr${n[o.id]===1?"y":"ies"}`:""}${o.active?"":" \xB7 hidden"}</span></span>
      <span class="row-actions">
        ${o.isDefault?"":`<button type="button" class="link-btn" data-rename="${m(o.id)}">Rename</button>`}
        <button type="button" class="link-btn" data-toggle="${m(o.id)}">${o.active?"Hide":"Show"}</button>
        ${!o.isDefault&&!n[o.id]?`<button type="button" class="link-btn danger-text" data-delete="${m(o.id)}">Delete</button>`:""}
      </span>
    </div>`;e.innerHTML=`
    <div class="page-title"><h1>Categories</h1><p>Hidden categories stay on old entries but are not offered for new ones.</p></div>
    <form id="cat-form" class="form panel pad" novalidate>
      <h2>Add a category</h2>
      <label class="field"><span class="field-label">Name</span><input name="name" type="text" maxlength="40" required placeholder="e.g. Fuel"></label>
      <label class="field"><span class="field-label">Kind</span>
        <select name="kind">${nt.map(o=>`<option value="${o.id}" ${o.id==="expense"?"selected":""}>${o.label}</option>`).join("")}</select>
        <span class="field-hint" id="kind-hint">${nt[2].hint}</span></label>
      <button class="btn btn-block" type="submit">Add category</button>
    </form>
    ${nt.map(o=>{let r=a.filter(l=>l.kind===o.id);return r.length?`<h2 class="section-title">${o.label}</h2><section class="panel">${r.map(i).join("")}</section>`:""}).join("")}`;let s=I("#cat-form",e);s.kind.addEventListener("change",()=>{I("#kind-hint",e).textContent=nt.find(o=>o.id===s.kind.value).hint}),s.addEventListener("submit",o=>{o.preventDefault(),z(s.querySelector('[type="submit"]'),async()=>{try{await ht({name:s.name.value,kind:s.kind.value}),x("Category added","success"),tn(e)}catch(r){B(s,r.errors||[r.message])}})}),e.addEventListener("click",async o=>{let r=o.target.dataset||{},l=a.find(c=>c.id===(r.rename||r.toggle||r.delete));if(l)try{if(r.toggle&&await Ia(l.id,!l.active),r.rename){let c=prompt("New name",l.name);if(c===null)return;await ht({...l,name:c})}if(r.delete){if(!await G({title:`Delete "${l.name}"?`,message:"It has no entries.",confirmLabel:"Delete",danger:!0}))return;await xa(l.id)}tn(e)}catch(c){x(c.message,"error")}})}function tn(e){let a=document.createElement("div");return a.className="screen",e.replaceWith(a),wt(a)}async function an(e,a){let t=T(),n=W(a[0])&&a[0]<=t?a[0]:t,i=await P(),s=i.accounts.find(d=>d.type==="cash");if(!s){e.innerHTML='<div class="empty"><h2>No cash account</h2><p><a href="#/setup">Set up accounts</a></p></div>';return}let o=Vt(s,i.transactions,n),r=await Y(g.cashClosings,`close_${n}`),l=r?Yt(r.countedAmount,o.closing):null,c=l===null?"":l===0?'<p class="diff diff-ok">Counted cash matches. No difference.</p>':`<p class="diff ${l<0?"diff-short":"diff-extra"}">${l<0?"Short":"Extra"} by ${y(Math.abs(l))}. Counted ${y(r.countedAmount)}, calculated ${y(o.closing)}.</p>`;e.innerHTML=`
    <div class="page-title"><h1>Daily cash closing</h1><p>${m(s.name)} on ${C(n)}</p></div>
    <div class="date-nav">
      <a class="btn btn-secondary" href="#/closing/${q(n,-1)}" aria-label="Previous day">\u2039</a>
      <input type="date" id="pick" value="${n}" max="${t}" aria-label="Choose date">
      ${n<t?`<a class="btn btn-secondary" href="#/closing/${q(n,1)}" aria-label="Next day">\u203A</a>`:'<span class="btn btn-secondary" aria-disabled="true">\u203A</span>'}
    </div>

    <section class="panel"><div class="panel-body">
      <dl class="facts">
        <div><dt>Opening cash</dt><dd class="num">${y(o.opening)}</dd></div>
        <div><dt>Cash received</dt><dd class="num in">+${y(o.receipts)}</dd></div>
        <div><dt>Cash paid</dt><dd class="num out">\u2212${y(o.payments)}</dd></div>
        <div class="facts-total"><dt>Calculated closing</dt><dd class="num">${y(o.closing)}</dd></div>
      </dl>
      <p class="note">Calculated from your entries. Cash moved to or from a bank is included.</p>
    </div></section>

    <form id="count-form" class="form panel pad" novalidate>
      <h2>Counted cash</h2>
      <p class="note">Count the cash in hand and enter it here. MIZAN shows any difference. It does not change your balance.</p>
      ${j({name:"counted",value:r?.countedAmount??null,label:"Cash counted",placeholder:"0"})}
      <label class="field"><span class="field-label">Note (optional)</span>
        <input type="text" name="note" maxlength="200" value="${m(r?.note||"")}"></label>
      ${c}
      <button class="btn btn-block" type="submit">${r?"Update count":"Save count"}</button>
      ${r?'<button type="button" class="btn btn-secondary btn-block" id="clear-count">Remove count</button>':""}
    </form>

    <h2 class="section-title">Cash entries on this day</h2>
    <section class="panel">${o.entries.length?o.entries.map(d=>je(d,i)).join(""):'<div class="panel-body"><p class="note">No cash movement on this day.</p></div>'}</section>`,I("#pick",e).addEventListener("change",d=>{d.target.value&&E(`#/closing/${d.target.value}`)});let p=I("#count-form",e);p.addEventListener("submit",d=>{d.preventDefault(),z(p.querySelector('[type="submit"]'),async()=>{let u=V(p.counted.value.trim());if(u===null)return B(p,["Enter the counted cash using numbers only, e.g. 4500 or 4500.50."]);await X(g.cashClosings,{...r||{},id:`close_${n}`,date:n,accountId:s.id,countedAmount:u,calculatedAmount:o.closing,note:p.note.value.trim()});let h=u-o.closing;x(h===0?"Count saved: matches":`Count saved: ${h<0?"short":"extra"} ${y(Math.abs(h))}`,h===0?"success":"info"),E(`#/closing/${n}`)})}),I("#clear-count",e)?.addEventListener("click",async()=>{await G({title:"Remove this count?",message:"Only the counted figure is removed. Entries are not affected.",confirmLabel:"Remove",danger:!0})&&(await Ot(g.cashClosings,`close_${n}`),x("Count removed","success"),E(`#/closing/${n}`))})}async function nn(e,a){let t=T(),n=W(a[0])&&a[0]<=t?a[0]:t,i=await P(),s=ue(i.accounts,i.transactions,n),o=i.accounts.filter(f=>f.openingDate<=n&&(f.active||s[f.id]!==0)),r=fe(o,s),l=Le(i.transactions,n,n),{invoices:c}=await De(),p=i.transactions.filter(f=>f.date<=n),d=c.filter(f=>f.status==="issued"&&f.date<=n).map(f=>({...f,due:f.total-xe(f.id,p)})).filter(f=>f.due>0),u=d.reduce((f,D)=>f+D.due,0),h=await Pe(),b=q(n,30),v=h.dues.filter(f=>h.commitmentsById[f.commitmentId]&&f.status!=="skipped"&&f.dueDate<=b&&!i.transactions.some(D=>D.commitmentDueId===f.id&&D.date<=n)&&(f.dueDate>=n||h.commitmentsById[f.commitmentId].active)).sort((f,D)=>f.dueDate.localeCompare(D.dueDate)),A=v.reduce((f,D)=>f+D.amount,0),$=(f,D,w="")=>`<div><dt>${f}</dt><dd class="num ${w}">${D}</dd></div>`;e.innerHTML=`
    <div class="page-title"><h1>Financial position</h1><p>${n===t?"Today":"End of"} ${C(n)}</p></div>
    <div class="date-nav">
      <a class="btn btn-secondary" href="#/position/${q(n,-1)}" aria-label="Previous day">\u2039</a>
      <input type="date" id="pick" value="${n}" max="${t}" aria-label="Choose date">
      ${n<t?`<a class="btn btn-secondary" href="#/position/${q(n,1)}" aria-label="Next day">\u203A</a>`:'<span class="btn btn-secondary" aria-disabled="true">\u203A</span>'}
    </div>

    <h2 class="section-title">Available money</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${o.map(f=>$(m(f.name),y(s[f.id]),s[f.id]<0?"out":"")).join("")}
      ${$("Cash total",y(r.cash))}
      ${$("Bank total",y(r.bank))}
      <div class="facts-total"><dt>Total available</dt><dd class="num">${y(r.total)}</dd></div>
    </dl></div></section>

    <h2 class="section-title">On this day</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${$("Received",`+${y(l.moneyIn)}`,"in")}
      ${$("Paid",`\u2212${y(l.moneyOut)}`,"out")}
    </dl>
    <p class="note">Transfers between your own accounts are not counted here.</p></div></section>

    <h2 class="section-title">Money owed to you (invoices)</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${d.map(f=>$(`${m(f.number)} \xB7 ${m(f.clientSnapshot?.name||"")}`,y(f.due))).join("")}
      <div class="facts-total"><dt>Total receivable</dt><dd class="num">${y(u)}</dd></div>
    </dl><p class="note">Not money you have yet. It is not added to available money.</p></div></section>

    <h2 class="section-title">Commitments due (next 30 days)</h2>
    <section class="panel"><div class="panel-body"><dl class="facts">
      ${v.map(f=>$(`${m(h.commitmentsById[f.commitmentId].name)} \xB7 ${C(f.dueDate)}`,y(f.amount),"out")).join("")}
      <div class="facts-total"><dt>Total due</dt><dd class="num">${y(A)}</dd></div>
    </dl><p class="note">Future payments, not expenses yet. Not taken out of available money here; see Safe to spend.</p></div></section>`,I("#pick",e).addEventListener("change",f=>{f.target.value&&E(`#/position/${f.target.value}`)})}var Rn=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584],_n=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584],st={reg:{adv:636,d:"M51.76 -668.95 78.61 -729H585.45L558.59 -668.95H385.74Q424.32 -630.86 434.57 -567.87H585.45L558.59 -507.81H438.48Q436.04 -446.29 406.25 -404.79Q374.51 -359.38 313.48 -341.8Q345.21 -331.05 375 -295.9Q403.81 -262.7 435.55 -199.22L535.64 0H429.69L336.43 -187.01Q299.8 -260.74 266.6 -284.18Q232.42 -308.11 173.83 -308.11H66.41V-389.16H190.43Q261.72 -389.16 297.85 -421.88Q331.05 -452.15 333.98 -507.81H51.76L78.61 -567.87H328.61Q319.82 -600.59 297.85 -625.98Q261.72 -668.95 190.43 -668.95Z"},bold:{adv:696,d:"M50.29 -633.79 93.26 -729H646.97L604.98 -633.79H450.68Q466.31 -606.45 472.17 -570.31H646.97L604.98 -475.1H469.73Q461.43 -437.5 440.43 -409.18Q405.27 -362.79 334.96 -340.82Q373.54 -332.03 404.3 -300.78Q435.06 -269.53 465.82 -207.03L567.87 0H367.68L278.81 -181.15Q251.95 -235.84 224.37 -255.86Q196.78 -275.88 150.88 -275.88H77.64V-405.76H176.76Q235.84 -405.76 261.72 -438.48Q274.41 -454.59 280.76 -475.1H50.29L93.26 -570.31H279.3Q272.95 -588.38 261.72 -602.54Q235.84 -633.79 176.76 -633.79Z"}},sn={"\u2013":"-","\u2014":"-","\u2018":"'","\u2019":"'","\u201C":'"',"\u201D":'"',"\u2022":"-","\u20B9":"Rs.","\xA0":" ","\u2026":"..."};function xt(e){let a="";for(let t of String(e??"")){if(sn[t]!==void 0){a+=sn[t];continue}let n=t.codePointAt(0);n===10||n>=32&&n<=126||n>=160&&n<=255?a+=t:n===9?a+=" ":a+="?"}return a}function be(e,a,t=!1){let n=t?_n:Rn,i=0;for(let s of xt(e)){let o=s.charCodeAt(0);i+=o>=32&&o<=126?n[o-32]:556}return i*a/1e3}var qn=(e,a=!1)=>(a?st.bold.adv:st.reg.adv)*e/1e3;function ze(e,a,t,n=!1){let i=[];for(let s of xt(e).split(`
`)){let o="";for(let r of s.split(/\s+/).filter(Boolean)){let l=o?`${o} ${r}`:r;if(be(l,t,n)<=a||!o)if(!o&&be(r,t,n)>a){let c="";for(let p of r)be(c+p,t,n)>a&&c&&(i.push(c),c=""),c+=p;o=c}else o=l;else i.push(o),o=r}i.push(o)}return i}function on(e){let a="";for(let t of xt(e).replace(/\n/g," ")){let n=t.charCodeAt(0);t==="("||t===")"||t==="\\"?a+="\\"+t:n>126?a+="\\"+n.toString(8).padStart(3,"0"):a+=t}return a}var R=e=>(Math.round(e*100)/100).toString(),Fe=(e=[0,0,0])=>e.map(a=>R(a/255)).join(" ");function Hn(e,a,t,n){let i=e.match(/[MLHVQZ]|-?\d*\.?\d+/g),s=0,o="",r=0,l=0,c=[],p=h=>R(a+h*n),d=h=>R(t-h*n),u=()=>Number(i[s++]);for(;s<i.length;)if(/[MLHVQZ]/.test(i[s])&&(o=i[s++]),o==="M")r=u(),l=u(),c.push(`${p(r)} ${d(l)} m`),o="L";else if(o==="L")r=u(),l=u(),c.push(`${p(r)} ${d(l)} l`);else if(o==="H")r=u(),c.push(`${p(r)} ${d(l)} l`);else if(o==="V")l=u(),c.push(`${p(r)} ${d(l)} l`);else if(o==="Q"){let h=u(),b=u(),v=u(),A=u(),$=r+2/3*(h-r),f=l+2/3*(b-l),D=v+2/3*(h-v),w=A+2/3*(b-A);c.push(`${p($)} ${d(f)} ${p(D)} ${d(w)} ${p(v)} ${d(A)} c`),r=v,l=A}else o==="Z"?(c.push("h"),o=""):s++;return c.join(" ")}var It=class{constructor(a){this.doc=a,this.ops=[],this.images=new Set}text(a,t,n,{size:i=10,bold:s=!1,color:o=[35,39,42],align:r="left"}={}){let l=be(a,i,s),c=r==="right"?t-l:r==="center"?t-l/2:t;return this.ops.push(`BT /${s?"F2":"F1"} ${R(i)} Tf ${Fe(o)} rg ${R(c)} ${R(n)} Td (${on(a)}) Tj ET`),l}rupee(a,t,n,{bold:i=!1,color:s=[35,39,42]}={}){let o=i?st.bold:st.reg;return this.ops.push(`${Fe(s)} rg ${Hn(o.d,a,t,n/1e3)} f`),o.adv*n/1e3}money(a,t,n,i={}){let{size:s=10,bold:o=!1}=i,r=be(a,s,o),l=a.startsWith("-"),c=l?a.slice(1):a,p=be(c,s,o),d=qn(s,o)*.92,u=t-p-d-(l?be("-",s,o):0);return l&&(u+=this.text("-",u,n,i)),this.rupee(u,n,s,i),this.text(c,t,n,{...i,align:"right"}),r+d}line(a,t,n,i,{width:s=.6,color:o=[210,214,211]}={}){this.ops.push(`${Fe(o)} RG ${R(s)} w ${R(a)} ${R(t)} m ${R(n)} ${R(i)} l S`)}rect(a,t,n,i,{fill:s=null,stroke:o=null,width:r=.6}={}){s&&this.ops.push(`${Fe(s)} rg ${R(a)} ${R(t)} ${R(n)} ${R(i)} re f`),o&&this.ops.push(`${Fe(o)} RG ${R(r)} w ${R(a)} ${R(t)} ${R(n)} ${R(i)} re S`)}image(a,t,n,i,s){this.images.add(a),this.ops.push(`q ${R(i)} 0 0 ${R(s)} ${R(t)} ${R(n)} cm /${a.name} Do Q`)}},ot=class{constructor({width:a=595.28,height:t=841.89,title:n="Document"}={}){this.width=a,this.height=t,this.title=n,this.pages=[],this.jpegs=[]}addPage(){let a=new It(this);return this.pages.push(a),a}addJpeg(a,t,n){let i={name:`Im${this.jpegs.length+1}`,bytes:a,pxW:t,pxH:n};return this.jpegs.push(i),i}toBytes(){let a=new TextEncoder,t=[],n=[],i=0,s=f=>{let D=typeof f=="string"?a.encode(f):f;t.push(D),i+=D.length},o=[],r=f=>(o.push(f),o.length),l=r(null),c=r(null),p=r(["<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"]),d=r(["<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"]),u={};for(let f of this.jpegs)u[f.name]=r([`<< /Type /XObject /Subtype /Image /Width ${f.pxW} /Height ${f.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${f.bytes.length} >>
stream
`,f.bytes,`
endstream`]);let h=[];for(let f of this.pages){let D=f.ops.join(`
`),w=a.encode(D),k=r([`<< /Length ${w.length} >>
stream
`,w,`
endstream`]),L=[...f.images].map(ae=>`/${ae.name} ${u[ae.name]} 0 R`).join(" ");h.push(r([`<< /Type /Page /Parent ${c} 0 R /MediaBox [0 0 ${R(this.width)} ${R(this.height)}] /Contents ${k} 0 R /Resources << /Font << /F1 ${p} 0 R /F2 ${d} 0 R >>${L?` /XObject << ${L} >>`:""} >> >>`]))}o[l-1]=[`<< /Type /Catalog /Pages ${c} 0 R >>`],o[c-1]=[`<< /Type /Pages /Kids [${h.map(f=>`${f} 0 R`).join(" ")}] /Count ${h.length} >>`];let b=r([`<< /Title (${on(this.title)}) /Producer (MIZAN by AWF & Co.) >>`]);s(`%PDF-1.4
%\xE2\xE3\xCF\xD3
`.replace(/[\x80-\xff]/g,"")),s(new Uint8Array([37,226,227,207,211,10])),o.forEach((f,D)=>{n[D]=i,s(`${D+1} 0 obj
`);for(let w of f)s(w);s(`
endobj
`)});let v=i;s(`xref
0 ${o.length+1}
0000000000 65535 f 
`);for(let f of n)s(`${String(f).padStart(10,"0")} 00000 n 
`);s(`trailer
<< /Size ${o.length+1} /Root ${l} 0 R /Info ${b} 0 R >>
startxref
${v}
%%EOF
`);let A=new Uint8Array(i),$=0;for(let f of t)A.set(f,$),$+=f.length;return A}};var kt=[35,39,42],J=[90,97,102],Be=[138,145,149];var rn=[168,130,46],Un=[244,245,243],Ae=e=>y(e,{symbol:!1}),jn=e=>Number.isInteger(e)?String(e):e.toFixed(2).replace(/0$/,"");function Fn(e){if(!e?.startsWith("data:image/jpeg;base64,"))return null;let a=atob(e.split(",")[1]),t=new Uint8Array(a.length);for(let n=0;n<a.length;n++)t[n]=a.charCodeAt(n);for(let n=2;n<t.length-9;){if(t[n]!==255){n++;continue}let i=t[n+1],s=t[n+2]<<8|t[n+3];if(i>=192&&i<=195)return{bytes:t,h:t[n+5]<<8|t[n+6],w:t[n+7]<<8|t[n+8]};n+=2+s}return null}function cn(e,a=0){let t=e.businessSnapshot||{},n=e.clientSnapshot||{},i=new ot({title:`Invoice ${e.number||"Draft"}`}),s=44,o=i.width-s,r=i.height-48,l=i.addPage(),c=r,p=s,d=Fn(t.logoDataUrl);if(d){let N=Math.min(120,46*d.w/d.h);l.image(i.addJpeg(d.bytes,d.w,d.h),s,c-46+10,N,N*d.h/d.w>46?46:N*d.h/d.w),p=s+N+12}let u=c;l.text(t.name||"Your business name",p,u,{size:15,bold:!0}),u-=15;for(let M of ze(t.address||"",230,9))M&&(l.text(M,p,u,{size:9,color:J}),u-=11.5);let h=[t.phone,t.email].filter(Boolean).join("   ");h&&(l.text(h,p,u,{size:9,color:J}),u-=11.5),t.gstin&&(l.text(`GSTIN: ${t.gstin}`,p,u,{size:9,color:J}),u-=11.5),l.text(e.status==="draft"?"DRAFT INVOICE":"INVOICE",o,c,{size:18,bold:!0,align:"right",color:e.status==="cancelled"?Be:kt});let b=c-20,v=[["Invoice no.",e.number||"-"],["Date",C(e.date)]];e.dueDate&&v.push(["Due date",C(e.dueDate)]),e.status==="cancelled"&&v.push(["Status","CANCELLED"]);for(let[M,N]of v)l.text(M,o-150,b,{size:9,color:Be}),l.text(N,o,b,{size:9.5,bold:!0,align:"right"}),b-=13;c=Math.min(u,b)-14,l.line(s,c,o,c,{width:1.2,color:rn}),c-=22,l.text("Bill to",s,c,{size:8.5,color:Be}),c-=13,l.text(n.name||"",s,c,{size:11,bold:!0}),c-=13;for(let M of ze(n.address||"",280,9.5))M&&(l.text(M,s,c,{size:9.5,color:J}),c-=12);let A=[n.phone,n.email].filter(Boolean).join("   ");A&&(l.text(A,s,c,{size:9.5,color:J}),c-=12),n.gstin&&(l.text(`GSTIN: ${n.gstin}`,s,c,{size:9.5,color:J}),c-=12),c-=14;let $={no:s+6,desc:s+30,qty:o-190,rate:o-100,amt:o-6},f=()=>{l.rect(s,c-7,o-s,22,{fill:Un}),l.text("#",$.no,c,{size:8.5,bold:!0,color:J}),l.text("Description",$.desc,c,{size:8.5,bold:!0,color:J}),l.text("Qty",$.qty,c,{size:8.5,bold:!0,color:J,align:"right"}),l.text("Rate",$.rate,c,{size:8.5,bold:!0,color:J,align:"right"}),l.text("Amount",$.amt,c,{size:8.5,bold:!0,color:J,align:"right"}),c-=24};f(),e.items.forEach((M,N)=>{let F=ze(M.description,$.qty-$.desc-50,9.5),oe=F.length*12+8;c-oe<150&&(l.text("Continued on next page",o,40,{size:8,color:Be,align:"right"}),l=i.addPage(),c=r,f()),l.text(String(N+1),$.no,c,{size:9.5,color:J}),F.forEach((de,it)=>l.text(de,$.desc,c-it*12,{size:9.5})),l.text(jn(M.qty),$.qty,c,{size:9.5,align:"right"}),l.money(Ae(M.rate),$.rate,c,{size:9.5}),l.money(Ae(Me(M.qty,M.rate)),$.amt,c,{size:9.5}),c-=oe,l.line(s,c+4,o,c+4),c-=6}),c<190&&(l=i.addPage(),c=r);let D=Ie(e.items,e.discount);c-=6;let w=o-200,k=(M,N,{bold:F=!1,size:oe=10,color:de=kt}={})=>{l.text(M,w,c,{size:oe,bold:F,color:F?kt:J}),l.money(N,$.amt,c,{size:oe,bold:F,color:de}),c-=oe+7};k("Subtotal",Ae(D.subtotal)),D.discount&&k("Discount",`-${Ae(D.discount)}`),l.line(w,c+10,o,c+10,{color:rn,width:1}),c-=4,k("Total",Ae(D.total),{bold:!0,size:12.5}),a>0&&e.status!=="draft"&&(k("Received",Ae(a)),k("Balance due",Ae(Math.max(0,D.total-a)),{bold:!0})),c-=10;let L=(M,N)=>{if(!N?.trim())return;let F=ze(N,o-s,9.5);c-(F.length*12+20)<60&&(l=i.addPage(),c=r),l.text(M,s,c,{size:9,bold:!0,color:J}),c-=13;for(let oe of F)l.text(oe,s,c,{size:9.5}),c-=12;c-=10},ae=[t.bankDetails,t.upiId?`UPI ID: ${t.upiId}`:""].filter(Boolean).join(`
`);return L("Payment details",ae),L("Payment terms",e.paymentTerms),L("Notes",e.notes),i.pages.forEach((M,N)=>{M.line(s,46,o,46),M.text("This is a computer-generated invoice.",s,32,{size:7.5,color:Be}),M.text(`Made with MIZAN by AWF & Co.${i.pages.length>1?`   Page ${N+1} of ${i.pages.length}`:""}`,o,32,{size:7.5,color:Be,align:"right"})}),new Blob([i.toBytes()],{type:"application/pdf"})}function Dt(e){let a=(e.clientSnapshot?.name||"client").replace(/[^A-Za-z0-9 _-]/g,"").trim().replace(/\s+/g,"-").slice(0,30)||"client";return`${(e.number||"Draft-invoice").replace(/[^A-Za-z0-9-]/g,"-")}_${a}.pdf`}async function ln(e,a,t){let n=new File([e],a,{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[n]}))try{return await navigator.share({files:[n],title:a,text:t}),"shared"}catch(i){if(i?.name==="AbortError")return"cancelled"}return St(e,a),"downloaded"}function St(e,a){let t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=a,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}var zn={draft:"",unpaid:"chip-warn",partial:"chip-warn",overdue:"chip-bad",paid:"chip-ok",cancelled:""},dn=e=>`<span class="chip ${zn[e]}">${Qt[e]}</span>`,Vn=[["all","All"],["due","Unpaid"],["overdue","Overdue"],["paid","Paid"],["draft","Drafts"]],Z={filter:"all",q:"",clientId:""};async function pn(e,a=[]){let{invoices:t,clients:n}=await De();a[0]==="client"&&(Z.clientId=a[1]||"",Z.filter="all",Z.q="");let i=n.find(c=>c.id===Z.clientId),s=t.filter(c=>["unpaid","partial","overdue"].includes(c.view)),o=s.reduce((c,p)=>c+p.outstanding,0),r=s.filter(c=>c.view==="overdue");if(e.innerHTML=`
    <div class="page-title"><h1>Invoices</h1>${i?`<p>Client: <strong>${m(i.name)}</strong> \xB7 <a href="#/invoices" id="all-clients">All clients</a></p>`:""}</div>
    ${t.length?`
    <section class="today">
      <div><span class="label">To receive</span><span class="num">${y(o)}</span></div>
      <div><span class="label">Overdue</span><span class="num ${r.length?"out":""}">${r.length?y(r.reduce((c,p)=>c+p.outstanding,0)):"None"}</span></div>
    </section>
    <a class="btn btn-block" href="#/invoice/new">New invoice</a>
    <div class="filters" style="margin-top:14px">
      <input type="search" id="q" placeholder="Search number or client\u2026" value="${m(Z.q)}" aria-label="Search invoices">
      <div class="chips" role="radiogroup" aria-label="Show">
        ${Vn.map(([c,p])=>`<label class="chip-radio"><input type="radio" name="f" value="${c}" ${Z.filter===c?"checked":""}><span>${p}</span></label>`).join("")}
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
    </div>`}`,!t.length)return;let l=()=>{let c=Z.q.trim().toLowerCase(),p=t.filter(d=>(!Z.clientId||d.clientId===Z.clientId)&&(Z.filter==="all"||Z.filter==="due"&&["unpaid","partial","overdue"].includes(d.view)||d.view===Z.filter)&&(!c||`${d.number||""} ${d.clientSnapshot?.name||""}`.toLowerCase().includes(c)));I("#inv-list",e).innerHTML=p.length?`<section class="panel">${p.map(d=>`
      <a class="row row-link" href="#/invoice/${encodeURIComponent(d.id)}">
        <span class="row-main"><span class="row-title">${m(d.clientSnapshot?.name||"")}</span>
          <span class="row-meta">${m(d.number||"Draft")} \xB7 ${C(d.date)} ${dn(d.view)}</span></span>
        <span class="row-value">${y(d.view==="paid"||d.view==="draft"||d.view==="cancelled"?d.total:d.outstanding)}</span>
      </a>`).join("")}</section>`:'<div class="empty"><p>No invoices match.</p></div>'};e.addEventListener("input",c=>{c.target.id==="q"&&(Z.q=c.target.value,l())}),e.addEventListener("change",c=>{c.target.name==="f"&&(Z.filter=c.target.value,l())}),I("#all-clients",e)?.addEventListener("click",()=>{Z.clientId=""}),l()}async function At(e,a){let t=a[0]!=="new"?a[0]:null,n=await H(),{clients:i}=await De(),s=t?await Ne(t):null;if(t&&!s){e.innerHTML='<div class="empty"><h2>Invoice not found</h2><p><a href="#/invoices">Back to invoices</a></p></div>';return}if(s?.status==="cancelled"){E(`#/invoice/${s.id}`);return}let o=n.business||{},r=T(),l=n.invoiceDueDays??15,c=s?s.items.map($=>({...$})):[{description:"",qty:1,rate:null}],p=Jt(o),d=s?.id||U("inv");e.innerHTML=`
    <div class="page-title"><h1>${s?s.number?`Edit ${m(s.number)}`:"Edit draft":"New invoice"}</h1>
      ${s?.number?"<p>The invoice number stays the same.</p>":""}</div>
    ${p.length?`<p class="note note-warn">Your invoice heading is missing ${p.join(", ")}. <a href="#/business">Add them in Invoice settings</a>.</p>`:""}
    <form id="inv-form" class="form" novalidate>
      <section class="form-section">
        <h2>Client</h2>
        <label class="field"><span class="field-label">Client name</span>
          <input name="cname" list="client-list" maxlength="80" required autocomplete="off" value="${m(s?.clientSnapshot?.name||"")}">
          <datalist id="client-list">${i.map($=>`<option value="${m($.name)}">`).join("")}</datalist>
          <span class="field-hint">Pick a past client to fill in their details.</span></label>
        <label class="field"><span class="field-label">Address (optional)</span><textarea name="caddress" rows="2" maxlength="300">${m(s?.clientSnapshot?.address||"")}</textarea></label>
        <div class="field-row">
          <label class="field"><span class="field-label">Phone</span><input name="cphone" type="tel" maxlength="20" value="${m(s?.clientSnapshot?.phone||"")}"></label>
          <label class="field"><span class="field-label">Email</span><input name="cemail" type="email" maxlength="80" value="${m(s?.clientSnapshot?.email||"")}"></label>
        </div>
      </section>
      <div class="field-row">
        <label class="field"><span class="field-label">Invoice date</span><input name="date" type="date" required value="${s?.date||r}"></label>
        <label class="field"><span class="field-label">Due date</span><input name="dueDate" type="date" value="${s?s.dueDate||"":q(r,l)}"></label>
      </div>
      <section class="form-section">
        <h2>Items</h2>
        <div id="items"></div>
        <button type="button" class="btn btn-secondary btn-block" id="add-item">Add item</button>
      </section>
      ${j({name:"discount",value:s?.discount||null,label:"Discount (optional)",required:!1,placeholder:"0"})}
      <div class="inv-total" id="totals"></div>
      <label class="field"><span class="field-label">Payment terms</span><input name="terms" maxlength="200" value="${m(s?s.paymentTerms:o.paymentTerms||"")}"></label>
      <label class="field"><span class="field-label">Notes (optional)</span><textarea name="notes" rows="2" maxlength="500">${m(s?.notes||"")}</textarea></label>
      ${s&&s.status!=="draft"?'<button class="btn btn-block" type="submit" data-act="save">Save changes</button>':`<button class="btn btn-block" type="submit" data-act="issue">Issue invoice</button>
           <button class="btn btn-secondary btn-block" type="submit" data-act="draft">Save as draft</button>
           <p class="note">Issuing gives the invoice its number. Drafts have no number and can be deleted.</p>`}
    </form>`;let u=I("#inv-form",e),h=I("#items",e),b=()=>{h.innerHTML=c.map(($,f)=>`
      <div class="item-row" data-i="${f}">
        <label class="field"><span class="field-label">Description</span><input data-k="description" maxlength="200" value="${m($.description)}" placeholder="e.g. Website design"></label>
        <div class="item-grid">
          <label class="field"><span class="field-label">Qty</span><input data-k="qty" inputmode="decimal" value="${$.qty??""}"></label>
          <label class="field"><span class="field-label">Rate (\u20B9)</span><input data-k="rate" inputmode="decimal" value="${Number.isInteger($.rate)?_e($.rate).replace(/\.00$/,""):""}" placeholder="0"></label>
          <div class="field"><span class="field-label">Amount</span><span class="item-amt num" data-amt="${f}"></span></div>
        </div>
        ${c.length>1?`<button type="button" class="link-btn danger-text" data-del="${f}">Remove item</button>`:""}
      </div>`).join(""),v()},v=()=>{c.forEach((w,k)=>{let L=h.querySelector(`[data-amt="${k}"]`);L&&(L.textContent=w.qty>0&&Number.isInteger(w.rate)?y(Me(w.qty,w.rate)):"\u2014")});let $=V(u.discount.value.trim()||"0")??0,f=c.filter(w=>w.qty>0&&Number.isInteger(w.rate)),D=Ie(f,$);I("#totals",e).innerHTML=`<span>Total</span><strong class="num">${y(D.total)}</strong>`};h.addEventListener("input",$=>{let f=$.target.closest(".item-row");if(!f)return;let D=c[Number(f.dataset.i)],w=$.target.dataset.k;w==="description"&&(D.description=$.target.value),w==="qty"&&(D.qty=Wt($.target.value)??($.target.value.trim()?NaN:null)),w==="rate"&&(D.rate=$.target.value.trim()===""?null:V($.target.value.trim())??NaN),v()}),e.addEventListener("click",$=>{$.target.id==="add-item"&&(c.push({description:"",qty:1,rate:null}),b(),h.querySelector(".item-row:last-child input")?.focus()),$.target.dataset.del!==void 0&&(c.splice(Number($.target.dataset.del),1),b())}),u.discount.addEventListener("input",v),u.cname.addEventListener("change",()=>{let $=i.find(f=>f.name.toLowerCase()===u.cname.value.trim().toLowerCase());$&&(u.caddress.value||(u.caddress.value=$.address||""),u.cphone.value||(u.cphone.value=$.phone||""),u.cemail.value||(u.cemail.value=$.email||""))});let A="issue";u.addEventListener("click",$=>{$.target.dataset.act&&(A=$.target.dataset.act)}),u.addEventListener("submit",$=>{$.preventDefault();let f=$.submitter||u.querySelector(`[data-act="${A}"]`);f?.dataset.act&&(A=f.dataset.act),z(f,async()=>{let D=[];c.forEach((k,L)=>{(Number.isNaN(k.qty)||k.qty===null)&&D.push(`Item ${L+1}: quantity must be a number above 0 (up to 2 decimals).`),(Number.isNaN(k.rate)||k.rate===null)&&D.push(`Item ${L+1}: enter the rate in numbers, e.g. 1500.`)});let w=u.discount.value.trim()?V(u.discount.value.trim()):0;if(w===null&&D.push("Discount: numbers only."),D.length)return B(u,D);try{let k=await Ta({id:d,client:{name:u.cname.value,address:u.caddress.value.trim(),phone:u.cphone.value.trim(),email:u.cemail.value.trim()},date:u.date.value,dueDate:u.dueDate.value||null,items:c,discount:w,paymentTerms:u.terms.value,notes:u.notes.value},{issue:A==="issue"});x(A==="issue"?`Invoice ${k.number} issued`:A==="draft"?"Draft saved":"Invoice saved","success"),E(`#/invoice/${encodeURIComponent(k.id)}`)}catch(k){B(u,k instanceof S?k.errors:[k.message])}})}),b()}async function un(e,a){if(a[1]==="edit")return At(e,[a[0]]);let t=await Ne(a[0]);if(!t){e.innerHTML='<div class="empty"><h2>Invoice not found</h2><p><a href="#/invoices">Back to invoices</a></p></div>';return}let n=["unpaid","partial","overdue"].includes(t.view),i=await P();e.innerHTML=`
    <div class="detail-head">
      <p class="label">${m(t.number||"Draft invoice")} ${dn(t.view)}</p>
      <p class="figure">${y(t.total)}</p>
      <p class="sub">${m(t.clientSnapshot?.name||"")} \xB7 ${C(t.date)}${t.dueDate?` \xB7 due ${C(t.dueDate)}`:""}</p>
    </div>
    ${t.status==="issued"?`
    <section class="today">
      <div><span class="label">Received</span><span class="num in">${y(t.paid)}</span></div>
      <div><span class="label">Still due</span><span class="num ${t.outstanding?"out":""}">${y(t.outstanding)}</span></div>
    </section>`:""}
    <div class="actions">
      ${n?`<a class="btn btn-block" href="#/receive/${encodeURIComponent(t.id)}">Record payment</a>`:""}
      ${t.status!=="cancelled"?`<div class="btn-pair">
        <button type="button" class="btn btn-secondary" id="share">Share PDF</button>
        <button type="button" class="btn btn-secondary" id="download">Download PDF</button></div>`:""}
    </div>

    <section class="panel" style="margin-top:16px">
      ${t.items.map(o=>`<div class="row"><span class="row-main"><span class="row-title">${m(o.description)}</span>
        <span class="row-meta">${o.qty} \xD7 ${y(o.rate)}</span></span><span class="row-value">${y(Me(o.qty,o.rate))}</span></div>`).join("")}
      ${t.discount?`<div class="row"><span class="row-title">Discount</span><span class="row-value">\u2212${y(t.discount)}</span></div>`:""}
      <div class="row row-total"><span class="row-title">Total</span><span class="row-value">${y(t.total)}</span></div>
    </section>

    ${t.status!=="draft"?`<h2 class="section-title">Payments</h2>
    <section class="panel">${t.payments.length?t.payments.map(o=>`
      <a class="row row-link" href="#/entry/${encodeURIComponent(o.id)}"><span class="row-main"><span class="row-title">${C(o.date)}</span>
      <span class="row-meta">Into ${m(i.accountsById[o.accountId]?.name||"?")}${o.reference?` \xB7 Ref ${m(o.reference)}`:""}</span></span>
      <span class="row-value in">+${y(o.amount)}</span></a>`).join(""):'<div class="panel-body"><p class="note">No payments yet. Creating an invoice does not change your balance. Only recorded payments do.</p></div>'}</section>`:""}

    <p class="note"><a href="#/invoices/client/${encodeURIComponent(t.clientId)}">All invoices for ${m(t.clientSnapshot?.name||"this client")}</a></p>

    <div class="danger-zone">
      ${t.status!=="cancelled"?`<a class="btn btn-secondary btn-block" href="#/invoice/${encodeURIComponent(t.id)}/edit">Edit invoice</a>`:""}
      ${t.status==="draft"?'<button type="button" class="btn btn-secondary btn-block danger-text" id="del">Delete draft</button>':""}
      ${t.status==="issued"&&t.paid===0?'<button type="button" class="btn btn-secondary btn-block danger-text" id="cancel">Cancel invoice</button><p class="note">Cancelled invoices stay in your records and the number is never reused.</p>':""}
      ${t.status==="issued"&&t.paid>0?'<p class="note">To change a payment, open it above. Editing or deleting it updates this invoice automatically.</p>':""}
    </div>`;let s=()=>cn(t,t.paid);I("#share",e)?.addEventListener("click",async()=>{await ln(s(),Dt(t),`Invoice ${t.number||""} for ${y(t.total)}`)==="downloaded"&&x("Sharing is not available here, so the PDF was downloaded.")}),I("#download",e)?.addEventListener("click",()=>{St(s(),Dt(t)),x("PDF downloaded","success")}),I("#del",e)?.addEventListener("click",async()=>{await G({title:"Delete this draft?",message:"Drafts have no number, so nothing is lost from your records.",confirmLabel:"Delete",danger:!0})&&(await La(t.id),x("Draft deleted","success"),E("#/invoices"))}),I("#cancel",e)?.addEventListener("click",async()=>{if(await G({title:`Cancel ${t.number}?`,message:"It stays in your records as Cancelled. Its number will not be reused.",confirmLabel:"Cancel invoice",cancelLabel:"Keep",danger:!0}))try{await Ca(t.id),x("Invoice cancelled","success"),E(`#/invoice/${t.id}`)}catch(o){x(o.message,"error")}})}async function mn(e){let a=await H(),t=a.business||{},n=t.logoDataUrl||"";e.innerHTML=`
    <div class="page-title"><h1>Invoice settings</h1><p>Shown at the top of every new invoice.</p></div>
    <form id="biz-form" class="form" novalidate>
      <label class="field"><span class="field-label">Business or your name</span><input name="name" maxlength="80" value="${m(t.name||"")}"></label>
      <label class="field"><span class="field-label">Address</span><textarea name="address" rows="3" maxlength="300">${m(t.address||"")}</textarea></label>
      <div class="field-row">
        <label class="field"><span class="field-label">Phone</span><input name="phone" type="tel" maxlength="20" value="${m(t.phone||"")}"></label>
        <label class="field"><span class="field-label">Email</span><input name="email" type="email" maxlength="80" value="${m(t.email||"")}"></label>
      </div>
      <div class="field"><span class="field-label">Logo (optional)</span><div id="logo-area"></div></div>
      <label class="field"><span class="field-label">Bank details for payment</span><textarea name="bank" rows="3" maxlength="300" placeholder="Account name, number, IFSC, bank">${m(t.bankDetails||"")}</textarea></label>
      <label class="field"><span class="field-label">UPI ID</span><input name="upi" maxlength="60" placeholder="name@okbank" value="${m(t.upiId||"")}"></label>
      <label class="field"><span class="field-label">Default payment terms</span><input name="terms" maxlength="200" value="${m(t.paymentTerms||"")}"></label>
      <div class="field-row">
        <label class="field"><span class="field-label">Number prefix</span><input name="prefix" maxlength="10" value="${m(a.invoicePrefix||"INV")}"></label>
        <label class="field"><span class="field-label">Due in (days)</span><input name="due" inputmode="numeric" maxlength="3" value="${a.invoiceDueDays??15}"></label>
      </div>
      <p class="note">Invoices are non-GST in this version. Issued invoices keep the details they were issued with.</p>
      <button class="btn btn-block" type="submit">Save invoice settings</button>
    </form>`;let i=()=>{I("#logo-area",e).innerHTML=n?`<div class="photo-preview"><img src="${n}" alt="Logo" style="max-height:80px"><button type="button" class="btn btn-secondary" id="logo-rm">Remove logo</button></div>`:'<label class="btn btn-secondary photo-pick">Add logo<input type="file" accept="image/*" id="logo-in" hidden></label>'};e.addEventListener("change",async o=>{if(!(o.target.id!=="logo-in"||!o.target.files[0]))try{n=(await at(o.target.files[0],{maxSide:400})).dataUrl,i()}catch(r){x(r.message,"error")}}),e.addEventListener("click",o=>{o.target.id==="logo-rm"&&(n="",i())});let s=I("#biz-form",e);s.addEventListener("submit",o=>{o.preventDefault(),z(s.querySelector('[type="submit"]'),async()=>{let r=Number(s.due.value);if(!Number.isInteger(r)||r<0||r>365)return B(s,["Due in days: a whole number from 0 to 365."]);let l=s.prefix.value.trim().toUpperCase().replace(/[^A-Z0-9/-]/g,"");if(!l)return B(s,["Number prefix: use letters or numbers, e.g. INV."]);await Ma({name:s.name.value.trim(),address:s.address.value.trim(),phone:s.phone.value.trim(),email:s.email.value.trim(),logoDataUrl:n,bankDetails:s.bank.value.trim(),upiId:s.upi.value.trim(),paymentTerms:s.terms.value.trim()},{invoicePrefix:l,invoiceDueDays:r}),x("Invoice settings saved","success"),E("#/invoices")})}),i()}async function fn(e,a){let t=await Ne(a[0]);if(!t){e.innerHTML='<div class="empty"><h2>Invoice not found</h2><p><a href="#/invoices">Back to invoices</a></p></div>';return}if(!["unpaid","partial","overdue"].includes(t.view)){E(`#/invoice/${t.id}`);return}let n=await P(),i=n.accounts.filter(p=>p.active),s={accountId:i.find(p=>p.type==="bank")?.id||i[0]?.id,method:""},o=U("txn"),r=n.transactions.filter(p=>te(p.type)&&!p.invoiceId&&p.amount<=t.outstanding&&["income","receipt"].includes(n.categoriesById[p.categoryId]?.kind)).sort((p,d)=>d.date.localeCompare(p.date)).slice(0,15);e.innerHTML=`
    <div class="page-title"><h1>Record payment</h1>
      <p>${m(t.number)} \xB7 ${m(t.clientSnapshot?.name||"")} \xB7 due ${y(t.outstanding)}</p></div>
    <form id="pay-form" class="form is-in" novalidate>
      ${j({name:"amount",value:t.outstanding,label:"Amount received",big:!0})}
      <span class="field-hint" style="margin-top:-10px">Part payments are fine. The rest stays due.</span>
      <div id="acc"></div>
      <label class="field"><span class="field-label">Date received</span><input type="date" name="date" value="${T()}" max="${T()}" required></label>
      <label class="field"><span class="field-label">Reference (optional)</span><input name="reference" maxlength="60" placeholder="UPI ref, cheque no."></label>
      <label class="field"><span class="field-label">Notes (optional)</span><input name="notes" maxlength="200"></label>
      <button class="btn btn-block btn-save" type="submit">Save payment</button>
    </form>
    ${r.length?`
    <h2 class="section-title">Already recorded this money?</h2>
    <p class="note">If you already added it as Money in (for example an advance), link that entry instead. This avoids counting it twice.</p>
    <section class="panel">${r.map(p=>`
      <div class="row"><span class="row-main"><span class="row-title">${y(p.amount)} \xB7 ${C(p.date)}</span>
        <span class="row-meta">${m(p.description||n.categoriesById[p.categoryId]?.name||"")} \xB7 ${m(n.accountsById[p.accountId]?.name||"")}</span></span>
        <button type="button" class="btn btn-secondary" data-link="${m(p.id)}">Link</button></div>`).join("")}</section>`:""}`;let l=I("#pay-form",e),c=()=>{let p=n.accountsById[s.accountId],d=me(p);d.some(u=>u.id===s.method)||(s.method=p?.type==="cash"?"cash":"upi"),I("#acc",e).innerHTML=`
      <fieldset class="field"><legend class="field-label">Received into</legend><div class="chips">
        ${i.map(u=>`<label class="chip-radio"><input type="radio" name="accountId" value="${m(u.id)}" ${u.id===s.accountId?"checked":""}><span>${m(u.name)}</span></label>`).join("")}
      </div></fieldset>
      <fieldset class="field"><legend class="field-label">Payment method</legend><div class="chips">
        ${d.map(u=>`<label class="chip-radio"><input type="radio" name="method" value="${u.id}" ${u.id===s.method?"checked":""}><span>${u.label}</span></label>`).join("")}
      </div></fieldset>`};l.addEventListener("change",p=>{p.target.name==="accountId"&&(s.accountId=p.target.value,c()),p.target.name==="method"&&(s.method=p.target.value)}),l.addEventListener("submit",p=>{p.preventDefault(),z(l.querySelector('[type="submit"]'),async()=>{let d=V(l.amount.value.trim());if(!d)return B(l,["Enter the amount received, e.g. 5000."]);let u=n.accountsById[s.accountId];try{await he({id:o,type:Ce("in",u),amount:d,accountId:u?.id,categoryId:"cat_customer",paymentMethod:s.method,date:l.date.value,time:"",description:`Payment for ${t.number}`,partyName:t.clientSnapshot?.name||"",reference:l.reference.value,notes:l.notes.value,invoiceId:t.id},{isNew:!0});let h=t.outstanding-d;x(h>0?`Payment saved. ${y(h)} still due.`:"Payment saved. Invoice fully paid.","success"),E(`#/invoice/${t.id}`)}catch(h){B(l,h instanceof S?h.errors:[h.message])}})}),e.addEventListener("click",async p=>{let d=p.target.dataset?.link;if(!d)return;let u=n.transactions.find(h=>h.id===d);p.target.disabled=!0;try{await he({...u,invoiceId:t.id}),x(`Linked ${y(u.amount)} to ${t.number}`,"success"),E(`#/invoice/${t.id}`)}catch(h){p.target.disabled=!1,x(h.message,"error")}}),c()}var Tt={home:Ga,settings:Za,setup:vt,accounts:Xa,account:Ja,add:$t,edit:(e,a)=>$t(e,["edit",...a]),entries:Sa,entry:Aa,categories:wt,closing:an,position:nn,invoices:pn,invoice:(e,a)=>a[0]==="new"?At(e,a):un(e,a),receive:fn,business:mn,plan:Va,"plan-edit":Ya,expected:Qa,commitments:Ua,commitment:ja,"pay-due":Fa,safe:za,reports:Wn("Reports","Daily, monthly and category reports, with PDF and Excel export.",6)},Yn=new Set(["add","edit","entries","entry","accounts","account","closing","position","receive","plan","plan-edit","expected","commitments","commitment","pay-due","safe"]),Qn={home:"home",add:"add",edit:"entries",entries:"entries",entry:"entries",invoices:"invoices",invoice:"invoices",receive:"invoices",business:"invoices",reports:"reports"},Et=0;function Wn(e,a,t){return n=>{n.innerHTML=`
      <div class="empty">
        <svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-balance"/></svg>
        <h2>${m(e)}</h2>
        <p>${m(a)} This screen arrives in Phase ${t}.</p>
      </div>`}}function Gn(){let e=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);return{name:Tt[e[0]]?e[0]:"home",params:Tt[e[0]]?e.slice(1):[]}}async function hn(){let{name:e,params:a}=Gn(),t=I("#view"),n=Qn[e]||null;Ht(".bottomnav a").forEach(o=>{o.dataset.route===n?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current")});let i=document.createElement("div");i.className="screen",t.replaceChildren(i);let s=++Et;window.__mizanRendered=!1;try{let o=await H();if(s!==Et)return;Yn.has(e)&&!o?.setupComplete?await vt(i,[],{next:location.hash}):await Tt[e](i,a)}catch(o){console.error(o),i.innerHTML=`<div class="empty"><h2>This screen didn't load</h2>
      <p>${m(o.message||String(o))}. Close and reopen MIZAN. Your saved records are not affected.</p></div>`}s===Et&&(window.__mizanRendered=!0),window.scrollTo(0,0)}function Kn(){let e=I("#offline-banner"),a=()=>{e.hidden=navigator.onLine};window.addEventListener("online",a),window.addEventListener("offline",a),a()}function Zn(){let e=I(".topbar");window.addEventListener("scroll",()=>e.classList.toggle("scrolled",window.scrollY>4),{passive:!0})}async function Xn(){if("serviceWorker"in navigator)try{let e=await navigator.serviceWorker.register("./service-worker.js");e.addEventListener("updatefound",()=>{let a=e.installing;a?.addEventListener("statechange",()=>{a.state==="installed"&&navigator.serviceWorker.controller&&x("MIZAN has been updated. Close and reopen the app to use the new version.")})})}catch(e){console.warn("Offline support could not start:",e)}}async function Jn(){document.title=K.name,Kn(),Zn();try{await ie(),await _t(),tt((await H())?.theme||Ka()),qt()}catch(e){I("#view").innerHTML=`<div class="empty"><h2>Storage is not available</h2>
      <p>${m(e.message)} On iPhone, turn off Private Browsing. Then reopen MIZAN.</p></div>`;return}window.addEventListener("hashchange",hn),await hn(),Xn(),window.__mizanReady=!0}Jn();
