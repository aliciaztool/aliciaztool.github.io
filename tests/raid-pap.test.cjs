const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(require('node:path').join(__dirname, '../js/raid.js'), 'utf8');

function run(code) {
  const element = { addEventListener() {}, querySelectorAll: () => [] };
  const storage = new Map();
  return vm.runInNewContext(source.replace(/\binitThemeToggle\(\);[\s\S]*$/, '') + '\n' + code, {
    document: { getElementById: () => element, querySelectorAll: () => [] },
    HTMLDialogElement: class {},
    escapeHtml: value => String(value),
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) }
  });
}

test('Discord excludes a one-character Papulatus lineup from the event count', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'pap');
    const member = { id: 'deji', name: 'PlayerA' };
    formatMultiBossPlanDiscord({ scheduled: [{
      boss, slotKey: 'custom', slotLabel: '待定',
      parties: [{ assignment: [{ member, classId: 'bs', classObj: CLASS_MAP.bs, level: 140 }] }]
    }] });
  `);
  assert.match(output, /共 \*\*0\*\* 場/);
  assert.match(output, /本週無法成團/);
  assert.match(output, /至少需 2 個角色/);
});

test('outside recruitment starts enabled and explicit opt-outs survive a reload', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'pap');
    state.members = parseRaidRegistrationCsv([
      '玩家,職業,等級,想打的王,有空時段',
      '甲,夜使者,160,普通拉圖斯,12/13(日) 20:00–23:00',
      '乙,英雄,160,普通拉圖斯,12/13(日) 20:00–23:00'
    ].join('\\n'));
    state.multiBossQueue = [{ bossId: boss.id, slotKey: 'sun_r1200_1380' }];
    const defaultPlan = computeMultiBossPlans()[0];
    const defaultSingle = state.allowPug;
    state.multiBossQueue[0].rules = { ...createDefaultRulesForBoss(boss), allowPug: false };
    const optedOut = computeMultiBossPlans()[0];
    state.allowPug = true;
    savePlannerSettings();
    const savedOn = loadPlannerSettings().allowPug;
    state.allowPug = false;
    savePlannerSettings();
    const restored = loadPlannerSettings();
    [defaultSingle, defaultPlan.pugCount, optedOut.pugCount, savedOn, restored.allowPug,
      restored.multiBossQueue[0].rules.allowPug];
  `);
  assert.deepEqual(Array.from(output), [true, 4, 0, true, false, false]);
});

test('weekly coverage uses the same morning and overnight hours as the member editor', () => {
  const output = run(`
    state.selectedBossId = 'pap';
    state.members = parseRaidRegistrationCsv([
      '玩家,職業,等級,想打的王,有空時段',
      '晨間成員,夜使者,160,普通拉圖斯,12/13(日) 08:00–09:00',
      '跨日成員,主教,150,普通拉圖斯,12/13(日) 23:00–02:00'
    ].join('\\n'));
    renderScheduleHeatmap();
    document.getElementById('heatmapTable').innerHTML;
  `);
  assert.equal((output.match(/scope="row"/g) || []).length, 24);
  assert.match(output, /08:00 ~ 09:00(?:(?!<\/tr>)[\s\S])*晨間成員/);
  assert.match(output, /class="block[^"]*">隔日<\/span>\s*<span[^>]*>01:00 ~ 02:00<\/span>(?:(?!<\/tr>)[\s\S])*跨日成員/);
  assert.match(output, /data-slot="sun_r1500_1560"/);
});

test('a player cannot be placed in overlapping raids across midnight', () => {
  const output = run(`
    const result = evaluateMultiRunDayConflicts([
      { isFixed: true, memberIds: ['player'], candidateSlots: [parseSlotKey('sun_r1380_1560')] },
      { isFixed: true, memberIds: ['player'], candidateSlots: [parseSlotKey('mon_r60_120')] }
    ]);
    result.timeOverlapCount;
  `);
  assert.equal(output, 1);
});

test('multi-boss planning fills only runs not covered by enabled locks for the same boss', () => {
  const output = run(`
    state.members = [];
    state.lockExcludeMode = 'none';
    state.multiBossQueue = [
      { uid: 'tree-auto', bossId: 'krexel', slotKey: 'custom' },
      { uid: 'tree-saturday', bossId: 'krexel', slotKey: 'sat_r1320_1380' },
      { uid: 'pap', bossId: 'pap', slotKey: 'custom' },
      { uid: 'zakum', bossId: 'zakum', slotKey: 'custom' },
      { uid: 'hard-pap', bossId: 'hpap', slotKey: 'custom' }
    ];
    state.lockedLineups = [
      { bossId: 'krexel', slotKey: 'sat_r1320_1380' },
      { bossId: 'pap', slotKey: 'custom' },
      { bossId: 'zakum', slotKey: 'fri_r1320_1440' },
      { bossId: 'hpap', enabled: false }
    ];
    const remaining = computeMultiBossPlans()[0].scheduled.map(entry => entry.uid);
    state.multiBossQueue = [{ uid: 'tree-only', bossId: 'krexel', slotKey: 'custom' }];
    renderMultiBossResults();
    JSON.stringify([remaining, state.multiBossQueue.length, state.multiBossPlans.length,
      document.getElementById('resultsContainer').innerHTML]);
  `);
  const [remaining, requested, plans, message] = JSON.parse(output);
  assert.deepEqual(remaining, ['tree-auto', 'hard-pap']);
  assert.equal(requested, 1);
  assert.equal(plans, 0);
  assert.match(message, /指定團次已全部鎖定/);
});

test('multi-boss results group unused eligible characters by player and omit locked characters', () => {
  const output = run(`
    state.members = parseRaidRegistrationCsv([
      '玩家,角色,職業,等級,想打的王,有空時段',
      'PlayerA,PlayerA,夜使者,162,普通拉圖斯,12/13(日) 20:00–23:00',
      'PlayerA,HeroA,英雄,152,普通拉圖斯,12/13(日) 20:00–23:00',
      'PlayerA,BishopA,主教,140,普通拉圖斯,12/13(日) 20:00–23:00',
      'PlayerJ,PlayerJ,箭神,102,普通拉圖斯,12/13(日) 20:00–23:00',
      '候補,矮弓,箭神,70,普通拉圖斯,12/13(日) 20:00–23:00'
    ].join('\\n'));
    state.lockExcludeMode = 'class';
    state.lockedLineups = [{ bossId: 'zakum', members: [{ memberId: state.members[0].id, classId: 'bs' }] }];
    state.multiBossQueue = [{ bossId: 'pap', slotKey: 'sun_r1200_1380',
      rules: { allowDualBox: false, allowPug: false } }];
    renderMultiBossResults();
    const result = state.multiBossPlans[0].unusedMembers;
    JSON.stringify([result, document.getElementById('resultsContainer').innerHTML]);
  `);
  const [unused, rendered] = JSON.parse(output);
  assert.match(rendered, /未排到的角色/);
  assert.match(rendered, /HeroA（英雄） Lv\.152/);
  assert.equal(unused.length, 1);
  assert.equal(unused[0].member.name, 'PlayerA');
  assert.deepEqual(unused[0].classIds, ['hero']);
});

test('Sunday Papulatus can use two registered characters from one player', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'pap');
    const members = parseRaidRegistrationCsv([
      '玩家,職業,等級,想打的王,可以雙開,有空時段',
      'PlayerA,主教,140,普通拉圖斯,可以,12/13(日) 20:00–02:00',
      'PlayerA,英雄,152,普通拉圖斯,可以,12/13(日) 20:00–02:00'
    ].join('\\n'));
    state.members = members;
    state.multiBossQueue = [{
      bossId: boss.id, slotKey: 'custom', customMemberIds: members.map(m => m.id),
      rules: { ...createDefaultRulesForBoss(boss), allowPug: false }
    }];
    const plan = computeMultiBossPlans()[0];
    const entry = plan.scheduled[0];
    state.multiBossQueue[0].rules.allowDualBox = false;
    const withoutDualBox = computeMultiBossPlans()[0].scheduled[0];
    state.multiBossQueue[0].rules.allowDualBox = true;
    state.multiBossQueue[0].rules.allowPug = true;
    const withPugs = computeMultiBossPlans(16, undefined, { prioritizeCharacterCoverage: false })[0].scheduled[0];
    state.multiBossQueue[0].rules.allowDualBox = false;
    state.multiBossQueue[0].rules.pugCount = '1';
    const withOnePug = computeMultiBossPlans()[0].scheduled[0];
    [
      entry.filledCount, entry.resolvedSlotKey, formatMultiBossPlanDiscord(plan),
      withoutDualBox.filledCount, withPugs.filledCount, withOnePug.filledCount
    ];
  `);
  assert.equal(output[0], 2);
  assert.match(output[1], /^sun/);
  assert.match(output[2], /共 \*\*1\*\* 場・\*\*1\*\* 位/);
  assert.match(output[2], /1 位成員（2 角）/);
  assert.equal(output[3], 0);
  assert.equal(output[4], 6, 'Auto recruitment should fill the chosen Papulatus lineup');
  assert.equal(output[5], 2);
});

test('multi-boss Papulatus fills empty slots with visible guests only when recruitment is enabled', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'pap');
    const members = parseRaidRegistrationCsv([
      '玩家,職業,等級,想打的王,有空時段',
      ...Array.from({ length: 4 }, (_, index) =>
        ['玩家' + index, '夜使者', 160, '普通拉圖斯', '12/13(日) 20:00–23:00'].join(','))
    ].join('\\n'));
    state.members = members;
    const rules = { ...createDefaultRulesForBoss(boss), allowPug: true };
    state.multiBossQueue = [{ bossId: boss.id, slotKey: 'sun_r1200_1380', rules }];
    const withGuests = computeMultiBossPlans()[0];
    rules.allowPug = false;
    const withoutGuests = computeMultiBossPlans()[0];
    JSON.stringify([
      withGuests.usedHumanCount, withGuests.pugCount, formatMultiBossPlanDiscord(withGuests),
      withoutGuests.scheduled[0].statusText
    ]);
  `);
  const [guildCount, guestCount, announcement, status] = JSON.parse(output);
  assert.equal(guildCount, 4);
  assert.equal(guestCount, 2);
  assert.match(announcement, /4 位成員・外找 2/);
  assert.match(announcement, /需要外找 2 人/);
  assert.doesNotMatch(status, /外找/);
});

test('level 125 qualifies for normal Zakum loot runs and level 124 does not', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'zakum');
    state.members = parseRaidRegistrationCsv([
      '玩家,職業,等級,想打的王,有空時段',
      'PlayerG,烈焰巫師,125,普通炎魔,12/13(日) 20:00–23:00',
      '未達門檻,英雄,124,普通炎魔,12/13(日) 20:00–23:00'
    ].join('\\n'));
    const names = getSlotAvailableMembersForBoss('sun_r1200_1380', boss).map(member => member.name);
    const member = state.members[0];
    const classId = member.classes[0];
    const announcement = formatDiscordBossBlock(boss, 'sun_r1200_1380', '', [{
      assignment: [{ member, classId, classObj: CLASS_MAP[classId], level: 125 }]
    }]);
    JSON.stringify([names, formatClassLevelTagHtml(classId, 125), announcement]);
  `);
  const [names, label, announcement] = JSON.parse(output);
  assert.deepEqual(names, ['PlayerG']);
  assert.match(label, /炎魔.*打寶.*無經驗/);
  assert.match(announcement, /Lv\.125～134 的角色可打寶，無經驗/);
});

test('normal Zakum defaults to optional Hyper Body in both planning modes', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'zakum');
    const rules = createDefaultRulesForBoss(boss);
    const defaultMissing = analyzeMissingForMultiBoss([], boss, rules).missingRoles;
    const customMissing = analyzeMissingForMultiBoss([], boss, { ...rules, requireHB: true }).missingRoles;
    [state.requireHB, rules.requireHB, defaultMissing.includes('黑騎士(火)'), customMissing.includes('黑騎士(火)')];
  `);
  assert.deepEqual(Array.from(output), [false, false, false, true]);
});

test('the four published time slots can place a real teammate with PlayerA on Sunday', () => {
  const output = run(`
    const regular = '普通樹王、普通炎魔、普通拉圖斯';
    const late = '12/11(五) 22:00–02:00；12/12(六) 22:00–02:00；12/14(一) 22:00–02:00';
    const sunday = '12/13(日) 20:00–02:00';
    const weekend = late + '；' + sunday;
    const weekEvenings = [8, 9, 10, 11, 12, 13, 14]
      .map((date, index) => '12/' + date + '(' + '二三四五六日一'[index] + ') 20:00–24:00').join('；');
    const starTimes = weekEvenings.replace('12/10(四) 20:00–24:00', '12/10(四) 13:00–17:00')
      + '；12/12(六) 13:00–17:00；12/13(日) 13:00–17:00';
    const rows = [
      '玩家,職業,等級,楓祝20,主要角色,本週狀態,想打的王,可以雙開,有空時段'
    ];
    function add(name, chars, times, dual = '', bosses = regular) {
      chars.forEach(([job, level, mw = '', status = ''], index) => {
        rows.push([name, job, level, mw, index === 0 ? '★' : '', status, bosses, dual, times].join(','));
      });
    }
    add('PlayerA', [['夜使者', 162, '有'], ['英雄', 152], ['主教', 140]], '12/13(日) 09:00–11:00、13:00–17:00、20:00–02:00', '可以');
    add('PlayerB', [['夜使者', 172], ['箭神', 169], ['主教', 142]], late + '；12/08(二) 22:00–02:00；12/09(三) 22:00–02:00；12/10(四) 22:00–02:00', '可以');
    add('PlayerC', [['黑騎士', 168]], '12/11(五) 22:00–01:00；12/12(六) 22:00–01:00；12/14(一) 20:00–02:00', '', '普通樹王');
    add('PlayerD', [['神射手', 168, '有'], ['箭神', 163], ['主教', 138]], starTimes, '可以');
    add('PlayerE', [['冰雷大魔導士', 153]], '12/12(六) 13:00–17:00、20:00–23:00；12/13(日) 13:00–17:00、20:00–23:00');
    add('PlayerF', [['夜使者', 168, '有'], ['箭神', 159], ['主教', 153], ['黑騎士', 168, '', '外面團（不排）']], weekend.replace('12/14(一) 22:00', '12/14(一) 20:00') + '；12/10(四) 20:00–02:00', '可以');
    add('PlayerG', [['烈焰巫師', 125]], sunday + '；12/14(一) 20:00–02:00', '', '普通炎魔');
    add('PlayerH', [['夜使者', 166, '有']], weekend.replace('12/11(五) 22:00', '12/11(五) 20:00').replace('12/12(六) 22:00', '12/12(六) 20:00') + '；12/12(六) 09:00–11:00', '', '普通樹王');
    add('PlayerI', [['主教', 166], ['冰雷大魔導士', 160], ['槍神', 132]], weekEvenings);
    add('PlayerJ', [['箭神', 102]], sunday + '；12/14(一) 20:00–02:00', '', '普通拉圖斯');
    state.members = parseRaidRegistrationCsv(rows.join('\\n'));
    state.members.find(member => member.name === 'PlayerI').classBosses.cors = ['pap'];
    state.multiBossQueue = [
      ['pap', 'mon_r1320_1440'],
      ['zakum', 'fri_r1320_1440'],
      ['krexel', 'sat_r1320_1380'],
      ['pap', 'sun_r1200_1380']
    ].map(([bossId, slotKey]) => {
      const rules = createDefaultRulesForBoss(BOSSES.find(b => b.id === bossId));
      return { bossId, slotKey, rules: { ...rules, allowPug: bossId !== 'pap' } };
    });
    const plan = computeMultiBossPlans()[0];
    state.multiBossQueue[3].rules.allowPug = true;
    const withSundayPugs = computeMultiBossPlans()[0];
    const sundayWithPugs = withSundayPugs.scheduled[3].parties.flatMap(p => p.assignment);
    state.multiBossQueue = [0, 2, 3, 1].map(index => ({
      ...state.multiBossQueue[index], slotKey: 'custom',
      customMemberIds: state.members.map(m => m.id),
      rules: { ...state.multiBossQueue[index].rules, allowPug: true }
    }));
    const coverageQueue = [1, 3, 0, 2].map(index => state.multiBossQueue[index]);
    const coveragePlan = computeMultiBossPlans(16, coverageQueue)[0];
    const coverageCharacters = new Set(coveragePlan.scheduled.flatMap(entry =>
      entry.parties.flatMap(p => p.assignment).filter(a => !a.member.isPug)
        .map(a => (a.member.baseMemberId || a.member.id) + ':' + a.classId)
    )).size;
    const coverageZakum = coveragePlan.scheduled.find(entry => entry.boss.id === 'zakum');
    const coverageZakumGuildCount = coverageZakum.parties.flatMap(p => p.assignment).filter(a => !a.member.isPug).length;
    const coveragePapGuildCounts = coveragePlan.scheduled.filter(entry => entry.boss.id === 'pap')
      .map(entry => entry.parties.flatMap(p => p.assignment).filter(a => !a.member.isPug).length).sort();
    const coveragePapBishops = coveragePlan.scheduled.filter(entry => entry.boss.id === 'pap').map(entry => {
      const guild = entry.parties.flatMap(p => p.assignment).filter(a => !a.member.isPug);
      return { players: new Set(guild.map(a => a.member.baseMemberId || a.member.id)).size,
        bishops: guild.filter(a => a.classId === 'bs').length };
    }).sort((a, b) => a.players - b.players);
    const coverageAvailabilityValid = coveragePlan.scheduled.every(entry =>
      !entry.timeOverlapConflict && entry.parties.every(p => p.assignment.every(a =>
        a.member.isPug || isMemberAvailableForSlotKey(resolveLiveMember(a.member), entry.resolvedSlotKey)
      ))
    );
    const zakumSlot = parseSlotKey(coverageZakum.resolvedSlotKey);
    const sameDayPap = coveragePlan.scheduled.find(entry =>
      entry.boss.id === 'pap' && parseSlotKey(entry.resolvedSlotKey)?.dayId === zakumSlot.dayId
    );
    const turnaround = sameDayPap ? parseSlotKey(sameDayPap.resolvedSlotKey).startMin - zakumSlot.endMin : null;
    const corsairBoss = coveragePlan.scheduled.find(entry => entry.parties.some(p =>
      p.assignment.some(a => a.member.name === 'PlayerI' && a.classId === 'cors')
    ))?.boss.id;
    const doubleTreeQueue = ['krexel', 'krexel', 'zakum', 'pap'].map((bossId, index) => ({
      uid: 'double-tree-' + index, bossId, slotKey: 'custom', customMemberIds: state.members.map(m => m.id)
    }));
    const doubleTreePlans = [false, true].map(prioritizeCharacterCoverage => {
      const plan = computeMultiBossPlans(16, doubleTreeQueue, { prioritizeCharacterCoverage })[0];
      const treePairs = plan.scheduled.filter(entry => entry.boss.id === 'krexel').map(entry => {
        const guild = entry.parties.flatMap(p => p.assignment).filter(a => !a.member.isPug);
        return { players: guild.length, bishop: guild.some(a => a.classId === 'bs'), mage: guild.some(a => a.classId === 'il') };
      });
      return { treePairs, guildCharacters: plan.usedGuildCharacterCount, overlaps: plan.timeOverlapCount };
    });
    const automaticRuns = computeMultiBossPlans(16, undefined, { prioritizeCharacterCoverage: false })[0].scheduled
      .map(entry => ({
        boss: entry.boss.id,
        filled: entry.filledCount,
        slot: entry.resolvedSlotKey,
        members: [...new Set(entry.parties.flatMap(p => p.assignment
          .filter(a => !a.member.isPug).map(a => a.member.baseName || a.member.name)))],
        guests: entry.parties.flatMap(p => p.assignment).filter(a => a.member.isPug).length
      }));
    JSON.stringify({ automaticRuns, coverageCharacters, coverageZakumGuildCount, coveragePapGuildCounts,
      coverageAvailabilityValid, coveragePapBishops, coverageGuests: coveragePlan.pugCount,
      turnaround, corsairBoss, doubleTreePlans,
      coverageOverlap: coveragePlan.timeOverlapCount, sundayWithPugs: new Set(sundayWithPugs
      .filter(a => !a.member.isPug).map(a => a.member.baseMemberId || a.member.id)).size,
      runs: plan.scheduled.map(entry => ({
      boss: entry.boss.id,
      names: [...new Set(entry.parties.flatMap(p => p.assignment
        .filter(a => !a.member.isPug)
        .map(a => a.member.baseName || a.member.name)))],
      filled: entry.filledCount
    })) });
  `);
  const { runs: [monday, friday, saturday, sunday], sundayWithPugs, automaticRuns,
    coverageCharacters, coverageZakumGuildCount, coverageOverlap, coveragePapGuildCounts,
    coverageAvailabilityValid, coveragePapBishops, coverageGuests,
    turnaround, corsairBoss, doubleTreePlans } = JSON.parse(output);
  assert.ok(monday.filled >= 2, output);
  assert.ok(friday.filled >= 4, output);
  assert.ok(saturday.filled >= 6, output);
  assert.ok(sunday.names.includes('PlayerA') && sunday.names.length >= 4, output);
  assert.ok(sundayWithPugs >= 4, output);
  assert.equal(coverageCharacters, 20, output);
  assert.equal(coverageZakumGuildCount, 6, output);
  assert.equal(coverageOverlap, 0, output);
  assert.deepEqual(coveragePapGuildCounts, [4, 4], output);
  assert.deepEqual(coveragePapBishops, [
    { players: 3, bishops: 1 },
    { players: 3, bishops: 2 }
  ], output);
  assert.equal(coverageGuests, 4, output);
  assert.ok(turnaround >= 15, output);
  assert.equal(corsairBoss, 'pap', output);
  for (const plan of doubleTreePlans) {
    assert.equal(plan.treePairs.length, 2, output);
    assert.ok(plan.treePairs.every(pair => pair.bishop && pair.mage), output);
    assert.equal(plan.overlaps, 0, output);
  }
  assert.equal(doubleTreePlans[1].guildCharacters, 19, output);
  assert.deepEqual(doubleTreePlans[1].treePairs.map(pair => pair.players).sort(), [5, 6], output);
  assert.equal(coverageAvailabilityValid, true, output);
  const automaticPapRuns = automaticRuns.filter(run => run.boss === 'pap');
  assert.equal(automaticPapRuns.length, 2);
  assert.ok(automaticPapRuns.every(run => run.members.length >= 4 && run.filled === 6 && run.guests > 0), output);
  const automaticZakum = automaticRuns.find(run => run.boss === 'zakum');
  assert.ok(automaticZakum.members.length >= 3 && automaticZakum.guests <= 3, output);
});

test('Zakum prefers five slots when one outside recruit is allowed', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'zakum');
    const members = parseRaidRegistrationCsv([
      '玩家,職業,等級,楓祝20,想打的王,有空時段',
      ...['黑騎士', '主教', '箭神', '夜使者'].map((job, index) =>
        ['玩家' + index, job, 170, index === 3 ? '有' : '', '普通炎魔', '12/11(五) 22:00–24:00'].join(','))
    ].join('\\n'));
    state.members = members;
    const rules = { ...createDefaultRulesForBoss(boss), allowPug: true, pugCount: '1' };
    state.multiBossQueue = [{ bossId: boss.id, slotKey: 'fri_r1320_1440', rules }];
    const withPugs = computeMultiBossPlans(16, undefined, { prioritizeCharacterCoverage: false })[0].scheduled[0];
    rules.pugCount = 'auto';
    const withAutoPugs = computeMultiBossPlans(16, undefined, { prioritizeCharacterCoverage: false })[0].scheduled[0];
    rules.allowPug = false;
    const withoutPugs = computeMultiBossPlans(16, undefined, { prioritizeCharacterCoverage: false })[0].scheduled[0];
    const autoGuildCount = withAutoPugs.parties.flatMap(p => p.assignment)
      .filter(a => !a.member.isPug).length;
    [withPugs.filledCount, withoutPugs.filledCount, withAutoPugs.filledCount, autoGuildCount];
  `);
  assert.equal(output[0], 5);
  assert.equal(output[1], 4);
  assert.equal(output[2], 6);
  assert.equal(output[3], 4);
});

test('Papulatus prefers four guild players over filling six slots with four guests', () => {
  const output = run(`
    const boss = BOSSES.find(b => b.id === 'pap');
    const members = parseRaidRegistrationCsv([
      '玩家,職業,等級,想打的王,有空時段',
      ...Array.from({ length: 6 }, (_, index) =>
        ['玩家' + index, '夜使者', 160, '普通拉圖斯',
          index < 4 ? '12/13(日) 20:00–23:00' : '12/14(一) 20:00–23:00'].join(','))
    ].join('\\n'));
    state.members = members;
    state.multiBossQueue = [{
      bossId: boss.id, slotKey: 'custom', customMemberIds: members.map(m => m.id),
      rules: { ...createDefaultRulesForBoss(boss), allowPug: true, pugCount: '4' }
    }];
    const plan = computeMultiBossPlans()[0];
    [plan.usedHumanCount, plan.scheduled[0].resolvedSlotKey];
  `);
  assert.equal(output[0], 4);
  assert.match(output[1], /^sun/);
});

test('a completed Papulatus and Zakum schedule can swap guild characters in place', () => {
  const output = run(`
    const characters = {
      Coal: { nl: 168, bm: 159, bs: 153 }, Huang: { nl: 172, bm: 169, bs: 142 },
      Star: { bs: 138, bm: 163, mm: 168 }, Strawberry: { cors: 132, bs: 166, il: 160 },
      Cat: { bm: 102 }, Deji: { nl: 162 }, Ann: { il: 153 }, Autumn: { fw: 125 },
      Protean: { dk: 168 }, Wang: { nl: 166 }
    };
    state.members = Object.entries(characters).map(([id, classLevels]) => ({
      id, name: id, classes: Object.keys(classLevels), mainClass: Object.keys(classLevels)[0], classLevels,
      classBosses: Object.fromEntries(Object.keys(classLevels).map(cid => [cid, ['pap', 'krexel', 'zakum']])),
      classMw20: ['Coal', 'Deji', 'Wang'].includes(id) ? { nl: true } : {}
    }));
    const queue = [
      { bossId: 'pap', slotKey: 'mon_r1320_1440' },
      { bossId: 'krexel', slotKey: 'fri_r1320_1440' },
      { bossId: 'zakum', slotKey: 'sun_r1200_1380' }
    ];
    const lineups = [
      ['Huang:bm', 'Coal:nl', 'Huang:bs', 'Star:bs', 'Strawberry:cors', 'Cat:bm'],
      ['Huang:nl', 'Protean:dk', 'Star:mm', 'Wang:nl', 'Strawberry:il', 'Coal:bs'],
      ['Strawberry:bs', 'Star:bm', 'Deji:nl', 'Coal:bm', 'Ann:il', 'Autumn:fw']
    ];
    const scheduled = queue.map((job, index) => {
      const boss = BOSSES.find(b => b.id === job.bossId);
      const rules = createDefaultRulesForBoss(boss);
      const assignment = lineups[index].map((pair, seat) => {
        const [id, classId] = pair.split(':');
        const member = state.members.find(m => m.id === id);
        return { member, classId, classObj: CLASS_MAP[classId], level: member.classLevels[classId],
          isDualPrimary: index === 0 && seat === 0, isDualSecondary: index === 0 && seat === 2 };
      });
      const parties = [withBossRuleState(boss, () => scoreAssignment(assignment, boss), rules)];
      return { boss, parties, resolvedSlotKey: job.slotKey, ...analyzeMissingForMultiBoss(parties, boss, rules) };
    });
    const originalTree = scheduled[1].parties;
    const snapshot = () => scheduled.map(run => ({
      slot: run.resolvedSlotKey,
      roster: run.parties[0].assignment.map(a => a.member.id + ':' + a.classId)
    }));
    const before = snapshot();
    queue[0].memberPrefs = { Coal: { lockedClass: 'nl' } };
    swapPapulatusAndZakumCharacters(scheduled, queue);
    const locked = snapshot();
    delete queue[0].memberPrefs;
    swapPapulatusAndZakumCharacters(scheduled, queue);
    const autoQueue = queue.map((job, index) => ({
      ...job, uid: job.bossId, slotKey: 'custom',
      customMemberIds: [...new Set(lineups[index].map(pair => pair.split(':')[0]))]
    }));
    const slots = [
      ['mon', ['h22', 'h23']], ['fri', ['h22', 'h23']], ['sun', ['h20', 'h21', 'h22']]
    ];
    state.members.forEach(member => {
      member.note = member.id === 'Huang' ? '可雙開' : '';
      member.slots = Object.fromEntries(slots.filter((_, index) =>
        autoQueue[index].customMemberIds.includes(member.id)
      ));
    });
    const plan = computeMultiBossPlans(1, autoQueue)[0];
    JSON.stringify({ before, locked, after: snapshot(), sameTree: scheduled[1].parties === originalTree,
      firstPlan: plan.scheduled.map(entry => entry.parties[0].assignment.find(a => a.member.id === 'Coal')?.classId),
      firstPlanGuests: plan.pugCount });
  `);
  const { before, locked, after, sameTree, firstPlan, firstPlanGuests } = JSON.parse(output);
  assert.deepEqual(firstPlan, ['bm', 'bs', 'nl']);
  assert.equal(firstPlanGuests, 0);
  assert.deepEqual(locked, before);
  assert.equal(sameTree, true);
  before[0].roster[1] = 'Coal:bm';
  before[2].roster[3] = 'Coal:nl';
  assert.deepEqual(after, before);
});

test('the first plan reserves flexible Papulatus seats when all three raids can be guild-only', () => {
  const output = run(`
    const data = [
      ['Autumn', 'fw125', 'mon20 sun14-16 sun20', 'hpap,zakum'],
      ['Deji', 'nl162 hero152 bs140', 'sun14-16 sun20', 'krexel,zakum,pap', 'nl', true],
      ['Cat', 'bm102', 'mon20 sun20', 'pap'],
      ['Protean', 'dk168', 'mon20 fri22 sat22', 'krexel'],
      ['Coal', 'nl168 dk168 bm159 bs153', 'mon20 thu20 fri22 sat22 sun20', 'horntail,epinea,krexel,hpap,zakum,pap', 'nl', true],
      ['Huang', 'nl172 bm169 bs142', 'mon22 tue22 wed22 thu22 fri22 sat22', 'horntail,epinea,krexel,hpap,zakum,pap', '', true],
      ['Strawberry', 'bs166 il160 cors132', 'mon20 tue20 wed20 thu20 fri20 sat20 sun20', 'horntail,krexel,zakum,pap'],
      ['Ann', 'il153', 'sat14-16 sat20-22 sun14-16 sun20-22', 'krexel,zakum,pap'],
      ['Star', 'mm168 bm163 bs138', 'mon20 tue20 wed20 thu14-16 fri20 sat14-16 sat20 sun14-16 sun20', 'horntail,krexel,zakum,pap', 'mm', true],
      ['Wang', 'nl166', 'mon22 fri20 sat20 sun20', 'krexel,hpap', 'nl']
    ];
    state.members = data.map(([id, characters, availability, bosses, mw20, dual]) => {
      const classLevels = Object.fromEntries(characters.split(' ').map(character => [
        character.slice(0, -3), Number(character.slice(-3))
      ]));
      const classes = Object.keys(classLevels);
      const slots = Object.fromEntries(DAYS.map(day => [day.id, []]));
      for (const time of availability.split(' ')) {
        const day = time.slice(0, 3);
        const [start, end = 23] = time.slice(3).split('-').map(Number);
        for (let hour = start; hour <= end; hour++) slots[day].push('h' + hour);
      }
      return {
        id, name: id, classes, classLevels, slots, mainClass: classes[0], preferredClass: classes[0],
        classBosses: Object.fromEntries(classes.map(cid => [cid, id === 'Coal' && cid === 'dk' ? [] : bosses.split(',')])),
        classMw20: mw20 ? { [mw20]: true } : {}, note: dual ? '可雙開' : ''
      };
    });
    const queue = [['pap', 'mon_r1320_1440'], ['krexel', 'fri_r1320_1440'], ['zakum', 'sun_r1200_1380']]
      .map(([bossId, slotKey]) => ({ uid: bossId, bossId, slotKey }));
    const autoQueue = queue.map(job => ({
      ...job, slotKey: 'custom', customMemberIds: state.members.map(member => member.id)
    }));
    JSON.stringify([queue, autoQueue].map(jobs => {
      const plan = computeMultiBossPlans(16, jobs)[0];
      return {
        guests: plan.pugCount, characters: plan.usedGuildCharacterCount, overlaps: plan.timeOverlapCount,
        runs: plan.scheduled.map(entry => [
          entry.boss.id, entry.resolvedSlotKey,
          entry.parties[0].assignment.map(a => (a.member.baseMemberId || a.member.id) + ':' + a.classId).sort()
        ])
      };
    }));
  `);
  const expected = { guests: 0, characters: 18, overlaps: 0, runs: [
    ['pap', 'mon_r1320_1440', ['Cat:bm', 'Coal:bm', 'Huang:bm', 'Huang:bs', 'Star:bs', 'Strawberry:cors']],
    ['krexel', 'fri_r1320_1440', ['Coal:bs', 'Huang:nl', 'Protean:dk', 'Star:mm', 'Strawberry:il', 'Wang:nl']],
    ['zakum', 'sun_r1200_1380', ['Ann:il', 'Autumn:fw', 'Coal:nl', 'Deji:nl', 'Star:bm', 'Strawberry:bs']]
  ] };
  assert.deepEqual(JSON.parse(output), [expected, expected]);
});
