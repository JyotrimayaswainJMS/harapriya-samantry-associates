export function yearsInPractice(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone:'Asia/Kolkata', year:'numeric', month:'numeric', day:'numeric'
  }).formatToParts(now);
  const {year,month,day}=Object.fromEntries(parts.map(p=>[p.type,Number(p.value)]));
  return Math.max(0,year-1995-Number(month<7 || (month===7 && day<27)));
}
