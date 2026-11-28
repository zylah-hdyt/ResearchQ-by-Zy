import { SaveError, type DataBackend } from './backend';
import { storage } from './storage';

export const localBackend: DataBackend = {
  // Budgets saved before weekly budgets existed have no period: they are monthly.
  load: async (userId) => { const d = storage.getData(userId); return { ...d, budgets: d.budgets.map((b) => ({ ...b, period: b.period ?? 'monthly' })) }; },
  save: async (userId, _prev, next) => {
    // End-to-end tests (build mode "e2e" only) can switch saving off to exercise the offline path.
    // "1" = connection lost (retried later), "reject" = the server refuses the change.
    const fail = import.meta.env.MODE === 'e2e' ? localStorage.getItem('myfi.failSave') : null;
    if (fail) throw new SaveError('save failed (test)', fail !== 'reject');
    storage.saveData(userId, next);
  },
};
