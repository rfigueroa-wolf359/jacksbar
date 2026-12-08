/* Lakeside live music lineup (from Lakeside posted schedule). All shows 6:30 – 9:30pm on the patio.
   To update: add or remove lines below. Dates are YYYY-MM-DD. Past dates hide automatically. */
window.SITE_LINEUP = [
  ["2026-11-28","Acoustic Duo"],
  ["2026-12-04","House Duo"],
  ["2027-01-01","Solo Guitar"],
  ["2027-01-08","Singer-Songwriter"],
  ["2027-01-09","Jazz Trio"],
  ["2027-01-15","Acoustic Duo"],
  ["2027-01-16","Live Band"],
  ["2027-01-22","House Duo"],
  ["2027-01-23","Open Mic Night"],
  ["2027-01-30","Country Night"],
  ["2027-02-05","Solo Guitar"],
  ["2027-02-06","Jazz Trio"],
  ["2027-02-12","Singer-Songwriter"],
  ["2027-02-13","Live Band"],
  ["2027-02-19","House Duo"],
  ["2027-02-20","Open Mic Night"],
  ["2027-02-26","Acoustic Duo"],
  ["2027-02-27","Country Night"],
  ["2027-03-05","Solo Guitar"],
  ["2027-03-06","Jazz Trio"],
  ["2027-03-12","Singer-Songwriter"],
  ["2027-03-13","Acoustic Duo"],
  ["2027-03-19","House Duo"],
  ["2027-03-20","Live Band"],
  ["2027-03-26","Country Night"],
  ["2027-03-27","Open Mic Night"]
].map(([d,a])=>({date:d,artist:a}));
window.showsUpcoming = function(artist){
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles'}).format(new Date());
  return window.SITE_LINEUP.filter(s=>s.date>=today && (!artist || s.artist===artist));
};
window.showLabel = function(s, opts){
  const d = new Date(s.date+'T12:00:00');
  return d.toLocaleDateString('en-US', Object.assign({weekday:'short',month:'short',day:'numeric'}, opts||{}));
};
