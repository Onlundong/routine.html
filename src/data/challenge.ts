export type Day = {
  day: number;
  title: string;
  summary: string;
  /** 'free' = 즉시 오픈, 'locked' = 알림 신청 시 해제 */
  access: "free" | "locked";
  posture: string;
  minutes: number;
  /**
   * ✏️ 유튜브/비메오 영상 주소를 여기에 넣으면 호흡 애니메이션 대신 영상이 표시됩니다.
   * 예) "https://www.youtube.com/watch?v=XXXXXXXXXXX"
   *     "https://youtu.be/XXXXXXXXXXX"
   *     "https://vimeo.com/123456789"
   * 빈 문자열("")이면 내장 호흡 가이드(Breathing Pacer)가 표시됩니다.
   */
  videoUrl: string;
  steps: string[];
  tip: string;
  /** 호흡 타이밍(초). 기본 4초 들숨 / 7초 날숨 */
  inhale: number;
  exhale: number;
};

export const DAYS: Day[] = [
  {
    day: 1,
    title: "턱과 뒷목 긴장 풀기 & 360도 흉곽 호흡",
    summary: "누워서 턱의 힘을 빼고, 갈비뼈가 사방으로 퍼지는 호흡을 익혀요.",
    access: "free",
    posture: "등을 대고 눕기 (무릎 세우기)",
    minutes: 5,
    videoUrl: "",
    inhale: 4,
    exhale: 7,
    steps: [
      "무릎을 세우고 누워 뒷머리 아래에 얇은 수건을 받쳐요.",
      "혀끝을 윗니 뒤에 가볍게 두고 턱 관절의 힘을 빼요.",
      "양손을 갈비뼈 옆에 올리고 4초간 코로 들이마셔 옆·뒤로 퍼지게 해요.",
      "7초간 입술을 살짝 모아 천천히 내쉬어요. 늘리지 말고 '맡기기'만 하세요.",
    ],
    tip: "스트레칭이 아니에요. 아무것도 늘리지 않고 숨의 리듬만 따라가면 충분합니다.",
  },
  {
    day: 2,
    title: "가슴뼈(흉골) 무게 내려놓기 & 어깨 힘 빼기",
    summary: "가슴뼈를 바닥으로 맡기듯 내려놓으며 어깨의 경계심을 풀어요.",
    access: "free",
    posture: "등을 대고 눕기",
    minutes: 5,
    videoUrl: "",
    inhale: 4,
    exhale: 7,
    steps: [
      "양팔을 몸 옆에 두고 손바닥을 편안히 위로 향해요.",
      "날숨에 가슴뼈가 바닥 쪽으로 '가라앉는' 느낌을 떠올려요.",
      "어깨가 귀에서 멀어지는 것이 아니라, 무게가 바닥에 실리는 것에 집중해요.",
      "불편함이 올라오면 호흡만 유지하고 몸은 움직이지 않아요.",
    ],
    tip: "통증이 0~3/10을 넘지 않는 범위에서만 진행하세요.",
  },
  {
    day: 3,
    title: "팔꿈치 지지 무부하 날개뼈 미세 활주",
    summary: "팔의 무게를 바닥에 맡긴 채 날개뼈가 아주 조금 미끄러지는 감각을 찾아요.",
    access: "locked",
    posture: "등을 대고 눕기, 팔꿈치 바닥 지지",
    minutes: 6,
    videoUrl: "",
    inhale: 4,
    exhale: 7,
    steps: [
      "팔꿈치를 몸 옆 바닥에 두고 약 90도로 굽혀요.",
      "날숨에 팔꿈치로 바닥을 '살짝' 밀어 날개뼈가 1cm 미만으로 움직이게 해요.",
      "들숨에 원위치. 힘을 주지 말고 움직임을 작게 유지해요.",
      "5~8회 반복 후 숨만 쉬며 쉬어요.",
    ],
    tip: "움직임이 작을수록 신경계는 안전하다고 느낍니다.",
  },
  {
    day: 4,
    title: "골반 미세 움직임으로 상체 긴장 분산하기",
    summary: "골반을 아주 작게 흔들어 어깨·목에 몰린 긴장을 아래로 나눠요.",
    access: "locked",
    posture: "등을 대고 눕기 (무릎 세우기)",
    minutes: 6,
    videoUrl: "",
    inhale: 4,
    exhale: 7,
    steps: [
      "무릎을 세우고 골반 아래 허리 곡선이 바닥과 살짝 닿는지 느껴요.",
      "날숨에 골반을 아주 조금 뒤로 말고, 들숨에 원위치해요.",
      "상체(어깨·턱)가 따라오지 않는지 확인하며 5~8회.",
      "마지막은 양 무릎을 가볍게 좌우로 기울이듯 1~2cm만 흔들어요.",
    ],
    tip: "움직임이 '보이지 않을 정도'여도 충분해요.",
  },
  {
    day: 5,
    title: "옆으로 누운 자세(Side-lying) 흉추 가동성 열기",
    summary: "옆으로 누워 지지받은 상태에서 등 윗부분의 회전 여유를 조금씩 열어요.",
    access: "locked",
    posture: "옆으로 눕기, 베개로 머리·팔 지지",
    minutes: 7,
    videoUrl: "",
    inhale: 4,
    exhale: 7,
    steps: [
      "옆으로 누워 무릎을 90도로 굽히고 두 무릎 사이에 쿠션을 끼워요.",
      "위쪽 팔은 쿠션 위에 올려 어깨가 처지지 않게 해요.",
      "날숨에 윗팔을 시선과 함께 아주 작게 열었다가, 들숨에 돌아와요.",
      "찌릿하면 즉시 멈추고 되돌아오는 범위에서만 반복해요.",
    ],
    tip: "팔을 바닥에 닿게 하려 하지 마세요. 가동 범위는 목표가 아닙니다.",
  },
  {
    day: 6,
    title: "무통증 범위 내 팔 들어올리기 인지 훈련",
    summary: "아프지 않은 각도까지만 팔을 올리며 '괜찮다'는 경험을 쌓아요.",
    access: "locked",
    posture: "등을 대고 눕기",
    minutes: 7,
    videoUrl: "",
    inhale: 4,
    exhale: 7,
    steps: [
      "한 팔을 천천히 천장 쪽으로 들어, 불편함이 시작되기 직전 각도에서 멈춰요.",
      "그 자리에서 4-7 호흡 3회. 팔의 무게를 천장에 매다는 느낌으로요.",
      "올 때보다 더 천천히 내려요.",
      "양쪽 번갈아 2~3회씩, 매번 같은 범위를 넘지 않아요.",
    ],
    tip: "오늘 각도가 어제보다 작아도 괜찮아요. 컨디션은 매일 달라요.",
  },
  {
    day: 7,
    title: "전신 이완 및 일상 자세 통합 루틴",
    summary: "지난 6일의 감각을 연결하고, 앉고 서는 일상 자세에 가져가요.",
    access: "locked",
    posture: "누운 자세 → 앉은 자세",
    minutes: 8,
    videoUrl: "",
    inhale: 4,
    exhale: 7,
    steps: [
      "누워서 Day 1의 360도 호흡을 1분간 진행해요.",
      "Day 3·6의 작은 움직임을 각각 3회씩 연결해요.",
      "천천히 옆으로 돌아 일어나 앉아, 어깨 힘을 뺀 채 호흡 5회.",
      "하루 중 불편해질 때마다 '날숨 7초'만 기억하세요.",
    ],
    tip: "챌린지 이후에도 이 루틴은 언제든 처음부터 다시 쓸 수 있어요.",
  },
];

export type Feedback = {
  id: "better" | "same" | "worse";
  label: string;
  message: string;
};

export const CONDITION_FEEDBACK: Feedback[] = [
  {
    id: "better",
    label: "저릿함이 줄었어요",
    message:
      "정말 잘하셨어요. 신경계가 '안전하다'고 학습하기 시작했다는 신호예요. 내일도 같은 강도로 이어가고, 욕심내서 범위를 넓히지는 마세요.",
  },
  {
    id: "same",
    label: "비슷해요",
    message:
      "변화가 없는 것도 괜찮아요. 신경계는 천천히 반응합니다. 오늘은 날숨을 8~10초로 더 길게 하고, 동작 없이 호흡만 해보세요.",
  },
  {
    id: "worse",
    label: "조금 불편해요",
    message:
      "알려주셔서 고마워요. 오늘은 움직임 없이 호흡만 하고 쉬어주세요. 불편함이 계속되거나 약 복용 중이시라면 담당 의료진과 상의하시고, 원하시면 1:1 움직임 체크로 안전한 범위를 함께 찾아드릴게요.",
  },
];

export const SYMPTOMS = [
  "만세 동작 제한",
  "가만히 있어도 저릿함",
  "목·어깨 묵직함",
] as const;
export type Symptom = (typeof SYMPTOMS)[number];
