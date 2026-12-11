(function importExamMistakes() {
  'use strict';
  const questions = [
  {
    "id": "gesp3-2025-09-s-2",
    "topic": "k5",
    "type": "选择",
    "text": "下列C++表达式的结果为 true 的是（ ）。",
    "options": [
      "(5 <= 5) && (7 < 5)",
      "!(10 > 5)",
      "(10 != 10) || (5 >= 3)",
      "(5 == 3) && (4 > 2)"
    ],
    "answer": 2,
    "explanation": "选C。先算比较，再算逻辑运算。C为假或真，结果为真。A为真且假，B对真取反，D第一项就为假，三者结果均为假。",
    "source": "GESP C++三级 · 2025-09 · 选择第2题"
  },
  {
    "id": "gesp3-2025-09-s-11",
    "topic": "k7",
    "type": "选择",
    "text": "关于以下代码的说法正确的是（ ）。\nint reversed = 0;\nwhile (x != 0) {\n    int digit = x % 10;\n    x /= 10;\n    reversed = reversed * 10 + digit;\n}",
    "options": [
      "能够反转任何位数的整数",
      "能够反转的最大位数正整数是 2147483647",
      "能够反转的最大位数正整数是 2147483648",
      "能够反转的最大位数正整数是 1463847412"
    ],
    "answer": 3,
    "explanation": "官方选D，按32位有符号int理解。D反转后是2147483641，在范围内。B反转后应为7463847412，会溢出，C本身已超出范围。题干“最大”有歧义。2147483641比D大，也能安全反转为1463847412。因此D是所列数值中可行的一项，不能称为最大可反转输入。",
    "source": "GESP C++三级 · 2025-09 · 选择第11题"
  },
  {
    "id": "gesp3-2025-09-s-14",
    "topic": "k3",
    "type": "选择",
    "text": "以下C++代码中存在几处错误（ ）。\n#include <iostream>\nusing namespace std;\nint main() {\n    const int SIZE = 5;\n    int arr[SIZE];\n    for (int i = 0; i <= SIZE; i++) {\n        arr[i] = i * 2;\n    }\n    cout << arr[SIZE] << endl;\n    return 0;\n}",
    "options": [
      "0处",
      "1处",
      "2处",
      "3处"
    ],
    "answer": 2,
    "explanation": "选C。数组长度为5，合法下标是0到4。循环到i等于5时会越界写入，输出时又越界读取。循环条件应改为i小于SIZE，若要输出最后一个元素，应使用arr[SIZE-1]。",
    "source": "GESP C++三级 · 2025-09 · 选择第14题"
  },
  {
    "id": "gesp3-2025-09-j-1",
    "topic": "k1",
    "type": "判断",
    "text": "表达式 sizeof('a') 的结果总是 1，因为 'a' 是一个字符。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "原卷答案为错误，系统按原卷判分。按C++规则，此说法应判正确。普通字符字面量 'a' 的类型是char，sizeof(char)恒为1，单位是字节。可用 static_assert(sizeof('a') == 1, \"check\"); 验证。注意双引号里的字符串 \"a\" 还包含结束符，大小为2。",
    "source": "GESP C++三级 · 2025-09 · 判断第1题"
  },
  {
    "id": "gesp3-2025-09-j-7",
    "topic": "k1",
    "type": "判断",
    "text": "在C++中，char 类型的取值范围总是 -128 到 127。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "错误。普通char的符号性由实现决定。以8位字节为例，若char采用无符号表示，范围为0到255，已足以推翻“总是”。需要明确符号性时可写signed char或unsigned char。",
    "source": "GESP C++三级 · 2025-09 · 判断第7题"
  },
  {
    "id": "gesp3-2025-09-j-8",
    "topic": "k5",
    "type": "判断",
    "text": "表达式 a > b ? a : b = 10; 一定是合法的C++代码。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "错误。C++将它解析为 (a > b) ? a : (b = 10)。若a、b是普通int变量，写法合法，a=2、b=3时会把b改为10。若b是const int，就无法赋值，编译失败。题目中的“一定”缺少类型和可赋值条件。",
    "source": "GESP C++三级 · 2025-09 · 判断第8题"
  }
];
  window.GESP_EXAM_MISTAKES_20261212 = questions;
  const ids = new Set(bank.map(q => q[10]?.id));
  for (const q of questions) {
    if (!ids.has(q.id)) {
      bank.push([q.topic, q.type, q.text, q.options, q.answer, q.explanation,
        'exam-mistake', null, null, null,
        {id: q.id, aliases: [], sources: [q.source]}]);
      ids.add(q.id);
    }
  }
  if (state.examMistakes20261212Imported) return;
  const imported = [];
  for (const q of questions) {
    const answer = q.options[q.answer];
    const existing = state.wrong.find(x => x.id === q.id || (x.q === q.text && x.a === answer));
    if (existing) {
      existing.mastered = false;
      existing.source = q.source;
      existing.e = q.explanation;
      continue;
    }
    imported.push({id: q.id, q: q.text, a: answer,
      p: '家长标记做错，原作答选项未记录', e: q.explanation,
      t: q.topic, source: q.source, mastered: false, at: Date.now()});
  }
  state.wrong.unshift(...imported);
  state.examMistakes20261212Imported = true;
  save();
})();
