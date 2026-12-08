// Match meanings before using topic art. Keep accents, so “bàn” and “bán” stay distinct.
const direct = require('../data/visuals.json');
const mnemonics = require('../data/mnemonics.json');
const {wordIcon} = require('./word-icons.cjs');
const normalize = text => String(text || '').normalize('NFC').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');

const examples = [
  ['trà sữa trân châu|trà sữa', '🧋'], ['trà đào', '🍑🫖'], ['cà phê sữa đá', '☕🧊'],
  ['bánh mì kẹp', '🥪'], ['bánh bao', '🥟'], ['mì ăn liền|mì gói', '🍜⏱️'],
  ['phở|bún bò|hủ tiếu', '🍜🥢'], ['nước mắm', '🐟🧂'], ['nước tương|xì dầu', '🫘🧂'],
  ['sữa chua', '🥛🥄'], ['đậu phụ|đậu hũ', '🫘🍽️'], ['cơm rang|cơm chiên', '🍚🍳'],
  ['nước dừa', '🥥🥤'], ['kẹo bông', '🍭☁️'], ['đũa', '🥢'], ['ớt', '🌶️'],
  ['nồi cơm điện', '🍚🔌'], ['nồi chiên không dầu', '🍟♨️'], ['lò vi sóng', '🥣♨️'],
  ['ấm đun nước|ấm siêu tốc|ấm điện', '🫖🔌'], ['máy giặt', '🧺🫧'], ['máy sấy tóc', '💨💇'],
  ['bình giữ nhiệt', '🫖🌡️'], ['bàn chải điện', '🪥⚡'], ['máy xay sinh tố', '🍓🥤'],
  ['máy lọc không khí', '🌬️🍃'], ['máy hút bụi', '🧹⚡'], ['quạt điện', '🌀🔌'],
  ['tủ lạnh', '🧊🚪'], ['điều hòa|máy lạnh', '🌬️❄️'], ['khăn giấy', '🧻'],
  ['sạc dự phòng|pin dự phòng', '🔋📱'], ['dây sạc|cáp sạc|bộ sạc|củ sạc', '🔌🔋'],
  ['ổ cắm điện|ổ điện', '🔌⚡'], ['tai nghe chụp tai|tai nghe', '🎧'], ['đồng hồ thông minh', '⌚📱'],
  ['màn hình cảm ứng', '📱👆'], ['mã qr', '📱🔳'], ['mật khẩu dùng một lần|mã xác minh', '🔐📲'],
  ['bản đồ ngoại tuyến', '🗺️📲'], ['cuộc gọi video|gọi video', '📱🎥'],
  ['thẻ lên máy bay', '🎫✈️'], ['hành lý xách tay', '🧳✈️'], ['điểm dừng xe buýt|trạm xe buýt', '🚏🚌'],
  ['kẹt xe|tắc đường', '🚗🚦'], ['vé khứ hồi', '🎫🔄'], ['vạch qua đường', '🚸🚶'],
  ['xe đạp điện', '🚲🔋'], ['mũ bảo hiểm', '🪖🛵'], ['gương chiếu hậu', '🪞🚗'],
  ['đặt bàn', '🍽️📅'], ['đặt phòng', '🏨📆'], ['giao hàng tận nhà', '📦🏡'],
  ['giỏ hàng', '🛒'], ['thẻ ngân hàng|thẻ tín dụng', '💳'], ['mã giảm giá', '🏷️✂️'],
  ['chuyển khoản', '🏦➡️'], ['hoàn tiền', '💵↩️'], ['tiền thừa|tiền lẻ', '🪙🤲'],
  ['học trực tuyến|học online', '💻📚'], ['bài tập nhóm', '👥📝'], ['thẻ sinh viên', '🎓🪪'],
  ['phòng tự học', '📚🤫'], ['hạn nộp bài', '📝⏰'], ['gửi bài|nộp bài', '📄📥'],
  ['cuộc họp trực tuyến|họp trực tuyến', '💻👥'], ['làm việc từ xa', '🏡💻'],
  ['trông trẻ', '👶🧑'], ['dắt chó đi dạo', '🐕🚶'], ['thu gom rác', '🗑️🚚'],
  ['đau đầu', '🤕⚡'], ['đau họng', '🗣️🌡️'], ['say xe', '🚌🤢'],
  ['không vui', '😞'], ['nhớ nhà', '🏠💭'], ['nhẹ nhõm', '😌'], ['biết ơn', '🙏💛'],
  ['trì hoãn', '⏳⏸️'], ['kiên nhẫn', '🧘⏳'], ['đồng cảm', '👂💞'], ['ưu tiên', '🥇📋'],
  ['bờ sông', '🏞️🌊'], ['dơi|con dơi', '🦇'], ['gậy bóng chày', '🏏⚾'],
  ['tái chế', '♻️'], ['tiết kiệm điện', '💡🍃'], ['tấm pin mặt trời', '☀️🔋'],
];
const cues = examples.flatMap(([names, motif]) => names.split('|').map(name => ({name, motif})))
  .sort((a, b) => b.name.length - a.name.length);

const byMeaning = new Map();
for (const entry of [...Object.values(direct), ...Object.values(mnemonics)]) {
  const key = normalize(entry.vi);
  // An ambiguous Vietnamese gloss alone cannot select a particular image.
  if (!byMeaning.has(key)) byMeaning.set(key, entry);
  else if (byMeaning.get(key)?.word !== entry.word) byMeaning.set(key, null);
}

function personalVisualFor(word) {
  const vi = normalize(word.vi);
  if (!vi) return null;
  const exact = cues.find(cue => cue.name === vi);
  if (exact) return {motif:exact.motif};
  const icon = wordIcon(word);
  if (icon) return {motif:icon};
  const equivalent = byMeaning.get(vi);
  if (equivalent) return equivalent;
  return null;
}

// A contextual card is for studying only. A partial clue is never an image-only quiz answer.
const cueByMeaning = new Map(cues.map(cue => [cue.name, cue.motif]));
const stop = new Set('của là và cho có các con cái chiếc một việc sự người được ở để những trong với tôi bạn khi hay hoặc'.split(' '));
function meaningMotifs(vi) {
  const parts = vi.split(' ');
  const result = [];
  for (let start = 0; start < parts.length && result.length < 2; start++) {
    // Prefer a complete phrase like “xe đạp” before considering “xe”.
    for (let end = Math.min(parts.length, start + 6); end > start; end--) {
      const phrase = parts.slice(start, end).join(' ');
      if (stop.has(phrase)) continue;
      const entry = byMeaning.get(phrase);
      const motif = cueByMeaning.get(phrase) || (entry && (
        (entry.motif && !entry.motif.includes('/') && entry.motif) || wordIcon(entry)));
      if (!motif) continue;
      if (!result.includes(motif)) result.push(motif);
      start = end - 1;
      break;
    }
  }
  return result;
}

function automaticCard(word, topic, entry) {
  const bundled = entry?.motif && !entry.motif.includes('/') ? entry.motif : '';
  const known = bundled || wordIcon(word);
  const motifs = known ? [known] : meaningMotifs(normalize(word.vi));
  return {
    icon: motifs[0] || topic?.emoji || '💬',
    detail: motifs[1] || '',
    caption: word.vi || word.word,
    tint: topic?.bg || '#EDE8FC',
  };
}
module.exports = {personalVisualFor, automaticCard};
