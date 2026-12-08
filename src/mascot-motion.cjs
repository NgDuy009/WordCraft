// Stylized behavior-inspired motions, not biological simulations.
const behaviors={
 fox:{label:'Cáo · nhảy vồ',moves:['pounce','look','bounce']},
 cat:{label:'Mèo · vươn mình',moves:['stretch','look','pounce']},
 dog:{label:'Chó · vui đùa',moves:['wag','bounce','look']},
 panda:{label:'Gấu trúc · lăn mình',moves:['roll','look','stretch']},
 rabbit:{label:'Thỏ · nhảy cóc',moves:['hop','hop','look']},
 bear:{label:'Gấu · đứng vươn mình',moves:['stretch','look','bounce']},
 koala:{label:'Koala · đung đưa',moves:['sway','stretch','look']},
 tiger:{label:'Hổ · nhảy vồ',moves:['pounce','stretch','look']},
 lion:{label:'Sư tử · vươn vai',moves:['stretch','look','pounce']},
 owl:{label:'Cú · xoay đầu & bay',moves:['look','flutter','look']},
 penguin:{label:'Chim cánh cụt · lạch bạch',moves:['waddle','hop','waddle']},
 frog:{label:'Ếch · nhảy',moves:['hop','pounce','look']},
 otter:{label:'Rái cá · lăn nổi',moves:['float','roll','float']},
 deer:{label:'Hươu · nhảy bước dài',moves:['bound','look','bound']},
 whale:{label:'Cá voi · trồi lên & lặn',moves:['breach','float','breach']},
 butterfly:{label:'Bướm · vỗ cánh & bay',moves:['flutter','float','flutter']}
};
const poses={
 look:[[-5,0,1,1,-8],[5,0,1,1,8],[0,0,1,1,0]],
 bounce:[[0,2,1.08,.92,0],[0,-19,.98,1.06,0],[0,0,1,1,0]],
 pounce:[[-8,6,1.12,.85,-7],[12,-22,1.04,1.07,14],[0,0,1,1,0]],
 stretch:[[0,4,1.14,.85,0],[0,-8,.94,1.15,0],[0,0,1,1,0]],
 wag:[[-6,0,1,1,-10],[6,0,1,1,10],[0,0,1,1,0]],
 roll:[[-12,0,1,1,-25],[12,-4,1,1,35],[0,0,1,1,0]],
 hop:[[0,5,1.1,.85,0],[4,-31,.94,1.08,-5],[0,0,1,1,0]],
 sway:[[-7,-4,1,1,-12],[7,-4,1,1,12],[0,0,1,1,0]],
 flutter:[[-10,-15,.74,1,-10],[12,-26,.99,1,10],[0,0,1,1,0]],
 waddle:[[-9,0,1,1,-12],[9,0,1,1,12],[0,0,1,1,0]],
 float:[[-6,-7,1,1,-9],[6,-2,1,1,8],[0,0,1,1,0]],
 bound:[[-10,4,1.09,.9,-9],[12,-32,1,1.05,10],[0,0,1,1,0]],
 breach:[[0,9,1,1,-10],[8,-45,1,1,-27],[0,0,1,1,0]]
};
function nextMove(animal,random=Math.random){const m=(behaviors[animal]||behaviors.fox).moves;return m[Math.min(m.length-1,Math.max(0,Math.floor(random()*m.length)))];}
module.exports={behaviors,poses,nextMove};
