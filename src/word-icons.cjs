// Pictograms are tied to an explicit dictionary sense, not to the topic.
const {content}=require('./study-content.cjs');
const normalize=s=>String(s||'').normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
const curated={
  "actor": [
    "diễn viên",
    "🎭"
  ],
  "actress": [
    "nữ diễn viên",
    "🎭"
  ],
  "drama": [
    "kịch",
    "🎭"
  ],
  "theatre": [
    "rạp hát",
    "🎭"
  ],
  "art": [
    "nghệ thuật",
    "🎨"
  ],
  "artist": [
    "nghệ sĩ",
    "🎨"
  ],
  "painting": [
    "bức tranh",
    "🎨"
  ],
  "draw": [
    "vẽ",
    "🎨"
  ],
  "drawing": [
    "bản vẽ",
    "🎨"
  ],
  "painter": [
    "họa sĩ",
    "🎨"
  ],
  "picture": [
    "bức tranh",
    "🖼️"
  ],
  "image": [
    "hình ảnh",
    "🖼️"
  ],
  "photo": [
    "ảnh",
    "📷"
  ],
  "photograph": [
    "bức ảnh",
    "📷"
  ],
  "camera": [
    "máy ảnh",
    "📷"
  ],
  "photography": [
    "nhiếp ảnh",
    "📷"
  ],
  "film": [
    "phim",
    "🎬"
  ],
  "movie": [
    "phim",
    "🎬"
  ],
  "cinema": [
    "rạp chiếu phim",
    "🎬"
  ],
  "music": [
    "âm nhạc",
    "🎵"
  ],
  "song": [
    "bài hát",
    "🎵"
  ],
  "singing": [
    "ca hát",
    "🎵"
  ],
  "sing": [
    "hát",
    "🎵"
  ],
  "musician": [
    "nhạc sĩ",
    "🎵"
  ],
  "jazz": [
    "nhạc jazz",
    "🎵"
  ],
  "guitar": [
    "đàn ghi-ta",
    "🎸"
  ],
  "piano": [
    "đàn piano",
    "🎹"
  ],
  "singer": [
    "ca sĩ",
    "🎤"
  ],
  "concert": [
    "buổi hòa nhạc",
    "🎤"
  ],
  "dance": [
    "nhảy",
    "💃"
  ],
  "dancer": [
    "vũ công",
    "💃"
  ],
  "dancing": [
    "khiêu vũ",
    "💃"
  ],
  "library": [
    "thư viện",
    "📚"
  ],
  "book": [
    "sách",
    "📖"
  ],
  "read": [
    "đọc",
    "📖"
  ],
  "reading": [
    "việc đọc",
    "📖"
  ],
  "reader": [
    "độc giả",
    "📖"
  ],
  "write": [
    "viết",
    "✍️"
  ],
  "writing": [
    "viết lách",
    "✍️"
  ],
  "writer": [
    "nhà văn",
    "✍️"
  ],
  "author": [
    "tác giả",
    "✍️"
  ],
  "newspaper": [
    "báo",
    "📰"
  ],
  "news": [
    "tin tức",
    "📰"
  ],
  "journalist": [
    "nhà báo",
    "📰"
  ],
  "reporter": [
    "phóng viên",
    "📰"
  ],
  "note": [
    "ghi chú",
    "📝"
  ],
  "notebook": [
    "vở",
    "📝"
  ],
  "homework": [
    "bài tập về nhà",
    "📝"
  ],
  "essay": [
    "bài tiểu luận",
    "📝"
  ],
  "exam": [
    "kỳ thi",
    "📝"
  ],
  "list": [
    "danh sách",
    "📋"
  ],
  "task": [
    "nhiệm vụ",
    "📋"
  ],
  "plan": [
    "kế hoạch",
    "📋"
  ],
  "report": [
    "báo cáo",
    "📋"
  ],
  "letter": [
    "lá thư",
    "✉️"
  ],
  "mail": [
    "thư từ",
    "✉️"
  ],
  "email": [
    "thư điện tử",
    "📧"
  ],
  "chat": [
    "trò chuyện",
    "💬"
  ],
  "dialogue": [
    "đối thoại",
    "💬"
  ],
  "conversation": [
    "cuộc trò chuyện",
    "💬"
  ],
  "comment": [
    "bình luận",
    "💬"
  ],
  "message": [
    "tin nhắn",
    "💬"
  ],
  "discussion": [
    "cuộc thảo luận",
    "💬"
  ],
  "talk": [
    "cuộc nói chuyện",
    "💬"
  ],
  "question": [
    "câu hỏi",
    "❓"
  ],
  "idea": [
    "ý tưởng",
    "💡"
  ],
  "school": [
    "trường học",
    "🏫"
  ],
  "class": [
    "lớp học",
    "🏫"
  ],
  "classroom": [
    "lớp học",
    "🏫"
  ],
  "college": [
    "trường đại học",
    "🎓"
  ],
  "university": [
    "trường đại học",
    "🎓"
  ],
  "education": [
    "giáo dục",
    "🎓"
  ],
  "student": [
    "học sinh",
    "🧑‍🎓"
  ],
  "teacher": [
    "giáo viên",
    "🧑‍🏫"
  ],
  "instructor": [
    "giảng viên",
    "🧑‍🏫"
  ],
  "professor": [
    "giáo sư",
    "🧑‍🏫"
  ],
  "teach": [
    "dạy",
    "🧑‍🏫"
  ],
  "teaching": [
    "việc giảng dạy",
    "🧑‍🏫"
  ],
  "pen": [
    "bút mực",
    "🖊️"
  ],
  "pencil": [
    "bút chì",
    "✏️"
  ],
  "paper": [
    "giấy",
    "📄"
  ],
  "page": [
    "trang",
    "📄"
  ],
  "document": [
    "tài liệu",
    "📄"
  ],
  "folder": [
    "thư mục",
    "📁"
  ],
  "file": [
    "tệp",
    "📁"
  ],
  "chart": [
    "biểu đồ",
    "📊"
  ],
  "dictionary": [
    "từ điển",
    "📕"
  ],
  "number": [
    "số",
    "🔢"
  ],
  "mathematics": [
    "toán học",
    "🔢"
  ],
  "maths": [
    "toán học",
    "🔢"
  ],
  "baby": [
    "em bé",
    "👶"
  ],
  "child": [
    "trẻ em",
    "👶"
  ],
  "kid": [
    "đứa trẻ",
    "👶"
  ],
  "boy": [
    "cậu bé",
    "👦"
  ],
  "son": [
    "con trai",
    "👦"
  ],
  "girl": [
    "con gái",
    "👧"
  ],
  "daughter": [
    "con gái",
    "👧"
  ],
  "man": [
    "đàn ông",
    "👨"
  ],
  "dad": [
    "bố",
    "👨"
  ],
  "father": [
    "cha",
    "👨"
  ],
  "husband": [
    "chồng",
    "👨"
  ],
  "brother": [
    "anh em trai",
    "👨"
  ],
  "uncle": [
    "chú bác",
    "👨"
  ],
  "woman": [
    "phụ nữ",
    "👩"
  ],
  "mother": [
    "mẹ",
    "👩"
  ],
  "mum": [
    "mẹ",
    "👩"
  ],
  "wife": [
    "vợ",
    "👩"
  ],
  "sister": [
    "chị em gái",
    "👩"
  ],
  "aunt": [
    "cô dì",
    "👩"
  ],
  "grandfather": [
    "ông",
    "👴"
  ],
  "grandmother": [
    "bà",
    "👵"
  ],
  "family": [
    "gia đình",
    "👪"
  ],
  "parent": [
    "cha mẹ",
    "👪"
  ],
  "grandparent": [
    "ông bà",
    "👪"
  ],
  "relative": [
    "họ hàng",
    "👪"
  ],
  "team": [
    "đội",
    "👥"
  ],
  "group": [
    "nhóm",
    "👥"
  ],
  "crowd": [
    "đám đông",
    "👥"
  ],
  "people": [
    "mọi người",
    "👥"
  ],
  "friend": [
    "bạn bè",
    "🤝"
  ],
  "agree": [
    "đồng ý",
    "🤝"
  ],
  "couple": [
    "cặp đôi",
    "💑"
  ],
  "boyfriend": [
    "bạn trai",
    "💑"
  ],
  "girlfriend": [
    "bạn gái",
    "💑"
  ],
  "marry": [
    "kết hôn",
    "💍"
  ],
  "wedding": [
    "đám cưới",
    "💍"
  ],
  "ring": [
    "nhẫn",
    "💍"
  ],
  "person": [
    "người",
    "🧑"
  ],
  "teenager": [
    "thiếu niên",
    "🧑"
  ],
  "guy": [
    "anh chàng",
    "🧑"
  ],
  "lady": [
    "quý cô",
    "🧑"
  ],
  "king": [
    "vua",
    "👑"
  ],
  "queen": [
    "nữ hoàng",
    "👑"
  ],
  "doctor": [
    "bác sĩ",
    "🧑‍⚕️"
  ],
  "nurse": [
    "y tá",
    "🧑‍⚕️"
  ],
  "tooth": [
    "răng",
    "🦷"
  ],
  "dentist": [
    "nhà sĩ",
    "🦷"
  ],
  "hospital": [
    "bệnh viện",
    "🏥"
  ],
  "medicine": [
    "thuốc",
    "💊"
  ],
  "blood": [
    "máu",
    "🩸"
  ],
  "bone": [
    "xương",
    "🦴"
  ],
  "brain": [
    "não",
    "🧠"
  ],
  "heart": [
    "tim",
    "🫀"
  ],
  "eye": [
    "mắt",
    "👁️"
  ],
  "ear": [
    "tai",
    "👂"
  ],
  "hear": [
    "nghe",
    "👂"
  ],
  "listen": [
    "nghe",
    "👂"
  ],
  "nose": [
    "mũi",
    "👃"
  ],
  "smell": [
    "mùi",
    "👃"
  ],
  "mouth": [
    "miệng",
    "👄"
  ],
  "hand": [
    "bàn tay",
    "✋"
  ],
  "arm": [
    "cánh tay",
    "💪"
  ],
  "muscle": [
    "cơ",
    "💪"
  ],
  "leg": [
    "chân",
    "🦵"
  ],
  "knee": [
    "đầu gối",
    "🦵"
  ],
  "foot": [
    "bàn chân",
    "🦶"
  ],
  "ankle": [
    "mắt cá chân",
    "🦶"
  ],
  "fever": [
    "sốt",
    "🌡️"
  ],
  "temperature": [
    "nhiệt độ",
    "🌡️"
  ],
  "afraid": [
    "sợ hãi",
    "😨"
  ],
  "scared": [
    "sợ",
    "😨"
  ],
  "fear": [
    "sợ hãi",
    "😨"
  ],
  "angry": [
    "tức giận",
    "😡"
  ],
  "happy": [
    "vui",
    "😃"
  ],
  "smile": [
    "mỉm cười",
    "😃"
  ],
  "laugh": [
    "cười",
    "😃"
  ],
  "laughter": [
    "tiếng cười",
    "😃"
  ],
  "sad": [
    "buồn",
    "😢"
  ],
  "cry": [
    "khóc",
    "😢"
  ],
  "sleep": [
    "ngủ",
    "😴"
  ],
  "tired": [
    "mệt",
    "😴"
  ],
  "calm": [
    "bình tĩnh",
    "😌"
  ],
  "relax": [
    "thư giãn",
    "😌"
  ],
  "sick": [
    "ốm",
    "😷"
  ],
  "illness": [
    "bệnh tật",
    "😷"
  ],
  "flu": [
    "cúm",
    "😷"
  ],
  "surprise": [
    "sự bất ngờ",
    "😮"
  ],
  "excited": [
    "phấn khích",
    "😮"
  ],
  "bored": [
    "chán",
    "😐"
  ],
  "love": [
    "yêu",
    "❤️"
  ],
  "birthday": [
    "sinh nhật",
    "🎉"
  ],
  "party": [
    "bữa tiệc",
    "🎉"
  ],
  "celebrate": [
    "kỷ niệm",
    "🎉"
  ],
  "festival": [
    "lễ hội",
    "🎊"
  ],
  "gift": [
    "quà",
    "🎁"
  ],
  "prize": [
    "giải thưởng",
    "🏆"
  ],
  "award": [
    "giải thưởng",
    "🏆"
  ],
  "win": [
    "thắng",
    "🏆"
  ],
  "winner": [
    "người chiến thắng",
    "🏆"
  ],
  "football": [
    "bóng đá",
    "⚽"
  ],
  "soccer": [
    "bóng đá",
    "⚽"
  ],
  "goal": [
    "bàn thắng",
    "⚽"
  ],
  "basketball": [
    "bóng rổ",
    "🏀"
  ],
  "badminton": [
    "cầu lông",
    "🏸"
  ],
  "tennis": [
    "quần vợt",
    "🎾"
  ],
  "racket": [
    "vợt",
    "🎾"
  ],
  "volleyball": [
    "bóng chuyền",
    "🏐"
  ],
  "boxing": [
    "quyền anh",
    "🥊"
  ],
  "chess": [
    "cờ vua",
    "♟️"
  ],
  "golf": [
    "gôn",
    "⛳"
  ],
  "hockey": [
    "môn khúc côn cầu",
    "🏒"
  ],
  "running": [
    "chạy bộ",
    "🏃"
  ],
  "runner": [
    "người chạy",
    "🏃"
  ],
  "race": [
    "cuộc đua",
    "🏃"
  ],
  "cycling": [
    "đạp xe",
    "🚴"
  ],
  "swimming": [
    "bơi lội",
    "🏊"
  ],
  "swim": [
    "bơi",
    "🏊"
  ],
  "gym": [
    "phòng tập thể dục",
    "🏋️"
  ],
  "exercise": [
    "thể dục",
    "🏋️"
  ],
  "skiing": [
    "trượt tuyết",
    "⛷️"
  ],
  "game": [
    "trò chơi",
    "🎮"
  ],
  "target": [
    "mục tiêu",
    "🎯"
  ],
  "circle": [
    "hình tròn",
    "⚪"
  ],
  "centre": [
    "trung tâm",
    "◎"
  ],
  "apple": [
    "quả táo",
    "🍎"
  ],
  "banana": [
    "quả chuối",
    "🍌"
  ],
  "orange": [
    "quả cam",
    "🍊"
  ],
  "grape": [
    "quả nho",
    "🍇"
  ],
  "watermelon": [
    "dưa hấu",
    "🍉"
  ],
  "lemon": [
    "chanh",
    "🍋"
  ],
  "carrot": [
    "cà rốt",
    "🥕"
  ],
  "tomato": [
    "cà chua",
    "🍅"
  ],
  "onion": [
    "hành tây",
    "🧅"
  ],
  "potato": [
    "khoai tây",
    "🥔"
  ],
  "vegetable": [
    "rau củ",
    "🥬"
  ],
  "bread": [
    "bánh mì",
    "🍞"
  ],
  "breakfast": [
    "bữa sáng",
    "🥐"
  ],
  "sandwich": [
    "bánh mì kẹp",
    "🥪"
  ],
  "rice": [
    "cơm",
    "🍚"
  ],
  "noodle": [
    "mì",
    "🍜"
  ],
  "salad": [
    "món salad",
    "🥗"
  ],
  "soup": [
    "súp",
    "🍲"
  ],
  "meal": [
    "bữa ăn",
    "🍽️"
  ],
  "lunch": [
    "bữa trưa",
    "🍽️"
  ],
  "dinner": [
    "bữa tối",
    "🍽️"
  ],
  "food": [
    "thức ăn",
    "🍽️"
  ],
  "meat": [
    "thịt",
    "🥩"
  ],
  "beef": [
    "thịt bò",
    "🥩"
  ],
  "chicken": [
    "thịt gà",
    "🍗"
  ],
  "pork": [
    "thịt heo",
    "🥓"
  ],
  "fish": [
    "cá",
    "🐟"
  ],
  "egg": [
    "trứng",
    "🥚"
  ],
  "cheese": [
    "phô mai",
    "🧀"
  ],
  "butter": [
    "bơ",
    "🧈"
  ],
  "chocolate": [
    "sô-cô-la",
    "🍫"
  ],
  "cake": [
    "bánh ngọt",
    "🍰"
  ],
  "biscuit": [
    "bánh quy",
    "🍪"
  ],
  "ice cream": [
    "kem",
    "🍨"
  ],
  "salt": [
    "muối",
    "🧂"
  ],
  "milk": [
    "sữa",
    "🥛"
  ],
  "coffee": [
    "cà phê",
    "☕"
  ],
  "cafe": [
    "cà phê",
    "☕"
  ],
  "tea": [
    "trà",
    "🍵"
  ],
  "juice": [
    "nước ép",
    "🧃"
  ],
  "water": [
    "nước",
    "💧"
  ],
  "wine": [
    "rượu vang",
    "🍷"
  ],
  "ice": [
    "băng",
    "🧊"
  ],
  "drink": [
    "đồ uống",
    "🥤"
  ],
  "jam": [
    "mứt",
    "🫙"
  ],
  "nut": [
    "hạt",
    "🥜"
  ],
  "bean": [
    "đậu",
    "🫘"
  ],
  "bowl": [
    "cái tô",
    "🥣"
  ],
  "fork": [
    "nĩa",
    "🍴"
  ],
  "spoon": [
    "thìa",
    "🥄"
  ],
  "dish": [
    "đĩa",
    "🍽️"
  ],
  "plate": [
    "đĩa",
    "🍽️"
  ],
  "knife": [
    "dao",
    "🔪"
  ],
  "chef": [
    "đầu bếp",
    "👨‍🍳"
  ],
  "cook": [
    "đầu bếp",
    "👨‍🍳"
  ],
  "cooking": [
    "nấu ăn",
    "👨‍🍳"
  ],
  "kitchen": [
    "bếp",
    "🍳"
  ],
  "cooker": [
    "bếp",
    "🍳"
  ],
  "restaurant": [
    "nhà hàng",
    "🍽️"
  ],
  "menu": [
    "thực đơn",
    "🍽️"
  ],
  "house": [
    "nhà",
    "🏡"
  ],
  "bed": [
    "giường",
    "🛏️"
  ],
  "bedroom": [
    "phòng ngủ",
    "🛏️"
  ],
  "sofa": [
    "ghế sofa",
    "🛋️"
  ],
  "chair": [
    "ghế",
    "🪑"
  ],
  "seat": [
    "chỗ ngồi",
    "🪑"
  ],
  "door": [
    "cửa",
    "🚪"
  ],
  "gate": [
    "cổng",
    "🚪"
  ],
  "window": [
    "cửa sổ",
    "🪟"
  ],
  "key": [
    "chìa khóa",
    "🔑"
  ],
  "lock": [
    "ổ khóa",
    "🔒"
  ],
  "password": [
    "mật khẩu",
    "🔒"
  ],
  "lamp": [
    "đèn",
    "💡"
  ],
  "mirror": [
    "gương",
    "🪞"
  ],
  "clean": [
    "dọn dẹp",
    "🧹"
  ],
  "bath": [
    "tắm",
    "🛁"
  ],
  "bathroom": [
    "phòng tắm",
    "🛁"
  ],
  "shower": [
    "tắm vòi sen",
    "🚿"
  ],
  "toilet": [
    "bồn cầu",
    "🚽"
  ],
  "soap": [
    "xà phòng",
    "🧼"
  ],
  "bottle": [
    "chai",
    "🧴"
  ],
  "cup": [
    "cốc",
    "☕"
  ],
  "box": [
    "hộp",
    "📦"
  ],
  "washing": [
    "giặt giũ",
    "🧺"
  ],
  "wall": [
    "tường",
    "🧱"
  ],
  "wood": [
    "gỗ",
    "🪵"
  ],
  "building": [
    "tòa nhà",
    "🏢"
  ],
  "office": [
    "văn phòng",
    "🏢"
  ],
  "company": [
    "công ty",
    "🏢"
  ],
  "factory": [
    "nhà máy",
    "🏭"
  ],
  "castle": [
    "lâu đài",
    "🏰"
  ],
  "palace": [
    "cung điện",
    "🏰"
  ],
  "church": [
    "nhà thờ",
    "⛪"
  ],
  "hotel": [
    "khách sạn",
    "🏨"
  ],
  "bridge": [
    "cầu",
    "🌉"
  ],
  "tower": [
    "tháp",
    "🗼"
  ],
  "city": [
    "thành phố",
    "🏙️"
  ],
  "town": [
    "thị trấn",
    "🏘️"
  ],
  "village": [
    "làng",
    "🏘️"
  ],
  "park": [
    "công viên",
    "🏞️"
  ],
  "valley": [
    "thung lũng",
    "🏞️"
  ],
  "museum": [
    "viện bảo tàng",
    "🏛️"
  ],
  "gallery": [
    "phòng trưng bày",
    "🏛️"
  ],
  "bank": [
    "ngân hàng",
    "🏦"
  ],
  "shopping": [
    "mua sắm",
    "🛒"
  ],
  "supermarket": [
    "siêu thị",
    "🛒"
  ],
  "shop": [
    "cửa hàng",
    "🏪"
  ],
  "store": [
    "cửa hàng",
    "🏪"
  ],
  "money": [
    "tiền",
    "💵"
  ],
  "cash": [
    "tiền mặt",
    "💵"
  ],
  "dollar": [
    "đô la",
    "💵"
  ],
  "salary": [
    "tiền lương",
    "💵"
  ],
  "euro": [
    "euro",
    "💶"
  ],
  "coin": [
    "đồng xu",
    "🪙"
  ],
  "penny": [
    "xu",
    "🪙"
  ],
  "card": [
    "thẻ",
    "💳"
  ],
  "credit": [
    "tín dụng",
    "💳"
  ],
  "bill": [
    "hóa đơn",
    "🧾"
  ],
  "price": [
    "giá",
    "🏷️"
  ],
  "job": [
    "công việc",
    "💼"
  ],
  "work": [
    "làm việc",
    "💼"
  ],
  "worker": [
    "người lao động",
    "🧑‍🔧"
  ],
  "engineer": [
    "kỹ sư",
    "🧑‍🔧"
  ],
  "farmer": [
    "nông dân",
    "🧑‍🌾"
  ],
  "farming": [
    "làm nông",
    "🧑‍🌾"
  ],
  "police": [
    "cảnh sát",
    "👮"
  ],
  "policeman": [
    "cảnh sát",
    "👮"
  ],
  "officer": [
    "cảnh sát",
    "👮"
  ],
  "detective": [
    "thám tử",
    "🕵️"
  ],
  "pilot": [
    "phi công",
    "🧑‍✈️"
  ],
  "employee": [
    "nhân viên",
    "🧑‍💼"
  ],
  "businessman": [
    "doanh nhân",
    "🧑‍💼"
  ],
  "manager": [
    "giám đốc",
    "🧑‍💼"
  ],
  "boss": [
    "sếp",
    "🧑‍💼"
  ],
  "secretary": [
    "thư ký",
    "🧑‍💼"
  ],
  "lawyer": [
    "luật sư",
    "👨‍⚖️"
  ],
  "scientist": [
    "nhà khoa học",
    "🧑‍🔬"
  ],
  "researcher": [
    "nhà nghiên cứu",
    "🧑‍🔬"
  ],
  "designer": [
    "nhà thiết kế",
    "🧑‍🎨"
  ],
  "car": [
    "ô tô",
    "🚗"
  ],
  "bus": [
    "xe buýt",
    "🚌"
  ],
  "taxi": [
    "xe taxi",
    "🚕"
  ],
  "bicycle": [
    "xe đạp",
    "🚲"
  ],
  "bike": [
    "xe đạp",
    "🚲"
  ],
  "motorcycle": [
    "xe máy",
    "🏍️"
  ],
  "lorry": [
    "xe tải",
    "🚚"
  ],
  "truck": [
    "xe tải",
    "🚚"
  ],
  "van": [
    "xe van",
    "🚚"
  ],
  "train": [
    "tàu hỏa",
    "🚆"
  ],
  "railway": [
    "đường sắt",
    "🚆"
  ],
  "station": [
    "nhà ga",
    "🚉"
  ],
  "platform": [
    "sân ga",
    "🚉"
  ],
  "plane": [
    "máy bay",
    "✈️"
  ],
  "flight": [
    "chuyến bay",
    "✈️"
  ],
  "airport": [
    "sân bay",
    "✈️"
  ],
  "airline": [
    "hãng hàng không",
    "✈️"
  ],
  "ship": [
    "tàu thủy",
    "🚢"
  ],
  "boat": [
    "thuyền",
    "⛵"
  ],
  "sailing": [
    "chèo thuyền buồm",
    "⛵"
  ],
  "road": [
    "đường phố",
    "🛣️"
  ],
  "street": [
    "đường phố",
    "🛣️"
  ],
  "traffic": [
    "giao thông",
    "🚦"
  ],
  "map": [
    "bản đồ",
    "🗺️"
  ],
  "route": [
    "tuyến đường",
    "🗺️"
  ],
  "ticket": [
    "vé",
    "🎫"
  ],
  "passport": [
    "hộ chiếu",
    "🛂"
  ],
  "travel": [
    "du lịch",
    "🧳"
  ],
  "tourist": [
    "khách du lịch",
    "🧳"
  ],
  "trip": [
    "chuyến đi",
    "🧳"
  ],
  "journey": [
    "chuyến đi",
    "🧳"
  ],
  "traveller": [
    "lữ khách",
    "🧳"
  ],
  "tourism": [
    "du lịch",
    "🧳"
  ],
  "camp": [
    "trại",
    "⛺"
  ],
  "parking": [
    "đỗ xe",
    "🅿️"
  ],
  "wheel": [
    "bánh xe",
    "🛞"
  ],
  "coat": [
    "áo khoác",
    "🧥"
  ],
  "jacket": [
    "áo khoác",
    "🧥"
  ],
  "t-shirt": [
    "áo thun",
    "👕"
  ],
  "shirt": [
    "áo sơ mi",
    "👕"
  ],
  "sweater": [
    "áo len",
    "👕"
  ],
  "dress": [
    "váy",
    "👗"
  ],
  "jeans": [
    "quần bò",
    "👖"
  ],
  "trousers": [
    "quần dài",
    "👖"
  ],
  "pants": [
    "quần",
    "👖"
  ],
  "shoe": [
    "giày",
    "👟"
  ],
  "boot": [
    "giày bốt",
    "🥾"
  ],
  "sock": [
    "tất",
    "🧦"
  ],
  "hat": [
    "mũ",
    "🧢"
  ],
  "suit": [
    "bộ vét",
    "👔"
  ],
  "uniform": [
    "đồng phục",
    "👔"
  ],
  "bag": [
    "túi",
    "👜"
  ],
  "wallet": [
    "ví",
    "👛"
  ],
  "umbrella": [
    "cái ô",
    "☂️"
  ],
  "jewellery": [
    "trang sức",
    "💎"
  ],
  "button": [
    "cúc áo",
    "🔘"
  ],
  "watch": [
    "đồng hồ đeo tay",
    "⌚"
  ],
  "black": [
    "màu đen",
    "🖤"
  ],
  "white": [
    "màu trắng",
    "🤍"
  ],
  "blue": [
    "màu xanh dương",
    "💙"
  ],
  "green": [
    "màu xanh lá",
    "💚"
  ],
  "red": [
    "màu đỏ",
    "❤️"
  ],
  "colour": [
    "màu sắc",
    "🌈"
  ],
  "bear": [
    "gấu",
    "🐻"
  ],
  "bee": [
    "ong",
    "🐝"
  ],
  "bird": [
    "chim",
    "🐦"
  ],
  "butterfly": [
    "bướm",
    "🦋"
  ],
  "cat": [
    "mèo",
    "🐱"
  ],
  "cow": [
    "bò",
    "🐄"
  ],
  "dog": [
    "chó",
    "🐕"
  ],
  "dolphin": [
    "cá heo",
    "🐬"
  ],
  "duck": [
    "vịt",
    "🦆"
  ],
  "elephant": [
    "voi",
    "🐘"
  ],
  "goat": [
    "dê",
    "🐐"
  ],
  "horse": [
    "ngựa",
    "🐎"
  ],
  "lion": [
    "sư tử",
    "🦁"
  ],
  "monkey": [
    "khỉ",
    "🐒"
  ],
  "mouse": [
    "chuột",
    "🐁"
  ],
  "pig": [
    "heo",
    "🐖"
  ],
  "rabbit": [
    "thỏ",
    "🐇"
  ],
  "sheep": [
    "cừu",
    "🐑"
  ],
  "snake": [
    "rắn",
    "🐍"
  ],
  "tiger": [
    "hổ",
    "🐅"
  ],
  "whale": [
    "cá voi",
    "🐋"
  ],
  "frog": [
    "con ếch",
    "🐸"
  ],
  "fly": [
    "ruồi",
    "🪰"
  ],
  "spider": [
    "nhện",
    "🕷️"
  ],
  "animal": [
    "động vật",
    "🐾"
  ],
  "pet": [
    "thú cưng",
    "🐾"
  ],
  "grass": [
    "cỏ",
    "🌱"
  ],
  "plant": [
    "cây",
    "🌱"
  ],
  "tree": [
    "cây",
    "🌳"
  ],
  "forest": [
    "rừng",
    "🌲"
  ],
  "flower": [
    "hoa",
    "🌷"
  ],
  "nature": [
    "thiên nhiên",
    "🌿"
  ],
  "garden": [
    "vườn",
    "🌿"
  ],
  "island": [
    "đảo",
    "🏝️"
  ],
  "beach": [
    "bãi biển",
    "🏖️"
  ],
  "coast": [
    "bờ biển",
    "🏖️"
  ],
  "desert": [
    "sa mạc",
    "🏜️"
  ],
  "mountain": [
    "núi",
    "⛰️"
  ],
  "hill": [
    "ngọn đồi",
    "⛰️"
  ],
  "river": [
    "sông",
    "🏞️"
  ],
  "lake": [
    "hồ",
    "🏞️"
  ],
  "sea": [
    "biển",
    "🌊"
  ],
  "ocean": [
    "đại dương",
    "🌊"
  ],
  "wave": [
    "sóng",
    "🌊"
  ],
  "earth": [
    "trái đất",
    "🌍"
  ],
  "world": [
    "thế giới",
    "🌍"
  ],
  "continent": [
    "lục địa",
    "🌍"
  ],
  "planet": [
    "hành tinh",
    "🪐"
  ],
  "moon": [
    "mặt trăng",
    "🌙"
  ],
  "night": [
    "ban đêm",
    "🌙"
  ],
  "midnight": [
    "nửa đêm",
    "🌙"
  ],
  "star": [
    "ngôi sao",
    "⭐"
  ],
  "sun": [
    "mặt trời",
    "☀️"
  ],
  "summer": [
    "mùa hè",
    "☀️"
  ],
  "day": [
    "ngày",
    "☀️"
  ],
  "morning": [
    "buổi sáng",
    "🌅"
  ],
  "evening": [
    "buổi tối",
    "🌇"
  ],
  "cloud": [
    "đám mây",
    "☁️"
  ],
  "rain": [
    "mưa",
    "🌧️"
  ],
  "snow": [
    "tuyết",
    "❄️"
  ],
  "winter": [
    "mùa đông",
    "❄️"
  ],
  "wind": [
    "gió",
    "💨"
  ],
  "storm": [
    "cơn bão",
    "⛈️"
  ],
  "weather": [
    "thời tiết",
    "🌤️"
  ],
  "spring": [
    "mùa xuân",
    "🌸"
  ],
  "fire": [
    "lửa",
    "🔥"
  ],
  "heat": [
    "sức nóng",
    "🔥"
  ],
  "rock": [
    "đá",
    "🪨"
  ],
  "stone": [
    "đá",
    "🪨"
  ],
  "rubbish": [
    "rác",
    "🗑️"
  ],
  "recycle": [
    "tái chế",
    "♻️"
  ],
  "clock": [
    "đồng hồ",
    "🕰️"
  ],
  "time": [
    "thời gian",
    "🕰️"
  ],
  "date": [
    "ngày",
    "📅"
  ],
  "week": [
    "tuần",
    "📅"
  ],
  "month": [
    "tháng",
    "📅"
  ],
  "year": [
    "năm",
    "📅"
  ],
  "weekend": [
    "cuối tuần",
    "📅"
  ],
  "today": [
    "hôm nay",
    "📅"
  ],
  "tomorrow": [
    "ngày mai",
    "📅"
  ],
  "yesterday": [
    "hôm qua",
    "📅"
  ],
  "vacation": [
    "kỳ nghỉ",
    "🏖️"
  ],
  "holiday": [
    "ngày lễ",
    "🏖️"
  ],
  "computer": [
    "máy tính",
    "💻"
  ],
  "laptop": [
    "máy tính xách tay",
    "💻"
  ],
  "phone": [
    "điện thoại",
    "📱"
  ],
  "smartphone": [
    "điện thoại thông minh",
    "📱"
  ],
  "telephone": [
    "điện thoại",
    "📱"
  ],
  "app": [
    "ứng dụng",
    "📱"
  ],
  "keyboard": [
    "bàn phím",
    "⌨️"
  ],
  "screen": [
    "màn hình",
    "🖥️"
  ],
  "printer": [
    "máy in",
    "🖨️"
  ],
  "television": [
    "tivi",
    "📺"
  ],
  "radio": [
    "radio",
    "📻"
  ],
  "robot": [
    "rô-bốt",
    "🤖"
  ],
  "science": [
    "khoa học",
    "🔬"
  ],
  "lab": [
    "phòng thí nghiệm",
    "🔬"
  ],
  "chemistry": [
    "hóa học",
    "🧪"
  ],
  "electricity": [
    "điện",
    "⚡"
  ],
  "internet": [
    "mạng internet",
    "🌐"
  ],
  "website": [
    "trang web",
    "🌐"
  ],
  "web": [
    "mạng",
    "🌐"
  ],
  "link": [
    "đường dẫn",
    "🔗"
  ],
  "download": [
    "tải xuống",
    "⬇️"
  ],
  "upload": [
    "tải lên",
    "⬆️"
  ],
  "speaker": [
    "loa",
    "🔊"
  ],
  "advertisement": [
    "quảng cáo",
    "📣"
  ],
  "search": [
    "sự tìm kiếm",
    "🔎"
  ],
  "tool": [
    "công cụ",
    "🛠️"
  ],
  "machine": [
    "máy",
    "⚙️"
  ],
  "engine": [
    "động cơ",
    "⚙️"
  ],
  "peace": [
    "hòa bình",
    "🕊️"
  ],
  "walk": [
    "đi bộ",
    "🚶"
  ],
  "speak": [
    "nói",
    "🗣️"
  ],
  "pronounce": [
    "phát âm",
    "🗣️"
  ],
  "error": [
    "lỗi",
    "❌"
  ],
  "mistake": [
    "lỗi",
    "❌"
  ],
  "protect": [
    "bảo vệ",
    "🛡️"
  ]
};
function wordIcon(w){const key=normalize(w.word),vi=normalize(w.vi),entry=Object.prototype.hasOwnProperty.call(curated,key)?curated[key]:null;if(entry&&normalize(entry[0])===vi)return entry[1];const known=content(w);return known&&normalize(known.vi)===vi?known.emoji||null:null;}
module.exports={wordIcon,curated};
