/* Disables a Buy button once its Payaion link has expired (links last 28 days).
   Update EXP when a link is renewed (keep in sync with the script at the bottom of public/index.html). */
(function(){
  var EXP={
"https://payaion.com/d/pEOaALT-9Mjo": "2026-12-30T05:57:28Z",
"https://payaion.com/d/_scNvS26eouS": "2026-12-30T05:57:08Z",
"https://payaion.com/d/g_0rIsBo9yZm": "2026-12-30T05:57:47Z",
"https://payaion.com/m/5w_GXEsZ5kkp": "2026-12-30T06:25:31Z",
"https://payaion.com/m/uNsNzkF2697j": "2026-12-30T06:25:34Z",
"https://payaion.com/m/dV2eJXp8LhyU": "2026-12-30T06:25:31Z",
"https://payaion.com/d/b72kcM1fVCYe": "2026-12-30T06:26:15Z",
"https://payaion.com/d/AwXSJo6bHuA1": "2026-12-30T06:27:02Z",
"https://payaion.com/d/TBJxE_cBIa0U": "2026-12-30T06:25:52Z",
"https://payaion.com/m/onoolzhFOCkL": "2026-12-30T06:26:13Z",
"https://payaion.com/d/2_xwmrsNKi3S": "2026-12-30T06:25:54Z",
"https://payaion.com/m/DpRVyUibeHfw": "2026-12-30T06:26:14Z",
"https://payaion.com/d/xtaxuXwCR9H0": "2026-12-30T06:25:52Z",
"https://payaion.com/d/eDboJfqkwphw": "2026-12-30T21:32:19Z",
"https://payaion.com/d/iIEQfJkqnaH1": "2027-01-02T04:31:18Z",
"https://payaion.com/d/86kMBgvM9ucD": "2027-01-03T14:26:00Z",
"https://payaion.com/d/RPw15c9xHq20": "2027-01-06T05:37:00Z",
"https://payaion.com/d/77Ij6Ejyhv-b": "2027-01-07T20:32:00Z",
"https://payaion.com/d/RaFxL7Mg1Fje": "2027-01-10T07:36:00Z"
};
  var now=Date.now();
  document.querySelectorAll("a.btn-buy[href]").forEach(function(a){
    var e=EXP[a.getAttribute("href")];
    if(e && now>Date.parse(e)-300000){a.removeAttribute("href");a.classList.add("off");a.textContent="Temporarily unavailable";}
  });
})();
