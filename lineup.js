/* Jack's live music lineup (from Jack's posted schedule). All shows 6:30 – 9:30pm on the patio.
   To update: add or remove lines below. Dates are YYYY-MM-DD. Past dates hide automatically. */
window.JACKS_LINEUP = [
  ["2026-11-28","Matthew Auston"],
  ["2026-12-04","CC & Raffia"],
  ["2027-01-01","Jaxon Jones Solo"],
  ["2027-01-08","Tom Solis"],
  ["2027-01-09","Virginia James"],
  ["2027-01-15","Matthew Auston"],
  ["2027-01-16","Echoes of Cadence"],
  ["2027-01-22","CC & Raffia"],
  ["2027-01-23","Just Joe"],
  ["2027-01-30","Nathan James"],
  ["2027-02-05","Jaxon Jones Solo"],
  ["2027-02-06","Virginia James"],
  ["2027-02-12","Tom Solis"],
  ["2027-02-13","Echoes of Cadence"],
  ["2027-02-19","CC & Raffia"],
  ["2027-02-20","Just Joe"],
  ["2027-02-26","Matthew Auston"],
  ["2027-02-27","Nathan James"],
  ["2027-03-05","Jaxon Jones Solo"],
  ["2027-03-06","Virginia James"],
  ["2027-03-12","Tom Solis"],
  ["2027-03-13","Matthew Auston"],
  ["2027-03-19","CC & Raffia"],
  ["2027-03-20","Echoes of Cadence"],
  ["2027-03-26","Nathan James"],
  ["2027-03-27","Just Joe"]
].map(([d,a])=>({date:d,artist:a}));
window.jacksShows = function(artist){
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles'}).format(new Date());
  return window.JACKS_LINEUP.filter(s=>s.date>=today && (!artist || s.artist===artist));
};
window.jacksShowLabel = function(s, opts){
  const d = new Date(s.date+'T12:00:00');
  return d.toLocaleDateString('en-US', Object.assign({weekday:'short',month:'short',day:'numeric'}, opts||{}));
};
