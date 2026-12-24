(function(){
  var key="irgeztne.site.theme";
  function isRu(){return (document.documentElement.lang||"").toLowerCase().indexOf("ru")===0;}
  function label(theme){return theme==="dark"?(isRu()?"Светлый режим":"Light mode"):(isRu()?"Тёмный режим":"Dark mode");}
  function icon(theme){return theme==="dark"?"☀":"☾";}
  function normalizeTheme(theme){return theme==="dark"?"dark":"light";}
  function saveTheme(theme){try{localStorage.setItem(key,theme);}catch(error){}}
  function decorateInternalLinks(theme){document.querySelectorAll("a[href]").forEach(function(link){var raw=link.getAttribute("href")||"";if(!raw||raw.charAt(0)==="#"||/^(mailto:|tel:|javascript:|data:)/i.test(raw))return;try{var url=new URL(raw,window.location.href);var sameOrigin=url.origin===window.location.origin;var sameFile=window.location.protocol==="file:"&&url.protocol==="file:";if(!sameOrigin&&!sameFile)return;if(!/\.html?$/i.test(url.pathname))return;url.searchParams.set("theme",theme);link.setAttribute("href",url.href);}catch(error){}});}
  function apply(theme,persist){theme=normalizeTheme(theme);var backgrounds=window.__IRGEZTNE_THEME_BACKGROUNDS__||{light:"#ffffff",dark:"#07111f"};document.documentElement.setAttribute("data-theme",theme);document.documentElement.style.colorScheme=theme;document.documentElement.style.backgroundColor=backgrounds[theme];if(document.body)document.body.setAttribute("data-theme",theme);if(persist)saveTheme(theme);document.querySelectorAll("[data-theme-toggle]").forEach(function(btn){var text=label(theme);btn.textContent=icon(theme);btn.setAttribute("aria-label",text);btn.setAttribute("title",text);});decorateInternalLinks(theme);}
  function ready(callback){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",callback,{once:true});else callback();}
  function initDocsSearchV096A(){
    var input=document.querySelector("[data-docs-search-v096a]");
    var results=document.querySelector("[data-docs-search-results-v096a]");
    var source=document.querySelector("[data-docs-search-index-v096a]");
    if(!input||!results||!source)return;
    var pages=[];try{pages=JSON.parse(source.textContent||"[]");}catch(error){pages=[];}
    var activeIndex=-1;
    function normalized(value){return String(value||"").toLocaleLowerCase().replace(/\s+/g," ").trim();}
    function close(){results.hidden=true;results.replaceChildren();input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");activeIndex=-1;}
    function options(){return Array.from(results.querySelectorAll("a[role=option]"));}
    function activate(next){var list=options();if(!list.length)return;activeIndex=(next+list.length)%list.length;list.forEach(function(item,index){item.setAttribute("aria-selected",index===activeIndex?"true":"false");});var active=list[activeIndex];active.id="docs-search-option-v096a-"+activeIndex;input.setAttribute("aria-activedescendant",active.id);active.scrollIntoView({block:"nearest"});}
    function open(){results.hidden=false;input.setAttribute("aria-expanded","true");}
    function render(){
      var query=normalized(input.value);results.replaceChildren();activeIndex=-1;
      if(query.length<2){close();return;}
      var matches=pages.map(function(page){var title=normalized(page.title);var summary=normalized(page.summary);var text=normalized(page.text);var score=(title.indexOf(query)!==-1?8:0)+(summary.indexOf(query)!==-1?4:0)+(text.indexOf(query)!==-1?1:0);return {page:page,score:score};}).filter(function(item){return item.score>0;}).sort(function(a,b){return b.score-a.score||String(a.page.title||"").localeCompare(String(b.page.title||""));}).slice(0,8);
      if(!matches.length){var empty=document.createElement("div");empty.className="docs-search-empty-v096a";empty.textContent=input.getAttribute("data-empty-label")||"Nothing found";results.appendChild(empty);open();return;}
      matches.forEach(function(match,index){var page=match.page||{};var link=document.createElement("a");link.href=page.href||"#";link.setAttribute("role","option");link.setAttribute("aria-selected","false");link.id="docs-search-option-v096a-"+index;var title=document.createElement("strong");title.textContent=page.title||page.href||"";link.appendChild(title);if(page.summary){var summary=document.createElement("small");summary.textContent=page.summary;link.appendChild(summary);}results.appendChild(link);});
      open();
    }
    input.addEventListener("input",render);
    input.addEventListener("focus",function(){if(normalized(input.value).length>=2)render();});
    input.addEventListener("keydown",function(event){var list=options();if(event.key==="ArrowDown"&&list.length){event.preventDefault();activate(activeIndex+1);}else if(event.key==="ArrowUp"&&list.length){event.preventDefault();activate(activeIndex<0?list.length-1:activeIndex-1);}else if(event.key==="Enter"&&activeIndex>=0&&list[activeIndex]){event.preventDefault();list[activeIndex].click();}else if(event.key==="Escape"){close();input.blur();}});
    document.addEventListener("click",function(event){if(!event.target.closest||!event.target.closest(".docs-header-search-v096a"))close();});
  }
  var saved=normalizeTheme(window.__IRGEZTNE_INITIAL_THEME__||document.documentElement.getAttribute("data-theme"));
  ready(function(){apply(saved,false);initDocsSearchV096A();});
  document.addEventListener("click",function(event){var btn=event.target.closest&&event.target.closest("[data-theme-toggle]");if(!btn)return;var next=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";apply(next,true);});
})();
