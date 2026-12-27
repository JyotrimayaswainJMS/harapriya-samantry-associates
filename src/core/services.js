import {Access,can,availableModules,Role} from './access.js';
import {publicUser} from './models.js';

export function portalService(firm,{staff,session}) {
  async function snapshot() {
    const [identity,people] = await Promise.all([session.current(),staff.list()]);
    const users = people.filter(u=>can(firm,u,Access.STAFF));
    const user = users.find(u=>u.id===identity.userId && u.firmId===identity.firmId)
      ?? publicUser(firm.firmId);
    return {user,users,pages:availableModules(firm,user),canGrant:can(firm,user,Access.GRANT)};
  }
  return {
    snapshot,
    async login(id) {
      const {users} = await snapshot();
      if (!users.some(u=>u.id===id)) throw Error('Unknown demo user');
      await session.login(id);
    },
    async logout() { await session.logout(); },
    async setAdmin(id,enabled) {
      const {users,canGrant} = await snapshot();
      if (!canGrant || typeof enabled!=='boolean' ||
          !users.some(u=>u.id===id && u.role===Role.ASSOCIATE)) throw Error('Permission denied');
      await staff.setAdmin(id,enabled);
    },
  };
}
