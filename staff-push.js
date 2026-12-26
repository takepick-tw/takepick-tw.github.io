/* TakePick 선생님·조교 앱: 학생 오류 신고 알림 (OneSignal 태그 tp_role = teacher / ta) */
(function () {
  const APP = '2ffbc03b-4cef-4be0-800b-866163cc3b61';
  let OS = null, ready = null;
  function load() {
    if (ready) return ready;
    ready = new Promise(res => {
      window.OneSignalDeferred = window.OneSignalDeferred || [];
      const sc = document.createElement('script');
      sc.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; sc.defer = true;
      sc.onerror = () => res(null);
      document.head.appendChild(sc);
      OneSignalDeferred.push(async function (O) {
        try { await O.init({ appId: APP, serviceWorkerPath: 'OneSignalSDKWorker.js', serviceWorkerParam: { scope: '/' } }); OS = O; } catch (e) {}
        res(OS);
      });
      setTimeout(() => res(OS), 8000);
    });
    return ready;
  }
  const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const key = role => 'tp.staffpush.' + role;
  async function tag(role, id) {
    try { await OS.login('staff-' + role + '-' + id); await OS.User.addTags({ tp_role: role }); } catch (e) {}
  }
  /* 상태: 'ios-install' | 'unsupported' | 'on' | 'off' | 'denied' */
  async function state(role, id) {
    if (isIOS && !standalone()) return 'ios-install';
    const O = await load();
    if (!O) return 'unsupported';
    let perm = false, native = 'default';
    try { perm = O.Notifications.permission; native = O.Notifications.permissionNative; } catch (e) {}
    if (native === 'denied') return 'denied';
    if (perm && localStorage.getItem(key(role))) { tag(role, id); return 'on'; }
    return 'off';
  }
  async function enable(role, id) {
    const O = await load();
    if (!O) throw new Error('알림을 불러오지 못했어요. 잠시 후 다시 해 주세요.');
    await O.Notifications.requestPermission();
    if (!O.Notifications.permission) throw new Error('알림이 허용되지 않았어요. 휴대폰 설정에서 이 앱의 알림을 켜 주세요.');
    await tag(role, id);
    localStorage.setItem(key(role), '1');
  }
  /* 카드 HTML을 el 안에 그려요 */
  async function render(el, role, id) {
    if (!el) return;
    const s = await state(role, id);
    const msg = {
      'ios-install': '아이폰은 Safari에서 <b>공유(□↑) → 홈 화면에 추가</b>로 설치한 앱에서만 알림을 켤 수 있어요.',
      'unsupported': '이 브라우저에서는 알림을 켤 수 없어요. 휴대폰 Chrome(안드로이드)이나 홈 화면 앱(아이폰)에서 열어 주세요.',
      'denied': '알림이 차단되어 있어요. 휴대폰 설정 > 알림에서 이 앱(또는 Chrome)의 알림을 허용해 주세요.',
      'on': '🔔 학생 오류 신고가 들어오면 바로 알림이 와요.',
      'off': '학생이 문제 오류를 신고하면 이 기기로 바로 알려 드려요.'
    }[s];
    el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:14px;line-height:1.5">${msg}</span>${s === 'off' ? '<button class="btn sm" type="button" data-sp>🔔 신고 알림 받기</button>' : ''}</div>`;
    const b = el.querySelector('[data-sp]');
    if (b) b.onclick = async () => {
      b.disabled = true;
      try { await enable(role, id); render(el, role, id); }
      catch (e) { b.disabled = false; const p = document.createElement('p'); p.style.cssText = 'margin:6px 0 0;font-size:13px;color:#e5484d'; p.textContent = e.message; el.appendChild(p); }
    };
  }
  window.TPStaffPush = { render: render };
})();
