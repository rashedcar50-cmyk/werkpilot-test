// TEST site only. Talks to the Supabase project WerkPilot-TEST, never to production.
// The publishable key of the test project is not stored in this repository: it is asked once per browser.
(function(){
  window.SUPABASE_URL = "https://stnobhrvehanvmtqirfg.supabase.co";
  var name = "wp_test_publishable_key", key = "";
  try { key = localStorage.getItem(name) || ""; } catch (e) {}
  if (!key) {
    key = (window.prompt("WerkPilot TEST: Publishable Key des Supabase-Projekts WerkPilot-TEST einfügen (Supabase > Connect / API Keys). Kein Secret Key!") || "").trim();
    if (/secret|service_role/i.test(key)) { key = ""; window.alert("Das ist ein geheimer Schlüssel. Bitte nur den Publishable Key verwenden."); }
    try { if (key) localStorage.setItem(name, key); } catch (e) {}
  }
  window.SUPABASE_KEY = key;
  document.addEventListener("DOMContentLoaded", function(){
    var bar = document.createElement("div");
    bar.textContent = "TESTUMGEBUNG · WerkPilot-TEST · keine echten Daten";
    bar.style.cssText = "position:sticky;top:0;z-index:99999;background:#d32f2f;color:#fff;font:bold 14px sans-serif;text-align:center;padding:4px";
    document.body.prepend(bar);
  });
})();
