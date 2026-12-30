export const origin = 'https://harapriya-samantry-associates.vercel.app';

export const libraryMeta = {
  en: {
    title:'Indian Law Articles & Guides',
    description:'Read practical guides to Indian law on family disputes, women’s rights, online fraud, consumer protection and legal aid, with links to official sources.'
  },
  or: {
    title:'ଭାରତୀୟ ଆଇନ ସମ୍ପର୍କିତ ପ୍ରବନ୍ଧ',
    description:'ପାରିବାରିକ ବିବାଦ, ମହିଳାଙ୍କ ଅଧିକାର, ଅନଲାଇନ୍ ଠକେଇ, ଖାଉଟି ସୁରକ୍ଷା ଓ ଆଇନ ସହାୟତା ବିଷୟରେ ଓଡ଼ିଆରେ ପଢ଼ନ୍ତୁ। ସାଙ୍ଗରେ ରହିଛି ସରକାରୀ ତଥ୍ୟସୂତ୍ର।'
  }
};

export function pagePath(lang, article) {
  const prefix = lang === 'or' ? '/or/' : '/';
  if (!article) return prefix;
  return prefix + 'articles/' + (article === 'all' ? '' : article + '/');
}

export function readRoute({pathname, search}) {
  const query = new URLSearchParams(search);
  const parts = pathname.split('/').filter(Boolean);
  const odia = parts[0] === 'or';
  if (odia) parts.shift();
  const lang = odia || query.get('lang') === 'or' ? 'or' : 'en';
  const article = query.get('article') || (parts[0] === 'articles' ? parts[1] || 'all' : null);
  return {lang, article, staff: parts[0] === 'staff' || query.has('staff')};
}
