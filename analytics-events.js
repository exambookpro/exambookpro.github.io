/* ExamBook Pro: aggregate analytics; never send raw search text or answers. */
(function(){
'use strict';
function send(name,params){try{if(typeof window.gtag==='function')window.gtag('event',name,params||{});}catch(e){}}
function clean(v){return String(v||'').replace(/[^a-zA-Z0-9 _.-]/g,'').slice(0,80);}
window.EBPAnalytics={
 start:function(exam,test){send('test_start',{exam_name:clean(exam),test_name:clean(test)});},
 complete:function(exam,test){send('test_complete',{exam_name:clean(exam),test_name:clean(test)});}
};
var timer,last='';
var rules=[[/ctet|tet/i,'CTET'],[/bpsc/i,'BPSC'],[/ssc/i,'SSC'],[/railway|rrb|ntpc/i,'Railway'],[/bihar.*board|bseb/i,'Bihar Board'],[/bihar.*police/i,'Bihar Police'],[/science|vigyan|विज्ञान/i,'Science'],[/math|ganit|गणित/i,'Maths'],[/english|अंग्रेजी/i,'English'],[/hindi|हिंदी/i,'Hindi'],[/cdp|child development/i,'CDP'],[/current affairs|करंट अफेयर्स/i,'Current Affairs'],[/reasoning/i,'Reasoning'],[/class\s*10|कक्षा\s*10/i,'Class 10']];
document.addEventListener('input',function(e){var el=e.target;if(!el||!el.matches||!el.matches('input[type="search"], input#search, input[placeholder*="Search"], input[placeholder*="search"]'))return;clearTimeout(timer);var q=el.value.trim();if(q.length<2){last='';return;}timer=setTimeout(function(){var hit=rules.find(function(r){return r[0].test(q)});var category=hit?hit[1]:'Other';if(category!==last){send('view_search_results',{search_term:category});last=category;}},800);});
})();
