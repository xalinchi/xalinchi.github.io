(function importExamMistakes() {
  'use strict';
  const questions = [
  {
    "id": "gesp3-2025-06-s-6",
    "topic": "k1",
    "type": "选择",
    "text": "补码加法中，若符号位无进位而次高位有进位，则说明（ ）。",
    "options": [
      "结果正确",
      "发生上溢",
      "发生下溢",
      "结果符号位错误"
    ],
    "answer": 1,
    "explanation": "官方答案B。这里的“进位”指该位向更高位产生的进位。次高位向符号位进位为1，符号位向外进位为0，表示两个正数相加超出正数范围，即上溢。例如8位补码64+64，01000000+01000000=10000000，数学结果128大于127。下溢则是进入符号位的进位为0、符号位向外进位为1，例如−64+(-65)。两种进位不同都表示溢出，进位方向区分上溢和下溢。",
    "source": "GESP C++三级 · 2025-06 · 选择第6题"
  },
  {
    "id": "gesp3-2025-06-s-12",
    "topic": "k7",
    "type": "选择",
    "text": "以下程序模拟了一个简单的小球反弹过程，横线处应该填入的是（ ）。\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int height = 10;\n    int distance = 0;\n    for (int i = 1; i <= 5; i++) { // 模拟5次落地\n        ____________________\n        height /= 2;\n        distance += height;\n    }\n    cout << distance << endl;\n    return 0;\n}",
    "options": [
      "distance += height/2;",
      "distance += height;",
      "distance += height*2;",
      "distance += height+1;"
    ],
    "answer": 1,
    "explanation": "官方答案B。每轮先累计从当前高度落地的距离height，再将高度整除2，累计反弹上升的距离。height依次变为5、2、1、0、0，distance依次为15、22、25、26、26，最终输出26。注意height是int，除法会截去小数；程序每轮都累计反弹上升，原题“5次落地”的描述略简化。",
    "source": "GESP C++三级 · 2025-06 · 选择第12题"
  },
  {
    "id": "gesp3-2025-06-s-13",
    "topic": "k4",
    "type": "选择",
    "text": "C++代码string s = \"GESP考试\";，s占据的字节数是（ ）。",
    "options": [
      "10",
      "8",
      "8或10",
      "取决于计算机采用什么编码"
    ],
    "answer": 3,
    "explanation": "官方答案D。原题按字符串内容的编码字节数理解。4个英文字母各占1字节，两个汉字在UTF-8中各占3字节，共10字节；在GBK中通常各占2字节，共8字节。严格说应考察字符串内容的编码及s.size()；sizeof(s)表示string对象本身的大小，与内容长度是不同概念。",
    "source": "GESP C++三级 · 2025-06 · 选择第13题"
  },
  {
    "id": "gesp3-2025-06-s-14",
    "topic": "k4",
    "type": "选择",
    "text": "C++语句string s=\"Gesp Test\";执行s.rfind(\"e\")以后，输出的是（ ）。",
    "options": [
      "1",
      "2",
      "6",
      "3"
    ],
    "answer": 2,
    "explanation": "官方答案C。下标从0开始，G、e、s、p、空格、T、e、s、t依次对应0至8。rfind查找最后一次出现的位置，因此返回6。题干“输出”按输出该返回值理解，单独调用rfind不会自动打印。",
    "source": "GESP C++三级 · 2025-06 · 选择第14题"
  },
  {
    "id": "gesp3-2025-06-s-15",
    "topic": "k4",
    "type": "选择",
    "text": "字符串\"Gesp考试\"，字符数是（ ）。",
    "options": [
      "10",
      "8",
      "6",
      "字符数多少取决于编码"
    ],
    "answer": 2,
    "explanation": "官方答案C。按题意的文字字符计数，4个英文字母加2个汉字，共6个字符。字节数取决于编码。UTF-8下std::string::size()和length()计数char单元，通常得到10，不能直接当作这里的文字字符数。",
    "source": "GESP C++三级 · 2025-06 · 选择第15题"
  },
  {
    "id": "gesp3-2025-06-j-8",
    "topic": "k1",
    "type": "判断",
    "text": "在数学纸面计算中，pow(2, 3)的计算结果一定是8，但是在C++中，如果遇到数据类型是浮点数，那就不一定正确。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "官方答案为正确，按官方答案判分。题意提醒浮点运算及数学库函数可能存在舍入误差。但2、3、8都能被二进制浮点精确表示，常见实现的pow(2,3)也会得到8，不能理解成使用浮点数就必然算错。精确整数幂可使用整数乘法，并检查是否超出整数类型范围。",
    "source": "GESP C++三级 · 2025-06 · 判断第8题"
  }
];
  window.GESP_EXAM_MISTAKES_20261211 = questions;
  const ids = new Set(bank.map(q => q[10]?.id));
  for (const q of questions) {
    if (!ids.has(q.id)) {
      bank.push([q.topic, q.type, q.text, q.options, q.answer, q.explanation,
        'exam-mistake', null, null, null,
        {id: q.id, aliases: [], sources: [q.source]}]);
      ids.add(q.id);
    }
  }
  if (state.examMistakes20261211Imported) return;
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
  state.examMistakes20261211Imported = true;
  save();
})();
