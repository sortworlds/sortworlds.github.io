// Yerel bildirimler (sunucusuz). Günde en fazla 1 bildirim, hepsi akşam 19:00'da.
// Uygulama her açıldığında ve arka plana geçtiğinde plan baştan kurulur.
(function () {
  const C = window.Capacitor;
  const native = !!(C && C.isNativePlatform && C.isNativePlatform());
  const LN = native ? ((C.Plugins && C.Plugins.LocalNotifications) || (C.registerPlugin && C.registerPlugin('LocalNotifications'))) : null;
  const HOUR = 19;
  const IDS = [101, 102, 103, 104];

  function at(daysAhead, hour) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    d.setHours(hour == null ? HOUR : hour, 0, 0, 0);
    return d;
  }
  function dayKey(d) { return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }

  // Plan: hangi gün, hangi mesaj. Öncelik sırası: etkinlik bitişi > sıralama kapanışı > geri dön.
  function plan(ctx) {
    const now = new Date(), out = [], used = {};
    const add = (id, when, title, body) => {
      if (when <= now) return;
      const k = dayKey(when);
      if (used[k]) return;
      used[k] = 1;
      out.push({ id, title, body, schedule: { at: when, allowWhileIdle: true } });
    };
    // Kış etkinliği: son gün (7 Ocak) akşamı, etkinlik açıksa.
    if (ctx.eventActive) {
      const y = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
      add(104, new Date(y, 0, 7, HOUR, 0, 0, 0), ctx.t('ntfEventT', { w: ctx.eventWorld }), ctx.t('ntfEventB'));
    }
    // Haftalık sıralama: pazar akşamı (sıfırlanma pazartesi 00:00 UTC), profili olana.
    if (ctx.hasProfile) {
      const d = at(0);
      d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
      if (d <= now) d.setDate(d.getDate() + 7);
      add(103, d, ctx.t('ntfWeekT'), ctx.t('ntfWeekB'));
    }
    // Geri dön: 1 ve 3 gün sonra.
    add(101, at(1), ctx.t('ntfBack1T', { w: ctx.world }), ctx.t('ntfBack1B'));
    add(102, at(3), ctx.t('ntfBack3T'), ctx.t('ntfBack3B'));
    return out;
  }

  const Notify = {
    available: !!LN,
    async status() {
      if (!LN) return 'unavailable';
      try { const r = await LN.checkPermissions(); return r.display; } catch (e) { return 'unavailable'; }
    },
    async request() {
      if (!LN) return 'unavailable';
      try { const r = await LN.requestPermissions(); return r.display; } catch (e) { return 'denied'; }
    },
    async clear() {
      if (!LN) return;
      try { await LN.cancel({ notifications: IDS.map((id) => ({ id })) }); } catch (e) {}
    },
    async reschedule(ctx) {
      if (!LN) return [];
      await Notify.clear();
      if (!ctx.enabled) return [];
      if ((await Notify.status()) !== 'granted') return [];
      const list = plan(ctx);
      try { if (list.length) await LN.schedule({ notifications: list }); } catch (e) {}
      return list;
    },
    onTap(fn) {
      if (!LN) return;
      try { LN.addListener('localNotificationActionPerformed', (a) => fn(a && a.notification && a.notification.id)); } catch (e) {}
    },
    _plan: plan,
  };
  window.Notify = Notify;
})();
