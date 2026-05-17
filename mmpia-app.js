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
      ["F1", "전반부 비전형"],
      ["F2", "후반부 비전형"],
      ["L", "순진한 방어"],
      ["K", "방어/자기통제"]
    ]
  },
  {
    id: "clinical",
    title: "임상척도",
    help: "MMPI-A 임상척도 T점수를 입력하세요.",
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
    help: "청소년의 현재 호소, 학교·가족·또래 적응을 구체화합니다.",
    scales: [
      ["A-anx", "불안"], ["A-obs", "강박성"], ["A-dep", "우울"], ["A-hea", "건강염려"], ["A-aln", "소외감"],
      ["A-biz", "기이한 사고"], ["A-ang", "분노"], ["A-cyn", "냉소성"], ["A-con", "품행문제"], ["A-lse", "낮은 자존감"],
      ["A-las", "낮은 포부"], ["A-sod", "사회불편감"], ["A-fam", "가족문제"], ["A-sch", "학교문제"], ["A-trt", "치료저항"]
    ]
  },
  {
    id: "rc",
    title: "재구성/RC 척도",
    help: "MMPI-A-RF 등에서 RC 계열 점수가 제공될 때만 선택적으로 입력하세요.",
    scales: [
      ["RCd", "의기소침/전반 고통"], ["RC1", "신체 호소"], ["RC2", "낮은 긍정정서"], ["RC3", "냉소성"],
      ["RC4", "반사회적 행동"], ["RC6", "피해사고"], ["RC7", "역기능적 부정정서"], ["RC8", "기이 경험"], ["RC9", "경조증적 활성화"]
    ]
  },
  {
    id: "supplementary",
    title: "보충척도",
    help: "사용 가능한 MMPI-A 보충척도만 입력해도 됩니다.",
    scales: [
      ["A", "불안"], ["R", "억압"], ["MAC-R", "중독 취약성"], ["ACK", "알코올/약물 문제 인정"], ["PRO", "알코올/약물 문제 가능성"],
      ["IMM", "미성숙"], ["AAS", "중독 인정"], ["APS", "중독 가능성"], ["PK", "외상후 스트레스"], ["Ho", "적대감"],
      ["Re", "사회적 책임감"], ["Mt", "청소년/학생 부적응"], ["Es", "자아강도"]
    ]
  },
  {
    id: "psy5",
    title: "성격병리 5요인 PSY-5",
    help: "성격적 취약성과 정서·행동 조절 양상을 봅니다.",
    scales: [
      ["AGGR", "공격성"], ["PSYC", "정신증성"], ["DISC", "통제결여"], ["NEGE", "부정정서성/신경증성"], ["INTR", "내향성/낮은 긍정정서"]
    ]
  }
];

const interpretations = {
  Hs: "신체 증상, 피로, 두통·복통 같은 호소가 정서적 스트레스와 결합되어 나타날 수 있습니다.",
  D: "우울감, 흥미 저하, 죄책감, 무가치감이 두드러질 수 있어 자살사고와 자해 위험 평가가 필요합니다.",
  Hy: "불편한 감정을 직접 말하기보다 신체 증상, 회피, 부인으로 처리할 가능성이 있습니다.",
  Pd: "가정·학교 규칙과의 갈등, 반항, 거짓말, 무단결석, 또래 영향에 취약할 수 있습니다.",
  Mf: "흥미, 자기표현, 성역할·정체성 탐색 양상을 반영할 수 있으며 병리로 단독 해석하지 않습니다.",
  Pa: "또래나 성인에게 상처받는다고 느끼거나, 의심과 방어가 높아 관계 갈등이 커질 수 있습니다.",
  Pt: "걱정, 긴장, 반복 사고, 완벽주의, 시험·수행 불안이 두드러질 수 있습니다.",
  Sc: "소외감, 혼란감, 기이한 경험 보고가 있을 수 있어 수면, 약물, 현실검증을 함께 확인합니다.",
  Ma: "과활동성, 충동성, 수면 감소, 위험 행동, 정서 고양을 평가해야 합니다.",
  Si: "또래 관계에서 위축, 불편감, 자기노출 회피, 고립이 나타날 수 있습니다.",
  "A-anx": "예기불안, 긴장, 걱정이 높아 학교·또래 장면에서 회피가 증가할 수 있습니다.",
  "A-obs": "반복 사고, 확인, 완벽주의 때문에 과제 수행과 결정이 지연될 수 있습니다.",
  "A-dep": "우울 정서, 절망, 자기비난이 높아 안전 평가와 지지체계 확인이 중요합니다.",
  "A-hea": "건강 걱정과 신체 감각에 대한 민감성이 높을 수 있습니다.",
  "A-aln": "가족·또래로부터 이해받지 못한다는 소외감과 고립감이 클 수 있습니다.",
  "A-biz": "비전형적 사고나 지각 경험을 보고할 수 있어 현실검증과 스트레스 수준을 확인합니다.",
  "A-ang": "분노, 짜증, 폭발적 반응이 나타날 수 있어 갈등 상황의 촉발 요인을 봅니다.",
  "A-cyn": "성인과 또래에 대한 불신, 냉소적 태도가 협력관계를 어렵게 할 수 있습니다.",
  "A-con": "품행문제, 규칙 위반, 위험추구, 또래 압력에 대한 취약성을 평가합니다.",
  "A-lse": "자존감 저하와 자기비난이 높아 피드백을 쉽게 위협으로 느낄 수 있습니다.",
  "A-las": "낮은 성취 기대, 무기력, 장래 계획의 빈약함을 시사할 수 있습니다.",
  "A-sod": "사회적 어색함, 발표·모임 회피, 또래 접근의 어려움이 있을 수 있습니다.",
  "A-fam": "가족 갈등, 낮은 정서적 지지, 양육자와의 의사소통 문제를 시사합니다.",
  "A-sch": "학교 적응, 출결, 과제 수행, 교사·또래 관계에서 어려움이 있을 수 있습니다.",
  "A-trt": "상담에 대한 불신, 변화 가능성에 대한 낮은 기대, 성인 도움에 대한 저항을 다뤄야 합니다.",
  RCd: "전반적 고통과 의기소침이 넓게 깔려 있어 다른 상승척도 해석의 배경이 됩니다.",
  RC1: "신체 증상 호소와 건강 염려가 핵심 차원으로 나타날 수 있습니다.",
  RC2: "즐거움과 긍정정서의 결핍이 두드러져 우울의 무쾌감 차원을 시사합니다.",
  RC3: "대인 불신과 냉소성이 높아 성인과 또래의 도움을 거부할 수 있습니다.",
  RC4: "규칙 위반, 충동성, 행동화 문제를 생활사로 확인합니다.",
  RC6: "피해감과 의심이 강할 수 있어 실제 괴롭힘, 가족갈등, 망상 수준을 구분합니다.",
  RC7: "걱정, 죄책감, 과민성 등 부정정서 조절의 어려움을 시사합니다.",
  RC8: "비전형적 사고와 지각 경험이 있을 수 있어 정신증적 증상 평가가 필요합니다.",
  RC9: "과활성, 과대감, 위험 감수, 수면 변화가 동반되는지 확인합니다.",
  A: "전반적 불안과 긴장이 높습니다.",
  R: "감정을 억제하거나 문제를 축소해 보고할 가능성이 있습니다.",
  "MAC-R": "자극추구, 물질 사용 취약성, 위험 또래 환경을 선별적으로 확인합니다.",
  ACK: "알코올·약물 사용 문제를 어느 정도 인정할 가능성이 있습니다.",
  PRO: "알코올·약물 문제 가능성과 위험 환경 노출을 시사합니다.",
  IMM: "정서적 미성숙, 의존성, 책임 회피, 즉각적 만족 추구가 나타날 수 있습니다.",
  AAS: "물질 사용 문제를 인정하는 정도가 높을 수 있습니다.",
  APS: "중독 취약성과 위험 상황 노출 가능성을 시사합니다.",
  PK: "외상 관련 침습, 회피, 과각성 가능성을 점검합니다.",
  Ho: "적대감, 분노, 타인의 의도에 대한 부정적 기대가 높을 수 있습니다.",
  Re: "사회적 책임감과 규칙 준수 태도를 반영합니다.",
  Mt: "학업·학교생활·또래 관계 적응 스트레스를 시사합니다.",
  Es: "낮을수록 스트레스 대처 자원과 회복탄력성의 취약성을 시사합니다.",
  AGGR: "공격적·지배적 반응, 위협적 대인양식, 권력 갈등이 높을 수 있습니다.",
  PSYC: "비전형적 사고, 지각 경험, 현실검증 부담을 시사합니다.",
  DISC: "충동조절, 계획성, 규칙 준수의 어려움을 시사합니다.",
  NEGE: "걱정, 취약감, 정서 반응성이 높을 수 있습니다.",
  INTR: "사회적 철수, 낮은 즐거움, 정서적 거리감이 나타날 수 있습니다."
};

const positives = {
  lowF: "과장된 증상 보고가 두드러지지 않아 현재 보고가 비교적 안정적으로 보입니다.",
  goodK: "자기통제와 체면 유지 욕구가 있어 구조화된 목표를 따라갈 자원이 있습니다.",
  Es: "자아강도가 양호해 스트레스 상황에서도 회복 자원을 활용할 가능성이 있습니다.",
  Re: "책임감과 규칙 의식은 학교·가정 개입의 보호요인이 될 수 있습니다.",
  lowDISC: "충동조절 자원이 비교적 유지되어 행동계약과 문제해결 훈련을 적용하기 좋습니다.",
  lowAGGR: "공격적 대응보다 조율과 협상을 선택할 여지가 있습니다.",
  family: "가족문제 척도가 높지 않다면 보호자 협력이 치료 동맹의 중요한 자원이 될 수 있습니다.",
  school: "학교문제 척도가 높지 않다면 학업 루틴과 교사 지지를 회복 기반으로 활용할 수 있습니다."
};

const pairCodes = {
  "1-2": "신체화와 내재화가 같은 방향으로 결합됩니다. 피로, 복통·두통, 등교 회피가 우울·무기력과 함께 나타나는지 확인합니다.",
  "1-3": "신체화와 정서 부인이 결합됩니다. 가족·학교 갈등을 직접 말하기보다 몸의 불편감으로 우회해 표현할 수 있습니다.",
  "1-4": "반항심과 분노가 신체 증상으로 우회될 수 있습니다. 잦은 불평, 짜증, 요구성이 가까운 관계에서 강해지는지 봅니다.",
  "1-6": "신체화와 피해적 해석이 결합됩니다. 몸의 고통을 타인의 부당한 대우나 괴롭힘과 연결하는지 확인합니다.",
  "1-7": "신체 감각 민감성과 재앙화가 결합됩니다. 작은 신체 변화가 큰 위험처럼 느껴져 공황, 보건실 이용, 등교 회피로 이어질 수 있습니다.",
  "1-8": "신체 증상에 몰두하면서 혼란을 붙잡으려는 양상입니다. 기이한 신체감각, 이인감, 집중 곤란을 면담에서 확인합니다.",
  "1-9": "신체적 취약감과 과활동 보상이 함께 나타납니다. 높은 목표나 과활동 뒤 좌절 시 신체 증상이 급격히 커질 수 있습니다.",
  "2-3": "내적 고통과 정서 억압이 같은 방향으로 움직입니다. 겉으로는 괜찮아 보여도 우울, 체념, 낮은 효율감이 누적될 수 있습니다.",
  "2-4": "자기비난과 타인비난이 교차합니다. 우울·원망·분노가 함께 나타나며, 자해, 가출, 물질 사용, 관계 갈등을 함께 평가합니다.",
  "2-6": "정서적 고통을 자기 탓과 타인 탓으로 동시에 해석합니다. 억울감, 피해감, 분노가 우울과 결합되어 보복적 사고나 관계 단절로 이어질 수 있습니다.",
  "2-7": "우울과 불안/반추가 결합된 고통 축입니다. 자살사고, 학업 압박, 완벽주의, 수면 문제, 번아웃을 확인합니다.",
  "2-8": "깊은 우울과 자아응집력 저하가 결합됩니다. 절망감, 혼란, 소외감, 현실검증 부담이 커질 수 있어 안전계획을 우선합니다.",
  "2-9": "우울과 활성화가 번갈아 나타날 수 있습니다. 무가치감이 과활동·과대감으로 보상되거나 기분 기복이 두드러질 수 있습니다.",
  "3-4": "인정받고 싶은 태도와 규칙·권위에 대한 반항이 충돌합니다. 평소 순응적이다가 가까운 관계에서 분노가 간접적·폭발적으로 나타날 수 있습니다.",
  "3-6": "착하고 반듯해 보이려는 태도 아래 의심과 적대감이 쌓입니다. 비난 민감성, 정당화, 책임 전가가 나타날 수 있습니다.",
  "3-7": "정서 부인과 걱정·반추가 결합됩니다. 불안을 인정하기보다 신체 증상과 통제로 처리하고 평가 상황에서 위협을 크게 느낄 수 있습니다.",
  "3-8": "흐트러지지 않으려는 방어와 자아통합 약화가 충돌합니다. 강한 스트레스에서 해리, 기이한 행동, 기억 공백, 신체화가 동반될 수 있습니다.",
  "3-9": "정서 억압과 활성화 에너지가 결합됩니다. 요구성, 극적 표현, 급성 신체증상, 감정 폭발이 나타날 수 있습니다.",
  "4-6": "규범 저항과 적대적 해석이 서로 강화됩니다. 권위 갈등, 비난 민감성, 책임 전가, 또래 갈등을 확인합니다.",
  "4-7": "행동화와 죄책감·반추가 순환합니다. 충동적 행동 이후 후회와 자기비난이 오지만 재발 예방으로 이어지지 못할 수 있습니다.",
  "4-8": "규범 저항과 자아응집력 저하가 결합됩니다. 거칠고 예측하기 어려운 행동, 외로움, 혼란스러운 판단을 함께 봅니다.",
  "4-9": "충동성, 위험추구, 규칙 위반이 강하게 증폭됩니다. 또래집단, 물질 사용, 폭력·비행, 온라인 위험 행동을 점검합니다.",
  "4-0": "직선적 행동성과 사회적 회피가 충돌합니다. 학교에서는 눈치를 보지만 집이나 가까운 관계에서 폭언·무시가 표출될 수 있습니다.",
  "0-4": "직선적 행동성과 사회적 회피가 충돌합니다. 학교에서는 눈치를 보지만 집이나 가까운 관계에서 폭언·무시가 표출될 수 있습니다.",
  "6-7": "의심과 적대감이 걱정·주지화로 억제됩니다. 원한, 완고함, 간접적 분노, 반복적 피해 사고를 확인합니다.",
  "6-8": "의심, 피해감, 기이한 경험이 결합됩니다. 실제 괴롭힘과 관계망상·피해사고·환각 가능성을 구분합니다.",
  "6-9": "피해적 해석을 활성화 에너지가 강화합니다. 자신이 특별하거나 억울하게 공격받는다는 식의 과대·피해 혼합 사고를 확인합니다.",
  "6-0": "적대감과 회피가 결합됩니다. 비난과 거절에 취약하고, 말수가 줄거나 거리를 두며, 분노를 오래 축적할 수 있습니다.",
  "0-6": "적대감과 회피가 결합됩니다. 비난과 거절에 취약하고, 말수가 줄거나 거리를 두며, 분노를 오래 축적할 수 있습니다.",
  "7-8": "조이려는 강박적 방어와 확산적 사고가 충돌합니다. 불안·반추가 사고 혼란으로 넘어가는지, 강박과 정신증적 해체의 경계를 봅니다.",
  "7-9": "조심성과 대담함, 억제와 활성화가 함께 높습니다. 좌불안석, 말의 압박, 충동과 자기비난의 왕복, 실패 두려움을 확인합니다.",
  "8-9": "과활성, 사고 비약, 비전형 경험이 강하게 결합됩니다. 정신증적 증상, 조증/경조증, 충동적 행동, 현실검증 저하를 우선 평가합니다.",
  "0-2": "사회적 철수와 우울이 결합된 양상입니다. 고립, 또래 단절, 온라인 활동 패턴을 확인합니다.",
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
  document.getElementById("scaleForms").innerHTML = scaleGroups.map(group => `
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
  return `
    <div class="scale-row">
      <div class="scale-name">
        <span class="scale-code">${code}</span>
        <span class="scale-desc">${desc}</span>
      </div>
      <input class="score-input" type="number" inputmode="numeric" min="0" max="${type === "raw" ? 80 : 120}" data-code="${code}" placeholder="${type === "raw" ? "원점수" : "T"}">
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
  localStorage.setItem("mmpia-assistant", JSON.stringify(state));
}

function loadSaved() {
  const saved = localStorage.getItem("mmpia-assistant");
  if (!saved) return;
  Object.assign(state, JSON.parse(saved));
  document.querySelectorAll(".score-input").forEach(input => {
    input.value = state[input.dataset.code] ?? "";
  });
  document.getElementById("clientName").value = state.clientName ?? "";
  document.getElementById("gender").value = state.gender ?? "unspecified";
  document.getElementById("context").value = state.context ?? "clinical";
  document.getElementById("referral").value = state.referral ?? "";
  document.getElementById("thresholdMode").value = state.thresholdMode ?? "standard";
}

function fillSample() {
  const sample = {
    clientName: "예시 청소년 사례",
    gender: "female",
    context: "school",
    referral: "우울, 자해 위험, 학교 부적응",
    thresholdMode: "standard",
    CNS: 1, VRIN: 52, TRIN: 55, F: 72, F1: 69, F2: 74, L: 43, K: 41,
    Hs: 61, D: 78, Hy: 58, Pd: 66, Mf: 50, Pa: 63, Pt: 74, Sc: 68, Ma: 47, Si: 72,
    "A-anx": 73, "A-dep": 80, "A-aln": 75, "A-ang": 66, "A-lse": 76, "A-fam": 70, "A-sch": 74, "A-trt": 67,
    RCd: 77, RC2: 73, RC7: 75, RC4: 64,
    A: 72, IMM: 62, Re: 53, Es: 43, PK: 61,
    AGGR: 49, PSYC: 61, DISC: 58, NEGE: 76, INTR: 71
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
  localStorage.removeItem("mmpia-assistant");
  updateReport();
}

function updateReport() {
  collectState();
  updatePills();
  const entered = Object.entries(state).filter(([key, value]) => typeof value === "number" && !Number.isNaN(value));
  const report = document.getElementById("report");
  if (!entered.length) {
    report.innerHTML = `<p class="empty-state">왼쪽에 T점수를 입력하면 청소년 해석 리포트가 자동 생성됩니다.</p>`;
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
    renderDomain("rc", "재구성/RC 척도 해석"),
    renderDomain("supplementary", "보충척도 해석"),
    renderDomain("psy5", "성격병리 5요인 해석"),
    renderPositive(),
    renderInterviewPoints(validity)
  ].filter(Boolean).join("");
}

function renderSummary(validity) {
  const top = getHighScales(allCodes(), threshold()).slice(0, 8);
  return section("사례 개요", `
    <p><strong>${escapeHtml(state.clientName || "이름 미입력")}</strong> · ${genderText(state.gender)} · ${contextText(state.context)} · ${new Date().toLocaleDateString("ko-KR")}</p>
    <p>의뢰 질문: ${escapeHtml(state.referral || "의뢰 질문 미입력")}</p>
    <div class="score-list">${top.map(item => `<span class="score-chip">${item.code} ${item.score}</span>`).join("") || "<span class='score-chip'>상승 척도 없음</span>"}</div>
    <p>${validity.oneLine}</p>
    <p>${genderNote()}</p>
    <p>청소년 해석은 증상 자체뿐 아니라 발달 단계, 또래관계, 학교 기능, 가족 지지, 보호자 보고와의 일치 여부를 함께 봐야 합니다.</p>
  `);
}

function renderValidity(validity) {
  return section("타당도 해석", `<ul>${validity.messages.map(li).join("")}</ul>`);
}

function renderClinical() {
  const highs = getHighScales(groupCodes("clinical"), threshold());
  if (!highs.length) return section("임상척도 해석", "<p>현재 기준에서 뚜렷하게 상승한 임상척도는 없습니다. 낮은 점수라도 보호자·교사 보고와 의뢰 질문을 함께 검토하세요.</p>");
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
    <p>청소년 코드타입은 일시적 위기, 발달적 반항, 실제 환경 스트레스, 가족·학교 맥락을 분리해서 해석해야 합니다.</p>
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
      : "척도 간 높낮이 차이가 작아 구조 해석보다는 개별 상승척도와 보호자·교사 보고를 우선합니다.";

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
    clinical: "어떤 감정이 먼저 생기고, 무엇으로 막으며, 어디서 터지는지를 가족·학교·또래 장면에서 확인하는 것이 핵심입니다.",
    intervention: "가장 높은 기본 축을 안정화하고, 방출 직전의 신호를 찾으며, 억제와 표현 사이의 중간 행동을 훈련합니다."
  };
}

function normalizeCodeKey(nums) {
  return [...nums].sort((a, b) => codeOrder.indexOf(a) - codeOrder.indexOf(b)).join("-");
}

function vectorMovement(energizers, suppressors) {
  if (energizers.length && suppressors.length) {
    return "행동을 밀어붙이는 힘과 억제·우회하는 힘이 함께 높습니다. 학교와 가정에서 보이는 모습이 다른지, 참다가 터뜨리기, 충동 후 후회, 위험행동 후 불안이 반복되는지 확인하세요.";
  }
  if (energizers.length) {
    return "외현화·활성화 방향의 힘이 우세합니다. 충동, 분노표출, 규칙 위반, 또래 영향, 현실검증 부담이 행동으로 드러날 가능성을 우선 점검합니다.";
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
  if (score("Re") !== null && score("Re") >= 55) messages.push(positives.Re);
  if (score("DISC") !== null && score("DISC") <= 50) messages.push(positives.lowDISC);
  if (score("AGGR") !== null && score("AGGR") <= 50) messages.push(positives.lowAGGR);
  if (score("A-fam") !== null && score("A-fam") < 60) messages.push(positives.family);
  if (score("A-sch") !== null && score("A-sch") < 60) messages.push(positives.school);
  if (!messages.length) messages.push("긍정적 해석은 점수만으로 끝내지 말고, 보호자 지지, 교사와의 관계, 친구 자원, 흥미 활동, 이전 성공 경험, 상담 동기를 함께 기록하세요.");
  return section("긍정적 자원 해석", `<ul>${messages.map(li).join("")}</ul>`);
}

function renderInterviewPoints(validity) {
  const points = [];
  if (validity.status !== "ok") points.push("검사 태도, 문항 이해, 피로, 방어성, 과장 보고 가능성을 먼저 확인합니다.");
  if (score("D") >= 70 || score("A-dep") >= 70 || score("RC2") >= 70) points.push("자살사고, 자해, 자살계획, 보호요인, 수면·식욕 변화, 최근 상실 경험을 직접 평가합니다.");
  if (score("A-sch") >= 65 || score("Mt") >= 65) points.push("출결, 성적 변화, 교우관계, 괴롭힘, 학습장애·ADHD 가능성, 교사 지지를 확인합니다.");
  if (score("A-fam") >= 65) points.push("양육자 갈등, 정서적 방임, 폭력·학대 가능성, 가족 내 의사소통과 보호자 협력 가능성을 봅니다.");
  if (score("Pd") >= 70 || score("A-con") >= 70 || score("DISC") >= 70) points.push("가출, 무단결석, 폭력, 절도, 위험 성행동, 물질 사용, 온라인 위험 행동을 점검합니다.");
  if (score("Sc") >= 70 || score("A-biz") >= 70 || score("PSYC") >= 70) points.push("환청, 피해사고, 해리, 약물 사용, 수면 박탈, 실제 괴롭힘 여부를 구체적으로 묻습니다.");
  if (score("Ma") >= 70 || score("RC9") >= 70) points.push("수면 감소, 과대감, 과소비, 위험 행동, 양극성 스펙트럼 가족력을 확인합니다.");
  if (!points.length) points.push("상승척도가 낮더라도 보호자·교사 보고와 생활사에서 반복되는 패턴을 중심으로 면담 가설을 세웁니다.");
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

  const inconsistent = ["VRIN", "TRIN"].filter(code => score(code) >= 80);
  if (inconsistent.length) {
    messages.push(`${inconsistent.join(", ")} 상승으로 비일관 또는 고정반응 가능성이 큽니다. 문항 이해, 반항적 응답, 피로를 확인하세요.`);
    status = "danger";
  } else if (["VRIN", "TRIN"].some(code => score(code) >= 65)) {
    messages.push("반응 일관성이 다소 흔들릴 수 있습니다. 검사 태도와 읽기 이해도를 확인하세요.");
    if (status === "ok") status = "warn";
  }

  if (score("F") >= 100 || score("F1") >= 100 || score("F2") >= 100) {
    messages.push("비전형 반응이 극단적으로 높아 심한 급성 고통, 과장 보고, 무작위 반응을 감별해야 합니다.");
    status = "danger";
  } else if (score("F") >= 80 || score("F1") >= 80 || score("F2") >= 80) {
    messages.push("비전형 반응이 높습니다. 실제 위기 상태와 과장·도움 요청 신호를 함께 검토하세요.");
    if (status === "ok") status = "warn";
  } else if (score("F") >= 65 || score("F1") >= 65 || score("F2") >= 65) {
    messages.push("고통 호소가 증가해 있으며, 최근 위기와 스트레스 사건을 면담에서 확인하세요.");
  }

  if (score("L") >= 70 || score("K") >= 70) {
    messages.push("방어적 자기제시가 강해 문제를 축소했을 가능성이 있습니다. 보호자·교사 보고와 비교하세요.");
    if (status === "ok") status = "warn";
  } else if (score("K") !== null && score("K") <= 40) {
    messages.push("방어가 낮고 취약감을 비교적 직접 보고했을 수 있습니다. 주관적 고통이 강하게 반영될 수 있습니다.");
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
    school: "학교/학업",
    family: "가족상담",
    forensic: "법정/보호관찰",
    medical: "의학/재활"
  };
  return map[value] || "임상/상담";
}

function genderText(value) {
  const map = {
    male: "남학생/남성",
    female: "여학생/여성",
    other: "기타/직접 확인",
    unspecified: "성별 미기재"
  };
  return map[value] || "성별 미기재";
}

function genderNote() {
  if (state.gender === "unspecified") {
    return "성별이 미기재되어 있습니다. 입력한 T점수가 적절한 공식 청소년 규준으로 산출되었는지 확인하세요.";
  }
  if (state.gender === "other") {
    return "성별·성정체성 정보는 청소년의 안전과 동의를 고려해 기록하고, T점수 산출에 사용된 공식 규준과 해석 맥락을 별도로 확인하세요.";
  }
  return "입력한 T점수는 성별·연령 등 공식 청소년 규준이 반영된 채점 결과라는 전제에서 해석합니다.";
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
