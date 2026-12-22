(() => {
  'use strict';

  const CATEGORIES = ['期末状态', '校园日常', '社交反应', '两难选择'];
  const LETTERS = ['A', 'B', 'C', 'D'];
  // Existing links refer to these indexes. Append new questions without reordering.
  const BANK = [
    [0, '考前一天发现还有三章没复习，你会？', '通宵硬背', '摆烂睡觉', '先去求个好运', '挑重点突击'],
    [0, '考场上有一道大题完全不会，你会？', '硬着头皮写思路', '先空着', '再读三遍题干', '先做下一题'],
    [0, '室友说“复习完了”，可你知道他刚开始，你会？', '直接揭穿', '配合演一下', '笑笑不说话', '拉他一起学'],
    [0, '成绩出来，发现自己刚好压线及格，你会？', '长舒一口气', '截图发群', '默默关掉页面', '发誓下次努力'],
    [1, '食堂排队时，前面有人插队，你会？', '直接提醒', '默默忍了', '和朋友吐槽', '找阿姨协调'],
    [1, '快递到了，但很晚了不想去取，你会？', '马上去拿', '拖到明天', '叫跑腿', '问室友能否顺路'],
    [1, '明天早八，今晚朋友喊你开一局，你会？', '直接拒绝', '就打一局', '先设三个闹钟', '看是谁喊的'],
    [1, '临时通知明天的课取消了，你会？', '补个长觉', '约朋友出门', '把作业写完', '先开心发群'],
    [2, '朋友临时放你鸽子，你会？', '直接说不开心', '记在心里', '笑笑说没事', '自己照常去玩'],
    [2, '群里有人发了个冷场的梗，你会？', '发个表情救场', '装没看见', '私聊问他咋了', '接着发更冷的梗'],
    [2, '和不太熟的人一起坐电梯，只剩两个人，你会？', '主动搭话', '低头看手机', '礼貌微笑', '盯着楼层数字'],
    [2, '有人当面夸你，你会？', '大方接受', '连忙否认', '反夸回去', '一时不知道说啥'],
    [3, '期末周，喜欢的游戏更新了大版本，你会？', '先玩再说', '忍住不玩', '学一会玩一会', '考完再玩'],
    [3, '和朋友吃饭结账，你通常会？', '主动请客', '提议 AA', '看关系和金额', '这次我请下次你请'],
    [3, '截止时间前一小时，文档还差一半，你会？', '拼命赶完', '问能否延期', '先做最重要的', '交现有版本再解释'],
    [3, '发现朋友悄悄努力，成绩超过了你，你会？', '真心祝福', '有点酸但祝贺', '拉他带自己学', '假装没注意'],
    [0, '复习搭子突然说自己不考这门了，你会？', '继续按计划学', '立刻找新搭子', '问清楚再决定', '先震惊十分钟'],
    [1, '外卖送错了你没吃过的菜，你会？', '联系商家处理', '先尝尝再说', '换回自己点的', '看差价再决定'],
    [2, '朋友突然发来一句“在吗”，你会？', '马上回在', '先问什么事', '忙完再回', '发个表情试探'],
    [3, '周末只有半天空闲，你更想？', '窝着补觉', '和朋友吃饭', '出门随便逛逛', '把惦记的事做完'],
    [0, '复习到一半，发现大家用的资料版本不同，你会？', '先核对考试范围', '全部都看', '跟着大多数人', '坚持手头这一版'],
    [1, '下雨了，伞只够遮一个半人，你会？', '让朋友多遮点', '一起挤着走', '找地方等雨停', '叫车回去'],
    [2, '朋友拍了张你很搞笑的照片，想发群里，你会？', '发吧开心就好', '先让自己看看', '坚决拦住', '先给他也拍一张'],
    [3, '喜欢的东西打折，但这个月预算快没了，你会？', '先买再说', '忍住等下次', '算算还能省多少', '问朋友值不值得']
  ];

  const KEY = 'donggechuizi.static.v2';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const newId = () => globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  const catSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none"><path d="M16 32 18 12 34 23h12l16-11 2 20c7 6 9 13 7 22-3 13-16 20-31 20S12 67 9 54c-2-9 0-16 7-22Z" fill="#e7c495" stroke="#65583f" stroke-width="3" stroke-linejoin="round"/><path d="m22 24 6 4-7 3m38-7-6 4 7 3" fill="#e9a999"/><path d="M26 44v4m28-4v4" stroke="#514936" stroke-width="4" stroke-linecap="round"/><path d="m36 51 4 3 4-3m-4 3c0 7-8 7-9 2m9-2c0 7 8 7 9 2" stroke="#514936" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="m7 48 12 3M7 57l12-1m54-8-12 3m12 6-12-1" stroke="#65583f" stroke-width="2" stroke-linecap="round"/></svg>';
  const defaultAvatar = `data:image/svg+xml,${encodeURIComponent(catSvg)}`;
  const validPhoto = value => typeof value === 'string' && value.length <= 9000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value);
  const photo = value => validPhoto(value) ? value : '';
  const avatarHtml = (value, className = 'cat-avatar') => `<img class="${className}" src="${escape(photo(value) || defaultAvatar)}" alt="头像" width="44" height="44">`;
  let store;
  try {
    store = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (!store || typeof store !== 'object' || Array.isArray(store)) store = {};
  } catch { store = {}; }
  for (const name of ['quizzes', 'attempts', 'answerDrafts']) {
    if (!store[name] || typeof store[name] !== 'object' || Array.isArray(store[name])) store[name] = {};
  }
  let storageAvailable = true;
  let draftTimer;
  let toastTimer;
  let activeQuiz = null;
  let previousFocus;
  let temporaryPhoto = '';
  let creatorPhoto = photo(store.draft?.ownerAvatar);
  const root = $('#dialog-root');
  const initial = [0, 4, 8, 12, 1, 5, 9, 13, 3, 15];
  const bankQuestion = index => ({category:CATEGORIES[BANK[index][0]], prompt:BANK[index][1], options:BANK[index].slice(2), answer:-1});
  let questions = initial.map(bankQuestion);
  if (Array.isArray(store.draft?.questions) && store.draft.questions.length <= 10 && store.draft.questions.every(q => validQuestion(q, false))) {
    questions = structuredClone(store.draft.questions);
  }

  function notify(text, error = false) {
    clearTimeout(toastTimer);
    const element = $('#toast');
    element.textContent = text;
    element.style.background = error ? '#783f37' : '#26392b';
    element.classList.remove('hidden');
    toastTimer = setTimeout(() => element.classList.add('hidden'), 4500);
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      storageAvailable = true;
      return true;
    } catch {
      storageAvailable = false;
      notify('浏览器未能保存记录。当前仍可答题，请先复制需要的卷子链接。', true);
      return false;
    }
  }

  function validQuestion(q, requireAnswer = true) {
    return q && CATEGORIES.includes(q.category) && typeof q.prompt === 'string' && q.prompt.length <= 120 && (!requireAnswer || q.prompt.trim()) && Array.isArray(q.options) && q.options.length === 4 && q.options.every(o => typeof o === 'string' && o.length <= 50 && (!requireAnswer || o.trim())) && Number.isInteger(q.answer) && q.answer >= (requireAnswer ? 0 : -1) && q.answer <= 3;
  }

  function validQuiz(q) {
    return q && typeof q.id === 'string' && /^[\w-]{5,80}$/.test(q.id) && typeof q.ownerName === 'string' && q.ownerName.trim().length > 0 && q.ownerName.length <= 24 && typeof q.signature === 'string' && q.signature.length <= 64 && Array.isArray(q.questions) && q.questions.length === 10 && q.questions.every(question => validQuestion(question));
  }

  function saveDraft() {
    clearTimeout(draftTimer);
    store.draft = {ownerName:$('#owner-name').value, ownerAvatar:creatorPhoto, signature:$('#signature').value, questions:structuredClone(questions)};
    persist();
    $('#draft-status').textContent = storageAvailable ? '草稿已保存在本机' : '草稿未能保存';
  }
  function scheduleDraft() { clearTimeout(draftTimer); draftTimer = setTimeout(saveDraft, 200); }
  function currentQuiz(id = newId()) {
    return {id, ownerName:$('#owner-name').value.trim(), ownerAvatar:creatorPhoto, signature:$('#signature').value.trim(), questions:questions.map(q => ({...q, prompt:q.prompt.trim(), options:q.options.map(o => o.trim())}))};
  }
  function creatorError(q) {
    if (!q.ownerName) return '先写一个朋友认得出的昵称。';
    if (q.questions.length !== 10) return '请选满十道情景题。';
    const empty = q.questions.findIndex(question => !question.prompt || question.options.some(option => !option));
    if (empty >= 0) return `第 ${empty + 1} 题的情景或选项还没写完。`;
    const missing = q.questions.findIndex(question => question.answer === -1);
    if (missing >= 0) return `第 ${missing + 1} 题还没选“我会怎么做”。`;
    return validQuiz(q) ? '' : '请检查题目内容和长度。';
  }

  function pack(q) {
    const compactQuestions = q.questions.map(question => {
      const index = BANK.findIndex(row => CATEGORIES[row[0]] === question.category && row[1] === question.prompt && row.slice(2).every((option, i) => option === question.options[i]));
      return index >= 0 ? [index, question.answer] : [CATEGORIES.indexOf(question.category), question.prompt, ...question.options, question.answer];
    });
    const bytes = new TextEncoder().encode(JSON.stringify([2, q.id, q.ownerName, q.ownerAvatar, q.signature, compactQuestions]));
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unpack(encoded) {
    if (encoded.length > 96000 || !/^[A-Za-z0-9_-]+$/.test(encoded)) throw new Error('卷子链接无效或过长。');
    const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
    const data = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(Uint8Array.from(binary, c => c.charCodeAt(0))));
    if (!Array.isArray(data) || data.length !== 6 || data[0] !== 2 || !Array.isArray(data[5])) throw new Error('卷子格式无法识别。');
    const decoded = data[5].map(row => {
      if (!Array.isArray(row)) throw new Error('题目格式错误。');
      if (row.length === 2 && Number.isInteger(row[0]) && BANK[row[0]]) return {...bankQuestion(row[0]), answer:row[1]};
      if (row.length === 7 && CATEGORIES[row[0]]) return {category:CATEGORIES[row[0]], prompt:row[1], options:row.slice(2, 6), answer:row[6]};
      throw new Error('题目不完整。');
    });
    const q = {id:data[1], ownerName:data[2], ownerAvatar:photo(data[3]), signature:data[4], questions:decoded};
    if (!validQuiz(q)) throw new Error('卷子内容不完整。');
    return q;
  }
  function shareUrl(q) {
    const base = new URL(location.href);
    base.hash = `quiz=${pack(q)}`;
    base.search = '';
    return base.href;
  }
  function goHash(hash) {
    history.replaceState(null, '', `${location.pathname}${location.search}${hash}`);
  }
  function shareField(q) {
    const url = shareUrl(q);
    return `<div class="share-box"><label class="share-label" for="share-link">这份卷子的答题链接</label><textarea class="input share-url" id="share-link" rows="2" readonly>${escape(url)}</textarea><button class="secondary-button" id="copy-share" type="button">复制链接</button></div><p class="fine-print">链接包含完整卷子和答案数据，可被查看或修改。仅供朋友间趣味互动，请勿填写敏感信息。</p>`;
  }
  function wireShare(q) {
    $('#copy-share', root)?.addEventListener('click', async () => {
      const field = $('#share-link', root);
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(shareUrl(q));
        notify('卷子链接已复制，发给朋友猜猜看。');
      } catch {
        field.focus(); field.select();
        notify('链接已选中，长按输入框即可复制。');
      }
    });
  }

  function renderQuestions() {
    const filter = $('#category-filter').value;
    const visible = questions.map((q, index) => ({q, index})).filter(({q}) => filter === '全部情景' || q.category === filter);
    $('#question-counter').textContent = `${questions.length} / 10`;
    $('#question-list').innerHTML = visible.length ? visible.map(({q, index}) => `<article class="question-card" data-question="${index}">
      <div class="question-card-top"><span class="question-number">第 ${String(index + 1).padStart(2, '0')} 题</span><span class="question-badge">${escape(q.category)}</span><button class="question-remove" type="button" data-replace="${index}">换题</button><button class="question-remove" type="button" data-remove="${index}" aria-label="移除第 ${index + 1} 题">移除</button></div>
      <textarea class="textarea question-prompt" data-prompt="${index}" maxlength="120" placeholder="写一个朋友能猜的情景" aria-label="第 ${index + 1} 题情景">${escape(q.prompt)}</textarea>
      <div class="option-grid">${q.options.map((option, j) => `<label class="option-edit"><span>${LETTERS[j]}</span><input class="input option-input" data-option="${index}" data-option-index="${j}" maxlength="50" aria-label="第 ${index + 1} 题选项 ${LETTERS[j]}" value="${escape(option)}" placeholder="写下这个选择"></label>`).join('')}</div>
      <div class="answer-row"><span class="answer-label">我会选${q.answer < 0 ? '（待选）' : ''}</span>${LETTERS.map((letter, j) => `<button class="answer-pick ${q.answer === j ? 'selected' : ''}" type="button" data-answer="${index}" data-answer-index="${j}" aria-pressed="${q.answer === j}" aria-label="第 ${index + 1} 题我的答案 ${letter}">${letter}</button>`).join('')}</div></article>`).join('') : '<p class="empty-state">这类情景还没选，点“从题库挑题”就能添加。</p>';
    $('#add-question').disabled = questions.length >= 10;
    $('#open-bank').disabled = questions.length >= 10;
    $('#draft-status').textContent = `${questions.filter(q => q.answer >= 0).length} 道已选答案 · 草稿自动保存`;
  }

  $('#question-list').addEventListener('input', event => {
    const target = event.target;
    if (target.matches('[data-prompt]')) questions[Number(target.dataset.prompt)].prompt = target.value;
    if (target.matches('[data-option]')) questions[Number(target.dataset.option)].options[Number(target.dataset.optionIndex)] = target.value;
    scheduleDraft();
  });
  $('#question-list').addEventListener('click', event => {
    const answer = event.target.closest('[data-answer]');
    if (answer) {
      const index = Number(answer.dataset.answer);
      questions[index].answer = Number(answer.dataset.answerIndex);
      const row = answer.closest('.answer-row');
      $('.answer-label', row).textContent = '我会选';
      $$('[data-answer]', row).forEach(button => {
        const selected = button === answer;
        button.classList.toggle('selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      scheduleDraft();
      return;
    }
    const remove = event.target.closest('[data-remove]');
    if (remove) { questions.splice(Number(remove.dataset.remove), 1); renderQuestions(); saveDraft(); return; }
    const replace = event.target.closest('[data-replace]');
    if (replace) openBank(Number(replace.dataset.replace));
  });
  $('#category-filter').addEventListener('change', renderQuestions);
  $('#add-question').addEventListener('click', () => {
    if (questions.length >= 10) return;
    const category = CATEGORIES.includes($('#category-filter').value) ? $('#category-filter').value : CATEGORIES[1];
    questions.push({category, prompt:'', options:['', '', '', ''], answer:-1});
    renderQuestions(); saveDraft();
    $(`[data-prompt="${questions.length - 1}"]`)?.focus();
  });
  $('#open-bank').addEventListener('click', () => openBank());
  function openBank(replaceIndex = null) {
    openDialog(replaceIndex === null ? '从题库挑情景' : '换一道情景', '四类情景混合使用，按自己的性格选题', `<label class="field-label" for="bank-filter">题目分类</label><select class="input" id="bank-filter"><option>全部情景</option>${CATEGORIES.map(c => `<option>${c}</option>`).join('')}</select><div class="bank-list" id="bank-list"></div>`);
    const render = () => {
      const filter = $('#bank-filter', root).value;
      $('#bank-list', root).innerHTML = BANK.map((row, index) => ({row, index})).filter(({row}) => filter === '全部情景' || CATEGORIES[row[0]] === filter).map(({row, index}) => {
        const used = questions.some((q, i) => i !== replaceIndex && q.prompt === row[1]);
        return `<article class="bank-item"><span class="question-badge">${CATEGORIES[row[0]]}</span><p>${escape(row[1])}</p><small>${row.slice(2).map((option, j) => `${LETTERS[j]} ${escape(option)}`).join(' · ')}</small><button class="secondary-button" type="button" data-bank="${index}" ${used ? 'disabled' : ''}>${used ? '已选进卷子' : replaceIndex === null ? '选这道题' : '换成这道题'}</button></article>`;
      }).join('');
    };
    $('#bank-filter', root).addEventListener('change', render);
    $('#bank-list', root).addEventListener('click', event => {
      const button = event.target.closest('[data-bank]');
      if (!button) return;
      const question = bankQuestion(Number(button.dataset.bank));
      if (replaceIndex === null) { if (questions.length >= 10) return; questions.push(question); }
      else questions[replaceIndex] = question;
      closeDialog();
      $('#category-filter').value = '全部情景';
      renderQuestions(); saveDraft();
    });
    render();
  }

  function openDialog(title, subtitle, content) {
    if (root.classList.contains('hidden')) previousFocus = document.activeElement;
    root.innerHTML = `<div class="overlay"><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabindex="-1"><header class="dialog-header"><div><h2 id="dialog-title">${escape(title)}</h2><p>${escape(subtitle)}</p></div><button class="close-button" type="button" aria-label="关闭">×</button></header><div class="dialog-body">${content}</div></section></div>`;
    root.classList.remove('hidden');
    $('.page-shell').inert = true;
    document.body.style.overflow = 'hidden';
    $('.close-button', root).addEventListener('click', closeDialog);
    $('.dialog', root).focus();
  }
  function closeDialog() {
    root.classList.add('hidden');
    root.innerHTML = '';
    $('.page-shell').inert = false;
    document.body.style.overflow = '';
    if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
  }
  document.addEventListener('keydown', event => {
    if (root.classList.contains('hidden')) return;
    if (event.key === 'Escape') { closeDialog(); return; }
    if (event.key !== 'Tab') return;
    const focusable = $$('button:not(:disabled), input:not(:disabled), textarea, select, [href]', root).filter(element => element.getClientRects().length);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || !focusable.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !focusable.includes(document.activeElement))) { event.preventDefault(); first.focus(); }
  });
  function banner(q) {
    return `<div class="exam-banner">${avatarHtml(q.ownerAvatar, 'exam-avatar')}<span><strong>出题人 · ${escape(q.ownerName)}</strong><small>${escape(q.signature || '来猜猜我会怎么选')}</small></span></div>`;
  }
  function rememberQuiz(q, mine = false) {
    const old = store.quizzes[q.id];
    store.quizzes[q.id] = {quiz:q, mine:mine || old?.mine === true, createdAt:old?.createdAt || Date.now()};
    const ids = Object.keys(store.quizzes).sort((a, b) => store.quizzes[b].createdAt - store.quizzes[a].createdAt);
    ids.slice(100).forEach(id => { delete store.quizzes[id]; delete store.attempts[id]; delete store.answerDrafts[id]; });
    persist();
  }
  function attemptsFor(id) {
    const rows = store.attempts[id];
    return (Array.isArray(rows) ? rows : []).filter(a => a && typeof a.id === 'string' && typeof a.nickname === 'string' && Number.isInteger(a.score) && a.score >= 0 && a.score <= 10 && Array.isArray(a.answers) && a.answers.length === 10 && a.answers.every(n => Number.isInteger(n) && n >= 0 && n < 4)).slice().sort((a, b) => b.score - a.score || a.createdAt - b.createdAt);
  }
  const latestAttempt = id => attemptsFor(id).sort((a, b) => b.createdAt - a.createdAt)[0];
  const tier = score => score >= 9 ? 0 : score >= 7 ? 1 : score >= 5 ? 2 : score >= 3 ? 3 : 4;
  const tierNames = ['保送区', '稳过区', '擦线区', '补考区', '重修区'];
  const ranges = ['9–10 题', '7–8 题', '5–6 题', '3–4 题', '0–2 题'];
  function resultCopy(score) {
    if (score === 10) return ['天选懂王', '全中！你俩共用一个脑回路吧。祝你们期末双双稳住。'];
    if (score >= 8) return ['铁杆好友', `猜中了 ${score} 题，朋友的脑回路被你拿捏了。祝你期末发挥也这么稳。`];
    if (score >= 6) return ['半懂不懂', '默契有一点，下次聊天还能多懂一点。祝你期末顺顺利利。'];
    if (score >= 4) return ['表面朋友', '这默契有点塑料，要不要找 TA 对一下脑回路？祝你期末别这么悬。'];
    return ['熟悉的陌生人', '猜的像另一个人，快找 TA 重新认识一下。题可以猜错，不挂科的祝福照送。'];
  }
  function ladderHtml(q, currentId = '') {
    const rows = attemptsFor(q.id);
    return `<div class="ladder stepped-ladder">${tierNames.map((name, index) => {
      const members = rows.filter(row => tier(row.score) === index);
      return `<div class="ladder-tier" style="--step:${index}"><div class="tier-name">${index === 0 ? '♛<br>' : ''}${name}<small>${ranges[index]}</small></div><div class="tier-members">${members.length ? members.slice(0, 20).map(row => `<div class="tier-person ${row.id === currentId ? 'current-person' : ''}">${avatarHtml(row.avatar, 'tier-avatar')}<span class="tier-person-copy"><strong>${escape(row.nickname)}${row.id === currentId ? ' · 本次' : ''}</strong><small>第 ${rows.findIndex(a => a.id === row.id) + 1} 名 · 猜中 ${row.score} 题</small></span></div>`).join('') : '<div class="ladder-empty">这一层还空着</div>'}${members.length > 20 ? `<small class="fine-print">另有 ${members.length - 20} 次答题记录</small>` : ''}</div></div>`;
    }).join('')}</div>`;
  }
  function renderHomeLadder(q = activeQuiz) {
    if (!q) return;
    $('#home-ladder').innerHTML = ladderHtml(q);
    $('#home-ladder-note').textContent = `${q.ownerName} 的卷子 · 本机 ${attemptsFor(q.id).length} 次答题记录`;
  }

  $('#creator-form').addEventListener('submit', event => {
    event.preventDefault();
    const q = currentQuiz();
    const error = creatorError(q);
    if (error) { notify(error, true); return; }
    saveDraft(); rememberQuiz(q, true); activeQuiz = q;
    goHash(`#quiz=${pack(q)}`);
    renderHomeLadder(q);
    openDialog('你的卷子准备好了', '把链接交给朋友，看看谁猜得中你的选择', `${banner(q)}<div class="ready-stamp">✓ 十道情景题已装订</div>${shareField(q)}<div class="dialog-actions"><button class="primary-button" id="creator-ladder" type="button">看这份卷子的天梯</button><button class="secondary-button" id="creator-back" type="button">继续编辑</button></div>`);
    wireShare(q);
    $('#creator-ladder', root).addEventListener('click', () => openLanding(q));
    $('#creator-back', root).addEventListener('click', () => { closeDialog(); goHash(''); });
  });
  function renderPreview(q) {
    return q.questions.map((question, index) => `<fieldset class="exam-question"><legend><span class="exam-number">${String(index + 1).padStart(2, '0')}</span>${escape(question.prompt)}</legend><div class="exam-options">${question.options.map((option, j) => `<div class="exam-option"><span>${LETTERS[j]}</span><span>${escape(option)}</span></div>`).join('')}</div></fieldset>`).join('');
  }
  $('#preview-button').addEventListener('click', () => {
    const q = currentQuiz();
    const error = creatorError(q);
    if (error) { notify(error, true); return; }
    saveDraft();
    openDialog('试卷预览', '完整十题 · 预览不计成绩，也不加入天梯', `${banner(q)}<p class="sealed">── 密封线内不要答题 ──</p>${renderPreview(q)}`);
  });

  function openLanding(q) {
    activeQuiz = q;
    renderHomeLadder(q);
    const last = latestAttempt(q.id);
    const buttons = last ? '<button class="primary-button" id="my-result" type="button">查看我的答卷</button><button class="secondary-button" id="make-own-quiz" type="button">我也要出题</button><button class="quiet-button" id="retry-exam" type="button">再猜一次</button>' : '<button class="primary-button" id="start-exam" type="button">去答题 ↗</button>';
    openDialog('不挂科天梯', `${q.ownerName} 的十道情景题 · 猜中越多，爬得越高`, `${banner(q)}${last ? `<p class="ready-stamp">你上次猜中 ${last.score} 题，爬到${tierNames[tier(last.score)]}</p>` : ''}${ladderHtml(q, last?.id)}<p class="privacy-note">静态体验版 · 本机 ${attemptsFor(q.id).length} 次答题记录。同一个人在这里可多次作答，其他设备的成绩不会自动同步。</p><div class="dialog-actions">${buttons}</div>${last ? shareField(q) : ''}`);
    $('#start-exam', root)?.addEventListener('click', () => openExam(q));
    $('#my-result', root)?.addEventListener('click', () => openResult(q, last));
    $('#make-own-quiz', root)?.addEventListener('click', startCreator);
    $('#retry-exam', root)?.addEventListener('click', () => { delete store.answerDrafts[q.id]; openExam(q); });
    if (last) wireShare(q);
  }
  function startCreator() {
    closeDialog(); goHash('');
    $('#creator-title').scrollIntoView({block:'start', behavior:'smooth'});
    $('#owner-name').focus({preventScroll:true});
  }

  function openExam(q) {
    const saved = store.answerDrafts[q.id];
    const answers = Array.isArray(saved?.answers) && saved.answers.length === 10 ? saved.answers.map(value => Number.isInteger(value) && value >= 0 && value < 4 ? value : -1) : Array(10).fill(-1);
    temporaryPhoto = photo(saved?.avatar ?? store.profile?.avatar);
    const personName = typeof saved?.nickname === 'string' ? saved.nickname.slice(0, 24) : typeof store.profile?.nickname === 'string' ? store.profile.nickname.slice(0, 24) : '';
    const fields = q.questions.map((question, i) => `<fieldset class="exam-question"><legend><span class="exam-number">${String(i + 1).padStart(2, '0')}</span>${escape(question.prompt)}</legend><div class="exam-options">${question.options.map((option, j) => `<label class="exam-option"><input type="radio" name="q${i}" value="${j}" ${answers[i] === j ? 'checked' : ''}><span><b>${LETTERS[j]}</b> ${escape(option)}</span></label>`).join('')}</div></fieldset>`).join('');
    openDialog('期末测试卷', `猜猜 ${q.ownerName} 会怎么选 · 10 道情景题`, `${banner(q)}<p class="sealed">── 密封线内不要答题 ──</p><form id="exam-form"><div class="name-panel"><div><label for="answer-name">答题昵称 *</label><input class="input" id="answer-name" maxlength="24" autocomplete="nickname" value="${escape(personName)}" placeholder="榜单上显示的名字"></div><div><label for="answer-photo">头像选填</label><label class="avatar-upload" id="answer-photo-label" for="answer-photo">${avatarHtml(temporaryPhoto)}<input id="answer-photo" type="file" accept="image/png,image/jpeg,image/webp" hidden></label></div></div><p class="progress-note" id="exam-progress"></p>${fields}<div class="dialog-actions"><button class="primary-button" type="submit">交卷看分数 ↗</button></div></form>`);
    let submitting = false;
    const save = () => {
      const nickname = $('#answer-name', root).value;
      store.answerDrafts[q.id] = {nickname, avatar:temporaryPhoto, answers:[...answers]};
      persist();
      $('#exam-progress', root).textContent = `已完成 ${answers.filter(a => a >= 0).length} / 10 题 · 作答进度保存在本机`;
    };
    const readPhoto = async event => {
      const avatar = await uploadPhoto(event.target.files[0]);
      if (avatar === null || !$('#answer-photo-label', root)) return;
      temporaryPhoto = avatar;
      $('img', $('#answer-photo-label', root)).src = avatar || defaultAvatar;
      save();
    };
    $('#answer-photo', root).addEventListener('change', readPhoto);
    $('#answer-name', root).addEventListener('input', save);
    $$('input[type=radio]', root).forEach(input => input.addEventListener('change', () => { answers[Number(input.name.slice(1))] = Number(input.value); save(); }));
    $('#exam-progress', root).textContent = `已完成 ${answers.filter(a => a >= 0).length} / 10 题 · 作答进度保存在本机`;
    $('#exam-form', root).addEventListener('submit', event => {
      event.preventDefault();
      if (submitting) return;
      const nickname = $('#answer-name', root).value.trim();
      if (!nickname) { $('#answer-name', root).focus(); notify('写个昵称再交卷，天梯上要认得出你。', true); return; }
      const missing = answers.findIndex(answer => answer < 0);
      if (missing >= 0) { $(`input[name="q${missing}"]`, root).focus(); notify(`第 ${missing + 1} 题还没选答案。`, true); return; }
      submitting = true;
      const score = q.questions.reduce((sum, question, i) => sum + Number(answers[i] === question.answer), 0);
      const attempt = {id:newId(), nickname, avatar:temporaryPhoto, score, answers:[...answers], createdAt:Date.now()};
      store.attempts[q.id] = [...attemptsFor(q.id), attempt].sort((a, b) => a.createdAt - b.createdAt).slice(-200);
      store.profile = {nickname, avatar:temporaryPhoto};
      delete store.answerDrafts[q.id];
      rememberQuiz(q);
      openResult(q, attempt);
    });
  }

  function openResult(q, attempt) {
    const [title, line] = resultCopy(attempt.score);
    const review = q.questions.map((question, i) => {
      const correct = attempt.answers[i] === question.answer;
      return `<article class="review-row ${correct ? 'correct' : 'wrong'}"><span class="review-index">${correct ? '✓' : '×'}</span><div class="review-copy"><strong>${i + 1}. ${escape(question.prompt)}</strong><small>你猜 · ${LETTERS[attempt.answers[i]]} ${escape(question.options[attempt.answers[i]])}</small><small>TA 的选择 · <b>${LETTERS[question.answer]} ${escape(question.options[question.answer])}</b></small></div></article>`;
    }).join('');
    const all = attemptsFor(q.id);
    const rank = all.findIndex(row => row.id === attempt.id) + 1;
    openDialog('交卷完成', `${attempt.nickname}，来看看你有多懂 TA`, `<div class="result-score"><div class="score-ring"><strong>${attempt.score * 10}</strong><span>分 · 猜中 ${attempt.score}/10 题</span></div><h3 class="result-title">${title}</h3><p class="result-line">${escape(line)}</p><span class="result-zone">${tierNames[tier(attempt.score)]} · 本机第 ${rank} 名</span></div><div class="dialog-actions"><button class="primary-button" id="back-ladder" type="button">回天梯看位置 ↗</button></div><div class="side-heading review-heading"><h3>红笔批改 · 逐题对照</h3><span>✓ 猜中　× 猜错</span></div><div class="answer-review">${review}</div>`);
    $('#back-ladder', root).addEventListener('click', () => openLanding(q));
    renderHomeLadder(q);
  }

  async function uploadPhoto(file) {
    if (!file) return null;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) { notify('请选择 5 MB 以内的 JPG、PNG 或 WebP 图片。', true); return null; }
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = objectUrl;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 64;
      const context = canvas.getContext('2d');
      context.fillStyle = '#fffefa'; context.fillRect(0, 0, 64, 64);
      const size = Math.min(image.naturalWidth, image.naturalHeight);
      if (!size) throw new Error('Empty image');
      context.drawImage(image, (image.naturalWidth - size) / 2, (image.naturalHeight - size) / 2, size, size, 0, 0, 64, 64);
      const result = canvas.toDataURL('image/jpeg', 0.62);
      if (!validPhoto(result)) throw new Error('Image too large');
      return result;
    } catch { notify('图片读取失败，换一张试试。', true); return null; }
    finally { URL.revokeObjectURL(objectUrl); }
  }
  $('#owner-photo').addEventListener('change', async event => {
    const result = await uploadPhoto(event.target.files[0]);
    if (result === null) return;
    creatorPhoto = result;
    $('#owner-avatar-preview').src = result || defaultAvatar;
    saveDraft();
  });
  $('#reset-avatar').addEventListener('click', () => { creatorPhoto = ''; $('#owner-avatar-preview').src = defaultAvatar; $('#owner-photo').value = ''; saveDraft(); });
  ['#owner-name', '#signature'].forEach(selector => $(selector).addEventListener('input', scheduleDraft));

  function openLibrary() {
    const entries = Object.values(store.quizzes).filter(item => validQuiz(item?.quiz)).sort((a, b) => b.createdAt - a.createdAt);
    const mine = entries.filter(item => item.mine);
    const answered = entries.filter(item => attemptsFor(item.quiz.id).length);
    const section = (title, list, mineSection) => `<h3 class="library-title">${title}</h3>${list.length ? list.map(item => `<article class="library-item">${avatarHtml(item.quiz.ownerAvatar)}<div><strong>${escape(item.quiz.ownerName)} 的情景卷</strong><small>${mineSection ? '本机创建' : `最近猜中 ${latestAttempt(item.quiz.id).score} 题`} · ${attemptsFor(item.quiz.id).length} 次作答</small></div><button class="secondary-button" type="button" data-library="${escape(item.quiz.id)}">${mineSection ? '查看 / 分享' : '看天梯'}</button></article>`).join('') : '<p class="empty-state">这里还空着，先玩一份卷子吧。</p>'}`;
    openDialog('我的卷子', '创建过的卷子、答过的成绩，均保存在本机浏览器', `${section('我出的题', mine, true)}${section('我答过的题', answered, false)}<p class="privacy-note">清除浏览器网站数据会删除这里的草稿与记录，已复制的卷子链接仍可打开。</p>`);
    $$('[data-library]', root).forEach(button => button.addEventListener('click', () => {
      const q = store.quizzes[button.dataset.library].quiz;
      activeQuiz = q;
      goHash(`#quiz=${pack(q)}`);
      openLanding(q);
      if (store.quizzes[q.id].mine && !latestAttempt(q.id)) {
        $('.dialog-body', root).insertAdjacentHTML('beforeend', shareField(q)); wireShare(q);
      }
    }));
  }
  $('#my-quizzes').addEventListener('click', openLibrary);
  $('#friend-link').addEventListener('click', () => {
    openDialog('打开朋友的卷子', '粘贴朋友发来的完整链接，即可进入 TA 的天梯', '<label class="field-label" for="friend-url">答题链接</label><textarea class="textarea" id="friend-url" placeholder="https://…/#quiz=…"></textarea><div class="dialog-actions"><button class="primary-button" id="open-friend-url" type="button">打开卷子</button></div>');
    $('#open-friend-url', root).addEventListener('click', () => {
      const text = $('#friend-url', root).value.trim();
      try {
        const hash = text.startsWith('#') ? text : new URL(text).hash;
        if (!hash.startsWith('#quiz=')) throw new Error('没有找到卷子内容。');
        const q = unpack(hash.slice(6));
        goHash(`#quiz=${pack(q)}`); rememberQuiz(q); openLanding(q);
      } catch { notify('这不是有效的卷子链接，请复制完整内容。', true); }
    });
  });
  $('#privacy-button').addEventListener('click', () => openDialog('使用与隐私说明', '静态体验版 · 无登录 · 无外部追踪脚本', '<div class="info-copy"><p>昵称、头像、草稿和答卷记录存放在当前浏览器。发布到 GitHub Pages 后，网站访问本身仍受托管平台的日志和隐私政策约束。</p><p>分享链接携带出题昵称、压缩后的头像、全部题目以及标准答案。收到链接的人可以查看或修改其中的数据，因此这里适合熟人之间的趣味互动。</p><p>各设备的排行榜独立保存。出题人不会自动收到朋友的成绩，清除网站数据会删除本机记录。统一榜单和可信计分需要另接后端。</p><p>自定义内容由出题人提供，请避免填写他人隐私、侮辱性内容或敏感信息。不喜欢某份内容时可关闭页面，正式公开运营前还需要服务端审核和举报处理。</p><p>“不挂科”是趣味祝福，分数衡量这份卷子的猜中数量，不预测考试结果。默认猫头像为本站绘制。</p></div>'));

  function openRoute() {
    const hash = location.hash;
    if (!hash) { closeDialog(); return; }
    if (!hash.startsWith('#quiz=')) { closeDialog(); notify('链接格式无法识别。', true); return; }
    try { const q = unpack(hash.slice(6)); rememberQuiz(q); openLanding(q); }
    catch { closeDialog(); notify('卷子链接无效、过长或内容不完整。', true); }
  }
  window.addEventListener('hashchange', openRoute);
  window.addEventListener('pagehide', () => { if (draftTimer) saveDraft(); });
  $('#owner-name').value = typeof store.draft?.ownerName === 'string' ? store.draft.ownerName.slice(0, 24) : '';
  $('#signature').value = typeof store.draft?.signature === 'string' ? store.draft.signature.slice(0, 64) : '';
  $('#owner-avatar-preview').src = creatorPhoto || defaultAvatar;
  renderQuestions();
  openRoute();
})();
