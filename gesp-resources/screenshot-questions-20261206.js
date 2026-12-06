(function () {
  'use strict';
  const questions = [
    {
      id: 'screenshot-20261206-sequencing', topic: 'k5', type: '单选拓展题', answers: [0],
      text: '关于以下程序段，说法正确的是哪一项？\nint x = 10;\ncout << (x++) + (++x) << endl;',
      options: ['C++11 标准中，这是未定义行为，标准不保证其输出结果', '输出 22', '输出 21', '输出 20'],
      explanation: '答案为 A。加法的两个操作数之间没有规定先后顺序，两边都修改了 x，属于 C++11 未定义行为，不能用某一次运行结果确定答案。官方2026年1月28日说明，认证考题不会涉及未定义行为。本题作为拓展辨析题练习。',
      source: '2026年3月官方三级试卷，单选第4题（用户截图）'
    },
    {
      id: 'screenshot-20261206-caesar', topic: 'k4', type: '多选题', answers: [2, 3],
      text: '假设 str 仅包含 ASCII 小写英文字母。每个字符向后移动3位，超过 z 后从 a 循环。以下哪些选项能补全程序？请选择全部正确选项。\nfor (int i = 0; i < str.length(); i++) {\n    // 在此补入一个选项\n    else {\n        str[i] += 3;\n    }\n}',
      options: [
        'if (str[i] > 122) str[i] = str[i] + 3 - 26;',
        'if (str[i] > 122) str[i] = str[i] - 26;',
        'if (str[i] + 3 > 122) str[i] = str[i] - 23;',
        "if (str[i] + 3 > 'z') str[i] = 'a' + (str[i] + 3 - 'z') - 1;"
      ],
      explanation: "答案为 C、D。C 的 str[i] - 23 等于 str[i] + 3 - 26。D 中 'a'=97、'z'=122，化简后也得到 str[i] - 23。两项均可实现 x→a、y→b、z→c。A、B 在加3前检查是否大于122，无法处理 x、y、z。原截图作为单选题有两个正确答案，已改为多选。官方2026年3月原卷的C项为减26，因此官方原卷应选D。",
      source: '用户截图第15题，改为多选；官方2026年3月单选第15题的C项为减26'
    },
    {
      id: 'screenshot-20261206-ascii', topic: 'k1', type: '判断题', answers: [0],
      text: "已知大写字符 A 的 ASCII 编码十六进制为 0x41，小写字符 m 的 ASCII 编码八进制为 155。判断此说法是否正确。",
      options: ['正确', '错误'],
      explanation: '答案为正确。A 的十进制 ASCII 码为65，小写 a 为97，小写 m 比 a 后12位，因此 m 为109。109 = 1×64 + 5×8 + 5，所以八进制为155。截图中的“错误”可能是当次作答结果，不能据此判定题干错误。',
      source: '2026年3月官方三级试卷，判断第6题（用户截图）'
    }
  ];
  window.GESP_SCREENSHOT_QUESTIONS = questions;
  state.screenshotAnswers ??= {};
  const panel = document.createElement('div');
  panel.className = 'card';
  panel.id = 'screenshotQuestionBank';
  panel.style.marginTop = '16px';
  document.getElementById('drill').append(panel);
  const answerText = q => q.answers.map(i => `${String.fromCharCode(65 + i)}. ${q.options[i]}`).join('；');
  function showList() {
    panel.innerHTML = '<h2>截图题库</h2><p>新增3题，包含单选、等价选项多选和判断。未定义行为题按拓展内容练习。</p>' + questions.map((q, i) => `<p><button data-question="${i}">${i + 1}. ${['自增与未定义行为', '字符串循环加密', 'ASCII八进制转换'][i]}</button> <span>${state.screenshotAnswers[q.id] ? (state.screenshotAnswers[q.id].correct ? '已答对' : '待巩固') : '待练习'}</span></p>`).join('');
    panel.querySelectorAll('[data-question]').forEach(button => { button.onclick = () => showQuestion(questions[Number(button.dataset.question)]); });
  }
  function showQuestion(q) {
    panel.innerHTML = `<h2>${esc(q.type)}</h2><p class="muted">${esc(q.source)}</p><div class="question">${esc(q.text)}</div><form><div class="options">${q.options.map((option, i) => `<label class="option"><input type="${q.answers.length > 1 ? 'checkbox' : 'radio'}" name="screenshotAnswer" value="${i}"><span>${String.fromCharCode(65 + i)}. ${esc(option)}</span></label>`).join('')}</div><p><button class="primary" type="submit">提交答案</button> <button type="button" id="screenshotBack">返回截图题库</button></p></form><div id="screenshotFeedback" role="status"></div>`;
    panel.querySelector('#screenshotBack').onclick = showList;
    let submitted = false;
    panel.querySelector('form').onsubmit = event => {
      event.preventDefault();
      if (submitted) return;
      const picks = [...panel.querySelectorAll('input:checked')].map(input => Number(input.value));
      const feedback = panel.querySelector('#screenshotFeedback');
      if (!picks.length) { feedback.textContent = '请先选择答案。'; return; }
      submitted = true;
      const correct = picks.length === q.answers.length && picks.every(i => q.answers.includes(i));
      state.screenshotAnswers[q.id] = { picks, correct, at: Date.now() };
      state.stats[q.topic] ??= { c: 0, n: 0, w: 0 };
      const stats = state.stats[q.topic];
      stats.n++; stats.c += Number(correct); state.answered++;
      let mistake = state.wrong.find(item => item.screenshotId === q.id);
      if (!correct) {
        stats.w = (stats.w || 0) + 1;
        if (!mistake) { mistake = { id: q.id, screenshotId: q.id, q: q.text, a: answerText(q), e: q.explanation, t: q.topic, source: q.source }; state.wrong.unshift(mistake); }
        mistake.p = picks.map(i => q.options[i]).join('；'); mistake.mastered = false; mistake.at = Date.now();
      } else if (mistake) { mistake.mastered = true; }
      save();
      panel.querySelectorAll('input, button[type="submit"]').forEach(input => { input.disabled = true; });
      feedback.innerHTML = `<div class="feedback"><b>${correct ? '回答正确' : '需要巩固'}</b><p>正确答案 ${esc(answerText(q))}</p><p>${esc(q.explanation)}</p></div>`;
    };
  }
  const originalReview = startReview;
  startReview = function (index) {
    const question = questions.find(q => q.id === state.wrong[index]?.screenshotId);
    if (!question) return originalReview(index);
    switchView('drill'); showQuestion(question); panel.scrollIntoView({ behavior: 'smooth' });
  };
  const button = document.createElement('button');
  button.textContent = '练新增的3道截图题';
  button.onclick = () => { switchView('drill'); showList(); panel.scrollIntoView({ behavior: 'smooth' }); };
  document.querySelector('#home').prepend(button);
  showList();
})();
