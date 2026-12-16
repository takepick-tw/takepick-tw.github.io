/* 택원쌤 관절 캐릭터 애니메이션 (정답 20종 · 오답 20종)
   사용: TPChar(요소, '동작 이름', {w: 폭}) → {stop}
   무작위: TPPick('ok' | 'no') → 동작 이름 (한 바퀴 돌기 전엔 같은 동작이 다시 안 나옴)
   FACES = {grin, smile, sad, wow} 이미지 주소를 먼저 정해 둔다 (없으면 ch-이름.webp) */
(function () {
  const INK = '#121a3a', GROUND = 244;
  const ST = { N: [100, 128], H: [100, 190], eL: [86, 162], hL: [82, 192], eR: [114, 162], hR: [118, 192], kL: [93, 215], fL: [88, 242], kR: [107, 215], fR: [112, 242], r: 0, hy: 0, gx: 0, gy: 0, gr: 0, gs: 1 };
  const PT = ['N', 'H', 'eL', 'hL', 'eR', 'hR', 'kL', 'fL', 'kR', 'fR'];
  const P = o => Object.assign({}, ST, o || {});
  const sh = (p, dx, dy) => { const o = Object.assign({}, p); PT.forEach(k => { o[k] = [p[k][0] + dx, p[k][1] + dy]; }); return o; };
  const mir = p => { const o = Object.assign({}, p), m = a => [200 - a[0], a[1]];
    o.N = m(p.N); o.H = m(p.H); o.eL = m(p.eR); o.hL = m(p.hR); o.eR = m(p.eL); o.hR = m(p.hL); o.kL = m(p.kR); o.fL = m(p.fR); o.kR = m(p.kL); o.fR = m(p.fL); o.r = -(p.r || 0); o.gx = -(p.gx || 0); o.gr = -(p.gr || 0); return o; };
  /* 자주 쓰는 팔·다리 */
  const UP = { eL: [72, 106], hL: [54, 78], eR: [128, 106], hR: [146, 78] };
  const TPOSE = { eL: [74, 138], hL: [50, 138], eR: [126, 138], hR: [150, 138] };
  const HIPS = { eL: [76, 160], hL: [90, 184], eR: [124, 160], hR: [110, 184] };
  const CROUCH = { N: [100, 140], H: [100, 202], kL: [84, 222], fL: [86, 244], kR: [116, 222], fR: [114, 244] };
  const KNEEL = { N: [100, 160], H: [100, 212], kL: [88, 240], fL: [80, 246], kR: [112, 240], fR: [120, 246] };
  const SIT = { N: [100, 176], H: [100, 236], kL: [74, 212], fL: [64, 244], kR: [126, 212], fR: [136, 244] };
  const LIE = { gr: -90, gx: 22, gy: 74 }; /* 몸 전체를 발 기준으로 눕힘 */

  const A = {};
  const def = (name, o) => { A[name] = o; };

  /* ======================= 정답 20종 ======================= */
  def('c01', { t: '신나는 춤', face: 'grin', ov: 'blush', loop: 1, fx: [['🎵', 34, 70], ['✨', 166, 64]], frames: [
    [P({ N: [97, 128], H: [95, 190], eL: [70, 112], hL: [48, 86], eR: [126, 152], hR: [150, 140], kL: [86, 214], fL: [80, 242], kR: [104, 214], fR: [114, 242], r: -10 }), 380],
    [P({ N: [100, 138], H: [100, 200], eL: [78, 152], hL: [70, 176], eR: [128, 118], hR: [152, 94], kL: [80, 222], fL: [82, 244], kR: [120, 222], fR: [118, 244] }), 380],
    [P({ N: [103, 128], H: [105, 190], eL: [74, 152], hL: [50, 140], eR: [130, 112], hR: [152, 86], kL: [96, 214], fL: [86, 242], kR: [114, 214], fR: [120, 242], r: 10 }), 380],
    [P({ N: [100, 138], H: [100, 200], eL: [72, 118], hL: [48, 94], eR: [122, 152], hR: [130, 176], kL: [80, 222], fL: [82, 244], kR: [120, 222], fR: [118, 244] }), 380],
    [sh(P(Object.assign({}, UP, { kL: [90, 200], fL: [84, 226], kR: [110, 200], fR: [116, 226] })), 0, -16), 300],
    [P({ N: [100, 134], H: [100, 196], kL: [86, 218], fL: [84, 243], kR: [114, 218], fR: [116, 243] }), 260]] });
  def('c02', { t: '만세 점프', face: 'grin', ov: 'blush', loop: 1, eff: ['confetti'], frames: [
    [P(Object.assign({}, UP, CROUCH)), 260],
    [sh(P({ eL: [68, 100], hL: [46, 70], eR: [132, 100], hR: [154, 70], kL: [94, 210], fL: [90, 236], kR: [106, 210], fR: [110, 236] }), 0, -36), 300],
    [P(Object.assign({}, UP, CROUCH)), 240]] });
  def('c03', { t: '머리 위 박수', face: 'grin', ov: 'blush', loop: 1, fx: [['👏', 100, 30, 26]], frames: [
    [P({ eL: [74, 104], hL: [70, 70], eR: [126, 104], hR: [130, 70] }), 170],
    [P({ N: [100, 131], H: [100, 192], eL: [84, 100], hL: [98, 62], eR: [116, 100], hR: [102, 62] }), 170]] });
  def('c04', { t: '엄지 척', face: 'smile', ov: 'blush', loop: 1, props: [['👍', 'hR', 8, -4, 26]], frames: [
    [P({ eL: [76, 160], hL: [90, 184], eR: [130, 152], hR: [146, 128], r: 4 }), 260],
    [P({ N: [101, 130], eL: [76, 160], hL: [90, 184], eR: [132, 140], hR: [150, 112], r: 8 }), 260]] });
  def('c06', { t: '머리 위 하트', face: 'grin', ov: 'blush', loop: 1, eff: ['hearts'], frames: [
    [P({ eL: [66, 84], hL: [96, 42], eR: [134, 84], hR: [104, 42] }), 320],
    [P({ N: [100, 132], H: [100, 194], eL: [64, 88], hL: [96, 46], eR: [136, 88], hR: [104, 46], kL: [90, 218], kR: [110, 218] }), 320]] });
  def('c07', { t: '태권 발차기', face: 'grin', ov: 'blush', loop: 1, fx: [['💥', 168, 196, 22]], frames: [
    [P({ eL: [80, 150], hL: [90, 134], eR: [120, 150], hR: [110, 134] }), 260],
    [P({ N: [94, 130], H: [98, 190], eL: [72, 142], hL: [52, 150], eR: [126, 140], hR: [146, 128], kR: [126, 196], fR: [156, 192], kL: [94, 216], fL: [92, 242], r: -8 }), 260],
    [P({ eL: [80, 150], hL: [90, 134], eR: [120, 150], hR: [110, 134] }), 260],
    [mir(P({ N: [94, 130], H: [98, 190], eL: [72, 142], hL: [52, 150], eR: [126, 140], hR: [146, 128], kR: [126, 196], fR: [156, 192], kL: [94, 216], fL: [92, 242], r: -8 })), 260]] });
  def('c08', { t: '빙글빙글 회전', face: 'grin', ov: 'blush', loop: 1, fx: [['💫', 40, 70], ['💫', 160, 70]], frames: [
    [P(Object.assign({}, TPOSE, { gs: 1 })), 200], [P(Object.assign({}, TPOSE, { gs: -1 })), 200],
    [P(Object.assign({}, TPOSE, { gs: 1 })), 200], [P(Object.assign({}, TPOSE, { gs: -1 })), 200],
    [P(Object.assign({}, UP, { gs: 1 })), 500]] });
  def('c09', { t: '공중제비', face: 'grin', ov: 'blush', loop: 0, gc: [100, 180], frames: [
    [P(Object.assign({}, UP)), 300],
    [P(Object.assign({}, UP, CROUCH)), 220],
    [P(Object.assign({ gy: -50, gr: -180 }, { kL: [90, 200], fL: [100, 214], kR: [110, 200], fR: [100, 214], eL: [84, 150], hL: [94, 180], eR: [116, 150], hR: [106, 180] })), 260],
    [P(Object.assign({ gy: -10, gr: -360 }, CROUCH, UP)), 220],
    [P(Object.assign({ gr: -360 }, UP)), 300]], after: 'c09b' });
  def('c09b', { face: 'grin', ov: 'blush', loop: 1, eff: ['confetti'], frames: [
    [P(Object.assign({}, UP)), 300], [P(Object.assign({ N: [100, 132], H: [100, 194] }, UP)), 300]] });
  def('c10', { t: '어깨춤', face: 'smile', ov: 'blush', loop: 1, fx: [['🎶', 40, 74]], frames: [
    [P({ eL: [76, 142], hL: [88, 130], eR: [124, 156], hR: [112, 150], r: -7, kL: [90, 214], kR: [110, 216] }), 170],
    [P({ eL: [76, 156], hL: [88, 150], eR: [124, 142], hR: [112, 130], r: 7, kL: [90, 216], kR: [110, 214] }), 170]] });
  def('c12', { t: '예스! 주먹 불끈', face: 'grin', ov: 'blush', loop: 1, props: [['YES!', 'hR', 14, -14, 18]], frames: [
    [P({ eL: [78, 160], hL: [90, 182], eR: [130, 104], hR: [140, 74] }), 260],
    [P(Object.assign({ eL: [78, 160], hL: [90, 182], eR: [128, 172], hR: [124, 146], r: 6 }, CROUCH)), 220]] });
  def('c13', { t: '디스코 포인트', face: 'smile', ov: 'blush', loop: 1, fx: [['🪩', 100, 26, 28]], frames: [
    [P({ H: [96, 190], eL: [78, 162], hL: [90, 184], eR: [128, 108], hR: [152, 72], kL: [86, 214], fL: [80, 242], r: -6 }), 300],
    [P({ H: [104, 190], eL: [78, 162], hL: [90, 184], eR: [118, 168], hR: [62, 202], kR: [114, 214], fR: [120, 242], r: 6 }), 300]] });
  def('c14', { t: '로봇 춤', face: 'smile', ov: '', loop: 1, step: 1, fx: [['🤖', 40, 70]], frames: [
    [P({ eL: [70, 140], hL: [70, 112], eR: [130, 140], hR: [130, 168] }), 260],
    [P({ eL: [70, 140], hL: [70, 168], eR: [130, 140], hR: [130, 112], r: 10 }), 260],
    [P({ eL: [70, 140], hL: [44, 140], eR: [130, 140], hR: [156, 140], r: 0, kL: [86, 216], fL: [86, 242], kR: [114, 216], fR: [114, 242] }), 260],
    [P({ eL: [70, 140], hL: [70, 112], eR: [130, 140], hR: [130, 112], r: -10 }), 260]] });
  def('c15', { t: '트로피 번쩍', face: 'grin', ov: 'blush', loop: 1, eff: ['confetti'], props: [['🏆', 'mid', 0, -14, 32]], frames: [
    [P({ eL: [74, 100], hL: [92, 56], eR: [126, 100], hR: [108, 56] }), 300],
    [sh(P({ eL: [74, 100], hL: [92, 56], eR: [126, 100], hR: [108, 56] }), 0, -10), 300]] });
  def('c16', { t: '폭죽 팡팡', face: 'wow', ov: 'blush', loop: 1, eff: ['confetti'], fx: [['🎉', 36, 60, 26], ['🎊', 164, 60, 26]], frames: [
    [P(Object.assign({ eL: [84, 150], hL: [94, 136], eR: [116, 150], hR: [106, 136] }, CROUCH)), 260],
    [P({ eL: [66, 116], hL: [40, 98], eR: [134, 116], hR: [160, 98], face: 'grin' }), 300],
    [P({ eL: [70, 110], hL: [50, 84], eR: [130, 110], hR: [150, 84], face: 'grin' }), 300]] });
  def('c17', { t: '에어 기타', face: 'grin', ov: '', loop: 1, props: [['🎸', 'H', -6, -2, 40]], fx: [['🎵', 160, 70]], frames: [
    [P({ N: [100, 134], H: [100, 196], eL: [78, 160], hL: [70, 186], eR: [118, 170], hR: [108, 192], kL: [80, 220], fL: [76, 244], kR: [120, 220], fR: [124, 244], r: -12, hy: 2 }), 140],
    [P({ N: [100, 136], H: [100, 198], eL: [78, 160], hL: [70, 186], eR: [120, 176], hR: [112, 204], kL: [80, 222], fL: [76, 244], kR: [120, 222], fR: [124, 244], r: 6, hy: 6 }), 140]] });
  def('c18', { t: '골반 흔들기', face: 'smile', ov: 'blush', loop: 1, fx: [['✨', 40, 70], ['✨', 160, 80]], frames: [
    [P(Object.assign({}, HIPS, { H: [90, 190], kL: [82, 214], fL: [84, 242], kR: [100, 216], fR: [110, 242], r: -5 })), 220],
    [P(Object.assign({}, HIPS, { H: [110, 190], kL: [100, 216], fL: [90, 242], kR: [118, 214], fR: [116, 242], r: 5 })), 220]] });
  def('c19', { t: '깡총깡총', face: 'grin', ov: 'blush', loop: 1, frames: [
    [P({ gx: -24, eL: [80, 150], hL: [70, 132], eR: [120, 166], hR: [126, 190], kR: [112, 204], fR: [118, 222] }), 220],
    [P({ gx: -8, gy: -14, eL: [80, 150], hL: [70, 132], eR: [120, 166], hR: [126, 190], kR: [112, 204], fR: [118, 222] }), 220],
    [P({ gx: 8, eL: [80, 166], hL: [74, 190], eR: [120, 150], hR: [130, 132], kL: [88, 204], fL: [82, 222] }), 220],
    [P({ gx: 24, gy: -14, eL: [80, 166], hL: [74, 190], eR: [120, 150], hR: [130, 132], kL: [88, 204], fL: [82, 222] }), 220],
    [P({ gx: 8, eL: [80, 150], hL: [70, 132], eR: [120, 166], hR: [126, 190] }), 220],
    [P({ gx: -8, gy: -14 }), 220]] });
  def('c21', { t: '플로스', face: 'grin', ov: 'blush', loop: 1, fx: [['🎵', 160, 70]], frames: [
    [P({ H: [106, 190], eL: [84, 170], hL: [70, 200], eR: [114, 170], hR: [84, 204], kL: [98, 214], kR: [114, 214], fR: [116, 242], front: 1 }), 170],
    [P({ H: [94, 190], eL: [86, 170], hL: [116, 204], eR: [116, 170], hR: [130, 200], kL: [86, 214], fL: [84, 242], kR: [102, 214], front: 0 }), 170]] });
  def('c23', { t: '셔플 스텝', face: 'grin', ov: 'blush', loop: 1, fx: [['✨', 40, 210]], frames: [
    [P({ gx: -6, eL: [82, 164], hL: [90, 184], eR: [118, 164], hR: [110, 184], kL: [88, 204], fL: [84, 226], kR: [110, 216], fR: [118, 242] }), 150],
    [P({ gx: 0, eL: [82, 164], hL: [90, 184], eR: [118, 164], hR: [110, 184], kL: [92, 216], fL: [80, 242], kR: [108, 216], fR: [120, 242] }), 150],
    [P({ gx: 6, eL: [82, 164], hL: [90, 184], eR: [118, 164], hR: [110, 184], kL: [90, 216], fL: [82, 242], kR: [112, 204], fR: [116, 226] }), 150],
    [P({ gx: 0, eL: [82, 164], hL: [90, 184], eR: [118, 164], hR: [110, 184], kL: [92, 216], fL: [80, 242], kR: [108, 216], fR: [120, 242] }), 150]] });
  def('c24', { t: '팔 웨이브', face: 'smile', ov: 'blush', loop: 1, frames: [
    [P({ eL: [70, 132], hL: [44, 120], eR: [130, 140], hR: [156, 134], r: -4 }), 170],
    [P({ eL: [74, 140], hL: [48, 136], eR: [128, 132], hR: [154, 126], r: 0 }), 170],
    [P({ eL: [76, 142], hL: [50, 140], eR: [130, 136], hR: [156, 144], r: 4 }), 170],
    [P({ eL: [74, 136], hL: [48, 144], eR: [128, 142], hR: [154, 138], r: 0 }), 170]] });
  def('c25', { t: '손가락 하트', face: 'smile', ov: 'blush', loop: 1, front: 1, props: [['🫰', 'hR', 0, -4, 26]], eff: ['hearts'], frames: [
    [P({ N: [98, 128], eL: [80, 162], hL: [90, 186], eR: [130, 126], hR: [128, 98], r: -8, H: [98, 190] }), 380],
    [P({ N: [102, 128], eL: [80, 162], hL: [90, 186], eR: [134, 124], hR: [134, 94], r: 8, H: [102, 190] }), 380]] });
  def('c26', { t: '팔 교차 챌린지', face: 'grin', ov: 'blush', loop: 1, front: 1, fx: [['🎶', 160, 70]], frames: [
    [P({ eL: [86, 158], hL: [118, 160], eR: [114, 166], hR: [84, 168] }), 140],
    [P({ eL: [86, 158], hL: [84, 160], eR: [114, 166], hR: [118, 168] }), 140],
    [P({ eL: [80, 140], hL: [70, 112], eR: [120, 140], hR: [130, 112] }), 140],
    [P({ eL: [80, 140], hL: [100, 112], eR: [120, 140], hR: [100, 112] }), 140]] });

  def('c27', { t: '허리 손 바운스', face: 'grin', ov: 'blush', loop: 1, fx: [['🎵', 40, 70]], frames: [
    [P(Object.assign({}, HIPS, { r: -6 })), 180],
    [P(Object.assign({}, HIPS, { N: [100, 136], H: [100, 198], kL: [86, 220], fL: [86, 243], kR: [114, 220], fR: [114, 243], r: 0, hy: 2 })), 180],
    [P(Object.assign({}, HIPS, { r: 6 })), 180],
    [P(Object.assign({}, HIPS, { N: [100, 136], H: [100, 198], kL: [86, 220], fL: [86, 243], kR: [114, 220], fR: [114, 243], r: 0, hy: 2 })), 180]] });
  def('c28', { t: '크리스크로스 점프', face: 'grin', ov: 'blush', loop: 1, fx: [['✨', 160, 70]], frames: [
    [P({ gy: -12, eL: [72, 140], hL: [56, 120], eR: [128, 140], hR: [144, 120], kL: [104, 214], fL: [112, 240], kR: [96, 214], fR: [88, 240] }), 200],
    [P(Object.assign({}, CROUCH, { eL: [80, 160], hL: [74, 182], eR: [120, 160], hR: [126, 182] })), 160],
    [P({ gy: -12, eL: [72, 140], hL: [56, 120], eR: [128, 140], hR: [144, 120], kL: [88, 214], fL: [80, 240], kR: [112, 214], fR: [120, 240] }), 200],
    [P(Object.assign({}, CROUCH, { eL: [80, 160], hL: [74, 182], eR: [120, 160], hR: [126, 182] })), 160]] });
  def('c29', { t: '씰룩 + 손 흔들기', face: 'smile', ov: 'blush', loop: 1, fx: [['👋', 160, 60, 24]], frames: [
    [P({ H: [92, 190], eL: [76, 160], hL: [90, 184], eR: [130, 120], hR: [140, 84], kL: [84, 214], fL: [86, 242], kR: [102, 216], fR: [112, 242], r: -5 }), 200],
    [P({ H: [108, 190], eL: [76, 160], hL: [90, 184], eR: [132, 118], hR: [156, 92], kL: [98, 216], fL: [88, 242], kR: [116, 214], fR: [114, 242], r: 5 }), 200]] });
  def('c30', { t: '팔 롤링', face: 'grin', ov: 'blush', loop: 1, front: 1, fx: [['🎶', 40, 70]], frames: [
    [P({ eL: [82, 156], hL: [96, 144], eR: [118, 160], hR: [104, 160], r: -4 }), 130],
    [P({ eL: [82, 160], hL: [96, 158], eR: [118, 156], hR: [104, 146], r: 0 }), 130],
    [P({ eL: [82, 164], hL: [96, 170], eR: [118, 160], hR: [104, 158], r: 4 }), 130],
    [P({ eL: [82, 160], hL: [96, 160], eR: [118, 164], hR: [104, 170], r: 0 }), 130]] });
  def('c31', { t: '토끼 귀 바운스', face: 'grin', ov: 'blush', loop: 1, front: 1, fx: [['🐰', 160, 70, 24]], frames: [
    [P({ eL: [72, 110], hL: [84, 44], eR: [128, 110], hR: [116, 44], kL: [90, 214], kR: [110, 214] }), 200],
    [P(Object.assign({}, CROUCH, { eL: [72, 122], hL: [84, 56], eR: [128, 122], hR: [116, 56] })), 200]] });
  def('c32', { t: '숄더 팝 & 포인트', face: 'grin', ov: 'blush', loop: 1, fx: [['✨', 40, 70]], frames: [
    [P({ eL: [80, 156], hL: [90, 176], eR: [128, 150], hR: [156, 156], r: 6 }), 220],
    [P({ N: [100, 132], H: [100, 194], eL: [80, 152], hL: [90, 172], eR: [128, 152], hR: [156, 160], r: 0, kL: [88, 218], kR: [112, 218] }), 180],
    [P({ eL: [72, 150], hL: [44, 156], eR: [120, 156], hR: [110, 176], r: -6 }), 220],
    [P({ N: [100, 132], H: [100, 194], eL: [72, 152], hL: [44, 160], eR: [120, 152], hR: [110, 172], r: 0, kL: [88, 218], kR: [112, 218] }), 180]] });

  def('c33', { t: '칼군무 스텝', face: 'smile', ov: '', loop: 1, step: 1, fx: [['⚡', 160, 70]], frames: [
    [P({ gx: -8, eL: [76, 146], hL: [52, 146], eR: [118, 160], hR: [108, 180], kL: [86, 216], fL: [80, 242], kR: [108, 216], fR: [106, 242], r: -6 }), 230],
    [P({ gx: -8, eL: [84, 132], hL: [100, 112], eR: [118, 160], hR: [108, 180], r: 0 }), 230],
    [P({ gx: 8, eL: [82, 160], hL: [92, 180], eR: [124, 146], hR: [148, 146], kL: [92, 216], fL: [94, 242], kR: [114, 216], fR: [120, 242], r: 6 }), 230],
    [P({ gx: 8, eL: [82, 160], hL: [92, 180], eR: [116, 132], hR: [100, 112], r: 0 }), 230]] });
  def('c34', { t: '바디 웨이브', face: 'smile', ov: 'blush', loop: 1, fx: [['🌊', 40, 74]], frames: [
    [P({ N: [96, 128], H: [100, 190], eL: [80, 158], hL: [92, 180], eR: [120, 158], hR: [108, 180], r: -10, hy: -2 }), 240],
    [P({ N: [104, 132], H: [96, 192], eL: [84, 162], hL: [94, 184], eR: [124, 162], hR: [112, 184], kL: [96, 214], kR: [110, 214], r: 4 }), 240],
    [P({ N: [100, 136], H: [106, 194], eL: [82, 164], hL: [92, 186], eR: [122, 164], hR: [110, 186], kL: [88, 218], kR: [104, 218], r: 10, hy: 2 }), 240],
    [P({ N: [100, 130], H: [100, 190], eL: [80, 160], hL: [92, 182], eR: [120, 160], hR: [108, 182], r: 0 }), 240]] });
  def('c35', { t: '손목 털기 포인트', face: 'grin', ov: 'blush', loop: 1, fx: [['✨', 40, 70], ['✨', 160, 70]], frames: [
    [P({ eL: [76, 150], hL: [60, 132], eR: [124, 150], hR: [140, 132], kL: [88, 216], kR: [112, 216] }), 120],
    [P({ eL: [76, 150], hL: [56, 140], eR: [124, 150], hR: [144, 140], kL: [88, 216], kR: [112, 216] }), 120],
    [P({ eL: [76, 150], hL: [60, 132], eR: [124, 150], hR: [140, 132], kL: [88, 216], kR: [112, 216] }), 120],
    [P({ N: [100, 134], H: [100, 196], eL: [72, 160], hL: [50, 176], eR: [128, 160], hR: [150, 176], kL: [84, 220], fL: [84, 243], kR: [116, 220], fR: [116, 243] }), 260]] });
  def('c36', { t: '하트 날리기', face: 'smile', ov: 'blush', loop: 1, front: 1, eff: ['hearts'], frames: [
    [P({ eL: [80, 160], hL: [90, 184], eR: [126, 132], hR: [114, 106], r: -4 }), 300],
    [P({ eL: [80, 160], hL: [90, 184], eR: [134, 122], hR: [160, 102], r: 6 }), 300]] });

  /* ---------- 챌린지 영상 착안 (곡 이름 없이) ---------- */
  def('c37', { t: '잡아채기 + 고양이 손', face: 'grin', ov: 'blush', loop: 1, front: 1, fx: [['🐾', 160, 70, 20]], frames: [
    [P({ eL: [80, 142], hL: [66, 118], eR: [120, 142], hR: [134, 118], r: -4 }), 180],
    [P({ N: [100, 132], H: [100, 194], eL: [84, 152], hL: [86, 134], eR: [116, 152], hR: [114, 134], kL: [88, 218], kR: [112, 218], r: 0 }), 160],
    [P({ eL: [80, 142], hL: [66, 118], eR: [120, 142], hR: [134, 118], r: 4 }), 180],
    [P({ N: [100, 132], H: [100, 194], eL: [84, 152], hL: [86, 134], eR: [116, 152], hR: [114, 134], kL: [88, 218], kR: [112, 218], r: 0 }), 160],
    [P({ eL: [76, 128], hL: [80, 104], eR: [124, 128], hR: [120, 104], r: -10, hy: 2 }), 260],
    [P({ eL: [76, 128], hL: [80, 104], eR: [124, 128], hR: [120, 104], r: 10, hy: 2 }), 260]] });
  def('c38', { t: '여유 그루브', face: 'smile', ov: '', loop: 1, fx: [['🎧', 40, 70, 22]], frames: [
    [P({ gx: -6, N: [98, 132], H: [100, 194], eL: [80, 164], hL: [76, 192], eR: [120, 160], hR: [132, 180], kL: [88, 218], fL: [84, 243], kR: [110, 218], fR: [116, 243], r: -6, hy: 2 }), 260],
    [P({ gx: -2, N: [102, 128], H: [102, 190], eL: [82, 160], hL: [70, 178], eR: [122, 164], hR: [126, 192], r: 6 }), 260],
    [P({ gx: 6, N: [102, 132], H: [100, 194], eL: [80, 160], hL: [68, 180], eR: [120, 164], hR: [124, 192], kL: [90, 218], fL: [84, 243], kR: [112, 218], fR: [116, 243], r: 6, hy: 2 }), 260],
    [P({ gx: 2, N: [98, 128], H: [98, 190], eL: [78, 164], hL: [74, 192], eR: [118, 160], hR: [130, 178], r: -6 }), 260]] });
  def('c39', { t: '하우스 스텝', face: 'grin', ov: 'blush', loop: 1, fx: [['🎶', 160, 70]], frames: [
    [P({ N: [104, 130], H: [100, 192], eL: [84, 158], hL: [92, 176], eR: [124, 158], hR: [116, 176], kL: [92, 216], fL: [86, 242], kR: [110, 216], fR: [116, 242], r: 8 }), 170],
    [P({ N: [96, 134], H: [100, 196], eL: [80, 162], hL: [86, 184], eR: [120, 162], hR: [114, 184], kL: [84, 220], fL: [78, 243], kR: [116, 220], fR: [122, 243], r: -6 }), 170],
    [P({ N: [104, 130], H: [100, 192], eL: [84, 158], hL: [92, 176], eR: [124, 158], hR: [116, 176], kL: [92, 216], fL: [86, 242], kR: [110, 216], fR: [116, 242], r: 8 }), 170],
    [P({ gx: 4, N: [100, 132], H: [102, 194], eL: [80, 160], hL: [70, 176], eR: [124, 160], hR: [134, 176], kL: [96, 218], fL: [96, 243], kR: [118, 214], fR: [130, 240], r: 0 }), 170]] });
  def('c40', { t: '햇살 가리기 바이브', face: 'smile', ov: 'blush', loop: 1, front: 1, fx: [['☀️', 158, 44, 30]], frames: [
    [P({ N: [98, 128], eL: [80, 164], hL: [84, 192], eR: [132, 122], hR: [116, 100], r: -6 }), 420],
    [P({ N: [102, 130], H: [102, 192], eL: [80, 164], hL: [70, 186], eR: [134, 124], hR: [118, 102], kL: [94, 216], kR: [112, 214], fR: [120, 242], r: 4 }), 420]] });
  def('c41', { t: '손가락 포인트 그루브', face: 'grin', ov: '', loop: 1, front: 1, fx: [['✨', 40, 70]], frames: [
    [P({ eL: [80, 150], hL: [100, 128], eR: [124, 156], hR: [148, 168], r: -4 }), 200],
    [P({ N: [100, 132], H: [100, 194], eL: [80, 152], hL: [100, 130], eR: [124, 140], hR: [150, 118], kL: [88, 218], kR: [112, 218], r: 4 }), 200],
    [P({ eL: [76, 156], hL: [52, 168], eR: [120, 150], hR: [100, 128], r: 4 }), 200],
    [P({ N: [100, 132], H: [100, 194], eL: [76, 140], hL: [50, 118], eR: [120, 152], hR: [100, 130], kL: [88, 218], kR: [112, 218], r: -4 }), 200]] });


  /* ======================= 오답 20종 ======================= */
  def('w01', { t: '무릎 꿇고 엉엉', face: 'wow', ov: 'sweat', loop: 0, frames: [
    [P({ eL: [74, 150], hL: [60, 130], eR: [126, 150], hR: [140, 130], r: -4 }), 550],
    [P({ N: [98, 150], H: [94, 204], eL: [102, 178], hL: [106, 202], eR: [96, 178], hR: [100, 202], kL: [98, 240], fL: [62, 242], kR: [104, 240], fR: [68, 242], r: 8, face: 'sad', ov: 'tears' }), 420],
    [P({ N: [132, 194], H: [84, 206], eL: [136, 216], hL: [140, 242], eR: [128, 216], hR: [130, 242], kL: [86, 240], fL: [50, 242], kR: [92, 240], fR: [56, 242], r: 72, face: 'sad', ov: '' }), 450]], after: 'w01b' });
  def('w01b', { face: 'sad', ov: '', loop: 1, eff: ['tears'], frames: [
    [P({ N: [132, 192], H: [84, 206], eL: [136, 215], hL: [140, 242], eR: [128, 215], hR: [130, 242], kL: [86, 240], fL: [50, 242], kR: [92, 240], fR: [56, 242], r: 68 }), 170],
    [P({ N: [133, 197], H: [84, 206], eL: [137, 218], hL: [140, 242], eR: [129, 218], hR: [130, 242], kL: [86, 240], fL: [50, 242], kR: [92, 240], fR: [56, 242], r: 76 }), 170]] });
  def('w02', { t: '주저앉아 훌쩍', face: 'wow', ov: 'sweat', loop: 0, frames: [
    [P(), 350],
    [P(Object.assign({}, SIT, { eL: [80, 196], hL: [66, 220], eR: [120, 196], hR: [134, 220], r: -8, face: 'sad', ov: 'tears' })), 480],
    [P(Object.assign({}, SIT, { eL: [84, 198], hL: [74, 214], eR: [116, 198], hR: [126, 214], r: -12, face: 'sad', ov: 'tears', hy: 6 })), 480]], after: 'w02b' });
  def('w02b', { face: 'sad', ov: 'tears', loop: 1, eff: ['tears'], frames: [
    [P(Object.assign({}, SIT, { eL: [84, 198], hL: [74, 214], eR: [116, 198], hR: [126, 214], r: -12, hy: 6 })), 250],
    [P(Object.assign({}, SIT, { N: [100, 179], eL: [84, 200], hL: [74, 216], eR: [116, 200], hR: [126, 216], r: -8, hy: 9 })), 250]] });
  def('w03', { t: '머리 감싸 쥐기', face: 'wow', ov: 'sweat', loop: 1, front: 1, fx: [['💦', 168, 60]], frames: [
    [P({ eL: [62, 132], hL: [66, 92], eR: [138, 132], hR: [134, 92], r: -6, gx: -2 }), 110],
    [P({ eL: [62, 132], hL: [66, 92], eR: [138, 132], hR: [134, 92], r: 6, gx: 2 }), 110]] });
  def('w04', { t: '뒤로 벌러덩', face: 'wow', ov: 'sweat', loop: 0, gc: [100, 160], frames: [
    [P({ eL: [74, 150], hL: [62, 132], eR: [126, 150], hR: [138, 132], r: -6 }), 380],
    [P({ gr: -30, gy: 22, gx: 6, eL: [70, 140], hL: [50, 124], eR: [130, 140], hR: [150, 124], face: 'sad' }), 260],
    [P(Object.assign({}, LIE, { eL: [76, 120], hL: [64, 96], eR: [124, 120], hR: [136, 96], kL: [90, 214], fL: [70, 200], kR: [110, 214], fR: [130, 200], face: 'sad', ov: 'tears' })), 300]], after: 'w04b' });
  def('w04b', { face: 'sad', ov: 'tears', loop: 1, eff: ['stars'], gc: [100, 160], frames: [
    [P(Object.assign({}, LIE, { eL: [76, 120], hL: [64, 96], eR: [124, 120], hR: [136, 96], kL: [90, 214], fL: [70, 200], kR: [110, 214], fR: [130, 200] })), 300],
    [P(Object.assign({}, LIE, { eL: [76, 124], hL: [64, 102], eR: [124, 124], hR: [136, 102], kL: [90, 212], fL: [76, 196], kR: [110, 212], fR: [124, 196] })), 300]] });
  def('w05', { t: '벽에 머리 쿵쿵', face: 'sad', ov: '', loop: 1, wall: 156, fx: [['💥', 150, 76, 20]], frames: [
    [P({ N: [108, 128], H: [100, 190], eL: [108, 160], hL: [114, 188], eR: [118, 158], hR: [126, 184], r: 4 }), 260],
    [P({ N: [118, 130], H: [102, 190], eL: [114, 160], hL: [122, 186], eR: [126, 156], hR: [134, 180], r: 16 }), 140]] });
  def('w06', { t: '이마 탁', face: 'sad', ov: '', loop: 1, front: 1, props: [['하…', 'N', 40, -96, 16]], frames: [
    [P({ eL: [80, 166], hL: [78, 196], eR: [132, 120], hR: [110, 78], r: -10, hy: 0 }), 500],
    [P({ eL: [80, 166], hL: [78, 196], eR: [132, 122], hR: [110, 80], r: -16, hy: 2 }), 500]] });
  def('w07', { t: '땅 치며 통곡', face: 'sad', ov: 'tears', loop: 1, eff: ['tears'], fx: [['💢', 160, 70]], frames: [
    [P(Object.assign({}, KNEEL, { eL: [82, 192], hL: [74, 222], eR: [130, 168], hR: [138, 150], r: -6 })), 200],
    [P(Object.assign({}, KNEEL, { N: [100, 164], eL: [82, 194], hL: [74, 222], eR: [128, 200], hR: [134, 238], r: 4 })), 160]] });
  def('w08', { t: '하늘 보며 절규', face: 'wow', ov: 'tears', loop: 1, props: [['왜!!', 'N', 0, -104, 20]], frames: [
    [P(Object.assign({}, KNEEL, { eL: [72, 128], hL: [56, 96], eR: [128, 128], hR: [144, 96], r: -4, hy: -2 })), 220],
    [P(Object.assign({}, KNEEL, { N: [100, 158], eL: [70, 124], hL: [52, 92], eR: [130, 124], hR: [148, 92], r: 4, hy: -4 })), 220]] });
  def('w09', { t: '드러누워 발버둥', face: 'sad', ov: 'tears', loop: 0, gc: [100, 160], frames: [
    [P(), 300],
    [P(Object.assign({}, LIE, { gr: 90, gx: -22, eL: [80, 150], hL: [70, 174], eR: [120, 150], hR: [130, 174], face: 'sad' })), 360]], after: 'w09b' });
  def('w09b', { face: 'sad', ov: 'tears', loop: 1, gc: [100, 160], eff: ['tears'], frames: [
    [P({ gr: 90, gx: -22, gy: 74, eL: [80, 150], hL: [66, 168], eR: [120, 150], hR: [134, 132], kL: [100, 210], fL: [128, 226], kR: [104, 216], fR: [104, 242] }), 140],
    [P({ gr: 90, gx: -22, gy: 74, eL: [80, 150], hL: [66, 132], eR: [120, 150], hR: [134, 168], kL: [98, 216], fL: [96, 242], kR: [102, 210], fR: [130, 226] }), 140]] });
  def('w10', { t: '멘붕 덜덜', face: 'wow', ov: 'sweat', loop: 1, eff: ['stars'], frames: [
    [P({ eL: [80, 158], hL: [72, 190], eR: [120, 158], hR: [128, 190], kL: [90, 214], fL: [86, 242], kR: [110, 214], fR: [114, 242], gx: -1.5 }), 60],
    [P({ eL: [80, 160], hL: [70, 190], eR: [120, 160], hR: [130, 190], kL: [96, 216], fL: [86, 242], kR: [104, 216], fR: [114, 242], gx: 1.5 }), 60]] });
  def('w11', { t: '털레털레', face: 'sad', ov: '', loop: 1, fx: [['💧', 150, 96, 18]], frames: [
    [P({ N: [104, 134], H: [100, 192], eL: [98, 170], hL: [96, 200], eR: [110, 170], hR: [116, 200], kL: [92, 216], fL: [84, 242], kR: [108, 218], fR: [114, 242], r: 14, hy: 6 }), 420],
    [P({ N: [104, 136], H: [100, 194], eL: [100, 172], hL: [104, 202], eR: [108, 172], hR: [108, 202], kL: [100, 218], fL: [106, 242], kR: [102, 216], fR: [94, 242], r: 18, hy: 8 }), 420]] });
  def('w12', { t: '구석에서 동그라미', face: 'sad', ov: '', loop: 1, props: [['…', 'N', 40, -80, 22]], frames: [
    [P({ N: [100, 184], H: [100, 228], eL: [86, 206], hL: [74, 222], eR: [116, 208], hR: [128, 236], kL: [84, 206], fL: [80, 244], kR: [116, 206], fR: [120, 244], r: 10, hy: 4 }), 200],
    [P({ N: [100, 184], H: [100, 228], eL: [86, 206], hL: [74, 222], eR: [118, 208], hR: [136, 238], kL: [84, 206], fL: [80, 244], kR: [116, 206], fR: [120, 244], r: 10, hy: 4 }), 200],
    [P({ N: [100, 184], H: [100, 228], eL: [86, 206], hL: [74, 222], eR: [120, 210], hR: [138, 244], kL: [84, 206], fL: [80, 244], kR: [116, 206], fR: [120, 244], r: 10, hy: 4 }), 200],
    [P({ N: [100, 184], H: [100, 228], eL: [86, 206], hL: [74, 222], eR: [118, 210], hR: [128, 244], kL: [84, 206], fL: [80, 244], kR: [116, 206], fR: [120, 244], r: 10, hy: 4 }), 200]] });
  def('w13', { t: '영혼 탈출', face: 'wow', ov: '', loop: 0, frames: [
    [P({ eL: [80, 160], hL: [74, 190], eR: [120, 160], hR: [126, 190] }), 600],
    [P({ N: [100, 136], H: [100, 198], eL: [90, 170], hL: [88, 200], eR: [110, 170], hR: [112, 200], kL: [92, 222], fL: [88, 244], kR: [108, 222], fR: [112, 244], r: 18, hy: 6 }), 500]], after: 'w13b' });
  def('w13b', { face: 'wow', ov: '', loop: 1, eff: ['ghost'], frames: [
    [P({ N: [100, 136], H: [100, 198], eL: [90, 170], hL: [88, 200], eR: [110, 170], hR: [112, 200], kL: [92, 222], fL: [88, 244], kR: [108, 222], fR: [112, 244], r: 18, hy: 6 }), 800],
    [P({ N: [100, 137], H: [100, 198], eL: [90, 171], hL: [88, 201], eR: [110, 171], hR: [112, 201], kL: [92, 222], fL: [88, 244], kR: [108, 222], fR: [112, 244], r: 20, hy: 7 }), 800]] });
  def('w14', { t: '기절', face: 'wow', ov: 'sweat', loop: 0, gc: [100, 160], frames: [
    [P({ r: -8, gr: -4 }), 260], [P({ r: 8, gr: 4 }), 260], [P({ r: -8, gr: -6 }), 240],
    [P(Object.assign({}, LIE, { gr: 90, gx: -22, eL: [82, 162], hL: [80, 192], eR: [118, 162], hR: [120, 192], face: 'sad', ov: '' })), 380]], after: 'w14b' });
  def('w14b', { face: 'sad', ov: '', loop: 1, gc: [100, 160], eff: ['stars'], frames: [
    [P({ gr: 90, gx: -22, gy: 74, eL: [82, 162], hL: [80, 192], eR: [118, 162], hR: [120, 192] }), 500],
    [P({ gr: 90, gx: -22, gy: 74, N: [100, 129], eL: [82, 163], hL: [80, 193], eR: [118, 163], hR: [120, 193] }), 500]] });
  def('w15', { t: '녹아내리기', face: 'sad', ov: 'tears', loop: 0, frames: [
    [P(), 300],
    [P({ N: [100, 150], H: [100, 206], eL: [84, 180], hL: [78, 208], eR: [116, 180], hR: [122, 208], kL: [84, 226], fL: [80, 244], kR: [116, 226], fR: [120, 244], hy: 4 }), 600],
    [P(Object.assign({}, SIT, { N: [100, 196], H: [100, 238], eL: [76, 224], hL: [56, 242], eR: [124, 224], hR: [144, 242], kL: [70, 236], fL: [46, 244], kR: [130, 236], fR: [154, 244], hy: 10 })), 700]], after: 'w15b' });
  def('w15b', { face: 'sad', ov: 'tears', loop: 1, eff: ['tears'], frames: [
    [P(Object.assign({}, SIT, { N: [100, 196], H: [100, 238], eL: [76, 224], hL: [56, 242], eR: [124, 224], hR: [144, 242], kL: [70, 236], fL: [46, 244], kR: [130, 236], fR: [154, 244], hy: 10, r: -4 })), 500],
    [P(Object.assign({}, SIT, { N: [100, 198], H: [100, 238], eL: [76, 226], hL: [56, 242], eR: [124, 226], hR: [144, 242], kL: [70, 236], fL: [46, 244], kR: [130, 236], fR: [154, 244], hy: 12, r: 4 })), 500]] });
  def('w16', { t: '먹구름 주룩주룩', face: 'sad', ov: '', loop: 1, eff: ['rain'], frames: [
    [P({ N: [101, 132], eL: [92, 166], hL: [92, 196], eR: [108, 166], hR: [108, 196], r: 6, hy: 4 }), 700],
    [P({ N: [99, 133], eL: [92, 167], hL: [92, 197], eR: [108, 167], hR: [108, 197], r: 2, hy: 5 }), 700]] });
  def('w17', { t: '아니야 아니야', face: 'wow', ov: 'sweat', loop: 1, front: 1, props: [['아니야~', 'N', 0, -104, 16]], frames: [
    [P({ eL: [84, 150], hL: [76, 118], eR: [116, 150], hR: [140, 118], r: -12 }), 170],
    [P({ eL: [84, 150], hL: [60, 118], eR: [116, 150], hR: [124, 118], r: 12 }), 170]] });
  def('w18', { t: '발 동동', face: 'sad', ov: 'tears', loop: 1, fx: [['💢', 162, 66]], frames: [
    [P({ eL: [84, 166], hL: [78, 192], eR: [116, 166], hR: [122, 192], kL: [90, 200], fL: [86, 222], kR: [107, 215], fR: [112, 242], r: -4 }), 130],
    [P({ N: [100, 131], H: [100, 193], eL: [84, 168], hL: [78, 194], eR: [116, 168], hR: [122, 194] }), 110],
    [P({ eL: [84, 166], hL: [78, 192], eR: [116, 166], hR: [122, 192], kL: [93, 215], fL: [88, 242], kR: [110, 200], fR: [114, 222], r: 4 }), 130],
    [P({ N: [100, 131], H: [100, 193], eL: [84, 168], hL: [78, 194], eR: [116, 168], hR: [122, 194] }), 110]] });
  def('w19', { t: '휴지로 눈물 닦기', face: 'sad', ov: 'tears', loop: 1, front: 1, props: [['🧻', 'hR', 2, -2, 22]], eff: ['tears'], frames: [
    [P({ eL: [82, 166], hL: [80, 194], eR: [134, 128], hR: [124, 94], r: 4 }), 360],
    [P({ eL: [82, 166], hL: [80, 194], eR: [134, 132], hR: [116, 100], r: 8 }), 360]] });
  def('w20', { t: '무릎 안고 흔들흔들', face: 'sad', ov: 'tears', loop: 1, gc: [100, 236], fx: [['💧', 150, 120, 18]], frames: [
    [P(Object.assign({}, SIT, { N: [100, 180], kL: [86, 200], fL: [86, 244], kR: [114, 200], fR: [114, 244], eL: [80, 206], hL: [96, 200], eR: [120, 206], hR: [104, 200], gr: -8, hy: 6 })), 500],
    [P(Object.assign({}, SIT, { N: [100, 180], kL: [86, 200], fL: [86, 244], kR: [114, 200], fR: [114, 244], eL: [80, 206], hL: [96, 200], eR: [120, 206], hR: [104, 200], gr: 8, hy: 6 })), 500]] });

  /* ======================= 그리기 ======================= */
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const NUM = ['r', 'hy', 'gx', 'gy', 'gr', 'gs'];
  function mix(a, b, t) {
    const o = Object.assign({}, a);
    PT.forEach(k => { o[k] = lerp(a[k], b[k], t); });
    NUM.forEach(k => { o[k] = (a[k] || 0) + ((b[k] == null ? (k === 'gs' ? 1 : 0) : b[k]) - (a[k] || 0)) * t; });
    if (a.gs == null) o.gs = 1 + ((b.gs == null ? 1 : b.gs) - 1) * t; else o.gs = a.gs + ((b.gs == null ? 1 : b.gs) - a.gs) * t;
    return o;
  }
  const OV = {
    blush: '<ellipse cx="78" cy="262" rx="24" ry="13" fill="#ff7b8a" opacity=".45"/><ellipse cx="240" cy="262" rx="24" ry="13" fill="#ff7b8a" opacity=".45"/>',
    tears: '<path d="M92 212 Q88 280 96 377 L116 377 Q112 290 118 212 Z" fill="#6cc4ff" opacity=".8"/><path d="M196 212 Q192 290 198 377 L218 377 Q224 280 222 212 Z" fill="#6cc4ff" opacity=".8"/>',
    sweat: '<text x="246" y="140" font-size="44">💦</text>'
  };
  const faceUrl = f => (window.FACES && window.FACES[f]) || ('ch-' + f + '.webp');
  const RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function TPChar(el, name, opt) {
    opt = opt || {};
    let a = A[name] || A.c01, i = 0, t0 = performance.now(), stop = false, last = 0, puddle = 0, parts = [], lastFace = '';
    const w = opt.w || 140, speed = opt.speed || 1;
    el.innerHTML = `<svg viewBox="-10 0 220 260" width="${w}" height="${Math.round(w * 260 / 220)}" style="overflow:visible;display:block" aria-label="택원쌤">
      <ellipse class="tp-pd" cx="100" cy="${GROUND + 2}" rx="0" ry="0" fill="#6cc4ff" opacity=".45"/>
      <g class="tp-fx"></g><g class="tp-g"><path class="tp-wall" stroke="#c9cfe3" stroke-width="5" fill="none"/>
      <path class="tp-b" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path class="tp-ab" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <g class="tp-h"><svg width="72" height="90" viewBox="0 0 300 377" style="overflow:visible"><image class="tp-face" width="300" height="377"/><g class="tp-ov"></g></svg></g>
      <path class="tp-af" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <g class="tp-pr"></g></g><g class="tp-ef"></g></svg>`;
    const q = s => el.querySelector(s), G = q('.tp-g'), B = q('.tp-b'), AB = q('.tp-ab'), AF = q('.tp-af'), HD = q('.tp-h'), FC = q('.tp-face'), OVL = q('.tp-ov'), PR = q('.tp-pr'), FX = q('.tp-fx'), EF = q('.tp-ef'), PD = q('.tp-pd'), WL = q('.tp-wall');
    const setStatic = () => {
      FX.innerHTML = (a.fx || []).concat(opt.fx || []).map((f, j) => `<text data-j="${j}" x="${f[1]}" y="${f[2]}" font-size="${f[3] || 22}" text-anchor="middle">${f[0]}</text>`).join('');
      WL.setAttribute('d', a.wall ? `M${a.wall} 60 V${GROUND}` : '');
    };
    setStatic();
    function xf(p, c) { /* 몸 좌표 → 화면 좌표 (전신 회전·뒤집기·이동 반영) */
      const th = (p.gr || 0) * Math.PI / 180, x = (c[0] - p.gc[0]) * (p.gs == null ? 1 : p.gs), y = c[1] - p.gc[1];
      return [p.gc[0] + x * Math.cos(th) - y * Math.sin(th) + (p.gx || 0), p.gc[1] + x * Math.sin(th) + y * Math.cos(th) + (p.gy || 0)];
    }
    function draw(now) {
      if (stop || !el.isConnected) return;
      let F = a.frames, dt = (now - t0) * speed;
      while (dt > F[i][1]) {
        dt -= F[i][1]; t0 += F[i][1] / speed; i++;
        if (i >= F.length) { if (a.loop) i = 0; else { a = A[a.after]; F = a.frames; i = 0; setStatic(); } }
      }
      const cur = F[i][0], end = !a.loop && i === F.length - 1, nx = end ? cur : F[(i + 1) % F.length][0];
      const k = a.step ? 0 : a.lin ? Math.min(1, dt / F[i][1]) : ease(Math.min(1, dt / F[i][1]));
      const p = mix(cur, nx, k);
      p.gc = cur.gc || a.gc || [100, 190];
      const N = p.N, Hh = p.H, S = [N[0] + (Hh[0] - N[0]) * .14, N[1] + (Hh[1] - N[1]) * .14];
      const arms = `M${S} L${p.eL} L${p.hL} M${S} L${p.eR} L${p.hR}`;
      B.setAttribute('d', `M${N} L${Hh} M${Hh} L${p.kL} L${p.fL} M${Hh} L${p.kR} L${p.fR}`);
      const front = cur.front != null ? cur.front : a.front;
      AB.setAttribute('d', front ? '' : arms); AF.setAttribute('d', front ? arms : '');
      HD.setAttribute('transform', `translate(${N[0] - 36} ${N[1] - 88 + (p.hy || 0)}) rotate(${p.r || 0} 36 82)`);
      const fc = (cur.face || a.face) + '|' + (cur.ov != null ? cur.ov : a.ov);
      if (fc !== lastFace) { lastFace = fc; const [f, o] = fc.split('|'); FC.setAttribute('href', faceUrl(f)); OVL.innerHTML = OV[o] || ''; }
      const gs = p.gs == null ? 1 : p.gs;
      G.setAttribute('transform', `translate(${p.gx || 0} ${p.gy || 0}) translate(${p.gc[0]} ${p.gc[1]}) rotate(${p.gr || 0}) scale(${gs} 1) translate(${-p.gc[0]} ${-p.gc[1]})`);
      PR.innerHTML = (a.props || []).map(pr => {
        const at = pr[1] === 'mid' ? [(p.hL[0] + p.hR[0]) / 2, (p.hL[1] + p.hR[1]) / 2] : p[pr[1]];
        return `<text x="${at[0] + pr[2]}" y="${at[1] + pr[3]}" font-size="${pr[4] || 22}" font-weight="800" fill="${INK}" text-anchor="middle" dominant-baseline="middle">${pr[0]}</text>`;
      }).join('');
      FX.querySelectorAll('text').forEach(t => { const j = +t.dataset.j; t.setAttribute('transform', `translate(0 ${Math.sin(now / 240 + j * 2) * 5})`); });
      /* 효과 */
      const th = (p.r || 0) * Math.PI / 180, hl = [N[0] + Math.sin(th) * 40, N[1] + (p.hy || 0) - Math.cos(th) * 40], hc = xf(p, hl);
      const eff = a.eff || [];
      if (eff.indexOf('tears') >= 0 && now - last > 170) { last = now; const sd = Math.random() < .5 ? -1 : 1; parts.push({ k: 'drop', x: hc[0] + sd * (8 + Math.random() * 6), y: hc[1] + 8, v: 0 }); }
      if (eff.indexOf('rain') >= 0 && now - last > 90) { last = now; parts.push({ k: 'rain', x: hc[0] - 26 + Math.random() * 52, y: hc[1] - 58, v: 3 }); }
      if (eff.indexOf('confetti') >= 0 && now - last > 70) { last = now; parts.push({ k: 'conf', x: 10 + Math.random() * 180, y: -8, v: 1 + Math.random() * 1.5, a: Math.random() * 360, c: ['#ffcf33', '#2f7cf6', '#ef4b4b', '#36c48f', '#ff7bd5'][Math.floor(Math.random() * 5)] }); }
      if (eff.indexOf('hearts') >= 0 && now - last > 420) { last = now; parts.push({ k: 'heart', x: hc[0] - 30 + Math.random() * 60, y: hc[1] - 40, v: -1.1, life: 0 }); }
      if (eff.indexOf('ghost') >= 0 && now - last > 1600) { last = now; parts.push({ k: 'ghost', x: hc[0], y: hc[1] - 30, v: -0.7, life: 0 }); }
      parts = parts.filter(d => {
        if (d.k === 'drop' || d.k === 'rain') { d.v += .35; d.y += d.v; if (d.y >= GROUND) { if (d.k === 'drop') puddle = Math.min(puddle + 1.2, 44); return false; } return true; }
        if (d.k === 'conf') { d.y += d.v; d.a += 6; return d.y < GROUND; }
        d.y += d.v; d.life++; return d.life < 110;
      });
      let ef = '';
      if (eff.indexOf('rain') >= 0) ef += `<text x="${hc[0]}" y="${hc[1] - 54}" font-size="40" text-anchor="middle">🌧️</text>`;
      if (eff.indexOf('stars') >= 0) for (let j = 0; j < 3; j++) { const an = now / 300 + j * 2.1; ef += `<text x="${hc[0] + Math.cos(an) * 34}" y="${hc[1] - 30 + Math.sin(an) * 10}" font-size="16" text-anchor="middle">${j % 2 ? '💫' : '⭐'}</text>`; }
      ef += parts.map(d => d.k === 'drop' ? `<path d="M${d.x} ${d.y - 6} Q${d.x + 4} ${d.y} ${d.x} ${d.y + 3} Q${d.x - 4} ${d.y} ${d.x} ${d.y - 6}Z" fill="#4aa8f0"/>`
        : d.k === 'rain' ? `<path d="M${d.x} ${d.y} l-2 8" stroke="#4aa8f0" stroke-width="2.5" stroke-linecap="round"/>`
        : d.k === 'conf' ? `<rect x="${d.x}" y="${d.y}" width="6" height="10" fill="${d.c}" transform="rotate(${d.a} ${d.x + 3} ${d.y + 5})"/>`
        : `<text x="${d.x}" y="${d.y}" font-size="${d.k === 'ghost' ? 30 : 18}" text-anchor="middle" opacity="${(1 - d.life / 110).toFixed(2)}">${d.k === 'ghost' ? '👻' : '💗'}</text>`).join('');
      EF.innerHTML = ef;
      PD.setAttribute('rx', puddle); PD.setAttribute('ry', puddle * .18);
      if (!RM) requestAnimationFrame(draw);
    }
    if (RM) { /* 움직임 줄이기 설정: 마지막 장면만 보여 줌 */ const F = a.frames; t0 = performance.now() - F.slice(0, F.length - 1).reduce((s, f) => s + f[1], 0); }
    requestAnimationFrame(draw);
    return { stop: () => { stop = true; } };
  }

  const LIST = { ok: Object.keys(A).filter(k => /^c\d\d$/.test(k)), no: Object.keys(A).filter(k => /^w\d\d$/.test(k)) };
  function TPPick(kind) { /* 한 바퀴 셔플: 20개를 다 보기 전에는 같은 동작이 다시 안 나옴 */
    const key = 'tp.anim.' + kind; let bag = [];
    try { bag = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
    bag = bag.filter(n => LIST[kind].indexOf(n) >= 0);
    if (!bag.length) { bag = LIST[kind].slice(); for (let j = bag.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [bag[j], bag[r]] = [bag[r], bag[j]]; } }
    const n = bag.shift();
    try { localStorage.setItem(key, JSON.stringify(bag)); } catch (e) {}
    return n;
  }
  /* 관리앱에서 올린 밈: 관절 좌표 묶음 → 동작으로 등록 */
  const KEYS = ['N', 'H', 'eL', 'hL', 'eR', 'hR', 'kL', 'fL', 'kR', 'fR'];
  function memeAnim(m) {
    const ms = m.ms || 100;
    return { t: m.name || '밈', face: m.face || 'grin', ov: m.ov == null ? 'blush' : m.ov, loop: 1, lin: 1, fx: m.fx || [], eff: m.eff || [],
      frames: (m.fr || []).map(v => { const o = {}; KEYS.forEach((k, j) => { o[k] = [v[j * 2], v[j * 2 + 1]]; }); o.r = v[20] || 0; return [P(o), ms]; }) };
  }
  function TPAdd(list) {
    LIST.ok = LIST.ok.filter(n => !/^m/.test(n));
    (list || []).forEach(m => { if (m && m.fr && m.fr.length > 1) { const n = 'm' + m.id; A[n] = memeAnim(m); LIST.ok.push(n); } });
  }
  window.TPAdd = TPAdd; window.TPMeme = memeAnim;
  window.TPChar = TPChar; window.TPPick = TPPick; window.TP_ANIM = A; window.TP_LIST = LIST;
})();
