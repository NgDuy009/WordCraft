const {translationFor,isTranslation,norm}=require('./exercises.cjs');
const {shuffle}=require('./study-content.cjs');
const {plan}=require('./personalize.cjs');

function sentencesAtLevel(words, level = 'all') {
  const seen = new Set();
  return words.filter(word => {
    const entry = translationFor(word);
    if (!entry || (level !== 'all' && entry.level !== level) || seen.has(entry.sentence)) return false;
    seen.add(entry.sentence);
    return true;
  });
}

// Keep newly authored everyday situations in the rotation, alongside earlier examples.
function planTranslation(pool, progress, interests, count) {
  const everyday = pool.filter(word => translationFor(word)?.scene);
  const first = plan(everyday, progress, {interests, count:Math.ceil(count / 2)});
  const used = new Set(first.map(word => word.id));
  const rest = plan(pool.filter(word => !used.has(word.id)), progress, {
    interests, count:Math.max(0, count - first.length),
  });
  return shuffle([...first, ...rest]);
}

function translationOptions(word, pool, random = Math.random, kind = 'translate_vi') {
  const entry = translationFor(word);
  if (!entry) return [];
  const target = kind === 'translate_en' ? 'sentence' : 'vi';
  const signature = text => norm(text).replace(/[^\p{L}\p{N} ]/gu, '');
  const seenEnglish = new Set([signature(entry.sentence)]);
  const seenVietnamese = new Set([signature(entry.vi)]);
  const choices = [{id: word.id, text: entry[target]}];
  const related = [], sameLevel = [], otherLevels = [];
  for (const candidate of pool) {
    if (candidate.id === word.id) continue;
    const other = translationFor(candidate);
    if (!other) continue;
    const group = other.level !== entry.level ? otherLevels :
      (entry.icons && other.icons?.some(icon => entry.icons.includes(icon))) ? related : sameLevel;
    group.push({id: candidate.id, entry: other});
  }
  for (const group of [related, sameLevel, otherLevels]) {
    for (const candidate of shuffle(group, random)) {
      const en = signature(candidate.entry.sentence), vi = signature(candidate.entry.vi);
      if (seenEnglish.has(en) || seenVietnamese.has(vi)) continue;
      seenEnglish.add(en);
      seenVietnamese.add(vi);
      choices.push({id: candidate.id, text: candidate.entry[target]});
      if (choices.length === 4) return shuffle(choices, random);
    }
  }
  return choices.length >= 2 ? shuffle(choices, random) : [];
}

module.exports = {isTranslation, translationFor, sentencesAtLevel, planTranslation, translationOptions};
