/*
 * Einbau des Etappen-Widgets in eine fremde Seite (z. B. IONOS-Baukasten):
 *   <div id="etappen-widget"></div>
 *   <script src="https://maverick130491.github.io/rallye/embed.js"></script>
 * Legt das iframe an und passt seine Höhe an den Inhalt an. Änderungen am Widget brauchen
 * keinen neuen Einbau-Code – alles liegt hier auf GitHub.
 */
(function () {
  var script = document.currentScript;
  var base = script ? script.src.replace(/embed\.js(\?.*)?$/, "") : "https://maverick130491.github.io/rallye/";
  var origin = new URL(base).origin;
  var host = document.getElementById("etappen-widget");
  if (!host) {
    host = document.createElement("div");
    script.parentNode.insertBefore(host, script);
  }
  var frame = document.createElement("iframe");
  frame.src = base + "index.html";
  frame.title = "Rallye-Etappen";
  frame.setAttribute("loading", "lazy");
  frame.style.cssText = "width:100%;height:490px;border:0;border-radius:12px;background:#000;display:block";
  host.appendChild(frame);
  window.addEventListener("message", function (e) {
    if (e.origin === origin && e.source === frame.contentWindow && e.data && e.data.type === "etappen-height") {
      frame.style.height = e.data.height + "px";
    }
  });
})();
