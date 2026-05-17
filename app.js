const scaleGroups = [
  {
    id: "validity",
    title: "타당도 척도",
    help: "CNS는 원점수, 나머지는 T점수를 입력하세요.",
    scales: [
      ["CNS", "무응답/모호응답", "raw"],
      ["VRIN", "비일관 반응"],
      ["TRIN", "고정 반응 경향"],
      ["F", "비전형 반응"],
      ["Fb", "후반부 비전형 반응"],
      ["Fp", "정신병리 비전형"],
      ["FBS", "증상 타당도"],
      ["L", "순진한 방어"],
      ["K", "방어/자기통제"],
      ["S", "과도한 긍정 제시"]
    ]
  },
  {
    id: "clinical",
    title: "임상척도",
    help: "전통적 임상척도의 K-보정 T점수를 입력하세요.",
    scales: [
      ["Hs", "건강염려/신체화", "clinical", "1"],
      ["D", "우울", "clinical", "2"],
      ["Hy", "히스테리/방어적 신체화", "clinical", "3"],
      ["Pd", "반사회성/권위 갈등", "clinical", "4"],
      ["Mf", "성역할 관심", "clinical", "5"],
      ["Pa", "편집성/대인 민감성", "clinical", "6"],
      ["Pt", "불안/강박적 긴장", "clinical", "7"],
      ["Sc", "사고·소외·기이경험", "clinical", "8"],
      ["Ma", "경조증/활성화", "clinical", "9"],
      ["Si", "사회적 내향성", "clinical", "0"]
    ]
  },
  {
    id: "content",
    title: "내용척도",
    help: "내용척도 T점수를 입력하면 현재 호소 양상을 구체화합니다.",
    scales: [
      ["ANX", "불안"], ["FRS", "공포"], ["OBS", "강박성"], ["DEP", "우울"], ["HEA", "건강염려"],
      ["BIZ", "기이한 사고"], ["ANG", "분노"], ["CYN", "냉소성"], ["ASP", "반사회적 태도"], ["TPA", "A유형 행동"],
      ["LSE", "낮은 자존감"], ["SOD", "사회불편감"], ["FAM", "가족문제"], ["WRK", "직업곤란"], ["TRT", "치료저항"]
    ]
  },
  {
    id: "rc",
    title: "재구성 임상척도",
    help: "RC 척도는 공통 고통 요인과 핵심 증상 차원을 분리해 봅니다.",
    scales: [
      ["RCd", "의기소침/전반 고통"], ["RC1", "신체 호소"], ["RC2", "낮은 긍정정서"], ["RC3", "냉소성"],
      ["RC4", "반사회적 행동"], ["RC6", "피해사고"], ["RC7", "역기능적 부정정서"], ["RC8", "기이 경험"], ["RC9", "경조증적 활성화"]
    ]
  },
  {
    id: "supplementary",
    title: "보충척도",
    help: "사용 가능한 보충척도만 입력해도 됩니다.",
    scales: [
      ["A", "불안"], ["R", "억압"], ["Es", "자아강도"], ["Do", "지배성"], ["Re", "사회적 책임감"],
      ["Mt", "대학생 부적응"], ["PK", "외상후 스트레스"], ["MDS", "결혼생활 불만"], ["Ho", "적대감"], ["O-H", "과잉통제 적대감"],
      ["MAC-R", "중독 취약성"], ["AAS", "중독 인정"], ["APS", "중독 가능성"], ["GM", "남성적 성역할"], ["GF", "여성적 성역할"]
    ]
  },
  {
    id: "psy5",
    title: "성격병리 5요인 PSY-5",
    help: "성격적 취약성과 대인·정서 조절 양상을 봅니다.",
    scales: [
      ["AGGR", "공격성"], ["PSYC", "정신증성"], ["DISC", "통제결여"], ["NEGE", "부정정서성/신경증성"], ["INTR", "내향성/낮은 긍정정서"]
    ]
  }
];

const interpretations = {
  Hs: "건강 문제에 대한 몰두, 스트레스의 신체화, 의학적 확인 욕구가 두드러질 수 있습니다.",
  D: "무기력, 죄책감, 흥미 저하, 자기비판이 강할 수 있어 우울 삽화와 자살사고 평가가 필요합니다.",
  Hy: "정서적 갈등을 신체 증상이나 부인으로 처리하고, 대인관계에서는 인정 욕구와 회피가 함께 나타날 수 있습니다.",
  Pd: "규범·권위와의 마찰, 충동적 선택, 가족 또는 친밀관계 갈등 가능성을 점검합니다.",
  Mf: "성역할 관련 흥미와 자기표현 양상을 반영할 수 있으나, 병리로 단독 해석하지 않고 성별·문화·정체성 맥락을 함께 봅니다.",
  Pa: "대인 경계심, 상처 민감성, 타인의 의도에 대한 의심이 높을 수 있습니다.",
  Pt: "과도한 걱정, 긴장, 강박적 반추, 완벽주의적 통제 욕구가 두드러질 수 있습니다.",
  Sc: "소외감, 사고 혼란감, 기이한 지각 경험, 현실검증의 부담을 면담에서 확인합니다.",
  Ma: "활동성, 충동성, 과대감, 수면 감소 또는 정서 고양을 살핍니다.",
  Si: "사회적 위축, 자기노출 부담, 친밀감 회피 또는 고독 선호가 나타날 수 있습니다.",
  ANX: "불안 긴장과 예기불안이 현재 기능을 방해할 수 있습니다.",
  FRS: "특정 대상이나 상황에 대한 회피와 공포 반응이 삶의 범위를 좁힐 수 있습니다.",
  OBS: "반복 사고와 확인 행동, 결정 지연, 완벽주의적 부담을 시사합니다.",
  DEP: "우울 정서, 절망감, 흥미 저하가 전경에 있을 가능성이 큽니다.",
  HEA: "신체 감각에 대한 걱정과 의료적 안심 추구가 반복될 수 있습니다.",
  BIZ: "기이한 사고·지각 경험을 보고했을 수 있어 현실검증과 약물·수면 요인을 확인합니다.",
  ANG: "분노 각성, 짜증, 공격적 충동을 조절하는 데 어려움이 있을 수 있습니다.",
  CYN: "타인에 대한 불신과 냉소적 기대가 협력관계를 어렵게 만들 수 있습니다.",
  ASP: "규칙 위반, 책임 회피, 위험 행동에 대한 허용적 태도를 시사합니다.",
  TPA: "시간 압박감, 경쟁성, 초조함이 스트레스 반응을 키울 수 있습니다.",
  LSE: "자기비하와 열등감이 강해 피드백을 위협적으로 받아들일 수 있습니다.",
  SOD: "낯선 상황과 집단 장면에서 불편감과 회피가 클 수 있습니다.",
  FAM: "가족 내 갈등, 지지 부족, 원가족 스트레스가 현재 문제와 연결될 수 있습니다.",
  WRK: "집중, 효율, 동기 또는 직장 관계에서 어려움을 경험할 수 있습니다.",
  TRT: "치료에 대한 비관, 불신, 변화 가능성에 대한 낮은 기대를 다뤄야 합니다.",
  RCd: "전반적 고통과 의기소침이 넓게 깔려 있어 다른 상승척도 해석의 배경으로 봅니다.",
  RC1: "신체 증상 호소와 건강 염려가 핵심 차원으로 나타날 수 있습니다.",
  RC2: "즐거움과 긍정정서의 결핍이 두드러져 우울의 무쾌감 차원을 시사합니다.",
  RC3: "대인 불신과 냉소적 태도가 관계 형성에 영향을 줄 수 있습니다.",
  RC4: "규범 위반, 충동성, 책임 문제를 행동사로 확인합니다.",
  RC6: "피해사고와 의심이 강할 수 있어 실제 스트레스원과 망상 수준을 구분합니다.",
  RC7: "걱정, 죄책감, 과민성 등 부정정서 조절의 만성적 어려움을 시사합니다.",
  RC8: "비전형적 사고와 지각 경험이 있을 수 있어 정신증적 증상 평가가 필요합니다.",
  RC9: "과활성, 과대감, 위험 감수, 수면 변화가 동반되는지 확인합니다.",
  A: "전반적 불안과 정서적 긴장이 높습니다.",
  R: "불편한 감정의 억제와 문제 부인이 나타날 수 있습니다.",
  Es: "낮을수록 스트레스 대처 자원과 회복탄력성의 취약성을 시사합니다.",
  Do: "높을수록 자기주장과 주도성이 강하고, 낮을수록 순응적·회피적일 수 있습니다.",
  Re: "사회적 책임감과 규범 준수 태도를 반영합니다.",
  Mt: "학업·적응 스트레스와 대인적 고립감을 시사합니다.",
  PK: "외상 관련 침습, 회피, 과각성 가능성을 점검합니다.",
  MDS: "부부·친밀관계의 불만과 상호작용 문제를 시사합니다.",
  Ho: "분노, 의심, 적대적 기대가 높을 수 있습니다.",
  "O-H": "분노를 직접 표현하기보다 억제하다가 간헐적으로 폭발할 가능성을 봅니다.",
  "MAC-R": "물질 사용 또는 자극 추구와 관련된 성향을 선별적으로 확인합니다.",
  AAS: "물질 사용 문제를 인정하는 정도가 높을 수 있습니다.",
  APS: "중독 취약성과 위험 환경 노출 가능성을 시사합니다.",
  GM: "자신감, 활동성, 도구적 관심을 반영할 수 있습니다.",
  GF: "공감성, 미적·대인적 관심을 반영할 수 있습니다.",
  AGGR: "공격성, 지배 욕구, 적대적 대응 양식이 높을 수 있습니다.",
  PSYC: "비전형적 사고, 지각 경험, 현실검증 부담을 시사합니다.",
  DISC: "충동조절, 계획성, 규칙 준수의 어려움을 시사합니다.",
  NEGE: "걱정, 취약감, 정서 반응성이 높을 수 있습니다.",
  INTR: "사회적 철수, 낮은 즐거움, 정서적 거리감이 나타날 수 있습니다."
};

const positives = {
  lowF: "과장된 증상 보고가 두드러지지 않아 프로파일이 비교적 차분하게 제시되었습니다.",
  goodK: "자기통제와 현실적 대처를 유지하려는 자원이 보입니다.",
  Es: "자아강도가 양호해 스트레스 상황에서도 회복 자원을 활용할 가능성이 있습니다.",
  Do: "주도성과 자기표현을 치료적 목표 설정에 활용할 수 있습니다.",
  Re: "책임감과 규범 의식은 치료 동맹과 실행 계획의 장점이 될 수 있습니다.",
  lowDISC: "충동조절 자원이 비교적 유지되어 구조화된 개입을 따라갈 가능성이 있습니다.",
  lowAGGR: "공격적 대응보다 조율과 협상을 선택할 여지가 있습니다.",
  lowNEGE: "부정정서 반응성이 과도하게 높지 않아 안정화 전략을 학습하기 수월할 수 있습니다."
};

const pairCodes = {
  "1-2": "신체화와 내재화가 같은 방향으로 결합됩니다. 몸의 불편감이 심리적 고통의 통로가 되며, 피로·통증·소화기 증상·불면이 우울과 함께 만성화될 수 있습니다.",
  "1-3": "신체화와 정서 부인이 결합된 전환적 양상입니다. 갈등을 직접 말하기보다 몸으로 우회해 표현하고, 심리적 설명에는 저항할 수 있습니다.",
  "1-4": "반항심과 분노가 신체 증상으로 우회될 수 있습니다. 불평·짜증·요구성이 늘고 가족이나 가까운 사람에게 신체 고통을 매개로 불만을 표현할 수 있습니다.",
  "1-6": "신체화와 피해적 해석이 결합됩니다. 신체 증상을 타인의 부당한 대우와 연결하거나, 적대감을 몸의 고통으로 표현할 가능성을 봅니다.",
  "1-7": "신체 감각 민감성과 재앙화가 결합됩니다. 불안이 몸으로 이동하고, 작은 신체 변화가 큰 위험 신호처럼 해석되어 공황 양상으로 이어질 수 있습니다.",
  "1-8": "신체 증상에 몰두하면서 사고·지각의 혼란을 붙잡으려는 양상입니다. 기괴한 신체감각, 이인감, 집중 곤란을 면담에서 확인합니다.",
  "1-9": "신체적 취약감과 과활동 보상이 함께 나타납니다. 높은 목표를 향해 자신을 밀어붙이다가 좌절 시 신체 증상이 실패의 설명이 될 수 있습니다.",
  "2-3": "내적 고통과 정서 억압이 같은 방향으로 움직입니다. 겉으로는 괜찮은 척하지만 우울, 무기력, 체념, 낮은 효율감이 누적될 수 있습니다.",
  "2-4": "자기비난과 타인비난이 교차합니다. 우울·원망·분노가 함께 나타나며, 행동화 후 후회하거나 관계 갈등 속에서 자기연민과 적대감이 반복될 수 있습니다.",
  "2-6": "정서적 고통을 자기 탓과 타인 탓으로 동시에 해석합니다. 억울감, 피해감, 분노가 우울과 결합되어 보복적 사고나 관계 단절로 이어질 수 있습니다.",
  "2-7": "우울과 불안/강박적 반추가 결합된 고통 축입니다. 죄책감, 완벽주의, 우유부단, 불면, 번아웃, 자살사고 위험 평가가 중요합니다.",
  "2-8": "깊은 우울과 자아응집력 저하가 결합됩니다. 절망감, 혼란, 소외감, 현실검증 부담이 커질 수 있어 안전계획과 정신증적 증상을 함께 봅니다.",
  "2-9": "우울과 경조증적 활성화가 번갈아 나타날 수 있습니다. 내면의 무가치감이 과활동·과대감으로 보상되거나 기분 기복이 두드러질 수 있습니다.",
  "3-4": "인정받고 싶은 태도와 권위·관계에 대한 반항이 충돌합니다. 평소 순응적이거나 매끄러워 보이다가 분노가 간접적·폭발적으로 나타날 수 있습니다.",
  "3-6": "착하고 반듯해 보이려는 태도 아래 의심과 적대감이 쌓입니다. 겉으로는 협조적이나 비난 민감성, 정당화, 투사가 두드러질 수 있습니다.",
  "3-7": "정서 부인과 걱정·반추가 결합됩니다. 불안을 인정하기보다 신체 증상과 통제로 처리하며, 책임과 평가 상황에서 위협을 크게 느낄 수 있습니다.",
  "3-8": "흐트러지지 않으려는 방어와 자아통합 약화가 충돌합니다. 강한 스트레스에서 단기적 해리, 기이한 행동, 기억 공백, 신체화가 동반될 수 있습니다.",
  "3-9": "정서 억압과 활성화 에너지가 결합됩니다. 요구성, 극적 표현, 급성 신체증상, 감정 폭발이 나타나고 심리적 원인 인정은 낮을 수 있습니다.",
  "4-6": "규범 저항과 적대적 해석이 서로 강화됩니다. 자기중심성, 권위 갈등, 비난 민감성, 책임 전가, 수동공격적 태도를 확인합니다.",
  "4-7": "행동화와 죄책감·반추가 순환합니다. 충동적 행동 이후 후회와 자기비난이 오지만 재발 예방으로 이어지지 못할 수 있습니다.",
  "4-8": "규범 저항과 자아응집력 저하가 결합됩니다. 행동이 거칠고 예측하기 어려우며, 외로움·소외감과 혼란스러운 판단이 함께 나타날 수 있습니다.",
  "4-9": "충동성, 위험추구, 권위 갈등이 강하게 증폭됩니다. 물질 사용, 법적 문제, 공격적 행동, 결과 예측의 결여를 면밀히 점검합니다.",
  "4-0": "직선적 행동성과 사회적 회피가 충돌합니다. 낯선 관계에서는 눈치를 보지만 가까운 관계에서는 분노·무시·폭언이 표출될 수 있습니다.",
  "0-4": "직선적 행동성과 사회적 회피가 충돌합니다. 낯선 관계에서는 눈치를 보지만 가까운 관계에서는 분노·무시·폭언이 표출될 수 있습니다.",
  "6-7": "의심과 적대감이 걱정·주지화로 억제됩니다. 겉으로 편집증적 표현이 뚜렷하지 않아도 원한, 완고함, 간접적 분노가 쌓일 수 있습니다.",
  "6-8": "의심, 피해감, 기이한 경험이 결합될 수 있습니다. 관계망상, 피해사고, 환각 가능성과 실제 위협·문화적 맥락을 구분합니다.",
  "6-9": "피해적 해석을 경조증적 에너지가 강화합니다. 자신이 특별하기 때문에 공격받는다는 식의 과대·피해 혼합 사고를 확인합니다.",
  "6-0": "적대감과 회피가 결합됩니다. 비난과 거절에 취약하고, 말수가 줄거나 거리를 두며, 분노를 오래 축적할 수 있습니다.",
  "0-6": "적대감과 회피가 결합됩니다. 비난과 거절에 취약하고, 말수가 줄거나 거리를 두며, 분노를 오래 축적할 수 있습니다.",
  "7-8": "조이려는 강박적 방어와 확산적 사고가 충돌합니다. 불안·반추가 사고 혼란으로 넘어가는지, 강박과 정신증적 해체의 경계를 봅니다.",
  "7-9": "조심성과 대담함, 억제와 활성화가 함께 높습니다. 좌불안석, 말의 압박, 충동과 자기비난의 왕복, 실패 두려움을 확인합니다.",
  "8-9": "과활성, 사고 비약, 비전형 경험이 강하게 결합됩니다. 정신증적 증상, 조증/경조증, 충동적 행동, 현실검증 저하를 우선 평가합니다.",
  "0-2": "사회적 철수와 우울이 결합된 양상입니다. 고립, 무쾌감, 지지체계 부족을 치료 표적으로 삼습니다.",
  "0-7": "사회불안, 자기의식, 회피가 강할 수 있습니다. 점진적 노출과 자기비판 완화가 도움이 될 수 있습니다."
};

const clinicalVectorMeta = {
  Hs: { num: "1", system: "위험 감지", vector: "신중성/신체화", direction: "억제·우회", prompt: "몸과 환경은 얼마나 위험한가" },
  D: { num: "2", system: "의미 평가", vector: "내재화/자기평가", direction: "억제·반추", prompt: "이 일은 나와 삶에 어떤 의미인가" },
  Hy: { num: "3", system: "정서 처리", vector: "부인/신체화", direction: "억제·우회", prompt: "이 감정을 어떻게 처리할까" },
  Pd: { num: "4", system: "행동 실행", vector: "자기주장/규범 저항", direction: "외현화", prompt: "나는 어떻게 행동할까" },
  Mf: { num: "5", system: "정체성", vector: "역할/심리적 유연성", direction: "조절 요인", prompt: "나는 어떤 사람인가" },
  Pa: { num: "6", system: "의미 평가", vector: "타인의도 해석/피해감", direction: "외현화·투사", prompt: "타인은 나에게 어떤 의도를 갖는가" },
  Pt: { num: "7", system: "위험 감지", vector: "불안/통제 과잉", direction: "억제·수렴", prompt: "위험을 어떻게 통제할까" },
  Sc: { num: "8", system: "정서·사고 통합", vector: "확산/자아응집력 저하", direction: "해체·확산", prompt: "내 경험은 얼마나 통합되어 있는가" },
  Ma: { num: "9", system: "행동 실행", vector: "활성화/충동", direction: "외현화·활성", prompt: "얼마나 빠르게 행동으로 옮기는가" },
  Si: { num: "0", system: "사회 관계", vector: "사회적 거리/회피", direction: "억제·거리두기", prompt: "사람과 얼마나 가까울 수 있는가" }
};

const energizerNums = new Set(["4", "6", "8", "9"]);
const suppressorNums = new Set(["1", "2", "3", "7", "0"]);
const codeOrder = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

const triCodeConcepts = {
  "2-4-7": {
    name: "우울 + 행동화 + 불안",
    base: "2번 우울 축이 기본 상태로 깔리며, 에너지 저하와 무기력이 중심 배경이 됩니다.",
    inhibition: "7번 불안/통제 체계가 걱정, 자기억제, 반추로 행동을 붙잡습니다.",
    discharge: "4번 행동화 축이 한계 지점에서 충동, 반항, 문제 행동으로 방출됩니다.",
    cycle: "무기력 -> 걱정/통제 -> 한계 -> 행동 폭발 -> 후회 -> 다시 억제의 순환을 보일 수 있습니다.",
    clinical: "억제가 강할수록 폭발이 커질 수 있어, 평소 조심스럽다가 갑자기 사고를 치는 패턴을 확인합니다.",
    intervention: "우울 감정 인식, 불안 완화, 행동 전 단계에 멈춤 지점을 삽입하는 개입이 중요합니다."
  },
  "3-6-8": {
    name: "감정 억제 + 의심 + 사고 확산",
    base: "3번 감정 억제가 핵심 축이 되어 느낌을 직접 알아차리거나 표현하는 길이 막힐 수 있습니다.",
    inhibition: "감정 자체가 차단되어 겉으로는 괜찮아 보이거나 반듯해 보일 수 있습니다.",
    discharge: "차단된 감정이 6번 의심과 8번 사고 확산으로 이동해 관계 의심, 생각 확장, 혼란으로 나타날 수 있습니다.",
    cycle: "감정 차단 -> 관계 의심 -> 생각 확장 -> 혼란 -> 더 차단의 순환을 보일 수 있습니다.",
    clinical: "감정이 없는 것이 아니라 감정이 사고와 의심으로 변환되는 구조일 수 있습니다.",
    intervention: "사고를 줄이려 하기보다 감정 인식, 신체감각 접촉, 현재 감각으로 내려오는 작업이 우선입니다."
  },
  "1-4-9": {
    name: "신체화 + 행동화 + 과활성",
    base: "1번 신체화 축이 기본 상태로 작동해 긴장, 예민함, 신체 신호 민감성이 높습니다.",
    inhibition: "불편감과 긴장을 몸으로 억제하고 버티는 방식이 나타날 수 있습니다.",
    discharge: "4번 충동성과 9번 과활성이 결합되어 행동 폭발, 과활동, 과도한 추진으로 방출될 수 있습니다.",
    cycle: "긴장 -> 신체 반응 -> 축적 -> 행동 폭발/과활동 -> 피로와 신체 악화의 순환을 보일 수 있습니다.",
    clinical: "몸은 이미 신호를 보내고 있는데, 이를 무시하고 밀어붙이다가 과하게 터지는 패턴을 확인합니다.",
    intervention: "신체 신호 인식, 에너지 조절, 활동량 조절, 긴장 완화 루틴이 핵심입니다."
  },
  "2-6-8": {
    name: "우울 + 의심 + 사고 확산",
    base: "2번 우울 축이 기본 배경이 되어 무가치감, 자기비난, 절망감이 깔릴 수 있습니다.",
    inhibition: "자기비난이 고통을 안쪽으로 묶어두지만, 그 책임 구조가 안정되지 않을 수 있습니다.",
    discharge: "6번 의심과 8번 사고 확산이 결합되어 타인 의심, 과잉해석, 혼란으로 방출됩니다.",
    cycle: "우울 -> 자기비난 -> 타인 의심 -> 생각 과잉 -> 더 우울의 순환을 보일 수 있습니다.",
    clinical: "내가 문제라는 느낌과 저 사람이 문제라는 느낌이 오가며 책임 귀인이 흔들릴 수 있습니다.",
    intervention: "책임 구조를 정리하고, 사고를 단순화하며, 사실·해석·감정을 분리하는 작업이 필요합니다."
  },
  "3-4-7": {
    name: "감정 억제 + 행동화 + 불안",
    base: "3번 감정 억제가 기본 축으로 작동해 불편한 감정을 직접 느끼거나 말하기 어렵습니다.",
    inhibition: "감정 차단과 7번 불안 통제가 함께 작동해 참고, 괜찮은 척하고, 스스로를 조입니다.",
    discharge: "통제가 실패하면 4번 행동화가 공격적 말, 반항, 충동적 행동으로 방출될 수 있습니다.",
    cycle: "감정 억제 -> 불안 증가 -> 통제 실패 -> 행동 폭발 -> 다시 감정 억제의 순환을 보일 수 있습니다.",
    clinical: "감정을 못 느끼는 것이 아니라 행동으로만 감정을 느끼고 표현하는 상태일 수 있습니다.",
    intervention: "감정 언어화, 분노 이전의 미세 감정 포착, 행동 전 신호 찾기가 필수입니다."
  },
  "7-8-9": {
    name: "불안 + 사고 확산 + 과활성",
    base: "7번 불안 축이 기본 상태로 깔리며, 걱정과 통제 시도가 출발점이 됩니다.",
    inhibition: "통제하려는 시도가 강하지만 8번 확산적 사고가 이를 넘어서며 생각이 커질 수 있습니다.",
    discharge: "9번 과활성이 결합되어 말, 행동, 활동량이 증가하고 멈추기 어려운 양상으로 방출됩니다.",
    cycle: "불안 -> 걱정 -> 생각 확장 -> 행동 증가 -> 피로 -> 다시 불안의 순환을 보일 수 있습니다.",
    clinical: "머리도 바쁘고 몸도 바쁜 멈춤 불가능 구조를 확인합니다.",
    intervention: "멈추기 훈련, 속도 조절, 수면·활동 리듬 안정화, 자극량 줄이기가 중요합니다."
  }
};

const state = {};

function init() {
  renderForms();
  bindEvents();
  loadSaved();
  updateReport();
}

function renderForms() {
  const container = document.getElementById("scaleForms");
  container.innerHTML = scaleGroups.map(group => `
    <section class="scale-group ${group.id === "validity" ? "active" : ""}" id="group-${group.id}">
      <h2>${group.title}</h2>
      <p class="empty-state">${group.help}</p>
      <div class="scale-grid">
        ${group.scales.map(scale => rowTemplate(scale)).join("")}
      </div>
    </section>
  `).join("");
}

function rowTemplate(scale) {
  const [code, desc, type] = scale;
  const max = type === "raw" ? 80 : 120;
  return `
    <div class="scale-row">
      <div class="scale-name">
        <span class="scale-code">${code}</span>
        <span class="scale-desc">${desc}</span>
      </div>
      <input class="score-input" type="number" inputmode="numeric" min="0" max="${max}" data-code="${code}" placeholder="${type === "raw" ? "원점수" : "T"}">
      <span class="level-pill level-normal" id="level-${cssId(code)}">-</span>
    </div>
  `;
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
      document.querySelectorAll(".scale-group").forEach(item => item.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`group-${tab.dataset.target}`).classList.add("active");
    });
  });

  document.querySelectorAll("input, select").forEach(input => {
    const handleChange = () => {
      collectState();
      saveState();
      updateReport();
    };
    input.addEventListener("input", handleChange);
    input.addEventListener("change", handleChange);
  });

  document.getElementById("sampleBtn").addEventListener("click", fillSample);
  document.getElementById("clearBtn").addEventListener("click", clearAll);
  document.getElementById("printBtn").addEventListener("click", () => window.print());
}

function collectState() {
  document.querySelectorAll(".score-input").forEach(input => {
    const value = input.value === "" ? null : Number(input.value);
    state[input.dataset.code] = Number.isFinite(value) ? value : null;
  });
  state.clientName = document.getElementById("clientName").value.trim();
  state.gender = document.getElementById("gender").value;
  state.context = document.getElementById("context").value;
  state.referral = document.getElementById("referral").value.trim();
  state.thresholdMode = document.getElementById("thresholdMode").value;
}

function saveState() {
  localStorage.setItem("mmpi2-assistant", JSON.stringify(state));
}

function loadSaved() {
  const saved = localStorage.getItem("mmpi2-assistant");
  if (!saved) return;
  Object.assign(state, JSON.parse(saved));
  document.querySelectorAll(".score-input").forEach(input => {
    const value = state[input.dataset.code];
    input.value = value ?? "";
  });
  document.getElementById("clientName").value = state.clientName ?? "";
  document.getElementById("gender").value = state.gender ?? "unspecified";
  document.getElementById("context").value = state.context ?? "clinical";
  document.getElementById("referral").value = state.referral ?? "";
  document.getElementById("thresholdMode").value = state.thresholdMode ?? "standard";
}

function fillSample() {
  const sample = {
    clientName: "예시 사례",
    gender: "female",
    context: "clinical",
    referral: "우울, 불안, 대인 위축",
    thresholdMode: "standard",
    CNS: 2, VRIN: 48, TRIN: 55, F: 72, Fb: 69, Fp: 58, FBS: 64, L: 44, K: 42, S: 45,
    Hs: 66, D: 78, Hy: 64, Pd: 58, Mf: 50, Pa: 62, Pt: 76, Sc: 69, Ma: 45, Si: 72,
    ANX: 75, OBS: 68, DEP: 79, HEA: 61, LSE: 73, SOD: 70, TRT: 66,
    RCd: 76, RC2: 72, RC7: 78, RC8: 63,
    A: 74, Es: 42, Do: 45, Re: 58, PK: 62,
    AGGR: 45, PSYC: 61, DISC: 48, NEGE: 77, INTR: 72
  };
  Object.assign(state, sample);
  document.querySelectorAll(".score-input").forEach(input => input.value = state[input.dataset.code] ?? "");
  document.getElementById("clientName").value = state.clientName;
  document.getElementById("gender").value = state.gender;
  document.getElementById("context").value = state.context;
  document.getElementById("referral").value = state.referral;
  document.getElementById("thresholdMode").value = state.thresholdMode;
  saveState();
  updateReport();
}

function clearAll() {
  Object.keys(state).forEach(key => delete state[key]);
  document.querySelectorAll("input").forEach(input => input.value = "");
  document.getElementById("gender").value = "unspecified";
  document.getElementById("context").value = "clinical";
  document.getElementById("thresholdMode").value = "standard";
  localStorage.removeItem("mmpi2-assistant");
  updateReport();
}

function updateReport() {
  collectState();
  updatePills();
  const entered = Object.entries(state).filter(([key, value]) => typeof value === "number" && !Number.isNaN(value));
  const report = document.getElementById("report");
  if (entered.length === 0) {
    report.innerHTML = `<p class="empty-state">왼쪽에 T점수를 입력하면 자동으로 해석 리포트가 생성됩니다.</p>`;
    setBadge("대기", "");
    return;
  }

  const validity = analyzeValidity();
  setBadge(validity.label, validity.status);
  report.innerHTML = [
    renderSummary(validity),
    renderValidity(validity),
    renderClinical(),
    renderPairs(),
    renderVectorProfile(),
    renderIntegratedCodeType(),
    renderDomain("content", "내용척도 해석"),
    renderDomain("rc", "재구성 척도 해석"),
    renderDomain("supplementary", "보충척도 해석"),
    renderDomain("psy5", "성격병리 5요인 해석"),
    renderPositive(),
    renderInterviewPoints(validity)
  ].filter(Boolean).join("");
}

function renderSummary(validity) {
  const name = state.clientName || "이름 미입력";
  const referral = state.referral || "의뢰 질문 미입력";
  const today = new Date().toLocaleDateString("ko-KR");
  const top = getHighScales(allCodes(), threshold()).slice(0, 8);
  return section("사례 개요", `
    <p><strong>${escapeHtml(name)}</strong> · ${genderText(state.gender)} · ${contextText(state.context)} · ${today}</p>
    <p>의뢰 질문: ${escapeHtml(referral)}</p>
    <div class="score-list">${top.map(item => `<span class="score-chip">${item.code} ${item.score}</span>`).join("") || "<span class='score-chip'>상승 척도 없음</span>"}</div>
    <p>${validity.oneLine}</p>
    <p>${genderNote()}</p>
  `);
}

function renderValidity(validity) {
  return section("타당도 해석", `<ul>${validity.messages.map(li).join("")}</ul>`);
}

function renderClinical() {
  const highs = getHighScales(groupCodes("clinical"), threshold());
  if (!highs.length) return section("임상척도 해석", "<p>현재 기준에서 뚜렷하게 상승한 임상척도는 없습니다. 낮은 점수 자체보다 전체 프로파일 형태와 의뢰 질문을 함께 보세요.</p>");
  return section("임상척도 해석", `<ul>${highs.map(item => li(`<strong>${item.code} T${item.score}</strong>: ${interpretations[item.code]}`)).join("")}</ul>`);
}

function renderPairs() {
  const clinical = getHighScales(groupCodes("clinical").filter(code => code !== "Mf"), 60).slice(0, 3);
  if (clinical.length < 2) return "";
  const nums = clinical.slice(0, 2).map(item => clinicalNumber(item.code)).sort();
  const key = nums.join("-");
  const fallback = `${clinical[0].code}-${clinical[1].code} 조합은 두 핵심 상승척도의 의미를 통합해 해석합니다. ${interpretations[clinical[0].code]} ${interpretations[clinical[1].code]}`;
  return section("쌍척도/코드타입", `
    <p><strong>${clinical[0].code}-${clinical[1].code} 코드</strong>: ${pairCodes[key] || fallback}</p>
    <p>코드타입은 타당도, 성별·연령 규준, 문화적 배경, 현재 스트레스, 면담자료와 함께 검토해야 합니다.</p>
  `);
}

function renderVectorProfile() {
  const clinical = getHighScales(groupCodes("clinical").filter(code => code !== "Mf"), 60);
  if (!clinical.length) return "";
  const scores = groupCodes("clinical")
    .filter(code => code !== "Mf")
    .map(code => score(code))
    .filter(value => value !== null);
  const spread = scores.length ? Math.max(...scores) - Math.min(...scores) : 0;
  const top = clinical.slice(0, 5);
  const energizers = top.filter(item => energizerNums.has(clinicalNumber(item.code)));
  const suppressors = top.filter(item => suppressorNums.has(clinicalNumber(item.code)));
  const systemLines = top.map(item => {
    const meta = clinicalVectorMeta[item.code];
    return `<strong>${meta.num}(${item.code})</strong> ${meta.system}: ${meta.vector} - ${meta.prompt}`;
  });
  const movement = vectorMovement(energizers, suppressors);
  const structure = spread >= 20
    ? "최고점과 최저점 차이가 커서 프로파일의 구조가 비교적 뚜렷합니다."
    : spread >= 15
      ? "프로파일 구조를 조심스럽게 볼 수 있으나, 척도 간 차이를 과해석하지 않도록 합니다."
      : "척도 간 높낮이 차이가 작아 구조 해석보다는 개별 상승척도와 면담자료를 우선합니다.";

  return section("벡터 어울림 분석", `
    <p>${structure}</p>
    <p>${movement}</p>
    <ul>${systemLines.map(li).join("")}</ul>
  `);
}

function renderIntegratedCodeType() {
  const clinical = getHighScales(groupCodes("clinical").filter(code => code !== "Mf"), 60).slice(0, 5);
  if (clinical.length < 3) return "";
  const topThree = clinical.slice(0, 3);
  const nums = topThree.map(item => clinicalNumber(item.code));
  const key = normalizeCodeKey(nums);
  const concept = triCodeConcepts[key] || buildGenericCodeConcept(topThree);
  return section("통합 코드타입 사례개념화", `
    <p><strong>${nums.join("-")} 코드타입: ${concept.name}</strong></p>
    <ul>
      ${li(`<strong>핵심 축(Base)</strong>: ${concept.base}`)}
      ${li(`<strong>억제/통제 시스템</strong>: ${concept.inhibition}`)}
      ${li(`<strong>방출/보상 시스템</strong>: ${concept.discharge}`)}
      ${li(`<strong>내부 순환 구조</strong>: ${concept.cycle}`)}
      ${li(`<strong>임상적 핵심 문제</strong>: ${concept.clinical}`)}
      ${li(`<strong>개입 전략</strong>: ${concept.intervention}`)}
    </ul>
    <p>코드타입은 성격의 낙인이 아니라, 반복되는 심리 작동 알고리즘에 대한 가설로 다룹니다.</p>
  `);
}

function buildGenericCodeConcept(topThree) {
  const base = topThree[0];
  const nums = topThree.map(item => clinicalNumber(item.code));
  const suppressors = topThree.filter(item => suppressorNums.has(clinicalNumber(item.code)));
  const energizers = topThree.filter(item => energizerNums.has(clinicalNumber(item.code)));
  const baseMeta = clinicalVectorMeta[base.code];
  return {
    name: `${nums.join("-")} 상승 조합`,
    base: `${baseMeta.num}(${base.code}) ${baseMeta.vector}가 가장 강한 기본 상태로 보입니다.`,
    inhibition: suppressors.length
      ? `${suppressors.map(item => clinicalNumber(item.code)).join(", ")}번 축이 걱정, 억제, 우회, 회피를 통해 고통을 붙잡을 수 있습니다.`
      : "뚜렷한 억제 축이 약해 행동과 정서가 빠르게 밖으로 드러날 수 있습니다.",
    discharge: energizers.length
      ? `${energizers.map(item => clinicalNumber(item.code)).join(", ")}번 축이 분노, 충동, 의심, 과활성 또는 사고 확산으로 방출될 수 있습니다.`
      : "방출 축이 약해 신체화, 우울, 불안, 회피처럼 안쪽으로 누적될 가능성이 큽니다.",
    cycle: "기본 고통이 억제되거나 우회되다가 한계 지점에서 방출되고, 그 결과가 다시 기본 고통을 강화하는 순환을 가정해 볼 수 있습니다.",
    clinical: "어떤 감정이 먼저 생기고, 무엇으로 막으며, 어디서 터지는지를 생활사 장면으로 확인하는 것이 핵심입니다.",
    intervention: "가장 높은 기본 축을 안정화하고, 방출 직전의 신호를 찾으며, 억제와 표현 사이의 중간 행동을 훈련합니다."
  };
}

function normalizeCodeKey(nums) {
  return [...nums].sort((a, b) => codeOrder.indexOf(a) - codeOrder.indexOf(b)).join("-");
}

function vectorMovement(energizers, suppressors) {
  if (energizers.length && suppressors.length) {
    return "행동을 밀어붙이는 힘과 억제·우회하는 힘이 함께 높습니다. 보상, 겉과 속의 분리, 참다가 터뜨리기, 충동 후 후회 같은 순환을 면담에서 확인하세요.";
  }
  if (energizers.length) {
    return "외현화·활성화 방향의 힘이 우세합니다. 충동, 분노표출, 규범 저항, 현실검증 부담이 행동으로 드러날 가능성을 우선 점검합니다.";
  }
  if (suppressors.length) {
    return "억제·내재화·우회 방향의 힘이 우세합니다. 걱정, 신체화, 죄책감, 회피, 감정 억압이 고통을 오래 붙잡을 수 있습니다.";
  }
  return "뚜렷한 벡터 우세가 보이지 않습니다. 의뢰 질문과 생활사에서 반복되는 기능 패턴을 중심으로 해석하세요.";
}

function renderDomain(groupId, title) {
  const highs = getHighScales(groupCodes(groupId), threshold());
  if (!highs.length) return "";
  return section(title, `<ul>${highs.map(item => li(`<strong>${item.code} T${item.score}</strong>: ${interpretations[item.code]}`)).join("")}</ul>`);
}

function renderPositive() {
  const messages = [];
  if (score("F") !== null && score("F") < 60 && score("VRIN") !== null && score("VRIN") < 60) messages.push(positives.lowF);
  if (between(score("K"), 45, 60)) messages.push(positives.goodK);
  if (score("Es") !== null && score("Es") >= 55) messages.push(positives.Es);
  if (score("Do") !== null && score("Do") >= 55) messages.push(positives.Do);
  if (score("Re") !== null && score("Re") >= 55) messages.push(positives.Re);
  if (score("DISC") !== null && score("DISC") <= 50) messages.push(positives.lowDISC);
  if (score("AGGR") !== null && score("AGGR") <= 50) messages.push(positives.lowAGGR);
  if (score("NEGE") !== null && score("NEGE") <= 55) messages.push(positives.lowNEGE);
  if (!messages.length) messages.push("긍정적 해석은 낮은 위험 점수만이 아니라 면담에서 확인되는 지지체계, 병식, 책임감, 치료 동기, 이전 성공 경험을 함께 기록하세요.");
  return section("긍정적 자원 해석", `<ul>${messages.map(li).join("")}</ul>`);
}

function renderInterviewPoints(validity) {
  const points = [];
  if (validity.status !== "ok") points.push("검사 태도, 문항 이해, 피로, 방어성, 과장 보고 가능성을 먼저 확인합니다.");
  if (score("D") >= 70 || score("DEP") >= 70 || score("RC2") >= 70) points.push("자살사고, 자해 위험, 절망감, 수면·식욕 변화를 직접 평가합니다.");
  if (score("Sc") >= 70 || score("RC8") >= 70 || score("PSYC") >= 70) points.push("환청, 피해사고, 사고 비약, 약물 사용, 수면 박탈 여부를 구체적으로 묻습니다.");
  if (score("Ma") >= 70 || score("RC9") >= 70) points.push("조증/경조증 삽화, 수면 감소, 지출·성·운전 등 위험행동을 확인합니다.");
  if (score("Pd") >= 70 || score("DISC") >= 70 || score("MAC-R") >= 70) points.push("물질 사용, 충동조절, 법적·직업적 문제, 안전계획 필요성을 검토합니다.");
  if (!points.length) points.push("상승척도가 낮더라도 의뢰 질문과 생활사에서 반복되는 패턴을 중심으로 면담 가설을 세웁니다.");
  return section("면담 확인 포인트", `<ul>${points.map(li).join("")}</ul>`);
}

function analyzeValidity() {
  const messages = [];
  let status = "ok";
  let label = "해석 가능";

  if (score("CNS") !== null && score("CNS") >= 30) {
    messages.push("무응답이 매우 많아 프로파일 해석이 제한됩니다. 재검사 또는 원자료 확인을 고려하세요.");
    status = "danger";
  } else if (score("CNS") !== null && score("CNS") >= 10) {
    messages.push("무응답이 있어 일부 척도 해석의 안정성이 낮아질 수 있습니다.");
    status = "warn";
  }

  const inconsistency = ["VRIN", "TRIN"].filter(code => score(code) >= 80);
  if (inconsistency.length) {
    messages.push(`${inconsistency.join(", ")} 상승으로 비일관 또는 고정반응 가능성이 큽니다. 전체 해석을 보류하거나 매우 조심스럽게 사용하세요.`);
    status = "danger";
  } else if (["VRIN", "TRIN"].some(code => score(code) >= 65)) {
    messages.push("반응 일관성이 다소 흔들릴 수 있습니다. 문항 이해, 피로, 무작위 반응 가능성을 확인하세요.");
    if (status === "ok") status = "warn";
  }

  if (score("F") >= 100 || score("Fp") >= 100) {
    messages.push("비전형 반응이 극단적으로 높아 과장 보고, 심한 급성 고통, 혼란 상태를 감별해야 합니다.");
    status = "danger";
  } else if (score("F") >= 80 || score("Fp") >= 80 || score("Fb") >= 80) {
    messages.push("비전형 반응이 높습니다. 실제 심한 고통과 증상 과장 가능성을 함께 검토하세요.");
    if (status === "ok") status = "warn";
  } else if (score("F") >= 65 || score("Fb") >= 65) {
    messages.push("고통 호소가 증가해 있으며, 현재 스트레스와 증상 강도를 면담에서 확인할 필요가 있습니다.");
  }

  if (score("L") >= 70 || score("K") >= 70 || score("S") >= 70) {
    messages.push("방어적·긍정적 자기제시가 강해 문제를 축소했을 가능성이 있습니다. 낮은 임상점수도 과소보고일 수 있습니다.");
    if (status === "ok") status = "warn";
  } else if (score("K") <= 40 && score("K") !== null) {
    messages.push("방어가 낮고 취약감을 비교적 직접 보고했을 수 있습니다. 고통의 주관적 강도가 높게 반영될 수 있습니다.");
  }

  if (score("FBS") >= 80) {
    messages.push("증상 타당도 지표가 높습니다. 신체·인지 증상 보고의 신뢰도와 보상·소송·의학적 맥락을 확인하세요.");
    if (status === "ok") status = "warn";
  }

  if (!messages.length) messages.push("입력된 타당도 척도에서는 뚜렷한 무효화 신호가 두드러지지 않습니다.");
  if (status === "danger") label = "해석 제한";
  if (status === "warn") label = "주의 해석";

  return {
    status,
    label,
    messages,
    oneLine: status === "danger"
      ? "타당도 지표상 해석 제한이 있으므로 임상척도 결론을 확정적으로 쓰지 않는 것이 안전합니다."
      : status === "warn"
        ? "타당도 지표에 주의 신호가 있어 프로파일을 가설 수준으로 해석해야 합니다."
        : "타당도 지표는 대체로 해석 가능한 범위로 보입니다."
  };
}

function updatePills() {
  document.querySelectorAll(".score-input").forEach(input => {
    const code = input.dataset.code;
    const pill = document.getElementById(`level-${cssId(code)}`);
    const value = input.value === "" ? null : Number(input.value);
    const label = levelLabel(code, value);
    pill.textContent = label.text;
    pill.className = `level-pill ${label.className}`;
  });
}

function levelLabel(code, value) {
  if (value === null || Number.isNaN(value)) return { text: "-", className: "level-normal" };
  if (code === "CNS") {
    if (value >= 30) return { text: "제한", className: "level-very-high" };
    if (value >= 10) return { text: "주의", className: "level-high" };
    return { text: "양호", className: "level-normal" };
  }
  if (value <= 39) return { text: "낮음", className: "level-low" };
  if (value >= 80) return { text: "매우높음", className: "level-very-high" };
  if (value >= threshold()) return { text: "상승", className: "level-high" };
  if (value >= 60) return { text: "경계", className: "level-border" };
  return { text: "보통", className: "level-normal" };
}

function threshold() {
  if (state.thresholdMode === "sensitive") return 60;
  if (state.thresholdMode === "conservative") return 70;
  return 65;
}

function groupCodes(groupId) {
  const group = scaleGroups.find(item => item.id === groupId);
  return group ? group.scales.map(item => item[0]) : [];
}

function allCodes() {
  return scaleGroups.flatMap(group => group.scales.map(item => item[0])).filter(code => code !== "CNS");
}

function getHighScales(codes, cut) {
  return codes
    .map(code => ({ code, score: score(code) }))
    .filter(item => item.score !== null && item.score >= cut)
    .sort((a, b) => b.score - a.score);
}

function score(code) {
  const value = state[code];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function between(value, min, max) {
  return value !== null && value >= min && value <= max;
}

function clinicalNumber(code) {
  const scale = scaleGroups.find(group => group.id === "clinical").scales.find(item => item[0] === code);
  return scale ? scale[3] : code;
}

function contextText(value) {
  const map = {
    clinical: "임상/상담",
    forensic: "법정/감정",
    selection: "선발/직무 적합성",
    medical: "의학/재활",
    research: "연구/교육"
  };
  return map[value] || "임상/상담";
}

function genderText(value) {
  const map = {
    male: "남성",
    female: "여성",
    other: "기타/직접 확인",
    unspecified: "성별 미기재"
  };
  return map[value] || "성별 미기재";
}

function genderNote() {
  if (state.gender === "unspecified") {
    return "성별이 미기재되어 있습니다. 입력한 T점수가 적절한 공식 규준으로 산출되었는지 확인하세요.";
  }
  if (state.gender === "other") {
    return "성별·성정체성 관련 정보는 내담자가 동의한 방식으로 기록하고, T점수 산출에 사용된 공식 규준과 해석 맥락을 별도로 확인하세요.";
  }
  return "입력한 T점수는 성별·연령 등 공식 규준이 반영된 채점 결과라는 전제에서 해석합니다.";
}

function section(title, body) {
  return `<section class="report-section"><h3>${title}</h3>${body}</section>`;
}

function li(text) {
  return `<li>${text}</li>`;
}

function setBadge(text, status) {
  const badge = document.getElementById("validityBadge");
  badge.textContent = text;
  badge.className = `badge ${status}`;
}

function cssId(code) {
  return code.replace(/[^a-z0-9]/gi, "-");
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

init();
