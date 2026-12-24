/* Set measurementId to your GA4 web stream ID (G-...). No data is sent until configured. */
window.EBP_ANALYTICS_CONFIG = { measurementId: "" };
(function(){
  const id=window.EBP_ANALYTICS_CONFIG.measurementId;
  if(!/^G-[A-Z0-9]+$/i.test(id)) return;
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag=gtag;
  gtag('js',new Date());
  gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s);
  const page=location.pathname;
  const params=new URLSearchParams(location.search);
  const safeId=(v)=>/^[a-z0-9_-]{1,60}$/i.test(v||'')?v:undefined;
  const base={page_path:page,page_title:document.title,exam:safeId(params.get('exam')),test_id:safeId(params.get('test')),mock_number:safeId(params.get('mock'))};
  function track(name,extra){gtag('event',name,Object.assign({},base,extra||{}));}
  window.EBPAnalytics={track};
  track('page_view');
  let searchTimer;
  document.addEventListener('input',function(e){
    if(!e.target.matches('#search'))return;
    clearTimeout(searchTimer);
    const q=e.target.value.trim().toLowerCase();
    if(!q)return;
    searchTimer=setTimeout(function(){
      // Only report catalog terms, never arbitrary user-entered text.
      const allowed=['ssc','cgl','chsl','mts','railway','ntpc','group d','bihar','bpsc','ctet','science','biology','chemistry','physics','class 10','police','pyq'];
      const terms=allowed.filter(t=>q.includes(t));
      track('catalog_search',{search_category:terms.length?terms.join(','):'other'});
    },800);
  });
})();