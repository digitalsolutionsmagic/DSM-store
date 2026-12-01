/* Disables a Buy button once its Payaion link has expired (links last 28 days).
   Update EXP when a link is renewed (keep in sync with the script at the bottom of public/index.html). */
(function(){
  var EXP={
"https://payaion.com/d/fFNQ1PLY3Yyk": "2026-12-07T06:43:00Z",
"https://payaion.com/d/_h6LU3wdyZnG": "2026-12-07T06:47:00Z",
"https://payaion.com/d/ZecHUMBMZeCs": "2026-12-07T06:51:00Z",
"https://payaion.com/m/dOYxSnIujENd": "2026-12-09T17:00:00Z",
"https://payaion.com/m/wDE35mjpYBQF": "2026-12-09T17:00:00Z",
"https://payaion.com/m/LwgpLw1ZVWU5": "2026-12-13T06:00:00Z",
"https://payaion.com/m/nmZqztysAiOi": "2026-12-17T06:30:00Z",
"https://payaion.com/m/G5JzEGfU2ueG": "2026-12-18T08:00:00Z",
"https://payaion.com/m/QfT6PRkEig-s": "2026-12-18T08:00:00Z",
"https://payaion.com/m/jJV4tP3Tol__": "2026-12-18T08:00:00Z",
"https://payaion.com/m/Uvbcf7HTiKkz": "2026-12-18T08:00:00Z",
"https://payaion.com/m/_uT-7hjdHDzc": "2026-12-18T08:00:00Z",
"https://payaion.com/d/8uXZkZY-0wJs": "2026-12-18T18:00:00Z"
};
  var now=Date.now();
  document.querySelectorAll("a.btn-buy[href]").forEach(function(a){
    var e=EXP[a.getAttribute("href")];
    if(e && now>Date.parse(e)-300000){a.removeAttribute("href");a.classList.add("off");a.textContent="Temporarily unavailable";}
  });
})();
