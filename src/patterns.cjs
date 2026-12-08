// Only authored parallel sentences. The model and target share a grammatical frame.
const samples={
 'I want an apple.':'I want an orange.',
 'I need some water.':'I need some milk.',
 'I read a book every day.':'I read a newspaper every day.',
 'My teacher is kind.':'My friend is kind.',
 'I feel happy today.':'I feel tired today.',
 'I take the bus to school.':'I take the train to school.',
 'I play football after school.':'I play tennis after school.',
 'I have a dog.':'I have a cat.',
 'My cat is sleeping.':'My dog is sleeping.',
 'We will take the train.':'We will take the bus.',
 'We booked a hotel.':'We booked a room.',
 'I would like some coffee.':'I would like some tea.',
 'I need more money.':'I need more time.',
 'I use my camera.':'I use my phone.',
 'The battery is empty.':'The bottle is empty.',
 'The rain is heavy today.':'The snow is heavy today.',
 'I live with my family.':'I live with my parents.',
 'I go to school by bus.':'I go to school by train.',
 'I play badminton on Sundays.':'I play tennis on Sundays.',
 'I exercise in the morning.':'I exercise in the evening.',
 'The student reads a book.':'The teacher reads a book.',
 'I have a question.':'I have a problem.',
 'We have a limited budget.':'We have a limited amount of time.',
 'We need more evidence.':'We need more information.'
};
function patternExample(ctx){if(!ctx)return null;const model=samples[ctx.sentence];return {model:model||ctx.sentence,parallel:!!model,target:ctx.blank,translation:ctx.vi};}
module.exports={samples,patternExample};
