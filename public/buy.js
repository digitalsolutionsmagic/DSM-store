/* Disables a Buy button once its Payaion link has expired (links last 28 days).
   Update EXP when a link is renewed (keep in sync with the script at the bottom of public/index.html). */
(function(){
  var EXP={
"https://payaion.com/d/UF2Ps1JF7EEV": "2027-01-10T13:33:00Z",
"https://payaion.com/d/r_-qs0bnYkXL": "2027-01-10T13:34:00Z",
"https://payaion.com/d/vf88GlqGII4y": "2027-01-10T13:33:00Z",
"https://payaion.com/m/1ScH9t1z7xpA": "2027-01-10T13:32:00Z",
"https://payaion.com/m/k-wZAB2279Uc": "2027-01-10T13:32:00Z",
"https://payaion.com/m/hYameXb_kCLB": "2027-01-10T13:33:00Z",
"https://payaion.com/d/g6K8PA38L66D": "2027-01-10T13:34:00Z",
"https://payaion.com/d/2vtpHLHp-Pqj": "2027-01-10T13:33:00Z",
"https://payaion.com/d/y_JIStt_7_FT": "2027-01-10T13:33:00Z",
"https://payaion.com/m/xYGikvTRpv8Q": "2027-01-10T13:32:00Z",
"https://payaion.com/d/k6z7lrMgVnmQ": "2027-01-10T13:33:00Z",
"https://payaion.com/d/E5Nhyx9XFAhd": "2027-01-10T13:35:00Z",
"https://payaion.com/d/DqaUFeRVRC6O": "2027-01-10T13:33:00Z",
"https://payaion.com/d/eDboJfqkwphw": "2026-12-30T21:32:19Z",
"https://payaion.com/d/iIEQfJkqnaH1": "2027-01-02T04:31:18Z",
"https://payaion.com/d/ax7odFDsQ3j5": "2027-01-10T13:34:00Z",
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
