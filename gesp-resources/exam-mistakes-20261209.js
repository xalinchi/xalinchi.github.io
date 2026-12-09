(function importExamMistakes() {
  'use strict';
  const questions = [
  {
    "id": "gesp3-2026-06-s-1",
    "topic": "k1",
    "type": "选择",
    "text": "关于计算机的数据编码，下面说法正确的是（ ）。",
    "options": [
      "机器数1000 1101B的真值可能是-13（如果它是原码）或141（如果它是无符号数）等数，这取决于我们如何解释它。",
      "计算机中，所有数据最终都以二进制、八进制、十六进制的形式存储和运算。",
      "字节（Byte）是计算机中最小的数据单位。位（bit）是计算机中最小的存储单位。",
      "计算机中，1k字节是1000字节的意思。"
    ],
    "answer": 0,
    "explanation": "官方答案A。同一位串采用不同编码解释会得到不同真值。原码的最高位为符号位，剩余0001101为13；无符号值为128+8+4+1=141。bit是最小数据单位，Byte通常为基本存储计量单位。本题按1KB=1024B的教材约定。",
    "source": "GESP C++三级 · 2026-06 · 选择第1题"
  },
  {
    "id": "gesp3-2026-06-s-3",
    "topic": "k5",
    "type": "选择",
    "text": "低4位、高4位压缩技术，适用于数据仅使用字节的一部分（如仅用低4位）的场景。一个字节为8位，分为高4位和低4位。十六进制数0～15（0x0到0xF）仅需4位表示，高4位全为0。将两个相邻的4位值合并为一个字节。四个数据0x1、0x2、0x3、0x4压缩以后是（ ）。",
    "options": [
      "12D、34D",
      "12Q、34Q",
      "12H、34H",
      "00010011B、00110101B"
    ],
    "answer": 2,
    "explanation": "官方答案C。0001与0010拼成00010010，即0x12；0011与0100拼成00110100，即0x34。H表示十六进制，D表示十进制，Q表示八进制。",
    "source": "GESP C++三级 · 2026-06 · 选择第3题"
  },
  {
    "id": "gesp3-2026-06-s-4",
    "topic": "k1",
    "type": "选择",
    "text": "关于计算机编码中反码和补码，下面说法错误的是（ ）。",
    "options": [
      "负数的补码，一个快速方法是从右往左扫描正数的二进制形式，遇到第一个1之后，左边的所有位都取反。",
      "对于一个n位的二进制数，最大表示范围为[−(2^(n−1))−1, +(2^(n−1)−1)]。",
      "反码减法可以统一为加法。符号位可以直接参与运算。",
      "反码表示中，0的表示不唯一，0000 0000B和1111 1111B。"
    ],
    "answer": 1,
    "explanation": "官方答案B。n位补码范围为−2^(n−1)到2^(n−1)−1，原码和反码范围为−(2^(n−1)−1)到2^(n−1)−1。原题B未指明具体编码，且下界写成−2^(n−1)−1，表述有歧义。反码加法还需处理循环进位。",
    "source": "GESP C++三级 · 2026-06 · 选择第4题"
  },
  {
    "id": "gesp3-2026-06-s-7",
    "topic": "k4",
    "type": "选择",
    "text": "关于字符串和字符数组，下列说法正确的是（ ）。",
    "options": [
      "char str[] = \"GESP\";\nint len1 = sizeof(str);\nint len2 = strlen(str);\n上面程序能够正确执行，len1与len2相等。",
      "char str1[4] = \"GESP\";\nchar str2[4] = {'G', 'E', 'S', 'P'};\n这段程序将能够正确执行。",
      "char str2[4] = {'G', 'E', 'S', 'P'};\nstrcpy(str2, \"HELLO,GESP\");\ncout << str2 << endl;\n这段程序即使能够运行，但是存在覆盖数组以外的内存空间的行为，可能会引起严重错误。",
      "char dest[4] = {'G', 'E', 'S', 'P'};\nchar src[] = \"HELLO\";\nstrcat(dest, src);\ncout << dest << endl;\n这段程序能够正确执行，不存在数组越界行为。"
    ],
    "answer": 2,
    "explanation": "官方答案C。A中sizeof为5，strlen为4。B的str1需要5个位置容纳末尾空字符。C复制9个字符和末尾空字符，共需10个位置，目标数组只有4个，发生越界。D的dest既没有字符串结束标记，也没有足够容量。",
    "source": "GESP C++三级 · 2026-06 · 选择第7题"
  },
  {
    "id": "gesp3-2026-06-s-8",
    "topic": "k1",
    "type": "选择",
    "text": "计算机中的2KB等于多少bit（ ）。",
    "options": [
      "16384",
      "20000",
      "2000",
      "2048"
    ],
    "answer": 0,
    "explanation": "官方答案A。按本题1KB=1024B，1B=8bit，2×1024×8=16384bit。",
    "source": "GESP C++三级 · 2026-06 · 选择第8题"
  },
  {
    "id": "gesp3-2026-06-j-1",
    "topic": "k1",
    "type": "判断",
    "text": "反码运算时，产生的进位需要循环进位，即最高位产生的进位要加回到结果的最低位。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "官方答案为正确。反码加法采用循环进位，把超出固定位宽的进位加回最低位。例如8位反码00000010+11111110得到1 00000000，回加后为00000001。",
    "source": "GESP C++三级 · 2026-06 · 判断第1题"
  },
  {
    "id": "gesp3-2026-06-j-2",
    "topic": "k1",
    "type": "判断",
    "text": "−11的补码的一种计算方式是从右往左扫描正数的二进制形式，遇到第一个1之后，左边的所有位都取反。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "官方答案为正确。以8位为例，+11为00001011，保留最右边第一个1及其右侧位，左侧取反，得到11110101，即−11的补码。",
    "source": "GESP C++三级 · 2026-06 · 判断第2题"
  },
  {
    "id": "gesp3-2026-06-j-6",
    "topic": "k1",
    "type": "判断",
    "text": "十六进制数CCF对应的二进制数、八进制数、十进制数分别是110011001111、6317、3269。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "官方答案为错误。CCF=12×256+12×16+15=3279。二进制110011001111和八进制6317正确，十进制应为3279。",
    "source": "GESP C++三级 · 2026-06 · 判断第6题"
  },
  {
    "id": "gesp3-2025-03-s-2",
    "topic": "k1",
    "type": "选择",
    "text": "UTF-8编码规则如下\n1字节 0xxxxxxx\n2字节 110xxxxx 10xxxxxx\n3字节 1110xxxx 10xxxxxx 10xxxxxx\n4字节 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx\n以下哪个字节序列是合法的UTF-8编码（ ）。",
    "options": [
      "0xC0 0x80",
      "0xF0 0x90 0x80 0x80",
      "0x80 0x80 0x80",
      "0xFF 0xFE 0xFD"
    ],
    "answer": 1,
    "explanation": "官方答案B。B编码U+10000，合法。A虽然匹配题干给出的位形，却是U+0000的过长编码，UTF-8要求使用最短编码，因此不合法。C只有续字节，缺少首字节；D使用非法首字节。注意原题给出的规则省略了最短编码限制，单靠位形无法排除A。",
    "source": "GESP C++三级 · 2025-03 · 选择第2题"
  },
  {
    "id": "gesp3-2025-03-j-1",
    "topic": "k7",
    "type": "判断",
    "text": "判断一个三角形是否成立的条件只有任意两边长度之和大于第三条边的长度。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "官方答案为错误，本系统按官方答案判分。但本题有争议。对三条正的边长，任意两边之和大于第三边就是构成非退化三角形的充要条件，也能推出任意两边之差小于第三边。复习时应掌握三角不等式，避免把官方判定误学成数学结论。",
    "source": "GESP C++三级 · 2025-03 · 判断第1题"
  },
  {
    "id": "gesp3-2025-03-j-5",
    "topic": "k6",
    "type": "判断",
    "text": "有n个同学，从中抽取任意个人数来参加学校组织的大合唱，共有2的n次幂个方法。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "官方答案为正确。按包含一个人也不选的约定，每名同学都有选或不选两种选择，共2^n种。若明确至少选1人，则为2^n−1；原题未明确这一条件，按官方约定计分。",
    "source": "GESP C++三级 · 2025-03 · 判断第5题"
  },
  {
    "id": "gesp3-2025-03-j-7",
    "topic": "k7",
    "type": "判断",
    "text": "该段程序将n不停地除以2，并输出此时的商和余数，直到n=0为止。\nlong long n;\ncin >> n;\nwhile (n != 0) {\n    cout << n/2 << ' ' << n%2 << '\\n';\n    n /= 2;\n}",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "官方答案为正确。每轮先输出当前n除以2的商和余数，再令n等于该商。输入有效且在类型范围内时，整数除法向零截断，反复执行最终得到0。",
    "source": "GESP C++三级 · 2025-03 · 判断第7题"
  },
  {
    "id": "gesp3-2025-03-j-9",
    "topic": "k1",
    "type": "判断",
    "text": "k进制，逢k进第二位，k²进百位，k³进千位。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "官方答案为错误，本系统按官方答案判分。原题混用了“百位、千位”等十进制名称，表述不严谨。应记住k进制逢k进一，整数部分从右向左位权为1、k、k²、k³。如果原题意指第三、第四位，位权本身是正确的。",
    "source": "GESP C++三级 · 2025-03 · 判断第9题"
  }
];
  window.GESP_EXAM_MISTAKES_20261209 = questions;
  const ids = new Set(bank.map(q => q[10]?.id));
  for (const q of questions) {
    if (!ids.has(q.id)) {
      bank.push([q.topic, q.type, q.text, q.options, q.answer, q.explanation,
        'exam-mistake', null, null, null,
        {id: q.id, aliases: [], sources: [q.source]}]);
      ids.add(q.id);
    }
  }
  if (state.examMistakes20261209Imported) return;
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
  state.examMistakes20261209Imported = true;
  save();
})();
