// NỘI DUNG THẺ. Muốn sửa câu, nghĩa, ghi chú hoặc thêm chủ đề thì sửa file này.
// Mỗi thẻ: id (không đổi, không dùng lại, vì tiến độ học lưu theo id), s (mã chủ đề), a (đáp án), vi (nghĩa),
// n (ghi chú, có thể bỏ), q (câu gốc cần đổi, hoặc tình huống; có thể bỏ), qv (nghĩa của tình huống),
// steps (câu mẫu tách theo từng ý, dùng cho tình huống),
// from:'vi' (mặt trước là câu tiếng Việt, người học tự nói câu tiếng Hàn).
// Chủ đề có sẵn. {…} là phần cần nhớ; thẻ không có q thì mặt trước là câu a với phần {…} để trống.
const BASE=[{id:'kinh-ngu',s:'k',ko:'높임말',vi:'Đổi sang kính ngữ'},{id:'hoi-tham',s:'d',ko:'안부와 주문',vi:'Hỏi thăm và phục vụ'},{id:'nho-va',s:'n',ko:'부탁과 허락',vi:'Nhờ vả và xin phép'},
{id:'de-nghi',s:'m',ko:'제안과 허락',vi:'Rủ, đề nghị và xin phép',task:'Nói câu này bằng tiếng Hàn'},
{id:'tinh-huong',s:'t',ko:'상황별 대화',vi:'Tình huống thực tế',task:'Trong tình huống này, bạn sẽ nói gì?'}];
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
{id:29,s:'n',a:['휴대폰 배터리가 다 돼서 그러는데, 충전기 좀 {빌릴 수 있을까요}?'],vi:'Điện thoại tôi hết pin, cho tôi mượn sạc được không ạ?',n:'Hỏi mượn: -(으)ㄹ 수 있을까요? 빌리다 là mượn, 빌려주다 là cho mượn.'},
{id:30,s:'m',from:'vi',a:['사장님, 날씨가 정말 좋은데 잠깐 {산책하실까요}?','사장님, 날씨도 좋은데 산책 좀 {하시겠어요}?'],vi:'Sếp ơi, trời đẹp quá, mình đi dạo một chút không ạ?',n:'Rủ người trên: -(으)실까요? hoặc -(으)시겠어요? -(으)ㄴ데 nêu bối cảnh trước khi rủ.'},
{id:31,s:'m',from:'vi',a:['선생님, 많이 피곤해 보이시는데 좀 {쉬시는 게 어때요}?','잠깐 {쉬시지 그러세요}?','좀 {안 쉬어도 되나요}?','잠깐 {쉬실래요}?'],vi:'Cô trông mệt quá, hay là cô nghỉ một lát đi ạ?',n:'V는 게 어때요? là khuyên bảo dưới dạng hỏi ý kiến. V지 그래요? là khuyên nhủ, nghĩa là sao không... đi?'},
{id:32,s:'m',from:'vi',a:['약속 날짜를 금요일로 {바꿔도 될까요}?'],vi:'Mình đổi giờ hẹn sang thứ Sáu được không ạ?',n:'N을/를 N(으)로 바꾸다: đổi cái gì sang cái gì. 약속 날짜 là ngày hẹn, 약속 시간 là giờ hẹn.'},
{id:33,s:'m',from:'vi',a:['바쁘시면 제가 대신 메일 {보내 드릴게요}.','바쁘신 것 같은데, 제가 대신 메일 {보내 드릴까요}?'],vi:'Anh bận thì để em gửi email thay cho ạ.',n:'-아/어 드릴게요 là mình nhận làm giúp. -아/어 드릴까요? là hỏi xem người nghe có cần giúp không.'},
{id:34,s:'m',from:'vi',a:['제가 댁까지 {모셔다 드릴게요}.','댁까지 {모셔다 드릴까요}?'],vi:'Để em đưa cô về tận nhà ạ.',n:'댁 là kính ngữ của 집. 모셔다 드리다 là kính ngữ của 데려다주다.'},
{id:35,s:'m',from:'vi',a:['여기 {앉아도 될까요}?','여기 {앉아도 괜찮을까요}?'],vi:'Em ngồi ở đây được không ạ?',n:'Xin phép: -아/어도 될까요? hoặc -아/어도 괜찮을까요?'},
{id:36,s:'m',from:'vi',a:['여기에서 사진 {찍어도 될까요}?','여기에서 사진 {찍어도 괜찮아요}?'],vi:'Em chụp hình ở đây có được không ạ?',n:'-아/어도 괜찮아요? thân mật hơn -아/어도 될까요?'},
{id:37,s:'m',from:'vi',a:['몸이 좀 안 좋아서 그러는데, 오늘 일찍 {들어가 봐도 될까요}?','먼저 {퇴근해도 될까요}?'],vi:'Em hơi mệt, hôm nay em xin về sớm được không ạ?',n:'V아/어 보겠습니다 hoặc 볼게요 nghĩa là dạ, em xin phép...: 먼저 가 보겠습니다, 먼저 퇴근해 보겠습니다, 시작해 보겠습니다.'},
{id:38,s:'m',from:'vi',a:['저녁에 다시 {전화드려도 될까요}?'],vi:'Em gọi lại cho anh vào buổi tối được không ạ?',n:'전화드리다 là dạng khiêm nhường của 전화하다.'},
{id:39,s:'m',from:'vi',a:['한 가지만 더 {여쭤봐도 될까요}?','하나만 더 {여쭤봐도 돼요}?'],vi:'Em hỏi thêm một câu nữa được không ạ?',n:'여쭤보다 là dạng khiêm nhường của 물어보다. 될까요? lịch sự hơn 돼요?'},
{id:40,s:'m',from:'vi',a:['친구 한 명 더 {데려가도 될까요}?'],vi:'Em dẫn thêm một người bạn đi cùng được không ạ?',n:'데려가다 dùng cho bạn bè, người dưới. Với người trên dùng 모시고 가다.'},
{id:41,s:'m',from:'vi',a:['잘 못 들어서 그러는데, 다시 한번 {말씀해 주시겠어요}?'],vi:'Em nghe không rõ, anh nói lại một lần nữa được không ạ?',n:'-아/어서 그러는데 nêu lý do trước khi nhờ. 말씀하다 là kính ngữ của 말하다.'},
{id:42,s:'m',from:'vi',a:['차가 막혀서 10분쯤 늦을 것 같은데, 조금만 {기다려 주실 수 있을까요}?'],vi:'Em đang kẹt xe nên chắc trễ tầm mười phút, chị chờ em được không ạ?',n:'Có thể thay 조금만 bằng 좀. -(으)ㄹ 것 같은데 là chắc là..., dùng để báo trước rồi mới nhờ.'},
{id:43,s:'m',from:'vi',a:['선생님, 시간 되시면 이것 좀 {봐 주실 수 있을까요}?','선생님, 괜찮으시면 이 문제 좀 {봐 주시겠어요}?'],vi:'Nếu cô có thời gian thì cô xem giúp em bài này được không ạ?',n:'Mở lời nhẹ nhàng: 시간 되시면 là nếu có thời gian, 괜찮으시면 là nếu được.'},
{id:44,s:'m',from:'vi',a:['바쁘신 건 아는데, 오늘 안으로 자료 {보내 주실 수 있을까요}?','바쁘시겠지만 오늘 중으로 자료 좀 {부탁드려도 될까요}?'],vi:'Em biết anh bận, nhưng anh gửi em tài liệu trong hôm nay được không ạ?',n:'오늘 안으로 và 오늘 중으로 đều là trong hôm nay. 바쁘시겠지만 là chắc anh bận, nhưng...'},
{id:45,s:'m',from:'vi',a:['괜찮으시면 바로 {시작할까요}?','준비되셨으면 바로 {시작하시죠}.'],vi:'Nếu ok rồi thì mình bắt đầu luôn nha?',n:'-(으)시죠 là dạng rút gọn của -(으)시지요, dùng để đề nghị lịch sự.'},
{id:46,s:'m',from:'vi',a:['죄송하지만 오늘 저녁에는 약속이 있어서 {어려울 것 같아요}.','죄송하지만 오늘 저녁에는 선약이 있어서 {안 될 것 같아요}.'],vi:'Em xin lỗi, tối nay em có hẹn rồi nên chắc không được ạ.',n:'선약 là cuộc hẹn đã có từ trước. Ba cách từ chối khéo: 어려울 것 같아요, 안 될 것 같아요, 힘들 것 같습니다 (trang trọng hơn).'},
{id:47,s:'t',q:'몸이 아파서 오늘 수업에 못 갈 것 같아요. 수업 전에 선생님께 문자를 드려요.',qv:'Bạn bị ốm nên chắc không đi học được. Nhắn tin cho cô trước giờ học.',steps:[['Nói mình là ai', '선생님, 저 안나인데요.'], ['Lý do không đi được', '몸이 좀 안 좋아서 오늘 수업에 {못 들어갈 것 같아요}.'], ['Lời xin lỗi', '죄송합니다.'], ['Xin nghỉ', '오늘 수업은 {쉬어도 될까요}?']],a:['선생님, 저 안나인데요. 몸이 좀 안 좋아서 오늘 수업에 {못 들어갈 것 같아요}. 죄송합니다. 오늘 수업은 {쉬어도 될까요}?'],vi:'Cô ơi, em là Anna ạ. Em hơi mệt nên chắc hôm nay không vào học được. Em xin lỗi cô. Hôm nay em xin nghỉ được không ạ?',n:'Có thể thay 못 들어갈 것 같아요 bằng 못 들을 것 같아요.'},
{id:48,s:'t',q:'수업 시간을 바꾸고 싶어요. 선생님께 가능한지 여쭤보고 다른 시간을 제안해요.',qv:'Muốn đổi giờ học, hỏi cô và đề nghị giờ khác.',steps:[['Muốn đổi, hỏi có được không', '선생님, 혹시 수업 시간을 {바꿀 수 있을까요}?'], ['Đề nghị giờ khác', '괜찮으시면 토요일 오전은 {어떠세요}?']],a:['선생님, 혹시 수업 시간을 {바꿀 수 있을까요}? 괜찮으시면 토요일 오전은 {어떠세요}?','선생님, {다름이 아니라} 평일에 일이 생겨서요. 수업 시간을 저녁 8시로 {옮겨도 될까요}?'],vi:'Cô ơi, mình đổi giờ học được không ạ? Nếu được thì sáng thứ Bảy cô thấy sao ạ? / Cô ơi, chuyện là ngày thường em có việc. Em dời giờ học sang 8 giờ tối được không ạ?',n:'다름이 아니라 là cách mở lời trước khi vào chuyện chính.'},
{id:49,s:'t',q:'약속에 20분 늦을 것 같아요. 기다리는 거래처 직원에게 전화해요.',qv:'Bạn sẽ trễ hẹn 20 phút. Gọi cho nhân viên bên đối tác đang chờ.',steps:[['Mở lời', '여보세요, 저 안나입니다.'], ['Xin lỗi và lý do trễ', '정말 죄송한데 차가 막혀서'], ['Trễ bao lâu', '20분 정도 {늦을 것 같습니다}.'], ['Nhờ chờ', '잠시만 {기다려 주실 수 있을까요}?']],a:['여보세요, 저 안나입니다. 정말 죄송한데 차가 막혀서 20분 정도 {늦을 것 같습니다}. 잠시만 {기다려 주실 수 있을까요}?','괜찮으시면 먼저 {차 한잔하고 계시겠어요}? 제가 금방 가겠습니다.'],vi:'A lô, tôi là Anna. Thật xin lỗi, tôi bị kẹt xe nên chắc trễ khoảng 20 phút. Anh/chị chờ một chút được không ạ? / Nếu được, anh/chị dùng trà trước nhé? Tôi đến ngay ạ.',n:'-고 계시다 là kính ngữ của -고 있다.'},
{id:50,s:'t',q:'식당에서 예약한 시간을 30분 뒤로 바꾸고 싶어요. 식당에 전화해요.',qv:'Muốn lùi giờ đặt bàn ở nhà hàng 30 phút. Gọi cho nhà hàng.',steps:[['Tên và giờ đã đặt', '오늘 7시에 {예약한 안나인데요}.'], ['Giờ muốn đổi, hỏi có được không', '혹시 30분 뒤로 {바꿀 수 있을까요}?']],a:['오늘 7시에 {예약한 안나인데요}. 혹시 30분 뒤로 {바꿀 수 있을까요}?','예약 시간을 7시 반으로 {변경하고 싶은데 가능할까요}?'],vi:'Tôi là Anna, đã đặt bàn 7 giờ hôm nay. Tôi lùi lại 30 phút được không ạ? / Tôi muốn đổi giờ đặt bàn sang 7 giờ rưỡi, có được không ạ?',n:'변경하다 trang trọng hơn 바꾸다.'},
{id:51,s:'t',q:'카페에서 자리를 옮기고 싶어요. 직원에게 말해요.',qv:'Muốn đổi chỗ ngồi ở quán cà phê. Nói với nhân viên.',steps:[['Gọi nhân viên', '저기요,'], ['Chỗ mình muốn, xin phép', '혹시 저쪽 자리로 {옮겨도 될까요}?']],a:['저기요, 혹시 저쪽 자리로 {옮겨도 될까요}?','여기가 좀 추워서 그러는데, 자리 좀 {바꿔 주실 수 있을까요}?'],vi:'Anh/chị ơi, tôi chuyển sang chỗ đằng kia được không ạ? / Chỗ này hơi lạnh, anh/chị đổi chỗ giúp tôi được không ạ?',n:'Mình tự làm thì xin phép: -아/어도 될까요? Nhờ nhân viên đổi giúp thì dùng -아/어 주실 수 있을까요?'},
{id:52,s:'t',q:'옆집 소리가 밤늦게까지 커요. 옆집 분께 부드럽게 말해요.',qv:'Nhà bên cạnh ồn đến khuya. Nói nhẹ nhàng với họ.',steps:[['Nói mình là ai', '안녕하세요, 옆집 사는 사람인데요.'], ['Lời đệm', '죄송하지만'], ['Tình huống', '소리가 좀 크게 들려서요.'], ['Lời nhờ nhẹ nhàng', '조금만 {조용히 해 주시면 감사하겠습니다}.']],a:['안녕하세요, 옆집 사는 사람인데요. 죄송하지만 소리가 좀 크게 들려서요. 조금만 {조용히 해 주시면 감사하겠습니다}.'],vi:'Xin chào, tôi sống ở nhà bên cạnh. Xin lỗi, tiếng ồn nghe hơi lớn ạ. Anh/chị giữ yên lặng một chút thì tôi rất cảm ơn.',n:'-(으)시면 감사하겠습니다 là cách nhờ nhẹ nhàng, nghĩa là nếu anh/chị... thì tôi rất cảm ơn. Dễ nghe hơn câu ra lệnh.'}
];
for(const t of BASE){t.cards=CARDS.filter(c=>c.s===t.s);for(const c of t.cards)c.task=t.task}

// Âm thanh: audio/<id>.mp3 và audio-slow/<id>.mp3. Thẻ không có file thì dùng giọng đọc của máy.
const HAS_AUDIO=CARDS.filter(c=>c.id<=52).map(c=>c.id);
window.AUDIO=Object.fromEntries(HAS_AUDIO.map(i=>[i,`audio/${i}.mp3`]));
window.SLOW=Object.fromEntries(HAS_AUDIO.map(i=>[i,`audio-slow/${i}.mp3`]));
// Từ thẻ 30, các cách nói khác có file riêng: audio/<id>-2.mp3, audio/<id>-3.mp3...
window.ALT=Object.fromEntries(CARDS.filter(c=>c.id>=30).map(c=>[c.id,c.a.slice(1).map((_,i)=>`audio/${c.id}-${i+2}.mp3`)]));
