// NỘI DUNG THẺ. Muốn sửa câu, nghĩa, ghi chú hoặc thêm chủ đề thì sửa file này.
// Mỗi thẻ: id (không đổi, không dùng lại, vì tiến độ học lưu theo id), s (mã chủ đề), a (đáp án), vi (nghĩa),
// n (ghi chú, có thể bỏ), q (câu gốc cần đổi, có thể bỏ).
// Chủ đề có sẵn. {…} là phần cần nhớ; thẻ không có q thì mặt trước là câu a với phần {…} để trống.
const BASE=[{id:'kinh-ngu',s:'k',ko:'높임말',vi:'Đổi sang kính ngữ'},{id:'hoi-tham',s:'d',ko:'안부와 주문',vi:'Hỏi thăm và phục vụ'},{id:'nho-va',s:'n',ko:'부탁과 허락',vi:'Nhờ vả và xin phép'}];
const CARDS=[
{id:1,s:'k',q:'팀장님, 잠깐 물어봐도 돼?',a:['팀장님, 잠깐 {여쭤봐도 될까요}?'],vi:'Trưởng nhóm ơi, em hỏi một chút được không ạ?',n:'물어보다 đổi thành 여쭤보다 khi mình hỏi người trên. -아/어도 돼? đổi thành -아/어도 될까요?'},
{id:2,s:'k',q:'사장님, 이제 밥 먹으러 가자!',a:['사장님, 이제 {식사하러 가시지요}!'],vi:'Giám đốc ơi, giờ mình đi dùng bữa thôi ạ!',n:'밥 먹다 đổi thành 식사하다. Không dùng -자 với người trên, thay bằng -(으)시지요.'},
{id:3,s:'k',q:'할머니가 요즘 좀 아파.',a:['할머니{께서} 요즘 좀 {편찮으세요}.'],vi:'Dạo này bà hơi mệt ạ.',n:'이/가 đổi thành 께서. Người trên bị ốm dùng 편찮으시다. Khi chỉ đau một bộ phận thì dùng 아프시다: 허리가 아프세요.'},
{id:4,s:'k',q:'아버지가 신문을 읽어요.',a:['아버지{께서} 신문을 {읽으세요}.'],vi:'Bố đang đọc báo.',n:'Gốc động từ có patchim thì thêm -으시-: 읽다, 읽으시다, 읽으세요.'},
{id:5,s:'k',q:'사장님이 오전에 회의를 했어요.',a:['사장님{께서} 오전에 회의를 {하셨어요}.'],vi:'Giám đốc đã họp vào buổi sáng.',n:'Quá khứ kính ngữ: -(으)시- + -었어요 thành -(으)셨어요.'},
{id:6,s:'k',q:'선생님이 곧 도착할 거예요.',a:['선생님{께서} 곧 {도착하실} 거예요.'],vi:'Thầy/cô sắp đến nơi rồi.',n:'Tương lai kính ngữ: -(으)ㄹ 거예요 đổi thành -(으)실 거예요.'},
{id:7,s:'k',q:'사장님은 서울에 살아요.',a:['사장님{께서는} 서울에 {사세요}.'],vi:'Giám đốc sống ở Seoul.',n:'은/는 đổi thành 께서는. 살다 rụng ㄹ trước -시-: 사시다, 사세요.'},
{id:8,s:'k',q:'이쪽으로 갈까요?',a:['이쪽으로 {가실까요}?'],vi:'Mời anh/chị đi lối này ạ.',n:'-(으)실까요? dùng để mời hoặc hướng dẫn người trên, khách hàng.'},
{id:9,s:'k',q:'선생님, 어디 가고 싶어요?',a:['선생님, 어디 가고 {싶으세요}?'],vi:'Thầy/cô muốn đi đâu ạ?',n:'Với -고 싶다, -으시- gắn vào 싶다, không gắn vào 가다.'},
{id:10,s:'k',q:'선생님은 바쁘지 않아요?',a:['선생님은 바쁘지 {않으세요}?'],vi:'Thầy/cô không bận ạ?',n:'Với -지 않다, -으시- gắn vào 않다: 않으세요.'},
{id:11,s:'k',q:'선생님한테 물어볼게요.',a:['선생님{께 여쭤볼게요}.'],vi:'Em sẽ hỏi thầy/cô ạ.',n:'한테 đổi thành 께. Người hỏi là mình nên dùng từ khiêm nhường 여쭤보다, không thêm -시-.'},
{id:12,s:'k',q:'내일 교수님을 만날 거예요.',a:['내일 교수님을 {뵐} 거예요.'],vi:'Ngày mai em sẽ gặp giáo sư.',n:'만나다 đổi thành 뵙다 khi gặp người trên. Trước -(으)ㄹ dùng dạng 뵈-: 뵐 거예요.'},
{id:13,s:'k',q:'어머니한테 선물을 줬어요.',a:['어머니{께} 선물을 {드렸어요}.'],vi:'Em đã tặng quà cho mẹ.',n:'한테 đổi thành 께, 주다 đổi thành 드리다 khi người nhận là người trên.'},
{id:14,s:'k',q:'선생님은 내일 약속이 있어요?',a:['선생님은 내일 약속이 {있으세요}?'],vi:'Ngày mai thầy/cô có hẹn không ạ?',n:'Có đồ vật, lịch hẹn, thời gian thì dùng 있으시다. 계시다 chỉ dùng khi nói người đó đang ở đâu.'},
{id:15,s:'k',q:'먼저 시작해요.',a:['먼저 {시작하시지요}.','먼저 {시작하실까요}?'],vi:'Mình bắt đầu trước nhé.',n:'Hai cách rủ lịch sự: -(으)시지요 là đề nghị nhẹ, -(으)실까요? là hỏi ý người nghe.'},
{id:16,s:'d',a:['실례가 안 된다면 연세가 {어떻게 되세요}?'],vi:'Nếu không phiền, cho cháu hỏi bác bao nhiêu tuổi ạ?',n:'연세 là kính ngữ của 나이. Mẫu 어떻게 되세요? cũng dùng để hỏi tên: 성함이 어떻게 되세요?'},
{id:17,s:'d',a:['혹시 식사{하셨어요}?'],vi:'Anh/chị đã dùng bữa chưa ạ?',n:'Câu hỏi thăm quen thuộc. 식사하셨어요? lịch sự hơn 밥 먹었어요?'},
{id:18,s:'d',a:['어서 오세요. 주문 도와{드릴까요}?'],vi:'Xin mời vào. Em giúp anh/chị gọi món nhé?',n:'-아/어 드릴까요? dùng khi mình đề nghị làm giúp người nghe.'},
{id:19,s:'d',a:['결제는 {어떻게 하시겠어요}?'],vi:'Anh/chị muốn thanh toán bằng cách nào ạ?',n:'-(으)시겠어요? hỏi ý định của người nghe một cách lịch sự.'},
{id:20,s:'n',a:['저기요, 메뉴판 좀 {주시겠어요}?'],vi:'Anh/chị ơi, cho tôi xin thực đơn được không ạ?',n:'Xin đồ vật: danh từ + 좀 주시겠어요?'},
{id:21,s:'n',a:['죄송하지만, 조금만 천천히 {말씀해 주시겠어요}?'],vi:'Xin lỗi, anh/chị nói chậm lại một chút được không ạ?',n:'말하다 đổi thành 말씀하다. Nhờ người khác làm: -아/어 주시겠어요?'},
{id:22,s:'n',q:'화장실 어디에 있어요?',a:['{실례지만} 화장실이 어디에 {있는지 알 수 있을까요}?'],vi:'Xin lỗi, cho tôi hỏi nhà vệ sinh ở đâu ạ?',n:'Hỏi gián tiếp: câu hỏi + -는지 알 수 있을까요? Mở đầu bằng 실례지만 cho lịch sự.'},
{id:23,s:'n',a:['방이 좀 답답해서 그러는데, 창문 좀 {열어도 될까요}?'],vi:'Phòng hơi ngột ngạt, tôi mở cửa sổ được không ạ?',n:'Xin phép tự làm: -아/어도 될까요? Nếu nhờ người khác mở giúp: 열어 주실 수 있을까요?'},
{id:24,s:'n',a:['선생님, 잠깐 질문 하나 {드려도 될까요}?'],vi:'Thầy/cô ơi, em hỏi một câu được không ạ?',n:'Kính ngữ: 질문을 드리다, nghĩa là đặt câu hỏi cho người trên.'},
{id:25,s:'n',a:['오늘 일정이 좀 있어서 그러는데, 내일 {가도 될까요}?'],vi:'Hôm nay tôi có chút việc, ngày mai tôi đến được không ạ?',n:'Nêu lý do trước cho lịch sự: -아/어서 그러는데, rồi mới xin phép.'},
{id:26,s:'n',a:['제가 한국어가 아직 서툴러서 그러는데, {천천히 말씀해 주세요}.'],vi:'Tiếng Hàn của tôi còn kém, xin anh/chị nói chậm giúp ạ.',n:'서투르다 thành 서툴러서 (bất quy tắc 르). Muốn mềm hơn thì đổi 주세요 thành 주시겠어요?'},
{id:27,s:'n',a:['제가 지금 좀 급해서 그러는데, 먼저 나가 {봐도 될까요}?'],vi:'Bây giờ tôi hơi gấp, tôi xin phép ra trước được không ạ?',n:'나가 보다 là cách nói nhẹ khi xin phép rời đi.'},
{id:28,s:'n',a:['짐이 좀 많아서 그러는데, 여기 잠시 {맡겨도 될까요}?'],vi:'Tôi hơi nhiều hành lý, gửi tạm ở đây được không ạ?',n:'맡기다 là gửi nhờ người khác giữ. 맡기 + 어도 thành 맡겨도.'},
{id:29,s:'n',a:['휴대폰 배터리가 다 돼서 그러는데, 충전기 좀 {빌릴 수 있을까요}?'],vi:'Điện thoại tôi hết pin, cho tôi mượn sạc được không ạ?',n:'Hỏi mượn: -(으)ㄹ 수 있을까요? 빌리다 là mượn, 빌려주다 là cho mượn.'}
];
for(const t of BASE)t.cards=CARDS.filter(c=>c.s===t.s);

// Âm thanh: audio/<id>.mp3 và audio-slow/<id>.mp3. Thẻ không có file thì dùng giọng đọc của máy.
const HAS_AUDIO=CARDS.filter(c=>c.id<=29).map(c=>c.id);
window.AUDIO=Object.fromEntries(HAS_AUDIO.map(i=>[i,`audio/${i}.mp3`]));
window.SLOW=Object.fromEntries(HAS_AUDIO.map(i=>[i,`audio-slow/${i}.mp3`]));
