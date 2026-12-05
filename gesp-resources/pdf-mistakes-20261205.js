window.GESP_PDF_MISTAKES = {
  "version": "20261205",
  "items": [
    {
      "id": "pdf-20261205-binary37",
      "topic": "k1",
      "text": "对于十进制数37，以下哪个是它的二进制表示？",
      "options": [
        "10101",
        "100101",
        "101001",
        "1000101"
      ],
      "answer": 1,
      "explanation": "37=32+4+1，对应二进制100101。",
      "source": "PDF第1页 · 选择2",
      "parent": null,
      "note": "",
      "variants": [
        {
          "id": "pdf-20261205-binary37-v1",
          "topic": "k1",
          "text": "十进制数45对应的二进制数是？",
          "options": [
            "101101",
            "110101",
            "101011",
            "100101"
          ],
          "answer": 0,
          "explanation": "45=32+8+4+1，即101101。",
          "source": "PDF第1页 · 选择2",
          "parent": "pdf-20261205-binary37",
          "note": ""
        },
        {
          "id": "pdf-20261205-binary37-v2",
          "topic": "k1",
          "text": "二进制110010对应的十进制数是？",
          "options": [
            "48",
            "49",
            "50",
            "52"
          ],
          "answer": 2,
          "explanation": "32+16+2=50。",
          "source": "PDF第1页 · 选择2",
          "parent": "pdf-20261205-binary37",
          "note": ""
        },
        {
          "id": "pdf-20261205-binary37-v3",
          "topic": "k1",
          "text": "十进制数73对应的二进制数是？",
          "options": [
            "1001001",
            "1000101",
            "1010001",
            "1100001"
          ],
          "answer": 0,
          "explanation": "73=64+8+1，即1001001。",
          "source": "PDF第1页 · 选择2",
          "parent": "pdf-20261205-binary37",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-asciiL",
      "topic": "k1",
      "text": "已知大写字符'A'的ASCII码为0x41，大写字符'L'的ASCII码是多少？",
      "options": [
        "0x4A",
        "0x4B",
        "0x4C",
        "0x52"
      ],
      "answer": 2,
      "explanation": "L比A晚11位，0x41+11=0x4C。",
      "source": "PDF第1页 · 选择6",
      "parent": null,
      "note": "原卷将十六进制前缀印在数值后，录入时统一为0x前缀。",
      "variants": [
        {
          "id": "pdf-20261205-asciiL-v1",
          "topic": "k1",
          "text": "已知'A'的ASCII码为0x41，'H'的ASCII码是多少？",
          "options": [
            "0x47",
            "0x48",
            "0x49",
            "0x50"
          ],
          "answer": 1,
          "explanation": "H比A晚7位，0x41+7=0x48。",
          "source": "PDF第1页 · 选择6",
          "parent": "pdf-20261205-asciiL",
          "note": ""
        },
        {
          "id": "pdf-20261205-asciiL-v2",
          "topic": "k1",
          "text": "字符'M'和字符'D'的ASCII码之差是多少？",
          "options": [
            "8",
            "9",
            "10",
            "11"
          ],
          "answer": 1,
          "explanation": "大写字母编码连续，M为第13个，D为第4个，相差9。",
          "source": "PDF第1页 · 选择6",
          "parent": "pdf-20261205-asciiL",
          "note": ""
        },
        {
          "id": "pdf-20261205-asciiL-v3",
          "topic": "k1",
          "text": "已知'A'的ASCII码为0x41，ASCII码0x50对应哪个字符？",
          "options": [
            "O",
            "P",
            "Q",
            "R"
          ],
          "answer": 1,
          "explanation": "0x50-0x41=15，从A向后15位是P。",
          "source": "PDF第1页 · 选择6",
          "parent": "pdf-20261205-asciiL",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-bases",
      "topic": "k1",
      "text": "k进制（k≥2）逢k进一，整数部分从右向左的位权依次为1、k、k²、k³。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "k进制每一位可用数码为0到k-1，每向左一位，位权乘k。原卷写作“k进制，逢k进第二位，进百位，进千位”，后半句不够明确，本站整理为位权表述。",
      "source": "PDF第2页 · 判断11",
      "parent": null,
      "note": "",
      "variants": [
        {
          "id": "pdf-20261205-bases-v1",
          "topic": "k1",
          "text": "八进制数7加1的结果是八进制10。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "八进制逢八进一。",
          "source": "PDF第2页 · 判断11",
          "parent": "pdf-20261205-bases",
          "note": ""
        },
        {
          "id": "pdf-20261205-bases-v2",
          "topic": "k1",
          "text": "十六进制数F加1的结果是十六进制10。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "F表示15，加1为16，写作十六进制10。",
          "source": "PDF第2页 · 判断11",
          "parent": "pdf-20261205-bases",
          "note": ""
        },
        {
          "id": "pdf-20261205-bases-v3",
          "topic": "k1",
          "text": "二进制数11加1的结果是二进制12。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explanation": "二进制无数字2，11+1=100。",
          "source": "PDF第2页 · 判断11",
          "parent": "pdf-20261205-bases",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-base64",
      "topic": "k1",
      "text": "Base64每3字节输入编码为4字节输出，不足3字节使用=填充。10字节输入编码后共多少字节？",
      "options": [
        "12",
        "13",
        "14",
        "16"
      ],
      "answer": 3,
      "explanation": "分为4组，每组输出4字节，共16字节，其中最后一组含两个=。",
      "source": "PDF第3页 · 选择9",
      "parent": null,
      "note": "",
      "variants": [
        {
          "id": "pdf-20261205-base64-v1",
          "topic": "k1",
          "text": "标准带填充Base64编码中，7字节输入编码后长度为多少字节？",
          "options": [
            "8",
            "10",
            "12",
            "16"
          ],
          "answer": 2,
          "explanation": "ceil(7/3)×4=12。",
          "source": "PDF第3页 · 选择9",
          "parent": "pdf-20261205-base64",
          "note": ""
        },
        {
          "id": "pdf-20261205-base64-v2",
          "topic": "k1",
          "text": "标准带填充Base64编码中，8字节输入末尾需要几个=？",
          "options": [
            "0",
            "1",
            "2",
            "3"
          ],
          "answer": 1,
          "explanation": "8除以3余2，最后2字节编码为3个字符，再补1个=。",
          "source": "PDF第3页 · 选择9",
          "parent": "pdf-20261205-base64",
          "note": ""
        },
        {
          "id": "pdf-20261205-base64-v3",
          "topic": "k1",
          "text": "标准带填充Base64编码中，12字节输入编码后长度为16字节，且无需=填充。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "12可被3整除，4组输出16字节。",
          "source": "PDF第3页 · 选择9",
          "parent": "pdf-20261205-base64",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-unsigned",
      "topic": "k1",
      "text": "假设unsigned int为32位。以下代码输出什么？\nint a = -5;\nunsigned int b = a;\ncout << b;",
      "options": [
        "-5",
        "5",
        "4294967291",
        "编译错误"
      ],
      "answer": 2,
      "explanation": "转换到32位无符号整数按模2^32计算，2^32-5=4294967291。",
      "source": "PDF第3页 · 选择14（续第4页）",
      "parent": null,
      "note": "补充unsigned int为32位的条件。",
      "variants": [
        {
          "id": "pdf-20261205-unsigned-v1",
          "topic": "k1",
          "text": "假设unsigned int为32位。unsigned int x = -1; cout << x; 输出什么？",
          "options": [
            "-1",
            "0",
            "2147483647",
            "4294967295"
          ],
          "answer": 3,
          "explanation": "2^32-1=4294967295。",
          "source": "PDF第3页 · 选择14（续第4页）",
          "parent": "pdf-20261205-unsigned",
          "note": ""
        },
        {
          "id": "pdf-20261205-unsigned-v2",
          "topic": "k1",
          "text": "把整数-3转换到8位无符号整数，所得数值是多少？",
          "options": [
            "3",
            "125",
            "253",
            "255"
          ],
          "answer": 2,
          "explanation": "模256转换，256-3=253。",
          "source": "PDF第3页 · 选择14（续第4页）",
          "parent": "pdf-20261205-unsigned",
          "note": ""
        },
        {
          "id": "pdf-20261205-unsigned-v3",
          "topic": "k1",
          "text": "假设unsigned int为32位。unsigned int x = 4294967295u; cout << x + 1u; 输出什么？",
          "options": [
            "0",
            "1",
            "4294967296",
            "-1"
          ],
          "answer": 0,
          "explanation": "无符号加法按模2^32运算，最大值加1回到0。",
          "source": "PDF第3页 · 选择14（续第4页）",
          "parent": "pdf-20261205-unsigned",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-signrange",
      "topic": "k1",
      "text": "8位二进制原码能表示的最小整数是多少？",
      "options": [
        "-127",
        "-128",
        "-255",
        "-256"
      ],
      "answer": 0,
      "explanation": "1位符号位、7位数值位，最大绝对值127，最小值-127。",
      "source": "PDF第4页 · 选择15",
      "parent": null,
      "note": "",
      "variants": [
        {
          "id": "pdf-20261205-signrange-v1",
          "topic": "k1",
          "text": "4位原码能表示的最小整数是多少？",
          "options": [
            "-8",
            "-7",
            "-15",
            "-16"
          ],
          "answer": 1,
          "explanation": "1位符号位，3位数值位，最小为-(2^3-1)=-7。",
          "source": "PDF第4页 · 选择15",
          "parent": "pdf-20261205-signrange",
          "note": ""
        },
        {
          "id": "pdf-20261205-signrange-v2",
          "topic": "k1",
          "text": "8位原码能表示的最大整数是多少？",
          "options": [
            "127",
            "128",
            "255",
            "256"
          ],
          "answer": 0,
          "explanation": "正数最大数值位1111111，即127。",
          "source": "PDF第4页 · 选择15",
          "parent": "pdf-20261205-signrange",
          "note": ""
        },
        {
          "id": "pdf-20261205-signrange-v3",
          "topic": "k1",
          "text": "8位原码和8位补码能表示的最小值相同。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explanation": "原码最小-127，补码最小-128。",
          "source": "PDF第4页 · 选择15",
          "parent": "pdf-20261205-signrange",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-twosvalue",
      "topic": "k1",
      "text": "8位补码1011 1011对应的真值是多少？",
      "options": [
        "-69",
        "-59",
        "-68",
        "-58"
      ],
      "answer": 0,
      "explanation": "该位串无符号值187，补码真值187-256=-69。",
      "source": "PDF第4页 · 选择17",
      "parent": null,
      "note": "",
      "variants": [
        {
          "id": "pdf-20261205-twosvalue-v1",
          "topic": "k1",
          "text": "8位补码1101 0110对应的真值是多少？",
          "options": [
            "-41",
            "-42",
            "-43",
            "214"
          ],
          "answer": 1,
          "explanation": "214-256=-42。",
          "source": "PDF第4页 · 选择17",
          "parent": "pdf-20261205-twosvalue",
          "note": ""
        },
        {
          "id": "pdf-20261205-twosvalue-v2",
          "topic": "k1",
          "text": "整数-37的8位补码是哪一个？",
          "options": [
            "10100101",
            "11011010",
            "11011011",
            "00100101"
          ],
          "answer": 2,
          "explanation": "37为00100101，取反加1得到11011011。",
          "source": "PDF第4页 · 选择17",
          "parent": "pdf-20261205-twosvalue",
          "note": ""
        },
        {
          "id": "pdf-20261205-twosvalue-v3",
          "topic": "k1",
          "text": "8位补码1000 0000表示-128。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "128-256=-128，这是8位补码最小值。",
          "source": "PDF第4页 · 选择17",
          "parent": "pdf-20261205-twosvalue",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-overflow",
      "topic": "k1",
      "text": "在定长补码加法中，若进入符号位的进位与符号位向外的进位不同，说明什么？",
      "options": [
        "结果正确",
        "发生溢出",
        "一定发生负溢出",
        "只有符号位抄写错误"
      ],
      "answer": 1,
      "explanation": "两种进位异或为1说明有符号溢出，可能为正溢出或负溢出。",
      "source": "PDF第4页 · 选择19",
      "parent": null,
      "note": "原卷B写作“发生上溢”。该条件只能判定溢出，录入时修正措辞并明确两种进位的含义。",
      "variants": [
        {
          "id": "pdf-20261205-overflow-v1",
          "topic": "k1",
          "text": "用8位补码计算100+50，结果超出表示范围，属于什么情况？",
          "options": [
            "无溢出",
            "正溢出",
            "负溢出",
            "结果是150且可表示"
          ],
          "answer": 1,
          "explanation": "150大于8位补码最大值127，发生正溢出。",
          "source": "PDF第4页 · 选择19",
          "parent": "pdf-20261205-overflow",
          "note": ""
        },
        {
          "id": "pdf-20261205-overflow-v2",
          "topic": "k1",
          "text": "用8位补码计算-100+(-50)，属于什么情况？",
          "options": [
            "无溢出",
            "正溢出",
            "负溢出",
            "结果为零"
          ],
          "answer": 2,
          "explanation": "-150小于最小值-128，发生负溢出。",
          "source": "PDF第4页 · 选择19",
          "parent": "pdf-20261205-overflow",
          "note": ""
        },
        {
          "id": "pdf-20261205-overflow-v3",
          "topic": "k1",
          "text": "两个8位补码相加，只要符号位向外有进位，就一定发生有符号溢出。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explanation": "例如-1+1向外有进位，结果0可表示。需比较进出符号位的两个进位。",
          "source": "PDF第4页 · 选择19",
          "parent": "pdf-20261205-overflow",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-twosrule",
      "topic": "k1",
      "text": "二进制数据编码中，负数的补码是通过对其原码按位取反并加1得到的。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "从负数原码出发应保持符号位不变，只将数值位取反，再加1。若从对应正数出发，才可对全位取反加1。",
      "source": "PDF第4页 · 判断1",
      "parent": null,
      "note": "",
      "variants": [
        {
          "id": "pdf-20261205-twosrule-v1",
          "topic": "k1",
          "text": "由负数的原码求补码时，应保持符号位不变，将数值位取反后加1。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "符号位仍为1。",
          "source": "PDF第4页 · 判断1",
          "parent": "pdf-20261205-twosrule",
          "note": ""
        },
        {
          "id": "pdf-20261205-twosrule-v2",
          "topic": "k1",
          "text": "由正整数5的8位二进制00000101求-5的补码，可以全位取反再加1。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "11111010+1=11111011。",
          "source": "PDF第4页 · 判断1",
          "parent": "pdf-20261205-twosrule",
          "note": ""
        },
        {
          "id": "pdf-20261205-twosrule-v3",
          "topic": "k1",
          "text": "负数-9的8位原码10001001对应的补码是什么？",
          "options": [
            "01110111",
            "11110110",
            "11110111",
            "10001010"
          ],
          "answer": 2,
          "explanation": "符号位不变，数值位取反得11110110，加1为11110111。",
          "source": "PDF第4页 · 判断1",
          "parent": "pdf-20261205-twosrule",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-rawadd",
      "topic": "k1",
      "text": "将+1和-1的8位原码作为位串直接做二进制加法，再按原码解释结果，得到-2。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "00000001+10000001=10000010，按原码解释为-2。这说明直接将原码位串相加不能实现一般有符号加法。",
      "source": "PDF第4页 · 判断7",
      "parent": null,
      "note": "补充“位串直接相加，再按原码解释”的教材语境。",
      "variants": [
        {
          "id": "pdf-20261205-rawadd-v1",
          "topic": "k1",
          "text": "将+2与-1的8位原码位串直接相加，再按原码解释，结果是多少？",
          "options": [
            "1",
            "-1",
            "-3",
            "3"
          ],
          "answer": 2,
          "explanation": "00000010+10000001=10000011，即原码-3。",
          "source": "PDF第4页 · 判断7",
          "parent": "pdf-20261205-rawadd",
          "note": ""
        },
        {
          "id": "pdf-20261205-rawadd-v2",
          "topic": "k1",
          "text": "用正确的有符号加法计算+1与-1，数学结果是多少？",
          "options": [
            "-2",
            "0",
            "1",
            "2"
          ],
          "answer": 1,
          "explanation": "正负抵消为0，要区分数学运算与原码位串直接相加。",
          "source": "PDF第4页 · 判断7",
          "parent": "pdf-20261205-rawadd",
          "note": ""
        },
        {
          "id": "pdf-20261205-rawadd-v3",
          "topic": "k1",
          "text": "原码的符号位可以在所有情况下和数值位一起直接相加，从而正确完成有符号加法。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explanation": "异号情况下需根据符号和绝对值处理，直接位串相加会出错。",
          "source": "PDF第4页 · 判断7",
          "parent": "pdf-20261205-rawadd",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-complementpurpose",
      "topic": "k1",
      "text": "为简化计算机基本运算电路，可以把减法转化为加法。采用补码存储有符号整数，可在固定位宽下通过加法电路完成相应加减运算。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "利用模2^n运算，减去一个数等价于加上它的相反数的补码，丢弃超出位宽的进位。",
      "source": "PDF第4页 · 判断9",
      "parent": null,
      "note": "原题长句按相同考点整理，明确固定位宽条件。",
      "variants": [
        {
          "id": "pdf-20261205-complementpurpose-v1",
          "topic": "k1",
          "text": "在8位补码中，7-3可以通过7加上-3的补码实现。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "00000111+11111101=1 00000100，丢弃最高进位，得4。",
          "source": "PDF第4页 · 判断9",
          "parent": "pdf-20261205-complementpurpose",
          "note": ""
        },
        {
          "id": "pdf-20261205-complementpurpose-v2",
          "topic": "k1",
          "text": "用8位补码位串计算5+(-2)，丢弃超出8位的进位，结果是多少？",
          "options": [
            "3",
            "7",
            "-3",
            "-7"
          ],
          "answer": 0,
          "explanation": "00000101+11111110=1 00000011，保留低8位得3。",
          "source": "PDF第4页 · 判断9",
          "parent": "pdf-20261205-complementpurpose",
          "note": ""
        },
        {
          "id": "pdf-20261205-complementpurpose-v3",
          "topic": "k1",
          "text": "补码使有符号数的加法和减法可以共用加法电路。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "减法可变为加相反数的补码，从而简化电路。",
          "source": "PDF第4页 · 判断9",
          "parent": "pdf-20261205-complementpurpose",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-onesadd",
      "topic": "k1",
      "text": "在结果未溢出且采用循环进位规则时，反码能正确实现加减运算，但仍存在+0和-0两种零表示。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "反码加法需将最高位进位加回最低位。反码的00000000与11111111分别表示+0和-0。",
      "source": "PDF第4页 · 判断11",
      "parent": null,
      "note": "原卷省略了不溢出及循环进位条件，录入时补充。",
      "variants": [
        {
          "id": "pdf-20261205-onesadd-v1",
          "topic": "k1",
          "text": "8位反码中，00000000和11111111都表示零。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "分别为+0和-0。",
          "source": "PDF第4页 · 判断11",
          "parent": "pdf-20261205-onesadd",
          "note": ""
        },
        {
          "id": "pdf-20261205-onesadd-v2",
          "topic": "k1",
          "text": "反码加法产生最高位进位时，正确做法是什么？",
          "options": [
            "始终丢弃",
            "加回最低位",
            "加到符号位",
            "全部结果取反"
          ],
          "answer": 1,
          "explanation": "反码采用循环进位，又称回卷进位。",
          "source": "PDF第4页 · 判断11",
          "parent": "pdf-20261205-onesadd",
          "note": ""
        },
        {
          "id": "pdf-20261205-onesadd-v3",
          "topic": "k1",
          "text": "用8位反码计算+2加-1，按循环进位规则处理，结果是多少？",
          "options": [
            "0",
            "1",
            "-1",
            "-3"
          ],
          "answer": 1,
          "explanation": "00000010+11111110=1 00000000，将进位加回得00000001。",
          "source": "PDF第4页 · 判断11",
          "parent": "pdf-20261205-onesadd",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-or10",
      "topic": "k5",
      "text": "a|10中a和10均为十进制数，二进制最低位编号为0。该操作一定会产生什么效果？",
      "options": [
        "使a从右往左第2位为1",
        "使a从右往左第1位为0",
        "使a从右往左第2位为0",
        "使a的最高位为0"
      ],
      "answer": 0,
      "explanation": "10=二进制1010，按位或会把位1和位3设为1，其余位保持原值。位1就是从右往左第2位。",
      "source": "PDF第5页 · 选择15（续第6页）",
      "parent": null,
      "note": "",
      "variants": [
        {
          "id": "pdf-20261205-or10-v1",
          "topic": "k5",
          "text": "若a=5，表达式a|10的结果是多少？",
          "options": [
            "5",
            "10",
            "15",
            "0"
          ],
          "answer": 2,
          "explanation": "0101|1010=1111，即15。",
          "source": "PDF第5页 · 选择15（续第6页）",
          "parent": "pdf-20261205-or10",
          "note": ""
        },
        {
          "id": "pdf-20261205-or10-v2",
          "topic": "k5",
          "text": "对非负整数a执行a|8，一定会把哪一位设为1？最低位编号为0。",
          "options": [
            "位0",
            "位1",
            "位2",
            "位3"
          ],
          "answer": 3,
          "explanation": "8=1000，掩码的位3为1。",
          "source": "PDF第5页 · 选择15（续第6页）",
          "parent": "pdf-20261205-or10",
          "note": ""
        },
        {
          "id": "pdf-20261205-or10-v3",
          "topic": "k5",
          "text": "对非负整数a执行a|4，会清零a的最低两位。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explanation": "按位或仅把位2设为1，其他位保持原值。",
          "source": "PDF第5页 · 选择15（续第6页）",
          "parent": "pdf-20261205-or10",
          "note": ""
        }
      ]
    },
    {
      "id": "pdf-20261205-mask4",
      "topic": "k5",
      "text": "要获取非负整数X的低4位，可以令Y=二进制00001111，再用X&Y取得X的低4位。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "按位与时掩码为1的位置保留原位，为0的位置清零。15的低4位均为1。",
      "source": "PDF第6页 · 判断6",
      "parent": null,
      "note": "补充非负整数条件以便与余数性质一致。",
      "variants": [
        {
          "id": "pdf-20261205-mask4-v1",
          "topic": "k5",
          "text": "若X=173，X&15的结果是多少？",
          "options": [
            "10",
            "13",
            "15",
            "160"
          ],
          "answer": 1,
          "explanation": "173=10101101，与00001111后得00001101，即13。",
          "source": "PDF第6页 · 判断6",
          "parent": "pdf-20261205-mask4",
          "note": ""
        },
        {
          "id": "pdf-20261205-mask4-v2",
          "topic": "k5",
          "text": "要获取非负整数X的低3位，应使用哪个表达式？",
          "options": [
            "X&3",
            "X&7",
            "X|7",
            "X&8"
          ],
          "answer": 1,
          "explanation": "低3位全1的掩码是111，即7。",
          "source": "PDF第6页 · 判断6",
          "parent": "pdf-20261205-mask4",
          "note": ""
        },
        {
          "id": "pdf-20261205-mask4-v3",
          "topic": "k5",
          "text": "对非负整数X，表达式X&15的值等于X除以16的余数。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explanation": "保留低4位等价于对2^4取余。",
          "source": "PDF第6页 · 判断6",
          "parent": "pdf-20261205-mask4",
          "note": ""
        }
      ]
    }
  ]
};

(function importPdfMistakes() {
  'use strict';
  const pack = window.GESP_PDF_MISTAKES;
  const existingIds = new Set(bank.map(question => question[10]?.id));
  for (const original of pack.items) {
    for (const question of [original, ...original.variants]) {
      if (existingIds.has(question.id)) continue;
      bank.push([
        question.topic,
        question.options.length === 2 ? '判断' : '选择',
        question.text,
        question.options,
        question.answer,
        [question.explanation, question.note].filter(Boolean).join(' '),
        'pdf-practice', null, null, null,
        { id: question.id, aliases: [], sources: [question.source], parent: question.parent }
      ]);
      existingIds.add(question.id);
    }
  }
  if (state.pdfMistakes20261205Imported) return;
  const imported = [];
  for (const question of pack.items) {
    const answer = question.options[question.answer];
    const existing = state.wrong.find(item => item.q === question.text && item.a === answer);
    const variantIds = question.variants.map(item => item.id);
    if (existing) {
      existing.variantIds = variantIds;
      continue;
    }
    imported.push({
      id: question.id,
      q: question.text,
      a: answer,
      p: null,
      e: [question.explanation, question.note].filter(Boolean).join(' '),
      t: question.topic,
      source: question.source + ' · 红圈错题',
      mastered: false,
      variantIds
    });
  }
  state.wrong.unshift(...imported);
  state.pdfMistakes20261205Imported = true;
  save();
})();
