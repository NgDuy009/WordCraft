const topics = [
['daily','Cuộc sống hằng ngày','Everyday life','☀️','🛏️ 🧹 🕰️','#FFF0C9','#A76513','routine|daily|morning|evening|night|sleep|wake|wash|clean|habit|household|time|day|week|month|year|home'],
['family','Gia đình & bạn bè','Family & friends','🫶','👨‍👩‍👧 🧸 💌','#FCE0EA','#B23F72','family|parent|mother|father|brother|sister|child|friend|marriage|relative|couple|relationship|baby|son|daughter'],
['food','Ẩm thực & đồ uống','Food & drinks','🍓','🍜 🥑 🥤','#FFE4D4','#B5572D','food|drink|meal|cook|eat|fruit|vegetable|restaurant|taste|kitchen|recipe|bread|meat|fish|coffee|tea|rice|sugar|milk|cheese|soup'],
['sport','Thể thao & vận động','Sports & fitness','⚽','🏸 🏀 🏊','#DCF6E5','#237752','sport|football|soccer|badminton|tennis|basketball|athlete|gym|exercise|swim|race|coach|team|match|game|player|fitness|cycling|volleyball'],
['travel','Du lịch & phương tiện','Travel & transport','✈️','🚆 🧳 🗺️','#DBF0FF','#286CA9','travel|journey|airport|flight|train|vehicle|transport|bus|car|hotel|tour|trip|road|ticket|passport|station|boat|ship|driver|plane'],
['school','Trường học & giáo dục','School & education','🎓','📚 ✏️ 🎒','#EAE3FF','#6546BB','school|student|teacher|education|learn|study|class|lesson|exam|university|college|academic|homework|course|knowledge|book|language|word|grammar'],
['work','Công việc & nghề nghiệp','Work & careers','💼','🧑‍💻 🏢 📋','#E5E9FF','#4C5CB4','job|work|career|employee|employer|office|profession|manager|company|meeting|business|hire|staff|salary|task|occupation|industry'],
['money','Mua sắm & tài chính','Shopping & money','🛍️','💳 🪙 🏷️','#FFF0CB','#986619','money|price|cost|shop|buy|sell|pay|bank|finance|credit|budget|tax|market|customer|trade|economic|profit|investment|debt|cash|sale'],
['health','Sức khỏe & cơ thể','Health & body','🩺','💊 🫀 🧘','#DDF8F2','#167E77','health|body|doctor|hospital|medicine|medical|disease|pain|illness|patient|injury|blood|skin|head|heart|hand|leg|eye|mouth|tooth|arm|bone|muscle'],
['emotion','Cảm xúc & tính cách','Feelings & personality','🌈','😊 🥹 💗','#FCE1F4','#A6448B','emotion|feeling|happy|sad|anger|fear|love|hate|anxious|nervous|personality|mood|feel|afraid|joy|worry|proud|kind|honest|confidence|stress'],
['nature','Thiên nhiên & môi trường','Nature & environment','🌿','🌳 🌦️ 🌊','#E1F4D4','#507C24','nature|environment|weather|plant|tree|forest|river|sea|ocean|mountain|climate|earth|water|rain|snow|wind|flower|energy|pollution|soil|sky'],
['animal','Động vật','Animals','🐾','🐶 🐱 🦋','#FFE9D0','#A2692F','animal|bird|dog|cat|insect|mammal|pet|wildlife|species|horse|cow|lion|tiger|rabbit|whale|monkey|snake|duck|bear'],
['tech','Công nghệ & khoa học','Technology & science','🚀','💻 📱 🧪','#DDEAFF','#426AB9','technology|computer|software|device|internet|digital|data|science|scientific|research|machine|system|network|electronic|program|code|physics|chemical|experiment|phone'],
['arts','Nghệ thuật & giải trí','Arts & entertainment','🎨','🎬 🎵 🎸','#F2E0FF','#8543B0','art|music|film|movie|song|dance|artist|actor|actress|theatre|theater|paint|picture|photograph|entertainment|concert|culture|design|novel|story|media'],
['home','Nhà cửa & đồ dùng','Home & objects','🏡','🛋️ 🪴 🔑','#F2EBDD','#88704A','house|room|furniture|bed|chair|table|door|window|wall|floor|roof|building|garden|apartment|bathroom|tool|object|cup|bottle|box'],
['fashion','Thời trang & ngoại hình','Fashion & appearance','👟','👕 🧢 👜','#FBE4ED','#AC4C78','clothes|clothing|wear|fashion|shirt|dress|shoe|jacket|coat|trousers|pants|hat|color|colour|hair|appearance|style|fabric|skirt'],
['society','Xã hội & truyền thông','Society & communication','🌍','🤝 📰 🗣️','#D9F2EE','#237C73','society|social|government|political|law|legal|community|public|country|citizen|rights|news|communication|speak|talk|message|conversation|information|debate|argument'],
['general','Từ vựng tổng hợp','General vocabulary','🧩','🔤 ✨ 📝','#E9E6FF','#6554AA','']
].map(([id,name,en,emoji,art,bg,ink,keywords])=>({id,name,en,emoji,art,bg,ink,keywords}));
module.exports=topics;
