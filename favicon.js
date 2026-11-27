// Tab icon: Solo orange by default, the plan's own icon once we know the
// signed-in user's plan. Reads the small account cache written by nav.js (only from a
// verified session) so every page can colour the icon before Firebase loads.
(function () {
  var plan = null;
  try {
    var a = JSON.parse(localStorage.getItem("eat.account") || "null");
    plan = (a && a.plan) || localStorage.getItem("eat_tier");
  } catch (e) {}
  var href = ["power", "household", "lux"].indexOf(plan) >= 0 ? "icon-" + plan + ".png" : "icon-solo.png";
  var link = document.querySelector('link[rel="icon"]');
  if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
  link.href = href;
})();
