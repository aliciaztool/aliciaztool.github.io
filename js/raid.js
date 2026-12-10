const STORAGE_KEY = 'artale_raid_members_custom_v1';


const CLASSES = [
  { id: 'nl', name: '夜使者 (標)', short: '標賊', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: false, badge: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
  { id: 'shad', name: '暗影神偷 (刀)', short: '刀賊', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-violet-500/20 text-violet-300 border-violet-500/40' },
  { id: 'bm', name: '箭神 (弓)', short: '箭神', role: 'SE_DPS', hasSE: true, isBishop: false, hasHB: false, hasAoe: false, badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
  { id: 'mm', name: '神射手 (弩)', short: '弩手', role: 'SE_DPS', hasSE: true, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-teal-500/20 text-teal-300 border-teal-500/40' },
  { id: 'bs', name: '主教 / 祈禱', short: '主教', role: 'SUPPORT', hasSE: false, isBishop: true, hasHB: false, hasAoe: false, badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  { id: 'il', name: '冰雷魔導士', short: '冰雷', role: 'MAGE', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-sky-500/20 text-sky-300 border-sky-500/40' },
  { id: 'fp', name: '火毒魔導士', short: '火毒', role: 'MAGE', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-orange-500/20 text-orange-300 border-orange-500/40' },
  { id: 'dk', name: '黑騎士 (火)', short: '黑騎(火)', role: 'HB_DPS', hasSE: false, isBishop: false, hasHB: true, hasAoe: true, badge: 'bg-red-500/20 text-red-300 border-red-500/40' },
  { id: 'hero', name: '英雄 (戰士)', short: '英雄', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
  { id: 'pala', name: '聖騎士 (騎士)', short: '聖騎士', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-yellow-500/20 text-yellow-200 border-yellow-500/40' },
  { id: 'bucc', name: '拳霸 (打手)', short: '拳霸', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
  { id: 'cors', name: '槍神 (槍手)', short: '槍神', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: false, badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' },
  { id: 'sm', name: '聖魂劍士 (皇家)', short: '聖魂', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  { id: 'fw', name: '烈焰巫師 (皇家)', short: '烈焰', role: 'MAGE', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-orange-500/20 text-orange-300 border-orange-500/40' },
  { id: 'wb', name: '破風使者 (皇家)', short: '破風', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: false, badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
  { id: 'nw', name: '暗夜行者 (皇家)', short: '暗夜', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: false, badge: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
  { id: 'st', name: '閃雷悍將 (皇家)', short: '閃雷', role: 'DPS', hasSE: false, isBishop: false, hasHB: false, hasAoe: true, badge: 'bg-sky-500/20 text-sky-300 border-sky-500/40' }
];

const CLASS_MAP = Object.fromEntries(CLASSES.map(c => [c.id, c]));
const ZAKUM_EXP_MIN_LEVEL = 135;

const BOSSES = [
  {
    id: 'zakum',
    name: '炎魔 (Zakum)',
    tag: '廢礦副本｜需 Lv.125+',
    tagClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    idealSize: 6,
    minSize: 4,
    minLevel: 125,
    minDurationMin: 90,
    idealDurationMin: 120,
    desc: '最低等級限制：125 等以上。125～134 等可打寶，無經驗。建議配置：1 主教(祈禱/補血/復活) + 1 弓/弩(會心之眼) + 標賊/英雄/法師，並配置 1 位 🍁 楓葉祝福 20。黑騎(神聖之火)可依隊伍需求勾選。',
    requireBishop: true,
    requireMage: false,
    requireSE: true,
    requireHB: false,
    preferMw20: true,
    allowDualBox: false
  },
  {
    id: 'pap',
    name: '拉圖斯 (Papulatus)',
    tag: '玩具城副本｜需 Lv.80+',
    tagClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    idealSize: 6,
    minSize: 2,
    minLevel: 80,
    desc: '最低等級限制：80 等以上。人數彈性高且可「最多 3 人都雙開」（例如 3 人各開 2 隻角色直接湊滿 6 角滿編）！平日人少或拆兩隊皆可輕鬆滿陣容（可免楓葉祝福 20）。',
    requireBishop: false,
    requireMage: false,
    requireSE: false,
    requireHB: false,
    preferMw20: false,
    allowDualBox: true
  },
  {
    id: 'hpap',
    name: '困難拉圖斯 (Hard Papulatus)',
    tag: '玩具城副本｜需 Lv.140+',
    tagClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    idealSize: 6,
    minSize: 6,
    minLevel: 140,
    desc: '最低等級限制：140 等以上。指定配置：1 主教 ＋ 1 冰雷或火毒（法師清場/控場），搭配會心之眼(弓/弩)、神聖之火(黑騎)、高單體爆發與 1 位 🍁 楓葉祝福 20！',
    requireBishop: true,
    requireMage: true,
    requireSE: true,
    requireHB: true,
    preferMw20: true,
    allowDualBox: false
  },
  {
    id: 'epinea',
    name: '蝴蝶王 (艾畢奈亞)',
    tag: '艾靈森林副本｜需 Lv.170+',
    tagClass: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40',
    idealSize: 6,
    minSize: 6,
    minLevel: 170,
    desc: '最低等級限制：170 等以上。指定配置：必備 1 黑騎(火)、1~2 位標賊(夜使者)、1 弓/弩(會心之眼)，搭配高單體輸出與 1 位 🍁 楓葉祝福 20！',
    requireBishop: false,
    requireMage: false,
    requireSE: true,
    requireHB: true,
    requireBucc: false,
    requireShad: false,
    requireNL: true,
    preferMw20: true,
    allowDualBox: false
  },
  {
    id: 'krexel',
    name: '樹王 (克雷賽爾)',
    tag: '烏魯城副本｜需 Lv.160+ (劍士/拳霸/閃雷/刀賊155+、法師/主教150+)',
    shortTag: '6人副本｜需 Lv.150+/155+/160+',
    tagClass: 'bg-lime-500/20 text-lime-300 border-lime-500/40',
    idealSize: 6,
    minSize: 6,
    minLevel: 160,
    desc: '最低等級：建議 160+、劍士(含聖魂)/拳霸/閃雷/刀賊 155+、法師/主教 150+（入場需靈魂燈籠）。指定配置：必備至少 2 位法師（冰雷/火毒為主，最多可含 1 主教、不可雙主教，樹王左右打怪控場），搭配 1 位會心之眼(弓/弩，限 1 隻眼)、神聖之火(黑騎)、高爆發打手與 1 位 🍁 楓葉祝福 20。',
    requireBishop: false,
    requireMage: true,
    requireSE: true,
    requireHB: true,
    preferMw20: true,
    allowDualBox: false
  },
  {
    id: 'horntail',
    name: '闇黑龍王 (Horntail)',
    tag: '遠征隊 12 人 (2 隊)｜需 Lv.160+ (劍士/拳霸/閃雷/刀賊155+、法師/主教150+)',
    shortTag: '12人遠征｜需 Lv.150+/155+/160+',
    tagClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    idealSize: 12,
    minSize: 6,
    isExpedition12: true,
    minLevel: 160,
    desc: '最低等級：建議 160+、劍士(含聖魂)/拳霸/閃雷/刀賊 155+、法師/主教 150+。遠征隊編制：12 人拆成 2 隊協同作戰，必備兩火 (每隊各 1 黑騎)、1 箭神、1 神射手、1 拳霸、兩刀賊，每隊至少1刀賊或標賊，並盡量兩隊各配置 1 位 🍁 楓葉祝福 20，外找補齊必要職業後優先劍士、減少敏職（支援「2刀賊配拳霸同隊」或「兩隊各1刀賊」）！',
    requireBishop: false,
    requireMage: false,
    requireSE: true,
    requireHB: true,
    requireBucc: true,
    requireShad: true,
    preferMw20: true,
    allowDualBox: false
  }
];

const ALL_BOSS_IDS = BOSSES.map(b => b.id);
const BOSS_SHORT_MAP = {
  zakum: '炎魔',
  pap: '普拉',
  hpap: '困拉',
  epinea: '蝴蝶王',
  krexel: '樹王',
  horntail: '龍王'
};

function getClassLevel(member, cid) {
  if (member && member.classLevels && typeof member.classLevels[cid] === 'number') {
    return member.classLevels[cid];
  }
  return 140;
}

function getClassBosses(member, cid) {
  if (member && member.classBosses && Array.isArray(member.classBosses[cid])) {
    return member.classBosses[cid];
  }
  return ALL_BOSS_IDS;
}

function isClassEnabledForBoss(member, cid, bossOrId = state.selectedBossId) {
  if (!member || member.isPug) return true;
  const bId = typeof bossOrId === 'string'
    ? bossOrId
    : (bossOrId?.id || state.selectedBossId);
  if (!bId) return true;
  if (member.classBosses && Array.isArray(member.classBosses[cid])) {
    return member.classBosses[cid].includes(bId);
  }
  return true;
}

function hasClassMw20(member, cid) {
  return Boolean(member && !member.isPug && member.classMw20 && member.classMw20[cid]);
}

function getClassMaxRuns(member, cid) {
  return member && !member.isPug && member.classMaxRuns && Number(member.classMaxRuns[cid]) === 2 ? 2 : 1;
}

function resolveLiveMember(member) {
  if (!member || member.isPug) return member;
  const mid = member.baseMemberId || member.id;
  if (mid && typeof state !== 'undefined' && Array.isArray(state.members)) {
    const live = state.members.find(m => m.id === mid);
    if (live) return live;
  }
  return member;
}

function getClassName(member, cid) {
  const target = resolveLiveMember(member);
  if (!target || target.isPug || !target.classNames || typeof target.classNames[cid] !== 'string') return '';
  return target.classNames[cid].trim();
}

function getMemberDiscordId(member) {
  const target = resolveLiveMember(member);
  if (!target || target.isPug || target.discordId == null) return '';
  const match = String(target.discordId).match(/\d{5,25}/);
  return match ? match[0] : '';
}

function getCharUsedCount(usedStore, memberId, cid) {
  if (!usedStore) return 0;
  const key = `${memberId}:${cid}`;
  if (typeof usedStore.get === 'function') return usedStore.get(key) || 0;
  if (typeof usedStore.has === 'function') return usedStore.has(key) ? 1 : 0;
  return 0;
}

function isCharExhausted(usedStore, member, cid) {
  if (!member || member.isPug) return false;
  const mid = member.baseMemberId || member.id;
  return getCharUsedCount(usedStore, mid, cid) >= getClassMaxRuns(member, cid);
}

function getCharRemainingRuns(usedStore, member, cid) {
  if (!member || member.isPug) return 1;
  const mid = member.baseMemberId || member.id;
  return Math.max(0, getClassMaxRuns(member, cid) - getCharUsedCount(usedStore, mid, cid));
}

function cloneUsedCharMap(usedStore) {
  const next = new Map();
  if (usedStore && typeof usedStore.get === 'function' && typeof usedStore.forEach === 'function') {
    usedStore.forEach((v, k) => next.set(k, v));
  } else if (usedStore && typeof usedStore.forEach === 'function') {
    usedStore.forEach(k => next.set(k, 1));
  }
  return next;
}

function incrementUsedChar(usedMap, memberId, cid) {
  const key = `${memberId}:${cid}`;
  usedMap.set(key, (usedMap.get(key) || 0) + 1);
}

function serializeUsedCharMap(usedStore) {
  if (!usedStore) return '';
  if (typeof usedStore.get === 'function' && typeof usedStore.entries === 'function') {
    return Array.from(usedStore.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([k, v]) => `${k}*${v}`)
      .join('|');
  }
  if (typeof usedStore.values === 'function') {
    return Array.from(usedStore).sort().join('|');
  }
  return '';
}

function bossNeedsMw20(bossOrId = state.selectedBossId) {
  const bObj = typeof bossOrId === 'string'
    ? BOSSES.find(b => b.id === bossOrId)
    : (bossOrId || BOSSES.find(b => b.id === state.selectedBossId));
  return bObj ? bObj.preferMw20 !== false : true;
}

const DAYS = [
  { id: 'mon', label: '週一', fullLabel: '星期一' },
  { id: 'tue', label: '週二', fullLabel: '星期二' },
  { id: 'wed', label: '週三', fullLabel: '星期三' },
  { id: 'thu', label: '週四', fullLabel: '星期四' },
  { id: 'fri', label: '週五', fullLabel: '星期五' },
  { id: 'sat', label: '週六', fullLabel: '星期六' },
  { id: 'sun', label: '週日', fullLabel: '星期日' }
];

const PERIODS = [
  { id: 'h14', label: '14:00 ~ 15:00', short: '14:00-15:00', timeRange: '14:00 ~ 15:00' },
  { id: 'h15', label: '15:00 ~ 16:00', short: '15:00-16:00', timeRange: '15:00 ~ 16:00' },
  { id: 'h16', label: '16:00 ~ 17:00', short: '16:00-17:00', timeRange: '16:00 ~ 17:00' },
  { id: 'h17', label: '17:00 ~ 18:00', short: '17:00-18:00', timeRange: '17:00 ~ 18:00' },
  { id: 'h18', label: '18:00 ~ 19:00', short: '18:00-19:00', timeRange: '18:00 ~ 19:00' },
  { id: 'h19', label: '19:00 ~ 20:00', short: '19:00-20:00', timeRange: '19:00 ~ 20:00' },
  { id: 'h20', label: '20:00 ~ 21:00', short: '20:00-21:00', timeRange: '20:00 ~ 21:00' },
  { id: 'h21', label: '21:00 ~ 22:00', short: '21:00-22:00', timeRange: '21:00 ~ 22:00' },
  { id: 'h22', label: '22:00 ~ 23:00', short: '22:00-23:00', timeRange: '22:00 ~ 23:00' },
  { id: 'h23', label: '23:00 ~ 24:00', short: '23:00-24:00', timeRange: '23:00 ~ 24:00' }
];

const ALL_DAY_HOURS = ['h14', 'h15', 'h16', 'h17', 'h18', 'h19', 'h20', 'h21', 'h22', 'h23'];
const EVENING_19_PLUS = ['h19', 'h20', 'h21', 'h22', 'h23'];
const EVENING_20_PLUS = ['h20', 'h21', 'h22', 'h23'];
const LATE_22_PLUS = ['h22', 'h23'];
const AFTERNOON_14_17 = ['h14', 'h15', 'h16'];

const LOCKED_LINEUPS_KEY = 'artale_raid_locked_lineups_v1';

function createDefaultMembers() {
  return [];
}

function loadMembers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return createDefaultMembers();
}

function saveMembers(members) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  } catch (e) {}
}

function loadLockedLineups() {
  try {
    const saved = localStorage.getItem(LOCKED_LINEUPS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return [];
}

function saveLockedLineups(list) {
  try {
    localStorage.setItem(LOCKED_LINEUPS_KEY, JSON.stringify(list));
  } catch (e) {}
}

const PREFERRED_DAYS_KEY = 'artale_raid_preferred_days_v1';
const DEFAULT_PREFERRED_DAYS = ['fri', 'sat', 'sun'];

function loadPreferredDays() {
  try {
    const raw = localStorage.getItem(PREFERRED_DAYS_KEY);
    if (raw !== null) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        const validIds = new Set(DAYS.map(d => d.id));
        return arr.filter(id => validIds.has(id));
      }
    }
  } catch (e) {}
  return [...DEFAULT_PREFERRED_DAYS];
}

function savePreferredDays(days) {
  try {
    localStorage.setItem(PREFERRED_DAYS_KEY, JSON.stringify(Array.isArray(days) ? days : []));
  } catch (e) {}
}

function getPreferredDaySet() {
  return new Set(Array.isArray(state.preferredDays) ? state.preferredDays : DEFAULT_PREFERRED_DAYS);
}

function togglePreferredDay(dayId) {
  const cur = Array.isArray(state.preferredDays) ? [...state.preferredDays] : [...DEFAULT_PREFERRED_DAYS];
  const idx = cur.indexOf(dayId);
  if (idx >= 0) {
    cur.splice(idx, 1);
  } else {
    cur.push(dayId);
  }
  state.preferredDays = cur;
  savePreferredDays(cur);
  state.multiBossResults = null;
  renderAll();
}

function getMemberClassPriorityIndex(member, classId) {
  if (!member || member.isPug) return 99;
  const fullMember = state.members.find(x => x.id === (member.baseMemberId || member.id)) || member;
  const idx = Array.isArray(fullMember.classes) ? fullMember.classes.indexOf(classId) : -1;
  return idx >= 0 ? idx : 99;
}

function getMemberClassPriorityPoints(member, classId) {
  if (!member || member.isPug) return 0;
  if (member.manualPref && member.preferredClass === classId) return 12;
  const idx = getMemberClassPriorityIndex(member, classId);
  if (idx === 0) return 12;
  if (idx === 1) return 3;
  if (idx === 2) return 1;
  return 0;
}

function moveMemberClassPriority(memberId, classId, delta) {
  const m = state.members.find(x => x.id === memberId);
  if (!m || !Array.isArray(m.classes)) return;
  const idx = m.classes.indexOf(classId);
  const targetIdx = idx + delta;
  if (idx < 0 || targetIdx < 0 || targetIdx >= m.classes.length) return;
  const tmp = m.classes[idx];
  m.classes[idx] = m.classes[targetIdx];
  m.classes[targetIdx] = tmp;
  m.mainClass = m.classes[0];
  if (!m.manualPref) {
    m.preferredClass = m.classes[0];
  }
  saveMembers(state.members);
  state.multiBossResults = null;
  renderAll();
}

function reorderMemberClassPriority(memberId, fromCid, toCid) {
  if (!fromCid || !toCid || fromCid === toCid) return;
  const m = state.members.find(x => x.id === memberId);
  if (!m || !Array.isArray(m.classes)) return;
  const fromIdx = m.classes.indexOf(fromCid);
  const toIdx = m.classes.indexOf(toCid);
  if (fromIdx < 0 || toIdx < 0) return;
  const [moved] = m.classes.splice(fromIdx, 1);
  m.classes.splice(toIdx, 0, moved);
  m.mainClass = m.classes[0];
  if (!m.manualPref) {
    m.preferredClass = m.classes[0];
  }
  saveMembers(state.members);
  state.multiBossResults = null;
  renderAll();
}

const PLANNER_SETTINGS_KEY = 'artale_raid_planner_settings_v1';
const DEFAULT_MULTI_BOSS_QUEUE = [
  { uid: 'mb_init_1', bossId: 'zakum', slotKey: 'custom' },
  { uid: 'mb_init_2', bossId: 'zakum', slotKey: 'custom' },
  { uid: 'mb_init_3', bossId: 'pap', slotKey: 'custom' }
];

function loadPlannerSettings() {
  const validBossIds = new Set(BOSSES.map(b => b.id));
  const fallbackQueue = DEFAULT_MULTI_BOSS_QUEUE.map(j => ({ ...j }));
  const defaults = {
    plannerMode: 'single',
    selectedBossId: 'zakum',
    partyMode: 'single',
    selectedPreset: 'custom',
    allowPug: true,
    multiBossQueue: fallbackQueue,
    selectedMultiJobUid: fallbackQueue[0]?.uid || null,
    multiBossPugFilter: 'all',
    showAllMultiBossPlans: false,
    multiBossSortByDate: true
  };
  try {
    const raw = localStorage.getItem(PLANNER_SETTINGS_KEY);
    if (!raw) return defaults;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return defaults;

    const plannerMode = data.plannerMode === 'multi' ? 'multi' : 'single';
    const selectedBossId = validBossIds.has(data.selectedBossId) ? data.selectedBossId : 'zakum';
    const partyMode = typeof data.partyMode === 'string' && data.partyMode ? data.partyMode : 'single';
    const selectedPreset = typeof data.selectedPreset === 'string' && data.selectedPreset ? data.selectedPreset : 'custom';

    let multiBossQueue = fallbackQueue;
    if (Array.isArray(data.multiBossQueue)) {
      multiBossQueue = data.multiBossQueue
        .filter(j => j && validBossIds.has(j.bossId))
        .map((j, idx) => ({
          uid: typeof j.uid === 'string' && j.uid ? j.uid : `mb_restored_${idx}_${Date.now()}`,
          bossId: j.bossId,
          slotKey: typeof j.slotKey === 'string' && j.slotKey ? j.slotKey : 'custom',
          ...(j.rules && typeof j.rules === 'object' ? { rules: { ...j.rules } } : {}),
          ...(Array.isArray(j.customMemberIds) ? { customMemberIds: [...j.customMemberIds] } : {}),
          ...(j.memberPrefs && typeof j.memberPrefs === 'object' ? { memberPrefs: JSON.parse(JSON.stringify(j.memberPrefs)) } : {})
        }));
    }

    const hasSelUid = multiBossQueue.some(j => j.uid === data.selectedMultiJobUid);
    const selectedMultiJobUid = hasSelUid ? data.selectedMultiJobUid : (multiBossQueue[0]?.uid || null);
    const multiBossPugFilter = typeof data.multiBossPugFilter === 'string' && data.multiBossPugFilter ? data.multiBossPugFilter : 'all';
    const showAllMultiBossPlans = Boolean(data.showAllMultiBossPlans);
    const multiBossSortByDate = data.multiBossSortByDate !== undefined ? Boolean(data.multiBossSortByDate) : true;

    return {
      plannerMode,
      selectedBossId,
      partyMode,
      selectedPreset,
      allowPug: typeof data.allowPug === 'boolean' ? data.allowPug : defaults.allowPug,
      multiBossQueue,
      selectedMultiJobUid,
      multiBossPugFilter,
      showAllMultiBossPlans,
      multiBossSortByDate
    };
  } catch (e) {
    return defaults;
  }
}

function savePlannerSettings() {
  try {
    const payload = {
      plannerMode: state.plannerMode === 'multi' ? 'multi' : 'single',
      selectedBossId: state.selectedBossId,
      partyMode: state.partyMode,
      selectedPreset: state.selectedPreset,
      allowPug: state.allowPug === true,
      multiBossQueue: (state.multiBossQueue || []).map(j => ({
        uid: j.uid,
        bossId: j.bossId,
        slotKey: j.slotKey,
        ...(j.rules ? { rules: { ...j.rules } } : {}),
        ...(Array.isArray(j.customMemberIds) ? { customMemberIds: [...j.customMemberIds] } : {}),
        ...(j.memberPrefs && Object.keys(j.memberPrefs).length > 0 ? { memberPrefs: j.memberPrefs } : {})
      })),
      selectedMultiJobUid: state.selectedMultiJobUid,
      multiBossPugFilter: state.multiBossPugFilter || 'all',
      showAllMultiBossPlans: Boolean(state.showAllMultiBossPlans),
      multiBossSortByDate: state.multiBossSortByDate !== false
    };
    localStorage.setItem(PLANNER_SETTINGS_KEY, JSON.stringify(payload));
  } catch (e) {}
}

const initialPlannerSettings = loadPlannerSettings();

let state = {
  members: loadMembers(),
  lockedLineups: loadLockedLineups(),
  preferredDays: loadPreferredDays(),
  lockExcludeMode: 'character', // 'character' = 排除該玩家已鎖定角色(分身仍可排其他團), 'member' = 排除整位玩家(一人限一團)
  selectedBossId: initialPlannerSettings.selectedBossId,
  selectedPreset: initialPlannerSettings.selectedPreset,
  activeMemberIds: [],
  partyMode: initialPlannerSettings.partyMode,
  requireBishop: true,
  requireMage: false,
  requireSE: true,
  requireHB: !!BOSSES.find(boss => boss.id === initialPlannerSettings.selectedBossId)?.requireHB,
  requireBucc: false,
  requireShad: false,
  requireNL: false,
  preferMw20: true,
  allowDualBox: false,
  allowPug: initialPlannerSettings.allowPug,
  pugCount: 'auto',
  pugClass: 'auto',
  expandedGroupKey: null,
  showAllSplitPlans: false,
  plannerMode: initialPlannerSettings.plannerMode,
  selectedMultiJobUid: initialPlannerSettings.selectedMultiJobUid,
  multiBossQueue: initialPlannerSettings.multiBossQueue,
  multiBossResults: null,
  multiBossPlans: null,
  selectedMultiPlanIdx: 0,
  showAllMultiBossPlans: initialPlannerSettings.showAllMultiBossPlans,
  multiBossPugFilter: initialPlannerSettings.multiBossPugFilter,
  multiBossSortByDate: initialPlannerSettings.multiBossSortByDate
};

const RUN_COUNT_CN = { 1: '單', 2: '雙', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九', 10: '十' };

function getRequestedRunCount(mode = state.partyMode) {
  const modeMap = {
    single: 1,
    tworuns: 2,
    threeruns: 3,
    fourruns: 4,
    fiveruns: 5
  };
  if (modeMap[mode]) return modeMap[mode];
  const n = Number(mode);
  if (Number.isFinite(n) && n >= 1) return Math.min(10, Math.round(n));
  return 1;
}

function runCountToPartyMode(count) {
  const n = Math.max(1, Math.min(10, Math.round(Number(count) || 1)));
  const reverseMap = { 1: 'single', 2: 'tworuns', 3: 'threeruns', 4: 'fourruns', 5: 'fiveruns' };
  return reverseMap[n] || String(n);
}

function setPartyRunCount(count) {
  const nextCount = Math.max(1, Math.min(10, Math.round(Number(count) || 1)));
  state.partyMode = runCountToPartyMode(nextCount);
  state.showAllSplitPlans = false;
  renderAll();
}

function getLockedUsage() {
  const lockedMemberIds = new Set();
  const lockedClassesByMember = new Map();
  const activeLineups = (state.lockedLineups || []).filter(l => l.enabled !== false);

  activeLineups.forEach(lineup => {
    if (state.lockExcludeMode === 'none') return;
    (lineup.members || []).forEach(entry => {
      if (entry.isPug || !entry.memberId) return;
      lockedMemberIds.add(entry.memberId);
      if (!lockedClassesByMember.has(entry.memberId)) {
        lockedClassesByMember.set(entry.memberId, []);
      }
      lockedClassesByMember.get(entry.memberId).push({
        classId: entry.classId,
        classShort: entry.classShort || CLASS_MAP[entry.classId]?.short || entry.classId,
        lineupId: lineup.id,
        lineupTitle: lineup.title,
        slotLabel: lineup.slotLabel,
        bossName: lineup.bossName
      });
    });
  });

  function isClassLocked(memberId, classId) {
    if (state.lockExcludeMode === 'member') {
      return lockedMemberIds.has(memberId);
    }
    const entries = lockedClassesByMember.get(memberId);
    if (!entries) return false;
    const member = state.members.find(x => x.id === memberId);
    const maxRuns = getClassMaxRuns(member, classId);
    return entries.filter(e => e.classId === classId).length >= maxRuns;
  }

  function getClassLockEntries(memberId, classId) {
    const entries = lockedClassesByMember.get(memberId) || [];
    if (state.lockExcludeMode === 'member') return entries;
    return entries.filter(e => e.classId === classId);
  }

  function getAvailableClasses(member) {
    if (state.lockExcludeMode === 'member' && lockedMemberIds.has(member.id)) {
      return [];
    }
    return (member.classes || []).filter(cid => !isClassLocked(member.id, cid));
  }

  function isMemberFullyExcluded(member) {
    return getAvailableClasses(member).length === 0;
  }

  return {
    activeLineups,
    lockedMemberIds,
    lockedClassesByMember,
    isClassLocked,
    getClassLockEntries,
    getAvailableClasses,
    isMemberFullyExcluded
  };
}

function getEffectiveMembersForPlanning(memberList, bossOrId = state.selectedBossId) {
  const usage = getLockedUsage();
  const boss = typeof bossOrId === 'string'
    ? BOSSES.find(b => b.id === bossOrId)
    : (bossOrId || BOSSES.find(b => b.id === state.selectedBossId));
  const result = [];
  for (const m of memberList) {
    const availClasses = usage.getAvailableClasses(m).filter(cid => isClassEnabledForBoss(m, cid, boss));
    if (availClasses.length === 0) continue;
    const effectiveLocked = (m.lockedClass && availClasses.includes(m.lockedClass)) ? m.lockedClass : null;
    const hasManualPref = !!(m.manualPref && m.preferredClass && availClasses.includes(m.preferredClass));
    const eligibleAvail = availClasses.filter(cid => isClassEligibleForBoss(m, cid, boss));
    const effectivePref = hasManualPref
      ? m.preferredClass
      : (m.preferredClass && eligibleAvail.includes(m.preferredClass))
      ? m.preferredClass
      : (m.mainClass && eligibleAvail.includes(m.mainClass))
      ? m.mainClass
      : (eligibleAvail[0] || (m.mainClass && availClasses.includes(m.mainClass) ? m.mainClass : availClasses[0]));
    result.push({
      ...m,
      classes: availClasses,
      lockedClass: effectiveLocked,
      preferredClass: effectivePref,
      manualPref: hasManualPref
    });
  }
  return result;
}

function lockLineup(boss, slotKey, slotLabel, compSig, assignment, customSuffix = '') {
  const teamNum = state.lockedLineups.length + 1;
  const defaultTitle = `第 ${teamNum} 團${customSuffix ? ` (${customSuffix})` : ''}｜${boss.name}`;
  const newLock = {
    id: `lock_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title: defaultTitle,
    bossId: boss.id,
    bossName: boss.name,
    slotKey: slotKey || state.selectedPreset || 'custom',
    slotLabel: slotLabel || '自訂時段',
    compSig,
    enabled: true,
    members: assignment.map(item => ({
      memberId: item.member.baseMemberId || item.member.id,
      memberName: item.member.name,
      baseName: item.member.baseName || item.member.name,
      classId: item.classId,
      classShort: item.classObj?.short || item.classId,
      className: item.classObj?.name || item.classId,
      badge: item.classObj?.badge || '',
      level: item.level || getClassLevel(item.member, item.classId),
      hasMw20: hasClassMw20(item.member, item.classId),
      isPug: !!item.member.isPug,
      isDualPrimary: !!item.isDualPrimary,
      isDualSecondary: !!item.isDualSecondary
    }))
  };
  state.lockedLineups.push(newLock);
  saveLockedLineups(state.lockedLineups);

  // Automatically uncheck members who now have 0 remaining unlocked characters (only in single-boss mode)
  if (state.plannerMode !== 'multi') {
    const usage = getLockedUsage();
    state.activeMemberIds = state.activeMemberIds.filter(id => {
      const m = state.members.find(x => x.id === id);
      return m && !usage.isMemberFullyExcluded(m);
    });
  }
  renderAll();
}

function createPugMembers(count = 1, minLevel = 140) {
  const pCount = Math.max(1, count);
  const lvl = Math.max(140, minLevel);
  const classLevels = Object.fromEntries(CLASSES.map(c => [c.id, lvl]));
  const pugs = [];

  for (let i = 1; i <= pCount; i++) {
    const isSpecific = (i === 1 && state.pugClass !== 'auto');
    const classes = isSpecific ? [state.pugClass] : CLASSES.map(c => c.id);
    pugs.push({
      id: `__pug_${i}__`,
      name: pCount === 1 ? '📢外找路人' : `📢外找路人#${i}`,
      classes,
      mainClass: classes[0],
      preferredClass: null,
      lockedClass: isSpecific ? state.pugClass : null,
      classLevels,
      priorityAttend: true,
      occasional: false,
      isPug: true
    });
  }
  return pugs;
}

function createPugMember(minLevel = 140) {
  return createPugMembers(1, minLevel)[0];
}

function parseSlotKey(slotKey) {
  if (!slotKey || slotKey === 'custom') return null;
  const rangeMatch = String(slotKey).match(/^([a-z]+)_r(\d+)_(\d+)$/);
  if (rangeMatch) {
    const startMin = Number(rangeMatch[2]);
    const endMin = Number(rangeMatch[3]);
    if (DAYS.some(d => d.id === rangeMatch[1]) && endMin > startMin) {
      return { dayId: rangeMatch[1], startMin, endMin, isRange: true };
    }
    return null;
  }
  const hourMatch = String(slotKey).match(/^([a-z]+)_h(\d+)$/);
  if (hourMatch) {
    const h = Number(hourMatch[2]);
    if (DAYS.some(d => d.id === hourMatch[1]) && h >= 0 && h < 24) {
      return { dayId: hourMatch[1], periodId: `h${h}`, startMin: h * 60, endMin: (h + 1) * 60, isRange: false };
    }
  }
  return null;
}

function formatSlotKeyLabel(slotKey, useFullDay = false) {
  if (!slotKey || slotKey === 'custom') return '手動勾選名單';
  const parsed = parseSlotKey(slotKey);
  if (!parsed) return '自訂時段';
  const day = DAYS.find(d => d.id === parsed.dayId);
  const dayText = day ? (useFullDay ? day.fullLabel : day.label) : parsed.dayId;
  return `${dayText} ${formatMinutesLabel(parsed.startMin)}-${formatMinutesLabel(parsed.endMin)}`;
}

function isMemberAvailableInTimeRange(member, dayId, startMin, endMin) {
  if (!member || !dayId || endMin <= startMin) return false;
  const ranges = getMemberDayRanges(member, dayId);
  return ranges.some(r => r.start <= startMin && r.end >= endMin);
}

function isMemberAvailableForSlotKey(member, slotKey) {
  const parsed = parseSlotKey(slotKey);
  if (!parsed) return false;
  return isMemberAvailableInTimeRange(member, parsed.dayId, parsed.startMin, parsed.endMin);
}

function buildCandidateSlotDescriptors(members) {
  const descriptors = [];
  DAYS.forEach(day => {
    const pointSet = new Set();
    members.forEach(m => {
      getMemberDayRanges(m, day.id).forEach(r => {
        pointSet.add(r.start);
        pointSet.add(r.end);
      });
    });
    const points = [...pointSet].sort((a, b) => a - b);
    if (points.length < 2) return;

    const mergedSegs = [];
    for (let i = 0; i < points.length - 1; i++) {
      const segStart = points[i];
      const segEnd = points[i + 1];
      if (segEnd <= segStart) continue;
      const rawMembers = members.filter(m => isMemberAvailableInTimeRange(m, day.id, segStart, segEnd));
      if (rawMembers.length === 0) continue;
      const sig = rawMembers.map(m => m.id).sort().join(',');
      const last = mergedSegs[mergedSegs.length - 1];
      if (last && last.end === segStart && last.sig === sig) {
        last.end = segEnd;
      } else {
        mergedSegs.push({ start: segStart, end: segEnd, rawMembers, sig });
      }
    }

    mergedSegs.forEach(seg => {
      descriptors.push({
        key: `${day.id}_r${seg.start}_${seg.end}`,
        dayId: day.id,
        startMin: seg.start,
        endMin: seg.end,
        shortRange: `${formatMinutesLabel(seg.start)}-${formatMinutesLabel(seg.end)}`,
        rawMembers: seg.rawMembers
      });
    });
  });
  return descriptors;
}

function formatDurationHoursText(mins) {
  const hrs = Math.round((Number(mins || 0) / 60) * 100) / 100;
  return `${hrs}小時`;
}

function findCommonTimeSlotsForAssignment(assignments, preferAvoidKeys = null, avoidDays = null, durationOpts = null) {
  const minDurationMin = Number(durationOpts?.minDurationMin) || 60;
  const idealDurationMin = Number(durationOpts?.idealDurationMin) || minDurationMin;
  const memberMap = new Map();
  (Array.isArray(assignments) ? assignments : []).forEach(item => {
    if (!item || !item.member || item.member.isPug) return;
    const mid = item.member.baseMemberId || item.member.id;
    if (!mid || memberMap.has(mid)) return;
    const fullMember = state.members.find(m => m.id === mid) || item.member;
    memberMap.set(mid, fullMember);
  });

  const members = [...memberMap.values()];
  if (members.length === 0) {
    return {
      fullMatches: [],
      qualifiedMatches: [],
      bestPartial: null,
      primary: null,
      primarySlotKey: 'custom',
      primaryLabel: '手動勾選名單',
      allLabels: [],
      shortDurationWarning: false,
      minDurationMin,
      idealDurationMin
    };
  }

  const fullMatches = [];
  let bestPartial = null;

  DAYS.forEach(day => {
    const pointSet = new Set();
    members.forEach(m => {
      getMemberDayRanges(m, day.id).forEach(r => {
        pointSet.add(r.start);
        pointSet.add(r.end);
      });
    });
    const points = [...pointSet].sort((a, b) => a - b);
    if (points.length < 2) return;

    const mergedSegs = [];
    for (let i = 0; i < points.length - 1; i++) {
      const segStart = points[i];
      const segEnd = points[i + 1];
      if (segEnd <= segStart) continue;
      const availMembers = members.filter(m => isMemberAvailableInTimeRange(m, day.id, segStart, segEnd));
      if (availMembers.length === 0) continue;
      const sig = availMembers.map(m => m.id).sort().join(',');
      const last = mergedSegs[mergedSegs.length - 1];
      if (last && last.end === segStart && last.sig === sig) {
        last.end = segEnd;
      } else {
        mergedSegs.push({ start: segStart, end: segEnd, availMembers, sig });
      }
    }

    mergedSegs.forEach(seg => {
      const duration = seg.end - seg.start;
      const key = `${day.id}_r${seg.start}_${seg.end}`;
      const label = `${day.label} ${formatMinutesLabel(seg.start)}-${formatMinutesLabel(seg.end)}`;
      if (seg.availMembers.length === members.length) {
        fullMatches.push({
          key,
          dayId: day.id,
          dayLabel: day.label,
          startMin: seg.start,
          endMin: seg.end,
          duration,
          label
        });
      } else {
        const availIds = new Set(seg.availMembers.map(m => m.id));
        const missingNames = members.filter(m => !availIds.has(m.id)).map(m => m.name);
        if (
          !bestPartial ||
          seg.availMembers.length > bestPartial.availCount ||
          (seg.availMembers.length === bestPartial.availCount && duration > bestPartial.duration)
        ) {
          bestPartial = {
            key,
            label,
            duration,
            availCount: seg.availMembers.length,
            totalCount: members.length,
            missingNames
          };
        }
      }
    });
  });

  if (fullMatches.length > 0) {
    const qualifiedMatches = fullMatches.filter(m => m.duration >= minDurationMin);
    const prefDaySet = getPreferredDaySet();
    const ranked = [...fullMatches].sort((a, b) => {
      const aQual = a.duration >= minDurationMin ? 1 : 0;
      const bQual = b.duration >= minDurationMin ? 1 : 0;
      if (aQual !== bQual) return bQual - aQual;
      const aDayAvoid = avoidDays && avoidDays.has(a.dayId) ? 1 : 0;
      const bDayAvoid = avoidDays && avoidDays.has(b.dayId) ? 1 : 0;
      if (aDayAvoid !== bDayAvoid) return aDayAvoid - bDayAvoid;
      const aUsed = preferAvoidKeys && preferAvoidKeys.has(a.key) ? 1 : 0;
      const bUsed = preferAvoidKeys && preferAvoidKeys.has(b.key) ? 1 : 0;
      if (aUsed !== bUsed) return aUsed - bUsed;
      const aPref = prefDaySet.has(a.dayId) ? 1 : 0;
      const bPref = prefDaySet.has(b.dayId) ? 1 : 0;
      if (aPref !== bPref) return bPref - aPref;
      const aIdeal = a.duration >= idealDurationMin ? 1 : 0;
      const bIdeal = b.duration >= idealDurationMin ? 1 : 0;
      if (aIdeal !== bIdeal) return bIdeal - aIdeal;
      if (b.duration !== a.duration) return b.duration - a.duration;
      return 0;
    });
    const primary = ranked[0];
    return {
      fullMatches,
      qualifiedMatches,
      bestPartial,
      primary,
      primarySlotKey: primary.key,
      primaryLabel: primary.label,
      allLabels: (qualifiedMatches.length > 0 ? qualifiedMatches : fullMatches).map(x => x.label),
      shortDurationWarning: Boolean(primary && primary.duration < minDurationMin),
      minDurationMin,
      idealDurationMin
    };
  }

  return {
    fullMatches: [],
    qualifiedMatches: [],
    bestPartial,
    primary: null,
    primarySlotKey: 'custom',
    primaryLabel: bestPartial
      ? `無全員共同時段（最佳 ${bestPartial.availCount}/${bestPartial.totalCount} 人：${bestPartial.label}）`
      : '無全員共同時段',
    allLabels: [],
    shortDurationWarning: false,
    minDurationMin,
    idealDurationMin
  };
}

function assignDistinctZakumAutoTimes(zakumItems, fixedZakumDays = new Set()) {
  const MIN_ZAK_MIN = 90;
  const IDEAL_ZAK_MIN = 120;
  const prefDaySet = getPreferredDaySet();
  const resultMap = new Map();
  const prepared = [];

  (Array.isArray(zakumItems) ? zakumItems : []).forEach(entry => {
    const fullMatches = entry?.autoTimeInfo?.fullMatches || [];
    if (fullMatches.length === 0) {
      resultMap.set(entry.itemRef, { chosen: null, isSameDayConflict: false, isShortDuration: false });
      return;
    }
    const bestPerDay = new Map();
    fullMatches.forEach(m => {
      const prev = bestPerDay.get(m.dayId);
      if (!prev) {
        bestPerDay.set(m.dayId, m);
      } else {
        const mIdeal = m.duration >= IDEAL_ZAK_MIN ? 1 : 0;
        const pIdeal = prev.duration >= IDEAL_ZAK_MIN ? 1 : 0;
        const mMin = m.duration >= MIN_ZAK_MIN ? 1 : 0;
        const pMin = prev.duration >= MIN_ZAK_MIN ? 1 : 0;
        if (
          mMin > pMin ||
          (mMin === pMin && mIdeal > pIdeal) ||
          (mMin === pMin && mIdeal === pIdeal && m.duration > prev.duration)
        ) {
          bestPerDay.set(m.dayId, m);
        }
      }
    });
    const dayChoices = [...bestPerDay.values()].sort((a, b) => {
      const aMin = a.duration >= MIN_ZAK_MIN ? 1 : 0;
      const bMin = b.duration >= MIN_ZAK_MIN ? 1 : 0;
      if (aMin !== bMin) return bMin - aMin;
      const aPref = prefDaySet.has(a.dayId) ? 1 : 0;
      const bPref = prefDaySet.has(b.dayId) ? 1 : 0;
      if (aPref !== bPref) return bPref - aPref;
      const aIdeal = a.duration >= IDEAL_ZAK_MIN ? 1 : 0;
      const bIdeal = b.duration >= IDEAL_ZAK_MIN ? 1 : 0;
      if (aIdeal !== bIdeal) return bIdeal - aIdeal;
      return b.duration - a.duration;
    });
    const qualifiedChoices = dayChoices.filter(c => c.duration >= MIN_ZAK_MIN);
    prepared.push({
      itemRef: entry.itemRef,
      dayChoices: qualifiedChoices.length > 0 ? qualifiedChoices : dayChoices,
      allShortOnly: qualifiedChoices.length === 0,
      bestFallback: dayChoices[0]
    });
  });

  if (prepared.length === 0) return resultMap;

  const sortedByFlex = [...prepared].sort((a, b) => a.dayChoices.length - b.dayChoices.length);
  const btItems = sortedByFlex.slice(0, 6);
  const greedyItems = sortedByFlex.slice(6);

  let bestScoreTuple = [-1, -1, -1, -1, -1]; // [qualifiedDistinct, totalDistinct, prefCount, idealCount, totalDuration]
  let bestAssign = new Array(btItems.length).fill(null);

  const usedDays = new Set(fixedZakumDays);
  const curAssign = new Array(btItems.length).fill(null);

  const isBetterTuple = (a, b) => {
    for (let i = 0; i < 5; i++) {
      if (a[i] !== b[i]) return a[i] > b[i];
    }
    return false;
  };

  const dfs = (idx, qualDistinct, totalDistinct, prefCnt, idealCnt, durSum) => {
    if (idx === btItems.length) {
      const tup = [qualDistinct, totalDistinct, prefCnt, idealCnt, durSum];
      if (isBetterTuple(tup, bestScoreTuple)) {
        bestScoreTuple = tup;
        bestAssign = [...curAssign];
      }
      return;
    }
    const item = btItems[idx];
    let triedDistinct = false;
    for (const ch of item.dayChoices) {
      if (!usedDays.has(ch.dayId)) {
        triedDistinct = true;
        usedDays.add(ch.dayId);
        const isShort = ch.duration < MIN_ZAK_MIN;
        const isPref = prefDaySet.has(ch.dayId) ? 1 : 0;
        const isIdeal = ch.duration >= IDEAL_ZAK_MIN ? 1 : 0;
        curAssign[idx] = { chosen: ch, isSameDayConflict: false, isShortDuration: isShort };
        dfs(
          idx + 1,
          qualDistinct + (isShort ? 0 : 1),
          totalDistinct + 1,
          prefCnt + isPref,
          idealCnt + isIdeal,
          durSum + ch.duration
        );
        usedDays.delete(ch.dayId);
      }
    }
    if (!triedDistinct || totalDistinct + (btItems.length - idx - 1) >= bestScoreTuple[1]) {
      const fb = item.bestFallback;
      const isShort = fb.duration < MIN_ZAK_MIN;
      const isPref = prefDaySet.has(fb.dayId) ? 1 : 0;
      const isIdeal = fb.duration >= IDEAL_ZAK_MIN ? 1 : 0;
      curAssign[idx] = { chosen: fb, isSameDayConflict: true, isShortDuration: isShort };
      dfs(idx + 1, qualDistinct, totalDistinct, prefCnt + isPref, idealCnt + isIdeal, durSum + fb.duration);
    }
  };
  dfs(0, 0, 0, 0, 0, 0);

  const finalUsedDays = new Set(fixedZakumDays);
  btItems.forEach((item, idx) => {
    const res = bestAssign[idx] || {
      chosen: item.bestFallback,
      isSameDayConflict: true,
      isShortDuration: item.bestFallback.duration < MIN_ZAK_MIN
    };
    if (!res.isSameDayConflict && res.chosen) {
      finalUsedDays.add(res.chosen.dayId);
    }
    resultMap.set(item.itemRef, res);
  });

  greedyItems.forEach(item => {
    const nonConflict = item.dayChoices.find(ch => !finalUsedDays.has(ch.dayId));
    if (nonConflict) {
      finalUsedDays.add(nonConflict.dayId);
      resultMap.set(item.itemRef, {
        chosen: nonConflict,
        isSameDayConflict: false,
        isShortDuration: nonConflict.duration < MIN_ZAK_MIN
      });
    } else {
      resultMap.set(item.itemRef, {
        chosen: item.bestFallback,
        isSameDayConflict: true,
        isShortDuration: item.bestFallback.duration < MIN_ZAK_MIN
      });
    }
  });

  return resultMap;
}

function applyPreset(presetKey) {
  state.selectedPreset = presetKey;
  state.showAllSplitPlans = false;
  const usage = getLockedUsage();
  if (presetKey !== 'custom' && parseSlotKey(presetKey)) {
    state.activeMemberIds = state.members
      .filter(m => isMemberAvailableForSlotKey(m, presetKey) && !usage.isMemberFullyExcluded(m))
      .map(m => m.id);
  }
}

function renderPresetSlotOptions() {
  const select = document.getElementById('presetSlotSelect');
  const usage = getLockedUsage();
  const activeJob = state.plannerMode === 'multi' ? getActiveMultiBossJob() : null;
  const boss = BOSSES.find(b => b.id === (activeJob ? activeJob.bossId : state.selectedBossId));
  const candidates = buildCandidateSlotDescriptors(state.members);
  const allSlots = [];

  candidates.forEach(seg => {
    const totalRaw = seg.rawMembers;
    const avail = getEffectiveMembersForPlanning(totalRaw, boss);
    const count = avail.length;
    const charCount = avail.reduce((acc, m) => acc + m.classes.length, 0);
    const mw20Count = avail.filter(m => m.classes.some(cid => hasClassMw20(m, cid) && isClassAllowedForMember(m, cid, boss))).length;
    const excludedCount = totalRaw.length - count;
    const dayObj = DAYS.find(d => d.id === seg.dayId);
    if (count >= 1 || totalRaw.length >= 1) {
      const lockedHere = usage.activeLineups.filter(l => l.slotKey === seg.key).length;
      const mw20Note = mw20Count > 0 ? `・🍁${mw20Count}` : '';
      const lockNote = lockedHere > 0 ? ` 🔒${lockedHere}團` : '';
      const exclNote = excludedCount > 0 ? `・排${excludedCount}` : '';
      allSlots.push({
        key: seg.key,
        label: `${dayObj ? dayObj.label : seg.dayId} ${seg.shortRange}｜${count}人/${charCount}角${mw20Note}${exclNote}${lockNote}`,
        count
      });
    }
  });

  const fullGroup = allSlots.filter(s => s.count >= 6);
  const midGroup = allSlots.filter(s => s.count >= 4 && s.count < 6);
  const smallGroup = allSlots.filter(s => s.count > 0 && s.count <= 3);

  const renderGroup = (title, items) => {
    if (items.length === 0) return '';
    return `<optgroup label="${title}">${items.map(s => `<option value="${s.key}">${s.label}</option>`).join('')}</optgroup>`;
  };

  let currentKey = activeJob ? (activeJob.slotKey || 'custom') : state.selectedPreset;
  if (!activeJob && currentKey !== 'custom' && !parseSlotKey(currentKey)) {
    currentKey = allSlots[0] ? allSlots[0].key : 'custom';
    state.selectedPreset = currentKey;
  }

  let extraCustomOption = '';
  if (currentKey !== 'custom' && !allSlots.some(s => s.key === currentKey) && parseSlotKey(currentKey)) {
    const rawMatched = state.members.filter(m => isMemberAvailableForSlotKey(m, currentKey));
    const availMatched = getEffectiveMembersForPlanning(rawMatched, boss);
    const charCnt = availMatched.reduce((acc, m) => acc + m.classes.length, 0);
    extraCustomOption = `<option value="${currentKey}">🎯 自訂區段：${formatSlotKeyLabel(currentKey)}｜${availMatched.length}人/${charCnt}角</option>`;
  }

  select.innerHTML =
    extraCustomOption +
    renderGroup('🔥 熱門滿團時段（可用 6 人以上）', fullGroup) +
    renderGroup('⭐ 中型團時段（可用 4 ~ 5 人）', midGroup) +
    renderGroup('📅 小型/雙開團時段（可用 1 ~ 3 人）', smallGroup) +
    `<option value="custom">🛠️ 手動自由勾選出席人員</option>`;

  select.value = currentKey;
}

state.activeMemberIds = state.members.filter(m => !getLockedUsage().isMemberFullyExcluded(m)).map(m => m.id);

function getCombinations(arr, k) {
  if (k === 0) return [[]];
  if (arr.length < k) return [];
  const [first, ...rest] = arr;
  const withFirst = getCombinations(rest, k - 1).map(c => [first, ...c]);
  const withoutFirst = getCombinations(rest, k);
  return [...withFirst, ...withoutFirst];
}

const TIER160_BOSS_IDS = new Set(['horntail', 'krexel']);

function isTier160Low150Class(cid) {
  return ['bs', 'il', 'fp', 'fw'].includes(cid);
}

function isTier160Low155Class(cid) {
  return ['hero', 'pala', 'dk', 'sm', 'bucc', 'st', 'shad'].includes(cid);
}

function isHorntail155Class(cid) {
  return isTier160Low155Class(cid);
}
const isWarriorClass = isHorntail155Class;

function getMinLevelForClass(bossOrId, cid) {
  const bObj = typeof bossOrId === 'string'
    ? BOSSES.find(b => b.id === bossOrId)
    : (bossOrId || BOSSES.find(b => b.id === state.selectedBossId));
  if (bObj && TIER160_BOSS_IDS.has(bObj.id)) {
    if (isTier160Low150Class(cid)) return 150;
    if (isTier160Low155Class(cid)) return 155;
  }
  return bObj ? (bObj.minLevel || 1) : 1;
}

function formatClassLevelTagHtml(cid, lvl) {
  if (lvl >= 170) {
    return '<span class="text-lime-300">✓ 可全王 (含蝴蝶王/樹王/龍王)</span>';
  }
  const reqHt = getMinLevelForClass('horntail', cid);
  const reqKrex = getMinLevelForClass('krexel', cid);
  if (lvl >= reqHt && lvl >= reqKrex) {
    const suffix = reqHt < 160 && lvl < 160 ? ` (${reqHt}+)` : '';
    return `<span class="text-purple-300">✓ 可龍王/樹王/困拉/炎魔${suffix}</span>`;
  }
  if (lvl >= reqKrex) {
    return `<span class="text-lime-300">✓ 可樹王/困拉/炎魔 (${reqKrex}+)</span>`;
  }
  if (lvl >= 140) {
    return '<span class="text-emerald-400">✓ 可困拉/炎魔</span>';
  }
  if (lvl >= ZAKUM_EXP_MIN_LEVEL) {
    return '<span class="text-amber-300">✓ 可炎魔 (未滿140)</span>';
  }
  if (lvl >= 125) {
    return '<span class="text-amber-300">✓ 可炎魔（可打寶、無經驗）</span>';
  }
  return '<span class="text-rose-400">未滿125（僅普拉）</span>';
}

function isClassEligibleForBoss(member, cid, bossOrId) {
  const req = getMinLevelForClass(bossOrId, cid);
  return getClassLevel(member, cid) >= req;
}

function isClassAllowedForMember(member, cid, bossOrId) {
  if (member.isPug) return true;
  if (!isClassEnabledForBoss(member, cid, bossOrId)) return false;
  if (member.lockedClass === cid) return true;
  if (member.manualPref && member.preferredClass === cid) return true;
  return isClassEligibleForBoss(member, cid, bossOrId);
}

function pickSmartPugClassesForParty(guildAssignment, pugMembers, boss, hintTargets = null) {
  if (pugMembers.length === 0) return [[]];
  const bId = boss ? boss.id : state.selectedBossId;

  // If only 1 PUG and not locked, allow exploring key candidate classes so single-party view shows rich options
  if (pugMembers.length === 1 && !hintTargets) {
    const p0 = pugMembers[0];
    if (p0.lockedClass) return [[p0.lockedClass]];
    const candidatePool = bId === 'horntail'
      ? ['dk', 'bm', 'mm', 'bucc', 'shad', 'hero', 'pala', 'bs']
      : bId === 'krexel'
      ? ['il', 'fp', 'bs', 'dk', 'bm', 'mm', 'nl', 'hero']
      : bId === 'epinea'
      ? ['dk', 'nl', 'bm', 'mm', 'hero', 'shad', 'cors', 'bucc', 'bs']
      : ['bs', 'dk', 'bm', 'mm', 'il', 'fp', 'nl', 'hero', 'bucc', 'shad'];
    return candidatePool.filter(c => p0.classes.includes(c)).map(c => [c]);
  }

  // For multiple PUGs (or guided party target filling), deterministically compute needed classes + top DPS variants
  const counts = {};
  CLASSES.forEach(c => counts[c.id] = 0);
  guildAssignment.forEach(a => counts[a.classId] = (counts[a.classId] || 0) + 1);

  const neededQueue = [];
  if (hintTargets) {
    // Explicit role targets passed from 2-party Horntail coordinator
    for (const reqCid of hintTargets) {
      neededQueue.push(reqCid);
    }
  } else if (bId === 'horntail') {
    if (counts.dk < 1) neededQueue.push('dk');
    if (counts.bm + counts.mm < 1) neededQueue.push('bm');
    if (counts.bucc < 1) neededQueue.push('bucc');
    if (counts.shad < 1) neededQueue.push('shad');
  } else if (bId === 'krexel') {
    const mages = counts.il + counts.fp + Math.min(counts.bs, 1);
    for (let m = mages; m < 2; m++) neededQueue.push(m === 0 ? 'il' : 'fp');
    if (counts.dk < 1) neededQueue.push('dk');
    if (counts.bm + counts.mm < 1) neededQueue.push('bm');
  } else if (bId === 'epinea') {
    if (state.requireHB && counts.dk < 1) neededQueue.push('dk');
    if (state.requireSE && (counts.bm + counts.mm) < 1) neededQueue.push('bm');
    if (state.requireNL) {
      for (let n = counts.nl; n < 2; n++) neededQueue.push('nl');
    }
    if (state.requireBishop && counts.bs < 1) neededQueue.push('bs');
    if (state.requireShad && counts.shad < 1) neededQueue.push('shad');
    if (state.requireBucc && counts.bucc < 1) neededQueue.push('bucc');
  } else {
    if (state.requireBishop && counts.bs < 1) neededQueue.push('bs');
    if (state.requireMage && (counts.il + counts.fp) < 1) neededQueue.push('il');
    if (state.requireHB && counts.dk < 1) neededQueue.push('dk');
    if (state.requireSE && (counts.bm + counts.mm) < 1) neededQueue.push('bm');
    if (state.requireBucc && counts.bucc < 1) neededQueue.push('bucc');
    if (state.requireShad && counts.shad < 1) neededQueue.push('shad');
    if (state.requireNL && counts.nl < 1) neededQueue.push('nl');
  }

  const buildSeq = (primaryDps, secondaryDps) => {
    const q = [...neededQueue];
    const chosen = [];
    for (let i = 0; i < pugMembers.length; i++) {
      const pm = pugMembers[i];
      if (pm.lockedClass) {
        chosen.push(pm.lockedClass);
        const qIdx = q.indexOf(pm.lockedClass);
        if (qIdx !== -1) q.splice(qIdx, 1);
      } else if (q.length > 0) {
        chosen.push(q.shift());
      } else {
        chosen.push((i % 2 === 0) ? primaryDps : secondaryDps);
      }
    }
    return chosen;
  };

  // Horntail: fill required support roles first, then recruit warriors for spare DPS slots.
  const seq1 = bId === 'horntail' ? buildSeq('hero', 'hero') : buildSeq('nl', 'hero');
  if (hintTargets) return [seq1];
  const seq2 = bId === 'horntail' ? buildSeq('hero', 'pala') : buildSeq('hero', 'nl');
  const sig1 = seq1.slice().sort().join(',');
  const sig2 = seq2.slice().sort().join(',');
  return sig1 === sig2 ? [seq1] : [seq1, seq2];
}

function generateAssignmentsForParty(partyMembers, minLevel = 1, boss = null, hintTargets = null) {
  const bObj = boss || BOSSES.find(b => b.id === boss || b.id === state.selectedBossId);
  const realMembers = partyMembers.filter(m => !m.isPug);
  const pugMembers = partyMembers.filter(m => m.isPug);
  const results = [];

  function backtrack(idx, currentAssignment) {
    if (idx === realMembers.length) {
      if (pugMembers.length === 0) {
        results.push([...currentAssignment]);
        return;
      }
      const pugClassSeqs = pickSmartPugClassesForParty(currentAssignment, pugMembers, bObj, hintTargets);
      for (const seq of pugClassSeqs) {
        const fullAsn = [...currentAssignment];
        for (let i = 0; i < pugMembers.length; i++) {
          const pm = pugMembers[i];
          const cid = seq[i];
          fullAsn.push({ member: pm, classId: cid, classObj: CLASS_MAP[cid], level: getClassLevel(pm, cid) });
        }
        results.push(fullAsn);
      }
      return;
    }
    const member = realMembers[idx];
    const eligibleClasses = member.classes.filter(cid => isClassAllowedForMember(member, cid, bObj));
    const allowedClasses = (member.lockedClass && eligibleClasses.includes(member.lockedClass))
      ? [member.lockedClass]
      : eligibleClasses;
    for (const cid of allowedClasses) {
      currentAssignment.push({ member, classId: cid, classObj: CLASS_MAP[cid], level: getClassLevel(member, cid) });
      backtrack(idx + 1, currentAssignment);
      currentAssignment.pop();
    }
  }
  backtrack(0, []);
  return results;
}

function canMemberDualBox(member) {
  if (!member || member.isPug) return false;
  const live = resolveLiveMember(member);
  const note = String(live?.note || '').trim();
  if (/不可雙開|不能雙開|無法雙開|不雙開/.test(note)) return false;
  const anyDualMarked = Array.isArray(state?.members) && state.members.some(m =>
    /可雙開/.test(String(m?.note || ''))
  );
  if (anyDualMarked) {
    return /可雙開/.test(note);
  }
  return true;
}

function generateDualBoxAssignmentsForParty(partyMembers, exactDualCount = null, minLevel = 1, boss = null) {
  const bObj = boss || BOSSES.find(b => b.id === boss || b.id === state.selectedBossId);
  if (partyMembers.length === 0 || partyMembers.length >= 6) return [];
  const maxDualBoxers = Math.min(3, 6 - partyMembers.length);
  const eligibleDualIndices = [];
  partyMembers.forEach((m, idx) => {
    if (m.isPug || !canMemberDualBox(m)) return;
    const eligibleClasses = m.classes.filter(cid => isClassAllowedForMember(m, cid, bObj));
    if (eligibleClasses.length >= 2) eligibleDualIndices.push(idx);
  });
  if (eligibleDualIndices.length === 0) return [];

  const results = [];
  const maxK = Math.min(maxDualBoxers, eligibleDualIndices.length);
  const minK = exactDualCount !== null ? exactDualCount : 1;
  const topK = exactDualCount !== null ? Math.min(exactDualCount, maxK) : maxK;

  for (let k = topK; k >= minK; k--) {
    if (k < 1 || k > maxK || results.length >= 600) continue;
    const dualIndexSets = getCombinations(eligibleDualIndices, k);
    for (const dualIndices of dualIndexSets) {
      if (results.length >= 600) break;
      const dualSet = new Set(dualIndices);

      function backtrack(idx, currentAssignment) {
        if (results.length >= 600) return;
        if (idx === partyMembers.length) {
          results.push([...currentAssignment]);
          return;
        }
        const member = partyMembers[idx];
        const eligibleClasses = member.classes.filter(cid => isClassAllowedForMember(member, cid, bObj));
        if (dualSet.has(idx)) {
          const classPairs = getCombinations(eligibleClasses, 2).filter(([c1, c2]) => {
            if (member.lockedClass && eligibleClasses.includes(member.lockedClass)) {
              return c1 === member.lockedClass || c2 === member.lockedClass;
            }
            return true;
          });
          for (const [c1, c2] of classPairs) {
            const primaryCid = (member.lockedClass === c2 || (!member.lockedClass && member.preferredClass === c2)) ? c2 : c1;
            const secondaryCid = primaryCid === c1 ? c2 : c1;
            const dualCloneMember = {
              ...member,
              baseMemberId: member.id,
              name: `${member.name}(雙開)`,
              baseName: member.name,
              isDualClone: true
            };
            currentAssignment.push({
              member,
              classId: primaryCid,
              classObj: CLASS_MAP[primaryCid],
              level: getClassLevel(member, primaryCid),
              isDualPrimary: true,
              dualPartnerShort: CLASS_MAP[secondaryCid]?.short || secondaryCid
            });
            currentAssignment.push({
              member: dualCloneMember,
              classId: secondaryCid,
              classObj: CLASS_MAP[secondaryCid],
              level: getClassLevel(member, secondaryCid),
              isDualSecondary: true,
              primaryShort: CLASS_MAP[primaryCid]?.short || primaryCid
            });
            backtrack(idx + 1, currentAssignment);
            currentAssignment.pop();
            currentAssignment.pop();
          }
        } else {
          const allowedClasses = (member.lockedClass && eligibleClasses.includes(member.lockedClass))
            ? [member.lockedClass]
            : eligibleClasses;
          for (const cid of allowedClasses) {
            currentAssignment.push({ member, classId: cid, classObj: CLASS_MAP[cid], level: getClassLevel(member, cid) });
            backtrack(idx + 1, currentAssignment);
            currentAssignment.pop();
          }
        }
      }

      backtrack(0, []);
    }
  }

  return results;
}

function scoreAssignment(assignment, boss, options = {}) {
  const { isSplitSubParty = false } = options;
  let bishops = 0;
  let seCount = 0;
  let hbCount = 0;
  let physicalDps = 0;
  let mageDps = 0;
  let nlCount = 0;
  let heroCount = 0;
  let buccCount = 0;
  let shadCount = 0;
  let bmCount = 0;
  let mmCount = 0;
  let pureNlCount = 0;
  let aoeCount = 0;
  let mw20Count = 0;
  const mw20Members = [];

  for (const item of assignment) {
    const cid = item.classId;
    if (CLASS_MAP[cid]?.hasAoe) aoeCount++;
    if (hasClassMw20(item.member, cid)) {
      mw20Count++;
      mw20Members.push(`${item.member.baseName || item.member.name}-${CLASS_MAP[cid]?.short || cid}`);
    }
    if (cid === 'bs') bishops++;
    if (cid === 'bm') {
      bmCount++;
      seCount++;
      physicalDps++;
    }
    if (cid === 'mm') {
      mmCount++;
      seCount++;
      physicalDps++;
    }
    if (cid === 'dk') {
      hbCount++;
      physicalDps++;
    }
    if (cid === 'nl') {
      pureNlCount++;
      nlCount++;
      physicalDps++;
    }
    if (cid === 'cors') {
      nlCount++;
      physicalDps++;
    }
    if (cid === 'hero' || cid === 'pala') {
      heroCount++;
      physicalDps++;
    }
    if (cid === 'bucc') {
      buccCount++;
      heroCount++;
      physicalDps++;
    }
    if (cid === 'shad') {
      shadCount++;
      heroCount++;
      physicalDps++;
    }
    if (cid === 'il' || cid === 'fp') {
      mageDps++;
    }
  }

  if ((boss.id === 'zakum' || boss.id === 'krexel') && bishops > 1) return null;
  if (boss.id === 'krexel' && seCount > 1) return null;
  if (state.requireBishop) {
    if (boss.id === 'hpap' || boss.id === 'zakum') {
      if (bishops !== 1) return null;
    } else if (bishops < 1) {
      return null;
    }
  }
  if (state.requireMage) {
    if (boss.id === 'hpap') {
      if (mageDps !== 1) return null;
    } else if (boss.id === 'krexel') {
      if (mageDps < 1 || mageDps + Math.min(bishops, 1) < 2) return null;
    } else if (mageDps < 1) {
      return null;
    }
  }
  // Every Horntail party needs a Shadower or Night Lord (Corsair does not count).
  if (boss.id === 'horntail' && !assignment.some(x => x.classId === 'shad' || x.classId === 'nl')) return null;
  if (state.requireSE && seCount < 1) return null;
  if (state.requireHB && hbCount < 1) return null;
  if (state.requireNL && pureNlCount < 1) return null;
  // For Horntail 12-person split, 1 Buccaneer and 2 Shadowers are checked at expedition level (since 2 Shadowers can both be in the Buccaneer party)
  if (state.requireShad && !(isSplitSubParty && boss.id === 'horntail') && shadCount < 1) return null;
  if (state.requireBucc && !(isSplitSubParty && boss.id === 'horntail') && buccCount < 1) return null;

  let score = 50;
  const tags = [];

  if (boss.id === 'horntail') {
    if (hbCount === 1) {
      score += 30;
      tags.push('1 黑騎士 (神聖之火防秒殺)');
    } else if (hbCount > 1) {
      score += 18;
      tags.push(`${hbCount} 黑騎士 (神聖之火)`);
    }
    if (bmCount >= 1 && mmCount >= 1) {
      score += 24;
      tags.push('箭神 + 神射手 (雙會心)');
    } else if (bmCount >= 1) {
      score += 26;
      tags.push('1 箭神 (會心之眼)');
    } else if (mmCount >= 1) {
      score += 26;
      tags.push('1 神射手 (會心之眼)');
    }
    if (seCount >= 1) {
      const seBeneficiaries = nlCount + heroCount + hbCount + seCount;
      score += seBeneficiaries * 5;
    }
    if (buccCount === 1) {
      score += 24;
      tags.push('1 拳霸 (時間置換 Time Leap)');
    } else if (buccCount > 1) {
      score += 14;
      tags.push(`${buccCount} 拳霸 (時間置換)`);
    }
    if (shadCount === 1) {
      score += 22;
      tags.push('1 刀賊 (煙霧彈防護)');
    } else if (shadCount > 1) {
      score += buccCount >= 1 ? 46 : 34;
      tags.push(buccCount >= 1 ? `★ ${shadCount} 刀賊 + 拳霸同隊 (時間置換雙煙霧彈)` : `${shadCount} 刀賊 (雙煙霧彈)`);
    }
    if (nlCount + (heroCount - buccCount - shadCount) >= 1) {
      score += (nlCount + (heroCount - buccCount - shadCount)) * 10;
      tags.push('高單體遠征輸出');
    }
    if (bishops === 1) {
      score += state.requireBishop ? 20 : 8;
      tags.push('1 主教 (祈禱/補血)');
    } else if (bishops > 1) {
      score -= 15;
      tags.push(`${bishops} 主教`);
    }
  } else if (boss.id === 'krexel') {
    const krexelMages = mageDps + Math.min(bishops, 1);
    if (krexelMages >= 2) {
      score += 36;
      tags.push(`★ ${krexelMages} 法師${bishops > 0 ? ' (含主教)' : ''} (樹王左右打怪控場)`);
    } else if (krexelMages === 1) {
      score += 15;
      tags.push('1 法師 (冰雷/火毒/主教)');
    }
    if (seCount >= 1) {
      const seBeneficiaries = nlCount + heroCount + hbCount + seCount;
      score += 22 + seBeneficiaries * 5;
      tags.push(`會心之眼 (強化 ${seBeneficiaries} 物理職)`);
    }
    if (hbCount >= 1) {
      score += 22;
      tags.push('神聖之火 (全隊+60%血魔防秒殺)');
    }
    if (nlCount + heroCount >= 2) {
      score += 15;
      tags.push('主力高單體輸出');
    }
    if (bishops === 1) {
      score += state.requireBishop ? 20 : 8;
      tags.push('1 主教 (祈禱/補血/可計入兩法)');
    } else if (bishops > 1) {
      score -= 5;
      tags.push(`${bishops} 主教`);
    }
  } else if (boss.id === 'epinea') {
    if (pureNlCount >= 2) {
      score += 38;
      tags.push(`★ ${pureNlCount} 標賊 (蝴蝶王雙標主力爆發)`);
    } else if (pureNlCount === 1) {
      score += 28;
      tags.push('★ 1 標賊 (蝴蝶王必備主力輸出)');
    }
    if (hbCount >= 1) {
      score += 28;
      tags.push('神聖之火 (1火黑騎必備防秒殺)');
    }
    if (seCount >= 1) {
      const seBeneficiaries = nlCount + heroCount + hbCount + seCount;
      score += 26 + seBeneficiaries * 6;
      tags.push(`會心之眼 (強化 ${seBeneficiaries} 物理職)`);
    }
    if (shadCount >= 1) {
      score += 16;
      tags.push(`${shadCount} 刀賊 (煙霧彈減壓)`);
    }
    if (nlCount + heroCount >= 2) {
      score += (nlCount + heroCount) * 8;
      tags.push('高單體輸出');
    }
    if (bishops === 1) {
      score += state.requireBishop ? 20 : 8;
      tags.push('1 主教 (祈禱/補血)');
    } else if (bishops > 1) {
      score -= 15;
      tags.push(`${bishops} 主教`);
    }
  } else {
    if (bishops === 1) {
      score += 22;
      tags.push('1 主教 (祈禱/復活/補血)');
    } else if (bishops > 1) {
      score += 10;
      tags.push(`${bishops} 主教`);
    }

    if (mageDps === 1) {
      score += 18;
      tags.push('1 法師 (冰雷/火毒)');
    } else if (mageDps > 1) {
      score += 12;
      tags.push(`${mageDps} 法師`);
    }

    if (seCount >= 1) {
      score += 20;
      const seBeneficiaries = nlCount + heroCount + hbCount + seCount;
      score += seBeneficiaries * 6;
      tags.push(`會心之眼 (強化 ${seBeneficiaries} 物理職)`);
    }
    if (hbCount >= 1) {
      score += 18;
      tags.push('神聖之火 (全隊+60%血魔防秒殺)');
    }

    if (boss.id === 'zakum') {
      if (mageDps >= 1) score += 10;
      if (hbCount >= 1) score += 8;
      if (bishops === 1 && seCount >= 1) score += 12;
      if (bishops > 1) score -= 15;
    } else if (boss.id === 'hpap') {
      if (bishops === 1 && mageDps === 1) {
        score += 25;
        tags.unshift('★ 1主教 + 1法師(冰雷/火毒) 標準配置');
      }
      if (hbCount >= 1) score += 16;
      if (nlCount + heroCount + hbCount >= 2 && seCount >= 1) {
        score += 15;
        tags.push('高單體爆發');
      }
    } else if (boss.id === 'pap') {
      if (nlCount + heroCount + hbCount >= 1 && seCount >= 1) score += 12;
      if (bishops === 1) score += 10;
      score += assignment.length * 4;
    }
  }

  if (bishops === 2) {
    score -= 20;
  } else if (bishops === 3) {
    score -= 65;
  } else if (bishops >= 4) {
    score -= 65 + (bishops - 3) * 70;
  }
  if (boss.id !== 'horntail') {
    if (seCount === 2) score -= 6;
    else if (seCount >= 3) score -= 14;
  } else if (seCount >= 3) {
    score -= 10;
  }

  if (aoeCount >= 1) {
    const isHighAoeBoss = ['zakum', 'hpap', 'krexel', 'horntail'].includes(boss.id);
    const firstAoeBonus = isHighAoeBoss ? 12 : 6;
    const secondAoeBonus = isHighAoeBoss ? 6 : 3;
    const aoeBonus = firstAoeBonus + (aoeCount >= 2 ? secondAoeBonus : 0);
    score += aoeBonus;
    tags.push(`💥 群攻配置×${aoeCount}`);
  }

  if (state.preferMw20) {
    if (mw20Count === 1) {
      score += 45;
      tags.push(`🍁 楓葉祝福20 (${mw20Members.join('、')})`);
    } else if (mw20Count >= 2) {
      score += 45;
      tags.push(`🍁 楓葉祝福20×${mw20Count} (${mw20Members.join('、')})`);
    } else {
      tags.push('⚠️ 無楓葉祝福20');
    }
  } else if (mw20Count >= 1) {
    tags.push(`🍁 楓葉祝福20${mw20Count > 1 ? `×${mw20Count}` : ''} (${mw20Members.join('、')})`);
  }

  const dualSecList = assignment.filter(a => a.isDualSecondary);
  const dualCount = dualSecList.length;
  const isDualBox = dualCount > 0;
  const humanCount = assignment.length - dualCount;
  let dualBoxSummary = null;
  if (isDualBox) {
    const dualDetail = dualSecList.map(d => `${d.member.baseName}(${d.primaryShort}+${d.classObj.short})`).join('、');
    dualBoxSummary = `🖥️ ${dualCount}人雙開【${humanCount}人控${assignment.length}角】：${dualDetail}`;
    tags.unshift(dualBoxSummary);
    if (boss.id === 'pap') score += dualCount * 5;
  }

  const pugItems = assignment.filter(a => a.member.isPug);
  if (pugItems.length > 0) {
    score -= pugItems.length * 20;
  }
  if (boss.id === 'horntail') {
    // Prefer warrior recruits over additional ranged DEX jobs; required roles remain valid.
    const warriorPugs = pugItems.filter(p => ['hero', 'pala', 'dk'].includes(p.classId)).length;
    const dexPugs = pugItems.filter(p => ['nl', 'bm', 'mm', 'cors'].includes(p.classId)).length;
    score += warriorPugs * 8 - dexPugs * 12;
    if (warriorPugs > 0) tags.push('龍王外找優先劍士 (減少敏職)');
  }
  let pugSummary = null;
  if (pugItems.length > 0) {
    pugSummary = `📢 外找 ${pugItems.length} 位：${pugItems.map(p => p.classObj.name).join('、')}`;
    tags.unshift(pugSummary);
  }

  let prefMatchCount = 0;
  let levelSum = 0;
  let classOrderBonus = 0;
  for (const item of assignment) {
    levelSum += (item.level || getClassLevel(item.member, item.classId));
    if (!item.isDualSecondary && !item.member.isPug && item.member.preferredClass && item.classId === item.member.preferredClass) {
      prefMatchCount++;
    }
    if (!item.member.isPug) {
      const pIdx = getMemberClassPriorityIndex(item.member, item.classId);
      classOrderBonus += pIdx === 0 ? 3 : pIdx === 1 ? 1 : pIdx === 2 ? 0.2 : 0;
    }
  }
  const avgLevel = assignment.length > 0 ? levelSum / assignment.length : 140;
  score += Math.round((avgLevel - 140) * 0.05 * 100) / 100 + classOrderBonus;

  const countMap = {};
  CLASSES.forEach(c => countMap[c.id] = 0);
  assignment.forEach(a => countMap[a.classId]++);
  const baseSig = CLASSES
    .filter(c => countMap[c.id] > 0)
    .map(c => `${c.short}×${countMap[c.id]}`)
    .join(' + ');
  let compSig = isDualBox ? `${baseSig} 【${humanCount}人控${assignment.length}角｜${dualCount}人雙開】` : baseSig;
  if (pugItems.length > 0) {
    compSig += ` 【📢外找：${pugItems.map(p => p.classObj.short).join('+')}】`;
  }

  return {
    assignment,
    score,
    prefMatchCount,
    isDualBox,
    dualCount,
    humanCount,
    dualBoxSummary,
    pugSummary,
    tags,
    bishops,
    seCount,
    physicalDps,
    mageDps,
    aoeCount,
    mw20Count,
    mw20Members,
    compSig,
    countMap
  };
}

function computeAllSinglePartyOptions() {
  const boss = BOSSES.find(b => b.id === state.selectedBossId);
  const minLevel = boss?.minLevel || 1;
  const rawCheckedMembers = state.members.filter(m => state.activeMemberIds.includes(m.id));
  const allActiveMembers = getEffectiveMembersForPlanning(rawCheckedMembers);
  const activeMembers = allActiveMembers.filter(m => m.classes.some(cid => isClassAllowedForMember(m, cid, boss)));
  if (activeMembers.length === 0 && !state.allowPug) return { groups: [], totalAssignments: 0, activeMembers: allActiveMembers, mw20FallbackUsed: false };

  const mustIncludeIds = activeMembers.filter(m => m.priorityAttend).map(m => m.id);
  const validScored = [];

  if (state.allowPug) {
    let pCountsToTry;
    if (state.pugCount === 'auto') {
      if (activeMembers.length >= 6) {
        pCountsToTry = [0, 1, 2];
      } else {
        const basePugCount = Math.max(1, 6 - activeMembers.length);
        pCountsToTry = basePugCount < 5 ? [basePugCount, basePugCount + 1] : [basePugCount];
      }
    } else {
      pCountsToTry = [Math.min(5, Math.max(1, Number(state.pugCount) || 1))];
    }

    for (let idxP = 0; idxP < pCountsToTry.length; idxP++) {
      const pCount = pCountsToTry[idxP];
      if (state.pugCount === 'auto' && idxP > 0 && activeMembers.length < 6 && validScored.length > 0) {
        break;
      }
      const guildSlots = Math.min(Math.max(0, 6 - pCount), activeMembers.length);
      if (state.pugCount === 'auto' && mustIncludeIds.length > guildSlots && mustIncludeIds.length <= Math.min(6, activeMembers.length) && validScored.length > 0) {
        continue;
      }
      const pugMembers = pCount > 0 ? createPugMembers(pCount, minLevel) : [];
      const rawPugSubsets = getCombinations(activeMembers, guildSlots);
      const pugMemberSubsets = mustIncludeIds.length > 0 && mustIncludeIds.length <= guildSlots
        ? rawPugSubsets.filter(sub => {
            const ids = new Set(sub.map(m => m.id));
            return mustIncludeIds.every(reqId => ids.has(reqId));
          })
        : rawPugSubsets;

      for (const subset of pugMemberSubsets) {
        const partyWithPug = [...subset, ...pugMembers];
        const rawAssignments = generateAssignmentsForParty(partyWithPug, minLevel, boss);
        for (const asn of rawAssignments) {
          const evaluated = scoreAssignment(asn, boss);
          if (evaluated) validScored.push(evaluated);
        }
      }
    }
  } else {
    const targetSize = Math.min(6, activeMembers.length);
    if (targetSize === 0) return { groups: [], totalAssignments: 0, activeMembers: allActiveMembers, mw20FallbackUsed: false };
    const rawSubsets = getCombinations(activeMembers, targetSize);
    const memberSubsets = mustIncludeIds.length > 0 && mustIncludeIds.length <= targetSize
      ? rawSubsets.filter(sub => {
          const ids = new Set(sub.map(m => m.id));
          return mustIncludeIds.every(reqId => ids.has(reqId));
        })
      : rawSubsets;

    for (const subset of memberSubsets) {
      const rawAssignments = generateAssignmentsForParty(subset, minLevel, boss);
      for (const asn of rawAssignments) {
        const evaluated = scoreAssignment(asn, boss);
        if (evaluated) validScored.push(evaluated);
      }
    }
  }

  if (state.allowDualBox) {
    const minH = Math.max(1, Math.min(3, activeMembers.length));
    const maxH = Math.min(state.allowPug ? 4 : 5, activeMembers.length);
    for (let hSize = minH; hSize <= maxH; hSize++) {
      const rawDualSubsets = getCombinations(activeMembers, hSize);
      const dualMemberSubsets = mustIncludeIds.length > 0 && mustIncludeIds.length <= hSize
        ? rawDualSubsets.filter(sub => {
            const ids = new Set(sub.map(m => m.id));
            return mustIncludeIds.every(reqId => ids.has(reqId));
          })
        : rawDualSubsets;

      const effectiveTotal = activeMembers.length + (state.allowPug ? 1 : 0);
      const requiredDualCount = effectiveTotal >= 6 ? (6 - hSize - (state.allowPug ? 1 : 0)) : null;
      for (const subset of dualMemberSubsets) {
        const partyPool = state.allowPug ? [...subset, createPugMember(minLevel)] : subset;
        const dualAssignments = generateDualBoxAssignmentsForParty(partyPool, requiredDualCount, minLevel, boss);
        for (const asn of dualAssignments) {
          const evaluated = scoreAssignment(asn, boss);
          if (evaluated) validScored.push(evaluated);
        }
      }
    }
  }

  let mw20FallbackUsed = false;
  let filteredScored = validScored;
  if (state.preferMw20 && validScored.length > 0) {
    const withMw20 = validScored.filter(item => item.mw20Count >= 1);
    if (withMw20.length > 0) {
      filteredScored = withMw20;
    } else {
      mw20FallbackUsed = true;
    }
  }

  const groupMap = new Map();
  for (const item of filteredScored) {
    if (!groupMap.has(item.compSig)) {
      groupMap.set(item.compSig, {
        compSig: item.compSig,
        score: item.score,
        maxPrefMatch: item.prefMatchCount,
        isDualBox: item.isDualBox,
        tags: item.tags,
        bishops: item.bishops,
        seCount: item.seCount,
        mw20Count: item.mw20Count,
        countMap: item.countMap,
        variants: []
      });
    }
    const g = groupMap.get(item.compSig);
    if (item.prefMatchCount > g.maxPrefMatch) g.maxPrefMatch = item.prefMatchCount;
    const occasionalCount = item.assignment.filter(x => !x.isDualSecondary && x.member.occasional).length;
    g.variants.push({ ...item, occasionalCount });
  }

  const getMw20VariantRank = (v) => {
    if (!state.preferMw20) return 0;
    if (v.mw20Count === 1) return 2;
    if (v.mw20Count > 1) return 1;
    return 0;
  };

  const groups = Array.from(groupMap.values());
  groups.forEach(g => {
    g.variants.sort((a, b) =>
      (getMw20VariantRank(b) - getMw20VariantRank(a)) ||
      (b.score - a.score) ||
      (a.occasionalCount - b.occasionalCount) ||
      (b.prefMatchCount - a.prefMatchCount)
    );
    const bestVariant = g.variants[0];
    if (bestVariant) {
      g.score = bestVariant.score;
      g.tags = bestVariant.tags;
      g.mw20Count = bestVariant.mw20Count;
    }
  });
  groups.sort((a, b) =>
    (b.score + b.maxPrefMatch * 4) - (a.score + a.maxPrefMatch * 4) ||
    b.maxPrefMatch - a.maxPrefMatch ||
    b.variants.length - a.variants.length
  );

  return {
    groups,
    totalAssignments: filteredScored.length,
    activeMembers,
    mw20FallbackUsed
  };
}

function selectHorntailGuildPool(guildMembers, maxSlots, boss) {
  if (guildMembers.length <= maxSlots) return [...guildMembers];
  const canPlay = (m, cid) => m.classes.includes(cid) && isClassAllowedForMember(m, cid, boss);
  const baseRank = (m) => {
    const pri = m.priorityAttend ? 1000 : 0;
    const manual = (m.lockedClass || m.manualPref) ? 300 : 0;
    const maxLvl = Math.max(...m.classes.map(c => getClassLevel(m, c)));
    return pri + manual + maxLvl * 0.1;
  };
  const sorted = [...guildMembers].sort((a, b) => baseRank(b) - baseRank(a));
  const picked = [];
  const pickedIds = new Set();
  const tryPick = (predicate, limit) => {
    let count = 0;
    for (const m of sorted) {
      if (picked.length >= maxSlots || count >= limit) break;
      if (!pickedIds.has(m.id) && predicate(m)) {
        picked.push(m);
        pickedIds.add(m.id);
        count++;
      }
    }
  };
  // 1. Must-attend members first
  tryPick(m => m.priorityAttend, maxSlots);
  // 2. Reserve critical Horntail quotas (2 dk, 1 bm, 1 mm, 1 bucc, 2 shad)
  tryPick(m => canPlay(m, 'dk'), 2);
  tryPick(m => canPlay(m, 'bm'), 1);
  tryPick(m => canPlay(m, 'mm'), 1);
  // If either bm or mm was missing, ensure at least 2 total bow/xbow if available
  const sePicked = picked.filter(m => canPlay(m, 'bm') || canPlay(m, 'mm')).length;
  if (sePicked < 2) tryPick(m => canPlay(m, 'bm') || canPlay(m, 'mm'), 2 - sePicked);
  tryPick(m => canPlay(m, 'bucc'), 1);
  tryPick(m => canPlay(m, 'shad'), 2);
  // 2.5 Reserve at least 2 members carrying Maple Warrior 20 so each party gets 1
  if (state.preferMw20) {
    const hasEligibleMw20 = (m) => m.classes.some(c => hasClassMw20(m, c) && isClassAllowedForMember(m, c, boss));
    const mw20Picked = picked.filter(hasEligibleMw20).length;
    if (mw20Picked < 2) {
      tryPick(hasEligibleMw20, 2 - mw20Picked);
    }
  }
  // 3. Prefer main single-target DPS before duplicate supports or optional bishops
  tryPick(m => canPlay(m, 'nl') || canPlay(m, 'hero') || canPlay(m, 'cors') || canPlay(m, 'pala'), maxSlots);
  // 4. Fill any remaining slots with highest ranked eligible members
  tryPick(m => m.classes.some(c => isClassAllowedForMember(m, c, boss)), maxSlots);
  tryPick(() => true, maxSlots);
  return picked.slice(0, maxSlots);
}

function getMultiPartyMw20Bonus(parties) {
  if (!Array.isArray(parties) || parties.length < 2) return 0;
  const coveredRuns = parties.filter(p => (p?.mw20Count || 0) >= 1).length;
  const totalMw20Chars = parties.reduce((sum, p) => sum + (p?.mw20Count || 0), 0);
  if (totalMw20Chars === 0) return 0;
  if (coveredRuns >= parties.length) return coveredRuns * 60;
  if (parties.length === 2) {
    if (totalMw20Chars >= 2) return -35;
    return coveredRuns === 1 ? 20 : 0;
  }
  return coveredRuns * 60 - Math.max(0, totalMw20Chars - coveredRuns) * 35;
}

function appendSplitMw20Note(baseText, parties, unit = '兩隊') {
  if (!Array.isArray(parties) || parties.length === 0) return baseText;
  const totalRuns = parties.length;
  const coveredRuns = parties.filter(p => (p?.mw20Count || 0) >= 1).length;
  if (coveredRuns === totalRuns) return `${baseText} ｜ 🍁 ${unit}皆有楓葉祝福 20！`;
  if (coveredRuns >= 1) {
    if (totalRuns === 2 && coveredRuns === 1) return `${baseText} ｜ 🍁 僅 1 場/隊有楓祝20`;
    return `${baseText} ｜ 🍁 覆蓋 ${coveredRuns}/${totalRuns} 場楓祝20`;
  }
  return state.preferMw20 ? `${baseText} ｜ ⚠️ 尚無楓祝20` : baseText;
}

function buildSplitSummarySubtitle(baseText, parties, unit = '兩隊') {
  const withMwNote = appendSplitMw20Note(baseText, parties, unit);
  const getHolders = (scored, pred) => (scored?.assignment || [])
    .filter(pred)
    .map(a => a.member.isPug ? '外找' : (a.member.baseName || a.member.name.replace(/ \(換分身\)$/, '')))
    .join('、');
  const bsList = parties.map(p => getHolders(p, a => a.classId === 'bs'));
  const bsNote = bsList.some(Boolean) ? ` ｜ ✨ 主教：${bsList.map(x => x || '無').join(' / ')}` : '';
  const mwList = parties.map(p => getHolders(p, a => !a.member.isPug && hasClassMw20(a.member, a.classId)));
  const mwNote = (state.preferMw20 || mwList.some(Boolean)) && mwList.some(Boolean)
    ? `（${mwList.map(x => x || '無').join(' / ')}）`
    : '';
  return `${withMwNote}${mwNote}${bsNote}`;
}

function normalizeCidForDedup(cid) {
  return (cid === 'bm' || cid === 'mm') ? 'se' : cid;
}

function getPartyDedupKey(scoredParty) {
  return (scoredParty?.assignment || [])
    .map(a => {
      const mKey = a.member.isPug
        ? 'PUG'
        : (a.member.baseMemberId || a.member.id || a.member.baseName || a.member.name.replace(/ \(換分身\)$/, ''));
      return `${mKey}:${normalizeCidForDedup(a.classId)}`;
    })
    .sort()
    .join(',');
}

function getPairDedupKey(parties) {
  return parties.map(getPartyDedupKey).sort().join(' || ');
}

function upsertUniquePlan(planMap, entry) {
  const parties = entry.parties || [entry.party1, entry.party2];
  const key = getPairDedupKey(parties);
  const prev = planMap.get(key);
  if (!prev ||
      entry.totalSize > prev.totalSize ||
      (entry.totalSize === prev.totalSize && entry.totalPugs < prev.totalPugs) ||
      (entry.totalSize === prev.totalSize && entry.totalPugs === prev.totalPugs && entry.combinedScore > prev.combinedScore)) {
    planMap.set(key, entry);
  }
}

function finalizeRankedPlans(planMap, limit, formatTitleFn) {
  const sorted = Array.from(planMap.values())
    .sort((a, b) =>
      (b.totalSize - a.totalSize) ||
      (a.totalPugs - b.totalPugs) ||
      (b.combinedScore - a.combinedScore)
    )
    .slice(0, limit);
  return sorted.map((p, idx) => ({
    ...p,
    title: formatTitleFn(p, idx, sorted.length)
  }));
}

function combCount(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  const r = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= r; i++) {
    res = Math.round((res * (n - r + i)) / i);
    if (res > 1000000) return res;
  }
  return res;
}

function getBoundedCombinations(arr, k, maxCount = 48) {
  if (k === 0) return [[]];
  if (arr.length < k || k < 0) return [];
  if (combCount(arr.length, k) <= maxCount) return getCombinations(arr, k);
  const out = [];
  const seen = new Set();
  const n = arr.length;
  for (let start = 0; start < n && out.length < maxCount; start++) {
    for (let step = 1; step < n && out.length < maxCount; step++) {
      const pickedSet = new Set();
      let cur = start;
      for (let guard = 0; guard < n * 2 && pickedSet.size < k; guard++) {
        if (!pickedSet.has(cur)) {
          pickedSet.add(cur);
          cur = (cur + step) % n;
        } else {
          cur = (cur + 1) % n;
        }
      }
      if (pickedSet.size !== k) continue;
      const sortedIdxs = Array.from(pickedSet).sort((a, b) => a - b);
      const sig = sortedIdxs.join(',');
      if (!seen.has(sig)) {
        seen.add(sig);
        out.push(sortedIdxs.map(i => arr[i]));
      }
    }
  }
  return out;
}

function buildUnusedMemberView(member, usedPairSet, alreadyPlayed, boss) {
  if (!alreadyPlayed) {
    const eligClasses = member.classes.filter(cid => isClassAllowedForMember(member, cid, boss));
    return eligClasses.length > 0 ? { ...member, classes: eligClasses } : null;
  }
  const clone = {
    ...member,
    name: `${member.name} (換分身)`,
    baseName: member.name,
    baseMemberId: member.id,
    lockedClass: null,
    preferredClass: (member.preferredClass && !isCharExhausted(usedPairSet, member, member.preferredClass)) ? member.preferredClass : null,
    manualPref: Boolean(member.manualPref && member.preferredClass && !isCharExhausted(usedPairSet, member, member.preferredClass)),
    priorityAttend: false
  };
  const altClasses = member.classes.filter(cid => !isCharExhausted(usedPairSet, member, cid) && isClassAllowedForMember(clone, cid, boss));
  return altClasses.length > 0 ? { ...clone, classes: altClasses } : null;
}

function computeTwoPartySplits() {
  const boss = BOSSES.find(b => b.id === state.selectedBossId);
  const minLevel = boss?.minLevel || 1;
  const rawChecked = state.members.filter(m => state.activeMemberIds.includes(m.id));
  const baseActive = getEffectiveMembersForPlanning(rawChecked);
  const eligibleGuild = baseActive.filter(m => m.classes.some(cid => isClassAllowedForMember(m, cid, boss)));

  let pugList = [];
  if (state.allowPug) {
    let pCount = 1;
    if (boss.id === 'horntail') {
      if (state.pugCount === 'auto') {
        pCount = Math.max(1, Math.min(8, 12 - eligibleGuild.length));
      } else {
        pCount = Math.min(8, Math.max(1, Number(state.pugCount) || 1));
      }
    } else {
      if (state.pugCount === 'auto') {
        pCount = Math.max(1, Math.min(4, 12 - eligibleGuild.length));
      } else {
        pCount = Math.min(4, Math.max(1, Number(state.pugCount) || 1));
      }
    }
    pugList = createPugMembers(pCount, minLevel);
  }

  const activeMembers = [...eligibleGuild, ...pugList];
  if (activeMembers.length < 4) return [];

  const plans = [];

  // Special 12-member split optimization for Horntail (闇黑龍王 12 人遠征隊)
  if (boss.id === 'horntail') {
    let maxGuildSlots = 12;
    let effectivePugs = [];
    if (state.allowPug) {
      if (state.pugCount === 'auto') {
        // Only fill missing slots up to 12 with PUGs (or if 12+ guild members lack mandatory role, reserve 1~2 PUGs)
        if (eligibleGuild.length < 12) {
          effectivePugs = pugList.slice(0, Math.min(pugList.length, 12 - eligibleGuild.length));
          maxGuildSlots = 12 - effectivePugs.length;
        } else {
          const dkAvail = eligibleGuild.filter(m => m.classes.some(c => c === 'dk' && isClassAllowedForMember(m, c, boss))).length;
          const seAvail = eligibleGuild.filter(m => m.classes.some(c => (c === 'bm' || c === 'mm') && isClassAllowedForMember(m, c, boss))).length;
          const buccAvail = eligibleGuild.filter(m => m.classes.some(c => c === 'bucc' && isClassAllowedForMember(m, c, boss))).length;
          const shadAvail = eligibleGuild.filter(m => m.classes.some(c => c === 'shad' && isClassAllowedForMember(m, c, boss))).length;
          const missingRoles = Math.max(0, 2 - dkAvail) + Math.max(0, 2 - seAvail) + Math.max(0, 1 - buccAvail) + Math.max(0, 2 - shadAvail);
          const neededPugs = Math.min(pugList.length, Math.max(1, missingRoles));
          effectivePugs = pugList.slice(0, neededPugs);
          maxGuildSlots = 12 - effectivePugs.length;
        }
      } else {
        // User explicitly selected N PUGs
        effectivePugs = pugList.slice(0, Math.min(8, pugList.length));
        maxGuildSlots = Math.max(0, 12 - effectivePugs.length);
      }
    }

    const guildPool = selectHorntailGuildPool(eligibleGuild, maxGuildSlots, boss);
    const totalSize = guildPool.length + effectivePugs.length;
    if (totalSize < 6) return [];

    const p1TargetSize = Math.ceil(totalSize / 2);
    const minG1 = Math.max(0, p1TargetSize - effectivePugs.length);
    const maxG1 = Math.min(guildPool.length, p1TargetSize);
    // PUG slots may need a 3+1 split to put two Shadowers and a Buccaneer together.
    // Enumerate every guild/PUG distribution that fills Party 1 to its target size.
    const g1Candidates = [];
    for (let size = minG1; size <= maxG1; size++) {
      if (totalSize % 2 === 0 && guildPool.length > 0) {
        // Equal party sizes are interchangeable; anchor one guild member to avoid duplicates.
        if (size > 0) {
          g1Candidates.push(...getCombinations(guildPool.slice(1), size - 1).map(others => [guildPool[0], ...others]));
        }
      } else {
        g1Candidates.push(...getCombinations(guildPool, size));
      }
    }

    const pickDistinctTop = (asnList, limit = 4) => {
      const scored = [];
      for (const a of asnList) {
        const s = scoreAssignment(a, boss, { isSplitSubParty: true });
        if (s) scored.push(s);
      }
      scored.sort((a, b) => (b.score + b.prefMatchCount * 3) - (a.score + a.prefMatchCount * 3));
      const distinct = [];
      const seen = new Set();
      for (const s of scored) {
        if (!seen.has(s.compSig)) {
          seen.add(s.compSig);
          distinct.push(s);
          if (distinct.length >= limit) break;
        }
      }
      return distinct;
    };

    const htPlans = [];

    for (const g1 of g1Candidates) {
      const g1Set = new Set(g1.map(m => m.id));
      const g2 = guildPool.filter(m => !g1Set.has(m.id));
      const p1Pugs = effectivePugs.slice(0, p1TargetSize - g1.length);
      const p2Pugs = effectivePugs.slice(p1Pugs.length);

      if (p1Pugs.length === 0 && p2Pugs.length === 0) {
        const top1List = pickDistinctTop(generateAssignmentsForParty(g1, minLevel, boss), 4);
        const top2List = pickDistinctTop(generateAssignmentsForParty(g2, minLevel, boss), 4);
        for (const topA1 of top1List) {
          for (const topA2 of top2List) {
            evaluateAndPushHtPair(topA1, topA2);
          }
        }
      } else {
        // Generate real guild assignments first, then coordinate PUG classes across Party 1 & Party 2
        const g1Asns = generateAssignmentsForParty(g1, minLevel, boss);
        const g2Asns = generateAssignmentsForParty(g2, minLevel, boss);
        const rankGuildPartial = (asn) => {
          let sc = 0;
          let mw = 0;
          const cMap = {};
          asn.forEach(x => {
            cMap[x.classId] = (cMap[x.classId] || 0) + 1;
            if (x.member.preferredClass === x.classId) sc += 4;
            if (hasClassMw20(x.member, x.classId)) mw++;
          });
          if (cMap.dk >= 1) sc += 30;
          if ((cMap.bm || 0) + (cMap.mm || 0) >= 1) sc += 26;
          if (cMap.bucc >= 1) sc += 22;
          if (cMap.shad >= 1) sc += 20;
          if (state.preferMw20 && mw >= 1) sc += (mw === 1 ? 24 : 14);
          sc += ((cMap.nl || 0) + (cMap.hero || 0)) * 10;
          return sc;
        };
        g1Asns.sort((a, b) => rankGuildPartial(b) - rankGuildPartial(a));
        g2Asns.sort((a, b) => rankGuildPartial(b) - rankGuildPartial(a));

        for (const ga1 of g1Asns.slice(0, 3)) {
          for (const ga2 of g2Asns.slice(0, 3)) {
            const cnt1 = {}, cnt2 = {};
            CLASSES.forEach(c => { cnt1[c.id] = 0; cnt2[c.id] = 0; });
            ga1.forEach(x => cnt1[x.classId]++);
            ga2.forEach(x => cnt2[x.classId]++);

            const t1 = [], t2 = [];
            if (cnt1.dk < 1) t1.push('dk');
            if (cnt2.dk < 1) t2.push('dk');

            const se1 = cnt1.bm + cnt1.mm;
            const se2 = cnt2.bm + cnt2.mm;
            if (se1 < 1 && se2 < 1) {
              t1.push('bm');
              t2.push('mm');
            } else if (se1 < 1) {
              t1.push(cnt2.bm >= 1 && cnt1.mm === 0 ? 'mm' : 'bm');
            } else if (se2 < 1) {
              t2.push(cnt1.bm >= 1 && cnt2.mm === 0 ? 'mm' : 'bm');
            }

            for (const smokeParty of [0, 1, 2]) {
              const targets1 = [...t1], targets2 = [...t2];
              if (smokeParty === 0) {
                if (cnt1.shad < 1) targets1.push('shad');
                if (cnt2.shad < 1) targets2.push('shad');
                if (cnt1.bucc + cnt2.bucc < 1) {
                  if (p1Pugs.length - targets1.length >= p2Pugs.length - targets2.length) targets1.push('bucc');
                  else targets2.push('bucc');
                }
              } else {
                const counts = smokeParty === 1 ? cnt1 : cnt2;
                const targets = smokeParty === 1 ? targets1 : targets2;
                for (let n = counts.shad; n < 2; n++) targets.push('shad');
                if (counts.bucc < 1) targets.push('bucc');
              }
              // With both Shadowers together, recruit a Night Lord if the other party has no thief.
              if (cnt1.shad + cnt1.nl === 0 && !targets1.includes('shad')) targets1.push('nl');
              if (cnt2.shad + cnt2.nl === 0 && !targets2.includes('shad')) targets2.push('nl');
              const full1List = generateAssignmentsForParty([...g1, ...p1Pugs], minLevel, boss, targets1);
              const full2List = generateAssignmentsForParty([...g2, ...p2Pugs], minLevel, boss, targets2);
              for (const a1 of full1List) {
                const s1 = scoreAssignment(a1, boss, { isSplitSubParty: true });
                if (!s1) continue;
                for (const a2 of full2List) {
                  const s2 = scoreAssignment(a2, boss, { isSplitSubParty: true });
                  if (!s2) continue;
                  evaluateAndPushHtPair(s1, s2);
                }
              }
            }
          }
        }
      }
    }

    function evaluateAndPushHtPair(topA1, topA2) {
      const dk1 = topA1.assignment.filter(x => x.classId === 'dk').length;
      const dk2 = topA2.assignment.filter(x => x.classId === 'dk').length;
      const bm1 = topA1.assignment.filter(x => x.classId === 'bm').length;
      const bm2 = topA2.assignment.filter(x => x.classId === 'bm').length;
      const mm1 = topA1.assignment.filter(x => x.classId === 'mm').length;
      const mm2 = topA2.assignment.filter(x => x.classId === 'mm').length;
      const bucc1 = topA1.assignment.filter(x => x.classId === 'bucc').length;
      const bucc2 = topA2.assignment.filter(x => x.classId === 'bucc').length;
      const shad1 = topA1.assignment.filter(x => x.classId === 'shad').length;
      const shad2 = topA2.assignment.filter(x => x.classId === 'shad').length;
      const mw1 = topA1.mw20Count || 0;
      const mw2 = topA2.mw20Count || 0;

      if (state.requireBucc && (bucc1 + bucc2) < 1) return;
      const stackedSmoke = (shad1 >= 2 && bucc1 >= 1) || (shad2 >= 2 && bucc2 >= 1);
      if (state.requireShad && !((shad1 >= 1 && shad2 >= 1) || stackedSmoke)) return;

      let balanceBonus = 0;
      const highlights = ['✓ 每隊至少1刀賊或標賊'];

      // 1. 必備兩火（每隊各 1 黑騎）
      if (dk1 >= 1 && dk2 >= 1) {
        balanceBonus += 50;
        highlights.push('✓ 兩火分配 (兩隊各1火防秒殺)');
      } else if (dk1 + dk2 >= 2) {
        balanceBonus += 20;
        highlights.push('△ 滿2火 (但集中同隊)');
      } else if (dk1 + dk2 === 1) {
        highlights.push('⚠️ 僅1火 (缺1火)');
      } else {
        highlights.push('⚠️ 缺黑騎(火)');
      }

      // 2. 必備一箭神 ＋ 一神射手（兩隊各一會心之眼）
      if ((bm1 >= 1 && mm2 >= 1) || (mm1 >= 1 && bm2 >= 1)) {
        balanceBonus += 55;
        highlights.push('✓ 雙會心分配 (1箭神 + 1神射手)');
      } else if ((bm1 + bm2 >= 1) && (mm1 + mm2 >= 1)) {
        balanceBonus += 30;
        highlights.push('✓ 1箭神 + 1神射手');
      } else if ((bm1 + mm1 >= 1) && (bm2 + mm2 >= 1)) {
        balanceBonus += 25;
        highlights.push('✓ 兩隊皆有會心之眼');
      }

      // 3. 必備一拳霸（全遠征 1 位即可，超過 1 位微幅扣分避免擠掉單體輸出）
      if (bucc1 + bucc2 === 1) {
        balanceBonus += 45;
        highlights.push('✓ 1 拳霸 (時間置換 Time Leap)');
      } else if (bucc1 + bucc2 > 1) {
        balanceBonus += 25;
        highlights.push(`✓ ${bucc1 + bucc2} 拳霸 (時間置換 Time Leap)`);
      } else {
        highlights.push('⚠️ 缺拳霸');
      }

      // 4. 兩刀可分隊，或與拳霸同隊搭配時間置換
      if (stackedSmoke) {
        balanceBonus += 50;
        highlights.push('✓ 2刀賊配拳霸同隊 (時間置換雙煙霧彈)');
      } else if (shad1 >= 1 && shad2 >= 1) {
        balanceBonus += 50;
        highlights.push('✓ 兩刀賊分配 (兩隊各1煙霧彈保護)');
      } else if (shad1 + shad2 >= 2) {
        balanceBonus += 20;
        highlights.push('△ 滿2刀賊 (但集中同隊)');
      } else if (shad1 + shad2 === 1) {
        highlights.push('⚠️ 僅1刀賊 (缺1刀賊)');
      } else {
        highlights.push('⚠️ 缺刀賊(煙霧彈)');
      }

      if (state.preferMw20) {
        if (mw1 >= 1 && mw2 >= 1) {
          balanceBonus += 60;
          highlights.push('🍁 兩隊皆有楓祝20');
        } else if (mw1 + mw2 >= 2) {
          balanceBonus -= 25;
          highlights.push('⚠️ 楓祝20集中同隊');
        } else if (mw1 + mw2 === 1) {
          balanceBonus += 25;
          highlights.push('🍁 1 隊有楓祝20 (僅1位持書)');
        } else {
          highlights.push('⚠️ 兩隊皆無楓祝20');
        }
      }

      if (effectivePugs.length > 0) {
        const pugInPlan = [...topA1.assignment, ...topA2.assignment].filter(x => x.member.isPug).length;
        if (pugInPlan > 0) {
          highlights.push(`📢 含 ${pugInPlan} 位外找路人補位`);
        }
      }

      const totalScore = topA1.score + topA2.score + balanceBonus;
      const sigKey = [topA1.compSig, topA2.compSig].sort().join('___');

      htPlans.push({
        title: totalSize >= 12
          ? `🐉 龍王 12 人遠征隊最佳配置（第 1 隊 ${topA1.assignment.length} 人 ＋ 第 2 隊 ${topA2.assignment.length} 人）`
          : `🐉 龍王遠征隊配置（目前 ${totalSize} 人：第 1 隊 ${topA1.assignment.length} 人 ＋ 第 2 隊 ${topA2.assignment.length} 人）`,
        subtitle: `編制亮點：${highlights.join(' ｜ ')}`,
        party1: topA1,
        party2: topA2,
        combinedScore: totalScore,
        smokeLayout: stackedSmoke ? 'stacked' : shad1 >= 1 && shad2 >= 1 ? 'split' : 'other',
        sigKey
      });
    }

    htPlans.sort((a, b) => b.combinedScore - a.combinedScore);

    // Reserve the best plan of each feasible smoke layout within the three results.
    const distinctSigs = new Set();
    const distinctPlans = htPlans.filter(p => {
      if (distinctSigs.has(p.sigKey)) return false;
      distinctSigs.add(p.sigKey);
      return true;
    });
    const layoutBest = ['stacked', 'split'].map(layout => distinctPlans.find(p => p.smokeLayout === layout)).filter(Boolean);
    const selectedPlans = [...new Set([...layoutBest, ...distinctPlans.slice(0, 3)])].slice(0, 3).sort((a, b) => b.combinedScore - a.combinedScore);
    const uniqueHtPlans = [];
    const seenSigs = new Set();
    for (const p of selectedPlans) {
      if (!seenSigs.has(p.sigKey)) {
        seenSigs.add(p.sigKey);
        if (uniqueHtPlans.length === 0) {
          p.title = totalSize >= 12
            ? `🐉 龍王 12 人遠征隊推薦首選（第 1 隊 ${p.party1.assignment.length} 人 ＋ 第 2 隊 ${p.party2.assignment.length} 人）`
            : p.title;
        } else {
          p.title = `🐉 龍王 12 人遠征隊備選方案 #${uniqueHtPlans.length + 1}（第 1 隊 ${p.party1.assignment.length} 人 ＋ 第 2 隊 ${p.party2.assignment.length} 人）`;
        }
        uniqueHtPlans.push(p);
        if (uniqueHtPlans.length >= 3) break;
      }
    }

    return uniqueHtPlans;
  }

  const planMapA = new Map();
  const planMapAPlus = new Map();

  if (eligibleGuild.length >= 10) {
    const p1GuildSize = Math.min(6, Math.ceil(eligibleGuild.length / 2));
    const party1GuildSubsets = getBoundedCombinations(eligibleGuild, p1GuildSize, 252);
    const maxPugsForSplit = state.allowPug
      ? (state.pugCount === 'auto' ? 2 : Math.min(2, Math.max(1, Number(state.pugCount) || 1)))
      : 0;
    const evalPartyBestList = (pool) => {
      const byRole = new Map();
      for (const asn of generateAssignmentsForParty(pool, minLevel, boss)) {
        const s = scoreAssignment(asn, boss);
        if (!s) continue;
        const rKey = getPartyDedupKey(s);
        const prev = byRole.get(rKey);
        if (!prev || s.score > prev.score) byRole.set(rKey, s);
      }
      return Array.from(byRole.values()).sort((a, b) => b.score - a.score).slice(0, 6);
    };

    for (const p1Guild of party1GuildSubsets) {
      const p1Ids = new Set(p1Guild.map(m => m.id));
      const remGuild = eligibleGuild.filter(m => !p1Ids.has(m.id));
      const p2GuildCandidates = remGuild.length <= 6 ? [remGuild] : getBoundedCombinations(remGuild.slice(0, 8), 6, 28);

      const list1Base = evalPartyBestList(p1Guild);
      const list1Pug = (maxPugsForSplit >= 1 && p1Guild.length < 6)
        ? evalPartyBestList([...p1Guild, ...createPugMembers(1, minLevel)])
        : [];

      for (const p2Guild of p2GuildCandidates) {
        if (p2Guild.length < 5) continue;
        const list2Base = evalPartyBestList(p2Guild);
        const list2Pug = (maxPugsForSplit >= 1 && p2Guild.length < 6)
          ? evalPartyBestList([...p2Guild, ...createPugMembers(1, minLevel)])
          : [];

        const candGroups = [
          [list1Base, list2Base, 0],
          [list1Pug, list2Base, 1],
          [list1Base, list2Pug, 1],
          [list1Pug, list2Pug, 2]
        ];
        for (const [arr1, arr2, usedPugs] of candGroups) {
          if (usedPugs > maxPugsForSplit || arr1.length === 0 || arr2.length === 0) continue;
          for (const s1 of arr1) {
            for (const s2 of arr2) {
              const combinedScore = s1.score + s2.score + getMultiPartyMw20Bonus([s1, s2]);
              upsertUniquePlan(planMapA, {
                subtitle: buildSplitSummarySubtitle('所有人只開 1 隻角色、不重複進場，兩隊皆滿 5 位以上團員且具備完整輔助！', [s1, s2], '兩隊'),
                party1: s1,
                party2: s2,
                totalSize: s1.assignment.length + s2.assignment.length,
                totalPugs: usedPugs,
                combinedScore
              });
            }
          }
        }
      }
    }
  }

  if (state.allowDualBox && eligibleGuild.length >= 6) {
    const dualHalf = Math.min(6, Math.ceil(eligibleGuild.length / 2));
    const dualSubsets = getBoundedCombinations(eligibleGuild, dualHalf, 128);
    for (const p1 of dualSubsets) {
      const p1Ids = new Set(p1.map(m => m.id));
      const rem = eligibleGuild.filter(m => !p1Ids.has(m.id));
      const p2Candidates = rem.length <= 6 ? [rem] : getBoundedCombinations(rem.slice(0, 8), 6, 28);

      const dualAsn1 = [
        ...generateAssignmentsForParty(p1, minLevel, boss),
        ...generateDualBoxAssignmentsForParty(p1, null, minLevel, boss)
      ];
      let bestDA1 = null;
      for (const a1 of dualAsn1) {
        const s1 = scoreAssignment(a1, boss);
        if (s1 && s1.assignment.length >= 5 && (!bestDA1 || s1.score > bestDA1.score)) bestDA1 = s1;
      }
      if (!bestDA1) continue;

      for (const p2 of p2Candidates) {
        const dualAsn2 = [
          ...generateAssignmentsForParty(p2, minLevel, boss),
          ...generateDualBoxAssignmentsForParty(p2, null, minLevel, boss)
        ];
        let bestDA2 = null;
        for (const a2 of dualAsn2) {
          const s2 = scoreAssignment(a2, boss);
          if (s2 && s2.assignment.length >= 5 && (!bestDA2 || s2.score > bestDA2.score)) bestDA2 = s2;
        }
        if (bestDA2 && (bestDA1.isDualBox || bestDA2.isDualBox)) {
          const combinedScore = bestDA1.score + bestDA2.score + getMultiPartyMw20Bonus([bestDA1, bestDA2]);
          upsertUniquePlan(planMapAPlus, {
            subtitle: buildSplitSummarySubtitle('利用「每隊最多 3 人雙開」讓拆開的兩隊都能達 5~6 角色並補齊輔助！', [bestDA1, bestDA2], '兩隊'),
            party1: bestDA1,
            party2: bestDA2,
            totalSize: bestDA1.assignment.length + bestDA2.assignment.length,
            totalPugs: 0,
            combinedScore
          });
        }
      }
    }
  }

  plans.push(...finalizeRankedPlans(planMapA, 8, (p, idx, total) => {
    const tag = total > 1 ? (idx === 0 ? '🏆 方案 A #1（推薦首選）' : `方案 A #${idx + 1}`) : '方案 A';
    return `${tag}：拆成兩隊同時/接力打（第 1 隊 ${p.party1.assignment.length} 人 ＋ 第 2 隊 ${p.party2.assignment.length} 人）`;
  }));
  plans.push(...finalizeRankedPlans(planMapAPlus, 8, (p, idx, total) => {
    const tag = total > 1 ? (idx === 0 ? '🏆 方案 A+ #1（雙開推薦）' : `方案 A+ #${idx + 1}`) : '方案 A+（含 1~3 人雙開補位）';
    return `${tag}：拆成兩隊（第 1 隊 ${p.party1.humanCount}人控${p.party1.assignment.length}角 ＋ 第 2 隊 ${p.party2.humanCount}人控${p.party2.assignment.length}角）`;
  }));

  if (eligibleGuild.length >= 4) {
    const maxPugAllowed = state.allowPug
      ? (state.pugCount === 'auto' ? 5 : Math.min(5, Math.max(1, Number(state.pugCount) || 1)))
      : 0;
    const minR1Pugs = state.allowPug ? Math.max(0, 6 - eligibleGuild.length) : 0;
    const planMapB = new Map();

    for (let r1PugCount = minR1Pugs; r1PugCount <= maxPugAllowed; r1PugCount++) {
      const r1GuildSize = state.allowPug
        ? Math.min(eligibleGuild.length, Math.max(1, 6 - r1PugCount))
        : Math.min(6, eligibleGuild.length);
      const r1Pugs = r1PugCount > 0 ? createPugMembers(r1PugCount, minLevel) : [];
      const run1GuildSubsets = getBoundedCombinations(eligibleGuild, r1GuildSize, 128);
      const maxR1Cands = run1GuildSubsets.length <= 28 ? 20 : run1GuildSubsets.length <= 84 ? 8 : 4;
      let foundWithThisR1Pug = false;

      for (const r1GuildMembers of run1GuildSubsets) {
        const r1Ids = new Set(r1GuildMembers.map(m => m.id));
        const leftOutGuild = eligibleGuild.filter(m => !r1Ids.has(m.id));
        const r1Pool = [...r1GuildMembers, ...r1Pugs];

        const r1Assignments = generateAssignmentsForParty(r1Pool, minLevel, boss);
        const r1Scored = [];
        for (const a1 of r1Assignments) {
          const s1 = scoreAssignment(a1, boss);
          if (s1) r1Scored.push(s1);
        }
        if (r1Scored.length === 0) continue;
        foundWithThisR1Pug = true;
        r1Scored.sort((a, b) => b.score - a.score || b.prefMatchCount - a.prefMatchCount);

        const r1Candidates = [];
        const seenR1Key = new Set();
        const seenDiversityKey = new Set();
        const getR1DiversityKey = (s1) => {
          const bsHolders = s1.assignment.filter(x => x.classId === 'bs').map(x => x.member.id).sort().join(',');
          const mageHolders = s1.assignment.filter(x => x.classId === 'il' || x.classId === 'fp').map(x => x.member.id).sort().join(',');
          const hbHolders = s1.assignment.filter(x => x.classId === 'dk').map(x => x.member.id).sort().join(',');
          const mwSig = (s1.mw20Members || []).slice().sort().join(',');
          return `${bsHolders}|${mageHolders}|${hbHolders}|${mwSig}`;
        };
        const pushR1 = (cand) => {
          if (!cand || r1Candidates.length >= maxR1Cands) return;
          const key = cand.assignment.map(x => `${x.member.id}:${normalizeCidForDedup(x.classId)}`).sort().join('|');
          if (!seenR1Key.has(key)) {
            seenR1Key.add(key);
            r1Candidates.push(cand);
          }
        };
        for (const cand of r1Scored) {
          if (r1Candidates.length >= maxR1Cands) break;
          const dKey = getR1DiversityKey(cand);
          if (!seenDiversityKey.has(dKey)) {
            seenDiversityKey.add(dKey);
            pushR1(cand);
          }
        }
        pushR1(r1Scored.find(s => s.mw20Count === 0));
        for (const cand of r1Scored) {
          if (r1Candidates.length >= maxR1Cands) break;
          pushR1(cand);
        }

        for (const candR1 of r1Candidates) {
          const usedSet1 = new Map();
          candR1.assignment.forEach(x => {
            if (!x.member.isPug) {
              const mid = x.member.baseMemberId || x.member.id;
              incrementUsedChar(usedSet1, mid, x.classId);
            }
          });
          const availHelpers = r1GuildMembers
            .map(h => buildUnusedMemberView(h, usedSet1, true, boss))
            .filter(Boolean);

          const availSlotsR2 = leftOutGuild.length + availHelpers.length;
          if (state.allowPug) {
            const minR2Pugs = Math.max(0, 6 - availSlotsR2);
            const maxR2Pugs = Math.min(maxPugAllowed, 6 - leftOutGuild.length);
            for (let r2PugCount = minR2Pugs; r2PugCount <= maxR2Pugs; r2PugCount++) {
              const neededHelpers = 6 - leftOutGuild.length - r2PugCount;
              if (neededHelpers < 0 || neededHelpers > availHelpers.length) continue;
              const r2Pugs = r2PugCount > 0 ? createPugMembers(r2PugCount, minLevel) : [];
              const helperSubsets = getBoundedCombinations(availHelpers, neededHelpers, 64);
              let foundR2ForPugCount = false;

              for (const helpers of helperSubsets) {
                const r2Pool = [...leftOutGuild, ...helpers, ...r2Pugs];
                const r2Assignments = generateAssignmentsForParty(r2Pool, minLevel, boss);
                for (const a2 of r2Assignments) {
                  const s2 = scoreAssignment(a2, boss);
                  if (s2) {
                    foundR2ForPugCount = true;
                    const totalSize = candR1.assignment.length + s2.assignment.length;
                    const totalScore = candR1.score + s2.score + totalSize * 30 + getMultiPartyMw20Bonus([candR1, s2]);
                    upsertUniquePlan(planMapB, {
                      subtitle: buildSplitSummarySubtitle('利用多角色團員的優勢，第一場打完換分身再組第二場，儘量優先由團員補滿、僅補最少外找！', [candR1, s2], '兩場'),
                      party1: candR1,
                      party2: s2,
                      totalSize,
                      totalPugs: r1PugCount + r2PugCount,
                      combinedScore: totalScore
                    });
                  }
                }
              }
              if (foundR2ForPugCount) break;
            }
          } else {
            const targetR2Size = Math.min(6, availSlotsR2);
            if (targetR2Size < (boss.minSize || 1)) continue;
            const neededHelpers = Math.max(0, targetR2Size - leftOutGuild.length);
            if (neededHelpers > availHelpers.length) continue;
            const helperSubsets = getBoundedCombinations(availHelpers, neededHelpers, 64);
            for (const helpers of helperSubsets) {
              const r2Pool = [...leftOutGuild, ...helpers];
              const r2Assignments = generateAssignmentsForParty(r2Pool, minLevel, boss);
              for (const a2 of r2Assignments) {
                const s2 = scoreAssignment(a2, boss);
                if (s2) {
                  const totalSize = candR1.assignment.length + s2.assignment.length;
                  const totalScore = candR1.score + s2.score + totalSize * 30 + getMultiPartyMw20Bonus([candR1, s2]);
                  upsertUniquePlan(planMapB, {
                    subtitle: buildSplitSummarySubtitle('利用多角色團員的優勢，第一場打完換分身再組第二場，兩場都滿編！', [candR1, s2], '兩場'),
                    party1: candR1,
                    party2: s2,
                    totalSize,
                    totalPugs: 0,
                    combinedScore: totalScore
                  });
                }
              }
            }
          }
        }
      }
      if (foundWithThisR1Pug && planMapB.size > 0) break;
    }
    const bSchemeLabel = plans.length === 0 ? '方案 A' : '方案 B';
    plans.push(...finalizeRankedPlans(planMapB, 8, (p, idx, total) => {
      const tag = total > 1 ? (idx === 0 ? `🏆 ${bSchemeLabel} #1（推薦首選）` : `${bSchemeLabel} #${idx + 1}`) : bSchemeLabel;
      return `${tag}：雙滿團連打兩場（多角色團員換第 2 隻分身帶隊，${p.party1.assignment.length} 人 ＋ ${p.party2.assignment.length} 人）`;
    }));
  }

  return plans;
}

function computeThreePartySplits(runCount = 3) {
  const K = Math.max(3, Math.min(10, Math.round(Number(runCount) || 3)));
  const cnUnit = RUN_COUNT_CN[K] || String(K);
  const cnTeamUnit = `${cnUnit}隊`;
  const cnRunUnit = `${cnUnit}場`;

  const boss = BOSSES.find(b => b.id === state.selectedBossId);
  const minLevel = boss?.minLevel || 1;
  const rawChecked = state.members.filter(m => state.activeMemberIds.includes(m.id));
  const baseActive = getEffectiveMembersForPlanning(rawChecked, boss);
  const eligibleGuild = baseActive.filter(m => m.classes.some(cid => isClassAllowedForMember(m, cid, boss)));
  if (eligibleGuild.length < 4) return [];

  const plans = [];
  const maxPugPerRun = state.allowPug
    ? (state.pugCount === 'auto' ? 5 : Math.min(5, Math.max(1, Number(state.pugCount) || 1)))
    : 0;
  const assignPartyProps = (parties) => {
    const props = { parties };
    parties.forEach((pt, idx) => { props[`party${idx + 1}`] = pt; });
    return props;
  };

  // 1. 方案 A：拆成 K 隊同時／接力打（每人只開 1 隻角色，每隊至少 5 位真實公會團員，共需 5*K 人以上）
  const planMapAK = new Map();
  if (eligibleGuild.length >= 5 * K) {
    const cappedPool = eligibleGuild.slice(0, 6 * K);
    const teamTargets = [];
    let remTotal = cappedPool.length;
    for (let r = 0; r < K; r++) {
      const t = Math.min(6, Math.ceil(remTotal / (K - r)));
      teamTargets.push(t);
      remTotal -= t;
    }
    const evalDiverse = (pool, pugCnt) => {
      const fullPool = pugCnt > 0 ? [...pool, ...createPugMembers(pugCnt, minLevel)] : pool;
      const byKey = new Map();
      for (const a of generateAssignmentsForParty(fullPool, minLevel, boss)) {
        const s = scoreAssignment(a, boss);
        if (!s) continue;
        const rk = getPartyDedupKey(s);
        const prev = byKey.get(rk);
        if (!prev || s.score > prev.score) byKey.set(rk, s);
      }
      return Array.from(byKey.values()).sort((a, b) => b.score - a.score).slice(0, K === 3 ? 2 : 1);
    };

    const searchSplitA = (rIdx, remPool, chosenParties) => {
      if (rIdx === K - 1) {
        if (remPool.length < 5) return;
        const lastArr = [
          ...evalDiverse(remPool, 0),
          ...(state.allowPug && remPool.length < 6 ? evalDiverse(remPool, 1) : [])
        ];
        for (const sLast of lastArr) {
          const parties = [...chosenParties, sLast];
          const usedPugs = parties.reduce((acc, p) => acc + p.assignment.filter(x => x.member.isPug).length, 0);
          const totalSize = parties.reduce((acc, p) => acc + p.assignment.length, 0);
          const combinedScore = parties.reduce((acc, p) => acc + p.score, 0) + getMultiPartyMw20Bonus(parties);
          upsertUniquePlan(planMapAK, {
            subtitle: buildSplitSummarySubtitle(`所有人只開 1 隻角色、不重複進場，${cnTeamUnit}皆滿 5 位以上團員！`, parties, cnTeamUnit),
            ...assignPartyProps(parties),
            totalSize,
            totalPugs: usedPugs,
            combinedScore
          });
        }
        return;
      }

      const subCap = K === 3 ? (rIdx === 0 ? 24 : 18) : (rIdx === 0 ? 6 : 4);
      const subsets = getBoundedCombinations(remPool, teamTargets[rIdx], subCap);
      for (const gCur of subsets) {
        const gIds = new Set(gCur.map(m => m.id));
        const remNext = remPool.filter(m => !gIds.has(m.id));
        if (remNext.length < (K - 1 - rIdx) * 5) continue;
        const curArr = [
          ...evalDiverse(gCur, 0),
          ...(state.allowPug && teamTargets[rIdx] < 6 ? evalDiverse(gCur, 1) : [])
        ];
        for (const sCur of curArr) {
          searchSplitA(rIdx + 1, remNext, [...chosenParties, sCur]);
        }
      }
    };

    searchSplitA(0, cappedPool, []);
    plans.push(...finalizeRankedPlans(planMapAK, 6, (p, idx, total) => {
      const tag = total > 1 ? (idx === 0 ? `🏆 方案 A #1（${cnTeamUnit}推薦）` : `方案 A #${idx + 1}`) : '方案 A';
      const sizesDetail = p.parties.map((pt, i) => `第 ${i + 1} 隊 ${pt.assignment.length} 人`).join(' ＋ ');
      return `${tag}：拆成${cnTeamUnit}同時/接力打（${sizesDetail}）`;
    }));
  }

  // 2. 方案 B：K 團分身連打 K 場規劃（多角色團員換第 2 ～ 第 K 隻分身帶隊）
  const maxTotalGuildSlots = eligibleGuild.reduce(
    (sum, m) => sum + Math.min(K, m.classes.filter(cid => isClassAllowedForMember(m, cid, boss)).length),
    0
  );
  const minTeamSize = boss.minSize || 1;
  if (!state.allowPug && maxTotalGuildSlots < K * minTeamSize) {
    return plans;
  }
  if (state.allowPug && maxTotalGuildSlots < K * Math.max(1, 6 - maxPugPerRun)) {
    return plans;
  }

  const guildInfos = eligibleGuild.map(m => {
    const eligClasses = m.classes.filter(cid => isClassAllowedForMember(m, cid, boss));
    const lockedOk = Boolean(m.lockedClass && eligClasses.includes(m.lockedClass));
    return {
      id: m.id,
      member: m,
      lockedClass: lockedOk ? m.lockedClass : null,
      eligClasses
    };
  });
  const singleCharIdsSorted = guildInfos.filter(gi => gi.eligClasses.length === 1).map(gi => gi.id).sort();
  const totalCapacity = 6 * K;
  const maxUnplayedAtEnd = Math.max(0, eligibleGuild.length - totalCapacity);

  const canRemainingCoverRuns = (usedPairs, playedSet, runsLeft, remGuildNeeded, targetLastRunSize) => {
    let remSlotCapacity = 0;
    let remBs = 0;
    let remMage = 0;
    let remSE = 0;
    let remHB = 0;
    let remNL = 0;
    let remShad = 0;
    let remBucc = 0;
    let unplayedCount = 0;

    for (let i = 0; i < guildInfos.length; i++) {
      const gi = guildInfos[i];
      const played = playedSet.has(gi.id);
      if (!played) unplayedCount++;

      const restrictLocked = !played && gi.lockedClass && runsLeft === 1;
      let availCnt = 0;
      let hasBs = false;
      let hasMage = false;
      let hasSE = false;
      let hasHB = false;
      let hasNL = false;
      let hasShad = false;
      let hasBucc = false;

      if (restrictLocked) {
        const cid = gi.lockedClass;
        const rem = getCharRemainingRuns(usedPairs, gi.member, cid);
        if (rem > 0) {
          availCnt = rem;
          if (cid === 'bs') {
            hasBs = true;
            if (boss.id === 'krexel') hasMage = true;
          }
          else if (cid === 'il' || cid === 'fp') hasMage = true;
          else if (cid === 'bm' || cid === 'mm') hasSE = true;
          else if (cid === 'dk') hasHB = true;
          else if (cid === 'nl') hasNL = true;
          else if (cid === 'shad') hasShad = true;
          else if (cid === 'bucc') hasBucc = true;
        }
      } else {
        const classes = gi.eligClasses;
        for (let j = 0; j < classes.length; j++) {
          const cid = classes[j];
          const rem = getCharRemainingRuns(usedPairs, gi.member, cid);
          if (rem <= 0) continue;
          availCnt += rem;
          if (cid === 'bs') {
            hasBs = true;
            if (boss.id === 'krexel') hasMage = true;
          }
          else if (cid === 'il' || cid === 'fp') hasMage = true;
          else if (cid === 'bm' || cid === 'mm') hasSE = true;
          else if (cid === 'dk') hasHB = true;
          else if (cid === 'nl') hasNL = true;
          else if (cid === 'shad') hasShad = true;
          else if (cid === 'bucc') hasBucc = true;
        }
      }

      if (availCnt === 0) continue;
      remSlotCapacity += availCnt < runsLeft ? availCnt : runsLeft;
      if (hasBs) remBs++;
      if (hasMage) remMage++;
      if (hasSE) remSE++;
      if (hasHB) remHB++;
      if (hasNL) remNL++;
      if (hasShad) remShad++;
      if (hasBucc) remBucc++;
    }

    const pugCap = runsLeft * maxPugPerRun;
    if (remSlotCapacity + pugCap < remGuildNeeded) return false;
    if (state.allowPug && remSlotCapacity < runsLeft * Math.max(1, 6 - maxPugPerRun)) return false;

    if (runsLeft === 1 && unplayedCount > targetLastRunSize + maxUnplayedAtEnd) return false;
    if (unplayedCount > runsLeft * 6 + maxUnplayedAtEnd) return false;

    if (state.requireBishop && remBs + pugCap < runsLeft) return false;
    const magesNeededPerRun = state.requireMage ? (boss.id === 'krexel' ? 2 : 1) : 0;
    if (magesNeededPerRun > 0 && remMage + pugCap < magesNeededPerRun * runsLeft) return false;
    if (state.requireSE && remSE + pugCap < runsLeft) return false;
    if (state.requireHB && remHB + pugCap < runsLeft) return false;
    if (state.requireNL && remNL + pugCap < runsLeft) return false;
    if (state.requireShad && remShad + pugCap < runsLeft) return false;
    if (state.requireBucc && remBucc + pugCap < runsLeft) return false;

    return true;
  };

  const getStageDiversityKey = (scoredParty, usedPairs, playedSet) => {
    const bsHolders = [];
    const mageHolders = [];
    const hbHolders = [];
    let pugLen = 0;
    const asn = scoredParty.assignment;
    for (let i = 0; i < asn.length; i++) {
      const x = asn[i];
      if (x.member.isPug) pugLen++;
      const tag = x.member.isPug ? 'PUG' : x.member.id;
      if (x.classId === 'bs') bsHolders.push(tag);
      else if (x.classId === 'il' || x.classId === 'fp') mageHolders.push(tag);
      else if (x.classId === 'dk') hbHolders.push(tag);
    }
    const mwSig = (scoredParty.mw20Members || []).slice().sort().join(',');
    const remSingles = singleCharIdsSorted.filter(id => !playedSet.has(id)).join(',');
    return `${pugLen}|${bsHolders.sort().join(',')}|${mageHolders.sort().join(',')}|${hbHolders.sort().join(',')}|${mwSig}|${remSingles}`;
  };

  // Build candidate size-configs for Run 1 .. K
  const sizeConfigs = [];
  if (!state.allowPug) {
    const upperSum = Math.min(totalCapacity, maxTotalGuildSlots);
    const lowerSum = Math.max(K * minTeamSize, upperSum - K);
    for (let sum = upperSum; sum >= lowerSum; sum--) {
      const tuplesAtSum = [];
      const seenTuples = new Set();
      const pushTuple = (arr) => {
        if (arr.length === K && arr[K - 1] >= minTeamSize && arr.every((v, i) => i === 0 || arr[i - 1] >= v)) {
          const sig = arr.join(',');
          if (!seenTuples.has(sig)) {
            seenTuples.add(sig);
            tuplesAtSum.push(arr);
          }
        }
      };

      const bal = [];
      let remBal = sum;
      for (let i = 0; i < K; i++) {
        const val = Math.min(6, Math.ceil(remBal / (K - i)));
        bal.push(val);
        remBal -= val;
      }
      pushTuple(bal);

      const front = [];
      let remFront = sum;
      for (let i = 0; i < K; i++) {
        const minForRest = (K - 1 - i) * minTeamSize;
        const val = Math.min(6, remFront - minForRest);
        front.push(val);
        remFront -= val;
      }
      pushTuple(front);

      if (tuplesAtSum.length > 0) sizeConfigs.push({ sum, tuples: tuplesAtSum });
    }
  } else {
    sizeConfigs.push({ sum: totalCapacity, tuples: [Array(K).fill(6)] });
  }

  const mw20GuildEntries = eligibleGuild
    .map(m => {
      const mwClasses = m.classes.filter(cid => hasClassMw20(m, cid) && isClassAllowedForMember(m, cid, boss));
      if (mwClasses.length === 0) return null;
      return {
        id: m.id,
        member: m,
        lockedClass: m.lockedClass || null,
        lockedEligible: Boolean(m.lockedClass && isClassAllowedForMember(m, m.lockedClass, boss)),
        mwClasses
      };
    })
    .filter(Boolean);

  const countRemainingMw20 = (usedPairs, playedSet, capPerMember) => {
    let total = 0;
    for (const entry of mw20GuildEntries) {
      if (!playedSet.has(entry.id) && entry.lockedEligible) {
        const lockedIsMw = (entry.mwClasses.includes(entry.lockedClass) && !isCharExhausted(usedPairs, entry.member, entry.lockedClass)) ? 1 : 0;
        let otherMw = 0;
        if (capPerMember > 1) {
          for (const cid of entry.mwClasses) {
            if (cid !== entry.lockedClass && !isCharExhausted(usedPairs, entry.member, cid)) otherMw++;
          }
        }
        total += Math.min(capPerMember, lockedIsMw + otherMw);
      } else {
        let mwCnt = 0;
        for (const cid of entry.mwClasses) {
          if (!isCharExhausted(usedPairs, entry.member, cid)) mwCnt++;
        }
        total += Math.min(capPerMember, mwCnt);
      }
    }
    return total;
  };

  const KEY_SUPPORT_CIDS = new Set(['bs', 'dk', 'bm', 'mm', 'il', 'fp']);
  const getClassMultiStageRank = (member, cid) => {
    let rank = getClassLevel(member, cid);
    if (member.preferredClass === cid) rank += 500;
    if (KEY_SUPPORT_CIDS.has(cid)) rank += 2000;
    if (hasClassMw20(member, cid)) rank += 5000;
    if (member.lockedClass === cid) rank += 20000;
    return rank;
  };
  const limitPoolForMultiStage = (pool) => {
    if (K < 4) return pool;
    return pool.map(m => {
      if (m.isPug || m.classes.length <= 1) return m;
      const sorted = m.classes.slice().sort((a, b) => getClassMultiStageRank(m, b) - getClassMultiStageRank(m, a));
      return { ...m, classes: sorted.slice(0, 3) };
    });
  };
  const asnSampleLimit = K >= 6 ? 160 : 280;
  const getStageAssignments = (pool) => {
    const prepped = limitPoolForMultiStage(pool);
    const allAsns = generateAssignmentsForParty(prepped, minLevel, boss);
    if (K < 4 || allAsns.length <= asnSampleLimit) return allAsns;
    const sampled = [];
    for (let i = 0; i < asnSampleLimit; i++) {
      sampled.push(allAsns[Math.floor((i * allAsns.length) / asnSampleLimit)]);
    }
    return sampled;
  };

  const planMapBK = new Map();

  for (const cfg of sizeConfigs) {
    for (const targetSizes of cfg.tuples) {
      let beam = [{
        parties: [],
        used: new Map(),
        played: new Set(),
        totalPugs: 0,
        sumScore: 0
      }];

      for (let r = 0; r < K - 1 && beam.length > 0; r++) {
        const targetS = targetSizes[r];
        const targetLast = targetSizes[K - 1];
        const runsLeftAfter = K - 1 - r;
        let remGuildNeeded = 0;
        for (let j = r + 1; j < K; j++) remGuildNeeded += targetSizes[j];

        const subsetCap = K === 3 ? (r === 0 ? 21 : 16) : K >= 6 ? 3 : (r === 0 ? 5 : 4);
        const perParentBucketCap = K === 3 ? (r === 0 ? 10 : 4) : (r === 0 ? 4 : 2);
        const nextBeamMap = new Map();
        const nextBeamList = [];

        for (const st of beam) {
          const poolR = eligibleGuild
            .map(m => buildUnusedMemberView(m, st.used, st.played.has(m.id), boss))
            .filter(Boolean);
          const minP = state.allowPug ? Math.max(0, targetS - poolR.length) : 0;
          const maxP = state.allowPug ? Math.min(maxPugPerRun, targetS - 1) : 0;
          const bucketMap = new Map();

          for (let pCnt = minP; pCnt <= maxP; pCnt++) {
            const gSize = targetS - pCnt;
            if (gSize > poolR.length) continue;
            const rPugs = pCnt > 0 ? createPugMembers(pCnt, minLevel) : [];
            const subsetsR = getBoundedCombinations(poolR, gSize, subsetCap);

            for (const subR of subsetsR) {
              const playedNext = new Set(st.played);
              for (let i = 0; i < subR.length; i++) {
                playedNext.add(subR[i].baseMemberId || subR[i].id);
              }
              if (r > 0) {
                let unplayedAfterCount = 0;
                for (let i = 0; i < guildInfos.length; i++) {
                  if (!playedNext.has(guildInfos[i].id)) unplayedAfterCount++;
                }
                if (unplayedAfterCount > (runsLeftAfter === 1 ? targetLast : runsLeftAfter * 6) + maxUnplayedAtEnd) continue;
              }

              const rPool = [...subR, ...rPugs];
              for (const asn of getStageAssignments(rPool)) {
                const sCur = scoreAssignment(asn, boss);
                if (!sCur) continue;
                const dKey = getStageDiversityKey(sCur, null, playedNext);
                const prev = bucketMap.get(dKey);
                if (prev && sCur.score <= prev.sCur.score) continue;
                const usedNext = cloneUsedCharMap(st.used);
                for (let i = 0; i < sCur.assignment.length; i++) {
                  const item = sCur.assignment[i];
                  if (!item.member.isPug) {
                    const mid = item.member.baseMemberId || item.member.id;
                    incrementUsedChar(usedNext, mid, item.classId);
                  }
                }
                if (!canRemainingCoverRuns(usedNext, playedNext, runsLeftAfter, (state.allowPug ? 0 : remGuildNeeded), targetLast)) continue;
                bucketMap.set(dKey, { sCur, usedNext, playedNext, pCnt });
              }
            }
            if (bucketMap.size >= 4) break;
          }

          const localStates = Array.from(bucketMap.values())
            .map(entry => {
              const nextParties = [...st.parties, entry.sCur];
              const coveredSoFar = nextParties.filter(p => p.mw20Count >= 1).length;
              const totalMwSoFar = nextParties.reduce((acc, p) => acc + p.mw20Count, 0);
              const remMwCap = runsLeftAfter === 1
                ? Math.min(1, countRemainingMw20(entry.usedNext, entry.playedNext, 1))
                : Math.min(runsLeftAfter, countRemainingMw20(entry.usedNext, entry.playedNext, runsLeftAfter));
              const mwPossible = coveredSoFar + remMwCap;
              const mwRank = mwPossible * 50 - Math.max(0, totalMwSoFar - coveredSoFar) * 35;
              const totalPugs = st.totalPugs + entry.pCnt;
              const sumScore = st.sumScore + entry.sCur.score;
              return {
                parties: nextParties,
                used: entry.usedNext,
                played: entry.playedNext,
                totalPugs,
                sumScore,
                rankScore: (K === 3 && r === 1 ? entry.sCur.score + mwRank : sumScore + mwRank)
              };
            })
            .sort((a, b) => (a.totalPugs - b.totalPugs) || (b.rankScore - a.rankScore))
            .slice(0, perParentBucketCap);

          if (K === 3) {
            nextBeamList.push(...localStates);
          } else {
            for (const ls of localStates) {
              const dedupK = getPairDedupKey(ls.parties);
              const existing = nextBeamMap.get(dedupK);
              if (!existing || ls.totalPugs < existing.totalPugs || (ls.totalPugs === existing.totalPugs && ls.rankScore > existing.rankScore)) {
                nextBeamMap.set(dedupK, ls);
              }
            }
          }
        }

        if (K === 3) {
          beam = nextBeamList;
        } else {
          const globalCap = K >= 6 ? 2 : 3;
          beam = Array.from(nextBeamMap.values())
            .sort((a, b) => (a.totalPugs - b.totalPugs) || (b.rankScore - a.rankScore))
            .slice(0, globalCap);
        }
      }

      const targetLast = targetSizes[K - 1];
      for (const st of beam) {
        const unplayedForLast = [];
        const helpersForLast = [];
        for (const m of eligibleGuild) {
          const view = buildUnusedMemberView(m, st.used, st.played.has(m.id), boss);
          if (!st.played.has(m.id)) {
            if (view) unplayedForLast.push(view);
          } else if (view) {
            helpersForLast.push(view);
          }
        }
        const missingUnplayableCount = eligibleGuild.filter(m => !st.played.has(m.id)).length - unplayedForLast.length;
        if (missingUnplayableCount > maxUnplayedAtEnd) continue;

        const minPLast = state.allowPug
          ? Math.max(0, targetLast - (unplayedForLast.length + helpersForLast.length))
          : 0;
        const maxPLast = state.allowPug
          ? Math.min(maxPugPerRun, targetLast - unplayedForLast.length)
          : 0;

        for (let pLast = minPLast; pLast <= maxPLast; pLast++) {
          const gLastSize = targetLast - pLast;
          const fixedGuildLast = unplayedForLast.slice(0, gLastSize);
          if (unplayedForLast.length - fixedGuildLast.length + missingUnplayableCount > maxUnplayedAtEnd) continue;
          const remHelperSeats = gLastSize - fixedGuildLast.length;
          if (remHelperSeats < 0 || helpersForLast.length < remHelperSeats) continue;

          const rLastPugs = pLast > 0 ? createPugMembers(pLast, minLevel) : [];
          const helperSubsetsLast = getBoundedCombinations(helpersForLast, remHelperSeats, K === 3 ? 12 : K >= 6 ? 3 : 4);
          let foundAtThisPLast = false;

          for (const hSub of helperSubsetsLast) {
            const rLastPool = [...fixedGuildLast, ...hSub, ...rLastPugs];
            for (const asnLast of getStageAssignments(rLastPool)) {
              const sLast = scoreAssignment(asnLast, boss);
              if (!sLast) continue;
              foundAtThisPLast = true;
              const parties = [...st.parties, sLast];
              const partySizes = parties.map(p => p.assignment.length);
              const totalSize = partySizes.reduce((acc, n) => acc + n, 0);
              const sizeSpread = Math.max(...partySizes) - Math.min(...partySizes);
              const totalPugs = st.totalPugs + pLast;
              const combinedScore = st.sumScore + sLast.score + totalSize * 30 - sizeSpread * 8 + getMultiPartyMw20Bonus(parties);
              const swapNote = K === 3
                ? '多角色團員依序換第 2、第 3 隻分身帶隊，盡量分散主教與楓祝 20！'
                : `多角色團員依序換第 2 ～ 第 ${K} 隻分身帶隊，盡量分散主教與楓祝 20！`;
              upsertUniquePlan(planMapBK, {
                subtitle: buildSplitSummarySubtitle(swapNote, parties, cnRunUnit),
                ...assignPartyProps(parties),
                totalSize,
                totalPugs,
                combinedScore
              });
            }
          }
          if (foundAtThisPLast) break;
        }
      }
    }
    if (!state.allowPug && planMapBK.size > 0) break;
  }

  const bKSchemeLabel = plans.length === 0 ? '方案 A' : '方案 B';
  plans.push(...finalizeRankedPlans(planMapBK, 8, (p, idx, total) => {
    const tag = total > 1 ? (idx === 0 ? `🏆 ${bKSchemeLabel} #1（${cnUnit}團首選）` : `${bKSchemeLabel} #${idx + 1}`) : bKSchemeLabel;
    const sizesStr = p.parties.map(pt => `${pt.assignment.length} 人`).join(' ＋ ');
    return `${tag}：${cnUnit}滿團分身連打 ${K} 場（${sizesStr}）`;
  }));

  return plans;
}

function withBossRuleState(boss, fn, overrides = {}) {
  const saved = {
    selectedBossId: state.selectedBossId,
    requireBishop: state.requireBishop,
    requireMage: state.requireMage,
    requireSE: state.requireSE,
    requireHB: state.requireHB,
    requireBucc: state.requireBucc,
    requireShad: state.requireShad,
    requireNL: state.requireNL,
    preferMw20: state.preferMw20,
    allowDualBox: state.allowDualBox,
    allowPug: state.allowPug,
    pugCount: state.pugCount,
    pugClass: state.pugClass
  };
  try {
    state.selectedBossId = boss.id;
    state.requireBishop = overrides.requireBishop !== undefined ? overrides.requireBishop : !!boss.requireBishop;
    state.requireMage = overrides.requireMage !== undefined ? overrides.requireMage : !!boss.requireMage;
    state.requireSE = overrides.requireSE !== undefined ? overrides.requireSE : !!boss.requireSE;
    state.requireHB = overrides.requireHB !== undefined ? overrides.requireHB : !!boss.requireHB;
    state.requireBucc = overrides.requireBucc !== undefined ? overrides.requireBucc : !!boss.requireBucc;
    state.requireShad = overrides.requireShad !== undefined ? overrides.requireShad : !!boss.requireShad;
    state.requireNL = overrides.requireNL !== undefined ? overrides.requireNL : !!boss.requireNL;
    state.preferMw20 = overrides.preferMw20 !== undefined ? overrides.preferMw20 : (boss.preferMw20 !== undefined ? !!boss.preferMw20 : bossNeedsMw20(boss));
    state.allowDualBox = overrides.allowDualBox !== undefined ? overrides.allowDualBox : !!boss.allowDualBox;
    state.allowPug = overrides.allowPug === true;
    state.pugCount = overrides.pugCount !== undefined ? String(overrides.pugCount) : 'auto';
    state.pugClass = overrides.pugClass !== undefined ? String(overrides.pugClass) : 'auto';
    return fn();
  } finally {
    Object.assign(state, saved);
  }
}

function getSlotLabelForKey(slotKey) {
  return formatSlotKeyLabel(slotKey, false);
}

function getDefaultSlotKeyForBoss(bossId) {
  if (state.selectedPreset && state.selectedPreset !== 'custom') return state.selectedPreset;
  const boss = BOSSES.find(b => b.id === bossId) || BOSSES[0];
  let bestKey = 'custom';
  let bestChars = 0;
  const candidates = buildCandidateSlotDescriptors(state.members);
  candidates.forEach(seg => {
    const eff = getEffectiveMembersForPlanning(seg.rawMembers, boss);
    const cnt = eff.reduce((sum, m) => sum + m.classes.filter(cid => isClassAllowedForMember(m, cid, boss)).length, 0);
    if (cnt > bestChars) {
      bestChars = cnt;
      bestKey = seg.key;
    }
  });
  return bestChars >= 1 ? bestKey : 'custom';
}

function createDefaultRulesForBoss(boss) {
  return {
    requireBishop: !!boss.requireBishop,
    requireMage: !!boss.requireMage,
    requireSE: !!boss.requireSE,
    requireHB: !!boss.requireHB,
    requireBucc: !!boss.requireBucc,
    requireShad: !!boss.requireShad,
    requireNL: !!boss.requireNL,
    preferMw20: boss.preferMw20 !== undefined ? !!boss.preferMw20 : bossNeedsMw20(boss),
    allowDualBox: !!boss.allowDualBox,
    allowPug: true,
    pugCount: 'auto',
    pugClass: 'auto'
  };
}

function getActiveMultiBossJob() {
  if (!state.multiBossQueue || state.multiBossQueue.length === 0) return null;
  let job = state.multiBossQueue.find(j => j.uid === state.selectedMultiJobUid);
  if (!job) {
    job = state.multiBossQueue[0];
    state.selectedMultiJobUid = job.uid;
  }
  if (!job.rules) {
    const boss = BOSSES.find(b => b.id === job.bossId) || BOSSES[0];
    job.rules = createDefaultRulesForBoss(boss);
  }
  return job;
}

function getSlotRawMemberIds(slotKey) {
  if (!slotKey || slotKey === 'custom') return [...state.activeMemberIds];
  return state.members
    .filter(m => isMemberAvailableForSlotKey(m, slotKey))
    .map(m => m.id);
}

function getJobMemberPref(job, member) {
  if (!member) {
    return { priorityAttend: false, lockedClass: null, preferredClass: null, manualPref: false };
  }
  if (job) {
    const p = job.memberPrefs && job.memberPrefs[member.id];
    if (p && typeof p === 'object') {
      return {
        priorityAttend: !!p.priorityAttend,
        lockedClass: p.lockedClass || null,
        preferredClass: p.preferredClass ?? null,
        manualPref: !!p.manualPref
      };
    }
    return {
      priorityAttend: false,
      lockedClass: null,
      preferredClass: member.mainClass || (member.classes && member.classes[0]) || null,
      manualPref: false
    };
  }
  return {
    priorityAttend: !!member.priorityAttend,
    lockedClass: member.lockedClass || null,
    preferredClass: member.preferredClass ?? null,
    manualPref: !!member.manualPref
  };
}

function setJobMemberPref(job, member, patch) {
  if (!job || !member) return;
  job.memberPrefs = job.memberPrefs || {};
  const cur = getJobMemberPref(job, member);
  job.memberPrefs[member.id] = { ...cur, ...patch };
  state.multiBossResults = null;
}

function getSlotAvailableMembersForBoss(slotKey, boss, usedCharPairs, customMemberIds = null, job = null) {
  let rawList;
  if (!slotKey || slotKey === 'custom') {
    const allowedIds = new Set(Array.isArray(customMemberIds) ? customMemberIds : state.activeMemberIds);
    rawList = state.members.filter(m => allowedIds.has(m.id));
  } else {
    rawList = state.members.filter(m => isMemberAvailableForSlotKey(m, slotKey));
  }
  if (job) {
    rawList = rawList.map(m => {
      const pref = getJobMemberPref(job, m);
      return {
        ...m,
        priorityAttend: pref.priorityAttend,
        lockedClass: pref.lockedClass,
        preferredClass: pref.preferredClass,
        manualPref: pref.manualPref
      };
    });
  }
  const effective = getEffectiveMembersForPlanning(rawList, boss);
  const out = [];
  for (const m of effective) {
    const availClasses = m.classes.filter(cid =>
      isClassAllowedForMember(m, cid, boss) && (!usedCharPairs || !isCharExhausted(usedCharPairs, m, cid))
    );
    if (availClasses.length === 0) continue;
    const lockedClass = (m.lockedClass && availClasses.includes(m.lockedClass)) ? m.lockedClass : null;
    const preferredClass = (m.preferredClass && availClasses.includes(m.preferredClass)) ? m.preferredClass : availClasses[0];
    out.push({
      ...m,
      classes: availClasses,
      lockedClass,
      preferredClass,
      manualPref: Boolean(m.manualPref && m.preferredClass && availClasses.includes(m.preferredClass))
    });
  }
  return out;
}

function analyzeMissingForMultiBoss(parties, boss, jobRules = null) {
  const r = jobRules || createDefaultRulesForBoss(boss);
  const targetSize = boss.isExpedition12 ? 12 : 6;
  const filledCount = parties.reduce((sum, p) => sum + (p?.assignment?.length || 0), 0);
  const missingSeats = Math.max(0, targetSize - filledCount);

  let bishops = 0;
  let mages = 0;
  let se = 0;
  let hb = 0;
  let nl = 0;
  let shad = 0;
  let bucc = 0;
  let mw20 = 0;

  parties.forEach(p => {
    (p?.assignment || []).forEach(item => {
      const cid = item.classId;
      if (cid === 'bs') bishops++;
      if (cid === 'il' || cid === 'fp') mages++;
      if (cid === 'bm' || cid === 'mm') se++;
      if (cid === 'dk') hb++;
      if (cid === 'nl') nl++;
      if (cid === 'shad') shad++;
      if (cid === 'bucc') bucc++;
      if (!item.member.isPug && hasClassMw20(item.member, cid)) mw20++;
    });
  });

  const missingRoles = [];
  if (boss.isExpedition12) {
    if (r.requireHB && hb < 2) missingRoles.push(`黑騎士(火)×${2 - hb}`);
    if (r.requireSE && se < 2) missingRoles.push(`弓/弩手(會心)×${2 - se}`);
    if (r.requireBucc && bucc < 1) missingRoles.push('拳霸');
    if (r.requireShad && shad < 2) missingRoles.push(`刀賊×${2 - shad}`);
  } else {
    if (r.requireBishop && bishops < 1) missingRoles.push('主教');
    if (r.requireMage) {
      const needMage = boss.id === 'krexel' ? 2 : 1;
      const effectiveMages = boss.id === 'krexel' ? (mages + Math.min(bishops, 1)) : mages;
      if (effectiveMages < needMage) {
        const label = boss.id === 'krexel'
          ? (bishops >= 1 ? '冰雷/火毒' : '法師(最多1主教)')
          : '冰雷/火毒';
        missingRoles.push(`${label}×${needMage - effectiveMages}`);
      }
    }
    if (r.requireSE && se < 1) missingRoles.push('弓/弩手(會心)');
    if (r.requireHB && hb < 1) missingRoles.push('黑騎士(火)');
    if (r.requireNL && nl < 1) missingRoles.push('標賊');
    if (r.requireShad && shad < 1) missingRoles.push('刀賊');
    if (r.requireBucc && bucc < 1) missingRoles.push('拳霸');
  }

  const mw20Missing = r.preferMw20 && mw20 < 1;
  const isComplete = missingSeats === 0 && missingRoles.length === 0;
  const roleAdvice = missingRoles.length === 0 ? '' : `｜缺少：${missingRoles.join('、')}`;
  const recruitmentAdvice = r.allowPug === true ? '｜可外找補位' : '';

  let statusText;
  if (isComplete) {
    statusText = `✅ 滿編 (${filledCount}/${targetSize} 人)`;
  } else if (missingSeats > 0) {
    statusText = `⚠️ 缺 ${missingSeats} 人 (${filledCount}/${targetSize})${roleAdvice}${recruitmentAdvice}`;
  } else {
    statusText = `⚠️ 缺少必要職業：${missingRoles.join('、')}${recruitmentAdvice}`;
  }

  return {
    targetSize,
    filledCount,
    missingSeats,
    missingRoles,
    mw20Missing,
    isComplete,
    statusText
  };
}

function buildMultiBossScarcityMap(remainingQueue, usedCharPairs) {
  const futureDemand = [];
  for (const rj of remainingQueue.slice(0, 4)) {
    const rBoss = BOSSES.find(b => b.id === rj.bossId);
    if (!rBoss) continue;
    const rRules = rj.rules || createDefaultRulesForBoss(rBoss);
    const avail = getSlotAvailableMembersForBoss(rj.slotKey, rBoss, usedCharPairs, rj.customMemberIds, rj);
    const carriers = {
      bs: 0, mage: 0, se: 0, hb: 0, nl: 0, shad: 0, bucc: 0, mw20: 0, totalChars: 0
    };
    const memberIdsByRole = {
      bs: new Set(), mage: new Set(), se: new Set(), hb: new Set(), nl: new Set(), shad: new Set(), bucc: new Set(), mw20: new Set()
    };
    avail.forEach(m => {
      m.classes.forEach(cid => {
        carriers.totalChars++;
        if (cid === 'bs') { carriers.bs++; memberIdsByRole.bs.add(`${m.id}:${cid}`); }
        if (cid === 'il' || cid === 'fp' || (rBoss.id === 'krexel' && cid === 'bs')) { carriers.mage++; memberIdsByRole.mage.add(`${m.id}:${cid}`); }
        if (cid === 'bm' || cid === 'mm') { carriers.se++; memberIdsByRole.se.add(`${m.id}:${cid}`); }
        if (cid === 'dk') { carriers.hb++; memberIdsByRole.hb.add(`${m.id}:${cid}`); }
        if (cid === 'nl') { carriers.nl++; memberIdsByRole.nl.add(`${m.id}:${cid}`); }
        if (cid === 'shad') { carriers.shad++; memberIdsByRole.shad.add(`${m.id}:${cid}`); }
        if (cid === 'bucc') { carriers.bucc++; memberIdsByRole.bucc.add(`${m.id}:${cid}`); }
        if (hasClassMw20(m, cid)) { carriers.mw20++; memberIdsByRole.mw20.add(`${m.id}:${cid}`); }
      });
    });
    futureDemand.push({ boss: rBoss, rules: rRules, carriers, memberIdsByRole });
  }
  return futureDemand;
}

function computeFutureScarcityPenalty(assignment, futureDemand) {
  if (!futureDemand || futureDemand.length === 0) return 0;
  let penalty = 0;
  for (const item of assignment) {
    if (item.member.isPug) continue;
    const mid = item.member.baseMemberId || item.member.id;
    const pairKey = `${mid}:${item.classId}`;
    for (const fd of futureDemand) {
      const b = fd.boss;
      const r = fd.rules;
      if (r.requireBishop && fd.memberIdsByRole.bs.has(pairKey) && fd.carriers.bs <= 2) penalty += 18;
      if ((r.requireHB || b.isExpedition12) && fd.memberIdsByRole.hb.has(pairKey) && fd.carriers.hb <= (b.isExpedition12 ? 3 : 2)) penalty += 16;
      if ((r.requireSE || b.isExpedition12) && fd.memberIdsByRole.se.has(pairKey) && fd.carriers.se <= (b.isExpedition12 ? 3 : 2)) penalty += 16;
      if (r.requireMage && fd.memberIdsByRole.mage.has(pairKey) && fd.carriers.mage <= (b.id === 'krexel' ? 3 : 2)) penalty += 16;
      if (r.requireNL && fd.memberIdsByRole.nl.has(pairKey) && fd.carriers.nl <= 2) penalty += 14;
      if (r.requireShad && fd.memberIdsByRole.shad.has(pairKey) && fd.carriers.shad <= (b.isExpedition12 ? 3 : 2)) penalty += 14;
      if (r.requireBucc && fd.memberIdsByRole.bucc.has(pairKey) && fd.carriers.bucc <= 2) penalty += 14;
      if (r.preferMw20 && fd.memberIdsByRole.mw20.has(pairKey) && fd.carriers.mw20 <= 2) penalty += 15;
    }
  }
  return penalty;
}

const GUILD_PLAYER_TARGETS = { pap: 5, zakum: 5 };

function hasGuildKrexelMagePair(assignment) {
  return assignment.some(a => !a.member.isPug && a.classId === 'bs') &&
    assignment.some(a => !a.member.isPug && a.classId === 'il');
}

function getGuildPlayerShortfall(bossId, playerCount) {
  const missingPlayers = Math.max(0, (GUILD_PLAYER_TARGETS[bossId] || 0) - playerCount);
  return missingPlayers ** 2;
}

function getPapulatusBishopPenalty(scheduled) {
  const papRuns = scheduled.filter(run => run.boss.id === 'pap' && run.parties.length > 0).map(run => {
    const guild = run.parties.flatMap(party => party.assignment).filter(item => !item.member.isPug);
    return {
      players: new Set(guild.map(item => item.member.baseMemberId || item.member.id)).size,
      bishops: guild.filter(item => item.classId === 'bs').length
    };
  });
  const largestGroup = papRuns.reduce((max, run) => Math.max(max, run.players), 0);
  return papRuns.reduce((penalty, run) =>
    penalty + (largestGroup - run.players) * Math.max(0, run.bishops - 1), 0);
}

function pickCandidatesForMultiBoss(availMembers, boss, futureDemand, maxCandidates = 6, jobRules = null, priorityCtx = null) {
  if (!availMembers || availMembers.length === 0) return [];
  const baseRules = jobRules || createDefaultRulesForBoss(boss);
  const pendingPriorityIds = (priorityCtx && priorityCtx.pendingPriorityIds) || new Set();
  const unplayedMemberIds = (priorityCtx && priorityCtx.unplayedMemberIds) || new Set();
  const lastChanceMemberIds = (priorityCtx && priorityCtx.lastChanceMemberIds) || new Set();
  const memberScheduledDays = (priorityCtx && priorityCtx.memberScheduledDays) || null;
  const hasMoreSameBoss = Boolean(priorityCtx && priorityCtx.hasMoreSameBoss);
  const isCustomSlot = Boolean(priorityCtx && priorityCtx.isCustomSlot);
  const avoidZakumDays = (priorityCtx && priorityCtx.avoidZakumDays) || new Set();
  const anyScheduleSet = Boolean(priorityCtx && priorityCtx.anyScheduleSet);
  const includeAlternateDual = Boolean(priorityCtx && priorityCtx.includeAlternateDual);
  const prioritizeCharacterCoverage = priorityCtx?.prioritizeCharacterCoverage === true;
  const preferGuildMagePair = boss.id === 'krexel' && priorityCtx?.preferGuildKrexelMagePairs === true;

  const memberPriorityWeight = (m) => {
    const id = m.baseMemberId || m.id;
    return (pendingPriorityIds.has(id) ? 4 : 0)
      + (lastChanceMemberIds.has(id) ? 2 : 0)
      + (unplayedMemberIds.has(id) ? 1 : 0);
  };

  const getCandidateDiversifyKey = (s) => {
    const humanIds = s.assignment.filter(a => !a.member.isPug).map(a => a.member.baseMemberId || a.member.id).sort().join(',');
    const bsIds = s.assignment.filter(a => a.classId === 'bs').map(a => a.member.id).sort().join(',');
    const hbIds = s.assignment.filter(a => a.classId === 'dk').map(a => a.member.id).sort().join(',');
    const mwIds = (s.mw20Members || []).slice().sort().join(',');
    const priIds = pendingPriorityIds.size > 0
      ? s.assignment.filter(a => !a.member.isPug && pendingPriorityIds.has(a.member.baseMemberId || a.member.id)).map(a => a.member.baseMemberId || a.member.id).sort().join(',')
      : '';
    const pugSig = s.assignment.filter(a => a.member.isPug).map(a => a.classId).sort().join(',');
    const dualIds = s.assignment.filter(a => a.isDualPrimary).map(a => `${a.member.baseMemberId || a.member.id}:${a.classId}+${a.dualPartnerShort}`).sort().join(',');
    return `${humanIds}|${bsIds}|${hbIds}|${mwIds}|${priIds}|${pugSig}|${dualIds}`;
  };

  const hasQualifiedDayOutside = (member, avoidSet) => {
    const fullM = state.members.find(x => x.id === (member.baseMemberId || member.id)) || member;
    return DAYS.some(d => !avoidSet.has(d.id) && getMemberDayRanges(fullM, d.id).some(r => (r.end - r.start) >= 90));
  };

  const buildTimeCompatibleSubsets = (pool, size, limit = 24, preferAvoidDays = null, minDurMin = 60) => {
    if (!pool || pool.length < size || size <= 0) return [];
    const rawPool = pool.map(m => state.members.find(x => x.id === (m.baseMemberId || m.id)) || m);
    const segs = buildCandidateSlotDescriptors(rawPool).filter(seg => seg.rawMembers.length >= size);
    if (segs.length === 0) return [];
    const prefDaySet = getPreferredDaySet();
    segs.sort((a, b) => {
      const aAvoid = preferAvoidDays && preferAvoidDays.has(a.dayId) ? 1 : 0;
      const bAvoid = preferAvoidDays && preferAvoidDays.has(b.dayId) ? 1 : 0;
      if (aAvoid !== bAvoid) return aAvoid - bAvoid;
      const aQual = (a.endMin - a.startMin) >= minDurMin ? 1 : 0;
      const bQual = (b.endMin - b.startMin) >= minDurMin ? 1 : 0;
      if (aQual !== bQual) return bQual - aQual;
      const aPref = prefDaySet.has(a.dayId) ? 1 : 0;
      const bPref = prefDaySet.has(b.dayId) ? 1 : 0;
      if (aPref !== bPref) return bPref - aPref;
      return (b.rawMembers.length - a.rawMembers.length) || ((b.endMin - b.startMin) - (a.endMin - a.startMin));
    });
    const poolById = new Map(pool.map(m => [m.baseMemberId || m.id, m]));
    const out = [];
    const seen = new Set();
    for (const seg of segs) {
      const segPool = seg.rawMembers
        .map(rm => poolById.get(rm.id))
        .filter(Boolean)
        .sort((a, b) => memberPriorityWeight(b) - memberPriorityWeight(a));
      if (segPool.length < size) continue;
      const combos = getBoundedCombinations(segPool, size, 12);
      for (const sub of combos) {
        const key = sub.map(m => m.id).sort().join(',');
        if (!seen.has(key)) {
          seen.add(key);
          out.push(sub);
          if (out.length >= limit) return out;
        }
      }
    }
    return out;
  };

  const evalSinglePool = (evalBoss, relaxRules) => {
    const overrides = relaxRules
      ? { ...baseRules, requireBishop: false, requireMage: false, requireSE: false, requireHB: false, requireBucc: false, requireShad: false, requireNL: false }
      : baseRules;
    return withBossRuleState(evalBoss, () => {
      const targetSize = Math.min(6, availMembers.length);
      if (targetSize === 0) return [];
      const orderedAvail = (pendingPriorityIds.size > 0 || unplayedMemberIds.size > 0 || lastChanceMemberIds.size > 0)
        ? [...availMembers].sort((a, b) => memberPriorityWeight(b) - memberPriorityWeight(a))
        : availMembers;
      const minDur = evalBoss.minDurationMin || 60;
      const subsets = (isCustomSlot && anyScheduleSet)
        ? buildTimeCompatibleSubsets(orderedAvail, targetSize, 32, evalBoss.id === 'zakum' ? avoidZakumDays : null, minDur)
        : getBoundedCombinations(orderedAvail, targetSize, 28);
      const seenSub = new Set(subsets.map(sub => sub.map(m => m.id).sort().join(',')));
      const addUniqueSubsets = (extraList) => {
        extraList.forEach(sub => {
          const key = sub.map(m => m.id).sort().join(',');
          if (!seenSub.has(key)) {
            seenSub.add(key);
            subsets.push(sub);
          }
        });
      };

      if (pendingPriorityIds.size > 0 && orderedAvail.length > targetSize && !(isCustomSlot && anyScheduleSet)) {
        const priMembers = orderedAvail.filter(m => pendingPriorityIds.has(m.id));
        const nonPriMembers = orderedAvail.filter(m => !pendingPriorityIds.has(m.id));
        if (priMembers.length > 0 && priMembers.length <= targetSize) {
          const needRest = targetSize - priMembers.length;
          const restSubs = needRest === 0 ? [[]] : getBoundedCombinations(nonPriMembers, needRest, 10);
          addUniqueSubsets(restSubs.map(rs => [...priMembers, ...rs]));
        }
      }

      const bucket = new Map();
      const subTimeCache = new Map();
      const getSubTimeInfo = (list, bObj) => {
        const humanIds = [...new Set(
          (list || [])
            .map(x => (x && x.member ? x.member : x))
            .filter(m => m && !m.isPug)
            .map(m => m.baseMemberId || m.id)
        )].sort();
        if (humanIds.length === 0) return { fullMatches: [], qualifiedMatches: [] };
        const minDurVal = bObj?.minDurationMin || 60;
        const idealDurVal = bObj?.idealDurationMin || minDurVal;
        const cKey = `${minDurVal}:${idealDurVal}:${humanIds.join(',')}`;
        if (!subTimeCache.has(cKey)) {
          const dummyAsn = humanIds.map(id => ({ member: state.members.find(m => m.id === id) || { id } }));
          const ti = findCommonTimeSlotsForAssignment(dummyAsn, null, null, { minDurationMin: minDurVal, idealDurationMin: idealDurVal });
          subTimeCache.set(cKey, ti);
        }
        return subTimeCache.get(cKey);
      };

      const pickFastPrimaryFromMatches = (fullMatches, blockedDays, minDurVal, idealDurVal) => {
        if (!fullMatches || fullMatches.length === 0) return null;
        const prefDaySet = getPreferredDaySet();
        let bestMatch = null;
        let bestTuple = null;
        for (const m of fullMatches) {
          const t = [
            m.duration >= minDurVal ? 1 : 0,
            blockedDays && blockedDays.has(m.dayId) ? 0 : 1,
            prefDaySet.has(m.dayId) ? 1 : 0,
            m.duration >= idealDurVal ? 1 : 0,
            m.duration
          ];
          if (!bestTuple) {
            bestTuple = t;
            bestMatch = m;
          } else {
            for (let i = 0; i < 5; i++) {
              if (t[i] !== bestTuple[i]) {
                if (t[i] > bestTuple[i]) {
                  bestTuple = t;
                  bestMatch = m;
                }
                break;
              }
            }
          }
        }
        return bestMatch;
      };

      const consider = (s, precomputedTimeInfo = null) => {
        if (evalBoss.id === 'pap' && s.assignment.length < evalBoss.minSize) return;
        let priHitCount = 0;
        let unplayedHitCount = 0;
        let lastChanceHitCount = 0;
        const seenHuman = new Set();
        s.assignment.forEach(a => {
          if (!a.member.isPug) {
            const mid = a.member.baseMemberId || a.member.id;
            if (!seenHuman.has(mid)) {
              seenHuman.add(mid);
              if (pendingPriorityIds.has(mid)) priHitCount++;
              if (unplayedMemberIds.has(mid)) unplayedHitCount++;
              if (lastChanceMemberIds.has(mid)) lastChanceHitCount++;
            }
          }
        });
        let timeRankBoost = 0;
        let hasSameDayConflict = false;
        if (isCustomSlot && anyScheduleSet) {
          const ti = precomputedTimeInfo || getSubTimeInfo(s.assignment, evalBoss);
          if (!ti || !ti.fullMatches || ti.fullMatches.length === 0) return;
          const blockedDays = new Set(evalBoss.id === 'zakum' ? avoidZakumDays : []);
          if (memberScheduledDays) {
            s.assignment.forEach(a => {
              if (!a.member.isPug) {
                const mid = a.member.baseMemberId || a.member.id;
                const dSet = memberScheduledDays.get(mid);
                if (dSet) dSet.forEach(d => blockedDays.add(d));
              }
            });
          }
          const minDurVal = evalBoss.minDurationMin || 60;
          const idealDurVal = evalBoss.idealDurationMin || minDurVal;
          const primary = pickFastPrimaryFromMatches(ti.fullMatches, blockedDays, minDurVal, idealDurVal);
          if (!primary) return;
          if (blockedDays.has(primary.dayId)) {
            hasSameDayConflict = true;
            timeRankBoost = -500;
          } else if (evalBoss.id === 'zakum') {
            if (primary.duration >= 90) {
              timeRankBoost = 260;
            }
          } else {
            timeRankBoost = ti.qualifiedMatches.length > 0 ? 120 : 40;
          }
        }
        const nonPugList = s.assignment.filter(a => !a.member.isPug);
        const avgLvl = nonPugList.length > 0
          ? nonPugList.reduce((sum, a) => sum + (a.level || getClassLevel(a.member, a.classId)), 0) / nonPugList.length
          : 140;
        const prefOrderBoost = nonPugList.reduce((sum, a) => sum + getMemberClassPriorityPoints(a.member, a.classId) * 0.5, 0);
        const lvlWeight = (evalBoss.minLevel || 1) >= 160 ? 3.0 : (evalBoss.minLevel || 1) >= 135 ? 1.2 : 0.3;
        const qualityBoost = (avgLvl - 140) * lvlWeight + prefOrderBoost;
        const priBoost = priHitCount * 600;
        const unplayedBoost = lastChanceHitCount * 240 + unplayedHitCount * 120;
        const dualBoxCount = s.assignment.filter(a => a.isDualSecondary).length;
        const guildPlayerCount = nonPugList.length - dualBoxCount;
        const guildPlayerShortfall = getGuildPlayerShortfall(evalBoss.id, guildPlayerCount);
        const rosterWeight = prioritizeCharacterCoverage ? nonPugList.length * 200 : -guildPlayerShortfall * 250;
        const guildBishops = nonPugList.filter(a => a.classId === 'bs').length;
        const bishopPenalty = evalBoss.id === 'pap' ? (6 - guildPlayerCount) * Math.max(0, guildBishops - 1) * 30 : 0;
        const magePairBonus = preferGuildMagePair && hasGuildKrexelMagePair(s.assignment) ? 450 : 0;
        const rank = s.score + s.assignment.length * 25 + qualityBoost + priBoost + unplayedBoost + timeRankBoost - dualBoxCount * 80 - computeFutureScarcityPenalty(s.assignment, futureDemand) + rosterWeight - bishopPenalty + magePairBonus;
        const key = getCandidateDiversifyKey(s);
        const prev = bucket.get(key);
        if (!prev || rank > prev.rank) {
          bucket.set(key, { s, rank, hasSameDayConflict, lastChanceHitCount });
        }
      };

      if (evalBoss.id === 'pap' && isCustomSlot && anyScheduleSet) {
        for (let size = targetSize - 1; size >= evalBoss.minSize; size--) {
          addUniqueSubsets(buildTimeCompatibleSubsets(orderedAvail, size, 16, null, minDur));
        }
      }

      for (const sub of subsets) {
        let subTi = null;
        if (isCustomSlot && anyScheduleSet) {
          subTi = getSubTimeInfo(sub, evalBoss);
          if (!subTi.fullMatches || subTi.fullMatches.length === 0) continue;
        }
        const asns = generateAssignmentsForParty(sub, evalBoss.minLevel || 1, evalBoss);
        const cap = asns.length > 720 ? 720 : asns.length;
        for (let i = 0; i < cap; i++) {
          const asn = asns.length > 720 ? asns[Math.floor((i * asns.length) / 720)] : asns[i];
          const s = scoreAssignment(asn, evalBoss);
          if (s) consider(s, subTi);
        }
      }

      const hasCleanFullGuildCandidate = () => Array.from(bucket.values()).some(x =>
        x.s.assignment.length >= 6 &&
        !x.s.assignment.some(a => a.member.isPug) &&
        !x.hasSameDayConflict &&
        (lastChanceMemberIds.size === 0 || x.lastChanceHitCount > 0)
      );

      const hasCleanNow = hasCleanFullGuildCandidate();
      if (baseRules.allowDualBox && (!hasCleanNow || includeAlternateDual)) {
        const maxH = Math.min(5, orderedAvail.length);
        const minH = hasCleanNow && !prioritizeCharacterCoverage ? maxH : 1;
        const dualSubLimit = hasCleanNow ? 12 : 16;
        for (let h = maxH; h >= minH; h--) {
          const dualSubs = (isCustomSlot && anyScheduleSet)
            ? buildTimeCompatibleSubsets(orderedAvail, h, dualSubLimit, evalBoss.id === 'zakum' ? avoidZakumDays : null, minDur)
            : getBoundedCombinations(orderedAvail, h, dualSubLimit);
          const reqDual = evalBoss.id === 'pap' ? null : Math.min(3, 6 - h);
          for (const sub of dualSubs) {
            let subTi = null;
            if (isCustomSlot && anyScheduleSet) {
              subTi = getSubTimeInfo(sub, evalBoss);
              if (!subTi.fullMatches || subTi.fullMatches.length === 0) continue;
            }
            const dualAsns = generateDualBoxAssignmentsForParty(sub, reqDual, evalBoss.minLevel || 1, evalBoss);
            const dCap = dualAsns.length > 480 ? 480 : dualAsns.length;
            for (let i = 0; i < dCap; i++) {
              const asn = dualAsns.length > 480 ? dualAsns[Math.floor((i * dualAsns.length) / 480)] : dualAsns[i];
              const s = scoreAssignment(asn, evalBoss);
              if (s) consider(s, subTi);
            }
          }
          if (!prioritizeCharacterCoverage && !hasCleanNow && hasCleanFullGuildCandidate()) {
            break;
          }
        }
      }

      if (baseRules.allowPug === true && !hasCleanFullGuildCandidate()) {
        const minAutoPug = Math.max(1, 6 - orderedAvail.length);
        const maxAutoPug = evalBoss.id === 'pap' ? 5 : Math.min(5, Math.max(minAutoPug, 4));
        const autoPugList = [];
        for (let p = minAutoPug; p <= maxAutoPug; p++) autoPugList.push(p);
        const pugCountsToTry = (!baseRules.pugCount || baseRules.pugCount === 'auto')
          ? autoPugList
          : [Math.min(5, Math.max(1, Number(baseRules.pugCount) || 1))];
        for (const pCnt of pugCountsToTry) {
          const guildSize = Math.min(orderedAvail.length, 6 - pCnt);
          if (guildSize < 1) continue;
          const pugGuildSubs = (isCustomSlot && anyScheduleSet)
            ? buildTimeCompatibleSubsets(orderedAvail, guildSize, 20, evalBoss.id === 'zakum' ? avoidZakumDays : null, minDur)
            : getBoundedCombinations(orderedAvail, guildSize, 16);
          if (pugGuildSubs.length === 0) continue;
          const pugs = createPugMembers(pCnt, evalBoss.minLevel || 1);
          const beforeCount = bucket.size;
          for (const sub of pugGuildSubs) {
            let subTi = null;
            if (isCustomSlot && anyScheduleSet) {
              subTi = getSubTimeInfo(sub, evalBoss);
              if (!subTi.fullMatches || subTi.fullMatches.length === 0) continue;
            }
            const asns = generateAssignmentsForParty([...sub, ...pugs], evalBoss.minLevel || 1, evalBoss);
            const cap = asns.length > 720 ? 720 : asns.length;
            for (let i = 0; i < cap; i++) {
              const asn = asns.length > 720 ? asns[Math.floor((i * asns.length) / 720)] : asns[i];
              const s = scoreAssignment(asn, evalBoss);
              if (s) consider(s, subTi);
            }
          }
          if ((!baseRules.pugCount || baseRules.pugCount === 'auto') && bucket.size > beforeCount) {
            break;
          }
        }
      }

      const sortedEntries = Array.from(bucket.values()).sort((a, b) => b.rank - a.rank);
      if (prioritizeCharacterCoverage || !includeAlternateDual || sortedEntries.length <= maxCandidates) {
        return sortedEntries.slice(0, maxCandidates).map(x => x.s);
      }
      const dualReserve = Math.min(8, Math.floor(maxCandidates / 4));
      const dualEntries = sortedEntries.filter(x => x.s.isDualBox);
      const nonDualEntries = sortedEntries.filter(x => !x.s.isDualBox);
      const pickedDual = [];
      const seenDualHumans = new Set();
      for (const x of dualEntries) {
        const hKey = x.s.assignment.filter(a => !a.member.isPug).map(a => a.member.baseMemberId || a.member.id).sort().join(',');
        if (!seenDualHumans.has(hKey)) {
          seenDualHumans.add(hKey);
          pickedDual.push(x);
          if (pickedDual.length >= dualReserve) break;
        }
      }
      if (pickedDual.length < dualReserve) {
        for (const x of dualEntries) {
          if (pickedDual.includes(x)) continue;
          pickedDual.push(x);
          if (pickedDual.length >= dualReserve) break;
        }
      }
      const nonDualLimit = Math.max(0, maxCandidates - pickedDual.length);
      return [...nonDualEntries.slice(0, nonDualLimit), ...pickedDual].map(x => x.s);
    }, overrides);
  };

  if (boss.isExpedition12) {
    const p1List = evalSinglePool(boss, false);
    const p1Pool = p1List.length > 0 ? p1List : evalSinglePool({ ...boss, id: '_relaxed_ht', minSize: 1 }, true);
    if (p1Pool.length === 0) return [];
    const results = [];
    for (const bestP1 of p1Pool.slice(0, 2)) {
      const used1Ids = new Set(bestP1.assignment.map(a => a.member.baseMemberId || a.member.id));
      const remMembers = availMembers.filter(m => !used1Ids.has(m.id));
      if (remMembers.length === 0) {
        results.push({ parties: [bestP1], isStrict: false });
        continue;
      }
      const evalSecond = (evalBoss, relaxRules) => {
        const overrides = relaxRules
          ? { ...baseRules, requireBishop: false, requireMage: false, requireSE: false, requireHB: false, requireBucc: false, requireShad: false, requireNL: false }
          : baseRules;
        return withBossRuleState(evalBoss, () => {
          const target2 = Math.min(6, remMembers.length);
          const subs2 = (isCustomSlot && anyScheduleSet)
            ? buildTimeCompatibleSubsets(remMembers, target2, 20, null, evalBoss.minDurationMin || 60)
            : getBoundedCombinations(remMembers, target2, 20);
          let best2 = null;
          let bestRank2 = -Infinity;
          for (const sub2 of subs2) {
            const asns2 = generateAssignmentsForParty(sub2, evalBoss.minLevel || 1, evalBoss);
            const cap2 = asns2.length > 200 ? 200 : asns2.length;
            for (let i = 0; i < cap2; i++) {
              const asn2 = asns2.length > 200 ? asns2[Math.floor((i * asns2.length) / 200)] : asns2[i];
              const s2 = scoreAssignment(asn2, evalBoss, { isSplitSubParty: true });
              if (!s2) continue;
              if (isCustomSlot && anyScheduleSet) {
                const ti2 = findCommonTimeSlotsForAssignment([...bestP1.assignment, ...s2.assignment], null, null, { minDurationMin: evalBoss.minDurationMin || 60, idealDurationMin: evalBoss.idealDurationMin || 60 });
                if (!ti2.primary) continue;
              }
              let unplayedHit2 = 0;
              let lastChanceHit2 = 0;
              const seen2 = new Set();
              s2.assignment.forEach(a => {
                if (!a.member.isPug) {
                  const mid = a.member.baseMemberId || a.member.id;
                  if (!seen2.has(mid)) {
                    seen2.add(mid);
                    if (unplayedMemberIds.has(mid)) unplayedHit2++;
                    if (lastChanceMemberIds.has(mid)) lastChanceHit2++;
                  }
                }
              });
              const unplayedBoost2 = lastChanceHit2 * 240 + unplayedHit2 * 120;
              const rank2 = s2.score + s2.assignment.length * 25 + unplayedBoost2 - computeFutureScarcityPenalty(s2.assignment, futureDemand);
              if (rank2 > bestRank2) {
                bestRank2 = rank2;
                best2 = s2;
              }
            }
          }
          return best2;
        }, overrides);
      };
      const bestP2 = evalSecond(boss, false) || evalSecond({ ...boss, id: '_relaxed_ht', minSize: 1 }, true);
      const parties = bestP2 ? [bestP1, bestP2] : [bestP1];
      const missCheck = analyzeMissingForMultiBoss(parties, boss, baseRules);
      results.push({ parties, isStrict: missCheck.isComplete });
    }
    return results;
  }

  const strictList = evalSinglePool(boss, false);
  if (strictList.length > 0) {
    return strictList.map(s => ({ parties: [s], isStrict: true }));
  }

  const relaxedBoss = boss.id === 'pap' ? boss : { ...boss, minSize: 1 };
  const relaxedList = evalSinglePool(relaxedBoss, true);
  return relaxedList.map(s => ({ parties: [s], isStrict: false }));
}

function buildMultiBossPlanSig(scheduled) {
  return (scheduled || []).map(entry => {
    const partySigs = (entry.parties || []).map(p =>
      (p.assignment || [])
        .map(a => a.member.isPug ? `pug:${a.classId}` : `${a.member.baseMemberId || a.member.id}:${a.classId}`)
        .sort()
        .join(',')
    );
    return `${entry.boss?.id || ''}:${partySigs.join('+')}`;
  }).join('||');
}

function buildMultiBossDiversityKey(scheduled) {
  const list = scheduled || [];
  const pugSig = list.map(entry =>
    (entry.parties || []).flatMap(p =>
      (p.assignment || []).filter(a => a.member.isPug).map(a => a.classId)
    ).sort().join(',')
  ).join('|');
  const dualSig = list.map(entry =>
    (entry.parties || []).flatMap(p =>
      (p.assignment || []).filter(a => a.isDualPrimary).map(a => a.member.baseMemberId || a.member.id)
    ).sort().join(',')
  ).join('|');
  const headEntries = list.length >= 2 ? list.slice(0, list.length - 1) : list;
  const headSig = headEntries.map(entry =>
    (entry.parties || []).map(p =>
      (p.assignment || [])
        .map(a => a.member.isPug ? `pug:${a.classId}` : `${a.member.baseMemberId || a.member.id}:${a.classId}`)
        .sort()
        .join(',')
    ).join('+')
  ).join('||');
  return `${pugSig}::${dualSig}::${headSig}`;
}

function doTimeSlotsOverlap(a, b, turnaroundMinutes = 0) {
  if (!a?.dayId || !b?.dayId) return false;
  if (typeof a.startMin === 'number' && typeof a.endMin === 'number' && typeof b.startMin === 'number' && typeof b.endMin === 'number') {
    // The raid week starts on Tuesday, with overnight times stored past minute 1440.
    const weekOffset = dayId => ((DAYS.findIndex(day => day.id === dayId) + 6) % 7) * 1440;
    const aOffset = weekOffset(a.dayId);
    const bOffset = weekOffset(b.dayId);
    return aOffset + a.startMin < bOffset + b.endMin + turnaroundMinutes &&
      bOffset + b.startMin < aOffset + a.endMin + turnaroundMinutes;
  }
  return a.dayId === b.dayId;
}

function buildRankedCandidateSlotsForBoss(allAsn, boss, fixedSlotKey = 'custom', limitPerDay = 3, allowSplitWindows = false) {
  const minDur = boss?.minDurationMin || 60;
  const idealDur = boss?.idealDurationMin || minDur;
  const prefDaySet = getPreferredDaySet();

  if (fixedSlotKey && fixedSlotKey !== 'custom') {
    const parsed = parseSlotKey(fixedSlotKey);
    if (!parsed) return { autoTimeInfo: null, candidateSlots: [] };
    const duration = parsed.endMin - parsed.startMin;
    return {
      autoTimeInfo: null,
      candidateSlots: [{
        key: fixedSlotKey,
        dayId: parsed.dayId,
        startMin: parsed.startMin,
        endMin: parsed.endMin,
        duration,
        label: getSlotLabelForKey(fixedSlotKey),
        isShort: duration < minDur,
        isPref: prefDaySet.has(parsed.dayId)
      }]
    };
  }

  const autoTimeInfo = findCommonTimeSlotsForAssignment(allAsn, null, null, { minDurationMin: minDur, idealDurationMin: idealDur });
  const fullMatches = autoTimeInfo.fullMatches || [];
  if (fullMatches.length === 0) {
    return { autoTimeInfo, candidateSlots: [] };
  }

  const sorted = [...fullMatches].sort((a, b) => {
    const aQual = a.duration >= minDur ? 1 : 0;
    const bQual = b.duration >= minDur ? 1 : 0;
    if (aQual !== bQual) return bQual - aQual;
    const aPref = prefDaySet.has(a.dayId) ? 1 : 0;
    const bPref = prefDaySet.has(b.dayId) ? 1 : 0;
    if (aPref !== bPref) return bPref - aPref;
    const aIdeal = a.duration >= idealDur ? 1 : 0;
    const bIdeal = b.duration >= idealDur ? 1 : 0;
    if (aIdeal !== bIdeal) return bIdeal - aIdeal;
    if (b.duration !== a.duration) return b.duration - a.duration;
    return a.startMin - b.startMin;
  });

  const perDayCount = new Map();
  const candidateSlots = [];
  for (const m of sorted) {
    const cnt = perDayCount.get(m.dayId) || 0;
    if (cnt >= limitPerDay) continue;
    perDayCount.set(m.dayId, cnt + 1);
    candidateSlots.push({
      ...m,
      isShort: m.duration < minDur,
      isPref: prefDaySet.has(m.dayId)
    });
  }
  if (allowSplitWindows) {
    const keys = new Set(candidateSlots.map(slot => slot.key));
    // Keep the full window first, then try shorter starts and finishes within it.
    for (const slot of [...candidateSlots]) {
      if (slot.duration <= idealDur) continue;
      const shorterWindows = [
        [slot.startMin, slot.startMin + idealDur],
        [slot.endMin - idealDur, slot.endMin]
      ];
      for (const [startMin, endMin] of shorterWindows) {
        const key = `${slot.dayId}_r${startMin}_${endMin}`;
        if (keys.has(key)) continue;
        keys.add(key);
        candidateSlots.push({
          ...slot, key, startMin, endMin, duration: endMin - startMin,
          label: getSlotLabelForKey(key), isShort: false
        });
      }
    }
  }
  return { autoTimeInfo, candidateSlots };
}

function finalizeMultiBossPlan(rawScheduled, allowSplitWindows = false) {
  const scheduled = (rawScheduled || []).map(entry => ({ ...entry }));
  const runEntries = [];
  const entryMeta = [];

  scheduled.forEach(entry => {
    const allAsn = (entry.parties || []).flatMap(p => p.assignment || []);
    const humanIds = [...new Set(
      allAsn
        .filter(a => a && a.member && !a.member.isPug)
        .map(a => a.member.baseMemberId || a.member.id)
    )];

    if (entry.slotKey !== 'custom') {
      const { candidateSlots } = buildRankedCandidateSlotsForBoss(allAsn, entry.boss, entry.slotKey, 1);
      runEntries.push({
        isFixed: true,
        bossId: entry.boss?.id,
        memberIds: humanIds,
        candidateSlots
      });
      entryMeta.push({ entry, allAsn, autoTimeInfo: null, isAuto: false, candidateSlots });
    } else if (entry.parties && entry.parties.length > 0) {
      const { autoTimeInfo, candidateSlots } = buildRankedCandidateSlotsForBoss(allAsn, entry.boss, 'custom', 4, allowSplitWindows);
      entry.autoTimeInfo = autoTimeInfo;
      entry.isAutoScheduledTime = true;
      runEntries.push({
        isFixed: false,
        bossId: entry.boss?.id,
        memberIds: humanIds,
        candidateSlots
      });
      entryMeta.push({ entry, allAsn, autoTimeInfo, isAuto: true, candidateSlots });
    } else {
      runEntries.push({
        isFixed: false,
        bossId: entry.boss?.id,
        memberIds: [],
        candidateSlots: []
      });
      entryMeta.push({ entry, allAsn, autoTimeInfo: null, isAuto: false, candidateSlots: [] });
    }
  });

  const dayEval = evaluateMultiRunDayConflicts(runEntries, 512, allowSplitWindows ? 15 : 0);
  const chosenSlots = dayEval.chosenSlots || [];

  entryMeta.forEach((meta, idx) => {
    const { entry, autoTimeInfo, isAuto } = meta;
    const chosen = chosenSlots[idx] || null;
    if (isAuto) {
      if (chosen) {
        entry.resolvedSlotKey = chosen.key;
        entry.slotLabel = chosen.label;
        entry.shortDurationWarning = Boolean(chosen.isShort);
        autoTimeInfo.primary = chosen;
        autoTimeInfo.primarySlotKey = chosen.key;
        autoTimeInfo.primaryLabel = chosen.label;
        autoTimeInfo.shortDurationWarning = Boolean(chosen.isShort);
      } else {
        entry.noCommonTime = true;
        entry.isComplete = false;
        entry.resolvedSlotKey = 'custom';
        entry.slotLabel = autoTimeInfo ? autoTimeInfo.primaryLabel : entry.slotLabel;
      }
    } else {
      entry.resolvedSlotKey = entry.slotKey;
    }
    entry.timeOverlapConflict = false;
    entry.timeOverlapMembers = [];
    entry.sameDayMemberConflict = false;
    entry.sameDayZakumConflict = false;
  });

  // Compute exact pairwise time overlap, same-day member conflict, and same-day zakum conflict
  const resolvedSlots = entryMeta.map((meta, idx) => {
    const slot = chosenSlots[idx] || parseSlotKey(meta.entry.resolvedSlotKey || meta.entry.slotKey);
    const allAsn = meta.allAsn;
    const humanById = new Map();
    allAsn.forEach(a => {
      if (a && a.member && !a.member.isPug) {
        const mid = a.member.baseMemberId || a.member.id;
        if (!humanById.has(mid)) humanById.set(mid, a.member.name);
      }
    });
    return { entry: meta.entry, slot, humanById };
  });

  for (let i = 0; i < resolvedSlots.length; i++) {
    for (let j = i + 1; j < resolvedSlots.length; j++) {
      const a = resolvedSlots[i];
      const b = resolvedSlots[j];
      if (!a.slot || !b.slot) continue;
      const sameDay = a.slot.dayId === b.slot.dayId;
      const overlaps = doTimeSlotsOverlap(a.slot, b.slot);
      if (!sameDay && !overlaps) continue;

      if (sameDay && a.entry.boss?.id === 'zakum' && b.entry.boss?.id === 'zakum') {
        a.entry.sameDayZakumConflict = true;
        b.entry.sameDayZakumConflict = true;
      }

      const sharedNames = [];
      a.humanById.forEach((name, mid) => {
        if (b.humanById.has(mid)) sharedNames.push(name);
      });
      if (sharedNames.length > 0) {
        a.entry.sameDayMemberConflict ||= sameDay;
        b.entry.sameDayMemberConflict ||= sameDay;
        if (overlaps) {
          a.entry.timeOverlapConflict = true;
          b.entry.timeOverlapConflict = true;
          sharedNames.forEach(name => {
            if (!a.entry.timeOverlapMembers.includes(name)) a.entry.timeOverlapMembers.push(name);
            if (!b.entry.timeOverlapMembers.includes(name)) b.entry.timeOverlapMembers.push(name);
          });
        }
      }
    }
  }

  return scheduled;
}

function evaluateMultiRunDayConflicts(runEntries, maxNodes = 512, turnaroundMinutes = 0) {
  const entries = (runEntries || []).filter(Boolean);
  if (entries.length === 0) {
    return { timeOverlapCount: 0, sameDayConflictCount: 0, memberScheduledDays: new Map(), chosenSlots: [] };
  }

  const ordered = entries
    .map((e, idx) => {
      const slots = (e.candidateSlots && e.candidateSlots.length > 0)
        ? e.candidateSlots
        : (e.candidateDayIds || []).map(dayId => ({ dayId, isShort: false, isPref: true }));
      return { ...e, slots, origIdx: idx };
    })
    .sort((a, b) => {
      const af = a.isFixed ? 0 : 1;
      const bf = b.isFixed ? 0 : 1;
      if (af !== bf) return af - bf;
      return (a.slots.length - b.slots.length) || (a.origIdx - b.origIdx);
    });

  const memberSlotsMap = new Map();
  const zakumDayCounts = new Map();
  const chosenSlotsOrdered = new Array(ordered.length).fill(null);
  let best = {
    overlaps: Infinity,
    zakumConflicts: Infinity,
    conflicts: Infinity,
    shortDurCount: Infinity,
    nonPrefCount: Infinity,
    prefPenalty: Infinity,
    chosenSlots: null
  };
  let nodes = 0;

  const isBetter = (o, z, c, s, np, p) => {
    if (o !== best.overlaps) return o < best.overlaps;
    if (z !== best.zakumConflicts) return z < best.zakumConflicts;
    if (c !== best.conflicts) return c < best.conflicts;
    if (s !== best.shortDurCount) return s < best.shortDurCount;
    if (np !== best.nonPrefCount) return np < best.nonPrefCount;
    return p < best.prefPenalty;
  };

  const dfs = (depth, overlaps, zakumConflicts, conflicts, shortDurCount, nonPrefCount, prefPenalty) => {
    if (best.chosenSlots && nodes >= maxNodes) return;
    if (!isBetter(overlaps, zakumConflicts, conflicts, shortDurCount, nonPrefCount, prefPenalty)) return;

    if (depth === ordered.length) {
      best = {
        overlaps,
        zakumConflicts,
        conflicts,
        shortDurCount,
        nonPrefCount,
        prefPenalty,
        chosenSlots: [...chosenSlotsOrdered]
      };
      return;
    }

    nodes++;
    const entry = ordered[depth];
    const slotOpts = entry.slots;
    if (slotOpts.length === 0) {
      chosenSlotsOrdered[depth] = null;
      dfs(depth + 1, overlaps, zakumConflicts, conflicts, shortDurCount, nonPrefCount, prefPenalty);
      return;
    }

    for (let i = 0; i < slotOpts.length; i++) {
      const slot = slotOpts[i];
      const dayId = slot.dayId;
      let hasOverlap = 0;
      let hasMemberConflict = 0;

      for (const mid of entry.memberIds) {
        const list = memberSlotsMap.get(mid);
        if (!list || list.length === 0) continue;
        for (const prevSlot of list) {
          if (prevSlot.dayId === dayId) hasMemberConflict = 1;
          if (doTimeSlotsOverlap(prevSlot, slot, turnaroundMinutes)) {
            hasOverlap = 1;
            break;
          }
        }
        if (hasOverlap) break;
      }

      const hasZakConflict = (entry.bossId === 'zakum' && (zakumDayCounts.get(dayId) || 0) > 0) ? 1 : 0;
      const addShort = slot.isShort ? 1 : 0;
      const addNonPref = slot.isPref === false ? 1 : 0;

      const nextO = overlaps + hasOverlap;
      const nextZ = zakumConflicts + hasZakConflict;
      const nextC = conflicts + hasMemberConflict;
      const nextS = shortDurCount + addShort;
      const nextNP = nonPrefCount + addNonPref;
      const nextP = prefPenalty + i;

      if (!isBetter(nextO, nextZ, nextC, nextS, nextNP, nextP)) continue;

      for (const mid of entry.memberIds) {
        let list = memberSlotsMap.get(mid);
        if (!list) {
          list = [];
          memberSlotsMap.set(mid, list);
        }
        list.push(slot);
      }
      if (entry.bossId === 'zakum') {
        zakumDayCounts.set(dayId, (zakumDayCounts.get(dayId) || 0) + 1);
      }
      chosenSlotsOrdered[depth] = slot;

      dfs(depth + 1, nextO, nextZ, nextC, nextS, nextNP, nextP);

      chosenSlotsOrdered[depth] = null;
      for (const mid of entry.memberIds) {
        const list = memberSlotsMap.get(mid);
        list.pop();
        if (list.length === 0) memberSlotsMap.delete(mid);
      }
      if (entry.bossId === 'zakum') {
        const zCnt = (zakumDayCounts.get(dayId) || 1) - 1;
        if (zCnt <= 0) zakumDayCounts.delete(dayId);
        else zakumDayCounts.set(dayId, zCnt);
      }

      if (
        best.overlaps === 0 &&
        best.zakumConflicts === 0 &&
        best.conflicts === 0 &&
        best.shortDurCount === 0 &&
        best.nonPrefCount === 0 &&
        best.prefPenalty === 0
      ) {
        break;
      }
    }
  };

  dfs(0, 0, 0, 0, 0, 0, 0);

  const memberScheduledDays = new Map();
  const chosenSlots = new Array(entries.length).fill(null);
  if (best.chosenSlots) {
    for (let i = 0; i < ordered.length; i++) {
      const slot = best.chosenSlots[i];
      chosenSlots[ordered[i].origIdx] = slot;
      if (!slot || !slot.dayId) continue;
      for (const mid of ordered[i].memberIds) {
        if (!memberScheduledDays.has(mid)) memberScheduledDays.set(mid, new Set());
        memberScheduledDays.get(mid).add(slot.dayId);
      }
    }
  }

  return {
    timeOverlapCount: best.overlaps === Infinity ? 0 : best.overlaps,
    sameDayConflictCount: best.conflicts === Infinity ? 0 : best.conflicts,
    memberScheduledDays,
    chosenSlots
  };
}

function getUnfilledMultiBossQueue() {
  const pending = [...(state.multiBossQueue || [])];
  const unmatchedLocks = getLockedUsage().activeLineups.filter(lineup => {
    const exactIndex = pending.findIndex(job => job.bossId === lineup.bossId && job.slotKey === lineup.slotKey);
    if (exactIndex === -1) return true;
    pending.splice(exactIndex, 1);
    return false;
  });
  unmatchedLocks.forEach(lineup => {
    const autoIndex = pending.findIndex(job => job.bossId === lineup.bossId && job.slotKey === 'custom');
    const index = autoIndex === -1 ? pending.findIndex(job => job.bossId === lineup.bossId) : autoIndex;
    if (index !== -1) pending.splice(index, 1);
  });
  return pending;
}

function fillMultiBossAutoRecruitment(entry, rules) {
  const { boss, parties, missingSeats } = entry;
  if (boss.isExpedition12 || entry.noCommonTime || parties.length !== 1 || missingSeats < 1) return;
  if (rules.allowPug !== true || (rules.pugCount || 'auto') !== 'auto') return;

  const assignment = parties[0].assignment;
  const existingGuests = assignment.filter(item => item.member.isPug).length;
  const filledParty = withBossRuleState(boss, () => {
    const guests = createPugMembers(existingGuests + missingSeats, boss.minLevel).slice(existingGuests);
    const options = pickSmartPugClassesForParty(assignment, guests, boss);
    let best = null;
    for (const classes of options) {
      const recruitment = guests.map((member, idx) => {
        const classId = classes[idx];
        return { member, classId, classObj: CLASS_MAP[classId], level: getClassLevel(member, classId) };
      });
      const scored = scoreAssignment([...assignment, ...recruitment], boss);
      if (scored && (!best || scored.score > best.score)) best = scored;
    }
    return best;
  }, rules);

  if (filledParty) {
    entry.parties = [filledParty];
    Object.assign(entry, analyzeMissingForMultiBoss(entry.parties, boss, rules));
  }
}

function balancePapulatusLineups(scheduled, queue) {
  const bishopPenalty = getPapulatusBishopPenalty(scheduled);
  const runs = scheduled.map((entry, index) => ({
    entry,
    job: queue[index],
    rules: queue[index].rules || createDefaultRulesForBoss(entry.boss),
    guild: (entry.parties[0]?.assignment || []).filter(item => !item.member.isPug)
  })).filter(({ entry, rules }) =>
    entry.boss.id === 'pap' && parseSlotKey(entry.resolvedSlotKey) &&
    entry.parties.length === 1 && (rules.pugCount || 'auto') === 'auto'
  );

  for (const recipient of runs) {
    for (const donor of runs) {
      if (donor.guild.length - recipient.guild.length < 2 || recipient.guild.length < recipient.entry.boss.minSize) continue;
      const members = getSlotAvailableMembersForBoss(
        recipient.job.slotKey, recipient.entry.boss, null, recipient.job.customMemberIds, recipient.job
      );
      for (const item of donor.guild) {
        if (item.isDualPrimary || item.isDualSecondary || item.member.priorityAttend) continue;
        if (recipient.guild.some(a => (a.member.baseMemberId || a.member.id) === item.member.id)) continue;
        const member = members.find(candidate => candidate.id === item.member.id);
        if (!member?.classes.includes(item.classId) || (member.lockedClass && member.lockedClass !== item.classId)) continue;

        const changes = [
          [donor, donor.guild.filter(a => a !== item)],
          [recipient, [...recipient.guild, { ...item, member }]]
        ];
        const revised = changes.map(([run, assignment]) => {
          const { boss } = run.entry;
          const party = withBossRuleState(boss, () => scoreAssignment(assignment, boss), run.rules);
          if (!party) return null;
          const missing = analyzeMissingForMultiBoss([party], boss, run.rules);
          if (missing.missingRoles.length > 0) return null;
          return { ...run.entry, parties: [party], ...missing };
        });
        if (revised.some(entry => !entry)) continue;

        const plan = finalizeMultiBossPlan(scheduled.map(entry =>
          entry === donor.entry ? revised[0] : entry === recipient.entry ? revised[1] : entry
        ), true);
        if (plan.every(entry => !entry.timeOverlapConflict && !entry.noCommonTime) &&
            getPapulatusBishopPenalty(plan) <= bishopPenalty) return plan;
      }
    }
  }
  return scheduled;
}

function countZakumMainCharactersSharedWithPapulatus(scheduled) {
  const papulatusMembers = new Set(scheduled.filter(run => run.boss.id === 'pap')
    .flatMap(run => run.parties.flatMap(party => party.assignment))
    .filter(item => !item.member.isPug && item.classId !== item.member.mainClass)
    .map(item => item.member.baseMemberId || item.member.id));
  const zakumMainMembers = new Set(scheduled.filter(run => run.boss.id === 'zakum')
    .flatMap(run => run.parties.flatMap(party => party.assignment))
    .filter(item => !item.member.isPug && item.classId === item.member.mainClass)
    .map(item => item.member.baseMemberId || item.member.id)
    .filter(id => papulatusMembers.has(id)));
  return zakumMainMembers.size;
}

function swapPapulatusAndZakumCharacters(scheduled, queue) {
  const swapRuns = scheduled.map((entry, index) => ({ entry, job: queue[index] }))
    .filter(({ entry }) =>
      ['pap', 'zakum'].includes(entry.boss.id) && entry.isComplete &&
      !entry.noCommonTime && !entry.timeOverlapConflict && entry.parties.length === 1
    );
  const papRuns = swapRuns.filter(({ entry }) => entry.boss.id === 'pap');
  const zakumRuns = swapRuns.filter(({ entry }) => entry.boss.id === 'zakum');

  function replaceCharacter(run, item, classId, level) {
    const { boss, parties } = run.entry;
    const rules = run.job.rules || createDefaultRulesForBoss(boss);
    const member = state.members.find(candidate => candidate.id === item.member.id);
    if (!member?.classes.includes(classId)) return null;
    const pref = getJobMemberPref(run.job, member);
    if (pref.lockedClass || pref.manualPref) return null;
    if (!isClassAllowedForMember({ ...member, ...pref }, classId, boss)) return null;

    const assignment = parties[0].assignment.map(current => current === item
      ? { ...item, classId, classObj: CLASS_MAP[classId], level }
      : current);
    const party = withBossRuleState(boss, () => scoreAssignment(assignment, boss), rules);
    if (!party) return null;
    const missing = analyzeMissingForMultiBoss([party], boss, rules);
    if (!missing.isComplete || (missing.mw20Missing && !run.entry.mw20Missing)) return null;
    return { parties: [party], ...missing };
  }

  for (const zakum of zakumRuns) {
    for (const pap of papRuns) {
      for (const zakumItem of zakum.entry.parties[0].assignment) {
        if (zakumItem.member.isPug || zakumItem.isDualPrimary || zakumItem.isDualSecondary) continue;
        const papItem = pap.entry.parties[0].assignment.find(item =>
          item.member.id === zakumItem.member.id && !item.isDualPrimary && !item.isDualSecondary
        );
        if (!papItem || papItem.level <= zakumItem.level) continue;

        const nextZakum = replaceCharacter(zakum, zakumItem, papItem.classId, papItem.level);
        if (!nextZakum || nextZakum.parties[0].score <= zakum.entry.parties[0].score) continue;
        const nextPap = replaceCharacter(pap, papItem, zakumItem.classId, zakumItem.level);
        if (!nextPap) continue;
        Object.assign(zakum.entry, nextZakum);
        Object.assign(pap.entry, nextPap);
      }
    }
  }
}

function computeMultiBossPlans(maxPlans = 16, queue = getUnfilledMultiBossQueue(), {
  prioritizeCharacterCoverage = true
} = {}) {
  const plans = searchMultiBossPlans(maxPlans, queue, prioritizeCharacterCoverage);
  const firstPlan = plans[0];
  const papIndex = queue.findIndex(job => job.bossId === 'pap');
  const zakumIndex = queue.findIndex(job => job.bossId === 'zakum');
  if (!prioritizeCharacterCoverage || !firstPlan || firstPlan.pugCount === 0 ||
      queue.length > 4 || new Set(queue.map(job => job.bossId)).size !== queue.length ||
      papIndex === -1 || zakumIndex === -1 || papIndex === queue.length - 1) return plans;

  // Save flexible Papulatus seats for the guild characters left after filling the other bosses.
  const papLast = queue.filter((_, index) => index !== papIndex);
  papLast.push(queue[papIndex]);
  const alternatives = searchMultiBossPlans(maxPlans, papLast, prioritizeCharacterCoverage);
  const alternative = alternatives[0];
  if (!alternative || alternative.pugCount >= firstPlan.pugCount ||
      alternative.fullCount < firstPlan.fullCount ||
      alternative.timeOverlapCount > firstPlan.timeOverlapCount ||
      alternative.usedGuildCharacterCount < firstPlan.usedGuildCharacterCount ||
      alternative.usedHumanCount < firstPlan.usedHumanCount) return plans;

  const bossOrder = new Map(queue.map((job, index) => [job.bossId, index]));
  for (const plan of alternatives) {
    plan.scheduled.sort((a, b) => bossOrder.get(a.boss.id) - bossOrder.get(b.boss.id));
  }
  return alternatives;
}

function searchMultiBossPlans(maxPlans, queue, prioritizeCharacterCoverage) {
  if (queue.length === 0) return [];
  const prioritizeGuildPlayers = queue.some(job => GUILD_PLAYER_TARGETS[job.bossId]);
  const preferGuildKrexelMagePairs = queue.filter(job => job.bossId === 'krexel').length >= 2;

  const anyScheduleSet = state.members.some(m => DAYS.some(d => getMemberDayRanges(m, d.id).length > 0));
  const fixedZakumDaysPre = new Set();
  queue.forEach(j => {
    if (j.bossId === 'zakum' && j.slotKey && j.slotKey !== 'custom') {
      const parsed = parseSlotKey(j.slotKey);
      if (parsed && parsed.dayId) fixedZakumDaysPre.add(parsed.dayId);
    }
  });

  const beamWidth = queue.length <= 4 ? (prioritizeCharacterCoverage ? 48 : 20) : 10;
  const candPerStep = queue.length <= 4 ? (prioritizeCharacterCoverage ? 16 : 8) : 5;
  let beam = [{
    scheduled: [],
    allParties: [],
    mw20NeedParties: [],
    usedCharPairs: new Map(),
    attendedAll: new Set(),
    attendedByBoss: {},
    memberScheduledDays: new Map(),
    runDayOptions: [],
    timeOverlapCount: 0,
    sameDayConflictCount: 0,
    priorityCoveredCount: 0,
    guildPlayerShortfall: 0,
    guildSeatShortfall: 0,
    guildKrexelMagePairs: 0,
    zakumAutoEntries: [],
    nonZakTimeBonus: 0,
    tierQualityScore: 0,
    priorityScore: 0,
    rawScoreSum: 0,
    totalRank: 0
  }];

  for (let idx = 0; idx < queue.length; idx++) {
    const job = queue[idx];
    const boss = BOSSES.find(b => b.id === job.bossId);
    if (!boss) continue;
    const jobRules = job.rules || createDefaultRulesForBoss(boss);
    const hasMoreSameBoss = queue.slice(idx + 1).some(j => j.bossId === job.bossId);
    const remainingGuildJobs = queue.slice(idx + 1).filter(j => GUILD_PLAYER_TARGETS[j.bossId]);
    const futureShortfallCache = new Map();

    const priorityWeight = queue.length - idx;
    const nextBeamMap = new Map();
    const stepBaseCache = new Map();
    const slotBuildCache = new Map();
    const getCachedCandidateSlots = (candAllAsn, humanMemberIds) => {
      const sKey = `${job.slotKey}:${humanMemberIds.slice().sort().join(',')}`;
      if (!slotBuildCache.has(sKey)) {
        const limitPerDay = job.slotKey === 'custom' ? 2 : 1;
        slotBuildCache.set(sKey, buildRankedCandidateSlotsForBoss(candAllAsn, boss, job.slotKey, limitPerDay, prioritizeCharacterCoverage));
      }
      return slotBuildCache.get(sKey);
    };

    for (const st of beam) {
      const availMembers = getSlotAvailableMembersForBoss(job.slotKey, boss, st.usedCharPairs, job.customMemberIds, job);
      const futureDemand = buildMultiBossScarcityMap(queue.slice(idx + 1), st.usedCharPairs);
      const pendingPriorityIds = new Set(availMembers.filter(m => m.priorityAttend).map(m => m.id));
      const futureEligibleIds = new Set();
      for (const fj of queue.slice(idx + 1)) {
        const fb = BOSSES.find(b => b.id === fj.bossId);
        if (!fb) continue;
        getSlotAvailableMembersForBoss(fj.slotKey, fb, st.usedCharPairs, fj.customMemberIds, fj).forEach(fm => {
          futureEligibleIds.add(fm.id);
        });
      }
      const unplayedMemberIds = new Set(availMembers.filter(m => !st.attendedAll.has(m.id)).map(m => m.id));
      const lastChanceMemberIds = new Set([...unplayedMemberIds].filter(id => !futureEligibleIds.has(id)));

      let stUsedZakumDays = new Set(fixedZakumDaysPre);
      if (anyScheduleSet && job.slotKey === 'custom' && boss.id === 'zakum' && st.zakumAutoEntries.length > 0) {
        const preAssigned = assignDistinctZakumAutoTimes(st.zakumAutoEntries, fixedZakumDaysPre);
        preAssigned.forEach(res => {
          if (res && res.chosen && res.chosen.dayId) {
            stUsedZakumDays.add(res.chosen.dayId);
          }
        });
      }

      const bossUsedSig = serializeUsedCharMap(st.usedCharPairs);
      const zakAvoidSig = [...stUsedZakumDays].sort().join(',');
      const baseCacheKey = `${bossUsedSig}::${zakAvoidSig}`;
      if (!stepBaseCache.has(baseCacheKey)) {
        const pool = pickCandidatesForMultiBoss(
          availMembers,
          boss,
          futureDemand,
          Math.max(candPerStep * 4, 32),
          jobRules,
          {
            pendingPriorityIds,
            unplayedMemberIds: new Set(),
            lastChanceMemberIds: new Set(),
            memberScheduledDays: null,
            hasMoreSameBoss,
            isCustomSlot: job.slotKey === 'custom',
            avoidZakumDays: stUsedZakumDays,
            anyScheduleSet,
            includeAlternateDual: prioritizeCharacterCoverage || (idx > 0 && job.slotKey === 'custom' && anyScheduleSet),
            prioritizeCharacterCoverage,
            preferGuildKrexelMagePairs
          }
        );
        stepBaseCache.set(baseCacheKey, pool);
      }
      const basePool = stepBaseCache.get(baseCacheKey);
      let candidates;
      if (basePool.length <= candPerStep) {
        candidates = basePool;
      } else {
        const ranked = basePool
          .map((cand, origOrder) => {
            const allAsn = cand.parties.flatMap(p => p.assignment || []);
            const humanIds = [...new Set(
              allAsn.filter(a => !a.member.isPug).map(a => a.member.baseMemberId || a.member.id)
            )];
            let bonus = 0;
            for (const mid of humanIds) {
              if (lastChanceMemberIds.has(mid)) bonus += 240;
              else if (unplayedMemberIds.has(mid)) bonus += 120;
            }
            if (anyScheduleSet && st.memberScheduledDays && st.memberScheduledDays.size > 0 && cand.parties.length > 0) {
              const built = getCachedCandidateSlots(allAsn, humanIds);
              if (built.candidateSlots.length > 0) {
                const blockedDays = new Set(boss.id === 'zakum' ? stUsedZakumDays : []);
                for (const mid of humanIds) {
                  const dSet = st.memberScheduledDays.get(mid);
                  if (dSet) dSet.forEach(d => blockedDays.add(d));
                }
                const hasCleanSlot = built.candidateSlots.some(sl => !blockedDays.has(sl.dayId));
                if (!hasCleanSlot) bonus -= 500;
              }
            }
            return { cand, humanKey: humanIds.sort().join(','), adjRank: bonus - origOrder * 5 };
          })
          .sort((a, b) => b.adjRank - a.adjRank);
        const selected = new Set();
        if (boss.id === 'pap' && hasMoreSameBoss) {
          const guildLineups = new Set();
          for (const option of ranked) {
            if (guildLineups.has(option.humanKey)) continue;
            guildLineups.add(option.humanKey);
            selected.add(option);
            if (selected.size >= Math.ceil(candPerStep / 2)) break;
          }
        }
        for (const option of ranked) {
          if (selected.size >= candPerStep) break;
          selected.add(option);
        }
        candidates = [...selected].map(option => option.cand);
      }
      const stepOptions = candidates.length > 0 ? candidates : [{ parties: [], isStrict: false }];

      for (const cand of stepOptions) {
        const nextUsed = cloneUsedCharMap(st.usedCharPairs);
        const nextAttendedAll = new Set(st.attendedAll);
        const nextAttendedByBoss = {};
        Object.keys(st.attendedByBoss).forEach(bid => {
          nextAttendedByBoss[bid] = new Set(st.attendedByBoss[bid]);
        });
        if (!nextAttendedByBoss[job.bossId]) nextAttendedByBoss[job.bossId] = new Set();
        const nextMemberScheduledDays = new Map();
        st.memberScheduledDays.forEach((dSet, mid) => {
          nextMemberScheduledDays.set(mid, new Set(dSet));
        });

        let candRawScore = 0;
        const candAllAsn = [];
        cand.parties.forEach(p => {
          candRawScore += p.score;
          p.assignment.forEach(item => {
            candAllAsn.push(item);
            if (!item.member.isPug) {
              const mid = item.member.baseMemberId || item.member.id;
              incrementUsedChar(nextUsed, mid, item.classId);
              nextAttendedAll.add(mid);
              nextAttendedByBoss[job.bossId].add(mid);
            }
          });
        });

        const candConflictDays = new Set();
        candAllAsn.forEach(item => {
          if (!item.member.isPug) {
            const mid = item.member.baseMemberId || item.member.id;
            const dSet = nextMemberScheduledDays.get(mid);
            if (dSet) dSet.forEach(d => candConflictDays.add(d));
          }
        });

        const stepPriHitIds = new Set();
        candAllAsn.forEach(item => {
          if (!item.member.isPug) {
            const mid = item.member.baseMemberId || item.member.id;
            if (pendingPriorityIds.has(mid)) stepPriHitIds.add(mid);
          }
        });
        const nextPriorityCoveredCount = (st.priorityCoveredCount || 0) + stepPriHitIds.size;
        const priorityAttendBonus = nextPriorityCoveredCount * 800;

        const nextZakumAutoEntries = [...st.zakumAutoEntries];
        let nextNonZakTimeBonus = st.nonZakTimeBonus;
        let zakumScheduleBonus = 0;
        let zakumDaySig = '';

        const humanMemberIds = [...new Set(
          candAllAsn
            .filter(item => !item.member.isPug)
            .map(item => item.member.baseMemberId || item.member.id)
        )];
        let isFixedRun = false;
        let candidateSlots = [];

        if (job.slotKey !== 'custom') {
          isFixedRun = true;
          const built = getCachedCandidateSlots(candAllAsn, humanMemberIds);
          candidateSlots = built.candidateSlots;
        } else if (anyScheduleSet && cand.parties.length > 0) {
          const built = getCachedCandidateSlots(candAllAsn, humanMemberIds);
          candidateSlots = built.candidateSlots;
          const candAutoInfo = built.autoTimeInfo;
          if (boss.id === 'zakum') {
            nextZakumAutoEntries.push({ itemRef: idx, autoTimeInfo: candAutoInfo });
          } else {
            nextNonZakTimeBonus += candAutoInfo.qualifiedMatches.length > 0 ? 120 : -180;
          }
        }

        const nextRunDayOptions = [
          ...(st.runDayOptions || []),
          {
            isFixed: isFixedRun,
            bossId: boss.id,
            memberIds: humanMemberIds,
            candidateSlots
          }
        ];
        const dayEval = evaluateMultiRunDayConflicts(nextRunDayOptions, 128, prioritizeCharacterCoverage ? 15 : 0);
        const nextTimeOverlapCount = dayEval.timeOverlapCount;
        const nextSameDayConflictCount = dayEval.sameDayConflictCount;
        const resolvedMemberScheduledDays = dayEval.memberScheduledDays;
        const timeOverlapPenalty = nextTimeOverlapCount * -5000;
        const sameDayPenalty = nextSameDayConflictCount * -900;

        if (anyScheduleSet && nextZakumAutoEntries.length > 0) {
          const zakAssigned = assignDistinctZakumAutoTimes(nextZakumAutoEntries, fixedZakumDaysPre);
          const dayTags = [];
          nextZakumAutoEntries.forEach(ze => {
            const res = zakAssigned.get(ze.itemRef);
            if (!res || !res.chosen) {
              zakumScheduleBonus -= 400;
              dayTags.push('none');
            } else if (res.isSameDayConflict) {
              zakumScheduleBonus -= 350;
              dayTags.push(`${res.chosen.dayId}*`);
            } else if (res.isShortDuration) {
              zakumScheduleBonus += 100;
              dayTags.push(`${res.chosen.dayId}s`);
            } else {
              zakumScheduleBonus += 600 + (res.chosen.duration >= 120 ? 50 : 0);
              dayTags.push(res.chosen.dayId);
            }
          });
          zakumDaySig = dayTags.sort().join(',');
        }

        const nonPugItems = candAllAsn.filter(item => !item.member.isPug);
        const avgLvl = nonPugItems.length > 0
          ? nonPugItems.reduce((sum, item) => sum + (item.level || getClassLevel(item.member, item.classId)), 0) / nonPugItems.length
          : 140;
        const prefOrderScore = nonPugItems.reduce(
          (sum, item) => sum + getMemberClassPriorityPoints(item.member, item.classId),
          0
        );
        const bossTierWeight = (boss.minLevel || 1) >= 160 ? 4.5 : (boss.minLevel || 1) >= 135 ? 1.5 : 0.2;
        const stepTierBonus = Math.round(((avgLvl - 140) * 1.5 + prefOrderScore * 0.25) * bossTierWeight * priorityWeight * 10) / 10;
        const nextTierQualityScore = st.tierQualityScore + stepTierBonus;

        const missingInfo = analyzeMissingForMultiBoss(cand.parties, boss, jobRules);
        const guildPlayerShortfall = st.guildPlayerShortfall
          + getGuildPlayerShortfall(boss.id, humanMemberIds.length);
        const pugCountInCand = candAllAsn.filter(item => item.member.isPug).length;
        const dualBoxCountInCand = candAllAsn.filter(item => item.isDualSecondary).length;
        const stepPriorityScore =
          (missingInfo.isComplete ? priorityWeight * 400 : 0) +
          missingInfo.filledCount * (priorityWeight * 25 + 80) -
          missingInfo.missingRoles.length * 40 -
          pugCountInCand * 500 -
          dualBoxCountInCand * 350;
        const nextPriorityScore = st.priorityScore + stepPriorityScore;
        const nextRawScoreSum = st.rawScoreSum + candRawScore;
        const nextAllParties = [...st.allParties, ...cand.parties];
        const nextMw20NeedParties = jobRules.preferMw20
          ? [...st.mw20NeedParties, ...cand.parties]
          : st.mw20NeedParties;
        const mwBonus = getMultiPartyMw20Bonus(nextMw20NeedParties);
        const coverageBonus = idx === queue.length - 1 ? nextAttendedAll.size * 420 : 0;
        const usedCharSig = serializeUsedCharMap(nextUsed);
        if (remainingGuildJobs.length > 0 && !futureShortfallCache.has(usedCharSig)) {
          const futureShortfall = remainingGuildJobs.reduce((sum, futureJob) => {
            const futureBoss = BOSSES.find(b => b.id === futureJob.bossId);
            const futureMembers = getSlotAvailableMembersForBoss(
              futureJob.slotKey, futureBoss, nextUsed, futureJob.customMemberIds, futureJob
            );
            const maxTogether = futureJob.slotKey === 'custom' && anyScheduleSet
              ? buildCandidateSlotDescriptors(futureMembers).reduce((max, slot) => Math.max(max, slot.rawMembers.length), 0)
              : futureMembers.length;
            return sum + getGuildPlayerShortfall(futureBoss.id, maxTogether);
          }, 0);
          futureShortfallCache.set(usedCharSig, futureShortfall);
        }
        const futureGuildShortfall = futureShortfallCache.get(usedCharSig) || 0;
        const guildSeatShortfall = st.guildSeatShortfall
          + Math.max(0, missingInfo.targetSize - nonPugItems.length) ** 2;
        const guildKrexelMagePairs = st.guildKrexelMagePairs
          + Number(preferGuildKrexelMagePairs && boss.id === 'krexel' && hasGuildKrexelMagePair(candAllAsn));
        const rosterScore = prioritizeCharacterCoverage
          ? nextUsed.size * 1300 - guildSeatShortfall * 120 - futureGuildShortfall * 200
          : -(guildPlayerShortfall + futureGuildShortfall) * 650;
        const totalRank = nextPriorityScore + priorityAttendBonus + coverageBonus + timeOverlapPenalty + sameDayPenalty + zakumScheduleBonus + nextNonZakTimeBonus + nextTierQualityScore + mwBonus + nextRawScoreSum + rosterScore + guildKrexelMagePairs * 1200;

        const entryObj = {
          uid: job.uid,
          order: idx + 1,
          boss,
          slotKey: job.slotKey,
          slotLabel: getSlotLabelForKey(job.slotKey),
          allowPug: jobRules.allowPug === true,
          parties: cand.parties,
          ...missingInfo
        };

        const nextScheduledList = [...st.scheduled, entryObj];
        const stateSig = idx === queue.length - 1
          ? buildMultiBossPlanSig(nextScheduledList)
          : (usedCharSig + '::' + missingInfo.filledCount + '::' + nextAttendedAll.size + '::' + nextTimeOverlapCount + '::' + nextSameDayConflictCount + '::' + nextPriorityCoveredCount + '::' + zakumDaySig);
        const prev = nextBeamMap.get(stateSig);
        if (!prev || totalRank > prev.totalRank) {
          nextBeamMap.set(stateSig, {
            scheduled: nextScheduledList,
            allParties: nextAllParties,
            mw20NeedParties: nextMw20NeedParties,
            usedCharPairs: nextUsed,
            attendedAll: nextAttendedAll,
            attendedByBoss: nextAttendedByBoss,
            memberScheduledDays: resolvedMemberScheduledDays,
            runDayOptions: nextRunDayOptions,
            timeOverlapCount: nextTimeOverlapCount,
            sameDayConflictCount: nextSameDayConflictCount,
            priorityCoveredCount: nextPriorityCoveredCount,
            guildPlayerShortfall,
            guildSeatShortfall,
            guildKrexelMagePairs,
            zakumAutoEntries: nextZakumAutoEntries,
            nonZakTimeBonus: nextNonZakTimeBonus,
            tierQualityScore: nextTierQualityScore,
            priorityScore: nextPriorityScore,
            rawScoreSum: nextRawScoreSum,
            totalRank
          });
        }
      }
    }

    const keepCount = idx === queue.length - 1 ? 80 : beamWidth;
    const allSorted = Array.from(nextBeamMap.values())
      .sort((a, b) => b.totalRank - a.totalRank);
    if (idx === queue.length - 1 || allSorted.length <= keepCount) {
      beam = allSorted.slice(0, keepCount);
    } else {
      const picked = [];
      const pickedSet = new Set();
      const bucketCounts = new Map();
      const perBucket = 6;
      for (const s of allSorted) {
        const attKey = [...s.attendedAll].sort().join(',');
        const cnt = bucketCounts.get(attKey) || 0;
        if (cnt < perBucket) {
          bucketCounts.set(attKey, cnt + 1);
          picked.push(s);
          pickedSet.add(s);
          if (picked.length >= keepCount) break;
        }
      }
      if (picked.length < keepCount) {
        for (const s of allSorted) {
          if (pickedSet.has(s)) continue;
          picked.push(s);
          if (picked.length >= keepCount) break;
        }
      }
      beam = picked;
    }
  }

  const rawCandidates = [];
  const seenPlanSigs = new Set();
  let bestFullCount = -1;

  for (const st of beam) {
    const planSig = buildMultiBossPlanSig(st.scheduled);
    if (seenPlanSigs.has(planSig)) continue;
    seenPlanSigs.add(planSig);

    const fullCount = st.scheduled.filter(r => r.isComplete).length;
    if (bestFullCount < 0) bestFullCount = fullCount;
    if (!prioritizeCharacterCoverage && !prioritizeGuildPlayers && fullCount < bestFullCount) continue;

    let pugCount = 0;
    let dualBoxCount = 0;
    let nonPapGuildCharacters = 0;
    st.scheduled.forEach(r => {
      let guildCharacters = 0;
      (r.parties || []).forEach(p => {
        (p.assignment || []).forEach(a => {
          if (a.member && a.member.isPug) pugCount++;
          else guildCharacters++;
          if (a.isDualSecondary) dualBoxCount++;
        });
      });
      if (r.boss.id !== 'pap') nonPapGuildCharacters += guildCharacters;
    });

    rawCandidates.push({
      st,
      planSig,
      fullCount,
      playableCount: st.scheduled.filter(r => r.filledCount >= r.boss.minSize && r.missingRoles.length === 0).length,
      pugCount,
      dualBoxCount,
      nonPapGuildCharacters,
      papBishopPenalty: getPapulatusBishopPenalty(st.scheduled),
      zakumMainWithPapulatusAlt: prioritizeCharacterCoverage
        ? countZakumMainCharactersSharedWithPapulatus(st.scheduled)
        : 0,
      timeOverlapCount: st.timeOverlapCount || 0,
      sameDayConflictCount: st.sameDayConflictCount || 0,
      priorityCoveredCount: st.priorityCoveredCount || 0,
      uniqueHumanCount: st.attendedAll ? st.attendedAll.size : 0,
      diversityKey: buildMultiBossDiversityKey(st.scheduled)
    });
  }

  let eligibleStates = rawCandidates;
  if (eligibleStates.length > 0) {
    const minOverlaps = Math.min(...eligibleStates.map(c => c.timeOverlapCount));
    eligibleStates = eligibleStates.filter(c => c.timeOverlapCount <= minOverlaps);
    if (prioritizeCharacterCoverage) {
      const maxPlayableCount = Math.max(...eligibleStates.map(c => c.playableCount));
      eligibleStates = eligibleStates.filter(c => c.playableCount === maxPlayableCount);
      const maxCoverage = Math.max(...eligibleStates.map(c => c.st.usedCharPairs.size));
      eligibleStates = eligibleStates.filter(c => c.st.usedCharPairs.size === maxCoverage);
    }
    if (preferGuildKrexelMagePairs) {
      const maxMagePairs = Math.max(...eligibleStates.map(c => c.st.guildKrexelMagePairs));
      eligibleStates = eligibleStates.filter(c => c.st.guildKrexelMagePairs === maxMagePairs);
    }
    if (prioritizeCharacterCoverage) {
      const maxNonPapGuildCharacters = Math.max(...eligibleStates.map(c => c.nonPapGuildCharacters));
      eligibleStates = eligibleStates.filter(c => c.nonPapGuildCharacters === maxNonPapGuildCharacters);
      const minGuildSeatShortfall = Math.min(...eligibleStates.map(c => c.st.guildSeatShortfall));
      eligibleStates = eligibleStates.filter(c => c.st.guildSeatShortfall === minGuildSeatShortfall);
      const maxFullCount = Math.max(...eligibleStates.map(c => c.fullCount));
      eligibleStates = eligibleStates.filter(c => c.fullCount === maxFullCount);
    } else if (prioritizeGuildPlayers) {
      const minShortfall = Math.min(...eligibleStates.map(c => c.st.guildPlayerShortfall));
      eligibleStates = eligibleStates.filter(c => c.st.guildPlayerShortfall === minShortfall);
      const maxFullCount = Math.max(...eligibleStates.map(c => c.fullCount));
      eligibleStates = eligibleStates.filter(c => c.fullCount === maxFullCount);
    }
    const minConflicts = Math.min(...eligibleStates.map(c => c.sameDayConflictCount));
    eligibleStates = eligibleStates.filter(c => c.sameDayConflictCount <= minConflicts);
  }
  const bestPriorityCovered = eligibleStates.reduce((mx, c) => Math.max(mx, c.priorityCoveredCount), 0);
  if (bestPriorityCovered > 0) {
    eligibleStates = eligibleStates.filter(c => c.priorityCoveredCount >= bestPriorityCovered);
  }
  const bestUniqueHumanCount = eligibleStates.reduce((mx, c) => Math.max(mx, c.uniqueHumanCount), 0);
  if (bestUniqueHumanCount > 0) {
    eligibleStates = eligibleStates.filter(c => c.uniqueHumanCount >= bestUniqueHumanCount);
  }
  eligibleStates.sort((a, b) =>
    (a.pugCount - b.pugCount) ||
    (a.papBishopPenalty - b.papBishopPenalty) ||
    (a.dualBoxCount - b.dualBoxCount) ||
    (b.zakumMainWithPapulatusAlt - a.zakumMainWithPapulatusAlt) ||
    (b.st.totalRank - a.st.totalRank)
  );

  const selectedStates = [];
  const selectedPlanSigs = new Set();
  const seenDiversityKeys = new Set();

  for (const cand of eligibleStates) {
    if (seenDiversityKeys.has(cand.diversityKey)) continue;
    seenDiversityKeys.add(cand.diversityKey);
    selectedStates.push(cand);
    selectedPlanSigs.add(cand.planSig);
    if (selectedStates.length >= maxPlans) break;
  }

  if (selectedStates.length < maxPlans) {
    for (const cand of eligibleStates) {
      if (selectedPlanSigs.has(cand.planSig)) continue;
      selectedStates.push(cand);
      selectedPlanSigs.add(cand.planSig);
      if (selectedStates.length >= maxPlans) break;
    }
  }

  const eligibleClassesByMember = new Map();
  queue.forEach(job => {
    const boss = BOSSES.find(b => b.id === job.bossId);
    if (!boss) return;
    getSlotAvailableMembersForBoss(job.slotKey, boss, null, job.customMemberIds, job).forEach(member => {
      const classes = eligibleClassesByMember.get(member.id) || new Set();
      member.classes.forEach(classId => classes.add(classId));
      eligibleClassesByMember.set(member.id, classes);
    });
  });
  const lockedCharacters = new Map();
  getLockedUsage().activeLineups.forEach(lineup => {
    (lineup.members || []).forEach(item => {
      if (!item.isPug && item.memberId) incrementUsedChar(lockedCharacters, item.memberId, item.classId);
    });
  });

  const plans = selectedStates.map(({ st, planSig }) => {
    let scheduled = finalizeMultiBossPlan(st.scheduled, prioritizeCharacterCoverage);
    if (prioritizeCharacterCoverage) {
      // Each transfer reduces the difference in guild seats between the two runs.
      while (true) {
        const balanced = balancePapulatusLineups(scheduled, queue);
        if (balanced === scheduled) break;
        scheduled = balanced;
      }
    }
    scheduled.forEach((entry, idx) => {
      fillMultiBossAutoRecruitment(entry, queue[idx].rules || createDefaultRulesForBoss(entry.boss));
    });
    if (prioritizeCharacterCoverage) swapPapulatusAndZakumCharacters(scheduled, queue);
    const fullCount = scheduled.filter(r => r.isComplete).length;

    const pugItems = [];
    const usedHumanIds = new Set();
    const assignedCharacters = cloneUsedCharMap(lockedCharacters);
    let totalAssignedChars = 0;
    let mw20Covered = 0;
    let timeOverlapRuns = 0;
    const seenDayIds = new Set();

    scheduled.forEach(r => {
      totalAssignedChars += r.filledCount || 0;
      if (r.timeOverlapConflict) timeOverlapRuns++;
      let runHasMw20 = false;
      (r.parties || []).forEach(p => {
        (p.assignment || []).forEach(a => {
          if (a.member.isPug) {
            pugItems.push(a);
          } else {
            const memberId = a.member.baseMemberId || a.member.id;
            usedHumanIds.add(memberId);
            if (!r.noCommonTime) incrementUsedChar(assignedCharacters, memberId, a.classId);
            if (hasClassMw20(a.member, a.classId)) runHasMw20 = true;
          }
        });
      });
      if (runHasMw20) mw20Covered++;
      const parsed = parseSlotKey(r.resolvedSlotKey || r.slotKey);
      if (parsed && parsed.dayId) seenDayIds.add(parsed.dayId);
    });

    const distinctDayLabels = DAYS
      .filter(d => seenDayIds.has(d.id))
      .map(d => d.label);

    const pugClassShorts = [...new Set(pugItems.map(a => a.classObj?.short || a.classId))];
    const pugFilterKey = pugItems.length === 0 ? 'none' : [...pugClassShorts].sort().join('+');
    const pugFilterLabel = pugItems.length === 0 ? '✨ 純公會' : `📢 外找：${pugClassShorts.join(' + ')}`;

    return {
      scheduled,
      planSig,
      totalRank: st.totalRank,
      fullCount,
      incompleteCount: scheduled.length - fullCount,
      pugCount: pugItems.length,
      pugClassShorts,
      pugFilterKey,
      pugFilterLabel,
      mw20Covered,
      totalAssignedChars,
      usedHumanCount: usedHumanIds.size,
      usedGuildCharacterCount: st.usedCharPairs.size,
      unusedMembers: state.members.map(member => ({
        member,
        classIds: member.classes.filter(classId =>
          eligibleClassesByMember.get(member.id)?.has(classId) &&
          getCharUsedCount(assignedCharacters, member.id, classId) === 0
        )
      })).filter(({ classIds }) => classIds.length > 0),
      distinctDays: distinctDayLabels,
      timeOverlapCount: timeOverlapRuns
    };
  });

  return plans;
}

function computeMultiBossSchedule() {
  const plans = computeMultiBossPlans(16);
  state.multiBossPlans = plans;
  return plans[0]?.scheduled || [];
}

function addBossToMultiQueue(bossId) {
  const boss = BOSSES.find(b => b.id === bossId);
  if (!boss) return;
  const uid = `mb_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
  const existing = (state.multiBossQueue || []).find(j => j.bossId === bossId);
  const slotKey = existing ? existing.slotKey : 'custom';
  const rules = existing && existing.rules ? { ...existing.rules } : createDefaultRulesForBoss(boss);
  const customMemberIds = existing && Array.isArray(existing.customMemberIds) ? [...existing.customMemberIds] : null;
  state.multiBossQueue.push({ uid, bossId, slotKey, rules, customMemberIds });
  state.selectedMultiJobUid = uid;
  state.multiBossResults = null;
  renderAll();
}


function removeBossFromMultiQueue(bossId) {
  const idx = [...state.multiBossQueue].reverse().findIndex(j => j.bossId === bossId);
  if (idx === -1) return;
  const realIdx = state.multiBossQueue.length - 1 - idx;
  const [removed] = state.multiBossQueue.splice(realIdx, 1);
  if (removed && state.selectedMultiJobUid === removed.uid) {
    state.selectedMultiJobUid = state.multiBossQueue[0]?.uid || null;
  }
  state.multiBossResults = null;
  renderAll();
}


function removeMultiQueueItemByUid(uid) {
  state.multiBossQueue = state.multiBossQueue.filter(j => j.uid !== uid);
  if (state.selectedMultiJobUid === uid) {
    state.selectedMultiJobUid = state.multiBossQueue[0]?.uid || null;
  }
  state.multiBossResults = null;
  renderAll();
}


function moveMultiQueueItem(uid, delta) {
  const idx = state.multiBossQueue.findIndex(j => j.uid === uid);
  const targetIdx = idx + delta;
  if (idx < 0 || targetIdx < 0 || targetIdx >= state.multiBossQueue.length) return;
  const tmp = state.multiBossQueue[idx];
  state.multiBossQueue[idx] = state.multiBossQueue[targetIdx];
  state.multiBossQueue[targetIdx] = tmp;
  state.multiBossResults = null;
  renderAll();
}


function setMultiQueueItemSlot(uid, slotKey) {
  const item = state.multiBossQueue.find(j => j.uid === uid);
  if (!item) return;
  item.slotKey = slotKey;
  if (slotKey === 'custom' && !Array.isArray(item.customMemberIds)) {
    item.customMemberIds = [...state.activeMemberIds];
  }
  state.selectedMultiJobUid = uid;
  state.multiBossResults = null;
  renderAll();
}


function isJobRulesCustomized(job) {
  const boss = BOSSES.find(b => b.id === job.bossId);
  if (!boss || !job.rules) return false;
  const def = createDefaultRulesForBoss(boss);
  return Object.keys(def).some(k => {
    if (k === 'pugCount' || k === 'pugClass') {
      return Boolean(job.rules.allowPug) && String(job.rules[k] ?? def[k]) !== String(def[k]);
    }
    return Boolean(job.rules[k]) !== Boolean(def[k]);
  });
}

function isJobMemberPrefsCustomized(job) {
  if (!job || !job.memberPrefs || typeof job.memberPrefs !== 'object') return false;
  return (state.members || []).some(m => {
    const p = job.memberPrefs[m.id];
    if (!p || typeof p !== 'object') return false;
    const defaultPrefClass = m.mainClass || (m.classes && m.classes[0]) || null;
    if (p.priorityAttend) return true;
    if (p.lockedClass) return true;
    if ((p.preferredClass ?? null) !== defaultPrefClass) return true;
    return false;
  });
}

function getMultiQueueLabels() {
  const bossRunIndexMap = {};
  return (state.multiBossQueue || []).map((job, idx) => {
    const b = BOSSES.find(x => x.id === job.bossId);
    bossRunIndexMap[job.bossId] = (bossRunIndexMap[job.bossId] || 0) + 1;
    const runNum = bossRunIndexMap[job.bossId];
    const shortName = BOSS_SHORT_MAP[job.bossId] || b?.name || job.bossId;
    return {
      uid: job.uid,
      order: idx + 1,
      shortName,
      runNum,
      label: `#${idx + 1} ${shortName} 第${runNum}團`,
      pillText: `#${idx + 1} ${shortName}${runNum > 1 || (state.multiBossQueue.filter(x => x.bossId === job.bossId).length > 1) ? ` #${runNum}` : ''}`
    };
  });
}

function renderMultiStep2And3() {
  const step2Bar = document.getElementById('multiStep2Bar');
  const step3Header = document.getElementById('multiStep3Header');
  const singlePartySec = document.getElementById('singlePartyModeSection');
  const step3Title = document.getElementById('step3Title');

  const isMulti = state.plannerMode === 'multi';
  if (singlePartySec) singlePartySec.classList.toggle('hidden', isMulti);
  if (step3Title) {
    step3Title.textContent = isMulti ? 'STEP 3：各別王團組隊條件' : 'STEP 3：組隊條件與分隊模式';
  }

  if (!isMulti) {
    if (step2Bar) { step2Bar.classList.add('hidden'); step2Bar.innerHTML = ''; }
    if (step3Header) { step3Header.classList.add('hidden'); step3Header.innerHTML = ''; }
    return;
  }

  const activeJob = getActiveMultiBossJob();
  const labels = getMultiQueueLabels();

  if (!activeJob) {
    const emptyMsg = `<div class="p-2 rounded-lg border border-dashed border-[var(--border)] text-[11px] text-[var(--muted-foreground)]">請先在 STEP 1 加入要排的王團，再點選各團設定時段與條件。</div>`;
    if (step2Bar) { step2Bar.classList.remove('hidden'); step2Bar.innerHTML = emptyMsg; }
    if (step3Header) { step3Header.classList.remove('hidden'); step3Header.innerHTML = emptyMsg; }
    return;
  }

  const activeMeta = labels.find(l => l.uid === activeJob.uid) || labels[0];
  const pillsHtml = labels.map(l => {
    const selected = l.uid === activeJob.uid;
    return `<button type="button" data-mb-pill="${l.uid}" class="btn-mb-pill px-2 py-1 rounded-md text-[11px] font-bold border transition ${
      selected
        ? 'border-amber-500 bg-amber-500 text-black shadow-sm'
        : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-amber-500/50 hover:text-[var(--foreground)]'
    }">${l.label}</button>`;
  }).join('');

  if (step2Bar) {
    step2Bar.classList.remove('hidden');
    step2Bar.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <span class="text-[11px] font-bold text-amber-300">目前設定：${activeMeta.label}</span>
        <button type="button" id="btnApplySlotAllJobs" class="text-[11px] text-amber-300 hover:underline">套用此時段/名單至全部團</button>
      </div>
      <div class="flex flex-wrap gap-1">${pillsHtml}</div>
    `;
    step2Bar.querySelectorAll('.btn-mb-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedMultiJobUid = btn.getAttribute('data-mb-pill');
        renderAll();
      });
    });
    document.getElementById('btnApplySlotAllJobs')?.addEventListener('click', () => {
      const srcSlot = activeJob.slotKey;
      const srcMembers = srcSlot === 'custom'
        ? [...(Array.isArray(activeJob.customMemberIds) ? activeJob.customMemberIds : state.activeMemberIds)]
        : null;
      state.multiBossQueue.forEach(j => {
        j.slotKey = srcSlot;
        if (srcSlot === 'custom') j.customMemberIds = [...srcMembers];
      });
      state.multiBossResults = null;
      renderAll();
    });
  }

  if (step3Header) {
    step3Header.classList.remove('hidden');
    const sameBossCount = state.multiBossQueue.filter(j => j.bossId === activeJob.bossId).length;
    step3Header.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <span class="text-[11px] font-bold text-amber-300">正在設定條件：${activeMeta.label}</span>
        <div class="flex items-center gap-2">
          ${sameBossCount > 1 ? `<button type="button" id="btnApplyRulesSameBoss" class="text-[11px] text-amber-300 hover:underline">套用到所有${activeMeta.shortName}</button>` : ''}
          <button type="button" id="btnResetJobRules" class="text-[11px] text-[var(--muted-foreground)] hover:text-amber-300 underline">還原建議預設</button>
        </div>
      </div>
      <div class="flex flex-wrap gap-1">${pillsHtml}</div>
    `;
    step3Header.querySelectorAll('.btn-mb-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedMultiJobUid = btn.getAttribute('data-mb-pill');
        renderAll();
      });
    });
    document.getElementById('btnApplyRulesSameBoss')?.addEventListener('click', () => {
      const srcRules = { ...activeJob.rules };
      state.multiBossQueue.forEach(j => {
        if (j.bossId === activeJob.bossId) {
          j.rules = { ...srcRules };
        }
      });
      state.multiBossResults = null;
      renderAll();
    });
    document.getElementById('btnResetJobRules')?.addEventListener('click', () => {
      const boss = BOSSES.find(b => b.id === activeJob.bossId);
      if (boss) {
        activeJob.rules = createDefaultRulesForBoss(boss);
        state.multiBossResults = null;
        renderAll();
      }
    });
  }
}

function runMultiBossPlanning() {
  state.multiBossResults = computeMultiBossSchedule();
  renderResults();
}

function renderMultiBossPanel() {
  const singleBtn = document.getElementById('btnPlannerModeSingle');
  const multiBtn = document.getElementById('btnPlannerModeMulti');
  const bossSelectorEl = document.getElementById('bossSelector');
  const multiPanelEl = document.getElementById('multiBossPanel');
  if (!multiPanelEl || !bossSelectorEl) return;

  const isMulti = state.plannerMode === 'multi';
  if (singleBtn && multiBtn) {
    singleBtn.className = `py-1.5 px-2 rounded-md text-xs font-bold transition ${
      !isMulti ? 'bg-amber-500 text-black' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
    }`;
    multiBtn.className = `py-1.5 px-2 rounded-md text-xs font-bold transition ${
      isMulti ? 'bg-amber-500 text-black' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
    }`;
  }

  bossSelectorEl.classList.toggle('hidden', isMulti);
  multiPanelEl.classList.toggle('hidden', !isMulti);
  if (!isMulti) return;

  const activeJob = getActiveMultiBossJob();
  const countsByBoss = {};
  BOSSES.forEach(b => { countsByBoss[b.id] = 0; });
  state.multiBossQueue.forEach(j => {
    if (countsByBoss[j.bossId] !== undefined) countsByBoss[j.bossId]++;
  });

  // Build available slot options for dropdowns from merged member ranges
  const slotOptions = buildCandidateSlotDescriptors(state.members).map(seg => {
    const dayObj = DAYS.find(d => d.id === seg.dayId);
    return {
      key: seg.key,
      label: `${dayObj ? dayObj.label : seg.dayId} ${seg.shortRange} (${seg.rawMembers.length}人)`
    };
  });

  const bossStepperRows = BOSSES.map(b => {
    const cnt = countsByBoss[b.id] || 0;
    const shortName = BOSS_SHORT_MAP[b.id] || b.name;
    return `
      <div class="flex items-center justify-between gap-2 p-2 rounded-lg border ${cnt > 0 ? 'border-amber-500/60 bg-amber-500/10' : 'border-[var(--border)] bg-[var(--background)]'}">
        <div class="min-w-0">
          <div class="text-xs font-bold text-[var(--foreground)] truncate">${shortName} <span class="text-[10px] font-normal text-[var(--muted-foreground)]">${b.isExpedition12 ? '(12人)' : `(Lv.${b.minLevel}+)`}</span></div>
        </div>
        <div class="shrink-0 inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--card)] overflow-hidden">
          <button type="button" data-mb-dec="${b.id}" class="btn-mb-dec px-2 py-1 text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)] disabled:opacity-30" ${cnt <= 0 ? 'disabled' : ''}>−</button>
          <span class="px-2 text-xs font-bold ${cnt > 0 ? 'text-amber-300' : 'text-[var(--muted-foreground)]'}">${cnt}</span>
          <button type="button" data-mb-inc="${b.id}" class="btn-mb-inc px-2 py-1 text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)]">＋</button>
        </div>
      </div>
    `;
  }).join('');

  const bossRunIndexMap = {};
  const queueRows = state.multiBossQueue.length === 0
    ? `<div class="p-3 rounded-lg border border-dashed border-[var(--border)] text-center text-xs text-[var(--muted-foreground)]">請先點擊上方各王的「＋」加入要排的團次</div>`
    : state.multiBossQueue.map((job, idx) => {
        const b = BOSSES.find(x => x.id === job.bossId);
        bossRunIndexMap[job.bossId] = (bossRunIndexMap[job.bossId] || 0) + 1;
        const runNum = bossRunIndexMap[job.bossId];
        const shortName = BOSS_SHORT_MAP[job.bossId] || b?.name || job.bossId;
        const isSelected = activeJob && activeJob.uid === job.uid;
        const customized = isJobRulesCustomized(job);
        const prefCustomized = isJobMemberPrefsCustomized(job);
        const hasInOptions = job.slotKey === 'custom' || slotOptions.some(o => o.key === job.slotKey);
        const extraOpt = (!hasInOptions && parseSlotKey(job.slotKey))
          ? `<option value="${job.slotKey}" selected>🎯 ${formatSlotKeyLabel(job.slotKey)}</option>`
          : '';
        const optHtml = [
          `<option value="custom" ${job.slotKey === 'custom' ? 'selected' : ''}>🛠️ 使用 STEP 2 勾選名單</option>`,
          extraOpt,
          ...slotOptions.map(o => `<option value="${o.key}" ${job.slotKey === o.key ? 'selected' : ''}>${o.label}</option>`)
        ].join('');
        return `
          <div data-mb-select="${job.uid}" class="mb-job-row cursor-pointer p-2 rounded-lg border transition space-y-1.5 ${
            isSelected
              ? 'border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/40'
              : 'border-[var(--border)] bg-[var(--background)] hover:border-amber-500/40'
          }">
            <div class="flex items-center justify-between gap-1.5">
              <div class="flex flex-wrap items-center gap-1 min-w-0">
                <span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold shrink-0">#${idx + 1}</span>
                <span class="text-xs font-bold text-[var(--foreground)] truncate">${shortName} 第${runNum}團</span>
                ${isSelected ? `<span class="px-1.5 py-0.5 rounded bg-amber-500 text-black text-[9px] font-bold shrink-0">設定中</span>` : ''}
                ${customized ? `<span class="px-1 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-[9px] shrink-0">自訂條件</span>` : ''}
                ${prefCustomized ? `<span class="px-1 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/40 text-[9px] shrink-0" title="此團已調整必上／優先／鎖定上場設定">優先已調整</span>` : ''}
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-mb-up="${job.uid}" class="btn-mb-up px-1.5 py-0.5 rounded border border-[var(--border)] text-[10px] hover:border-amber-500/60 disabled:opacity-30" ${idx === 0 ? 'disabled' : ''} title="提高優先順序">↑</button>
                <button type="button" data-mb-down="${job.uid}" class="btn-mb-down px-1.5 py-0.5 rounded border border-[var(--border)] text-[10px] hover:border-amber-500/60 disabled:opacity-30" ${idx === state.multiBossQueue.length - 1 ? 'disabled' : ''} title="降低優先順序">↓</button>
                <button type="button" data-mb-del="${job.uid}" class="btn-mb-del px-1.5 py-0.5 rounded border border-rose-500/40 text-rose-300 text-[10px] hover:bg-rose-500/20" title="移除此團">✕</button>
              </div>
            </div>
            <select data-mb-slot="${job.uid}" class="sel-mb-slot w-full px-2 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-[11px] text-[var(--foreground)] focus:outline-none">
              ${optHtml}
            </select>
          </div>
        `;
      }).join('');

  const prefDaySet = getPreferredDaySet();
  const prefDayBtnsHtml = DAYS.map(d => {
    const active = prefDaySet.has(d.id);
    const shortLabel = d.label.replace('週', '');
    return `<button type="button" data-pref-day="${d.id}" class="btn-pref-day px-2 py-1 rounded text-[11px] border transition ${
      active
        ? 'bg-amber-500 text-black border-amber-400 font-bold'
        : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:border-amber-500/50'
    }">${shortLabel}</button>`;
  }).join('');

  multiPanelEl.innerHTML = `
    <div class="space-y-1.5">
      <div class="flex items-center justify-between">
        <span class="text-xs text-[var(--muted-foreground)]">選擇各王團數：</span>
        <button type="button" id="btnMultiBossClear" class="text-[11px] text-[var(--muted-foreground)] hover:text-rose-300 underline">清空</button>
      </div>
      <div class="grid grid-cols-2 gap-1.5">${bossStepperRows}</div>
    </div>
    <div class="space-y-1.5 pt-1 border-t border-[var(--border)]">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold text-[var(--foreground)]">📅 優先出團日（自動排時優先選用）：</span>
        <button type="button" id="btnResetPreferredDays" class="text-[11px] text-amber-300 hover:underline shrink-0">預設五六日</button>
      </div>
      <div class="grid grid-cols-7 gap-1">${prefDayBtnsHtml}</div>
    </div>
    <div class="space-y-1.5 pt-1 border-t border-[var(--border)]">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold text-[var(--foreground)]">優先順序與各團設定（點擊可切至 STEP 2/3）：</span>
        ${state.selectedPreset !== 'custom' ? `<button type="button" id="btnMultiBossApplyPresetAll" class="text-[11px] text-amber-300 hover:underline shrink-0">全套用 STEP 2 時段</button>` : ''}
      </div>
      <div class="space-y-1.5 max-h-60 overflow-y-auto pr-0.5">${queueRows}</div>
    </div>
    <p class="text-[11px] text-[var(--muted-foreground)] leading-relaxed">
      💡 參數變更即會自動重算排團；點擊任一團即可於右側 STEP 2/3 個別微調該團時段、名單與必備職業條件（同一隻角色只出戰 1 次，分身可跨團）。
    </p>
  `;

  multiPanelEl.querySelectorAll('.mb-job-row').forEach(row => {
    row.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('button, select')) return;
      state.selectedMultiJobUid = row.getAttribute('data-mb-select');
      renderAll();
    });
  });

  multiPanelEl.querySelectorAll('.btn-mb-inc').forEach(btn => {
    btn.addEventListener('click', () => addBossToMultiQueue(btn.getAttribute('data-mb-inc')));
  });
  multiPanelEl.querySelectorAll('.btn-mb-dec').forEach(btn => {
    btn.addEventListener('click', () => removeBossFromMultiQueue(btn.getAttribute('data-mb-dec')));
  });
  multiPanelEl.querySelectorAll('.btn-mb-up').forEach(btn => {
    btn.addEventListener('click', () => moveMultiQueueItem(btn.getAttribute('data-mb-up'), -1));
  });
  multiPanelEl.querySelectorAll('.btn-mb-down').forEach(btn => {
    btn.addEventListener('click', () => moveMultiQueueItem(btn.getAttribute('data-mb-down'), 1));
  });
  multiPanelEl.querySelectorAll('.btn-mb-del').forEach(btn => {
    btn.addEventListener('click', () => removeMultiQueueItemByUid(btn.getAttribute('data-mb-del')));
  });
  multiPanelEl.querySelectorAll('.sel-mb-slot').forEach(sel => {
    sel.addEventListener('change', (e) => setMultiQueueItemSlot(sel.getAttribute('data-mb-slot'), e.target.value));
  });
  multiPanelEl.querySelectorAll('.btn-pref-day').forEach(btn => {
    btn.addEventListener('click', () => togglePreferredDay(btn.getAttribute('data-pref-day')));
  });
  document.getElementById('btnResetPreferredDays')?.addEventListener('click', () => {
    state.preferredDays = [...DEFAULT_PREFERRED_DAYS];
    savePreferredDays(state.preferredDays);
    state.multiBossResults = null;
    renderAll();
  });
  document.getElementById('btnMultiBossClear')?.addEventListener('click', () => {
    state.multiBossQueue = [];
    state.multiBossResults = null;
    renderAll();
  });
  document.getElementById('btnMultiBossApplyPresetAll')?.addEventListener('click', () => {
    if (state.selectedPreset) {
      state.multiBossQueue.forEach(j => { j.slotKey = state.selectedPreset; });
      state.multiBossResults = null;
      renderAll();
    }
  });
}

function renderMultiBossResults() {
  const container = document.getElementById('resultsContainer');
  if (!container) return;

  const queue = getUnfilledMultiBossQueue();
  const lockedRunCount = (state.multiBossQueue || []).length - queue.length;
  const plans = computeMultiBossPlans(16, queue);
  state.multiBossPlans = plans;
  if (!plans || plans.length === 0) {
    state.multiBossResults = [];
    container.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 text-center space-y-2">
        <p class="text-sm font-semibold text-[var(--foreground)]">${lockedRunCount > 0 ? '指定團次已全部鎖定' : '目前多王排團清單為空'}</p>
        <p class="text-xs text-[var(--muted-foreground)]">${lockedRunCount > 0
          ? `已鎖定 ${lockedRunCount} 團，沒有待排團次。`
          : '請於左上 STEP 1 的「🗂️ 多王排團」點擊各王「＋」新增團次，系統將自動計算最佳配置。'}</p>
      </div>
    `;
    return;
  }

  const filterOptionMap = new Map();
  plans.forEach(p => {
    const existing = filterOptionMap.get(p.pugFilterKey);
    if (existing) {
      existing.count++;
    } else {
      filterOptionMap.set(p.pugFilterKey, { key: p.pugFilterKey, label: p.pugFilterLabel, count: 1 });
    }
  });
  const filterOptions = [...filterOptionMap.values()];
  if (state.multiBossPugFilter !== 'all' && !filterOptionMap.has(state.multiBossPugFilter)) {
    state.multiBossPugFilter = 'all';
  }
  const filteredPlans = state.multiBossPugFilter === 'all'
    ? plans
    : plans.filter(p => p.pugFilterKey === state.multiBossPugFilter);

  if (state.selectedMultiPlanIdx < 0 || state.selectedMultiPlanIdx >= filteredPlans.length) {
    state.selectedMultiPlanIdx = 0;
  }
  const activePlan = filteredPlans[state.selectedMultiPlanIdx] || filteredPlans[0];
  state.multiBossResults = activePlan.scheduled;

  const getDisplayScheduledForPlan = (plan) => {
    const items = (plan?.scheduled || []).map((res, origIdx) => ({ res, origIdx }));
    if (!state.multiBossSortByDate) return items;
    const getSortMeta = (res) => {
      const parsed = parseSlotKey(res.resolvedSlotKey || res.slotKey);
      const dayIdx = parsed && parsed.dayId ? DAYS.findIndex(d => d.id === parsed.dayId) : -1;
      const startMin = res.autoTimeInfo?.primary?.startMin
        ?? (parsed && typeof parsed.startMin === 'number' ? parsed.startMin
          : (parsed && parsed.hour != null ? parsed.hour * 60 : 9999));
      return { dayRank: dayIdx >= 0 ? dayIdx : 99, startMin, order: res.order || 999 };
    };
    return items.sort((a, b) => {
      const ma = getSortMeta(a.res);
      const mb = getSortMeta(b.res);
      if (ma.dayRank !== mb.dayRank) return ma.dayRank - mb.dayRank;
      if (ma.startMin !== mb.startMin) return ma.startMin - mb.startMin;
      return ma.order - mb.order;
    });
  };

  const pugFilterBarHtml = filterOptions.length >= 2
    ? `
      <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border)]">
        <span class="text-xs text-[var(--muted-foreground)] mr-1">🔍 依外找篩選：</span>
        <button type="button" data-pug-filter="all" class="btn-mb-pug-filter px-2.5 py-1 rounded-lg text-xs border transition ${
          state.multiBossPugFilter === 'all'
            ? 'bg-amber-500 text-black border-amber-400 font-bold'
            : 'bg-[var(--background)] text-[var(--foreground)] border-[var(--border)] hover:border-amber-500/60'
        }">
          全部 (${plans.length})
        </button>
        ${filterOptions.map(opt => {
          const isSel = state.multiBossPugFilter === opt.key;
          return `
            <button type="button" data-pug-filter="${opt.key}" class="btn-mb-pug-filter px-2.5 py-1 rounded-lg text-xs border transition ${
              isSel
                ? 'bg-fuchsia-500 text-white border-fuchsia-400 font-bold'
                : 'bg-[var(--background)] text-[var(--foreground)] border-[var(--border)] hover:border-fuchsia-400/60'
            }">
              ${opt.label} (${opt.count})
            </button>
          `;
        }).join('')}
      </div>
    `
    : '';

  const planTabsHtml = filteredPlans.length > 1
    ? `
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
        <div class="flex flex-wrap items-center gap-1.5">
          ${filteredPlans.map((p, idx) => {
            const isSel = !state.showAllMultiBossPlans && idx === state.selectedMultiPlanIdx;
            const isGlobalBest = state.multiBossPugFilter === 'all' && idx === 0;
            return `
              <button type="button" data-plan-idx="${idx}" class="btn-mb-select-plan px-2.5 py-1 rounded-lg text-xs border transition ${
                isSel
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-[var(--background)] text-[var(--foreground)] border-[var(--border)] hover:border-amber-500/60'
              }">
                ${isGlobalBest ? '🏆 方案 #1（推薦首選）' : `方案 #${idx + 1}`}
              </button>
            `;
          }).join('')}
        </div>
        <button type="button" id="btnToggleAllMultiPlans" class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold border border-amber-500/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25">
          ${state.showAllMultiBossPlans ? '僅看選定方案' : `全部展開比較 (${filteredPlans.length})`}
        </button>
      </div>
    `
    : '';

  const summaryHtml = `
    <div class="bg-[var(--card)] border border-amber-500/50 rounded-xl p-4 space-y-2.5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="space-y-1">
          <h3 class="text-base font-bold text-[var(--foreground)]">
            🗂️ 多王綜合排團結果（共 ${filteredPlans.length} 種組合方案｜每次排 ${activePlan.scheduled.length} 團｜✅ 滿編 ${activePlan.fullCount} 團${activePlan.incompleteCount > 0 ? `｜⚠️ 待補位 ${activePlan.incompleteCount} 團` : ''}）
          </h3>
          <p class="text-xs text-[var(--muted-foreground)]">
            目前顯示：<strong>${state.showAllMultiBossPlans ? `全部 ${filteredPlans.length} 種方案比較` : `方案 #${state.selectedMultiPlanIdx + 1}`}</strong> ｜ 已分配 <strong>${activePlan.usedHumanCount} 位團員／${activePlan.usedGuildCharacterCount} 隻公會角色</strong>${activePlan.pugCount > 0 ? ` ｜ 外找 ${activePlan.pugCount} 位` : ''}
          </p>
          ${lockedRunCount > 0 ? `<p class="text-xs text-[var(--muted-foreground)]">已扣除 ${lockedRunCount} 團鎖定隊伍。</p>` : ''}
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" id="btnToggleMultiSortByDate" class="shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-cyan-500/50 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25">
            ${state.multiBossSortByDate ? '📅 排序：依日期先後' : '🔢 排序：依優先順序'}
          </button>
          <button type="button" id="btnLockAllMultiBoss" data-plan-idx="${state.selectedMultiPlanIdx}" class="btn-mb-lock-all-plan shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/60 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30">
            🔒 一鍵鎖定全部 ${activePlan.scheduled.length} 團
          </button>
          <button type="button" id="btnCopyAllMultiBoss" data-plan-idx="${state.selectedMultiPlanIdx}" class="btn-mb-copy-all-plan shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90">
            複製全部出團名單 (Discord)
          </button>
        </div>
      </div>
      ${pugFilterBarHtml}
      ${planTabsHtml}
    </div>
  `;

  const renderPlanGroup = (plan, planIdx) => {
    const bossSeqCounter = {};
    const cardsHtml = getDisplayScheduledForPlan(plan).map(({ res, origIdx }) => {
      bossSeqCounter[res.boss.id] = (bossSeqCounter[res.boss.id] || 0) + 1;
      const bossRunIdx = bossSeqCounter[res.boss.id];
      const shortName = BOSS_SHORT_MAP[res.boss.id] || res.boss.name;
      const emptyPartyText = res.boss.id === 'pap'
        ? `目前無法成團，至少需 ${res.boss.minSize} 個角色。`
        : `目前沒有符合條件的隊伍（缺 ${res.targetSize} 個席位）。`;

      const partiesHtml = res.parties.length === 0
        ? `<div class="p-3 rounded-lg border border-dashed border-rose-500/40 bg-rose-500/10 text-xs text-rose-300">${emptyPartyText}</div>`
        : `<div class="grid grid-cols-1 ${res.parties.length >= 2 ? 'lg:grid-cols-2' : ''} gap-3">
            ${res.parties.map((p, pIdx) => `
              <div class="bg-[var(--background)] border border-[var(--border)] rounded-lg p-3 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-[var(--foreground)]">${res.parties.length > 1 ? `🚩 第 ${pIdx + 1} 隊（${p.assignment.length}/6 人）` : `🚩 出團陣容（${p.assignment.length}/6 人）`}</span>
                  <span class="text-xs text-amber-400 font-medium">${p.compSig}</span>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${p.tags.map(t => `<span class="px-2 py-0.5 rounded text-xs bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${t}</span>`).join('')}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 pt-0.5">
                  ${p.assignment.map(item => {
                    const isPug = !!item.member.isPug;
                    const hasMw = !isPug && hasClassMw20(item.member, item.classId);
                    const isPri = !isPug && item.member.priorityAttend;
                    const charName = !isPug ? getClassName(item.member, item.classId) : '';
                    const fullTitle = charName ? `${item.member.name} (${charName})` : item.member.name;
                    return `
                      <div class="p-2 rounded border ${isPug ? 'border-fuchsia-400/70 bg-fuchsia-500/10' : 'border-[var(--border)] bg-[var(--card)]'} flex items-center justify-between gap-1.5">
                        <span class="text-xs font-semibold truncate ${isPug ? 'text-fuchsia-300 font-bold' : 'text-[var(--foreground)]'}" title="${escapeHtml(fullTitle)}">${isPri ? '📌' : ''}${escapeHtml(item.member.name)}${charName ? ` <span class="font-normal text-[11px] text-[var(--muted-foreground)]">(${escapeHtml(charName)})</span>` : ''}</span>
                        <span class="px-2 py-0.5 rounded text-xs border shrink-0 whitespace-nowrap ${item.classObj.badge}">${item.classObj.short}${isPug ? '' : ` Lv.${item.level || getClassLevel(item.member, item.classId)}`}${hasMw ? ' 🍁20' : ''}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>`;

      const primaryDurText = res.autoTimeInfo?.primary ? formatDurationHoursText(res.autoTimeInfo.primary.duration) : '';
      const slotPillHtml = res.isAutoScheduledTime
        ? (res.noCommonTime
            ? `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/50">⚠️ ${res.slotLabel}</span>`
            : res.shortDurationWarning
            ? `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/50">⚠️ ${res.slotLabel}（僅 ${primaryDurText}，炎魔建議 1.5~2 小時${res.sameDayZakumConflict ? '，且與其他炎魔同日' : ''}）</span>`
            : res.sameDayZakumConflict
            ? `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/50">⚠️ ${res.slotLabel}（與其他炎魔同日）</span>`
            : `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-500/40">🕒 建議：${res.slotLabel}</span>`)
        : `<span class="px-2 py-0.5 rounded text-xs border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]">🕒 ${res.slotLabel}</span>`;

      const autoTimeSubNote = res.isAutoScheduledTime
        ? (res.noCommonTime && res.autoTimeInfo?.bestPartial?.missingNames?.length
            ? `<p class="text-[11px] text-amber-300/90">⚠️ 此時段尚缺：${res.autoTimeInfo.bestPartial.missingNames.map(n => escapeHtml(n)).join('、')}</p>`
            : (res.autoTimeInfo?.allLabels?.length > 1
                ? `<p class="text-[11px] text-[var(--muted-foreground)]">📅 全員共同有空（共 ${res.autoTimeInfo.allLabels.length} 個時段）：${res.autoTimeInfo.allLabels.join('、')}</p>`
                : ''))
        : '';

      const overlapBadgeHtml = res.timeOverlapConflict
        ? `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-rose-500/20 text-rose-200 border border-rose-500/50">⚠️ 時段撞團：${(res.timeOverlapMembers || []).map(n => escapeHtml(n)).join('、')}</span>`
        : '';

      return `
        <div class="bg-[var(--background)]/75 border ${res.isComplete ? 'border-emerald-500/35' : 'border-rose-500/45'} rounded-xl p-3.5 space-y-2.5">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2 py-0.5 rounded text-xs font-bold bg-amber-500 text-black">優先 #${res.order}</span>
                <span class="text-sm font-bold text-[var(--foreground)]">${shortName} 第 ${bossRunIdx} 團</span>
                ${slotPillHtml}
                ${overlapBadgeHtml}
                <span class="text-[11px] text-[var(--muted-foreground)]">${res.allowPug ? '允許外找' : '僅公會成員'}</span>
                <span class="px-2 py-0.5 rounded text-xs font-semibold ${res.isComplete ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-200 border border-rose-500/50'}">${res.statusText}</span>
                ${res.mw20Missing ? `<span class="px-2 py-0.5 rounded text-xs bg-amber-500/15 text-amber-300 border border-amber-500/30">⚠️ 缺 🍁楓祝20</span>` : ''}
              </div>
              ${autoTimeSubNote}
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              ${res.filledCount > 0 ? `
                <button type="button" data-plan-idx="${planIdx}" data-mb-lock-idx="${origIdx}" class="btn-mb-lock-single shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold border border-rose-500/50 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30">
                  🔒 鎖定此團
                </button>
                <button type="button" data-plan-idx="${planIdx}" data-mb-copy-idx="${origIdx}" class="btn-mb-copy-single shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:border-amber-500/60">
                  複製此團
                </button>
              ` : ''}
            </div>
          </div>
          ${partiesHtml}
        </div>
      `;
    }).join('');

    const planStatusBadge = plan.incompleteCount === 0
      ? `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">✅ 滿編 ${plan.fullCount}/${plan.scheduled.length} 團</span>`
      : `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-rose-500/20 text-rose-200 border border-rose-500/50">⚠️ 滿編 ${plan.fullCount}/${plan.scheduled.length} 團</span>`;
    const pugBadge = plan.pugCount === 0
      ? `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">✨ 純公會 0 外找</span>`
      : `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/40">📢 外找 ${plan.pugCount} 位（${plan.pugClassShorts.join('、')}）</span>`;
    const daysBadge = plan.distinctDays.length > 0
      ? `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-500/40">📅 ${plan.distinctDays.join('・')}</span>`
      : '';
    const mwBadge = `<span class="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">🍁 楓祝20 ${plan.mw20Covered}/${plan.scheduled.length} 團</span>`;

    const isGlobalBest = state.multiBossPugFilter === 'all' && planIdx === 0;
    const unusedCharacterCount = plan.unusedMembers.reduce((total, item) => total + item.classIds.length, 0);
    const unusedMembersHtml = plan.unusedMembers.map(({ member, classIds }) => `
      <li class="flex flex-wrap gap-x-2 gap-y-1">
        <span class="font-semibold">${escapeHtml(member.name)}</span>
        ${classIds.map(classId => {
          const role = CLASS_MAP[classId]?.short || classId;
          const name = getClassName(member, classId);
          const label = name ? `${name}（${role}）` : role;
          return `<span class="rounded border border-[var(--border)] px-1.5">${escapeHtml(label)} Lv.${getClassLevel(member, classId)}</span>`;
        }).join('')}
      </li>
    `).join('');
    return `
      <div class="mb-plan-group bg-[var(--card)] border ${isGlobalBest ? 'border-amber-500/60' : 'border-[var(--border)]'} rounded-2xl p-4 space-y-3">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2 pb-2.5 border-b border-[var(--border)]">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-md text-xs font-bold ${isGlobalBest ? 'bg-amber-500 text-black' : 'bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]'}">
              ${isGlobalBest ? '🏆 方案 #1（推薦首選）' : `方案 #${planIdx + 1}`}
            </span>
            ${planStatusBadge}
            ${pugBadge}
            ${daysBadge}
            ${mwBadge}
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" data-plan-idx="${planIdx}" class="btn-mb-lock-all-plan shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold border border-rose-500/60 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30">
              🔒 一鍵鎖定全部 ${plan.scheduled.length} 團
            </button>
            <button type="button" data-plan-idx="${planIdx}" class="btn-mb-copy-all-plan shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90">
              複製本方案 (Discord)
            </button>
          </div>
        </div>
        <details class="rounded-lg border border-[var(--border)] p-2.5 text-xs" ${state.showAllMultiBossPlans ? '' : 'open'}>
          <summary class="cursor-pointer font-semibold">未排到的角色（${plan.unusedMembers.length} 位團員／${unusedCharacterCount} 角）</summary>
          ${unusedCharacterCount > 0
            ? `<ul class="mt-2 space-y-1.5">${unusedMembersHtml}</ul>`
            : '<p class="mt-2 text-[var(--muted-foreground)]">可排的角色都已有場次。</p>'}
        </details>
        <div class="space-y-3">
          ${cardsHtml}
        </div>
      </div>
    `;
  };

  const groupsHtml = state.showAllMultiBossPlans
    ? filteredPlans.map((p, idx) => renderPlanGroup(p, idx)).join('')
    : renderPlanGroup(activePlan, state.selectedMultiPlanIdx);

  container.innerHTML = `${summaryHtml}${groupsHtml}`;

  const formatOneRunDiscord = (res) => {
    const block = formatDiscordBossBlock(res.boss, res.resolvedSlotKey || res.slotKey, res.slotLabel, res.parties, {
      shortDurationWarning: res.shortDurationWarning,
      sameDayZakumConflict: res.sameDayZakumConflict,
      sameDayMemberConflict: res.sameDayMemberConflict
    });
    return `${block}\n-# 時間為台灣時間｜要請假或有問題，請告訴管理員`;
  };

  container.querySelectorAll('.btn-mb-pug-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      state.multiBossPugFilter = btn.getAttribute('data-pug-filter') || 'all';
      state.selectedMultiPlanIdx = 0;
      savePlannerSettings();
      renderMultiBossResults();
    });
  });

  container.querySelectorAll('.btn-mb-select-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedMultiPlanIdx = Number(btn.getAttribute('data-plan-idx')) || 0;
      state.showAllMultiBossPlans = false;
      savePlannerSettings();
      renderMultiBossResults();
    });
  });

  document.getElementById('btnToggleMultiSortByDate')?.addEventListener('click', () => {
    state.multiBossSortByDate = !state.multiBossSortByDate;
    savePlannerSettings();
    renderMultiBossResults();
  });

  document.getElementById('btnToggleAllMultiPlans')?.addEventListener('click', () => {
    state.showAllMultiBossPlans = !state.showAllMultiBossPlans;
    savePlannerSettings();
    renderMultiBossResults();
  });

  container.querySelectorAll('.btn-mb-copy-all-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const pIdx = Number(btn.getAttribute('data-plan-idx'));
      const plan = filteredPlans[pIdx] || activePlan;
      const ordered = getDisplayScheduledForPlan(plan);
      showCopyModal(formatMultiBossPlanDiscord(plan, ordered));
    });
  });

  container.querySelectorAll('.btn-mb-lock-all-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const pIdx = Number(btn.getAttribute('data-plan-idx'));
      const plan = filteredPlans[pIdx] || activePlan;
      plan.scheduled.forEach((res) => {
        const lockKey = res.resolvedSlotKey || res.slotKey;
        res.parties.forEach((p, ptIdx) => {
          if (p.assignment.length > 0) {
            lockLineup(res.boss, lockKey, res.slotLabel, p.compSig, p.assignment, res.parties.length > 1 ? `多王#${res.order}-第${ptIdx + 1}隊` : `多王#${res.order}`);
          }
        });
      });
    });
  });

  container.querySelectorAll('.btn-mb-copy-single').forEach(btn => {
    btn.addEventListener('click', () => {
      const pIdx = Number(btn.getAttribute('data-plan-idx'));
      const idx = Number(btn.getAttribute('data-mb-copy-idx'));
      const plan = filteredPlans[pIdx] || activePlan;
      const res = plan.scheduled[idx];
      if (res) showCopyModal(formatOneRunDiscord(res, idx + 1));
    });
  });

  container.querySelectorAll('.btn-mb-lock-single').forEach(btn => {
    btn.addEventListener('click', () => {
      const pIdx = Number(btn.getAttribute('data-plan-idx'));
      const idx = Number(btn.getAttribute('data-mb-lock-idx'));
      const plan = filteredPlans[pIdx] || activePlan;
      const res = plan.scheduled[idx];
      if (!res) return;
      const lockKey = res.resolvedSlotKey || res.slotKey;
      res.parties.forEach((p, ptIdx) => {
        if (p.assignment.length > 0) {
          lockLineup(res.boss, lockKey, res.slotLabel, p.compSig, p.assignment, res.parties.length > 1 ? `多王#${res.order}-第${ptIdx + 1}隊` : `多王#${res.order}`);
        }
      });
    });
  });
}

function renderBossSelector() {
  const container = document.getElementById('bossSelector');
  const badge = document.getElementById('bossPartyLimitBadge');
  if (badge) {
    badge.textContent = state.selectedBossId === 'horntail' ? '遠征隊上限 12 人（2 隊）' : '隊伍上限 6 人';
  }
  const singleLabel = document.getElementById('partyModeSingleLabel');
  const twoRunsLabel = document.getElementById('partyModeTwoRunsLabel');
  const threeRunsLabel = document.getElementById('partyModeThreeRunsLabel');
  const fourRunsLabel = document.getElementById('partyModeFourRunsLabel');
  const fiveRunsLabel = document.getElementById('partyModeFiveRunsLabel');
  const partyModeDesc = document.getElementById('partyModeDesc');
  if (singleLabel) singleLabel.textContent = '1 團';
  if (twoRunsLabel) twoRunsLabel.textContent = state.selectedBossId === 'horntail' ? '2 團 (遠征)' : '2 團';
  if (threeRunsLabel) threeRunsLabel.textContent = '3 團';
  if (fourRunsLabel) fourRunsLabel.textContent = '4 團';
  if (fiveRunsLabel) fiveRunsLabel.textContent = '5 團';

  const runCount = getRequestedRunCount(state.partyMode);
  const activeModeVal = runCountToPartyMode(runCount);
  document.querySelectorAll('input[name="partyMode"]').forEach(r => {
    r.checked = (r.value === activeModeVal);
  });
  const stepper = document.getElementById('partyCustomStepper');
  const runInput = document.getElementById('partyRunCountInput');
  const decBtn = document.getElementById('btnDecRunCount');
  const incBtn = document.getElementById('btnIncRunCount');
  if (runInput && document.activeElement !== runInput) {
    runInput.value = String(runCount);
  }
  if (decBtn) decBtn.disabled = runCount <= 1;
  if (incBtn) incBtn.disabled = runCount >= 10;
  if (stepper) {
    const isCustomHigh = runCount >= 5;
    stepper.classList.toggle('border-amber-500/80', isCustomHigh);
    stepper.classList.toggle('bg-amber-500/15', isCustomHigh);
    stepper.classList.toggle('border-[var(--border)]', !isCustomHigh);
    stepper.classList.toggle('bg-[var(--background)]', !isCustomHigh);
    if (runInput) {
      runInput.classList.toggle('text-amber-300', isCustomHigh);
      runInput.classList.toggle('text-[var(--foreground)]', !isCustomHigh);
    }
  }

  if (partyModeDesc) {
    if (runCount === 1) {
      partyModeDesc.textContent = state.selectedBossId === 'horntail'
        ? '單隊試打 / 前哨模式（選 6 人組成 1 隊，非完整 12 人遠征隊）'
        : '單隊最佳排列組合（選最多 6 人組成 1 隊）';
    } else if (runCount === 2) {
      partyModeDesc.textContent = state.selectedBossId === 'horntail'
        ? '🐉 龍王 12 人遠征隊編制（推薦）：自動配置第 1 隊 6 人 ＋ 第 2 隊 6 人'
        : '雙團 / 分身連打 2 場規劃（超過 6 人時全員參與，10 人以上可直接拆 2 隊！）';
    } else {
      const cnU = RUN_COUNT_CN[runCount] || String(runCount);
      partyModeDesc.textContent = `${cnU}團 / 分身連打 ${runCount} 場規劃（多角色連打 ${runCount} 場或 ${runCount * 5} 人以上直接拆 ${runCount} 隊，盡量分散主教與楓祝 20！）`;
    }
  }
  const activeMultiJob = state.plannerMode === 'multi' ? getActiveMultiBossJob() : null;
  const effectiveBossId = activeMultiJob ? activeMultiJob.bossId : state.selectedBossId;

  const seLabel = document.getElementById('labelRequireSE');
  if (seLabel) {
    seLabel.innerHTML = effectiveBossId === 'horntail'
      ? '必備 <strong>1 箭神 ＋ 1 神射手</strong>（龍王遠征兩隊各分配 1 會心之眼）'
      : effectiveBossId === 'krexel'
      ? '必備 <strong>1 位 弓 / 弩手</strong>（樹王限 1 隻眼，不重複排雙眼）'
      : '必備至少 1 位 <strong>弓 / 弩手</strong>（會心之眼）';
  }
  const hbLabel = document.getElementById('labelRequireHB');
  if (hbLabel) {
    hbLabel.innerHTML = effectiveBossId === 'horntail'
      ? '必備 <strong>兩火 (黑騎士)</strong>（龍王遠征每隊各分配 1 火防秒殺）'
      : '必備至少 1 位 <strong>黑騎士 (火)</strong>（神聖之火）';
  }
  const buccLabel = document.getElementById('labelRequireBucc');
  if (buccLabel) {
    buccLabel.innerHTML = effectiveBossId === 'horntail'
      ? '必備至少 1 位 <strong>拳霸</strong>（時間置換 Time Leap，龍王必備）'
      : '必備至少 1 位 <strong>拳霸</strong>（時間置換 Time Leap）';
  }
  const shadLabel = document.getElementById('labelRequireShad');
  if (shadLabel) {
    shadLabel.innerHTML = effectiveBossId === 'horntail'
      ? '必備 <strong>兩刀賊 (暗影神偷)</strong>（可兩隊各1刀，或2刀與拳霸同隊）'
      : '必備至少 1 位 <strong>刀賊 (暗影神偷)</strong>（煙霧彈防護）';
  }
  const nlLabel = document.getElementById('labelRequireNL');
  if (nlLabel) {
    nlLabel.innerHTML = effectiveBossId === 'epinea'
      ? '必備 <strong>1~2 位 標賊 (夜使者)</strong>（蝴蝶王必備主力輸出）'
      : '必備至少 1 位 <strong>標賊 (夜使者)</strong>（高單體爆發）';
  }
  const mw20Label = document.getElementById('labelPreferMw20');
  if (mw20Label) {
    mw20Label.innerHTML = effectiveBossId === 'pap'
      ? '優先排入 <strong>🍁 楓葉祝福 20</strong>（普通拉圖斯預設可免，勾選則一樣優先配置）'
      : effectiveBossId === 'horntail'
      ? '必備 / 優先排入 <strong>🍁 楓葉祝福 20</strong>（龍王盡量兩隊各配置 1 位並避免集中同隊）'
      : '必備 / 優先排入 <strong>🍁 楓葉祝福 20</strong>（每場配置 1 位並分散隊伍，普拉可免）';
  }
  const mageLabel = document.getElementById('labelRequireMage');
  if (mageLabel) {
    mageLabel.innerHTML = effectiveBossId === 'krexel'
      ? '必備至少 2 位 <strong>法師（冰雷 / 火毒，最多含 1 主教）</strong>（樹王左右打怪控場）'
      : '必備 <strong>冰雷 / 火毒</strong>（困拉需1位、樹王需2位且最多含1主教）';
  }

  const ruleSource = activeMultiJob
    ? (activeMultiJob.rules || createDefaultRulesForBoss(BOSSES.find(b => b.id === activeMultiJob.bossId)))
    : state;
  const ruleCheckboxMap = [
    ['ruleRequireBishop', 'requireBishop'],
    ['ruleRequireMage', 'requireMage'],
    ['ruleRequireSE', 'requireSE'],
    ['ruleRequireHB', 'requireHB'],
    ['ruleRequireBucc', 'requireBucc'],
    ['ruleRequireShad', 'requireShad'],
    ['ruleRequireNL', 'requireNL'],
    ['rulePreferMw20', 'preferMw20'],
    ['ruleAllowDualBox', 'allowDualBox']
  ];
  ruleCheckboxMap.forEach(([elId, prop]) => {
    const el = document.getElementById(elId);
    if (el) el.checked = Boolean(ruleSource[prop]);
  });
  const allowPugEl = document.getElementById('ruleAllowPug');
  const pugWrapEl = document.getElementById('pugClassSelectWrap');
  const pugCountEl = document.getElementById('pugCountSelect');
  const pugClassEl = document.getElementById('pugClassSelect');
  if (allowPugEl) allowPugEl.checked = ruleSource.allowPug === true;
  if (pugWrapEl) pugWrapEl.classList.toggle('hidden', ruleSource.allowPug !== true);
  if (pugCountEl) pugCountEl.value = String(ruleSource.pugCount || 'auto');
  if (pugClassEl) pugClassEl.value = String(ruleSource.pugClass || 'auto');

  container.innerHTML = BOSSES.map(b => {
    const active = b.id === state.selectedBossId;
    return `
      <button type="button" data-boss="${b.id}" aria-pressed="${active ? 'true' : 'false'}" class="boss-card w-full text-left cursor-pointer p-3 rounded-lg border transition ${
        active
          ? 'border-amber-500 bg-amber-500/10'
          : 'border-[var(--border)] bg-[var(--background)] hover:opacity-85'
      }">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="text-sm font-bold text-[var(--foreground)] break-words">${b.name}</span>
          <span class="px-2 py-0.5 rounded text-xs border break-words ${b.tagClass}">${b.shortTag || b.tag}</span>
        </div>
        <p class="text-xs text-[var(--muted-foreground)] mt-1">${b.desc}</p>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.boss-card').forEach(el => {
    el.addEventListener('click', () => {
      selectBoss(el.getAttribute('data-boss'));
    });
  });

  const heatmapBossContainer = document.getElementById('heatmapBossSelector');
  const heatmapBossNote = document.getElementById('heatmapCurrentBossNote');
  const currentBossObj = BOSSES.find(x => x.id === state.selectedBossId);
  if (heatmapBossNote && currentBossObj) {
    heatmapBossNote.textContent = `目前檢視：${currentBossObj.name}（${currentBossObj.tag}）`;
  }
  if (heatmapBossContainer) {
    heatmapBossContainer.innerHTML = BOSSES.map(b => {
      const active = b.id === state.selectedBossId;
      return `
        <button type="button" data-boss="${b.id}" class="heatmap-boss-btn p-2.5 rounded-lg border text-left transition flex flex-col justify-between gap-1 ${
          active
            ? 'border-amber-500 bg-amber-500/15 ring-1 ring-amber-500/40'
            : 'border-[var(--border)] bg-[var(--card)] hover:opacity-85'
        }">
          <div class="flex items-center justify-between gap-1 min-w-0">
            <span class="text-xs font-bold ${active ? 'text-amber-300' : 'text-[var(--foreground)]'} break-words leading-snug">${active ? '✓ ' : ''}${b.name}</span>
          </div>
          <span class="px-1.5 py-0.5 rounded text-[10px] border w-fit max-w-full break-words leading-snug ${b.tagClass}">${b.shortTag || b.tag}</span>
        </button>
      `;
    }).join('');
    heatmapBossContainer.querySelectorAll('.heatmap-boss-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectBoss(btn.getAttribute('data-boss'));
      });
    });
  }
}

function selectBoss(bid) {
  if (!bid) return;
  state.selectedBossId = bid;
  state.showAllSplitPlans = false;
  const bObj = BOSSES.find(x => x.id === bid);
  if (bObj) {
    state.requireBishop = bObj.requireBishop;
    state.requireMage = bObj.requireMage;
    state.requireSE = bObj.requireSE;
    state.requireHB = !!bObj.requireHB;
    state.requireBucc = !!bObj.requireBucc;
    state.requireShad = !!bObj.requireShad;
    state.requireNL = !!bObj.requireNL;
    state.preferMw20 = bObj.preferMw20 !== undefined ? !!bObj.preferMw20 : bossNeedsMw20(bObj);
    state.allowDualBox = !!bObj.allowDualBox;
    document.getElementById('ruleRequireBishop').checked = state.requireBishop;
    document.getElementById('ruleRequireMage').checked = state.requireMage;
    document.getElementById('ruleRequireSE').checked = state.requireSE;
    document.getElementById('ruleRequireHB').checked = state.requireHB;
    document.getElementById('ruleRequireBucc').checked = state.requireBucc;
    document.getElementById('ruleRequireShad').checked = state.requireShad;
    document.getElementById('ruleRequireNL').checked = state.requireNL;
    const mw20RuleEl = document.getElementById('rulePreferMw20');
    if (mw20RuleEl) mw20RuleEl.checked = state.preferMw20;
    document.getElementById('ruleAllowDualBox').checked = state.allowDualBox;
    const mageLabel = document.getElementById('labelRequireMage');
    if (mageLabel) {
      mageLabel.innerHTML = bid === 'krexel'
        ? '必備至少 2 位 <strong>法師（冰雷 / 火毒，最多含 1 主教）</strong>（樹王左右打怪控場）'
        : '必備 <strong>冰雷 / 火毒</strong>（困拉需1位、樹王需2位且最多含1主教）';
    }
    if (bid === 'horntail') {
      state.partyMode = 'tworuns';
      const rTwo = document.querySelector('input[name="partyMode"][value="tworuns"]');
      if (rTwo) rTwo.checked = true;
    } else {
      state.partyMode = 'single';
      const rSingle = document.querySelector('input[name="partyMode"][value="single"]');
      if (rSingle) rSingle.checked = true;
    }
  }
  renderAll();
}

function renderActiveMemberPills() {
  const container = document.getElementById('activeMemberPills');
  const countBadge = document.getElementById('slotAvailableCount');
  const activeMultiJob = state.plannerMode === 'multi' ? getActiveMultiBossJob() : null;
  const targetBossId = activeMultiJob ? activeMultiJob.bossId : state.selectedBossId;
  const boss = BOSSES.find(b => b.id === targetBossId);
  const usage = getLockedUsage();
  const memberIdList = activeMultiJob
    ? (activeMultiJob.slotKey === 'custom'
        ? (Array.isArray(activeMultiJob.customMemberIds) ? activeMultiJob.customMemberIds : state.activeMemberIds)
        : getSlotRawMemberIds(activeMultiJob.slotKey))
    : state.activeMemberIds;

  const effectiveActive = getEffectiveMembersForPlanning(
    state.members.filter(m => memberIdList.includes(m.id)),
    boss
  );
  const effectiveCount = effectiveActive.length;
  const effectiveChars = effectiveActive.reduce((acc, m) => acc + m.classes.length, 0);
  const mw20PeopleCount = effectiveActive.filter(m => m.classes.some(cid => hasClassMw20(m, cid) && isClassAllowedForMember(m, cid, boss))).length;
  countBadge.textContent = `目前可出席：${effectiveCount} 人 / ${effectiveChars} 角${mw20PeopleCount > 0 ? `｜🍁×${mw20PeopleCount}` : ''}`;

  if (state.members.length === 0) {
    container.innerHTML = `
      <div class="text-xs text-[var(--muted-foreground)] py-1">
        尚無團員資料，請前往「3. 團員職業與時間設定」或 <button id="btnInlineAddMember" class="text-amber-400 font-semibold underline hover:opacity-80">+ 點此新增/匯入團員</button>
      </div>
    `;
    document.getElementById('btnInlineAddMember')?.addEventListener('click', () => {
      switchTab('members');
    });
    return;
  }

  container.innerHTML = state.members.map(m => {
    const fullyExcluded = usage.isMemberFullyExcluded(m);
    const noBossChar = !fullyExcluded && !m.classes.some(cid => !usage.isClassLocked(m.id, cid) && isClassEnabledForBoss(m, cid, targetBossId));
    const active = !fullyExcluded && !noBossChar && memberIdList.includes(m.id);
    const mainCid = m.mainClass || m.preferredClass || m.classes[0];
    const classBadges = m.classes.map(cid => {
      const lockedHere = usage.isClassLocked(m.id, cid);
      const bossEnabled = isClassEnabledForBoss(m, cid, targetBossId);
      const hasMw = !lockedHere && bossEnabled && hasClassMw20(m, cid);
      const badgeClass = lockedHere
        ? 'bg-rose-950/40 text-rose-300/80 border-rose-500/30 line-through'
        : !bossEnabled
        ? 'bg-[var(--background)]/70 text-[var(--muted-foreground)] border-[var(--border)] opacity-50 line-through'
        : active
        ? 'bg-emerald-950/45 text-emerald-100 border-emerald-500/35'
        : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)]';
      const icon = lockedHere ? '🔒' : !bossEnabled ? '🚫' : (cid === mainCid ? '<span class="text-amber-300">★</span>' : '');
      const spanTitle = !bossEnabled
        ? '此角色於團員設定中未勾選打目前選擇的 BOSS'
        : hasMw
        ? '此角色已學「🍁 楓葉祝福 20」'
        : '';
      return `<span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border text-[11px] leading-tight whitespace-nowrap ${badgeClass}" title="${spanTitle}">${icon}${CLASS_MAP[cid]?.short || cid}<span class="opacity-75">(Lv.${getClassLevel(m, cid)})</span>${hasMw ? '🍁' : ''}</span>`;
    }).join('');
    return `
      <button type="button" data-mid="${m.id}" class="member-pill w-full px-2.5 py-2 rounded-lg text-xs text-left border transition flex items-start gap-2 ${
        fullyExcluded
          ? 'bg-rose-950/30 text-rose-300/70 border-rose-500/30 opacity-65'
          : noBossChar
          ? 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] opacity-55'
          : active
          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/45'
          : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] opacity-65 hover:opacity-90'
      }" title="${fullyExcluded ? '此團員角色已於其他鎖定陣容排定（自動排除）' : noBossChar ? '此團員目前沒有勾選要打這隻王的角色' : '點擊切換本場是否出席'}">
        <div class="w-24 shrink-0 flex flex-col gap-0.5 pt-0.5">
          <span class="font-semibold truncate whitespace-nowrap">${fullyExcluded ? '🔒' : noBossChar ? '🚫' : active ? '✓' : '+'} ${escapeHtml(m.name)}</span>
          ${(fullyExcluded || noBossChar || m.occasional) ? `
            <div class="flex flex-wrap gap-1">
              ${fullyExcluded ? '<span class="px-1 py-0.2 rounded bg-rose-500/25 text-rose-300 text-[10px] whitespace-nowrap">已排團排除</span>' : ''}
              ${noBossChar ? '<span class="px-1 py-0.2 rounded bg-slate-500/25 text-slate-300 text-[10px] whitespace-nowrap">未勾此王</span>' : ''}
              ${m.occasional ? '<span class="px-1 py-0.2 rounded bg-amber-500/30 text-amber-300 text-[10px] whitespace-nowrap">偶爾</span>' : ''}
            </div>
          ` : ''}
        </div>
        <div class="flex-1 min-w-0 flex flex-wrap gap-1">${classBadges}</div>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.member-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const m = state.members.find(x => x.id === mid);
      if (m && (usage.isMemberFullyExcluded(m) || !m.classes.some(cid => !usage.isClassLocked(m.id, cid) && isClassEnabledForBoss(m, cid, targetBossId)))) return;
      if (activeMultiJob) {
        if (activeMultiJob.slotKey !== 'custom') {
          activeMultiJob.customMemberIds = [...getSlotRawMemberIds(activeMultiJob.slotKey)];
          activeMultiJob.slotKey = 'custom';
        } else if (!Array.isArray(activeMultiJob.customMemberIds)) {
          activeMultiJob.customMemberIds = [...state.activeMemberIds];
        }
        if (activeMultiJob.customMemberIds.includes(mid)) {
          activeMultiJob.customMemberIds = activeMultiJob.customMemberIds.filter(id => id !== mid);
        } else {
          activeMultiJob.customMemberIds.push(mid);
        }
        state.multiBossResults = null;
        renderAll();
        return;
      }
      if (state.activeMemberIds.includes(mid)) {
        state.activeMemberIds = state.activeMemberIds.filter(id => id !== mid);
      } else {
        state.activeMemberIds.push(mid);
      }
      state.selectedPreset = 'custom';
      document.getElementById('presetSlotSelect').value = 'custom';
      renderAll();
    });
  });
}

function renderPriorityPanel() {
  const grid = document.getElementById('priorityMemberGrid');
  const activeMultiJob = state.plannerMode === 'multi' ? getActiveMultiBossJob() : null;
  const targetBossId = activeMultiJob ? activeMultiJob.bossId : state.selectedBossId;
  const boss = BOSSES.find(b => b.id === targetBossId);
  const minLevel = boss ? (boss.minLevel || 1) : 1;
  const usage = getLockedUsage();
  const memberIdList = activeMultiJob
    ? (activeMultiJob.slotKey === 'custom'
        ? (Array.isArray(activeMultiJob.customMemberIds) ? activeMultiJob.customMemberIds : state.activeMemberIds)
        : getSlotRawMemberIds(activeMultiJob.slotKey))
    : state.activeMemberIds;
  const activeMembers = state.members.filter(m =>
    memberIdList.includes(m.id) &&
    !usage.isMemberFullyExcluded(m) &&
    m.classes.some(cid => !usage.isClassLocked(m.id, cid) && isClassEnabledForBoss(m, cid, boss))
  );
  if (activeMembers.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-xs text-[var(--muted-foreground)]">請先於上方新增並勾選本場可出席團員（或確認角色有勾選打此 BOSS）</div>`;
    return;
  }

  let multiJobHeaderHtml = '';
  if (activeMultiJob) {
    const labels = getMultiQueueLabels();
    const activeMeta = labels.find(l => l.uid === activeMultiJob.uid) || labels[0];
    const pillsHtml = labels.map(l => {
      const selected = l.uid === activeMultiJob.uid;
      const pillJob = (state.multiBossQueue || []).find(j => j.uid === l.uid);
      const pillPrefChanged = isJobMemberPrefsCustomized(pillJob);
      return `<button type="button" data-pri-mb-pill="${l.uid}" class="btn-pri-mb-pill px-2 py-1 rounded-md text-[11px] font-bold border transition ${
        selected
          ? 'border-amber-500 bg-amber-500 text-black shadow-sm'
          : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-amber-500/50 hover:text-[var(--foreground)]'
      }">${l.label}${pillPrefChanged ? `<span class="ml-1 ${selected ? 'text-violet-900' : 'text-violet-300'}" title="此團已調整優先/必上設定">•</span>` : ''}</button>`;
    }).join('');
    multiJobHeaderHtml = `
      <div class="col-span-full p-2.5 rounded-lg bg-[var(--background)] border border-amber-500/30 space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="text-[11px] font-bold text-amber-300">🎯 正在設定「${activeMeta ? activeMeta.label : ''}」優先／必上（各團獨立生效，不影響其他王團）</span>
        </div>
        <div class="flex flex-wrap gap-1">${pillsHtml}</div>
      </div>
    `;
  }

  const circledNums = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'];
  grid.innerHTML = multiJobHeaderHtml + `<div class="col-span-full text-[11px] text-[var(--muted-foreground)]">💡 職業前 <strong>①②③</strong> 代表各職業優先上場順位（可按 <strong>順位 ↑ ↓</strong> 調整先後）；點擊職業可切換 <span class="text-amber-300">★優先</span> / <span class="text-rose-300">🔒鎖定</span>。</div>` + activeMembers.map(m => {
    const pref = getJobMemberPref(activeMultiJob, m);
    const isMust = !!pref.priorityAttend;
    const hasMultiClasses = m.classes.length >= 2;
    return `
      <div class="p-2.5 rounded-lg border ${isMust ? 'border-sky-500/60 bg-sky-500/10' : 'border-[var(--border)] bg-[var(--background)]'} space-y-2">
        <div class="flex items-center justify-between gap-1">
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-bold text-[var(--foreground)]">${escapeHtml(m.name)}</span>
            ${m.occasional ? '<span class="px-1 rounded bg-amber-500/20 text-amber-300 text-xs">偶爾</span>' : ''}
          </div>
          <button data-mid="${m.id}" class="btn-toggle-must px-2 py-0.5 rounded text-xs border transition ${
            isMust
              ? 'bg-sky-500/30 border-sky-400 text-sky-200 font-bold'
              : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
          }" title="優先排入此團正選">
            ${isMust ? '📌 必上正選' : '+ 設為必上'}
          </button>
        </div>
        <div class="flex flex-col gap-1.5">
          ${m.classes.map((cid, cIdx) => {
            const cObj = CLASS_MAP[cid];
            const lvl = getClassLevel(m, cid);
            const reqLvl = getMinLevelForClass(boss, cid);
            const underLevel = lvl < reqLvl;
            const lockedInOther = usage.isClassLocked(m.id, cid);
            const bossEnabled = isClassEnabledForBoss(m, cid, boss);
            const lockEntries = usage.getClassLockEntries(m.id, cid);
            const hasMw = !lockedInOther && bossEnabled && hasClassMw20(m, cid);
            const isLocked = !lockedInOther && bossEnabled && pref.lockedClass === cid;
            const isPref = !lockedInOther && bossEnabled && !isLocked && pref.preferredClass === cid && (!underLevel || !!pref.manualPref);
            const orderBadge = circledNums[cIdx] || `${cIdx + 1}.`;
            let pillStyle = 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]';
            let prefix = '';
            if (lockedInOther) {
              pillStyle = 'bg-rose-950/40 text-rose-300/70 border-rose-500/40 line-through opacity-60 cursor-not-allowed';
              prefix = '🔒已排 ';
            } else if (!bossEnabled) {
              pillStyle = 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] line-through opacity-40 cursor-not-allowed';
              prefix = '🚫不打 ';
            } else if (isLocked) {
              pillStyle = underLevel
                ? 'bg-rose-500/30 text-rose-200 border-rose-400 font-bold ring-1 ring-amber-400/50'
                : 'bg-rose-500/25 text-rose-200 border-rose-400 font-bold';
              prefix = '🔒 ';
            } else if (isPref) {
              pillStyle = underLevel
                ? 'bg-amber-500/30 text-amber-200 border-amber-400 font-bold ring-1 ring-amber-400/50'
                : 'bg-amber-500/25 text-amber-200 border-amber-400 font-bold';
              prefix = '★ ';
            } else if (underLevel) {
              pillStyle = 'bg-rose-950/20 text-rose-400/80 border-rose-500/30 hover:bg-rose-950/40 hover:text-rose-200';
              prefix = '⚠️ ';
            }
            const baseTitle = lockedInOther
              ? `已於「${lockEntries.map(e => `${e.lineupTitle} (${e.slotLabel})`).join('、')}」鎖定出團，自動排除`
              : !bossEnabled
              ? `此角色於「3. 團員職業與時間設定」未勾選打 ${boss?.name || '此王'}`
              : isLocked
              ? `已鎖定必開（${underLevel ? `等級 Lv.${lvl} 未達要求 Lv.${reqLvl}，手動強制指定上場` : '點擊切換解除'}）`
              : isPref
              ? `已設為優先（${underLevel ? `等級 Lv.${lvl} 未達要求 Lv.${reqLvl}，手動強制指定上場` : '點擊切換為鎖定必開'}）`
              : underLevel
              ? `等級 Lv.${lvl} 未達要求 Lv.${reqLvl}（點擊仍可手動強制指定優先/鎖定）`
              : '點擊切換：優先上 ➔ 鎖定必開 ➔ 一般補位';
            const titleText = hasMw ? `${baseTitle}｜🍁 楓葉祝福 20` : baseTitle;
            const orderControls = hasMultiClasses
              ? `<span class="shrink-0 inline-flex items-center rounded border border-[var(--border)] bg-[var(--card)] overflow-hidden"><span class="px-1.5 py-1 text-[11px] text-[var(--muted-foreground)] border-r border-[var(--border)] select-none" title="調整此角色在排團時的上場順位">順位</span><button type="button" data-mid="${m.id}" data-cid="${cid}" class="btn-class-pri-up px-2 py-1 text-xs font-bold leading-none text-[var(--muted-foreground)] hover:text-amber-300 hover:bg-amber-500/10 disabled:opacity-25" ${cIdx === 0 ? 'disabled' : ''} title="提高上場順位（往上移）">↑</button><button type="button" data-mid="${m.id}" data-cid="${cid}" class="btn-class-pri-down px-2 py-1 text-xs font-bold leading-none text-[var(--muted-foreground)] hover:text-amber-300 hover:bg-amber-500/10 disabled:opacity-25 border-l border-[var(--border)]" ${cIdx === m.classes.length - 1 ? 'disabled' : ''} title="降低上場順位（往下移）">↓</button></span>`
              : '';
            return `
              <div class="flex items-center gap-1.5 w-full">
                <button data-mid="${m.id}" data-cid="${cid}" ${(lockedInOther || !bossEnabled) ? 'disabled' : ''} class="btn-cycle-pref flex-1 min-w-0 flex items-center justify-between px-2.5 py-1 rounded text-xs border transition text-left ${pillStyle}" title="${titleText}">
                  <span class="truncate"><span class="opacity-75 mr-0.5">${orderBadge}</span>${prefix}${cObj ? cObj.short : cid} <span class="opacity-80">Lv.${lvl}</span></span>${hasMw ? '<span class="shrink-0 ml-1" title="已學楓葉祝福 20">🍁</span>' : ''}
                </button>${orderControls}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.btn-pri-mb-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedMultiJobUid = btn.getAttribute('data-pri-mb-pill');
      renderAll();
    });
  });

  grid.querySelectorAll('.btn-class-pri-up').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveMemberClassPriority(btn.getAttribute('data-mid'), btn.getAttribute('data-cid'), -1);
    });
  });

  grid.querySelectorAll('.btn-class-pri-down').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveMemberClassPriority(btn.getAttribute('data-mid'), btn.getAttribute('data-cid'), 1);
    });
  });

  grid.querySelectorAll('.btn-toggle-must').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      if (activeMultiJob) {
        const cur = getJobMemberPref(activeMultiJob, m);
        setJobMemberPref(activeMultiJob, m, { priorityAttend: !cur.priorityAttend });
        renderAll();
        return;
      }
      m.priorityAttend = !m.priorityAttend;
      saveMembers(state.members);
      renderAll();
    });
  });

  grid.querySelectorAll('.btn-cycle-pref').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const cid = btn.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m || usage.isClassLocked(m.id, cid)) return;
      const underLevel = getClassLevel(m, cid) < getMinLevelForClass(boss, cid);
      if (activeMultiJob) {
        const cur = getJobMemberPref(activeMultiJob, m);
        const isCurrentlyPref = cur.preferredClass === cid && (!underLevel || !!cur.manualPref);
        if (cur.lockedClass === cid) {
          setJobMemberPref(activeMultiJob, m, { lockedClass: null, preferredClass: null, manualPref: false });
        } else if (isCurrentlyPref) {
          setJobMemberPref(activeMultiJob, m, { lockedClass: cid, manualPref: true });
        } else {
          setJobMemberPref(activeMultiJob, m, { preferredClass: cid, manualPref: true, lockedClass: null });
        }
        renderAll();
        return;
      }
      const isCurrentlyPref = m.preferredClass === cid && (!underLevel || !!m.manualPref);
      if (m.lockedClass === cid) {
        m.lockedClass = null;
        m.preferredClass = null;
        m.manualPref = false;
      } else if (isCurrentlyPref) {
        m.lockedClass = cid;
        m.manualPref = true;
      } else {
        m.preferredClass = cid;
        m.manualPref = true;
        m.lockedClass = null;
      }
      saveMembers(state.members);
      renderAll();
    });
  });
}

function getLockedMemberLevel(entry) {
  const member = !entry.isPug && state.members.find(m => m.id === entry.memberId);
  return member && member.classes.includes(entry.classId)
    ? getClassLevel(member, entry.classId)
    : entry.level;
}

function getLockedMemberHasMw20(entry) {
  const member = !entry.isPug && state.members.find(m => m.id === entry.memberId);
  return member && member.classes.includes(entry.classId)
    ? hasClassMw20(member, entry.classId)
    : !!entry.hasMw20;
}

function isSlotCompatibleWithLineup(lineup, dayId, periodId) {
  const realMemberIds = [...new Set((lineup.members || []).filter(item => !item.isPug && item.memberId).map(item => item.memberId))];
  if (realMemberIds.length === 0) return true;
  return realMemberIds.every(mid => {
    const m = state.members.find(x => x.id === mid);
    if (!m) return true;
    return Array.isArray(m.slots?.[dayId]) && m.slots[dayId].includes(periodId);
  });
}

function applyLockExcludeModeChange(newMode) {
  const previousUsage = getLockedUsage();
  const previouslyExcluded = state.members.filter(m => previousUsage.isMemberFullyExcluded(m));
  state.lockExcludeMode = newMode;
  if (state.selectedPreset !== 'custom') {
    applyPreset(state.selectedPreset);
  } else {
    if (state.lockExcludeMode === 'none') {
      state.activeMemberIds = [...new Set([...state.activeMemberIds, ...previouslyExcluded.map(m => m.id)])];
    }
    const u = getLockedUsage();
    state.activeMemberIds = state.activeMemberIds.filter(id => {
      const m = state.members.find(x => x.id === id);
      return m && !u.isMemberFullyExcluded(m);
    });
  }
  renderAll();
}

function updateLockedLineupSlot(lineupId, slotKey) {
  const lineup = state.lockedLineups.find(l => l.id === lineupId);
  if (!lineup) return false;
  let slotLabel = '自訂時段';
  if (slotKey !== 'custom') {
    if (!parseSlotKey(slotKey)) return false;
    slotLabel = formatSlotKeyLabel(slotKey, true);
  }
  lineup.slotKey = slotKey;
  lineup.slotLabel = slotLabel;
  saveLockedLineups(state.lockedLineups);
  return true;
}

function renderLockedLineupsPanel() {
  const container = document.getElementById('lockedLineupsContainer');
  if (!container) return;

  const lineups = state.lockedLineups || [];
  if (lineups.length === 0) {
    container.innerHTML = `
      <div class="bg-[var(--card)] border border-dashed border-[var(--border)] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div class="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
          <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 font-semibold shrink-0">🔒 陣容鎖定功能</span>
          <span>在下方推薦結果中點擊「<strong>🔒 鎖定此陣容</strong>」，即可將該團名單鎖定；切換至其他天或其他時段排團時，會<strong>自動排除已鎖定的玩家角色</strong>！</span>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button id="btnIoLockedLineups" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:opacity-80 transition whitespace-nowrap inline-flex items-center gap-1">
            📤 匯出入鎖定陣容
          </button>
        </div>
      </div>
    `;
    document.getElementById('btnIoLockedLineups')?.addEventListener('click', () => openIoModal('lockedLineups'));
    return;
  }

  const usage = getLockedUsage();
  const totalLockedChars = Array.from(usage.lockedClassesByMember.values()).reduce((acc, arr) => acc + arr.length, 0);
  const remMembers = getEffectiveMembersForPlanning(state.members);
  const remChars = remMembers.reduce((acc, m) => acc + m.classes.length, 0);

  container.innerHTML = `
    <div class="bg-[var(--card)] border border-rose-500/50 rounded-xl p-4 space-y-3.5 shadow-sm overflow-hidden">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border)] pb-3 min-w-0">
        <div class="space-y-1 flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-rose-500 text-white">🔒 已鎖定出團陣容（${lineups.length} 團）</span>
            <span class="text-xs text-rose-300 font-semibold">${state.lockExcludeMode === 'none' ? `試排模式：不排除已鎖定玩家或角色（剩餘 ${remMembers.length} 人 / ${remChars} 角）` : `已排除 ${usage.lockedMemberIds.size} 人 / ${totalLockedChars} 角 ｜ <span class="text-emerald-400">剩餘 ${remMembers.length} 人 / ${remChars} 角</span>`}</span>
          </div>
          <p class="text-xs text-[var(--muted-foreground)]">
            ${state.lockExcludeMode === 'none' ? '可使用已鎖定玩家與角色試排其他突襲王；原鎖定陣容仍保留。切回排除規則即可恢復自動排除。' : '安排其他天或其他時段時，系統已自動排除下方鎖定陣容中的玩家角色，避免重複排班。可隨時點擊「解除鎖定」或暫停排除。'}
          </p>
        </div>
        <div class="flex flex-wrap items-center lg:justify-end gap-2 min-w-0 max-w-full lg:shrink-0">
          <select id="lockExcludeModeSelect" class="w-full sm:w-auto max-w-full min-w-0 truncate px-2.5 py-1.5 rounded-lg text-xs bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)] focus:outline-none">
            <option value="character" ${state.lockExcludeMode === 'character' ? 'selected' : ''}>🎯 排除已鎖角色（分身可排）</option>
            <option value="member" ${state.lockExcludeMode === 'member' ? 'selected' : ''}>👤 排除整位玩家（限排一團）</option>
            <option value="none" ${state.lockExcludeMode === 'none' ? 'selected' : ''}>🧪 不排除（試排模式）</option>
          </select>
          <button id="btnIoLockedLineups" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:opacity-80 transition whitespace-nowrap inline-flex items-center gap-1">
            📤 匯出入鎖定陣容
          </button>
          <button id="btnCopyAllLockedLineups" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 whitespace-nowrap">
            📋 複製全部已鎖定團表
          </button>
          <button id="btnClearAllLockedLineups" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/50 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 whitespace-nowrap">
            🗑️ 解除全部鎖定
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        ${lineups.map((l, idx) => {
          const isEnabled = l.enabled !== false;
          const lockedMwCount = (l.members || []).filter(item => !item.isPug && getLockedMemberHasMw20(item)).length;
          return `
            <div class="p-3.5 rounded-xl border ${isEnabled ? 'border-rose-500/40 bg-[var(--background)]' : 'border-[var(--border)] bg-[var(--background)] opacity-60'} space-y-2.5 min-w-0">
              <div class="flex flex-wrap items-center justify-between gap-2 min-w-0">
                <div class="flex items-center gap-2 flex-1 min-w-0 sm:min-w-[200px]">
                  <span class="px-2 py-0.5 rounded text-xs font-bold shrink-0 ${isEnabled ? 'bg-rose-500/25 text-rose-200 border border-rose-400/50' : 'bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--border)]'}">
                    #${idx + 1}
                  </span>
                  <input type="text" data-lock-id="${l.id}" value="${escapeHtml(l.title)}" class="locked-title-input min-w-0 px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-xs font-bold text-[var(--foreground)] flex-1" title="可點擊修改團名備註" />
                </div>
                <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button data-lock-id="${l.id}" class="btn-toggle-lock-enabled px-2 py-1 rounded text-xs border transition ${
                    isEnabled
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold'
                      : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)]'
                  }" title="切換是否要在排其他團時自動排除此團角色">
                    ${isEnabled ? (state.lockExcludeMode === 'none' ? '試排中・不排除' : '✓ 自動排除中') : '已暫停排除'}
                  </button>
                  <button data-lock-id="${l.id}" class="btn-copy-locked px-2 py-1 rounded text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:opacity-80">
                    複製
                  </button>
                  <button data-lock-id="${l.id}" class="btn-remove-locked px-2 py-1 rounded text-xs border border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/30 font-semibold">
                    🔓 解除
                  </button>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)] min-w-0">
                <label class="flex items-center gap-2 min-w-0 max-w-full">
                  <span class="shrink-0">🕒 時段：</span>
                  <select data-lock-id="${l.id}" aria-label="調整第 ${idx + 1} 團時段" class="locked-slot-select min-w-0 max-w-full truncate px-2 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-amber-300" title="僅列出此陣容全員皆可出席之時段">
                    <option value="custom" ${l.slotKey === 'custom' ? 'selected' : ''}>自訂時段</option>
                    ${!['custom', ...DAYS.flatMap(d => PERIODS.map(p => `${d.id}_${p.id}`))].includes(l.slotKey) ? '<option value="" selected disabled>原時段（請重新選擇）</option>' : ''}
                    ${DAYS.map(day => {
                      const matchingPeriods = PERIODS.filter(period => {
                        const key = `${day.id}_${period.id}`;
                        return key === l.slotKey || isSlotCompatibleWithLineup(l, day.id, period.id);
                      });
                      if (matchingPeriods.length === 0) return '';
                      return `<optgroup label="${day.fullLabel}">${matchingPeriods.map(period => {
                        const key = `${day.id}_${period.id}`;
                        const compat = isSlotCompatibleWithLineup(l, day.id, period.id);
                        const suffix = !compat && key === l.slotKey ? '（原選・部分未勾）' : '';
                        return `<option value="${key}" ${l.slotKey === key ? 'selected' : ''}>${day.fullLabel} ${period.timeRange}${suffix}</option>`;
                      }).join('')}</optgroup>`;
                    }).join('')}
                  </select>
                </label>
                <div class="flex flex-wrap items-center gap-1.5">
                  ${lockedMwCount > 0 ? `<span class="px-1.5 py-0.5 rounded text-[11px] bg-amber-500/20 text-amber-200 border border-amber-500/40 font-semibold whitespace-nowrap">🍁 楓祝20×${lockedMwCount}</span>` : ''}
                  <span class="text-[11px] break-words">${l.compSig}</span>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-1.5">
                ${(l.members || []).map(item => {
                  const hasMw = !item.isPug && getLockedMemberHasMw20(item);
                  return `
                    <div class="px-2.5 py-1.5 rounded border ${item.isPug ? 'border-fuchsia-400/60 bg-fuchsia-500/10' : 'border-[var(--border)] bg-[var(--card)]'} flex items-center justify-between gap-1.5">
                      <span class="text-xs font-bold ${item.isPug ? 'text-fuchsia-200' : 'text-[var(--foreground)]'} truncate" title="${escapeHtml(item.memberName)}">${escapeHtml(item.memberName)}</span>
                      <span class="px-1.5 py-0.5 rounded text-[11px] border shrink-0 whitespace-nowrap ${item.badge || CLASS_MAP[item.classId]?.badge || ''}">${item.classShort}${item.isPug ? '' : ` Lv.${getLockedMemberLevel(item)}`}${hasMw ? ' 🍁20' : ''}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  document.getElementById('lockExcludeModeSelect')?.addEventListener('change', (e) => {
    applyLockExcludeModeChange(e.target.value);
  });

  document.getElementById('btnIoLockedLineups')?.addEventListener('click', () => openIoModal('lockedLineups'));

  document.getElementById('btnClearAllLockedLineups')?.addEventListener('click', () => {
    state.lockedLineups = [];
    saveLockedLineups(state.lockedLineups);
    if (state.selectedPreset !== 'custom') {
      applyPreset(state.selectedPreset);
    } else {
      state.activeMemberIds = state.members.map(m => m.id);
    }
    renderAll();
  });

  document.getElementById('btnCopyAllLockedLineups')?.addEventListener('click', () => {
    const blocks = lineups.map((l, i) => {
      const header = [
        `📢 **【${l.title || `第 ${i + 1} 團`}】**`,
        `🎯 目標：**${l.bossName}**`,
        `🕒 時段：${l.slotLabel}`,
        `📋 陣容配置（${(l.members || []).length}角色）：`
      ];
      (l.members || []).forEach((m, idx) => {
        if (m.isPug) {
          header.push(`${idx + 1}. **📢 外找路人** ➔ ${m.className}`);
        } else {
          const mwNote = getLockedMemberHasMw20(m) ? ' [🍁楓祝20]' : '';
          header.push(`${idx + 1}. **${m.memberName}** ➔ ${m.className} (Lv.${getLockedMemberLevel(m)})${mwNote}`);
        }
      });
      return header.join('\n');
    });
    showCopyModal(blocks.join('\n\n====================\n\n'));
  });

  container.querySelectorAll('.locked-title-input').forEach(inp => {
    inp.addEventListener('change', () => {
      const lid = inp.getAttribute('data-lock-id');
      const found = state.lockedLineups.find(x => x.id === lid);
      if (found) {
        found.title = inp.value.trim() || found.title;
        saveLockedLineups(state.lockedLineups);
        renderAll();
      }
    });
  });

  container.querySelectorAll('.locked-slot-select').forEach(select => {
    select.addEventListener('change', () => {
      if (updateLockedLineupSlot(select.getAttribute('data-lock-id'), select.value)) renderAll();
    });
  });

  container.querySelectorAll('.btn-toggle-lock-enabled').forEach(btn => {
    btn.addEventListener('click', () => {
      const lid = btn.getAttribute('data-lock-id');
      const found = state.lockedLineups.find(x => x.id === lid);
      if (found) {
        found.enabled = found.enabled === false ? true : false;
        saveLockedLineups(state.lockedLineups);
        if (state.selectedPreset !== 'custom') applyPreset(state.selectedPreset);
        renderAll();
      }
    });
  });

  container.querySelectorAll('.btn-copy-locked').forEach(btn => {
    btn.addEventListener('click', () => {
      const lid = btn.getAttribute('data-lock-id');
      const l = state.lockedLineups.find(x => x.id === lid);
      if (!l) return;
      const lines = [
        `📢 **【${l.title}】**`,
        `🎯 目標：**${l.bossName}**`,
        `🕒 時段：${l.slotLabel}`,
        `📋 陣容配置（${(l.members || []).length}角色）：`
      ];
      (l.members || []).forEach((m, idx) => {
        if (m.isPug) {
          lines.push(`${idx + 1}. **📢 外找路人** ➔ ${m.className}`);
        } else {
          const mwNote = getLockedMemberHasMw20(m) ? ' [🍁楓祝20]' : '';
          lines.push(`${idx + 1}. **${m.memberName}** ➔ ${m.className} (Lv.${getLockedMemberLevel(m)})${mwNote}`);
        }
      });
      showCopyModal(lines.join('\n'));
    });
  });

  container.querySelectorAll('.btn-remove-locked').forEach(btn => {
    btn.addEventListener('click', () => {
      const lid = btn.getAttribute('data-lock-id');
      state.lockedLineups = state.lockedLineups.filter(x => x.id !== lid);
      saveLockedLineups(state.lockedLineups);
      if (state.selectedPreset !== 'custom') {
        applyPreset(state.selectedPreset);
      } else {
        const u = getLockedUsage();
        state.activeMemberIds = state.members.filter(m => !u.isMemberFullyExcluded(m)).map(m => m.id);
      }
      renderAll();
    });
  });
}

const DISCORD_BOSS_META = {
  zakum: { icon: '🔥', label: '普通炎魔' },
  pap: { icon: '⏰', label: '普通拉圖斯' },
  hpap: { icon: '⏱️', label: '困難拉圖斯' },
  krexel: { icon: '🌳', label: '普通樹王' },
  horntail: { icon: '🐉', label: '闇黑龍王' },
  butterfly: { icon: '🦋', label: '蝴蝶王' }
};

const DISCORD_CLASS_META = {
  nl: { icon: '🌟', short: '夜使' },
  shad: { icon: '🗡️', short: '暗影' },
  bm: { icon: '🏹', short: '箭神' },
  mm: { icon: '🎯', short: '神射' },
  bs: { icon: '✨', short: '主教' },
  il: { icon: '❄️', short: '冰雷' },
  fp: { icon: '🔥', short: '火毒' },
  dk: { icon: '🛡️', short: '黑騎' },
  hero: { icon: '⚔️', short: '英雄' },
  pala: { icon: '🛡️', short: '聖騎' },
  bucc: { icon: '👊', short: '拳霸' },
  cors: { icon: '🔫', short: '槍神' },
  sm: { icon: '⚔️', short: '聖魂' },
  fw: { icon: '🔥', short: '烈焰' },
  wb: { icon: '🍃', short: '破風' },
  nw: { icon: '🌙', short: '暗夜' },
  st: { icon: '⚡', short: '閃雷' }
};

function getTaiwanArtaleWeekInfo(now = new Date()) {
  const twMs = now.getTime() + 8 * 3600 * 1000;
  const twDate = new Date(twMs);
  const dow = twDate.getUTCDay(); // 0=Sun..6=Sat
  const offsetFromTue = (dow - 2 + 7) % 7;
  const tueUtcMs = Date.UTC(twDate.getUTCFullYear(), twDate.getUTCMonth(), twDate.getUTCDate() - offsetFromTue);
  const dayNames = ['日', '一', '二', '三', '四', '五', '六'];
  const dayIdByDow = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const byDayId = {};
  for (let i = 0; i < 7; i++) {
    const ms = tueUtcMs + i * 86400 * 1000;
    const d = new Date(ms);
    const month = d.getUTCMonth() + 1;
    const date = d.getUTCDate();
    const mm = String(month).padStart(2, '0');
    const dd = String(date).padStart(2, '0');
    const dayChar = dayNames[d.getUTCDay()];
    const dayId = dayIdByDow[d.getUTCDay()];
    byDayId[dayId] = {
      year: d.getUTCFullYear(),
      month,
      date,
      mmdd: `${mm}/${dd}`,
      md: `${month}/${date}`,
      dayChar,
      label: `${mm}/${dd}(${dayChar})`,
      shortLabel: `${month}/${date}(${dayChar})`
    };
  }
  return {
    rangeLabel: `${byDayId.tue.md}(二)～${byDayId.mon.md}(一)`,
    byDayId
  };
}

function resolveDiscordSlotDateTime(slotKey, slotLabel, weekInfo) {
  const info = weekInfo || getTaiwanArtaleWeekInfo();
  let dayId = null;
  let startMin = null;
  let endMin = null;

  const parsed = parseSlotKey(slotKey);
  if (parsed) {
    dayId = parsed.dayId;
    startMin = parsed.startMin;
    endMin = parsed.endMin;
  } else if (slotLabel) {
    const dayMatch = String(slotLabel).match(/週?([一二三四五六日])/);
    const charToId = { '一': 'mon', '二': 'tue', '三': 'wed', '四': 'thu', '五': 'fri', '六': 'sat', '日': 'sun' };
    if (dayMatch) dayId = charToId[dayMatch[1]] || null;
    const timeMatch = String(slotLabel).match(/(隔日)?(\d{1,2}):(\d{2})\s*[-–~]\s*(隔日)?(\d{1,2}):(\d{2})/);
    if (timeMatch) {
      startMin = Number(timeMatch[2]) * 60 + Number(timeMatch[3]) + (timeMatch[1] ? 1440 : 0);
      endMin = Number(timeMatch[5]) * 60 + Number(timeMatch[6]) + (timeMatch[4] ? 1440 : 0);
    }
  }

  const dayMeta = dayId ? info.byDayId[dayId] : null;
  if (!dayMeta || startMin === null || endMin === null) {
    return {
      dateTimeText: slotLabel || '待定',
      unixStart: null
    };
  }
  const startText = formatMinutesLabel(startMin);
  const endText = formatMinutesLabel(endMin);
  const utcStartMs = Date.UTC(dayMeta.year, dayMeta.month - 1, dayMeta.date, 0, startMin, 0) - 8 * 3600 * 1000;
  return {
    dateTimeText: `${dayMeta.label} ${startText}–${endText}`,
    unixStart: Math.floor(utcStartMs / 1000)
  };
}

function formatDiscordBossBlock(boss, slotKey, slotLabel, parties, extra = {}) {
  const weekInfo = extra.weekInfo || getTaiwanArtaleWeekInfo();
  const bossMeta = DISCORD_BOSS_META[boss?.id] || { icon: '🎯', label: boss?.name || '突襲王' };
  const dt = resolveDiscordSlotDateTime(slotKey, slotLabel, weekInfo);
  const tsText = dt.unixStart ? `（<t:${dt.unixStart}:R>）` : '';

  const lines = [
    `### ${bossMeta.icon} ${bossMeta.label}`,
    `🕗 **${dt.dateTimeText}**${tsText}`
  ];

  const partyList = Array.isArray(parties) ? parties : [];
  const targetPerParty = boss?.id === 'horntail' ? 6 : (boss?.idealSize || 6);

  partyList.forEach((p, pIdx) => {
    const asn = p.assignment || [];
    const guildItems = asn
      .filter(a => !a.member.isPug)
      .sort((a, b) => (b.level || getClassLevel(b.member, b.classId)) - (a.level || getClassLevel(a.member, a.classId)));
    const pugItems = asn.filter(a => a.member.isPug);
    const partyPrefix = partyList.length > 1 ? `第 ${pIdx + 1} 隊 ` : '';
    lines.push(`**👥 ${partyPrefix}公會角色（${guildItems.length}/${targetPerParty} 角）**`);

    guildItems.forEach(item => {
      const cMeta = DISCORD_CLASS_META[item.classId] || { icon: '⚔️', short: item.classObj?.short || item.classId };
      const lvl = item.level || getClassLevel(item.member, item.classId);
      const charName = getClassName(item.member, item.classId);
      const displayName = charName || item.member.name;
      const isMain = !item.isDualSecondary && ((item.member.mainClass || item.member.classes?.[0]) === item.classId);
      const hasMw = hasClassMw20(item.member, item.classId);
      const badges = `${hasMw ? ' 🍁' : ''}${isMain ? (hasMw ? '★' : ' ★') : ''}${item.isDualSecondary ? ' (雙開)' : ''}`;
      const did = getMemberDiscordId(item.member);
      const mention = did
        ? `　<@${did}>`
        : (charName && charName !== item.member.name ? `（${item.member.name}）` : '');
      lines.push(`${cMeta.icon} \`${cMeta.short} Lv.${lvl}\` **${displayName}**${badges}${mention}`);
    });

    if (pugItems.length > 0) {
      const pugCounts = new Map();
      pugItems.forEach(a => {
        const cname = a.classObj?.name ? a.classObj.name.replace(/\s*\(.*?\)/, '') : (a.classObj?.short || a.classId);
        pugCounts.set(cname, (pugCounts.get(cname) || 0) + 1);
      });
      lines.push('');
      lines.push(`**📢 需要外找 ${pugItems.length} 人**`);
      pugCounts.forEach((cnt, cname) => {
        lines.push(`• ${cname} × ${cnt}`);
      });
    }
  });

  const warnings = [];
  const allAsn = partyList.flatMap(p => p.assignment || []);
  if (boss?.id === 'zakum') {
    if (allAsn.some(a => !a.member.isPug && (a.level || getClassLevel(a.member, a.classId)) < ZAKUM_EXP_MIN_LEVEL)) {
      warnings.push('Lv.125～134 的角色可打寶，無經驗');
    }
    const singleTargetCount = allAsn.filter(a => a.classObj && !a.classObj.hasAoe).length;
    if (singleTargetCount >= 4) {
      warnings.push('單體職業太多（4 位以上），炎魔建議多帶多體');
    }
  }
  if (extra.shortDurationWarning) warnings.push('共同時段偏短，請留意通關時間');
  if (extra.sameDayZakumConflict) warnings.push('與其他炎魔場次排在同一天');
  if (extra.sameDayMemberConflict) warnings.push('部分成員當日已排其他王團');

  if (warnings.length > 0) {
    lines.push('');
    lines.push('**⚠️ 請注意**');
    warnings.forEach(w => lines.push(`• ${w}`));
  }

  return lines.join('\n');
}

function formatMultiBossPlanDiscord(plan, orderedEntries) {
  const weekInfo = getTaiwanArtaleWeekInfo();
  const list = orderedEntries || (plan.scheduled || []).map((res, idx) => ({ res, origIdx: idx }));
  const completedRuns = [];
  const failedRuns = [];
  list.forEach(item => {
    const { res } = item;
    const parties = res.parties || [];
    const canRun = res.boss?.id === 'pap'
      ? !res.noCommonTime && parties.some(p => (p.assignment?.length || 0) >= res.boss.minSize)
      : parties.length > 0;
    (canRun ? completedRuns : failedRuns).push(item);
  });

  const mentionIds = [];
  const seenMention = new Set();
  const humanIds = new Set();
  completedRuns.forEach(({ res }) => {
    (res.parties || []).forEach(p => {
      (p.assignment || []).forEach(a => {
        if (a.member.isPug) return;
        const mid = a.member.baseMemberId || a.member.id;
        humanIds.add(mid);
        const did = getMemberDiscordId(a.member);
        if (did && !seenMention.has(did)) {
          seenMention.add(did);
          mentionIds.push(did);
        }
      });
    });
  });

  const headerLines = ['📢 **本週組隊排程出爐！**'];
  if (mentionIds.length > 0) {
    headerLines.push(mentionIds.map(id => `<@${id}>`).join(' '));
  }
  headerLines.push(`### 📅 本週組隊｜${weekInfo.rangeLabel}`);
  headerLines.push(`共 **${completedRuns.length}** 場・**${humanIds.size}** 位成員參加`);
  headerLines.push('');

  completedRuns.forEach(({ res }) => {
    const bossMeta = DISCORD_BOSS_META[res.boss?.id] || { icon: '🎯', label: res.boss?.name || '突襲王' };
    const dt = resolveDiscordSlotDateTime(res.resolvedSlotKey || res.slotKey, res.slotLabel, weekInfo);
    const allAsn = (res.parties || []).flatMap(p => p.assignment || []);
    const guildAssignments = allAsn.filter(a => !a.member.isPug);
    const guildCount = new Set(guildAssignments.map(a => a.member.baseMemberId || a.member.id)).size;
    const pugCount = allAsn.length - guildAssignments.length;
    const dualText = guildAssignments.length > guildCount ? `（${guildAssignments.length} 角）` : '';
    const pugText = pugCount > 0 ? `・外找 ${pugCount}` : '';
    const countText = `${guildCount} 位成員${dualText}${pugText}`;
    headerLines.push(`\`${dt.dateTimeText}\` ${bossMeta.icon} **${bossMeta.label}**　${countText}`);
  });
  headerLines.push('-# 時間為台灣時間｜要請假或有問題，請告訴管理員');

  const blocks = [headerLines.join('\n')];
  completedRuns.forEach(({ res }) => {
    blocks.push(formatDiscordBossBlock(res.boss, res.resolvedSlotKey || res.slotKey, res.slotLabel, res.parties, {
      weekInfo,
      shortDurationWarning: res.shortDurationWarning,
      sameDayZakumConflict: res.sameDayZakumConflict,
      sameDayMemberConflict: res.sameDayMemberConflict
    }));
  });

  if (failedRuns.length > 0) {
    const failLines = ['### ❌ 本週無法成團'];
    failedRuns.forEach(({ res }) => {
      const bossMeta = DISCORD_BOSS_META[res.boss?.id] || { icon: '🎯', label: res.boss?.name || '突襲王' };
      failLines.push(`**${bossMeta.icon} ${bossMeta.label}**`);
      if (res.boss?.id === 'pap') {
        const dt = resolveDiscordSlotDateTime(res.resolvedSlotKey || res.slotKey, res.slotLabel, weekInfo);
        const reason = res.noCommonTime ? '尚無共同時段' : `未達成團門檻（至少需 ${res.boss.minSize} 個角色）`;
        failLines.push(`${dt.dateTimeText}：${reason}`);
      } else {
        failLines.push(`${res.slotLabel || '尚無共同時段'}：人數或必要職業不足（需 ${res.targetSize || 6} 人）`);
      }
    });
    blocks.push(failLines.join('\n'));
  }

  return blocks.join('\n');
}

function formatDiscordText(title, bossName, slotText, assignment, extra = {}) {
  const boss = extra.boss || BOSSES.find(b => b.name === bossName) || { id: '', name: bossName, idealSize: assignment.length };
  const weekInfo = getTaiwanArtaleWeekInfo();
  const block = formatDiscordBossBlock(boss, extra.slotKey || '', slotText, [{ assignment }], { ...extra, weekInfo });
  return `${block}\n-# 時間為台灣時間｜要請假或有問題，請告訴管理員`;
}

function showCopyModal(text) {
  const modal = document.getElementById('copyModal');
  const textarea = document.getElementById('copyTextarea');
  textarea.value = text;
  modal.classList.remove('hidden');
  textarea.select();
  try {
    navigator.clipboard.writeText(text);
  } catch (e) {}
}

function renderResults() {
  if (state.plannerMode === 'multi') {
    renderMultiBossResults();
    return;
  }
  const container = document.getElementById('resultsContainer');
  const boss = BOSSES.find(b => b.id === state.selectedBossId);
  const presetSelect = document.getElementById('presetSlotSelect');
  const rawSlotLabel = presetSelect.options[presetSelect.selectedIndex]?.text || '自訂時段';
  const slotLabel = rawSlotLabel.replace(/（.*）$/, '');

  const runCount = getRequestedRunCount(state.partyMode);
  if (runCount >= 2) {
    const splitPlans = runCount === 2 ? computeTwoPartySplits() : computeThreePartySplits(runCount);
    const unitLabel = `${RUN_COUNT_CN[runCount] || runCount}團`;
    if (splitPlans.length === 0) {
      container.innerHTML = `
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 text-center space-y-2">
          <p class="text-sm font-semibold text-[var(--foreground)]">目前可用人數或剩餘未鎖定職業不足以拆成符合條件的 ${runCount} 隊</p>
          <p class="text-xs text-[var(--muted-foreground)]">建議切換其他熱門時段、解除部分已鎖定陣容，或勾選允許外找／放寬職業限制條件。</p>
        </div>
      `;
      return;
    }

    const visibleSplitPlans = (state.showAllSplitPlans || splitPlans.length <= 3)
      ? splitPlans
      : splitPlans.slice(0, 3);
    const hiddenSplitCount = splitPlans.length - visibleSplitPlans.length;
    const toggleMoreSplitHtml = splitPlans.length > 3
      ? `<div class="flex justify-center pt-1">
           <button id="btnToggleMoreSplitPlans" type="button" class="px-4 py-2 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-amber-500/60 hover:text-amber-300 transition">
             ${state.showAllSplitPlans ? `收合備選${unitLabel}配法（僅顯示前 3 組） ▲` : `展開其餘 ${hiddenSplitCount} 組${unitLabel}配法（共 ${splitPlans.length} 組） ▼`}
           </button>
         </div>`
      : '';

    const getPlanParties = (plan) => plan.parties || [plan.party1, plan.party2, plan.party3, plan.party4, plan.party5].filter(Boolean);
    const getSplitAutoTimes = (parties) => {
      if (state.selectedPreset !== 'custom') return parties.map(() => null);
      const durOpts = { minDurationMin: boss.minDurationMin || 60, idealDurationMin: boss.idealDurationMin || 60 };
      if (boss.id === 'zakum') {
        const infos = parties.map(pt => findCommonTimeSlotsForAssignment(pt.assignment, null, null, durOpts));
        const zakItems = parties.map((pt, idx) => ({ itemRef: idx, autoTimeInfo: infos[idx] }));
        const assignedMap = assignDistinctZakumAutoTimes(zakItems);
        return infos.map((info, idx) => {
          const res = assignedMap.get(idx);
          if (res && res.chosen) {
            return {
              ...info,
              primary: res.chosen,
              primarySlotKey: res.chosen.key,
              primaryLabel: res.chosen.label,
              sameDayZakumConflict: Boolean(res.isSameDayConflict),
              shortDurationWarning: Boolean(res.isShortDuration)
            };
          }
          return { ...info, sameDayZakumConflict: false };
        });
      }
      const usedKeys = new Set();
      return parties.map(pt => {
        const info = findCommonTimeSlotsForAssignment(pt.assignment, usedKeys, null, durOpts);
        if (info.primary) usedKeys.add(info.primary.key);
        return info;
      });
    };

    container.innerHTML = visibleSplitPlans.map((plan, pIdx) => {
      const parties = getPlanParties(plan);
      const teamCount = parties.length;
      const planUnitLabel = `${RUN_COUNT_CN[teamCount] || teamCount}團`;
      const memberGridCols = teamCount >= 3 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3';
      const splitGridCols = (teamCount === 2 || teamCount === 4) ? 'lg:grid-cols-2' : 'lg:grid-cols-3';
      const autoTimes = getSplitAutoTimes(parties);
      const renderPartyTable = (partyObj, partyTitle, teamIdx) => {
        const autoInfo = autoTimes[teamIdx];
        const durText = autoInfo?.primary ? formatDurationHoursText(autoInfo.primary.duration) : '';
        const autoBadgeHtml = autoInfo
          ? (autoInfo.primary
              ? (autoInfo.shortDurationWarning
                  ? `<div class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/40">⚠️ ${autoInfo.primaryLabel}（僅 ${durText}，炎魔建議 1.5~2 小時${autoInfo.sameDayZakumConflict ? '，且與其他炎魔同日' : ''}）</div>`
                  : autoInfo.sameDayZakumConflict
                  ? `<div class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/40">⚠️ ${autoInfo.primaryLabel}（與其他炎魔同日）</div>`
                  : `<div class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-500/40" title="${autoInfo.allLabels.length > 1 ? `全員共同有空：${autoInfo.allLabels.join('、')}` : ''}">🕒 建議：${autoInfo.primaryLabel}</div>`)
              : `<div class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/40">⚠️ ${autoInfo.primaryLabel}</div>`)
          : '';
        return `
        <div class="split-party-card bg-[var(--background)] border border-[var(--border)] rounded-lg p-3.5 space-y-2.5 lg:space-y-0">
          <div class="space-y-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-[var(--foreground)] whitespace-nowrap">${partyTitle}</span>
              <button data-plan-idx="${pIdx}" data-team-idx="${teamIdx}" class="btn-lock-split-single shrink-0 whitespace-nowrap px-2 py-0.5 rounded text-xs font-semibold border border-rose-500/50 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30">
                🔒 鎖定此隊
              </button>
            </div>
            <div class="text-xs text-amber-400 font-medium leading-relaxed">${partyObj.compSig}</div>
            ${autoBadgeHtml}
          </div>
          <div class="flex flex-wrap content-start gap-1.5">
            ${partyObj.tags.map(t => `<span class="px-2 py-0.5 rounded text-xs bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${t}</span>`).join('')}
          </div>
          <div class="grid ${memberGridCols} content-start gap-2 pt-1">
            ${partyObj.assignment.map(item => {
              const hasMw = !item.member.isPug && hasClassMw20(item.member, item.classId);
              const charName = !item.member.isPug ? getClassName(item.member, item.classId) : '';
              const fullTitle = charName ? `${item.member.name} (${charName})` : item.member.name;
              return `
                <div class="p-2 rounded border border-[var(--border)] bg-[var(--card)] flex items-center justify-between gap-1.5">
                  <span class="text-xs font-semibold truncate ${item.member.isPug ? 'text-fuchsia-300 font-bold' : 'text-[var(--foreground)]'}" title="${escapeHtml(fullTitle)}">${escapeHtml(item.member.name)}${charName ? ` <span class="font-normal text-[11px] text-[var(--muted-foreground)]">(${escapeHtml(charName)})</span>` : ''}</span>
                  <span class="px-2 py-0.5 rounded text-xs border shrink-0 whitespace-nowrap ${item.classObj.badge}">${item.classObj.short} Lv.${item.level || getClassLevel(item.member, item.classId)}${hasMw ? ' 🍁20' : ''}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      };

      return `
        <div class="bg-[var(--card)] border ${pIdx === 0 ? 'border-amber-500/60' : 'border-[var(--border)]'} rounded-xl p-5 space-y-4">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-[var(--foreground)]">${plan.title}</h3>
              <p class="text-xs text-[var(--muted-foreground)]">${plan.subtitle}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button data-plan-idx="${pIdx}" class="btn-lock-split-both shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/60 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30">
                🔒 同時鎖定${planUnitLabel}
              </button>
              <button data-plan-idx="${pIdx}" class="btn-copy-split shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90">
                ${boss.id === 'horntail' && teamCount === 2 ? '複製 12 人遠征名單 (Discord)' : `複製${planUnitLabel}名單 (Discord)`}
              </button>
            </div>
          </div>
          <div class="grid grid-cols-1 ${splitGridCols} gap-4">
            ${parties.map((partyObj, tIdx) => renderPartyTable(partyObj, `🚩 第 ${tIdx + 1} 隊配置`, tIdx)).join('')}
          </div>
        </div>
      `;
    }).join('') + toggleMoreSplitHtml;

    document.getElementById('btnToggleMoreSplitPlans')?.addEventListener('click', () => {
      state.showAllSplitPlans = !state.showAllSplitPlans;
      renderResults();
    });

    container.querySelectorAll('.btn-copy-split').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = splitPlans[Number(btn.getAttribute('data-plan-idx'))];
        const parties = getPlanParties(p);
        const autoTimes = getSplitAutoTimes(parties);
        if (boss.id === 'horntail' && parties.length === 2) {
          const sl0 = autoTimes[0]?.primary ? autoTimes[0].primaryLabel : slotLabel;
          const sl1 = autoTimes[1]?.primary ? autoTimes[1].primaryLabel : slotLabel;
          const t1 = formatDiscordText('第 1 隊 (6人)', boss.name, sl0, parties[0].assignment);
          const t2 = formatDiscordText('第 2 隊 (6人)', boss.name, sl1, parties[1].assignment);
          const totalCount = parties[0].assignment.length + parties[1].assignment.length;
          const header = `🐉 **【Artale 闇黑龍王 12 人遠征隊出團表】**\n🎯 目標：**${boss.name}**\n🕒 時段：${sl0}\n👥 總出團人數：${totalCount} / 12 人\n────────────────────────`;
          showCopyModal(`${header}\n\n${t1}\n\n${t2}`);
        } else {
          const blocks = parties.map((pt, idx) => {
            const sl = autoTimes[idx]?.primary ? autoTimes[idx].primaryLabel : slotLabel;
            return formatDiscordText(`第${idx + 1}隊`, boss.name, sl, pt.assignment);
          });
          showCopyModal(blocks.join('\n\n'));
        }
      });
    });

    container.querySelectorAll('.btn-lock-split-single').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = splitPlans[Number(btn.getAttribute('data-plan-idx'))];
        const teamIdx = Number(btn.getAttribute('data-team-idx'));
        const parties = getPlanParties(p);
        const autoTimes = getSplitAutoTimes(parties);
        const partyObj = parties[teamIdx];
        if (partyObj) {
          const info = autoTimes[teamIdx];
          const lockKey = info?.primary ? info.primarySlotKey : state.selectedPreset;
          const lockLabel = info?.primary ? info.primaryLabel : slotLabel;
          lockLineup(boss, lockKey, lockLabel, partyObj.compSig, partyObj.assignment, `第${teamIdx + 1}隊`);
        }
      });
    });

    container.querySelectorAll('.btn-lock-split-both').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = splitPlans[Number(btn.getAttribute('data-plan-idx'))];
        const parties = getPlanParties(p);
        const autoTimes = getSplitAutoTimes(parties);
        parties.forEach((pt, idx) => {
          const info = autoTimes[idx];
          const lockKey = info?.primary ? info.primarySlotKey : state.selectedPreset;
          const lockLabel = info?.primary ? info.primaryLabel : slotLabel;
          lockLineup(boss, lockKey, lockLabel, pt.compSig, pt.assignment, `第${idx + 1}隊`);
        });
      });
    });
    return;
  }

  const { groups, totalAssignments, activeMembers, mw20FallbackUsed } = computeAllSinglePartyOptions();

  if (groups.length === 0) {
    container.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 text-center space-y-2">
        <p class="text-sm font-semibold text-[var(--foreground)]">找不到符合目前篩選條件的組隊排列組合</p>
        <p class="text-xs text-[var(--muted-foreground)]">請確認剩餘未鎖定團員、角色等級是否達到 ${boss.name} 要求（${boss.minLevel > 1 ? `需 Lv.${boss.minLevel} 以上` : '無等級限制'}），或勾選「📢 允許外找 1 個職業」/ 放寬職業必備條件。</p>
      </div>
    `;
    return;
  }

  const mw20FallbackNote = (state.preferMw20 && mw20FallbackUsed)
    ? `<div class="bg-amber-500/10 border border-amber-500/40 rounded-xl p-3 text-xs text-amber-300">
         ⚠️ <strong>楓葉祝福 20 提示：</strong>目前出席名單與未鎖定職業中尚無具備「<strong>🍁 楓葉祝福 20</strong>」的角色，以下顯示不含楓祝 20 的替代陣容（可前往「3. 團員職業與時間設定」標記角色楓祝 20，或切換含 🍁 的時段）。
       </div>`
    : '';

  const extraNote = boss.id === 'horntail'
    ? `<div class="bg-purple-500/15 border border-purple-500/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
         <div class="space-y-1">
           <div class="text-sm font-bold text-purple-200 flex items-center gap-2">
             <span>🐉</span> 闇黑龍王為 12 人遠征隊編制（2 隊協同作戰）
           </div>
           <div class="text-xs text-purple-300/90 leading-relaxed">
             目前處於「單隊模式（6 人）」，僅展示單隊 6 人最佳試打配置；強烈建議切換至「<strong>龍王 12 人遠征隊模式</strong>」，系統將自動為您從出席名單中挑選 12 人並分配至第 1 隊與第 2 隊！
           </div>
         </div>
         <button id="btnSwitchToTwoRuns" class="shrink-0 px-4 py-2 rounded-lg text-xs font-bold bg-purple-500 text-white hover:bg-purple-600 transition shadow">
           切換至 12 人遠征隊 (2 隊) ➔
         </button>
       </div>`
    : activeMembers.length > 6
    ? `<div class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
         <div class="text-xs text-amber-300">
           💡 <strong>提示：</strong>目前時段共有 <strong>${activeMembers.length} 人</strong>可出席（超過 1 隊 6 人上限）。以下列出從 ${activeMembers.length} 人中挑出 6 人的最佳排列組合；您可直接點擊「<strong>🔒 鎖定此陣容</strong>」排定第 1 團，剩下的團員與分身就會自動留給下一團！
         </div>
         <button id="btnSwitchToTwoRuns" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 text-black hover:opacity-90">
           切換看雙團方案 ➔
         </button>
       </div>`
    : '';

  const headerSummary = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
      <div class="space-y-0.5">
        <h3 class="text-sm font-bold text-[var(--foreground)]">
          🎯 ${boss.name} — 共計算出 <span class="text-amber-400">${totalAssignments}</span> 種角色分配方案（歸納為 <span class="text-emerald-400">${groups.length}</span> 種職業陣容）
        </h3>
        <p class="text-xs text-[var(--muted-foreground)]">
          決定好某個排法後，點擊右側「<strong class="text-rose-300">🔒 鎖定此陣容</strong>」即可將該隊成員角色鎖定，切換至其他天或其他時段時會自動排除他們！
        </p>
      </div>
    </div>
  `;

  const groupCards = groups.slice(0, 12).map((g, idx) => {
    const isExpanded = state.expandedGroupKey === g.compSig || (state.expandedGroupKey === null && idx === 0);
    const topVariant = g.variants[0];

    return `
      <div class="bg-[var(--card)] border ${idx === 0 ? 'border-amber-500/60' : 'border-[var(--border)]'} rounded-xl p-4 space-y-3">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded text-xs font-bold ${idx === 0 ? 'bg-amber-500 text-black' : 'bg-[var(--background)] text-[var(--muted-foreground)] border border-[var(--border)]'}">
                ${idx === 0 ? '🏆 最佳推薦陣容 #1' : `陣容選項 #${idx + 1}`}
              </span>
              <span class="text-sm font-bold text-[var(--foreground)]">${g.compSig}</span>
              <span class="text-xs text-[var(--muted-foreground)]">（共有 ${g.variants.length} 種人員調度排法）</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${g.tags.map(t => `<span class="px-2 py-0.5 rounded text-xs bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${t}</span>`).join('')}
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button data-comp="${g.compSig}" class="btn-toggle-variants px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--background)] hover:opacity-80">
              ${isExpanded ? '收合排法 ▲' : `展開全部 ${g.variants.length} 種排法 ▼`}
            </button>
          </div>
        </div>

        <div class="space-y-2 pt-1">
          ${(isExpanded ? g.variants.slice(0, 10) : [topVariant]).map((v, vIdx) => {
            const activeIdsInVariant = new Set(v.assignment.map(a => a.member.id));
            const benchMembers = activeMembers.filter(m => !activeIdsInVariant.has(m.id));
            const durOpts = { minDurationMin: boss.minDurationMin || 60, idealDurationMin: boss.idealDurationMin || 60 };
            const autoTimeInfo = state.selectedPreset === 'custom' ? findCommonTimeSlotsForAssignment(v.assignment, null, null, durOpts) : null;
            const durText = autoTimeInfo?.primary ? formatDurationHoursText(autoTimeInfo.primary.duration) : '';
            const autoBadgeHtml = autoTimeInfo
              ? (autoTimeInfo.primary
                  ? (autoTimeInfo.shortDurationWarning
                      ? `<span class="px-1.5 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/40">⚠️ ${autoTimeInfo.primaryLabel}（僅 ${durText}，炎魔建議 1.5~2 小時）</span>`
                      : `<span class="px-1.5 py-0.5 rounded text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-500/40" title="${autoTimeInfo.allLabels.length > 1 ? `全員共同有空：${autoTimeInfo.allLabels.join('、')}` : ''}">🕒 建議：${autoTimeInfo.primaryLabel}</span>`)
                  : `<span class="px-1.5 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-500/40">⚠️ ${autoTimeInfo.primaryLabel}</span>`)
              : '';
            return `
              <div class="p-3 rounded-lg bg-[var(--background)] border border-[var(--border)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div class="space-y-1.5 flex-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-xs font-semibold text-[var(--muted-foreground)]">排法 ${vIdx + 1}：</span>
                    ${autoBadgeHtml}
                    ${v.mw20Count > 0
                      ? `<span class="px-1.5 py-0.5 rounded text-xs bg-amber-500/20 text-amber-200 border border-amber-500/40 font-semibold">🍁 楓祝20×${v.mw20Count}：${escapeHtml(v.mw20Members.join('、'))}</span>`
                      : state.preferMw20
                      ? `<span class="px-1.5 py-0.5 rounded text-xs bg-rose-500/15 text-rose-300 border border-rose-500/30">⚠️ 無楓祝20</span>`
                      : ''}
                    ${v.pugSummary
                      ? `<span class="px-1.5 py-0.5 rounded text-xs bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 font-semibold">${v.pugSummary}</span>`
                      : ''}
                    ${v.dualBoxSummary
                      ? `<span class="px-1.5 py-0.5 rounded text-xs bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold">${v.dualBoxSummary}</span>`
                      : ''}
                    ${v.prefMatchCount > 0
                      ? `<span class="px-1.5 py-0.5 rounded text-xs bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold">★ 符合 ${v.prefMatchCount} 人優先角色</span>`
                      : ''}
                    ${v.occasionalCount === 0
                      ? '<span class="text-xs text-emerald-400">✓ 全員穩定出席</span>'
                      : '<span class="text-xs text-amber-400">含偶爾出席團員</span>'}
                    ${benchMembers.length > 0
                      ? `<span class="text-xs text-[var(--muted-foreground)]">｜待命/第2團：${benchMembers.map(m => m.name).join('、')}</span>`
                      : ''}
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
                    ${v.assignment.map(item => {
                      const isPug = !!item.member.isPug;
                      const isDual = item.isDualPrimary || item.isDualSecondary;
                      const hasMw = !isPug && hasClassMw20(item.member, item.classId);
                      const isLocked = !isPug && !item.isDualSecondary && item.member.lockedClass === item.classId;
                      const isPref = !isPug && !item.isDualSecondary && !isLocked && item.member.preferredClass === item.classId;
                      const lvl = item.level || getClassLevel(item.member, item.classId);
                      const charName = !isPug ? getClassName(item.member, item.classId) : '';
                      const fullTitle = charName ? `${item.member.name} (${charName})` : item.member.name;
                      return `
                        <div class="px-2.5 py-1.5 rounded border ${isPug ? 'border-fuchsia-400/70 bg-fuchsia-500/10' : isDual ? 'border-cyan-400/70 bg-cyan-500/10' : isLocked ? 'border-rose-400/60 bg-[var(--card)]' : isPref ? 'border-amber-400/60 bg-[var(--card)]' : 'border-[var(--border)] bg-[var(--card)]'} flex items-center justify-between gap-1.5">
                          <span class="text-xs font-bold ${isPug ? 'text-fuchsia-200' : isDual ? 'text-cyan-200' : 'text-[var(--foreground)]'} truncate" title="${escapeHtml(fullTitle)}">${!isPug && item.member.priorityAttend ? '📌' : ''}${isDual ? '🖥️' : ''}${escapeHtml(item.member.name)}${charName ? ` <span class="font-normal text-[11px] opacity-75">(${escapeHtml(charName)})</span>` : ''}</span>
                          <span class="px-1.5 py-0.5 rounded text-xs border shrink-0 whitespace-nowrap ${item.classObj.badge}">${isLocked ? '🔒' : isPref ? '★' : ''}${item.classObj.short}${isPug ? '' : ` <span class="opacity-80">Lv.${lvl}</span>`}${hasMw ? ' 🍁20' : ''}</span>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2 shrink-0">
                  <button data-comp="${g.compSig}" data-vidx="${vIdx}" class="btn-lock-variant px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500/60 bg-rose-500/20 text-rose-200 hover:bg-rose-500/35 transition" title="鎖定此陣容，其他天或其他時段排團時自動排除這些角色">
                    🔒 鎖定此陣容
                  </button>
                  <button data-comp="${g.compSig}" data-vidx="${vIdx}" class="btn-copy-variant px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90">
                    複製此排法
                  </button>
                </div>
              </div>
            `;
          }).join('')}
          ${isExpanded && g.variants.length > 10
            ? `<p class="text-xs text-[var(--muted-foreground)] pl-1">（僅顯示前 10 種最佳人員排法，共 ${g.variants.length} 種）</p>`
            : ''}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `${mw20FallbackNote}${extraNote}${headerSummary}<div class="space-y-3">${groupCards}</div>`;

  const btnSwitch = document.getElementById('btnSwitchToTwoRuns');
  if (btnSwitch) {
    btnSwitch.addEventListener('click', () => {
      state.partyMode = 'tworuns';
      document.querySelector('input[name="partyMode"][value="tworuns"]').checked = true;
      renderAll();
    });
  }

  container.querySelectorAll('.btn-toggle-variants').forEach(btn => {
    btn.addEventListener('click', () => {
      const comp = btn.getAttribute('data-comp');
      state.expandedGroupKey = state.expandedGroupKey === comp ? '__NONE__' : comp;
      renderResults();
    });
  });

  container.querySelectorAll('.btn-lock-variant').forEach(btn => {
    btn.addEventListener('click', () => {
      const comp = btn.getAttribute('data-comp');
      const vIdx = Number(btn.getAttribute('data-vidx'));
      const grp = groups.find(x => x.compSig === comp);
      if (grp && grp.variants[vIdx]) {
        const asn = grp.variants[vIdx].assignment;
        const autoInfo = state.selectedPreset === 'custom' ? findCommonTimeSlotsForAssignment(asn) : null;
        const lockKey = autoInfo?.primary ? autoInfo.primarySlotKey : state.selectedPreset;
        const lockLabel = autoInfo?.primary ? autoInfo.primaryLabel : slotLabel;
        lockLineup(boss, lockKey, lockLabel, comp, asn);
      }
    });
  });

  container.querySelectorAll('.btn-copy-variant').forEach(btn => {
    btn.addEventListener('click', () => {
      const comp = btn.getAttribute('data-comp');
      const vIdx = Number(btn.getAttribute('data-vidx'));
      const grp = groups.find(x => x.compSig === comp);
      if (grp && grp.variants[vIdx]) {
        const asn = grp.variants[vIdx].assignment;
        const autoInfo = state.selectedPreset === 'custom' ? findCommonTimeSlotsForAssignment(asn) : null;
        const copyLabel = autoInfo?.primary ? autoInfo.primaryLabel : slotLabel;
        const text = formatDiscordText(comp, boss.name, copyLabel, asn);
        showCopyModal(text);
      }
    });
  });
}

function renderScheduleHeatmap() {
  const table = document.getElementById('heatmapTable');
  const usage = getLockedUsage();
  const heatmapExcludeSelect = document.getElementById('heatmapLockExcludeSelect');
  if (heatmapExcludeSelect) {
    heatmapExcludeSelect.value = state.lockExcludeMode;
  }
  const heatmapLockBadge = document.getElementById('heatmapLockStatusBadge');
  if (heatmapLockBadge) {
    const totalLockedChars = Array.from(usage.lockedClassesByMember.values()).reduce((acc, arr) => acc + arr.length, 0);
    const remMembers = getEffectiveMembersForPlanning(state.members);
    const remChars = remMembers.reduce((acc, m) => acc + m.classes.length, 0);
    if ((state.lockedLineups || []).length === 0) {
      heatmapLockBadge.innerHTML = `<span class="text-[var(--muted-foreground)]">目前未鎖定陣容（可打此王 ${remMembers.length} 人 / ${remChars} 角）</span>`;
    } else if (state.lockExcludeMode === 'none') {
      heatmapLockBadge.innerHTML = `🔒 已鎖 ${state.lockedLineups.length} 團（試排不排除｜<span class="text-emerald-400">剩餘 ${remMembers.length} 人 / ${remChars} 角</span>）`;
    } else {
      heatmapLockBadge.innerHTML = `🔒 已鎖 ${state.lockedLineups.length} 團（已排除 ${usage.lockedMemberIds.size} 人 / ${totalLockedChars} 角｜<span class="text-emerald-400">剩餘 ${remMembers.length} 人 / ${remChars} 角</span>）`;
    }
  }
  const headerRow = `
    <thead>
      <tr class="border-b border-[var(--border)] text-[var(--muted-foreground)]">
        <th scope="col" class="w-28 p-2.5 font-semibold">時段</th>
        ${DAYS.map(d => `<th scope="col" class="p-2.5 font-semibold text-center">${d.label}</th>`).join('')}
      </tr>
    </thead>
  `;

  const boss = BOSSES.find(b => b.id === state.selectedBossId);
  const bodyRows = DAY_HOUR_SLOTS.map(hour => {
    const startMin = hour * 60;
    const endMin = startMin + 60;
    const isOvernight = hour >= 24;
    const displayHour = isOvernight ? hour - 24 : hour;
    const periodLabel = `${formatHourLabel(displayHour)} ~ ${formatHourLabel(displayHour + 1)}`;
    const cells = DAYS.map(day => {
      const slotKey = `${day.id}_r${startMin}_${endMin}`;
      const rawAvail = state.members.filter(m => isMemberAvailableInTimeRange(m, day.id, startMin, endMin));
      const effectiveAvail = getEffectiveMembersForPlanning(rawAvail, boss)
        .map(m => ({
          ...m,
          classes: m.classes.filter(cid => isClassAllowedForMember(m, cid, boss))
        }))
        .filter(m => m.classes.length > 0);
      const count = effectiveAvail.length;
      const totalCharCount = effectiveAvail.reduce((sum, m) => sum + m.classes.length, 0);
      const lockedLineupsHere = usage.activeLineups.filter(lineup => {
        const slot = parseSlotKey(lineup.slotKey);
        return slot?.dayId === day.id && slot.startMin < endMin && slot.endMin > startMin;
      });
      const mw20Count = effectiveAvail.filter(m => m.classes.some(cid => hasClassMw20(m, cid))).length;
      const bsCount = effectiveAvail.filter(m => m.classes.includes('bs')).length;
      const bmCount = effectiveAvail.filter(m => m.classes.includes('bm')).length;
      const mmCount = effectiveAvail.filter(m => m.classes.includes('mm')).length;
      const seCount = effectiveAvail.filter(m => m.classes.includes('bm') || m.classes.includes('mm')).length;
      const hbCount = effectiveAvail.filter(m => m.classes.includes('dk')).length;
      const otherClassBadges = [
        ['nl', '標'], ['shad', '刀'], ['il', '冰'], ['fp', '毒'],
        ['hero', '英'], ['pala', '聖'], ['bucc', '拳'], ['cors', '槍']
      ].map(([cid, label]) => [cid, label, effectiveAvail.filter(m => m.classes.includes(cid)).length])
       .filter(([, , cCount]) => cCount > 0);

      const isHt = state.selectedBossId === 'horntail';
      const isClickable = rawAvail.length > 0 || lockedLineupsHere.length > 0;
      let cellStyle = 'bg-[var(--background)] border-[var(--border)] opacity-30 cursor-not-allowed select-none';
      let badgeColor = 'text-[var(--muted-foreground)]';
      if (isHt) {
        if (count >= 12) {
          cellStyle = 'heatmap-cell cursor-pointer bg-purple-500/20 border-purple-500/50 hover:bg-purple-500/30';
          badgeColor = 'text-purple-300 font-bold';
        } else if (count >= 6) {
          cellStyle = 'heatmap-cell cursor-pointer bg-emerald-500/15 border-emerald-500/40 hover:bg-emerald-500/25';
          badgeColor = 'text-emerald-400 font-bold';
        } else if (count >= 4) {
          cellStyle = 'heatmap-cell cursor-pointer bg-amber-500/15 border-amber-500/40 hover:bg-amber-500/25';
          badgeColor = 'text-amber-300 font-bold';
        } else if (count === 3) {
          cellStyle = 'heatmap-cell cursor-pointer bg-sky-500/15 border-sky-500/40 hover:bg-sky-500/25';
          badgeColor = 'text-sky-300 font-semibold';
        } else if (isClickable) {
          cellStyle = 'heatmap-cell cursor-pointer bg-rose-500/10 border-rose-500/30 hover:bg-rose-500/20';
          badgeColor = 'text-rose-300 font-semibold';
        }
      } else {
        if (count >= 6) {
          cellStyle = 'heatmap-cell cursor-pointer bg-emerald-500/15 border-emerald-500/40 hover:bg-emerald-500/25';
          badgeColor = 'text-emerald-400 font-bold';
        } else if (count >= 4) {
          cellStyle = 'heatmap-cell cursor-pointer bg-amber-500/15 border-amber-500/40 hover:bg-amber-500/25';
          badgeColor = 'text-amber-300 font-bold';
        } else if (count === 3) {
          cellStyle = 'heatmap-cell cursor-pointer bg-sky-500/15 border-sky-500/40 hover:bg-sky-500/25';
          badgeColor = 'text-sky-300 font-semibold';
        } else if (isClickable) {
          cellStyle = 'heatmap-cell cursor-pointer bg-rose-500/10 border-rose-500/30 hover:bg-rose-500/20';
          badgeColor = 'text-rose-300 font-semibold';
        }
      }

      const lockedExcludedCount = rawAvail.filter(m => usage.isMemberFullyExcluded(m)).length;
      const CellTag = isClickable ? 'button type="button"' : 'div';
      const CellCloseTag = isClickable ? 'button' : 'div';
      return `
        <td class="p-1.5 align-top">
          <${CellTag} ${isClickable ? `data-slot="${slotKey}"` : ''} class="p-2.5 rounded-lg border transition w-full text-left space-y-1.5 overflow-hidden ${cellStyle}">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs whitespace-nowrap truncate ${badgeColor}">${count > 0 ? `${count} 人 / ${totalCharCount} 角` : '0 人可用'}${isHt && count >= 12 ? ' (滿遠征)' : isHt && count >= 6 ? ' (滿1隊)' : ''}${lockedExcludedCount > 0 ? ` <span class="text-[10px] opacity-75">(${lockedExcludedCount}已排)</span>` : ''}</span>
            </div>
              <div class="flex flex-wrap gap-1">
                ${mw20Count > 0 ? `<span class="px-1 rounded bg-amber-500/25 text-amber-200 border border-amber-500/40 font-semibold text-xs" title="有楓葉祝福20角色 ${mw20Count} 人">🍁×${mw20Count}</span>` : ''}
                ${bsCount > 0 ? `<span class="px-1 rounded bg-amber-500/20 text-amber-300 text-xs" title="有主教/祈禱 ${bsCount} 人">祈×${bsCount}</span>` : ''}
                ${seCount > 0 ? `<span class="px-1 rounded bg-emerald-500/20 text-emerald-300 text-xs" title="有會心之眼 ${seCount} 人（箭神×${bmCount}、神射手×${mmCount}）">眼×${seCount}</span>` : ''}
                ${hbCount > 0 ? `<span class="px-1 rounded bg-red-500/20 text-red-300 text-xs" title="有黑騎士/神聖之火 ${hbCount} 人">火×${hbCount}</span>` : ''}
                ${otherClassBadges.map(([cid, label, cCount]) => `<span class="px-1 rounded border text-xs ${CLASS_MAP[cid].badge}" title="有${CLASS_MAP[cid].name} ${cCount} 人">${label}×${cCount}</span>`).join('')}
              </div>
            ${lockedLineupsHere.length > 0
              ? `<div class="px-1.5 py-0.5 rounded bg-rose-500/25 border border-rose-500/40 text-[11px] text-rose-200 font-semibold truncate">🔒 已鎖定 ${lockedLineupsHere.length} 團</div>`
              : ''}
            <div class="flex flex-wrap gap-1">
              ${rawAvail.map(m => {
                const excluded = usage.isMemberFullyExcluded(m);
                const bossCheckedClasses = !excluded ? m.classes.filter(cid => !usage.isClassLocked(m.id, cid) && isClassEnabledForBoss(m, cid, boss)) : [];
                const noBossChar = !excluded && bossCheckedClasses.length === 0;
                const underLevel = !excluded && !noBossChar && !bossCheckedClasses.some(cid => isClassAllowedForMember(m, cid, boss));
                const safeName = escapeHtml(m.name);
                return `<span class="px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-xs max-w-full truncate ${excluded ? 'line-through text-rose-400/70 opacity-60' : (noBossChar || underLevel) ? 'line-through text-[var(--muted-foreground)] opacity-40' : m.occasional ? 'text-amber-300' : 'text-[var(--foreground)]'}" title="${noBossChar ? `${safeName}：角色未勾選打目前選擇的 BOSS` : underLevel ? `${safeName}：勾選的角色等級未達目前 BOSS 門檻` : safeName}">${excluded ? '🔒' : ''}${safeName}${m.occasional ? '*' : ''}</span>`;
              }).join('')}
            </div>
          </${CellCloseTag}>
        </td>
      `;
    }).join('');

    return `
      <tr class="border-b border-[var(--border)]">
        <th scope="row" class="p-2.5 font-semibold text-left text-[var(--foreground)]">
          ${isOvernight ? '<span class="block text-[var(--muted-foreground)]">隔日</span>' : ''}
          <span class="break-words">${periodLabel}</span>
        </th>
        ${cells}
      </tr>
    `;
  }).join('');

  table.innerHTML = `${headerRow}<tbody>${bodyRows}</tbody>`;

  table.querySelectorAll('.heatmap-cell').forEach(cell => {
    cell.addEventListener('click', () => {
      const slotKey = cell.getAttribute('data-slot');
      switchTab('planner');
      const activeJob = state.plannerMode === 'multi' ? getActiveMultiBossJob() : null;
      if (activeJob) {
        setMultiQueueItemSlot(activeJob.uid, slotKey);
        return;
      }
      applyPreset(slotKey);
      renderAll();
    });
  });
}

function formatHourLabel(hour) {
  return `${String(hour).padStart(2, '0')}:00`;
}

function slotsToTimeRanges(slotIds) {
  const hours = [...new Set(
    (Array.isArray(slotIds) ? slotIds : [])
      .map(id => {
        const m = String(id).match(/^h(\d+)$/);
        return m ? Number(m[1]) : NaN;
      })
      .filter(h => Number.isInteger(h) && h >= 14 && h <= 23)
  )].sort((a, b) => a - b);

  const ranges = [];
  hours.forEach(h => {
    const last = ranges[ranges.length - 1];
    if (last && last.end === h) {
      last.end = h + 1;
    } else {
      ranges.push({ start: h, end: h + 1 });
    }
  });
  return ranges;
}

function addTimeRangeToSlots(slotIds, startHour, endHour) {
  const s = Number(startHour);
  const e = Number(endHour);
  const existing = Array.isArray(slotIds) ? [...slotIds] : [];
  if (!Number.isInteger(s) || !Number.isInteger(e) || e <= s) {
    return existing;
  }
  const set = new Set(existing);
  for (let h = Math.max(14, s); h < Math.min(24, e); h++) {
    set.add(`h${h}`);
  }
  return [...set].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
}

function removeTimeRangeFromSlots(slotIds, startHour, endHour) {
  const s = Number(startHour);
  const e = Number(endHour);
  const existing = Array.isArray(slotIds) ? slotIds : [];
  if (!Number.isInteger(s) || !Number.isInteger(e) || e <= s) {
    return [...existing];
  }
  return existing.filter(id => {
    const m = String(id).match(/^h(\d+)$/);
    if (!m) return true;
    const h = Number(m[1]);
    return h < s || h >= e;
  });
}

function buildHourSelectOptions(fromHour, toHour, defaultHour) {
  const opts = [];
  for (let h = fromHour; h <= toHour; h++) {
    opts.push(`<option value="${h}" ${h === defaultHour ? 'selected' : ''}>${formatHourLabel(h)}</option>`);
  }
  return opts.join('');
}

const DAY_SELECT_START_MIN = 480; // 08:00
const DAY_SELECT_END_MIN = 1920;  // 隔日 08:00 (24:00 + 08:00)

function formatMinutesLabel(totalMins) {
  const mins = Math.max(0, Math.min(DAY_SELECT_END_MIN, Math.round(Number(totalMins) || 0)));
  if (mins > 1440) {
    const nextMins = mins - 1440;
    const hh = Math.floor(nextMins / 60);
    const mm = nextMins % 60;
    return `隔日${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }
  const hh = Math.floor(mins / 60);
  const mm = mins % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function mergeMinuteRanges(ranges) {
  const cleaned = (Array.isArray(ranges) ? ranges : [])
    .map(r => ({
      start: Math.max(0, Math.min(DAY_SELECT_END_MIN, Math.round(Number(r?.start)))),
      end: Math.max(0, Math.min(DAY_SELECT_END_MIN, Math.round(Number(r?.end))))
    }))
    .filter(r => Number.isFinite(r.start) && Number.isFinite(r.end) && r.start < r.end)
    .sort((a, b) => a.start - b.start || a.end - b.end);

  const merged = [];
  cleaned.forEach(r => {
    const last = merged[merged.length - 1];
    if (last && r.start <= last.end) {
      last.end = Math.max(last.end, r.end);
    } else {
      merged.push({ start: r.start, end: r.end });
    }
  });
  return merged;
}

function minuteRangesToSlots(ranges) {
  const merged = mergeMinuteRanges(ranges);
  const slots = [];
  for (let h = 14; h <= 23; h++) {
    const hStart = h * 60;
    const hEnd = (h + 1) * 60;
    if (merged.some(r => r.start < hEnd && r.end > hStart)) {
      slots.push(`h${h}`);
    }
  }
  return slots;
}

function getMemberDayRanges(member, dayId) {
  if (member && member.timeRanges && Array.isArray(member.timeRanges[dayId])) {
    return mergeMinuteRanges(member.timeRanges[dayId]);
  }
  const slotIds = (member && member.slots && member.slots[dayId]) || [];
  return slotsToTimeRanges(slotIds).map(r => ({ start: r.start * 60, end: r.end * 60 }));
}

function syncMemberDayRanges(member, dayId, nextRanges) {
  if (!member) return;
  member.timeRanges = member.timeRanges || {};
  member.slots = member.slots || {};
  const merged = mergeMinuteRanges(nextRanges);
  member.timeRanges[dayId] = merged;
  member.slots[dayId] = minuteRangesToSlots(merged);
}

function addMinuteRangeToMemberDay(member, dayId, startMin, endMin) {
  const s = Number(startMin);
  const e = Number(endMin);
  if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) return;
  const current = getMemberDayRanges(member, dayId);
  current.push({ start: s, end: e });
  syncMemberDayRanges(member, dayId, current);
}

function removeMinuteRangeFromMemberDay(member, dayId, startMin, endMin) {
  const s = Number(startMin);
  const e = Number(endMin);
  if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) return;
  const current = getMemberDayRanges(member, dayId);
  const next = [];
  current.forEach(r => {
    if (r.end <= s || r.start >= e) {
      next.push(r);
    } else {
      if (r.start < s) next.push({ start: r.start, end: s });
      if (r.end > e) next.push({ start: e, end: r.end });
    }
  });
  syncMemberDayRanges(member, dayId, next);
}

function clearMemberDayRanges(member, dayId) {
  syncMemberDayRanges(member, dayId, []);
}

function buildTimeSelectOptions(fromMin, toMin, defaultMin, stepMin = 15) {
  const opts = [];
  for (let m = fromMin; m <= toMin; m += stepMin) {
    opts.push(`<option value="${m}" ${m === defaultMin ? 'selected' : ''}>${formatMinutesLabel(m)}</option>`);
  }
  return opts.join('');
}

const DAY_HOUR_SLOTS = Array.from(
  { length: (DAY_SELECT_END_MIN - DAY_SELECT_START_MIN) / 60 },
  (_, index) => DAY_SELECT_START_MIN / 60 + index
);
const openMemberDayDetails = new Set();

function formatHourChipLabel(h) {
  if (h >= 24) return `隔${String(h - 24).padStart(2, '0')}:00`;
  return `${String(h).padStart(2, '0')}:00`;
}

function renderMemberEditor() {
  document.getElementById('memberCountBadge').textContent = state.members.length;
  const container = document.getElementById('memberEditorList');

  if (state.members.length === 0) {
    container.innerHTML = `
      <div class="col-span-full p-8 rounded-xl border border-dashed border-[var(--border)] bg-[var(--background)] text-center space-y-3">
        <p class="text-sm font-semibold text-[var(--foreground)]">目前尚未新增任何團員</p>
        <p class="text-xs text-[var(--muted-foreground)]">點擊下方按鈕即可手動新增團員並設定可開職業與每小時出團時段</p>
        <button id="btnEmptyStateAddMember" class="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 transition">
          + 新增第一位團員
        </button>
      </div>
    `;
    document.getElementById('btnEmptyStateAddMember')?.addEventListener('click', () => {
      document.getElementById('btnAddMember').click();
    });
    return;
  }

  container.innerHTML = state.members.map((m) => `
    <div class="p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] space-y-3">
      <div class="flex items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2 flex-1">
          <input type="text" data-mid="${m.id}" value="${escapeHtml(m.name)}" aria-label="團員名稱" class="member-name-input px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-sm font-bold text-[var(--foreground)] w-32" />
          <input type="text" data-mid="${m.id}" value="${escapeHtml(getMemberDiscordId(m))}" placeholder="Discord ID (選填)" aria-label="Discord ID" class="member-discord-id-input px-2 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)] w-36" title="填入數字 Discord ID（或貼上 <@ID>），複製名單時會自動 @提及" />
          <label class="flex items-center gap-1 text-xs text-[var(--muted-foreground)] cursor-pointer">
            <input type="checkbox" data-mid="${m.id}" class="member-occasional-toggle accent-amber-500" ${m.occasional ? 'checked' : ''} />
            <span>偶爾出席</span>
          </label>
        </div>
        <button data-mid="${m.id}" class="btn-delete-member text-xs text-rose-400 hover:underline">刪除</button>
      </div>

      <div class="space-y-1.5">
        <span class="text-xs text-[var(--muted-foreground)]">1. 勾選擁有的職業（點擊新增 / 移除）：</span>
        <div class="flex flex-wrap gap-1.5">
          ${CLASSES.map(c => {
            const has = m.classes.includes(c.id);
            return `
              <button data-mid="${m.id}" data-cid="${c.id}" class="btn-toggle-class px-2 py-1 rounded text-xs border transition ${
                has ? c.badge + ' font-semibold' : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] opacity-50'
              }">
                ${has ? '✓ ' : '+ '}${c.short}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="space-y-1.5">
        <span class="text-xs text-[var(--muted-foreground)]">2. 設定各角色優先順位（可拖曳卡片 ⋮⋮ 或按「順位 ← →」調整 ①②③）、「角色名稱」、「主要職業 ★」、「楓祝 20 🍁」、「等級 Lv.」與「要打哪些王 ☑」（炎魔 125+，125～134 可打寶、無經驗。困拉 140+、龍王/樹王 160+/劍士聖魂拳霸閃雷刀賊155+/法師主教150+、蝴蝶王 170+）：</span>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${m.classes.map((cid, cIdx) => {
            const cObj = CLASS_MAP[cid];
            const mainCid = m.mainClass || m.preferredClass || m.classes[0];
            const isMain = mainCid === cid;
            const hasMw = hasClassMw20(m, cid);
            const maxRuns = getClassMaxRuns(m, cid);
            const charName = getClassName(m, cid);
            const lvl = getClassLevel(m, cid);
            const checkedBosses = getClassBosses(m, cid);
            const allBossesChecked = BOSSES.every(b => checkedBosses.includes(b.id));
            const hasMultiClasses = m.classes.length >= 2;
            const circledNums = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'];
            const orderBadge = circledNums[cIdx] || `${cIdx + 1}.`;
            const levelTag = formatClassLevelTagHtml(cid, lvl);
            return `
              <div class="member-class-card min-w-0 p-2.5 rounded-lg border transition ${isMain ? 'border-amber-500/60 bg-amber-500/10' : 'border-[var(--border)] bg-[var(--card)]'} ${hasMultiClasses ? 'cursor-grab active:cursor-grabbing' : ''} space-y-2" ${hasMultiClasses ? 'draggable="true"' : ''} data-mid="${m.id}" data-cid="${cid}">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <div class="flex flex-wrap items-center gap-1 min-w-0">
                    ${hasMultiClasses ? '<span class="text-[var(--muted-foreground)] text-xs select-none" title="拖曳調整職業優先順序">⋮⋮</span>' : ''}
                    <span class="px-2 py-0.5 rounded text-xs border ${cObj?.badge || ''} font-semibold whitespace-nowrap shrink-0"><span class="opacity-80 mr-0.5">${orderBadge}</span>${cObj?.short || cid}</span>
                    ${hasMultiClasses ? `<span class="inline-flex items-center rounded border border-[var(--border)] bg-[var(--background)] overflow-hidden shrink-0"><span class="px-1.5 py-1 text-[11px] text-[var(--muted-foreground)] border-r border-[var(--border)] select-none" title="調整此角色在排團時的上場順位">順位</span><button type="button" data-mid="${m.id}" data-cid="${cid}" class="btn-editor-class-pri-up px-2 py-1 text-xs font-bold leading-none text-[var(--muted-foreground)] hover:text-amber-300 hover:bg-amber-500/10 disabled:opacity-25" ${cIdx === 0 ? 'disabled' : ''} title="提高上場順位（往前移）">←</button><button type="button" data-mid="${m.id}" data-cid="${cid}" class="btn-editor-class-pri-down px-2 py-1 text-xs font-bold leading-none text-[var(--muted-foreground)] hover:text-amber-300 hover:bg-amber-500/10 disabled:opacity-25 border-l border-[var(--border)]" ${cIdx === m.classes.length - 1 ? 'disabled' : ''} title="降低上場順位（往後移）">→</button></span>` : ''}
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                    <button type="button" data-mid="${m.id}" data-cid="${cid}" aria-pressed="${maxRuns === 2 ? 'true' : 'false'}" class="btn-toggle-max-runs px-2 py-0.5 rounded text-xs border transition whitespace-nowrap shrink-0 ${
                      maxRuns === 2
                        ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400 font-bold'
                        : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
                    }" title="切換此角色每週可出戰場次（1 場或 2 場）">
                      🎫 ${maxRuns}場
                    </button>
                    <button type="button" data-mid="${m.id}" data-cid="${cid}" aria-pressed="${hasMw ? 'true' : 'false'}" class="btn-toggle-mw20 px-2 py-0.5 rounded text-xs border transition whitespace-nowrap shrink-0 ${
                      hasMw
                        ? 'bg-amber-500/25 text-amber-200 border-amber-400 font-bold'
                        : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
                    }" title="切換此角色是否已學習「楓葉祝福 20」">
                      ${hasMw ? '🍁 楓祝20 ✓' : '+ 楓祝20'}
                    </button>
                    <button type="button" data-mid="${m.id}" data-cid="${cid}" class="btn-set-main-class px-2.5 py-0.5 rounded text-xs border transition whitespace-nowrap shrink-0 ${
                      isMain
                        ? 'bg-amber-500 text-black border-amber-400 font-bold'
                        : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]'
                    }">
                      ${isMain ? '★ 主要職業' : '設為主要'}
                    </button>
                  </div>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-xs text-[var(--muted-foreground)] whitespace-nowrap shrink-0">角色名</span>
                  <input type="text" maxlength="24" data-mid="${m.id}" data-cid="${cid}" value="${escapeHtml(charName)}" placeholder="選填（遊戲 ID）" class="member-class-name-input flex-1 min-w-0 px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] focus:border-amber-400 focus:outline-none text-xs text-[var(--foreground)]" />
                </div>
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="text-xs text-[var(--muted-foreground)] whitespace-nowrap">Lv.</span>
                    <input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" data-mid="${m.id}" data-cid="${cid}" value="${lvl}" class="member-class-level-input w-16 px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] focus:border-amber-400 focus:outline-none text-sm font-bold text-[var(--foreground)] text-center" />
                  </div>
                  <span data-level-tag="${m.id}_${cid}" class="min-w-0 break-words text-[11px]">${levelTag}</span>
                </div>
                <div class="pt-1.5 border-t border-[var(--border)] space-y-1">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <span class="text-[11px] text-[var(--muted-foreground)]">🎯 此角色要打的王：</span>
                    <button type="button" data-mid="${m.id}" data-cid="${cid}" class="btn-toggle-all-class-bosses text-[11px] text-amber-400 hover:underline">
                      ${allBossesChecked ? '取消全選' : '全選全王'}
                    </button>
                  </div>
                  <div class="flex flex-wrap gap-1">
                    ${BOSSES.map(b => {
                      const checked = checkedBosses.includes(b.id);
                      const shortName = BOSS_SHORT_MAP[b.id] || b.name;
                      return `
                        <label class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] border cursor-pointer select-none transition ${
                          checked
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-semibold'
                            : 'bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] opacity-50 hover:opacity-80'
                        }">
                          <input type="checkbox" data-mid="${m.id}" data-cid="${cid}" data-bid="${b.id}" class="member-class-boss-checkbox accent-emerald-500 w-3 h-3 cursor-pointer" ${checked ? 'checked' : ''} />
                          <span>${shortName}</span>
                        </label>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="space-y-2">
        <span class="block text-xs text-[var(--muted-foreground)]">可出團時段（點各星期展開以小時勾選，相鄰時段會自動合併；支援 08:00～隔日08:00）：</span>
        <div class="flex flex-wrap items-center gap-1.5 p-2 rounded-lg border border-[var(--border)] bg-[var(--background)]">
          <select data-mid="${m.id}" aria-label="批次套用星期" class="member-batch-days px-2 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-xs text-[var(--foreground)] focus:outline-none">
            <option value="weekdays">平日 (一～五)</option>
            <option value="weekend">週末 (六、日)</option>
            <option value="all">全週 (一～日)</option>
          </select>
          <select data-mid="${m.id}" aria-label="批次開始時間" class="member-batch-start px-1.5 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-xs text-[var(--foreground)] focus:outline-none">
            ${buildTimeSelectOptions(DAY_SELECT_START_MIN, DAY_SELECT_END_MIN - 60, 1200, 60)}
          </select>
          <span class="text-xs text-[var(--muted-foreground)]">~</span>
          <select data-mid="${m.id}" aria-label="批次結束時間" class="member-batch-end px-1.5 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-xs text-[var(--foreground)] focus:outline-none">
            ${buildTimeSelectOptions(DAY_SELECT_START_MIN + 60, DAY_SELECT_END_MIN, 1440, 60)}
          </select>
          <button type="button" data-mid="${m.id}" class="btn-batch-add-range px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold hover:bg-emerald-500/30 transition">
            ＋ 套用區段
          </button>
          <button type="button" data-mid="${m.id}" class="btn-clear-all-slots ml-auto px-2 py-1 rounded border border-rose-500/30 text-rose-300/80 text-[11px] hover:bg-rose-500/15 transition">
            清空全週
          </button>
        </div>
        <div class="space-y-1.5">
          ${DAYS.map(d => {
            const ranges = getMemberDayRanges(m, d.id);
            const detailKey = `${m.id}:${d.id}`;
            const isOpen = openMemberDayDetails.has(detailKey);
            const badgesHtml = ranges.length === 0
              ? `<span class="text-[11px] text-[var(--muted-foreground)] opacity-50">無</span>`
              : ranges.map(r => `
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 text-[11px] font-medium whitespace-nowrap">
                    <span>${formatMinutesLabel(r.start)} ~ ${formatMinutesLabel(r.end)}</span>
                    <button type="button" data-mid="${m.id}" data-day="${d.id}" data-start="${r.start}" data-end="${r.end}" class="btn-remove-day-range text-emerald-200/80 hover:text-rose-300 font-bold leading-none" title="移除此時段">✕</button>
                  </span>
                `).join('');
            const hourChipsHtml = DAY_HOUR_SLOTS.map(h => {
              const hStart = h * 60;
              const hEnd = (h + 1) * 60;
              const checked = ranges.some(r => r.start < hEnd && r.end > hStart);
              return `
                <label class="day-hour-chip flex items-center justify-center px-1.5 py-1 rounded border border-[var(--border)] bg-[var(--card)] text-[11px] text-[var(--muted-foreground)] hover:border-emerald-500/50" title="${formatMinutesLabel(hStart)} ~ ${formatMinutesLabel(hEnd)}">
                  <input type="checkbox" class="day-hour-checkbox sr-only" data-mid="${m.id}" data-day="${d.id}" data-start="${hStart}" data-end="${hEnd}" ${checked ? 'checked' : ''} />
                  <span>${formatHourChipLabel(h)}</span>
                </label>
              `;
            }).join('');
            return `
              <details class="day-hours-details rounded-lg border border-[var(--border)] bg-[var(--background)]/60" data-mid="${m.id}" data-day="${d.id}" ${isOpen ? 'open' : ''}>
                <summary class="day-hours-summary flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 select-none">
                  <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span class="w-10 shrink-0 text-xs font-semibold text-[var(--foreground)]">${d.label}</span>
                    <div class="flex flex-wrap items-center gap-1">${badgesHtml}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    ${ranges.length > 0 ? `<button type="button" data-mid="${m.id}" data-day="${d.id}" class="btn-clear-day-slots px-1.5 py-0.5 rounded text-[10px] text-[var(--muted-foreground)] hover:text-rose-300 underline" title="清空當日">清空</button>` : ''}
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--card)] text-[11px] text-[var(--muted-foreground)]">
                      <span>選時段</span>
                      <span class="day-hours-chevron text-[10px]">▾</span>
                    </span>
                  </div>
                </summary>
                <div class="px-2.5 pb-2.5 pt-2 border-t border-[var(--border)]/60 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-1.5">
                    <span class="text-[11px] text-[var(--muted-foreground)]">點選整點時段（每格 1 小時）：</span>
                    <div class="flex flex-wrap items-center gap-1">
                      <button type="button" data-mid="${m.id}" data-day="${d.id}" data-start="840" data-end="1020" class="btn-day-quick-range px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--card)] text-[10px] text-[var(--foreground)] hover:border-emerald-500/60">下午 14-17</button>
                      <button type="button" data-mid="${m.id}" data-day="${d.id}" data-start="1200" data-end="1440" class="btn-day-quick-range px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--card)] text-[10px] text-[var(--foreground)] hover:border-emerald-500/60">晚間 20-24</button>
                      <button type="button" data-mid="${m.id}" data-day="${d.id}" data-start="1320" data-end="1560" class="btn-day-quick-range px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--card)] text-[10px] text-[var(--foreground)] hover:border-emerald-500/60">深夜 22-隔02</button>
                    </div>
                  </div>
                  <div class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-1.5">
                    ${hourChipsHtml}
                  </div>
                </div>
              </details>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.member-name-input').forEach(inp => {
    inp.addEventListener('change', () => {
      const m = state.members.find(x => x.id === inp.getAttribute('data-mid'));
      if (m) {
        m.name = inp.value.trim() || '未命名';
        saveMembers(state.members);
        renderAll();
      }
    });
  });

  container.querySelectorAll('.member-discord-id-input').forEach(inp => {
    inp.addEventListener('input', () => {
      const m = state.members.find(x => x.id === inp.getAttribute('data-mid'));
      if (!m) return;
      const cleaned = getMemberDiscordId({ discordId: inp.value });
      if (cleaned) m.discordId = cleaned;
      else delete m.discordId;
      saveMembers(state.members);
    });
    inp.addEventListener('change', () => {
      const m = state.members.find(x => x.id === inp.getAttribute('data-mid'));
      if (m) inp.value = getMemberDiscordId(m);
      renderResults();
    });
  });

  container.querySelectorAll('.member-occasional-toggle').forEach(chk => {
    chk.addEventListener('change', () => {
      const m = state.members.find(x => x.id === chk.getAttribute('data-mid'));
      if (m) {
        m.occasional = chk.checked;
        saveMembers(state.members);
        renderAll();
      }
    });
  });

  container.querySelectorAll('.btn-delete-member').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      state.members = state.members.filter(x => x.id !== mid);
      state.activeMemberIds = state.activeMemberIds.filter(id => id !== mid);
      syncMultiBossCustomMemberIds([]);
      saveMembers(state.members);
      renderAll();
    });
  });

  container.querySelectorAll('.btn-toggle-class').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const cid = btn.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      m.classLevels = m.classLevels || {};
      m.classBosses = m.classBosses || {};
      m.classMw20 = m.classMw20 || {};
      m.classMaxRuns = m.classMaxRuns || {};
      m.classNames = m.classNames || {};
      if (m.classes.includes(cid)) {
        if (m.classes.length > 1) {
          m.classes = m.classes.filter(x => x !== cid);
          delete m.classMw20[cid];
          delete m.classMaxRuns[cid];
          delete m.classNames[cid];
        }
      } else {
        m.classes.push(cid);
        if (!m.classLevels[cid]) m.classLevels[cid] = 140;
        if (!Array.isArray(m.classBosses[cid])) m.classBosses[cid] = [...ALL_BOSS_IDS];
      }
      if (!m.mainClass || !m.classes.includes(m.mainClass)) {
        m.mainClass = m.classes[0] || null;
      }
      if (!m.preferredClass || !m.classes.includes(m.preferredClass)) {
        m.preferredClass = m.mainClass;
      }
      if (m.lockedClass && !m.classes.includes(m.lockedClass)) {
        m.lockedClass = null;
      }
      saveMembers(state.members);
      renderAll();
    });
  });

  container.querySelectorAll('.member-class-boss-checkbox').forEach(chk => {
    chk.addEventListener('change', () => {
      const mid = chk.getAttribute('data-mid');
      const cid = chk.getAttribute('data-cid');
      const bid = chk.getAttribute('data-bid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      m.classBosses = m.classBosses || {};
      const current = Array.isArray(m.classBosses[cid]) ? [...m.classBosses[cid]] : [...ALL_BOSS_IDS];
      if (chk.checked) {
        if (!current.includes(bid)) current.push(bid);
      } else {
        const idx = current.indexOf(bid);
        if (idx !== -1) current.splice(idx, 1);
      }
      m.classBosses[cid] = current;
      saveMembers(state.members);
      renderAll();
    });
  });

  container.querySelectorAll('.btn-toggle-all-class-bosses').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const cid = btn.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      m.classBosses = m.classBosses || {};
      const current = Array.isArray(m.classBosses[cid]) ? m.classBosses[cid] : ALL_BOSS_IDS;
      const allChecked = BOSSES.every(b => current.includes(b.id));
      m.classBosses[cid] = allChecked ? [] : [...ALL_BOSS_IDS];
      saveMembers(state.members);
      renderAll();
    });
  });

  container.querySelectorAll('.btn-toggle-mw20').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const cid = btn.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      m.classMw20 = m.classMw20 || {};
      if (m.classMw20[cid]) {
        delete m.classMw20[cid];
      } else {
        m.classMw20[cid] = true;
      }
      saveMembers(state.members);
      renderAll();
    });
  });

  container.querySelectorAll('.btn-toggle-max-runs').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const cid = btn.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      m.classMaxRuns = m.classMaxRuns || {};
      if (getClassMaxRuns(m, cid) === 2) {
        delete m.classMaxRuns[cid];
      } else {
        m.classMaxRuns[cid] = 2;
      }
      saveMembers(state.members);
      renderAll();
    });
  });

  container.querySelectorAll('.btn-editor-class-pri-up').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveMemberClassPriority(btn.getAttribute('data-mid'), btn.getAttribute('data-cid'), -1);
    });
  });

  container.querySelectorAll('.btn-editor-class-pri-down').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      moveMemberClassPriority(btn.getAttribute('data-mid'), btn.getAttribute('data-cid'), 1);
    });
  });

  let dragClassInfo = null;
  container.querySelectorAll('.member-class-card[draggable="true"]').forEach(card => {
    card.addEventListener('dragstart', (e) => {
      if (e.target && e.target.closest && e.target.closest('input, button, label')) {
        e.preventDefault();
        return;
      }
      const mid = card.getAttribute('data-mid');
      const cid = card.getAttribute('data-cid');
      dragClassInfo = { mid, cid };
      card.classList.add('opacity-50');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', `${mid}:${cid}`);
      }
    });
    card.addEventListener('dragover', (e) => {
      const targetMid = card.getAttribute('data-mid');
      const targetCid = card.getAttribute('data-cid');
      if (dragClassInfo && dragClassInfo.mid === targetMid && dragClassInfo.cid !== targetCid) {
        e.preventDefault();
        card.classList.add('ring-2', 'ring-amber-400');
      }
    });
    card.addEventListener('dragleave', () => {
      card.classList.remove('ring-2', 'ring-amber-400');
    });
    card.addEventListener('dragend', () => {
      dragClassInfo = null;
      container.querySelectorAll('.member-class-card').forEach(el => {
        el.classList.remove('opacity-50', 'ring-2', 'ring-amber-400');
      });
    });
    card.addEventListener('drop', (e) => {
      card.classList.remove('ring-2', 'ring-amber-400');
      const targetMid = card.getAttribute('data-mid');
      const targetCid = card.getAttribute('data-cid');
      if (dragClassInfo && dragClassInfo.mid === targetMid && dragClassInfo.cid !== targetCid) {
        e.preventDefault();
        const fromCid = dragClassInfo.cid;
        dragClassInfo = null;
        reorderMemberClassPriority(targetMid, fromCid, targetCid);
      }
    });
  });

  container.querySelectorAll('.btn-set-main-class').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const cid = btn.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      if (Array.isArray(m.classes)) {
        const cIdx = m.classes.indexOf(cid);
        if (cIdx > 0) {
          m.classes.splice(cIdx, 1);
          m.classes.unshift(cid);
        }
      }
      m.mainClass = cid;
      m.preferredClass = cid;
      saveMembers(state.members);
      state.multiBossResults = null;
      renderAll();
    });
  });

  container.querySelectorAll('.member-class-level-input').forEach(inp => {
    inp.addEventListener('focus', () => {
      inp.select();
    });
    inp.addEventListener('input', () => {
      const digits = inp.value.replace(/[^0-9]/g, '');
      if (inp.value !== digits) inp.value = digits;
      const mid = inp.getAttribute('data-mid');
      const cid = inp.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m || !digits) return;
      m.classLevels = m.classLevels || {};
      const val = Math.max(1, Math.min(200, Number(digits)));
      m.classLevels[cid] = val;
      saveMembers(state.members);
      const tagEl = container.querySelector(`[data-level-tag="${mid}_${cid}"]`);
      if (tagEl) {
        tagEl.innerHTML = formatClassLevelTagHtml(cid, val);
      }
      renderActiveMemberPills();
      renderPriorityPanel();
      renderLockedLineupsPanel();
      renderResults();
    });
    inp.addEventListener('blur', () => {
      const mid = inp.getAttribute('data-mid');
      const cid = inp.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      m.classLevels = m.classLevels || {};
      const val = Math.max(1, Math.min(200, Number(inp.value) || 140));
      m.classLevels[cid] = val;
      inp.value = val;
      saveMembers(state.members);
      renderAll();
    });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) inp.blur();
    });
  });

  container.querySelectorAll('.member-class-name-input').forEach(inp => {
    inp.addEventListener('input', () => {
      const mid = inp.getAttribute('data-mid');
      const cid = inp.getAttribute('data-cid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      m.classNames = m.classNames || {};
      const val = inp.value.trim();
      if (val) {
        m.classNames[cid] = val;
      } else {
        delete m.classNames[cid];
      }
      saveMembers(state.members);
    });
    inp.addEventListener('change', () => {
      renderActiveMemberPills();
      renderPriorityPanel();
      renderResults();
    });
  });

  const commitMemberSlotsChange = () => {
    saveMembers(state.members);
    if (state.selectedPreset !== 'custom') {
      applyPreset(state.selectedPreset);
    }
    renderAll();
  };

  container.querySelectorAll('.member-batch-start').forEach(sel => {
    sel.addEventListener('change', () => {
      const mid = sel.getAttribute('data-mid');
      const endSel = container.querySelector(`.member-batch-end[data-mid="${mid}"]`);
      const s = Number(sel.value);
      if (endSel && Number(endSel.value) <= s) {
        endSel.value = String(Math.min(DAY_SELECT_END_MIN, s + 60));
      }
    });
  });

  container.querySelectorAll('.btn-batch-add-range').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      const daysSel = container.querySelector(`.member-batch-days[data-mid="${mid}"]`);
      const startSel = container.querySelector(`.member-batch-start[data-mid="${mid}"]`);
      const endSel = container.querySelector(`.member-batch-end[data-mid="${mid}"]`);
      const startMin = Number(startSel ? startSel.value : 1200);
      const endMin = Number(endSel ? endSel.value : 1440);
      if (endMin <= startMin) return;
      const group = daysSel ? daysSel.value : 'weekdays';
      const targetDays = group === 'weekend'
        ? ['sat', 'sun']
        : group === 'all'
        ? DAYS.map(d => d.id)
        : ['mon', 'tue', 'wed', 'thu', 'fri'];
      targetDays.forEach(dId => {
        addMinuteRangeToMemberDay(m, dId, startMin, endMin);
      });
      commitMemberSlotsChange();
    });
  });

  container.querySelectorAll('.btn-clear-all-slots').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      DAYS.forEach(d => { clearMemberDayRanges(m, d.id); });
      commitMemberSlotsChange();
    });
  });

  container.querySelectorAll('.day-hours-details').forEach(det => {
    det.addEventListener('toggle', () => {
      const mid = det.getAttribute('data-mid');
      const day = det.getAttribute('data-day');
      if (!mid || !day) return;
      const key = `${mid}:${day}`;
      if (det.open) openMemberDayDetails.add(key);
      else openMemberDayDetails.delete(key);
    });
  });

  container.querySelectorAll('.day-hour-checkbox').forEach(chk => {
    chk.addEventListener('change', () => {
      const mid = chk.getAttribute('data-mid');
      const day = chk.getAttribute('data-day');
      const startMin = Number(chk.getAttribute('data-start'));
      const endMin = Number(chk.getAttribute('data-end'));
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      if (chk.checked) {
        addMinuteRangeToMemberDay(m, day, startMin, endMin);
      } else {
        removeMinuteRangeFromMemberDay(m, day, startMin, endMin);
      }
      commitMemberSlotsChange();
    });
  });

  container.querySelectorAll('.btn-day-quick-range').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.getAttribute('data-mid');
      const day = btn.getAttribute('data-day');
      const startMin = Number(btn.getAttribute('data-start'));
      const endMin = Number(btn.getAttribute('data-end'));
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      addMinuteRangeToMemberDay(m, day, startMin, endMin);
      commitMemberSlotsChange();
    });
  });

  container.querySelectorAll('.btn-remove-day-range').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const mid = btn.getAttribute('data-mid');
      const day = btn.getAttribute('data-day');
      const startMin = Number(btn.getAttribute('data-start'));
      const endMin = Number(btn.getAttribute('data-end'));
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      removeMinuteRangeFromMemberDay(m, day, startMin, endMin);
      commitMemberSlotsChange();
    });
  });

  container.querySelectorAll('.btn-clear-day-slots').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const mid = btn.getAttribute('data-mid');
      const day = btn.getAttribute('data-day');
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      clearMemberDayRanges(m, day);
      commitMemberSlotsChange();
    });
  });
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById(`tab-${tabName}`).classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    const active = btn.getAttribute('data-tab') === tabName;
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
    btn.className = `tab-btn px-4 py-2 rounded-lg text-sm font-semibold transition ${
      active
        ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
        : 'bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--border)] hover:text-[var(--foreground)]'
    }`;
  });
}

function renderAll() {
  renderPresetSlotOptions();
  renderBossSelector();
  renderMultiBossPanel();
  renderMultiStep2And3();
  renderActiveMemberPills();
  renderPriorityPanel();
  renderLockedLineupsPanel();
  renderResults();
  renderScheduleHeatmap();
  renderMemberEditor();
  savePlannerSettings();
}

document.getElementById('btnPlannerModeSingle')?.addEventListener('click', () => {
  state.plannerMode = 'single';
  renderAll();
});

document.getElementById('btnPlannerModeMulti')?.addEventListener('click', () => {
  state.plannerMode = 'multi';
  if (state.selectedPreset && state.selectedPreset !== 'custom') {
    state.multiBossQueue.forEach(j => {
      if (j.uid.startsWith('mb_init_') && j.slotKey === 'custom') {
        j.slotKey = state.selectedPreset;
      }
    });
  }
  const activeJob = getActiveMultiBossJob();
  if (activeJob) state.selectedMultiJobUid = activeJob.uid;
  state.multiBossResults = null;
  renderAll();
}
);

document.getElementById('btnApplyDefaultPref').addEventListener('click', () => {
  if (state.plannerMode === 'multi') {
    const activeJob = getActiveMultiBossJob();
    if (activeJob) {
      activeJob.memberPrefs = {};
      state.multiBossResults = null;
      renderAll();
      return;
    }
  }
  state.members.forEach(m => {
    m.lockedClass = null;
    m.manualPref = false;
    m.priorityAttend = false;
    m.preferredClass = m.mainClass || m.classes[0] || null;
  });
  saveMembers(state.members);
  renderAll();
});

document.getElementById('btnClearAllPref').addEventListener('click', () => {
  if (state.plannerMode === 'multi') {
    const activeJob = getActiveMultiBossJob();
    if (activeJob) {
      activeJob.memberPrefs = {};
      state.members.forEach(m => {
        activeJob.memberPrefs[m.id] = { priorityAttend: false, lockedClass: null, preferredClass: null, manualPref: false };
      });
      state.multiBossResults = null;
      renderAll();
      return;
    }
  }
  state.members.forEach(m => {
    m.preferredClass = null;
    m.lockedClass = null;
    m.manualPref = false;
    m.priorityAttend = false;
  });
  saveMembers(state.members);
  renderAll();
});

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
});

document.getElementById('presetSlotSelect').addEventListener('change', (e) => {
  if (state.plannerMode === 'multi') {
    const activeJob = getActiveMultiBossJob();
    if (activeJob) {
      setMultiQueueItemSlot(activeJob.uid, e.target.value);
      return;
    }
  }
  applyPreset(e.target.value);
  renderAll();
});

document.getElementById('heatmapLockExcludeSelect')?.addEventListener('change', (e) => {
  applyLockExcludeModeChange(e.target.value);
});

document.getElementById('btnSelectAllMembers').addEventListener('click', () => {
  const usage = getLockedUsage();
  const allIds = state.members.filter(m => !usage.isMemberFullyExcluded(m)).map(m => m.id);
  if (state.plannerMode === 'multi') {
    const activeJob = getActiveMultiBossJob();
    if (activeJob) {
      activeJob.slotKey = 'custom';
      activeJob.customMemberIds = allIds;
      state.multiBossResults = null;
      renderAll();
      return;
    }
  }
  state.activeMemberIds = allIds;
  state.selectedPreset = 'custom';
  document.getElementById('presetSlotSelect').value = 'custom';
  renderAll();
});

document.querySelectorAll('input[name="partyMode"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    state.partyMode = e.target.value;
    state.showAllSplitPlans = false;
    renderAll();
  });
});

document.getElementById('btnDecRunCount')?.addEventListener('click', () => {
  setPartyRunCount(getRequestedRunCount() - 1);
});

document.getElementById('btnIncRunCount')?.addEventListener('click', () => {
  setPartyRunCount(getRequestedRunCount() + 1);
});

const runCountInputEl = document.getElementById('partyRunCountInput');
if (runCountInputEl) {
  runCountInputEl.addEventListener('input', (e) => {
    const raw = String(e.target.value || '').trim();
    const n = Number(raw);
    if (Number.isInteger(n) && n >= 1 && n <= 10 && String(n) === raw) {
      setPartyRunCount(n);
    }
  });
  runCountInputEl.addEventListener('change', (e) => {
    const n = Math.max(1, Math.min(10, Math.round(Number(e.target.value) || 1)));
    e.target.value = String(n);
    setPartyRunCount(n);
  });
}

function bindRuleCheckbox(elId, propName) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.addEventListener('change', (e) => {
    const checked = e.target.checked;
    if (state.plannerMode === 'multi') {
      const activeJob = getActiveMultiBossJob();
      if (activeJob) {
        if (!activeJob.rules) {
          const b = BOSSES.find(x => x.id === activeJob.bossId);
          activeJob.rules = createDefaultRulesForBoss(b);
        }
        activeJob.rules[propName] = checked;
        state.multiBossResults = null;
        renderAll();
        return;
      }
    }
    state[propName] = checked;
    renderAll();
  });
}

bindRuleCheckbox('ruleRequireBishop', 'requireBishop');
bindRuleCheckbox('ruleRequireSE', 'requireSE');
bindRuleCheckbox('ruleRequireHB', 'requireHB');
bindRuleCheckbox('ruleRequireBucc', 'requireBucc');
bindRuleCheckbox('ruleRequireShad', 'requireShad');
bindRuleCheckbox('ruleRequireNL', 'requireNL');
bindRuleCheckbox('rulePreferMw20', 'preferMw20');
bindRuleCheckbox('ruleRequireMage', 'requireMage');
bindRuleCheckbox('ruleAllowDualBox', 'allowDualBox');
function updateActivePugRule(propName, val) {
  if (state.plannerMode === 'multi') {
    const activeJob = getActiveMultiBossJob();
    if (activeJob) {
      if (!activeJob.rules) {
        const b = BOSSES.find(x => x.id === activeJob.bossId);
        activeJob.rules = createDefaultRulesForBoss(b);
      }
      activeJob.rules[propName] = val;
      state.multiBossResults = null;
      renderAll();
      return true;
    }
  }
  state[propName] = val;
  return false;
}

document.getElementById('ruleAllowPug').addEventListener('change', (e) => {
  const checked = e.target.checked;
  if (updateActivePugRule('allowPug', checked)) return;
  document.getElementById('pugClassSelectWrap').classList.toggle('hidden', !checked);
  renderAll();
});
document.getElementById('pugClassSelect').addEventListener('change', (e) => {
  if (updateActivePugRule('pugClass', e.target.value)) return;
  renderAll();
});
document.getElementById('pugCountSelect')?.addEventListener('change', (e) => {
  if (updateActivePugRule('pugCount', e.target.value)) return;
  renderAll();
});

document.getElementById('btnAddMember').addEventListener('click', () => {
  const newId = 'member_' + Date.now();
  state.members.push({
    id: newId,
    name: `團員 ${state.members.length + 1}`,
    classes: ['nl'],
    mainClass: 'nl',
    classLevels: { nl: 140 },
    classBosses: { nl: [...ALL_BOSS_IDS] },
    classMw20: {},
    classMaxRuns: {},
    classNames: {},
    discordId: '',
    preferredClass: 'nl',
    lockedClass: null,
    priorityAttend: false,
    note: '自訂新增團員',
    occasional: false,
    slots: {
      mon: [], tue: [], wed: [], thu: [], fri: [...EVENING_20_PLUS], sat: [...EVENING_20_PLUS], sun: [...EVENING_20_PLUS]
    }
  });
  state.activeMemberIds.push(newId);
  syncMultiBossCustomMemberIds([newId]);
  saveMembers(state.members);
  switchTab('members');
  renderAll();
});

document.getElementById('closeCopyModal').addEventListener('click', () => {
  document.getElementById('copyModal').classList.add('hidden');
});

// --- IMPORT / EXPORT MEMBERS & LOCKED LINEUPS ---
let currentIoTarget = 'members'; // 'members' | 'lockedLineups'

function normalizeImportedMembers(raw) {
  const arr = Array.isArray(raw) ? raw : (raw && Array.isArray(raw.members) ? raw.members : null);
  if (!arr) throw new Error('格式錯誤：找不到團員陣列資料');
  if (arr.length > 0 && arr[0] && (arr[0].bossId || arr[0].compSig) && !arr[0].classes) {
    throw new Error('此 JSON 為「已鎖定陣容」資料，請於上方資料類型切換為「🔒 已鎖定出團陣容」後再匯入');
  }
  const validClassIds = new Set(CLASSES.map(c => c.id));
  const validDayIds = DAYS.map(d => d.id);
  const validPeriodIds = new Set(PERIODS.map(p => p.id));

  return arr.map((item, idx) => {
    const classes = Array.isArray(item.classes)
      ? item.classes.filter(cid => validClassIds.has(cid))
      : ['nl'];
    if (classes.length === 0) classes.push('nl');

    const validBossIds = new Set(BOSSES.map(b => b.id));
    const classLevels = {};
    const classBosses = {};
    const classMw20 = {};
    const classMaxRuns = {};
    const classNames = {};
    classes.forEach(cid => {
      const rawLvl = item.classLevels && Number(item.classLevels[cid]);
      classLevels[cid] = (Number.isFinite(rawLvl) && rawLvl >= 1 && rawLvl <= 200) ? Math.round(rawLvl) : 140;
      if (item.classBosses && Array.isArray(item.classBosses[cid])) {
        classBosses[cid] = item.classBosses[cid].filter(bid => validBossIds.has(bid));
      } else {
        classBosses[cid] = [...ALL_BOSS_IDS];
      }
      if (item.classMw20 && item.classMw20[cid]) {
        classMw20[cid] = true;
      }
      if (item.classMaxRuns && Number(item.classMaxRuns[cid]) === 2) {
        classMaxRuns[cid] = 2;
      }
      if (item.classNames && typeof item.classNames[cid] === 'string' && item.classNames[cid].trim()) {
        classNames[cid] = item.classNames[cid].trim();
      }
    });

    const mainClass = (item.mainClass && classes.includes(item.mainClass))
      ? item.mainClass
      : (item.preferredClass && classes.includes(item.preferredClass))
      ? item.preferredClass
      : classes[0];

    const preferredClass = (item.preferredClass && classes.includes(item.preferredClass))
      ? item.preferredClass
      : mainClass;

    const lockedClass = (item.lockedClass && classes.includes(item.lockedClass))
      ? item.lockedClass
      : null;

    const slots = {};
    let timeRanges = null;
    validDayIds.forEach(dId => {
      const dayArr = item.slots && Array.isArray(item.slots[dId]) ? item.slots[dId] : [];
      slots[dId] = dayArr.filter(pId => validPeriodIds.has(pId));
      if (item.timeRanges && Array.isArray(item.timeRanges[dId])) {
        if (!timeRanges) timeRanges = {};
        timeRanges[dId] = mergeMinuteRanges(item.timeRanges[dId]);
        if (slots[dId].length === 0 && timeRanges[dId].length > 0) {
          slots[dId] = minuteRangesToSlots(timeRanges[dId]);
        }
      }
    });

    const normalized = {
      id: (typeof item.id === 'string' && item.id.trim()) ? item.id.trim() : `member_${Date.now()}_${idx}`,
      name: (typeof item.name === 'string' && item.name.trim()) ? item.name.trim() : `團員 ${idx + 1}`,
      classes,
      mainClass,
      classLevels,
      classBosses,
      classMw20,
      classMaxRuns,
      classNames,
      preferredClass,
      lockedClass,
      priorityAttend: !!item.priorityAttend,
      discordId: getMemberDiscordId({ discordId: item.discordId }),
      note: typeof item.note === 'string' ? item.note : '',
      occasional: !!item.occasional,
      slots
    };
    if (timeRanges) {
      normalized.timeRanges = timeRanges;
    }
    return normalized;
  });
}

function normalizeImportedLockedLineups(raw) {
  const arr = Array.isArray(raw)
    ? raw
    : (raw && Array.isArray(raw.lockedLineups))
    ? raw.lockedLineups
    : (raw && Array.isArray(raw.lineups))
    ? raw.lineups
    : null;
  if (!arr) throw new Error('格式錯誤：找不到已鎖定陣容陣列資料');
  if (arr.length > 0 && arr[0] && Array.isArray(arr[0].classes) && arr[0].slots && !Array.isArray(arr[0].members)) {
    throw new Error('此 JSON 為「團員名單」資料，請於上方資料類型切換為「👥 團員職業與時段名單」後再匯入');
  }

  const validClassIds = new Set(CLASSES.map(c => c.id));
  const validSlotKeys = new Set(['custom', ...DAYS.flatMap(d => PERIODS.map(p => `${d.id}_${p.id}`))]);

  return arr.map((item, idx) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${idx + 1} 筆鎖定陣容格式不正確`);
    const bossObj = BOSSES.find(b => b.id === item.bossId) || BOSSES.find(b => b.name === item.bossName) || BOSSES[0];
    const slotKey = (typeof item.slotKey === 'string' && validSlotKeys.has(item.slotKey)) ? item.slotKey : 'custom';
    let slotLabel = typeof item.slotLabel === 'string' && item.slotLabel.trim() ? item.slotLabel.trim() : '自訂時段';
    if (slotKey !== 'custom') {
      const [dId, pId] = slotKey.split('_');
      const dObj = DAYS.find(d => d.id === dId);
      const pObj = PERIODS.find(p => p.id === pId);
      if (dObj && pObj) slotLabel = `${dObj.fullLabel} ${pObj.timeRange}`;
    }

    const rawMembers = Array.isArray(item.members) ? item.members : [];
    if (rawMembers.length === 0) throw new Error(`第 ${idx + 1} 團缺少成員資料 (members)`);

    const members = rawMembers.map((mEntry, mIdx) => {
      const cid = validClassIds.has(mEntry.classId) ? mEntry.classId : 'nl';
      const cObj = CLASS_MAP[cid];
      const isPug = !!mEntry.isPug;
      const rawName = (typeof mEntry.memberName === 'string' && mEntry.memberName.trim())
        ? mEntry.memberName.trim()
        : `成員 ${mIdx + 1}`;
      const baseName = (typeof mEntry.baseName === 'string' && mEntry.baseName.trim())
        ? mEntry.baseName.trim()
        : rawName.replace(/\(雙開\)$/, '').trim();

      let resolvedMemberId = typeof mEntry.memberId === 'string' ? mEntry.memberId : null;
      if (!isPug) {
        const exactById = resolvedMemberId && state.members.find(x => x.id === resolvedMemberId);
        if (!exactById) {
          const byName = state.members.find(x => x.name === baseName || x.name === rawName);
          if (byName) resolvedMemberId = byName.id;
        }
      }

      const rawLvl = Number(mEntry.level);
      const level = (Number.isFinite(rawLvl) && rawLvl >= 1 && rawLvl <= 200) ? Math.round(rawLvl) : 140;

      return {
        memberId: isPug ? (resolvedMemberId || `__pug_${mIdx + 1}__`) : (resolvedMemberId || `member_unknown_${mIdx}`),
        memberName: rawName,
        baseName,
        classId: cid,
        classShort: cObj?.short || mEntry.classShort || cid,
        className: cObj?.name || mEntry.className || cid,
        badge: cObj?.badge || mEntry.badge || '',
        level,
        hasMw20: !!mEntry.hasMw20,
        isPug,
        isDualPrimary: !!mEntry.isDualPrimary,
        isDualSecondary: !!mEntry.isDualSecondary
      };
    });

    let compSig = typeof item.compSig === 'string' && item.compSig.trim() ? item.compSig.trim() : '';
    if (!compSig) {
      const countMap = {};
      CLASSES.forEach(c => countMap[c.id] = 0);
      members.forEach(m => countMap[m.classId] = (countMap[m.classId] || 0) + 1);
      compSig = CLASSES.filter(c => countMap[c.id] > 0).map(c => `${c.short}×${countMap[c.id]}`).join(' + ');
    }

    return {
      id: (typeof item.id === 'string' && item.id.trim()) ? item.id.trim() : `lock_${Date.now()}_${idx}`,
      title: (typeof item.title === 'string' && item.title.trim()) ? item.title.trim() : `第 ${idx + 1} 團｜${bossObj.name}`,
      bossId: bossObj.id,
      bossName: bossObj.name,
      slotKey,
      slotLabel,
      compSig,
      enabled: item.enabled !== false,
      members
    };
  });
}

function refreshIoModalContent(clearImportText = false) {
  const targetSelect = document.getElementById('ioTargetSelect');
  const exportTitle = document.getElementById('ioExportSectionTitle');
  const exportCountBadge = document.getElementById('ioExportCountBadge');
  const exportTextarea = document.getElementById('ioExportTextarea');
  const importTitle = document.getElementById('ioImportSectionTitle');
  const importLabel = document.getElementById('ioImportLabel');
  const importTextarea = document.getElementById('ioImportTextarea');
  const status = document.getElementById('ioStatusMsg');
  const btnMerge = document.getElementById('btnConfirmImportMerge');
  const btnReplace = document.getElementById('btnConfirmImportReplace');

  const isLockedTarget = currentIoTarget === 'lockedLineups';
  if (targetSelect) targetSelect.value = isLockedTarget ? 'lockedLineups' : 'members';

  const fileBtnLabel = document.getElementById('importFileBtnLabel');

  if (isLockedTarget) {
    exportTitle.textContent = '📤 匯出已鎖定出團陣容（JSON）';
    exportCountBadge.textContent = `目前共 ${state.lockedLineups.length} 團`;
    exportTextarea.value = JSON.stringify(state.lockedLineups, null, 2);
    importTitle.textContent = '📥 匯入已鎖定出團陣容（JSON）';
    importLabel.textContent = '貼上已鎖定陣容 JSON 代碼：';
    importTextarea.placeholder = '請在此貼上匯出的已鎖定陣容 JSON 資料...';
    if (fileBtnLabel) fileBtnLabel.textContent = '📂 選擇 .json 檔案';
    if (btnMerge) btnMerge.textContent = '➕ 合併加入現有鎖定陣容';
    if (btnReplace) btnReplace.textContent = '🔄 覆蓋現有鎖定陣容';
  } else {
    exportTitle.textContent = '📤 匯出團員資料（JSON）';
    exportCountBadge.textContent = `目前共 ${state.members.length} 人`;
    exportTextarea.value = JSON.stringify(state.members, null, 2);
    importTitle.textContent = '📥 匯入團員資料（JSON / CSV）';
    importLabel.textContent = '貼上匯出的團員 JSON 代碼或報名一覽 CSV：';
    importTextarea.placeholder = '請在此貼上匯出的團員 JSON 資料，或報名一覽 CSV 內容...';
    if (fileBtnLabel) fileBtnLabel.textContent = '📂 選擇 .json / .csv 檔案';
    if (btnMerge) btnMerge.textContent = '➕ 合併加入現有名單';
    if (btnReplace) btnReplace.textContent = '🔄 覆蓋現有名單';
  }

  if (clearImportText) {
    importTextarea.value = '';
  }
  status.textContent = '';
  status.className = 'text-xs font-semibold text-emerald-400';
}

function openIoModal(target = 'members') {
  currentIoTarget = target === 'lockedLineups' ? 'lockedLineups' : 'members';
  const modal = document.getElementById('ioModal');
  refreshIoModalContent(true);
  if (typeof modal?.showModal === 'function') {
    if (!modal.open) modal.showModal();
  } else if (typeof modal?.setAttribute === 'function') {
    modal.setAttribute('open', '');
  }
}

function closeIoModal() {
  const modal = document.getElementById('ioModal');
  if (typeof modal?.close === 'function') {
    if (modal.open) modal.close();
  } else if (typeof modal?.removeAttribute === 'function') {
    modal.removeAttribute('open');
  }
}

function applyImportedLockedLineups(importedList, mergeMode) {
  if (mergeMode) {
    const existingById = new Map((state.lockedLineups || []).map(l => [l.id, l]));
    importedList.forEach(item => {
      if (existingById.has(item.id)) {
        Object.assign(existingById.get(item.id), item);
      } else {
        state.lockedLineups.push(item);
      }
    });
  } else {
    state.lockedLineups = importedList;
  }
  saveLockedLineups(state.lockedLineups);
  if (state.selectedPreset !== 'custom') {
    applyPreset(state.selectedPreset);
  } else {
    const usage = getLockedUsage();
    state.activeMemberIds = state.members.filter(m => !usage.isMemberFullyExcluded(m)).map(m => m.id);
  }
  renderAll();
  closeIoModal();
}

function syncMultiBossCustomMemberIds(memberIds = [], { replaceAll = false } = {}) {
  if (!Array.isArray(state.multiBossQueue)) return;
  const validIds = new Set(state.members.map(m => m.id));
  const allIds = state.members.map(m => m.id);
  state.multiBossQueue.forEach(job => {
    if (!Array.isArray(job.customMemberIds)) return;
    if (replaceAll) {
      job.customMemberIds = [...allIds];
    } else {
      const next = job.customMemberIds.filter(id => validIds.has(id));
      memberIds.forEach(id => {
        if (validIds.has(id) && !next.includes(id)) next.push(id);
      });
      job.customMemberIds = next;
    }
  });
  state.multiBossResults = null;
}

function applyImportedMembers(importedList, mergeMode) {
  if (mergeMode) {
    const existingMap = new Map(state.members.map(m => [m.id, m]));
    const touchedIds = [];
    importedList.forEach(m => {
      if (existingMap.has(m.id)) {
        const existingByName = state.members.find(x => x.name === m.name);
        if (existingByName) {
          Object.assign(existingByName, m, { id: existingByName.id });
          touchedIds.push(existingByName.id);
        } else {
          m.id = `${m.id}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
          state.members.push(m);
          touchedIds.push(m.id);
        }
      } else {
        const existingByName = state.members.find(x => x.name === m.name);
        if (existingByName) {
          Object.assign(existingByName, m, { id: existingByName.id });
          touchedIds.push(existingByName.id);
        } else {
          state.members.push(m);
          touchedIds.push(m.id);
        }
      }
    });
    syncMultiBossCustomMemberIds(touchedIds);
  } else {
    state.members = importedList;
    syncMultiBossCustomMemberIds([], { replaceAll: true });
  }
  state.activeMemberIds = state.members.map(m => m.id);
  state.selectedPreset = 'custom';
  saveMembers(state.members);
  renderAll();
  closeIoModal();
}

const ioModalEl = document.getElementById('ioModal');
document.getElementById('btnIoMembers').addEventListener('click', () => openIoModal('members'));
document.getElementById('ioTargetSelect').addEventListener('change', (e) => {
  currentIoTarget = e.target.value === 'lockedLineups' ? 'lockedLineups' : 'members';
  refreshIoModalContent(false);
});
document.getElementById('closeIoModal').addEventListener('click', closeIoModal);
if (ioModalEl && !('closedBy' in HTMLDialogElement.prototype)) {
  const outsideDialog = (e) => {
    const r = ioModalEl.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  ioModalEl.addEventListener('pointerdown', (e) => {
    pressedOutside = outsideDialog(e);
  });
  ioModalEl.addEventListener('pointerup', (e) => {
    if (pressedOutside && outsideDialog(e)) closeIoModal();
    pressedOutside = false;
  });
}

document.getElementById('btnCopyExportJson').addEventListener('click', () => {
  const textarea = document.getElementById('ioExportTextarea');
  const status = document.getElementById('ioStatusMsg');
  textarea.select();
  try {
    navigator.clipboard.writeText(textarea.value);
    status.className = 'text-xs font-semibold text-emerald-400';
    status.textContent = '✅ 已複製匯出 JSON 到剪貼簿！';
  } catch (e) {}
});

document.getElementById('btnDownloadExportJson').addEventListener('click', () => {
  const isLockedTarget = currentIoTarget === 'lockedLineups';
  const dataStr = JSON.stringify(isLockedTarget ? state.lockedLineups : state.members, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = isLockedTarget ? `artale_locked_lineups_${dateStr}.json` : `artale_members_${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  const status = document.getElementById('ioStatusMsg');
  status.className = 'text-xs font-semibold text-emerald-400';
  status.textContent = '✅ 已開始下載 JSON 檔案！';
});

document.getElementById('importFileInput').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById('ioImportTextarea').value = String(reader.result || '');
    const status = document.getElementById('ioStatusMsg');
    status.className = 'text-xs font-semibold text-emerald-400';
    status.textContent = `📂 已載入檔案：${file.name}（請點右下角確認匯入）`;
  };
  reader.readAsText(file, 'utf-8');
  e.target.value = '';
});

function parseCsvRows(rawText) {
  const text = String(rawText || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some(c => c.trim() !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell);
  if (row.some(c => c.trim() !== '')) rows.push(row);
  return rows;
}

const CSV_CLASS_ALIASES = [
  ['夜使者', 'nl'], ['標賊', 'nl'], ['鏢賊', 'nl'],
  ['暗影神偷', 'shad'], ['刀賊', 'shad'],
  ['箭神', 'bm'],
  ['神射手', 'mm'], ['弩手', 'mm'],
  ['主教', 'bs'], ['祭司', 'bs'],
  ['冰雷', 'il'],
  ['火毒', 'fp'],
  ['黑騎士', 'dk'], ['黑騎', 'dk'], ['龍騎士', 'dk'],
  ['英雄', 'hero'],
  ['聖騎士', 'pala'],
  ['拳霸', 'bucc'],
  ['槍神', 'cors'],
  ['聖魂', 'sm'],
  ['烈焰', 'fw'],
  ['破風', 'wb'],
  ['暗夜', 'nw'],
  ['閃雷', 'st']
];

function mapCsvClassNameToId(rawJob) {
  const s = String(rawJob || '').trim();
  if (!s) return null;
  const direct = CLASSES.find(c => c.id === s || c.short === s || c.name === s);
  if (direct) return direct.id;
  for (const [kw, cid] of CSV_CLASS_ALIASES) {
    if (s.includes(kw)) return cid;
  }
  return null;
}

function parseCsvBosses(rawBosses, isExcludedStatus) {
  if (isExcludedStatus) return [];
  const s = String(rawBosses || '').trim();
  if (!s) return [...ALL_BOSS_IDS];
  const tokens = s.split(/[、,，/；;\n]+/).map(t => t.trim()).filter(Boolean);
  const found = new Set();
  tokens.forEach(tok => {
    if (tok.includes('困難拉圖') || tok.includes('困拉')) {
      found.add('hpap');
    } else if (tok.includes('拉圖') || tok.includes('普拉')) {
      found.add('pap');
    } else if (tok.includes('炎魔') || tok.includes('炎')) {
      found.add('zakum');
    } else if (tok.includes('蝴蝶') || tok.includes('艾畢')) {
      found.add('epinea');
    } else if (tok.includes('樹王') || tok.includes('克雷')) {
      found.add('krexel');
    } else if (tok.includes('龍王')) {
      found.add('horntail');
    }
  });
  return found.size > 0 ? [...found] : [...ALL_BOSS_IDS];
}

const CSV_DAY_PATTERNS = [
  [/\(一\)|週一|星期一/, 'mon'],
  [/\(二\)|週二|星期二/, 'tue'],
  [/\(三\)|週三|星期三/, 'wed'],
  [/\(四\)|週四|星期四/, 'thu'],
  [/\(五\)|週五|星期五/, 'fri'],
  [/\(六\)|週六|星期六/, 'sat'],
  [/\(日\)|週日|星期日/, 'sun']
];

function parseCsvTimeRanges(rawSlots) {
  const timeRanges = {};
  DAYS.forEach(d => { timeRanges[d.id] = []; });
  const text = String(rawSlots || '').trim();
  if (!text) return timeRanges;

  const daySegments = text.split(/[；;\n]+/).map(s => s.trim()).filter(Boolean);
  daySegments.forEach(seg => {
    let dayId = null;
    for (const [re, id] of CSV_DAY_PATTERNS) {
      if (re.test(seg)) { dayId = id; break; }
    }
    if (!dayId) return;

    const rangeRe = /(\d{1,2})(?::(\d{2}))?\s*[–—\-~～]\s*(\d{1,2})(?::(\d{2}))?/g;
    let m;
    while ((m = rangeRe.exec(seg)) !== null) {
      const startH = Number(m[1]);
      const startMin = Number(m[2] || 0);
      const endH = Number(m[3]);
      const endMin = Number(m[4] || 0);
      let startM = Math.max(0, Math.min(DAY_SELECT_END_MIN, startH * 60 + startMin));
      let endM = Math.max(0, Math.min(DAY_SELECT_END_MIN, endH * 60 + endMin));
      if (startM < DAY_SELECT_START_MIN && endM <= DAY_SELECT_START_MIN && endM > startM) {
        startM += 1440;
        endM += 1440;
      } else if (endM === 0 && startM > 0) {
        endM = 1440;
      } else if (endM <= startM) {
        endM = endM <= DAY_SELECT_START_MIN ? endM + 1440 : 1440;
      }
      if (endM > startM) {
        timeRanges[dayId].push({ start: startM, end: endM });
      }
    }
    timeRanges[dayId] = mergeMinuteRanges(timeRanges[dayId]);
  });
  return timeRanges;
}

function parseCsvSlots(rawSlots) {
  const ranges = parseCsvTimeRanges(rawSlots);
  const slots = {};
  DAYS.forEach(d => {
    slots[d.id] = minuteRangesToSlots(ranges[d.id]);
  });
  return slots;
}

function parseRaidRegistrationCsv(rawText) {
  const rows = parseCsvRows(rawText);
  if (rows.length < 2) {
    throw new Error('CSV 內容至少需要包含標題列與 1 筆團員資料');
  }
  const headers = rows[0].map(h => h.trim());
  const col = (names) => headers.findIndex(h => names.some(n => h === n || h.includes(n)));
  const idxPlayer = col(['玩家', '團員', 'name']);
  const idxChar = col(['角色']);
  const idxJob = col(['職業', 'class']);
  const idxLevel = col(['等級', 'level', 'lv']);
  const idxMw20 = col(['楓祝', '楓葉祝福', 'mw20']);
  const idxMain = col(['主要角色', '主要', '本尊']);
  const idxStatus = col(['本週狀態', '狀態']);
  const idxBosses = col(['想打的王', '王']);
  const idxDual = col(['雙開']);
  const idxSlots = col(['有空時段', '時段']);

  if (idxPlayer === -1 || idxJob === -1) {
    throw new Error('CSV 標題列須包含「玩家」與「職業」欄位');
  }

  const byPlayer = new Map();
  const isTruthyFlag = (val) => /^(有|是|true|1|v|✓|✔|o|yes|主要|主)$/i.test(String(val || '').trim());

  rows.slice(1).forEach((r, rowIdx) => {
    const playerName = String(r[idxPlayer] || '').trim();
    const rawJob = String(r[idxJob] || '').trim();
    if (!playerName || !rawJob) return;

    const cid = mapCsvClassNameToId(rawJob);
    if (!cid) {
      throw new Error(`第 ${rowIdx + 2} 列無法辨識職業「${rawJob}」`);
    }

    const levelNum = idxLevel !== -1 ? parseInt(String(r[idxLevel] || '').trim(), 10) : 140;
    const level = (Number.isFinite(levelNum) && levelNum >= 1 && levelNum <= 200) ? levelNum : 140;
    const mw20 = idxMw20 !== -1 && isTruthyFlag(r[idxMw20]);
    const explicitMain = idxMain !== -1 && isTruthyFlag(r[idxMain]);
    const statusText = idxStatus !== -1 ? String(r[idxStatus] || '').trim() : '';
    const isExcludedStatus = /(不排|外面團|請假|暫停|休息|不打)/.test(statusText);
    const charName = idxChar !== -1 ? String(r[idxChar] || '').trim() : '';
    const bosses = parseCsvBosses(idxBosses !== -1 ? r[idxBosses] : '', isExcludedStatus);
    const dualText = idxDual !== -1 ? String(r[idxDual] || '').trim() : '';
    const rowTimeRanges = parseCsvTimeRanges(idxSlots !== -1 ? r[idxSlots] : '');

    if (!byPlayer.has(playerName)) {
      const emptySlots = {};
      const emptyTimeRanges = {};
      DAYS.forEach(d => {
        emptySlots[d.id] = [];
        emptyTimeRanges[d.id] = [];
      });
      byPlayer.set(playerName, {
        id: `csv_${Date.now()}_${byPlayer.size}`,
        name: playerName,
        classes: [],
        mainClass: null,
        explicitMainSet: false,
        classLevels: {},
        classNames: {},
        classBosses: {},
        classMw20: {},
        preferredClass: null,
        lockedClass: null,
        priorityAttend: false,
        occasional: false,
        noteParts: [],
        slots: emptySlots,
        timeRanges: emptyTimeRanges
      });
    }

    const entry = byPlayer.get(playerName);
    if (!entry.classes.includes(cid)) {
      entry.classes.push(cid);
    }
    entry.classLevels[cid] = Math.max(entry.classLevels[cid] || 0, level);
    if (charName) entry.classNames[cid] = charName;
    entry.classBosses[cid] = bosses;
    if (mw20) entry.classMw20[cid] = true;

    if (explicitMain) {
      entry.mainClass = cid;
      entry.explicitMainSet = true;
    } else if (!entry.explicitMainSet && !entry.mainClass && !isExcludedStatus) {
      entry.mainClass = cid;
    }

    if (statusText.includes('偶爾')) entry.occasional = true;
    if (statusText) {
      const label = charName ? `${charName}(${CLASS_MAP[cid]?.short || cid}): ${statusText}` : statusText;
      if (!entry.noteParts.includes(label)) entry.noteParts.push(label);
    }
    if (/^(可以|可|是|true|1|有)$/i.test(dualText) && !entry.noteParts.includes('可雙開')) {
      entry.noteParts.push('可雙開');
    }

    DAYS.forEach(d => {
      if (rowTimeRanges[d.id] && rowTimeRanges[d.id].length > 0) {
        entry.timeRanges[d.id] = mergeMinuteRanges([...entry.timeRanges[d.id], ...rowTimeRanges[d.id]]);
        entry.slots[d.id] = minuteRangesToSlots(entry.timeRanges[d.id]);
      }
    });
  });

  if (byPlayer.size === 0) {
    throw new Error('CSV 內沒有找到有效的團員資料列');
  }

  return [...byPlayer.values()].map(entry => ({
    id: entry.id,
    name: entry.name,
    classes: entry.classes,
    mainClass: entry.mainClass || entry.classes[0],
    classLevels: entry.classLevels,
    classNames: entry.classNames,
    classBosses: entry.classBosses,
    classMw20: entry.classMw20,
    preferredClass: entry.mainClass || entry.classes[0],
    lockedClass: null,
    priorityAttend: false,
    occasional: entry.occasional,
    note: entry.noteParts.join('｜'),
    slots: entry.slots,
    timeRanges: entry.timeRanges
  }));
}

function isLikelyCsvInput(rawText) {
  const cleaned = String(rawText || '').replace(/^\uFEFF/, '').trim();
  if (!cleaned || cleaned.startsWith('{') || cleaned.startsWith('[')) return false;
  const firstLine = cleaned.split(/\r?\n/)[0] || '';
  return firstLine.includes(',');
}

function handleConfirmImport(mergeMode) {
  const status = document.getElementById('ioStatusMsg');
  const rawText = document.getElementById('ioImportTextarea').value.trim();
  if (!rawText) {
    status.className = 'text-xs font-semibold text-rose-400';
    status.textContent = '⚠️ 請先貼上 JSON / CSV 內容，或選擇 .json / .csv 檔案';
    return;
  }
  try {
    if (isLikelyCsvInput(rawText)) {
      if (currentIoTarget === 'lockedLineups') {
        throw new Error('CSV 報名表僅支援匯入至「團員資料」，請先切換目標為團員資料');
      }
      const csvMembers = parseRaidRegistrationCsv(rawText);
      const list = normalizeImportedMembers(csvMembers);
      status.className = 'text-xs font-semibold text-emerald-400';
      applyImportedMembers(list, mergeMode);
      return;
    }

    const parsed = JSON.parse(rawText);
    if (currentIoTarget === 'lockedLineups') {
      const list = normalizeImportedLockedLineups(parsed);
      status.className = 'text-xs font-semibold text-emerald-400';
      applyImportedLockedLineups(list, mergeMode);
    } else {
      const list = normalizeImportedMembers(parsed);
      status.className = 'text-xs font-semibold text-emerald-400';
      applyImportedMembers(list, mergeMode);
    }
  } catch (err) {
    status.className = 'text-xs font-semibold text-rose-400';
    status.textContent = `❌ 匯入解析失敗：${err.message || '格式不正確'}`;
  }
}

document.getElementById('btnConfirmImportReplace').addEventListener('click', () => handleConfirmImport(false));
document.getElementById('btnConfirmImportMerge').addEventListener('click', () => handleConfirmImport(true));

initThemeToggle();
initBackToTop();
renderAll();
