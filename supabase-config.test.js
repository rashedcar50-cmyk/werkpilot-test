// TEST site only. Talks to the Supabase project WerkPilot-TEST, never to production.
// The publishable key of the test project is not stored in this repository: it is asked once per browser.
(function(){
  window.SUPABASE_URL = "https://stnobhrvehanvmtqirfg.supabase.co";
  var name = "wp_test_publishable_key", key = "";
  try { key = localStorage.getItem(name) || ""; } catch (e) {}
  window.SUPABASE_KEY = key;
  document.addEventListener("DOMContentLoaded", function(){
    var bar = document.createElement("div");
    bar.textContent = "TESTUMGEBUNG · WerkPilot-TEST · keine echten Daten";
    bar.style.cssText = "position:sticky;top:0;z-index:99999;background:#d32f2f;color:#fff;font:bold 14px sans-serif;text-align:center;padding:4px";
    document.body.prepend(bar);
    if (key) return;
    // No key yet: ask for it on the page (no browser dialog), then reload.
    var box = document.createElement("div");
    box.style.cssText = "position:fixed;inset:0;z-index:100000;background:#fff;display:flex;align-items:center;justify-content:center;font:16px sans-serif";
    box.innerHTML = '<div style="max-width:520px;padding:20px"><h2>WerkPilot TEST einrichten</h2>' +
      '<p>Publishable Key des Supabase-Projekts <b>WerkPilot-TEST</b> einfügen (Supabase → Connect / API Keys). <b>Niemals</b> den Secret Key.</p>' +
      '<input id="wpTestKey" autocomplete="off" style="width:100%;padding:10px;font:14px monospace" placeholder="sb_publishable_…">' +
      '<p id="wpTestKeyMsg" style="color:#d32f2f"></p><button id="wpTestKeySave" style="padding:10px 18px;font-size:16px">Speichern</button></div>';
    document.body.appendChild(box);
    document.getElementById("wpTestKeySave").onclick = function(){
      var v = document.getElementById("wpTestKey").value.trim(), bad = /secret|service_role/i.test(v);
      try { var p = JSON.parse(atob((v.split(".")[1] || "").replace(/-/g, "+").replace(/_/g, "/"))); if (p.role && p.role !== "anon") bad = true; } catch (e) {}
      if (!v || bad) { document.getElementById("wpTestKeyMsg").textContent = bad ? "Das ist ein geheimer Schlüssel. Bitte nur den Publishable Key (oder anon key) verwenden." : "Bitte den Schlüssel einfügen."; return; }
      try { localStorage.setItem(name, v); } catch (e) {}
      location.reload();
    };
  });
})();
