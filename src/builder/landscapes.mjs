// Stable scene IDs are part of saved story files. Groups are only for browsing.
export const LANDSCAPE_GROUPS = [
  { id: 'everyday', label: 'Home & town', emoji: '🏡', scenes: [
    { id: 'cozy-home', label: 'Cozy home' }, { id: 'school', label: 'Classroom' }, { id: 'village', label: 'Little village' },
    { id: 'city-morning', label: 'City morning' }, { id: 'city', label: 'City lights' }, { id: 'office', label: 'Office' },
  ] },
  { id: 'nature', label: 'Nature', emoji: '🌼', scenes: [
    { id: 'garden', label: 'Flower garden' }, { id: 'wheat', label: 'Wheat field' }, { id: 'beach', label: 'Beach waves' },
    { id: 'tropical', label: 'Tropical forest' }, { id: 'mountain', label: 'Mountains' }, { id: 'snow', label: 'Snowy woods' }, { id: 'desert', label: 'Desert dunes' },
  ] },
  { id: 'adventure', label: 'Magic & adventure', emoji: '✨', scenes: [
    { id: 'forest', label: 'Enchanted forest' }, { id: 'castle', label: 'Storybook castle' }, { id: 'cave', label: 'Crystal cave' },
    { id: 'pirate-island', label: 'Treasure island' }, { id: 'underwater', label: 'Underwater' }, { id: 'space', label: 'Outer space' }, { id: 'storm', label: 'Hurricane storm' },
  ] },
  { id: 'showtime', label: 'Showtime', emoji: '🎭', scenes: [
    { id: 'stage', label: 'Theater stage' }, { id: 'boxing', label: 'Boxing ring' },
  ] },
];
export const LANDSCAPES = LANDSCAPE_GROUPS.flatMap((group) => group.scenes);
export const landscapeGroupFor = (id) => LANDSCAPE_GROUPS.find((group) => group.scenes.some((scene) => scene.id === id))?.id ?? LANDSCAPE_GROUPS[0].id;
