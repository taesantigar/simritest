const dimensions = [
  {
    id: "temperament",
    title: "기질 차원",
    scales: [
      ["NS", "자극추구", "Novelty Seeking"],
      ["HA", "위험회피", "Harm Avoidance"],
      ["RD", "사회적 민감성/보상의존", "Reward Dependence"],
      ["P", "인내력", "Persistence"]
    ]
  },
  {
    id: "character",
    title: "성격 차원",
    scales: [
      ["SD", "자율성/자기주도성", "Self-Directedness"],
      ["C", "연대감/협동성(CO)", "Cooperativeness"],
      ["ST", "자기초월", "Self-Transcendence"]
    ]
  },
  {
    id: "subscales",
    title: "소척도 선택 입력",
    scales: [
      ["NS1", "탐색적 흥분"], ["NS2", "충동성"], ["NS3", "무절제"], ["NS4", "자유분방"],
      ["HA1", "예기불안"], ["HA2", "불확실성 공포"], ["HA3", "낯선 사람 수줍음"], ["HA4", "쉽게 지침"],
      ["RD1", "감상성"], ["RD3", "애착"], ["RD4", "의존성"],
      ["SD1", "책임감"], ["SD2", "목적의식"], ["SD3", "유능감"], ["SD4", "자기수용"], ["SD5", "일치된 습관"],
      ["C1", "사회적 수용"], ["C2", "공감"], ["C3", "이타성"], ["C4", "관용"], ["C5", "순수한 양심"],
      ["ST1", "자기망각"], ["ST2", "동일시"], ["ST3", "영성 수용"]
    ]
  }
];

const interpretation = {
  NS: {
    high: "새로운 자극, 변화, 가능성에 민감합니다. 빠르게 시작하고 탐색하는 힘이 있지만, 충동적 선택, 지루함 회피, 끝맺음의 어려움이 나타날 수 있습니다.",
    mid: "새로운 자극과 안정 사이의 균형이 비교적 유지됩니다. 상황에 따라 탐색성과 신중성을 조절할 수 있습니다.",
    low: "익숙함과 안정성을 선호하고, 즉흥적 변화보다 예측 가능한 방식을 편안해합니다. 장점은 신중함이지만, 변화 기회를 놓치거나 활력이 낮아 보일 수 있습니다."
  },
  HA: {
    high: "위험, 실패, 비난, 불확실성에 민감합니다. 조심성과 준비성이 강하지만, 걱정, 회피, 긴장, 피로가 쉽게 누적될 수 있습니다.",
    mid: "위험을 인식하되 지나치게 압도되지 않는 편입니다. 현실적 주의와 시도 사이의 균형을 기대할 수 있습니다.",
    low: "낙관적이고 담대하며 위험에 덜 위축됩니다. 장점은 용기와 추진력이지만, 위험 평가가 부족하거나 무모해질 수 있습니다."
  },
  RD: {
    high: "정서적 교류, 인정, 애착, 친밀감에 민감합니다. 따뜻하고 관계 지향적이지만, 거절 민감성, 의존, 타인의 기대에 맞추려는 부담이 커질 수 있습니다.",
    mid: "관계적 따뜻함과 독립성이 균형을 이룹니다. 친밀감을 추구하되 지나치게 의존하지 않을 가능성이 있습니다.",
    low: "정서적 독립성이 강하고 타인의 반응에 덜 흔들립니다. 장점은 자율성과 냉정함이지만, 차갑거나 거리감 있게 보일 수 있습니다."
  },
  P: {
    high: "어려움이 있어도 오래 버티고 목표를 지속하는 힘이 큽니다. 성취와 책임에 강하지만, 과로, 완고함, 포기하지 못함이 문제가 될 수 있습니다.",
    mid: "필요한 만큼 노력하되 상황에 따라 조절할 수 있습니다. 지속성과 유연성이 비교적 균형을 이룹니다.",
    low: "성과가 빨리 보이지 않으면 쉽게 지치거나 방향을 바꿀 수 있습니다. 유연성은 장점이지만, 장기 목표 유지와 반복 훈련이 어려울 수 있습니다."
  },
  SD: {
    high: "자기목표, 책임감, 선택의 주체성이 잘 형성되어 있습니다. 어려움 속에서도 자신을 조직하고 삶의 방향을 세울 가능성이 높습니다.",
    mid: "자기조절과 목표 설정이 대체로 가능하지만, 스트레스가 커지면 흔들릴 수 있습니다.",
    low: "자기비난, 무력감, 책임 회피, 목표 혼란이 나타날 수 있습니다. 치료에서는 자기이해보다 먼저 작은 선택과 실행 경험을 회복하는 것이 중요합니다."
  },
  C: {
    high: "타인의 입장 이해, 협력, 배려, 사회적 책임감이 강합니다. 관계를 회복하고 공동 목표를 세우는 데 자원이 됩니다.",
    mid: "자기주장과 협력 사이의 균형이 비교적 유지됩니다.",
    low: "타인의 욕구를 고려하는 데 어려움이 있거나, 비판적·경쟁적·방어적으로 보일 수 있습니다. 관계 갈등 패턴을 구체적으로 다루는 것이 필요합니다."
  },
  ST: {
    high: "의미, 가치, 직관, 영성, 몰입 경험에 열려 있습니다. 삶의 의미를 찾는 힘이 있지만, 현실 검증이 약할 때 공상성이나 경계 흐림이 커질 수 있습니다.",
    mid: "현실적 판단과 의미 추구가 균형을 이룹니다.",
    low: "현실적이고 실용적인 관점이 강합니다. 장점은 구체성과 검증 가능성이지만, 의미감·상상력·초월적 관점이 제한될 수 있습니다."
  }
};

const temperamentTypes = {
  HHHH: {
    no: 1,
    name: "열정적 완벽주의자형",
    summary: "욕구 많고 예민하며 책임감이 강합니다. 열심히 하지만 쉽게 지칠 수 있습니다.",
    inner: "하고 싶은 것도 많고, 잘하고 싶고, 인정받고 싶은데 실패는 두려운 구조입니다.",
    strengths: "성실함, 열정, 책임감, 공감능력, 관계적 민감성이 강점입니다.",
    risks: "번아웃, 강박적 긴장, 자기비판, 인정 욕구로 인한 과부하를 주의합니다.",
    counseling: "기준을 낮추기보다 우선순위를 정하고, 휴식과 실패 허용을 계획 안에 넣는 작업이 필요합니다."
  },
  HHHL: {
    no: 2,
    name: "감정기복 탐색형",
    summary: "하고 싶은 것은 많지만 불안정하고, 감정과 관계 분위기에 따라 움직이기 쉽습니다.",
    inner: "의욕은 빠르게 올라오지만 불안과 감정 반응이 지속성을 흔들 수 있습니다.",
    strengths: "호기심, 표현력, 관계 민감성, 새로운 경험에 대한 개방성이 강점입니다.",
    risks: "시작은 빠르나 포기가 빠르고, 감정기복과 관계 영향으로 방향이 자주 바뀔 수 있습니다.",
    counseling: "작은 목표, 짧은 실행 주기, 감정이 올라올 때 결정을 미루는 규칙이 도움이 됩니다."
  },
  HHLH: {
    no: 3,
    name: "독립적 긴장형",
    summary: "욕심과 추진 욕구는 크지만 경계심이 많고 혼자 해결하려는 경향이 있습니다.",
    inner: "하고 싶은 것은 많지만 타인을 쉽게 믿지 못해 스스로 버티는 구조입니다.",
    strengths: "독립성, 집중력, 자기기준, 문제 해결력, 끈기가 강점입니다.",
    risks: "완벽주의, 긴장, 고립, 도움 요청의 어려움이 커질 수 있습니다.",
    counseling: "혼자 버티는 방식을 존중하되, 도움 요청을 약함이 아니라 전략으로 재정의합니다."
  },
  HHLL: {
    no: 4,
    name: "불안한 충동형",
    summary: "하고 싶지만 불안해서 흔들리고, 충동과 회피가 반복될 수 있습니다.",
    inner: "접근 욕구와 위험 감지가 동시에 커서 마음의 방향이 자주 바뀝니다.",
    strengths: "민감성, 빠른 반응, 변화 욕구, 상황 감지가 강점으로 쓰일 수 있습니다.",
    risks: "자기통제 어려움, 후회 반복, 충동적 선택, 불안 회피를 주의합니다.",
    counseling: "충동을 없애기보다 행동 전 멈춤 신호, 불안 조절, 선택 후 결과 점검 루틴을 만듭니다."
  },
  HLHH: {
    no: 5,
    name: "사교적 성취형",
    summary: "외향적이고 적극적이며 관계성과 목표지향성이 함께 좋습니다.",
    inner: "새로운 기회를 즐기고 사람들과 연결되며 목표를 꾸준히 밀고 갈 수 있습니다.",
    strengths: "리더십, 친화력, 추진력, 책임감, 회복탄력성이 강점입니다.",
    risks: "과도한 일정, 인정 욕구, 성취 압박, 무리한 확장을 주의합니다.",
    counseling: "강점을 유지하되 에너지 관리, 위임, 장기 목표의 의미 점검을 병행합니다."
  },
  HLHL: {
    no: 6,
    name: "자유로운 활동형",
    summary: "밝고 활발하며 즉흥적이고 즐거움과 관계 자극을 추구합니다.",
    inner: "재미와 사람, 새로움이 동기를 빠르게 올리지만 반복 과제에는 쉽게 지칠 수 있습니다.",
    strengths: "낙천성, 친화력, 분위기 전환, 적응력, 표현력이 강점입니다.",
    risks: "계획성 부족, 마무리 약화, 책임 지연, 즉흥 소비나 선택을 주의합니다.",
    counseling: "재미 요소를 과제 안에 넣고, 짧은 마감과 외부 피드백을 활용합니다."
  },
  HLLH: {
    no: 7,
    name: "도전적 추진형",
    summary: "독립적이고 주도적이며 성과지향적인 리더형 기질입니다.",
    inner: "위험에 덜 위축되고 타인 인정에 덜 의존하며 목표를 향해 밀고 갑니다.",
    strengths: "추진력, 경쟁력, 결단력, 독립성, 위기 돌파력이 강점입니다.",
    risks: "타인의 감정 간과, 과도한 통제, 성급함, 관계 마찰을 주의합니다.",
    counseling: "성과 목표와 함께 관계 피드백, 속도 조절, 영향 평가를 훈련합니다."
  },
  HLLL: {
    no: 8,
    name: "즉흥적 모험형",
    summary: "자극추구가 높고 위험회피·관계의존·지속성이 낮아 매우 즉흥적일 수 있습니다.",
    inner: "지루함을 견디기 어렵고, 지금 끌리는 방향으로 빠르게 움직일 수 있습니다.",
    strengths: "대담함, 순발력, 독립성, 새로운 환경 적응력이 강점입니다.",
    risks: "위험감수, 반복 실수, 책임 회피, 장기 계획 부재를 주의합니다.",
    counseling: "금지보다 결과 예측, 행동 계약, 즉시 보상 구조, 위험 상황 회피 계획이 필요합니다."
  },
  LHHH: {
    no: 9,
    name: "배려적 신중형",
    summary: "조심성이 많고 책임감이 강하며 타인을 배려하는 성실한 유형입니다.",
    inner: "안전하게 잘 해내고 싶고, 타인에게 폐를 끼치지 않으려는 마음이 큽니다.",
    strengths: "책임감, 배려, 꾸준함, 신뢰성, 세심함이 강점입니다.",
    risks: "걱정, 과잉책임, 자기주장 부족, 소진을 주의합니다.",
    counseling: "부담을 나누고, 거절 연습과 자기욕구 표현을 작게 훈련합니다."
  },
  LHHL: {
    no: 10,
    name: "의존적 불안형",
    summary: "관계 의존과 승인 욕구가 강하고, 눈치와 불확실성 불안이 높을 수 있습니다.",
    inner: "혼자 결정하기 어렵고, 중요한 사람의 반응에 마음이 크게 흔들릴 수 있습니다.",
    strengths: "민감성, 배려, 관계 유지 노력, 조심성이 강점입니다.",
    risks: "확신 부족, 의존성, 거절 민감성, 회피적 선택을 주의합니다.",
    counseling: "작은 독립 결정, 자기확인 문장, 관계 불안을 견디는 연습이 도움이 됩니다."
  },
  LHLH: {
    no: 11,
    name: "조용한 완벽형",
    summary: "말수는 적고 예민하며 자기기준이 엄격한 내향적 완벽주의 성향입니다.",
    inner: "실수하지 않으려는 마음과 높은 기준이 조용한 긴장을 만듭니다.",
    strengths: "정확성, 책임감, 성실함, 깊이 있는 집중, 자기관리 능력이 강점입니다.",
    risks: "자기비판, 고립, 불안, 기준 미달에 대한 좌절을 주의합니다.",
    counseling: "완벽 대신 충분히 괜찮은 기준을 만들고, 피드백을 위협이 아니라 정보로 다루게 합니다."
  },
  LHLL: {
    no: 12,
    name: "위축 회피형",
    summary: "불안과 소극성이 높고 활력·지속성·관계 의존이 낮아 위축되기 쉽습니다.",
    inner: "시도하기 전부터 실패나 부담을 크게 예상하고 물러날 수 있습니다.",
    strengths: "조심성, 신중함, 위험 감지, 조용한 관찰력이 강점이 될 수 있습니다.",
    risks: "회피, 무기력, 자기위축, 사회적 고립을 주의합니다.",
    counseling: "작은 노출, 성공 경험 누적, 활동 활성화, 안전한 관계 안에서 표현 연습이 필요합니다."
  },
  LLHH: {
    no: 13,
    name: "안정적 협력형",
    summary: "안정적이고 신뢰감이 높으며 협력성과 꾸준함이 좋은 유형입니다.",
    inner: "큰 자극보다 안정된 관계와 책임 있는 실행에서 힘을 발휘합니다.",
    strengths: "신뢰성, 협력성, 꾸준함, 정서 안정, 책임감이 강점입니다.",
    risks: "변화 대응이 느리거나 자기 욕구보다 역할을 우선할 수 있습니다.",
    counseling: "안정성을 기반으로 새로운 도전을 조금씩 확장하고, 자기목표를 분명히 합니다."
  },
  LLHL: {
    no: 14,
    name: "온화 순응형",
    summary: "착하고 부드러우며 관계에 협조적이지만 자기주장이 약할 수 있습니다.",
    inner: "갈등을 만들지 않고 편안한 관계를 유지하려는 경향이 큽니다.",
    strengths: "온화함, 수용성, 관계 유지, 배려가 강점입니다.",
    risks: "수동성, 결정 지연, 타인에게 맞추기, 목표 지속 어려움을 주의합니다.",
    counseling: "자기주장, 선택 연습, 작은 목표 지속 훈련이 필요합니다."
  },
  LLLH: {
    no: 15,
    name: "냉철 전략형",
    summary: "감정보다 목표, 논리, 성과를 중시하는 독립적 전략형입니다.",
    inner: "정서적 영향보다 계획과 결과를 중심으로 자신을 조직합니다.",
    strengths: "논리성, 독립성, 집중력, 성과지향, 장기 실행력이 강점입니다.",
    risks: "정서 표현 부족, 관계 거리감, 타인의 욕구 간과를 주의합니다.",
    counseling: "목표 달성뿐 아니라 감정 정보와 관계 신호를 의사결정 자료로 포함합니다."
  },
  LLLL: {
    no: 16,
    name: "거리두기 무심형",
    summary: "독립적이고 무던하며 감정표현과 자극추구가 적은 거리두기 유형입니다.",
    inner: "크게 흔들리지 않지만, 관심과 동기가 낮아 보이거나 관계적 표현이 적을 수 있습니다.",
    strengths: "침착함, 독립성, 단순함, 감정적 안정성이 강점입니다.",
    risks: "무기력, 낮은 동기, 정서적 거리, 관계 단절을 주의합니다.",
    counseling: "흥미와 가치 탐색, 작은 활동 증가, 감정 표현의 최소 단위를 찾는 작업이 좋습니다."
  }
};

const characterDeep = {
  SD: {
    title: "자율성(SD)",
    question: "나는 내 삶의 운전대를 잡고 있는가?",
    high: {
      meaning: "자기 삶의 주도감, 책임감, 자기효능감, 현실 적응력이 비교적 잘 형성되어 있습니다.",
      features: [
        "감정이 힘들어도 삶의 방향성을 완전히 잃지 않으려 합니다.",
        "문제를 외면하기보다 해결 방법을 찾으려는 경향이 있습니다.",
        "자기반성과 자기객관화가 가능해 상담에서 통찰이 행동으로 이어질 가능성이 높습니다.",
        "관계 속에서도 자기 경계를 유지하고, 인정 욕구에 과도하게 끌려가지 않을 수 있습니다."
      ],
      stress: "스트레스가 있어도 루틴 회복, 문제 해결, 현실 대응으로 돌아오려는 힘이 있습니다.",
      counseling: "상담에서는 이미 가진 자기조절 자원을 활용해 목표를 구체화하고, 반복되는 취약 상황에서 실행 계획을 세우는 방식이 효과적입니다."
    },
    low: {
      meaning: "삶의 통제감과 자기주도감이 약해져 있을 수 있습니다. 이는 의지 부족이라기보다 반복된 실패, 무기력, 비난, 좌절로 주도감을 잃은 상태에 가깝습니다.",
      features: [
        "불안, 실패, 거절 같은 감정 경험이 자기 전체에 대한 부정적 평가로 번질 수 있습니다.",
        "결정이 어렵고, 책임이 부담스럽고, 상황 탓이나 자기비난에 머물기 쉽습니다.",
        "타인 인정이나 관계 반응에 지나치게 의존할 수 있습니다.",
        "스트레스 상황에서 회피, 무기력, 충동, 포기로 이어질 가능성이 커집니다."
      ],
      stress: "감정과 자기 자신을 분리하기 어렵기 때문에, 힘든 감정이 올라오면 '나는 안 된다'는 결론으로 빠질 수 있습니다.",
      counseling: "상담의 핵심은 큰 통찰보다 작은 선택, 작은 실행, 성공 경험을 통해 '내 삶을 다시 내가 살아가는 감각'을 회복하는 것입니다."
    }
  },
  C: {
    title: "연대감(CO)",
    question: "나는 사람들과 함께 살아갈 수 있는가?",
    high: {
      meaning: "타인의 입장을 이해하고, 관계를 유지하며, 협력하려는 힘이 좋습니다.",
      features: [
        "상대의 감정과 입장을 비교적 잘 읽고 조율하려 합니다.",
        "갈등 상황에서도 사람을 단순히 적으로만 보지 않고 이유와 맥락을 생각할 수 있습니다.",
        "상담 장면에서 라포 형성이 비교적 빠르고, 관계적 피드백을 수용하기 쉽습니다.",
        "집단, 가족, 직장 장면에서 협력과 책임을 중시할 수 있습니다."
      ],
      stress: "너무 높을 경우 자기희생, 과잉배려, 갈등 회피, 착한 사람 역할로 흐를 수 있습니다.",
      counseling: "타인 이해 능력을 강점으로 쓰되, 자기 욕구와 경계를 표현하는 연습을 함께 해야 합니다."
    },
    low: {
      meaning: "관계에서 안전감을 느끼기 어렵거나, 자기보호가 공감보다 우선할 수 있습니다. 이는 인성이 나쁘다는 뜻이 아니라, 반복된 상처와 불신의 결과일 수 있습니다.",
      features: [
        "타인을 쉽게 믿지 않고, 거리두기나 냉소적 태도로 자신을 보호할 수 있습니다.",
        "공감 표현보다 효율, 통제, 자기방어가 먼저 나올 수 있습니다.",
        "관계에서 경쟁적, 비판적, 공격적 또는 단절적인 양상이 나타날 수 있습니다.",
        "속으로는 상처받기 쉬우나 겉으로는 차갑거나 무심해 보일 수 있습니다."
      ],
      stress: "관계 스트레스가 커질수록 '사람은 믿을 수 없다'는 기존 학습이 강화될 수 있습니다.",
      counseling: "공감을 강요하기보다 관계에서 안전했던 경험과 위험했던 경험을 구분하고, 신뢰를 작게 실험하는 방식이 필요합니다."
    }
  },
  ST: {
    title: "자기초월(ST)",
    question: "삶은 단지 현실만으로 이루어져 있는가?",
    high: {
      meaning: "의미, 가치, 직관, 영성, 예술성, 존재적 질문에 열려 있습니다.",
      features: [
        "경험의 의미를 찾고, 삶을 깊이 바라보려는 경향이 있습니다.",
        "상징, 예술, 종교, 철학, 명상, 자연과의 연결감에 관심을 가질 수 있습니다.",
        "고통을 단순한 사건이 아니라 성장과 의미의 관점에서 이해하려 할 수 있습니다.",
        "타인의 고통이나 존재적 주제에 민감하게 반응할 수 있습니다."
      ],
      stress: "SD가 낮을 때는 현실도피, 공상화, 비현실적 이상주의, 영적 과대감으로 흐를 수 있습니다.",
      counseling: "의미 경험을 존중하되, 그것이 현실적 행동과 책임으로 번역되도록 돕는 것이 중요합니다."
    },
    low: {
      meaning: "현실적, 실용적, 논리적, 구체적 사고가 강합니다.",
      features: [
        "실제 도움이 되는가, 현실적으로 가능한가, 결과가 무엇인가를 중요하게 봅니다.",
        "객관성과 실행력이 강점이 될 수 있습니다.",
        "종교, 영성, 철학, 명상 같은 초월적 주제에는 거리감을 느낄 수 있습니다.",
        "감정이나 의미보다 문제 해결과 효율을 우선할 수 있습니다."
      ],
      stress: "너무 낮으면 삶의 의미 상실, 존재적 공허감, 기계적인 삶의 느낌이 나타날 수 있습니다.",
      counseling: "현실적 강점을 살리면서도 자신에게 중요한 가치, 즐거움, 의미를 구체적으로 찾는 작업이 도움이 됩니다."
    }
  }
};

const characterPatterns = [
  {
    id: "mature",
    match: () => score("SD") >= highCut() && score("C") >= highCut(),
    title: "SD 높음 + CO 높음: 안정적 성숙 패턴",
    text: "자기 삶을 운영할 수 있고, 관계 속에서도 협력과 조율이 가능합니다. 감정이 힘들어도 무너지기만 하지 않고, 갈등 상황에서 대화와 수정이 가능하며, 상담 개입을 실제 행동으로 옮길 가능성이 높습니다."
  },
  {
    id: "relational_self_loss",
    match: () => score("SD") <= lowCut() && score("C") >= highCut(),
    title: "SD 낮음 + CO 높음: 관계는 중요하지만 자기 중심이 약한 패턴",
    text: "타인을 중요하게 여기고 관계를 유지하려 노력하지만, 정작 자기 욕구와 방향은 놓치기 쉽습니다. 참음, 맞춰줌, 자기희생, 갈등 회피가 누적되면 억울함, 소진, 우울, 분노가 생길 수 있습니다."
  },
  {
    id: "independent_distance",
    match: () => score("SD") >= highCut() && score("C") <= lowCut(),
    title: "SD 높음 + CO 낮음: 자기조절은 되지만 관계적 거리감이 큰 패턴",
    text: "목표지향적이고 자기관리는 가능하지만, 관계에서는 차갑거나 비판적으로 보일 수 있습니다. '결국은 내가 해결해야 한다'는 태도가 강해 감정보다 효율을 우선하고, 정서적 교류를 부담스럽게 느낄 수 있습니다."
  },
  {
    id: "self_relation_instability",
    match: () => score("SD") <= lowCut() && score("C") <= lowCut(),
    title: "SD 낮음 + CO 낮음: 자기 혼란과 관계 단절이 함께 나타나는 패턴",
    text: "자기 방향감이 약하고 관계에서도 안전감을 느끼기 어려워, 자신도 타인도 믿기 어려운 구조가 될 수 있습니다. 회피, 냉소, 충동, 공격성, 무기력, 관계 단절이 반복될 수 있어 임상적으로 세심한 접근이 필요합니다."
  },
  {
    id: "meaning_mature",
    match: () => score("ST") >= highCut() && score("SD") >= highCut(),
    title: "ST 높음 + SD 높음: 성숙한 의미추구형",
    text: "삶을 깊게 바라보고 의미를 찾으려 하면서도 현실적 자기조절이 가능합니다. 철학적·영성적 관심이 공상에 머물지 않고 삶의 방향과 실천으로 이어질 수 있습니다."
  },
  {
    id: "ideal_escape",
    match: () => score("ST") >= highCut() && score("SD") <= lowCut(),
    title: "ST 높음 + SD 낮음: 현실도피적 이상주의 위험",
    text: "의미와 이상은 크지만 현실적 자기조절이 약하면 공상화, 영성 과몰입, 비현실적 기대, 현실 책임 회피로 흐를 수 있습니다. 의미를 구체적 행동과 생활 리듬으로 번역하는 작업이 중요합니다."
  },
  {
    id: "practical_executor",
    match: () => score("ST") <= lowCut() && score("SD") >= highCut(),
    title: "ST 낮음 + SD 높음: 현실적 실행형",
    text: "현실 판단, 실행력, 자기관리가 강합니다. 실제 문제 해결에는 유리하지만, 삶의 의미감이나 정서적 깊이를 놓치면 공허감이나 지나친 현실주의로 흐를 수 있습니다."
  }
];

const state = {};

function init() {
  renderForms();
  bindEvents();
  loadSaved();
  updateReport();
}

function renderForms() {
  const forms = dimensions.map(group => `
    <section class="scale-group active tci-group">
      <h3>${group.title}</h3>
      <div class="scale-grid">
        ${group.scales.map(([code, label, en]) => `
          <div class="scale-row">
            <div class="scale-name">
              <span class="scale-code">${code}</span>
              <span class="scale-desc">${label}${en ? ` · ${en}` : ""}</span>
            </div>
            <input class="score-input" type="number" inputmode="numeric" min="0" max="100" data-code="${code}" placeholder="점수">
            <span class="level-pill level-normal" id="level-${code}">-</span>
          </div>
        `).join("")}
      </div>
    </section>
  `).join("");
  document.getElementById("scaleForms").innerHTML = forms;
}

function bindEvents() {
  document.querySelectorAll("input, select").forEach(input => {
    const handler = () => {
      collectState();
      saveState();
      updateReport();
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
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
  state.ageGroup = document.getElementById("ageGroup").value;
  state.context = document.getElementById("context").value;
  state.scoreMode = document.getElementById("scoreMode").value;
  state.referral = document.getElementById("referral").value.trim();
}

function saveState() {
  localStorage.setItem("tci-assistant", JSON.stringify(state));
}

function loadSaved() {
  const saved = localStorage.getItem("tci-assistant");
  if (!saved) return;
  Object.assign(state, JSON.parse(saved));
  document.querySelectorAll(".score-input").forEach(input => {
    input.value = state[input.dataset.code] ?? "";
  });
  document.getElementById("clientName").value = state.clientName ?? "";
  document.getElementById("ageGroup").value = state.ageGroup ?? "adult";
  document.getElementById("context").value = state.context ?? "counseling";
  document.getElementById("scoreMode").value = state.scoreMode ?? "t";
  document.getElementById("referral").value = state.referral ?? "";
}

function fillSample() {
  Object.assign(state, {
    clientName: "예시 사례",
    ageGroup: "adult",
    context: "counseling",
    scoreMode: "t",
    referral: "불안, 대인관계, 자기조절",
    NS: 68, HA: 72, RD: 61, P: 45, SD: 39, C: 54, ST: 58,
    NS2: 70, HA1: 74, HA4: 68, RD4: 63, SD2: 38, SD3: 36, C2: 57
  });
  document.querySelectorAll(".score-input").forEach(input => input.value = state[input.dataset.code] ?? "");
  document.getElementById("clientName").value = state.clientName;
  document.getElementById("ageGroup").value = state.ageGroup;
  document.getElementById("context").value = state.context;
  document.getElementById("scoreMode").value = state.scoreMode;
  document.getElementById("referral").value = state.referral;
  saveState();
  updateReport();
}

function clearAll() {
  Object.keys(state).forEach(key => delete state[key]);
  document.querySelectorAll("input").forEach(input => input.value = "");
  document.getElementById("ageGroup").value = "adult";
  document.getElementById("context").value = "counseling";
  document.getElementById("scoreMode").value = "t";
  localStorage.removeItem("tci-assistant");
  updateReport();
}

function updateReport() {
  collectState();
  updatePills();
  const entered = mainCodes().filter(code => score(code) !== null);
  const report = document.getElementById("report");
  if (!entered.length) {
    document.getElementById("profileBadge").textContent = "대기";
    document.getElementById("profileBadge").className = "badge";
    report.innerHTML = `<p class="empty-state">왼쪽에 TCI 점수를 입력하면 해석 리포트가 자동 생성됩니다.</p>`;
    return;
  }
  setBadge();
  report.innerHTML = [
    renderSummary(),
    renderDimensionInterpretation("temperament", "기질 차원 해석"),
    renderTemperamentType(),
    renderDimensionInterpretation("character", "성격 차원 해석"),
    renderCharacterDeepDive(),
    renderTemperamentPattern(),
    renderCharacterMaturity(),
    renderCharacterPatterns(),
    renderSubscales(),
    renderStrengths(),
    renderInterventions()
  ].filter(Boolean).join("");
}

function renderSummary() {
  const chips = mainCodes()
    .filter(code => score(code) !== null)
    .map(code => `<span class="score-chip">${code} ${score(code)} · ${levelText(score(code))}</span>`)
    .join("");
  return section("사례 개요", `
    <p><strong>${escapeHtml(state.clientName || "이름 미입력")}</strong> · ${ageText(state.ageGroup)} · ${contextText(state.context)} · ${new Date().toLocaleDateString("ko-KR")}</p>
    <p>의뢰 질문: ${escapeHtml(state.referral || "의뢰 질문 미입력")}</p>
    <div class="score-list">${chips}</div>
    <p>${scoreModeText()} 기준으로 입력된 점수를 해석합니다. 규준 변환은 공식 결과지에서 완료되어야 합니다.</p>
  `);
}

function renderDimensionInterpretation(groupId, title) {
  const group = dimensions.find(item => item.id === groupId);
  const items = group.scales
    .filter(([code]) => score(code) !== null)
    .map(([code, label]) => {
      const level = levelKey(score(code));
      return li(`<strong>${code} ${score(code)} · ${label} · ${levelText(score(code))}</strong>: ${interpretation[code][level]}`);
    });
  if (!items.length) return "";
  return section(title, `<ul>${items.join("")}</ul>`);
}

function renderTemperamentPattern() {
  if (["NS", "HA", "RD", "P"].some(code => score(code) === null)) return "";
  const ns = levelKey(score("NS"));
  const ha = levelKey(score("HA"));
  const rd = levelKey(score("RD"));
  const p = levelKey(score("P"));
  const lines = [];
  if (ns === "high" && ha === "high") lines.push("새로운 것을 원하지만 동시에 위험을 크게 느끼는 접근-회피 갈등이 나타날 수 있습니다. 시작은 빠르지만 불안 때문에 멈추거나, 참다가 충동적으로 움직일 수 있습니다.");
  if (ns === "high" && ha === "low") lines.push("탐색성과 대담성이 결합되어 추진력과 모험성이 강합니다. 위험평가와 결과 예측을 의도적으로 보강해야 합니다.");
  if (ns === "low" && ha === "high") lines.push("변화보다 안전을 선호하고, 불확실성 앞에서 위축될 가능성이 큽니다. 작은 실험과 점진적 노출이 도움이 됩니다.");
  if (rd === "high" && ha === "high") lines.push("관계적 인정 욕구와 거절 민감성이 함께 높아, 타인의 반응에 쉽게 긴장하고 맞추려 할 수 있습니다.");
  if (rd === "low" && ns === "high") lines.push("자율적이고 독립적으로 움직이지만, 타인의 정서적 반응을 놓치면 관계 갈등이 생길 수 있습니다.");
  if (p === "high" && ha === "high") lines.push("불안해도 오래 버티는 힘이 있어 성취에는 도움이 되지만, 과로와 소진 위험이 큽니다.");
  if (p === "low" && ns === "high") lines.push("시작과 탐색은 빠르지만 반복과 마무리가 약해질 수 있습니다. 목표를 작게 쪼개고 피드백 주기를 짧게 두는 것이 좋습니다.");
  if (!lines.length) lines.push("기질 차원 간 극단적 충돌은 두드러지지 않습니다. 의뢰 질문과 생활사에서 반복되는 정서 반응 패턴을 중심으로 해석하세요.");
  return section("기질 조합 해석", `<ul>${lines.map(li).join("")}</ul>`);
}

function renderTemperamentType() {
  if (["NS", "HA", "RD", "P"].some(code => score(code) === null)) return "";
  const key = ["NS", "HA", "RD", "P"].map(code => score(code) >= midpoint() ? "H" : "L").join("");
  const type = temperamentTypes[key];
  return section("TCI 4기질 16유형 프레임", `
    <p><strong>${type.no}. ${type.name}</strong> · NS ${arrow(score("NS"))} / HA ${arrow(score("HA"))} / RD ${arrow(score("RD"))} / P ${arrow(score("P"))}</p>
    <p>${type.summary}</p>
    <ul>
      ${li(`<strong>내면 구조</strong>: ${type.inner}`)}
      ${li(`<strong>장점</strong>: ${type.strengths}`)}
      ${li(`<strong>위험</strong>: ${type.risks}`)}
      ${li(`<strong>상담 포인트</strong>: ${type.counseling}`)}
    </ul>
    <p>이 유형명은 공식 진단이나 공식 TCI 유형이 아니라, 상담·교육 장면에서 설명을 쉽게 하기 위한 피드백 프레임입니다.</p>
  `);
}

function renderCharacterMaturity() {
  if (["SD", "C", "ST"].some(code => score(code) === null)) return "";
  const sd = levelKey(score("SD"));
  const c = levelKey(score("C"));
  const st = levelKey(score("ST"));
  const lines = [];
  if (sd === "low") lines.push("자기주도성이 낮으면 기질적 취약성이 실제 문제로 이어질 가능성이 커집니다. 상담 초반에는 통찰보다 구조화, 작은 선택, 실행 경험이 우선입니다.");
  if (c === "low") lines.push("연대감이 낮으면 갈등 상황에서 타인의 관점을 놓치기 쉽습니다. 관계 장면을 구체적으로 재구성하고 공감 훈련을 병행하는 것이 좋습니다.");
  if (sd === "high" && c === "high") lines.push("자기조절과 협력성이 모두 좋아 기질적 어려움이 있어도 성숙한 방식으로 다룰 자원이 큽니다.");
  if (st === "high" && sd === "low") lines.push("의미와 직관은 풍부하지만 현실적 목표 설정이 약하면 공상, 혼란, 회피로 흐를 수 있습니다. 의미를 구체적 행동으로 번역해야 합니다.");
  if (st === "low" && sd === "high") lines.push("현실적이고 실용적인 자기관리 능력이 강합니다. 다만 정서적 의미나 가치 탐색이 부족하면 삶이 건조하게 느껴질 수 있습니다.");
  if (!lines.length) lines.push("성격 차원은 대체로 균형적으로 보입니다. 현재 스트레스에서 어떤 차원이 먼저 흔들리는지 면담에서 확인하세요.");
  return section("성격 성숙도 해석", `<ul>${lines.map(li).join("")}</ul>`);
}

function renderCharacterDeepDive() {
  const codes = ["SD", "C", "ST"].filter(code => score(code) !== null);
  if (!codes.length) return "";
  const items = codes.map(code => {
    const data = characterDeep[code];
    const detail = levelKey(score(code)) === "high" ? data.high : levelKey(score(code)) === "low" ? data.low : null;
    if (!detail) {
      return li(`<strong>${data.title} · 보통</strong>: ${data.question} 현재 점수는 극단적 높고 낮음보다 균형 범위에 가깝습니다. 스트레스 상황에서 이 기능이 어떻게 흔들리는지 면담에서 확인하세요.`);
    }
    return li(`<strong>${data.title} · ${levelText(score(code))}</strong>: ${data.question}<br>${detail.meaning}<br>${detail.features.join(" ")}<br><strong>스트레스 시</strong>: ${detail.stress}<br><strong>상담 설명</strong>: ${detail.counseling}`);
  });
  return section("성격 차원 심층 해석", `
    <p>TCI의 성격 차원은 '내가 어떤 사람인가'보다 '나는 나 자신과 삶을 어떻게 다루고 있는가'를 봅니다. SD는 나, CO는 사람, ST는 삶의 의미에 대한 축입니다.</p>
    <ul>${items.join("")}</ul>
  `);
}

function renderCharacterPatterns() {
  if (["SD", "C", "ST"].some(code => score(code) === null)) return "";
  const matched = characterPatterns.filter(pattern => pattern.match());
  const lines = matched.length
    ? matched.map(pattern => li(`<strong>${pattern.title}</strong>: ${pattern.text}`))
    : [li("세 성격 축이 극단적 조합으로 드러나기보다 비교적 중간 범위에 있습니다. 삶의 주도성(SD), 관계 안정성(CO), 의미감(ST)이 현재 생활 장면에서 어떻게 균형을 이루는지 확인하세요.")];
  return section("SD·CO·ST 조합 패턴", `
    <p>성격 차원은 자신을 다루고(SD), 사람과 관계 맺고(CO), 삶을 해석하는(ST) 세 축의 조합으로 이해합니다.</p>
    <ul>${lines.join("")}</ul>
  `);
}

function renderSubscales() {
  const sub = dimensions.find(item => item.id === "subscales").scales
    .filter(([code]) => score(code) !== null && levelKey(score(code)) !== "mid")
    .map(([code, label]) => li(`<strong>${code} ${score(code)} · ${label}</strong>: ${levelText(score(code))} 범위입니다. 주척도 해석에서 이 영역이 특히 두드러지는지 확인하세요.`));
  if (!sub.length) return "";
  return section("소척도 참고", `<ul>${sub.join("")}</ul>`);
}

function renderStrengths() {
  const lines = [];
  if (score("SD") >= highCut()) lines.push("자기주도성이 높아 목표 설정, 책임 수용, 실행 계획에서 강점이 있습니다.");
  if (score("C") >= highCut()) lines.push("연대감이 높아 공감, 협력, 관계 회복을 치료 자원으로 사용할 수 있습니다.");
  if (score("P") >= highCut()) lines.push("인내력이 높아 장기 목표와 반복 훈련을 버틸 가능성이 큽니다.");
  if (score("RD") >= highCut()) lines.push("정서적 민감성과 따뜻함이 있어 관계적 지지와 치료 동맹 형성에 유리합니다.");
  if (score("HA") <= lowCut()) lines.push("위험회피가 낮아 도전과 노출 과제를 비교적 수월하게 시도할 수 있습니다.");
  if (!lines.length) lines.push("강점은 점수의 높고 낮음만이 아니라, 내담자가 실제로 유지해 온 관계, 책임, 흥미, 가치, 회복 경험에서 찾아야 합니다.");
  return section("강점과 보호요인", `<ul>${lines.map(li).join("")}</ul>`);
}

function renderInterventions() {
  const lines = [];
  if (score("HA") >= highCut()) lines.push("불확실성을 줄이는 설명, 예측 가능한 과제, 호흡·이완·점진적 노출을 사용합니다.");
  if (score("NS") >= highCut()) lines.push("충동을 막기보다 선택 전 10초 지연, 대안 2개 만들기, 보상 지연 훈련을 적용합니다.");
  if (score("SD") <= lowCut()) lines.push("큰 목표보다 작은 약속, 하루 단위 실행, 성공 경험 기록으로 자기효능감을 회복합니다.");
  if (score("C") <= lowCut()) lines.push("상대의 의도 추정과 실제 사실을 구분하고, 갈등 장면에서 관점 바꾸기 연습을 합니다.");
  if (score("P") <= lowCut()) lines.push("과제를 짧게 쪼개고 즉각 피드백을 주며, 실패 시 재시작 절차를 미리 정합니다.");
  if (!lines.length) lines.push("현재 의뢰 질문과 가장 관련된 차원을 하나만 골라 작은 행동 변화부터 시작하는 것이 좋습니다.");
  return section("상담 개입 포인트", `<ul>${lines.map(li).join("")}</ul>`);
}

function updatePills() {
  document.querySelectorAll(".score-input").forEach(input => {
    const value = input.value === "" ? null : Number(input.value);
    const pill = document.getElementById(`level-${input.dataset.code}`);
    if (value === null || Number.isNaN(value)) {
      pill.textContent = "-";
      pill.className = "level-pill level-normal";
      return;
    }
    const key = levelKey(value);
    pill.textContent = levelText(value);
    pill.className = `level-pill ${key === "high" ? "level-high" : key === "low" ? "level-low" : "level-normal"}`;
  });
}

function setBadge() {
  const sd = score("SD");
  const c = score("C");
  const badge = document.getElementById("profileBadge");
  if (sd !== null && c !== null && sd >= highCut() && c >= highCut()) {
    badge.textContent = "성숙 자원 높음";
    badge.className = "badge ok";
  } else if ((sd !== null && sd <= lowCut()) || (c !== null && c <= lowCut())) {
    badge.textContent = "성격 취약 주의";
    badge.className = "badge warn";
  } else {
    badge.textContent = "해석 가능";
    badge.className = "badge ok";
  }
}

function levelKey(value) {
  if (value >= highCut()) return "high";
  if (value <= lowCut()) return "low";
  return "mid";
}

function levelText(value) {
  const key = levelKey(value);
  if (key === "high") return "높음";
  if (key === "low") return "낮음";
  return "보통";
}

function highCut() {
  return state.scoreMode === "percentile" ? 70 : 60;
}

function lowCut() {
  return state.scoreMode === "percentile" ? 30 : 40;
}

function midpoint() {
  return state.scoreMode === "percentile" ? 50 : 50;
}

function arrow(value) {
  return value >= midpoint() ? "↑" : "↓";
}

function mainCodes() {
  return ["NS", "HA", "RD", "P", "SD", "C", "ST"];
}

function score(code) {
  const value = state[code];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function section(title, body) {
  return `<section class="report-section"><h3>${title}</h3>${body}</section>`;
}

function li(text) {
  return `<li>${text}</li>`;
}

function ageText(value) {
  return { adult: "성인", adolescent: "청소년", child: "아동" }[value] || "성인";
}

function contextText(value) {
  return {
    counseling: "상담/치료",
    coaching: "코칭/성장",
    career: "진로/직무",
    couple: "부부/가족",
    education: "교육/연구"
  }[value] || "상담/치료";
}

function scoreModeText() {
  return state.scoreMode === "percentile" ? "백분위" : "T점수";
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
