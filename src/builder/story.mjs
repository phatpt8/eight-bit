export const MAX_PAGES = 12;
export const MAX_ITEMS = 20;
export const MAX_TEXT = 600;
export const STORY_STORAGE = 'eight-bit-story-v1';
export const STORY_FORMAT = 'eight-bit-story';
export const CHALLENGES = [
  { id:'none', label:'Choose a story idea' },
  { id:'lost', label:'Find something lost' },
  { id:'friend', label:'Make a new friend' },
  { id:'journey', label:'Go on a surprise journey' },
  { id:'help', label:'Help someone' },
  { id:'mystery', label:'Solve a little mystery' },
  { id:'own', label:'My own idea' },
];
export function blankPage(id) { return { id, landscape:'wheat', characters:[], text:'', animated:true, thoughts:true }; }
export function newStory() { return { format:STORY_FORMAT, version:1, title:'', challenge:'none', pages:[{...blankPage(1), characters:[{ id:1,type:'girl',x:154,y:145,seed:1 },{ id:2,type:'dog',x:202,y:153,seed:2 }]}] }; }
// Reset only the active illustration; the page's identity and words remain intact.
export function resetPageWorld(page, animated) {
  const defaults = newStory().pages[0];
  return { ...page, landscape:defaults.landscape, characters:defaults.characters, animated, thoughts:defaults.thoughts };
}
export function copyPage(page, id) { return { ...page, id, characters:page.characters.map((item) => ({...item})) }; }
export function movePage(pages, index, delta) {
  const target = index + delta;
  if (index < 0 || index >= pages.length || target < 0 || target >= pages.length) return pages;
  const copy = [...pages]; [copy[index], copy[target]] = [copy[target], copy[index]]; return copy;
}
// Reject invalid or unsupported files rather than silently discarding a child's work.
export function readStory(raw, landscapeIds, itemIds) {
  try {
    if (typeof raw !== 'string' || raw.length > 256000) return null;
    const data = JSON.parse(raw);
    if (data?.format !== STORY_FORMAT || data.version !== 1 || typeof data.title !== 'string' || data.title.length > 80 || !CHALLENGES.some((c) => c.id === data.challenge) || !Array.isArray(data.pages) || data.pages.length < 1 || data.pages.length > MAX_PAGES) return null;
    const pageIds = new Set();
    const pages = data.pages.map((page) => {
      if (!Number.isSafeInteger(page?.id) || page.id < 1 || pageIds.has(page.id) || !landscapeIds.has(page.landscape) || typeof page.text !== 'string' || page.text.length > MAX_TEXT || typeof page.animated !== 'boolean' || typeof page.thoughts !== 'boolean' || !Array.isArray(page.characters) || page.characters.length > MAX_ITEMS) throw new Error('Invalid page');
      pageIds.add(page.id); const ids = new Set();
      const characters = page.characters.map((item) => {
        if (!Number.isSafeInteger(item?.id) || item.id < 1 || ids.has(item.id) || !itemIds.has(item.type) || !Number.isFinite(item.x) || item.x < 0 || item.x > 320 || !Number.isFinite(item.y) || item.y < 0 || item.y > 180 || !Number.isFinite(item.seed) || (item.lightOn !== undefined && typeof item.lightOn !== 'boolean')) throw new Error('Invalid item');
        ids.add(item.id); return { id:item.id,type:item.type,x:item.x,y:item.y,seed:item.seed,...(item.lightOn !== undefined ? {lightOn:item.lightOn} : {}) };
      });
      return {id:page.id,landscape:page.landscape,text:page.text,animated:page.animated,thoughts:page.thoughts,characters};
    });
    return {format:STORY_FORMAT,version:1,title:data.title,challenge:data.challenge,pages};
  } catch { return null; }
}
