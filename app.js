const mbtiQuestions = [
    // E (함께 열공) vs I (혼자 집중)
    {
        id: 1,
        dimension: 'EI',
        text: '시험 기간이 다가왔을 때, 내가 선호하는 공부 장소와 방법은?',
        options: [
            { text: '친구들과 스터디룸이나 독서실 휴게실에서 모르는 것을 서로 물어보며 설명해 주는 공부 방식', value: 'E' },
            { text: '내 방이나 독서실 1인실처럼 누구에게도 방해받지 않고 조용히 깊게 몰입하는 공부 방식', value: 'I' }
        ]
    },
    {
        id: 2,
        dimension: 'EI',
        text: '수행평가로 모둠(그룹) 과제를 준비해야 할 때, 나의 생각은?',
        options: [
            { text: '친구들과 의견을 활발히 나누고 같이 피드백을 주고받는 대화 과정이 활기차고 즐겁다.', value: 'E' },
            { text: '각자 맡은 역할만 명확하게 정해서 혼자 조용히 자료를 조사해 제출하는 편이 편하다.', value: 'I' }
        ]
    },
    {
        id: 3,
        dimension: 'EI',
        text: '공부를 하다가 도저히 안 풀리는 어려운 수학 문제를 만났을 때?',
        options: [
            { text: '주변 친구나 선생님에게 즉시 물어보거나 대화하면서 힌트를 얻어 해결하려 한다.', value: 'E' },
            { text: '해설지를 보거나 개념서를 한참 뒤적거리며 스스로 원인을 찾아낼 때까지 혼자 탐구한다.', value: 'I' }
        ]
    },
    // S (차근차근 꼼꼼) vs N (상상력 뿜뿜)
    {
        id: 4,
        dimension: 'SN',
        text: '새로운 과목 단원을 배울 때, 내 눈에 가장 먼저 들어오는 것은?',
        options: [
            { text: '교과서에 적힌 정확한 공식, 핵심 단어 정의, 그리고 실제로 출제된 기출문제 유형들', value: 'S' },
            { text: '이 단원이 다른 학문이나 일상생활의 재미있는 현상과 어떻게 연결되는지 같은 호기심과 상상', value: 'N' }
        ]
    },
    {
        id: 5,
        dimension: 'SN',
        text: '공부한 내용을 노트에 필기하여 정리할 때, 나의 스타일은?',
        options: [
            { text: '선생님이 필기해 주신 그대로, 책의 순서와 단원 구성에 맞춰 꼼꼼하고 깔끔하게 순서대로 적는다.', value: 'S' },
            { text: '핵심만 파악한 뒤 나만의 마인드맵을 그리거나 비유, 그림을 더해 머릿속 지도로 자유롭게 정리한다.', value: 'N' }
        ]
    },
    {
        id: 6,
        dimension: 'SN',
        text: '역사 과목을 공부할 때, 내가 더 쉽고 재밌게 받아들이는 방법은?',
        options: [
            { text: '연도, 주요 인물 이름, 사건의 원인과 결과를 있는 사실 그대로 순서대로 정확하게 외운다.', value: 'S' },
            { text: '당시 인물들이 처했던 시대 상황이나 그들이 느꼈을 감정에 이입해 머릿속으로 만화처럼 상상한다.', value: 'N' }
        ]
    },
    // T (논리적인 분석) vs F (마음을 움직이는 공감)
    {
        id: 7,
        dimension: 'TF',
        text: '열심히 공부했지만 시험 결과가 나쁘게 나와 낙담해 있는 친구를 봤을 때, 내가 해주는 말은?',
        options: [
            { text: '"어떤 과목 공부 방법이 문제였어? 시간 분배를 잘못했나? 다음엔 오답 분석을 해보자!"라며 분석을 돕는다.', value: 'T' },
            { text: '"진짜 매일 밤새워서 열심히 준비했잖아... 속상해서 어떡해. 너 노력한 건 내가 제일 잘 알아!"라며 다독인다.', value: 'F' }
        ]
    },
    {
        id: 8,
        dimension: 'TF',
        text: '시험이 끝난 후 오답 노트를 작성할 때, 내가 더 집중하는 부분은?',
        options: [
            { text: '내가 풀이 과정 중 어느 단계에서 논리적 실수나 개념 오류를 겪었는지 원인을 냉정하게 분석한다.', value: 'T' },
            { text: '틀렸을 때 느낀 감정을 정리하고, 다음 시험에서 쫄지 않기 위해 나 자신을 격려하는 문구를 쓴다.', value: 'F' }
        ]
    },
    {
        id: 9,
        dimension: 'TF',
        text: '공부 의욕이 바닥나서 다 포기하고 싶을 때, 나에게 가장 자극이 되는 것은?',
        options: [
            { text: '현재 내 성적 등수와 지원 가능한 고등학교 목록 등 팩트 가득한 객관적 자료를 마주하는 것', value: 'T' },
            { text: '"넌 끈기 있으니까 무조건 해낼 거야"라는 부모님이나 멘토의 진심 어린 위로와 응원을 듣는 것', value: 'F' }
        ]
    },
    // J (계획대로 척척) vs P (그때그때 유연하게)
    {
        id: 10,
        dimension: 'JP',
        text: '시험 공부 일정을 잡기 위해 계획표를 짤 때, 나는?',
        options: [
            { text: '며칠 몇 시에 어떤 과목을 몇 단원까지 풀 것인지 플래너에 꼼꼼하게 시간 단위로 계획을 짠다.', value: 'J' },
            { text: '그날그날의 기분과 학습 컨디션에 맞춰, 공부하고 싶어지는 과목 위주로 유연하게 진도를 나간다.', value: 'P' }
        ]
    },
    {
        id: 11,
        dimension: 'JP',
        text: '책상 정리나 공부 시작 전 나의 루틴은?',
        options: [
            { text: '공부를 완벽히 시작하기 전에 필기구, 교재, 책상을 단정히 정돈해야 비로소 공부할 마음이 생긴다.', value: 'J' },
            { text: '책상이 다소 어질러져 있거나 카페 등 낯선 장소로 이동해도 전혀 신경 쓰지 않고 바로 몰입한다.', value: 'P' }
        ]
    },
    {
        id: 12,
        dimension: 'JP',
        text: '공부하기로 계획했던 시간이 되었는데, 마침 내가 좋아하는 웹툰이나 유튜브 영상이 새로 올라왔다면?',
        options: [
            { text: '계획이 틀어지면 마음이 불안해지므로 꾹 참고 오늘 할 일을 모두 끝내고 보상으로 본다.', value: 'J' },
            { text: '공부는 밤에 집중해서 하면 되니까, 일단 재미있는 영상부터 보고 산뜻한 기분으로 시작한다.', value: 'P' }
        ]
    }
];

const philosophyQuestions = [
    {
        id: 1,
        dimension: 'emotion', // fun (E) vs pain (P)
        text: '나에게 평소 공부를 한다는 행위는 어떤 감정에 더 가깝나요?',
        options: [
            { text: '새로운 지식을 알게 되고 내 머릿속이 채워지는 즐겁고 흥미로운 모험이다.', value: 'fun' },
            { text: '시험 성적이나 미래 때문에 어쩔 수 없이 버텨내야 하는 고단하고 괴로운 과정이다.', value: 'pain' }
        ]
    },
    {
        id: 2,
        dimension: 'purpose', // external (Ext) vs internal (Int)
        text: '내가 공부를 하는 궁극적인 가치는 어디에 있다고 생각하나요?',
        options: [
            { text: '사회적으로 안정적인 직업, 많은 돈, 그리고 떳떳한 성공과 명예를 얻기 위해서이다.', value: 'external' },
            { text: '스스로의 지식을 확장하고, 세상을 깊이 이해하며, 나의 마음과 인격을 수양하기 위해서이다.', value: 'internal' }
        ]
    },
    {
        id: 3,
        dimension: 'purpose',
        text: '공부를 치열하게 열심히 끝마친 하루 끝에, 나를 가장 뿌듯하게 만드는 생각은?',
        options: [
            { text: '"오늘도 내 목표 분량을 채웠다! 미래 내 성공 가도에 한 걸음 더 전진했어!"라는 성취감', value: 'external' },
            { text: '"오늘 배운 개념이 완벽히 머릿속에서 이해되어 내 정신이 한 단계 성장한 느낌"의 만족감', value: 'internal' }
        ]
    },
    {
        id: 4,
        dimension: 'emotion',
        text: '만약 전 세계의 학교에서 시험과 성적표가 완전히 사라진다면, 나는 계속 공부를 할까요?',
        options: [
            { text: '스스로 호기심이 생기는 주제나 책은 성적과 전혀 무관하게 계속해서 찾아볼 것이다.', value: 'fun' },
            { text: '성적이라는 평가 기준이 없는데 굳이 머리 아프게 계속 공부할 이유가 없으므로 멈춘다.', value: 'pain' }
        ]
    },
    {
        id: 5,
        dimension: 'purpose',
        text: '공부를 통해 최종적으로 기르고 싶은 나의 무기는 무엇인가요?',
        options: [
            { text: '이 치열한 경쟁 사회 속에서 남들보다 앞서나가고 승리할 수 있는 강력한 실력과 스펙', value: 'external' },
            { text: '세상을 지혜롭게 살아가고 어려운 타인을 도울 수 있는 깊은 지혜와 올바른 인성', value: 'internal' }
        ]
    }
];

const resultsData = {
    "ISTJ": {
        title: "차분하고 꼼꼼한 '공부 정석의 표본'",
        summary: "계획을 철저히 준수하며, 교과서의 지엽적인 부분까지 한 줄도 놓치지 않고 꼼꼼하게 다지는 성실한 완벽주의자입니다.",
        characteristics: "스스로 약속한 규칙을 목숨처럼 지키며, 묵묵한 끈기와 인내력으로 승부합니다. 어설픈 직관보다는 명확하게 증명된 사실과 체계적인 암기를 바탕으로 탄탄한 기본기를 쌓는 실력파입니다. 다만 예기치 못한 시험 일정 변경이나 창의적/즉흥적인 응용력 문제에는 평정심을 잃고 과도하게 스트레스를 받을 수 있습니다.",
        tips: [
            "계획을 세울 때 10~15%의 예비 시간을 비워두어 돌발 상황 발생 시 유연하게 대처할 장치를 마련하세요.",
            "세부 사항을 완벽히 암기하기 전에, 대단원 목차와 흐름을 훑어보며 공부의 큰 흐름(숲)을 먼저 이해해야 효율이 극대화됩니다.",
            "새로운 유형의 서술형이나 창의적 추론을 대비하여 단순히 암기하는 것을 넘어 '이 공식이 도출된 원리'에 의문을 가져 보세요."
        ]
    },
    "ISFJ": {
        title: "묵묵히 배려하며 노력하는 '성실한 수호자'",
        summary: "자신만의 안락한 학습 환경을 잘 가꾸고, 수업 시간 선생님의 판서와 설명을 가장 완벽하게 기록하는 필기 대장입니다.",
        characteristics: "주변 친구들에게 친절하며 예의 바르게 행동하고, 약속된 공부 과제는 끝까지 해내는 강한 책임감을 지녔습니다. 배운 내용을 친구에게 꼼꼼하게 설명해 주며 이타적으로 상호작용할 때 학습 효과가 배가됩니다. 반면 완벽주의 성향 때문에 본인의 실수를 용납하지 못해 시험 스트레스를 혼자 끙끙 앓으며 자책하기 쉽습니다.",
        tips: [
            "노트 정리와 오답 노트를 예쁘게 꾸미느라 정작 중요한 핵심 암기 시간을 소모하지 않도록 시간 제한을 두세요.",
            "냉정하고 날카로운 지적을 해주는 멘토보다 본인의 성실함을 지지하고 칭찬해 주는 칭찬 중심의 서포터와 함께 공부하세요.",
            "불안감이 극심할 때는 틀린 문제에 집착하기보다 '내가 이미 맞힌 문제들과 개념들'을 뇌리에 리마인드하며 멘탈을 회복하세요."
        ]
    },
    "INFJ": {
        title: "깊은 통찰력과 신념을 품은 '공부 철학가'",
        summary: "지식을 깊이 탐구하고 맥락을 꿰뚫어 보는 힘을 가지고 있으며, 배움의 참의미를 중요하게 생각하는 깊이 있는 학습자입니다.",
        characteristics: "단순히 성적을 올리기 위한 얄팍한 암기보다는 학문 간의 연결고리나 '배움의 가치'를 이해하고자 합니다. 자신이 지향하는 꿈이나 신념과 학업 목표가 일치할 때 폭발적인 잠재력과 집중력을 보여줍니다. 다소 예민하고 감수성이 풍부해 소음이나 산만한 분위기, 날선 비판 등에 공부 흐름이 쉽게 무너질 수 있습니다.",
        tips: [
            "백지 복습법을 활용하여 본인이 배운 논리적인 지식을 이야기처럼 스스로 서술해 나가는 서술형 요약 공부를 실천하세요.",
            "원리를 밝히는 데 너무 몰입해 정작 진도를 놓치지 않도록, 단순 암기 과목은 시간 타이머를 활용해 빠르게 쳐내야 합니다.",
            "공부 환경을 극도로 중요하게 여기는 타입이므로, 가벼운 대화가 오가는 개방형 카페보다는 소음이 완벽히 차단된 정적인 공간을 확보하세요."
        ]
    },
    "INTJ": {
        title: "전략적으로 판을 짜는 '학습 설계사'",
        summary: "스스로 효율적인 학습 구조와 독자적인 로드맵을 설계하며, 의문이 생기는 난해한 개념을 철저한 이성으로 공략하는 전략가입니다.",
        characteristics: "타인의 강요나 획일적인 학원 수업 방식보다는 본인에게 커스텀된 독학 방식을 극도로 선호합니다. 비효율적으로 숙제를 양치기(양으로 때우기)하는 행위를 무척 싫어합니다. 승부욕이 강해 공부에 큰 목표를 정해두고 최적화된 공부 체계를 하나씩 정밀 타격하여 정복해 나갑니다.",
        tips: [
            "배운 내용을 논리적으로 가공해 스스로 시험문제를 출제하거나 역발상 질문을 만들어 해결하는 하이레벨 자가 진단을 도입하세요.",
            "수면 시간과 식사 패턴을 무시하고 과도하게 지적 몰두를 하다가 한순간에 방전(번아웃)될 수 있으니 휴식을 체계적으로 배치하세요.",
            "지나치게 독고다이식 공부만 고집하기보다 가끔은 뜻이 맞는 동료와 고난도 문제를 논쟁하는 기회를 가져보세요."
        ]
    },
    "ISTP": {
        title: "최소 시간 최대 효율 '공부 스나이퍼'",
        summary: "평소에는 한가해 보이지만 기한이 다가오면 고도의 집중력과 뛰어난 순간 순발력으로 목표를 격파하는 실전 효율주의자입니다.",
        characteristics: "쓸데없이 반복되는 필기나 실용성 없는 설명 듣기 등을 참기 힘들어합니다. 수학 문제의 빠른 풀이법이나 실전에 바로 써먹을 수 있는 팁을 무섭게 체득합니다. 흥미 있는 영역과 그렇지 않은 과목에 대한 편차가 극도로 크기 때문에 평균 성적 기복이 생기기 쉽습니다.",
        tips: [
            "한 달짜리 지루한 스케줄 대신 '하루 안에 해결할 고난도 미션 3개' 같은 짧고 굵은 게임 퀘스트 방식으로 학습량을 쪼개세요.",
            "공부법은 실전형이 좋으므로 개념서를 붙잡고 있는 시간을 줄이고 다량의 실전 기출문제를 빠르게 풀며 개념을 거꾸로 체득하세요.",
            "단순 장기 기억이 필요한 영어 단어 등은 등하교 시간 등 자투리 시간을 이용해 앱이나 플래시 카드로 단기 스퍼트를 내세요."
        ]
    },
    "ISFP": {
        title: "감성과 안정을 추구하는 '낭만 가득 학습자'",
        summary: "자신만의 심리적 평화와 감각적인 만족이 유지될 때 공부의 날개를 펴는, 차분하지만 자유로운 감성의 소유자입니다.",
        characteristics: "강압적이고 억압적인 스파르타식 학습 분위기 속에 갇히면 에너지를 크게 소진합니다. 아기자기하게 정돈된 책상, 손맛이 좋은 필기구, 좋아하는 음악 등 감각적 환경이 완벽할 때 학습 의욕이 증진됩니다. 타인의 날카로운 비평보다는 따스한 격려에 마음이 동합니다.",
        tips: [
            "복잡한 플래너 대신 visual 중심의 다이어리나 체크리스트를 만들어 하나씩 지워나가는 시각적 성취감을 활용하세요.",
            "미루기 습관의 최강자이므로 공부 의욕이 생기지 않는 날엔 5분만 책상에 앉아 가장 쉬운 문제집 한 페이지만 풀고 일어나는 규칙을 두세요.",
            "가사가 없는 자연의 백색 소음이나 잔잔한 뉴에이지 피아노 곡을 배경음으로 활용해 마음의 피로도를 낮추세요."
        ]
    },
    "INFP": {
        title: "나만의 세계를 그리는 '스토리텔러 학습자'",
        summary: "지식에 나만의 풍부한 스토리와 의미를 부여하여 완전히 내 것으로 소화해 내는 남다른 감수성의 소유자입니다.",
        characteristics: "단순 암기나 무조건 외우라는 식의 주입식 수업을 가장 힘들어합니다. 언어나 역사 등 인문학적 맥락에서 높은 이해도를 자랑하며, 자신이 공부하는 가치가 세상을 이롭게 하거나 자신의 자아 실현과 닿아 있을 때 불꽃같은 열정을 보여줍니다. 멘탈이 여려 시험 성적에 일희일비하여 심리적 슬럼프를 심하게 겪습니다.",
        tips: [
            "어려운 개념이나 공식을 단순 암기할 땐 본인만의 만화나 소설 속 설정처럼 상황극이나 비유 스토리를 창작해 보세요.",
            "꾸준한 계산이나 귀찮은 오답 정리의 연속은 힘드므로, '10분 타이머'를 켜고 딱 10분만 집중하고 쉬는 짧은 회전을 늘려가세요.",
            "성적이 떨어졌을 땐 나의 능력 자체를 의심하지 말고 '단순히 학습 방법의 시행착오일 뿐'이라고 선을 그어 내면을 지키세요."
        ]
    },
    "INTP": {
        title: "끝없이 탐구하는 '학문의 질문 탐험가'",
        summary: "남들이 '그냥 외워'라고 말하는 공식의 밑바닥 개념까지 집요하게 파고들어 원리를 끝끝내 파악해 내는 학자 타입입니다.",
        characteristics: "논리적 흐름이 매끄럽지 않은 수업이나 불친절한 교과서 설명에 불만을 품고 스스로 인터넷 구글링이나 심화 전공서를 찾아보기도 합니다. 어려운 킬러 수학 문제를 만나면 마치 퀴즈를 풀듯 쾌감을 느낍니다. 단점은 사소하고 뻔한 계산 문제나 단순 철자 암기에는 덤벙거리며 어이없는 실수를 저지릅니다.",
        tips: [
            "자신의 잦은 실수를 극복하기 위해 풀이 과정을 생략하지 않고 한 줄 한 줄 정서하여 검증하는 '풀이 시각화'를 철저히 하세요.",
            "마음 내키는 대로 진도를 빼기 쉬우므로, 매주 일요일 저녁에는 돌아오는 주에 반드시 완료할 최종 데드라인을 정하고 자제력을 발휘하세요.",
            "개념을 정리할 때 타인에게 말로 논리적으로 증명하듯 가르치며 학습 개념을 완전무결하게 다듬으세요."
        ]
    },
    "ESTP": {
        title: "두뇌 회전이 빠른 '실전 서바이벌 강자'",
        summary: "어려운 과제를 가볍게 돌파하는 임기응변 능력을 지녔으며, 경쟁과 게임을 통해 지식을 흡수하는 행동파입니다.",
        characteristics: "조용히 앉아서 교과서만 다독하는 정적인 지루함을 견디기 어려워합니다. 시험을 치르거나, 퀴즈 앱을 풀거나, 점수 내기 배틀을 벌이는 등 즉각적인 피드백과 역동성이 넘치는 공부 환경에서 압도적인 효율을 보입니다. 암기력이 뛰어나 벼락치기로 종종 평균 이상의 성과를 내지만 지속성이 약합니다.",
        tips: [
            "플래시 카드 앱(Quizlet 등)을 이용하여 이동 시간이나 틈새 시간에 모바일 퀴즈 형식으로 개념을 테스트하세요.",
            "암기를 할 때는 조용히 읽지 말고 방 안을 서성이며 말로 외치거나 벽에 화이트보드를 걸고 강의하듯 온몸을 쓰며 공부하세요.",
            "꾸준함이 생명인 과목은 '누적 공부 시간 배틀 앱'을 통해 친구들과 실시간 공부 경쟁을 붙여 승부욕을 공부로 전환하세요."
        ]
    },
    "ESFP": {
        title: "즐겁게 협동하는 '학급의 열정 메이커'",
        summary: "긍정적인 인간관계와 쾌활한 분위기 속에서 공부 의욕이 충전되며, 지루함을 흥미로운 놀이로 바꾸는 긍정주의자입니다.",
        characteristics: "혼자 꽉 막힌 독서실에서 종일 버티다간 집중력이 바닥나고 수면의 세계로 빠져듭니다. 친구들과 함께 캠스터디를 하거나 서로 감시해 주는 공부 방을 운영할 때 동기가 크게 유발됩니다. 칭찬에 약하며 본인의 노력과 성과를 주변에서 인정해 주고 격려해 줄 때 전력으로 질주합니다.",
        tips: [
            "공부 시작 전 친구들에게 오늘 공부할 계획을 메신저나 SNS로 공개 선언하고, 끝난 뒤 스톱워치를 인증해 강제성을 부여하세요.",
            "한 과목을 오래 붙잡으면 질리기 쉬우니 30분~45분 주기로 과목을 자주 전환해가며 뇌에 끊임없이 신선함을 주어야 합니다.",
            "공부할 때만큼은 휴대폰을 눈에 보이지 않는 먼 곳에 숨기거나 금고 앱을 써서 집중의 방해 요소를 차단하는 규칙을 세우세요."
        ]
    },
    "ENFP": {
        title: "아이디어가 넘치는 '열정 공부 크리에이터'",
        summary: "풍부한 호기심으로 새로운 주제에는 눈을 반짝이며 무섭게 파고들지만, 끝마무리를 짓는 세부 복습에서 종종 취약한 타입입니다.",
        characteristics: "지루한 숙제나 무조건적인 기계적 계산을 지옥처럼 여깁니다. 창의적인 아이디어를 구상하는 수행평가나 흥미진진한 토론식 발표 준비에는 전교 1등급 열정을 뿜어냅니다. 단점은 시작하는 힘은 백점이지만 끝을 맺는 끈기가 부족해 용두사미가 되기 쉽습니다.",
        tips: [
            "장대하고 거창한 목표보다는 오늘 당장 끝낼 수 있는 초소형 계획(마이크로 태스크) 5개를 세워 실천력을 강화하세요.",
            "공부가 재미없어질 땐 다양한 형광펜 색상을 변경해 필기 방식을 바꾸거나 스터디 카페의 좌석 위치를 변경해 신선함을 수급하세요.",
            "문제집을 여러 권 벌려놓지 말고, '한 권을 끝까지 풀기 전까지는 절대 다른 책을 사지 않는다'는 나만의 철칙을 고수하세요."
        ]
    },
    "ENTP": {
        title: "학습의 경계를 넘나드는 '브레인스토머'",
        summary: "정답의 고정관념을 거부하고 신박한 접근법과 뛰어난 잔머리(?)로 어려운 장벽을 전략적으로 넘는 스마트 학습자입니다.",
        characteristics: "반복적인 개념 따라 쓰기나 똑같은 난이도의 문제를 수백 개씩 풀어내야 하는 지루한 과제를 아주 싫어합니다. 내가 이해한 수준 높은 문제나 비법을 남들에게 설명하며 잘난 체(?)하는 과정에서 장기 기억으로 완벽히 각인시킵니다. 평소 공부를 미루다 시험 직전 엄청난 전략적 벼락치기를 꾀합니다.",
        tips: [
            "쉬운 문제를 반복하지 마세요. 고난도 수학, 융합 과학 등 킬러 개념을 중심으로 고차원적인 논리 논쟁을 벌여 흥미를 유발하세요.",
            "본인을 자극할 만한 만만치 않은 라이벌 친구를 정하고 '이번 모의시험 점수 내기'를 배틀 걸어 지적 자존심을 학습 엔진으로 쓰세요.",
            "기본 점수가 깎이지 않도록 교과서 구석에 숨은 사소한 암기 정보들도 무시하지 말고 시험 전날 밤엔 빠르게 훑어야 합니다."
        ]
    },
    "ESTJ": {
        title: "목표를 완벽히 타격하는 '공부사관학교 생도'",
        summary: "빈틈없는 플래너 관리와 단단한 자기 통제력으로 전 과목 완벽한 성적 밸런스를 구축해 내는 철저한 리더형입니다.",
        characteristics: "시간 단위, 분량 단위로 기재된 체계적인 스케줄에 따를 때 최고의 안정감을 느낍니다. 규율이 엄격하고 명확한 피드백을 주는 사설 학원이나 자습 통제형 스페이스에서 탁월한 적응력을 보입니다. 성실하고 악바리 기질이 있어 상위권에 늘 포진하지만, 뜻대로 안 풀리면 엄청난 분노를 느끼기도 합니다.",
        "tips": [
            "일주일 플래너를 짤 때 일요일 오후 3~4시간 정도는 의무적으로 빈칸으로 비워내어 멘탈 릴렉스 및 버퍼 타임으로 활용하세요.",
            "서술형이나 주관식 문제에서 열린 정답이나 예외 상황을 마주했을 때, 성급하게 오답이라 깎아내리기 전에 타인의 논리를 수용해 보세요.",
            "체력이 고갈되었는데도 독기로 스케줄을 완수하려다 몸이 망가질 수 있으니, 지칠 땐 꿀잠을 택하는 전략적 후퇴도 중요합니다."
        ]
    },
    "ESFJ": {
        title: "함께 성장하는 '학급의 따뜻한 리더'",
        summary: "선생님의 수업 리액션이 1등이며 성실한 수업 태도와 높은 친화력으로 내신 수행평가에서 탑을 달리는 협동형 우등생입니다.",
        characteristics: "선생님의 칭찬이나 눈빛, 학급 친구들의 공부 분위기 등 인간관계적 자극에 가장 민감합니다. 다른 친구들이 열심히 공부하는 스터디 그룹 안에 속해 있을 때 자극을 받아 펜을 쥡니다. 타인을 돕거나 고민을 상담해 주는 이타적 조력자 역할을 하면서도 정작 본인의 자습 진도가 밀려 낭패를 보기도 합니다.",
        tips: [
            "친구의 부탁이나 메신저 대화를 단호히 거절하는 법을 연습하고, 자습 중에는 휴대폰 알림을 완벽히 꺼두는 예약 시간을 설계하세요.",
            "친구들과 함께 모여 공부를 하되 '각자 1시간 자습 후 10분 수다'처럼 명확하게 선을 그어 공부 효율과 관계를 모두 챙기세요.",
            "타인의 객관적 평가보다도 스스로에 대해 고마움과 칭찬을 건네는 '매일 긍정 성찰 한 줄 쓰기'를 통해 자존감을 지켜내세요."
        ]
    },
    "ENFJ": {
        title: "선한 영향력을 꿈꾸는 '모두의 멘토'",
        summary: "공부의 목적이 개인의 영달을 넘어 세상을 이롭게 하거나 타인을 돕는 데 닿아 있는 다정하고 열정적인 이상주의자입니다.",
        characteristics: "모르는 문제가 생긴 친구에게 친절하고 알기 쉽게 원리를 풀어서 설명해 주는 공부 멘토링 역할을 아주 잘해냅니다. 이 과정에서 스스로 완벽한 지식 정립을 이루게 됩니다. 다만 학급 분위기가 어수선하거나 친구들 사이 불화가 생기면 감정적으로 휩쓸려 자습에 전혀 몰입하지 못하게 됩니다.",
        tips: [
            "하브루타 공부법(아무것도 모르는 인형이나 친구에게 논리적으로 처음부터 가르치듯 설명하며 복습하기)을 메인으로 사용하세요.",
            "남들의 고민이나 오답 질문을 받아주느라 내 공부 진도가 가로막히지 않게 '개인 자습 시간 사수하기' 알람을 세팅해 두세요.",
            "면학 분위기가 훼손된 공간에서는 단호히 자리를 피해 자신을 지켜줄 귀마개나 노이즈 캔슬링 이어폰을 꼭 챙기세요."
        ]
    },
    "ENTJ": {
        title: "정상을 정복하는 '학습계의 카리스마 야망가'",
        summary: "미래의 명확한 진로와 대입, 거대한 성공을 향해 중학생 때부터 자신만의 냉철한 공부 전략을 추진하는 타고난 리더입니다.",
        characteristics: "장기적인 학습 로드맵과 1등이 되겠다는 승부욕이 머릿속에 또렷이 박혀 있습니다. 부족한 과목이 있다면 본인이 판단하여 과감히 교재를 변경하거나 인강을 갈아치우는 등 주도적이고 과감한 학습 결단력을 보입니다. 결과가 만족스럽지 않을 때 좌절하는 대신 독기와 열정을 풀충전해 각성합니다.",
        tips: [
            "목표 지향적 성향이 강해 서두르다 문제의 발문(알맞은 것 vs 틀린 것)을 잘못 읽는 허무한 실수를 고치기 위한 '2회 정독' 습관을 들이세요.",
            "번아웃이 아주 깊고 거칠게 찾아올 위험이 높은 타입이므로, 하루 7시간 이상의 수면과 주기적인 유산소 운동을 의무화하세요.",
            "방 벽면이나 보드에 전체 시험 스케줄과 약점 과목 현황판을 큼직하게 붙여두고 시각적으로 전체 상황을 통제하는 것이 잘 맞습니다."
        ]
    }
};

const philosophyArchetypes = {
    "fun_internal": {
        title: "배움 자체를 즐기는 '현자 학습자'",
        comment: "성적이나 물질적인 보상(돈, 명예)과 상관없이 새로운 지식을 습득하고 스스로 지혜로운 사람이 되어가는 것 자체에서 가장 큰 카타르시스와 순수한 즐거움을 느낍니다. 억압받지 않는 환경에서 가장 창의적인 천재성을 발휘합니다. 때로는 현실적인 타협(시험 공부 요령 등)도 영리하게 챙기면 더욱 강력해질 것입니다."
    },
    "fun_external": {
        title: "즐거운 게임체인저 '야망 전략가'",
        comment: "공부와 학습 경쟁 자체를 일종의 레벨업 게임처럼 흥미롭게 즐길 수 있는 특별한 재능이 있습니다. 더불어 공부를 통해 쟁취할 성공, 멋진 직업, 높은 명예라는 열매도 함께 꿈꿉니다. 다만 시험 결과가 불만족스러울 때는 게임이 리셋된 듯한 지루함을 느낄 수 있으니 페이스 조절에 유념하세요."
    },
    "pain_internal": {
        title: "자아와 지혜를 닦는 '인내의 구도자'",
        comment: "공부를 해나가는 과정 자체는 몹시 힘들고 고단한 수양의 과정이라고 생각합니다. 그럼에도 불구하고, 요령을 피우기보다는 묵묵히 내면을 가꾸고 스스로 지식과 인격을 수양하여 완성도 높은 존재로 거듭나기 위해 인내하고 도전하는 단단하고 우직한 영혼의 소유자입니다. 성실함을 바탕으로 끝까지 완주할 힘이 있습니다."
    },
    "pain_external": {
        title: "목표를 향해 달리는 '현실적 의지 런너'",
        comment: "공부하는 매일매일이 때로는 괴롭고 피곤하지만, 본인의 빛나는 미래와 미래의 높은 스펙, 물질적 성공(직업, 부, 명예)이라는 확실한 보상을 얻기 위해 이 악물고 앞으로 달려 나가는 현실적이고 책임감이 강한 노력파입니다. 단기적으로 강력한 성과를 보이지만, 너무 자신을 혹사하지 않도록 휴식을 주어야 합니다."
    }
};

let currentSection = 'mbti'; // 'mbti' or 'philosophy'
let currentQuestionIndex = 0;
let mbtiScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
let philosophyScores = { fun: 0, pain: 0, internal: 0, external: 0 };

document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('intro-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const loadingScreen = document.getElementById('loading-screen');
    const resultScreen = document.getElementById('result-screen');
    
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    
    const questionCounter = document.getElementById('question-counter');
    const questionText = document.getElementById('question-text');
    const optionsList = document.getElementById('options-list');
    const progressBar = document.getElementById('progress-bar');
    const quizHeaderBadge = document.getElementById('quiz-header-badge');
    
    startBtn.addEventListener('click', () => {
        introScreen.classList.remove('active');
        quizScreen.classList.add('active');
        startQuiz();
    });
    
    restartBtn.addEventListener('click', () => {
        currentSection = 'mbti';
        currentQuestionIndex = 0;
        mbtiScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        philosophyScores = { fun: 0, pain: 0, internal: 0, external: 0 };
        resultScreen.classList.remove('active');
        introScreen.classList.add('active');
    });
    
    function startQuiz() {
        currentSection = 'mbti';
        currentQuestionIndex = 0;
        showQuestion();
    }
    
    function showQuestion() {
        let currentQuestion;
        let totalQuestions;
        let progressPercentage;
        
        if (currentSection === 'mbti') {
            currentQuestion = mbtiQuestions[currentQuestionIndex];
            totalQuestions = mbtiQuestions.length;
            progressPercentage = (currentQuestionIndex / (mbtiQuestions.length + philosophyQuestions.length)) * 100;
            quizHeaderBadge.textContent = "공부 MBTI 성향 진단";
            questionCounter.textContent = `성향 질문 ${currentQuestionIndex + 1} / ${mbtiQuestions.length}`;
        } else {
            currentQuestion = philosophyQuestions[currentQuestionIndex];
            totalQuestions = philosophyQuestions.length;
            progressPercentage = ((mbtiQuestions.length + currentQuestionIndex) / (mbtiQuestions.length + philosophyQuestions.length)) * 100;
            quizHeaderBadge.textContent = "나의 공부 철학 탐구";
            questionCounter.textContent = `철학 질문 ${currentQuestionIndex + 1} / ${philosophyQuestions.length}`;
        }
        
        progressBar.style.width = `${progressPercentage}%`;
        questionText.textContent = currentQuestion.text;
        
        // Render options
        optionsList.innerHTML = '';
        currentQuestion.options.forEach(option => {
            const optionCard = document.createElement('div');
            optionCard.className = 'option-card';
            optionCard.textContent = option.text;
            optionCard.addEventListener('click', () => handleOptionClick(option.value));
            optionsList.appendChild(optionCard);
        });
    }
    
    function handleOptionClick(value) {
        if (currentSection === 'mbti') {
            mbtiScores[value]++;
            currentQuestionIndex++;
            if (currentQuestionIndex >= mbtiQuestions.length) {
                // Move to philosophy section
                currentSection = 'philosophy';
                currentQuestionIndex = 0;
            }
            showQuestion();
        } else {
            philosophyScores[value]++;
            currentQuestionIndex++;
            if (currentQuestionIndex >= philosophyQuestions.length) {
                // Quiz completed
                progressBar.style.width = '100%';
                showLoading();
            } else {
                showQuestion();
            }
        }
    }
    
    function showLoading() {
        quizScreen.classList.remove('active');
        loadingScreen.classList.add('active');
        
        const loadingTexts = [
            "답변을 정밀 분석하고 있어요...",
            "너의 공부 성향 지도를 그리는 중...",
            "공부 철학과 가치관 매칭 중...",
            "맞춤형 공부 꿀팁과 처방전 작성 중!"
        ];
        
        const loadingTextEl = document.getElementById('loading-text');
        let textIndex = 0;
        
        const intervalId = setInterval(() => {
            textIndex = (textIndex + 1) % loadingTexts.length;
            loadingTextEl.textContent = loadingTexts[textIndex];
        }, 800);
        
        setTimeout(() => {
            clearInterval(intervalId);
            loadingScreen.classList.remove('active');
            displayResult();
        }, 3200);
    }
    
    function displayResult() {
        // Calculate Study MBTI
        const mbti = calculateMBTI();
        const mbtiResult = resultsData[mbti];
        
        // Calculate Study Philosophy Archetype
        const philosophyKey = calculatePhilosophy();
        const philosophyResult = philosophyArchetypes[philosophyKey];
        
        // Set MBTI details
        document.getElementById('mbti-tag').textContent = mbti;
        document.getElementById('mbti-title').textContent = mbtiResult.title;
        document.getElementById('mbti-summary').textContent = mbtiResult.summary;
        document.getElementById('mbti-characteristics').textContent = mbtiResult.characteristics;
        
        const tipsList = document.getElementById('mbti-tips');
        tipsList.innerHTML = '';
        mbtiResult.tips.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            tipsList.appendChild(li);
        });
        
        // Set Philosophy details
        document.getElementById('philosophy-tag').textContent = philosophyResult.title;
        document.getElementById('philosophy-comment').textContent = philosophyResult.comment;
        
        resultScreen.classList.add('active');
    }
    
    function calculateMBTI() {
        let mbti = '';
        mbti += mbtiScores.E >= mbtiScores.I ? 'E' : 'I';
        mbti += mbtiScores.S >= mbtiScores.N ? 'S' : 'N';
        mbti += mbtiScores.T >= mbtiScores.F ? 'T' : 'F';
        mbti += mbtiScores.J >= mbtiScores.P ? 'J' : 'P';
        return mbti;
    }
    
    function calculatePhilosophy() {
        const emotion = philosophyScores.fun >= philosophyScores.pain ? 'fun' : 'pain';
        const purpose = philosophyScores.internal >= philosophyScores.external ? 'internal' : 'external';
        return `${emotion}_${purpose}`;
    }
});
