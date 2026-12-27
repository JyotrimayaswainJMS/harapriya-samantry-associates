export const firm = {
  firmId: 'hs-associates',
  name: 'Harapriya Samantry & Associates',
  logo: './assets/hs-emblem.png',
  colors: { navy:'#080840', dark:'#003b71', blue:'#98bfe5', gold:'#bf974a' },
  languages: ['en','or'],
  features: {
    portal:true, dashboard:true, articles:true, cases:true, hearings:true,
    approvals:true, associates:true, workload:true, reports:true, audit:true, settings:true,
  },
  owner: { id:'principal', name:'Harapriya Samantry' },
  associates: [
    {id:'chinmaya', name:'Chinmaya'},
    {id:'bikash', name:'Bikash'},
    {id:'shilpa', name:'Shilpa'},
  ],
};
