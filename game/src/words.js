// Vowel Heist — the word vault: every word the heist can steal vowels from.
// Each entry is a word, its category and a one-line clue. Common English words only, so the
// game is fair to any player; the challenge is the missing vowels, never obscure vocabulary.
export const WORDS = [
  // Animals
  { w: 'ELEPHANT', c: 'Animals', clue: 'Largest land animal, with a trunk' },
  { w: 'GIRAFFE', c: 'Animals', clue: 'Tallest animal, eats leaves up high' },
  { w: 'DOLPHIN', c: 'Animals', clue: 'Clever sea mammal that clicks and whistles' },
  { w: 'PENGUIN', c: 'Animals', clue: 'Flightless bird that waddles on ice' },
  { w: 'OCTOPUS', c: 'Animals', clue: 'Eight arms and three hearts' },
  { w: 'LEOPARD', c: 'Animals', clue: 'Spotted big cat, fast climber' },
  { w: 'BUFFALO', c: 'Animals', clue: 'Horned grazer of plains and prairies' },
  { w: 'SPARROW', c: 'Animals', clue: 'Small brown bird that hops in gardens' },
  { w: 'HAMSTER', c: 'Animals', clue: 'Cheek-pouch pet that runs on a wheel' },
  { w: 'JAGUAR', c: 'Animals', clue: 'Jungle cat with rosette spots' },
  { w: 'COYOTE', c: 'Animals', clue: 'Clever desert canine that howls at night' },
  { w: 'WALRUS', c: 'Animals', clue: 'Tusked sea giant that naps on ice' },
  { w: 'BADGER', c: 'Animals', clue: 'Striped digger with a fierce temper' },
  { w: 'FALCON', c: 'Animals', clue: 'Fastest bird, dives like a dart' },
  { w: 'TURTLE', c: 'Animals', clue: 'Slow walker that carries its house' },
  { w: 'RABBIT', c: 'Animals', clue: 'Long ears, thumps a hind foot' },
  // Food
  { w: 'CHOCOLATE', c: 'Food', clue: 'Sweet treat made from cacao beans' },
  { w: 'SPAGHETTI', c: 'Food', clue: 'Long thin pasta, twirls on a fork' },
  { w: 'AVOCADO', c: 'Food', clue: 'Green fruit with a big stone inside' },
  { w: 'PANCAKE', c: 'Food', clue: 'Flat breakfast cake, loves syrup' },
  { w: 'POPCORN', c: 'Food', clue: 'It bursts in the pan at the movies' },
  { w: 'LASAGNA', c: 'Food', clue: 'Layered pasta baked with cheese' },
  { w: 'CUPCAKE', c: 'Food', clue: 'Tiny cake in a paper cup' },
  { w: 'BROCCOLI', c: 'Food', clue: 'Little green tree on your plate' },
  { w: 'PINEAPPLE', c: 'Food', clue: 'Spiky tropical fruit, sweet inside' },
  { w: 'SANDWICH', c: 'Food', clue: 'Filling held between two slices' },
  { w: 'BLUEBERRY', c: 'Food', clue: 'Small blue fruit, stains fingers' },
  { w: 'CROISSANT', c: 'Food', clue: 'Buttery crescent from the bakery' },
  { w: 'MUSTARD', c: 'Food', clue: 'Yellow spread on a hot dog' },
  { w: 'CINNAMON', c: 'Food', clue: 'Warm spice that smells like autumn' },
  { w: 'NOODLES', c: 'Food', clue: 'Slippery strands in soup' },
  { w: 'HOTDOG', c: 'Food', clue: 'Sausage in a bun at the ball game' },
  // Places
  { w: 'LIBRARY', c: 'Places', clue: 'Quiet rooms full of borrowed books' },
  { w: 'AIRPORT', c: 'Places', clue: 'Where planes take off and land' },
  { w: 'VILLAGE', c: 'Places', clue: 'A small cluster of houses and fields' },
  { w: 'CASTLE', c: 'Places', clue: 'Stone fortress with towers and a moat' },
  { w: 'MUSEUM', c: 'Places', clue: 'Old treasures kept behind glass' },
  { w: 'BRIDGE', c: 'Places', clue: 'It carries the road over the river' },
  { w: 'HARBOUR', c: 'Places', clue: 'Where boats rest between voyages' },
  { w: 'MARKET', c: 'Places', clue: 'Stalls selling fruit, spice and cloth' },
  { w: 'SCHOOL', c: 'Places', clue: 'Where children learn to read' },
  { w: 'DESERT', c: 'Places', clue: 'Dry sand as far as the eye sees' },
  { w: 'ISLAND', c: 'Places', clue: 'Land ringed all around by sea' },
  { w: 'TEMPLE', c: 'Places', clue: 'A quiet house of worship' },
  { w: 'STADIUM', c: 'Places', clue: 'Thousands watch the match here' },
  { w: 'FACTORY', c: 'Places', clue: 'Machines hum and goods roll out' },
  { w: 'COTTAGE', c: 'Places', clue: 'A small cosy house in the country' },
  { w: 'BAKERY', c: 'Places', clue: 'It smells of fresh bread at dawn' },
  // Nature
  { w: 'MOUNTAIN', c: 'Nature', clue: 'It rises high and wears a snowy cap' },
  { w: 'RAINBOW', c: 'Nature', clue: 'Colours arched across the sky after rain' },
  { w: 'THUNDER', c: 'Nature', clue: 'The sky rumbles after lightning' },
  { w: 'VOLCANO', c: 'Nature', clue: 'A mountain that can spit fire' },
  { w: 'MEADOW', c: 'Nature', clue: 'A field of grass and wildflowers' },
  { w: 'RIVER', c: 'Nature', clue: 'It winds down to the sea' },
  { w: 'OCEAN', c: 'Nature', clue: 'Vast salt water covering the world' },
  { w: 'SUNSET', c: 'Nature', clue: 'The sky turns gold as day ends' },
  { w: 'BLIZZARD', c: 'Nature', clue: 'A blinding storm of snow and wind' },
  { w: 'WATERFALL', c: 'Nature', clue: 'A river leaps off a cliff' },
  { w: 'GARDEN', c: 'Nature', clue: 'Flowers and herbs in neat beds' },
  { w: 'JUNGLE', c: 'Nature', clue: 'Dense green forest, loud with life' },
  { w: 'VALLEY', c: 'Nature', clue: 'Low land between two hills' },
  { w: 'CLIFF', c: 'Nature', clue: 'A steep rock face over the sea' },
  { w: 'STREAM', c: 'Nature', clue: 'A small brook that babbles along' },
  { w: 'AUTUMN', c: 'Nature', clue: 'Leaves turn gold and fall' },
  // Science
  { w: 'COMPUTER', c: 'Science', clue: 'It thinks in ones and zeroes' },
  { w: 'ROBOT', c: 'Science', clue: 'A machine that moves and obeys code' },
  { w: 'PLANET', c: 'Science', clue: 'A world that orbits a star' },
  { w: 'ROCKET', c: 'Science', clue: 'It blasts off toward the stars' },
  { w: 'MAGNET', c: 'Science', clue: 'It pulls iron close without touching' },
  { w: 'GALAXY', c: 'Science', clue: 'A swirling city of a billion stars' },
  { w: 'OXYGEN', c: 'Science', clue: 'The gas we breathe to stay alive' },
  { w: 'LASER', c: 'Science', clue: 'A beam of light, straight and true' },
  { w: 'ENERGY', c: 'Science', clue: 'What makes things move and glow' },
  { w: 'FOSSIL', c: 'Science', clue: 'An ancient creature turned to stone' },
  { w: 'COMET', c: 'Science', clue: 'An icy wanderer with a glowing tail' },
  { w: 'NEUTRON', c: 'Science', clue: 'A tiny particle with no charge' },
  { w: 'SATELLITE', c: 'Science', clue: 'It circles Earth and beams signals' },
  { w: 'TELESCOPE', c: 'Science', clue: 'It brings far stars close' },
  { w: 'ATOM', c: 'Science', clue: 'The smallest piece of matter' },
  { w: 'PRISM', c: 'Science', clue: 'Glass that splits light into colour' },
  // Everyday
  { w: 'UMBRELLA', c: 'Everyday', clue: 'It opens over you in the rain' },
  { w: 'KEYBOARD', c: 'Everyday', clue: 'Letters under your fingertips' },
  { w: 'LANTERN', c: 'Everyday', clue: 'A little lamp you carry at night' },
  { w: 'MIRROR', c: 'Everyday', clue: 'It shows you your own face' },
  { w: 'WALLET', c: 'Everyday', clue: 'It holds your cards and cash' },
  { w: 'GUITAR', c: 'Everyday', clue: 'Six strings you strum and pick' },
  { w: 'BICYCLE', c: 'Everyday', clue: 'Two wheels, pedals and a bell' },
  { w: 'CAMERA', c: 'Everyday', clue: 'It keeps a moment in a picture' },
  { w: 'LADDER', c: 'Everyday', clue: 'You climb it rung by rung' },
  { w: 'PILLOW', c: 'Everyday', clue: 'Soft rest for a sleepy head' },
  { w: 'WINDOW', c: 'Everyday', clue: 'Glass that lets the daylight in' },
  { w: 'BACKPACK', c: 'Everyday', clue: 'It carries your books on your back' },
  { w: 'SCISSORS', c: 'Everyday', clue: 'Two blades that snip paper' },
  { w: 'CANDLE', c: 'Everyday', clue: 'Wax and a flame for dark nights' },
  { w: 'BRUSH', c: 'Everyday', clue: 'It paints colour onto paper' },
  { w: 'TOASTER', c: 'Everyday', clue: 'It browns your bread at breakfast' },
];

/** The word with its vowels stolen: each vowel becomes '_', consonants stay. */
export function stealVowels(word) {
  return [...word].map((ch) => ('AEIOU'.includes(ch) ? '_' : ch)).join('');
}

/** The positions in `word` where a vowel was stolen, left to right. */
export function vowelSlots(word) {
  const slots = [];
  [...word].forEach((ch, i) => {
    if ('AEIOU'.includes(ch)) slots.push(i);
  });
  return slots;
}
