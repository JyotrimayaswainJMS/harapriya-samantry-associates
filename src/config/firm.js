export const firm = {
  firmId: 'hs-associates',
  name: 'Harapriya Samantaray & Associates',
  logo: new URL('../assets/hs.svg', import.meta.url).href,
  whatsapp: '+91 9348153726',
  colors: { navy:'#080840', dark:'#003b71', blue:'#98bfe5', gold:'#bf974a' },
  languages: ['en','or'],
  features: {
    portal:true, dashboard:true, articles:true, cases:true, hearings:true,
    approvals:true, associates:true, workload:true, reports:true, audit:true, settings:true,
  },
  owner: { id:'principal', name:'Harapriya Samantaray' },
  associates: [
    {id:'chinmaya', name:'Chinmaya'},
    {id:'bikash', name:'Bikash'},
    {id:'shilpa', name:'Shilpa'},
    {id:'diptimayee', name:'Diptimayee'},
  ],
  demoAssignments: {
    chinmaya:[101,104,107,110],
    bikash:[102,105,108],
    shilpa:[103,106,109],
    diptimayee:[111,112,113],
  },
};
