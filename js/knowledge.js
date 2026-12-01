/* 本地知识库检索：事实锁定层。
   打分规则仍是「命中词长度累加」，但索引词从 keywords 扩到 keywords + aliases，
   这样「工资/薪酬/待遇」「瞎编/瞎说」这些同义词才真正参与检索。
   search() 返回 [{ id, category, answer, score }]，空数组表示没找到。
   另外记住上一轮命中（rememberHits / resolveFollowUp），让「刚才那个」有据可依，
   不再靠把两句话拼起来硬猜。
   对外暴露 rebuild() / search() / rememberHits() / resolveFollowUp() / fallbackAnswer()。 */
import { ID } from "./profile.js";

let index = [];
let lastHits = [];

function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[\s,，。？！?!、；;：:（）()\[\]【】"'“”‘’·.\-—…~～]/g, "");
}

export function rebuild(knowledge) {
  index = (knowledge || []).map(function (entry) {
    // keywords 是主词，aliases 是同义词。以前只用 keywords，同义词等于白填。
    const terms = [];
    const seen = new Set();
    (entry.keywords || []).concat(entry.aliases || []).forEach(function (raw) {
      const term = normalizeText(raw);
      if (!term || seen.has(term)) return;
      seen.add(term);
      terms.push(term);
    });
    return {
      id: entry.id || "",
      category: entry.category || "",
      answer: entry.answer,
      keywords: terms.sort(function (a, b) { return b.length - a.length; })
    };
  });
  lastHits = [];
}

/* 返回命中列表：分数降序，最多 top 条。阈值 2 与打分规则都不变。 */
export function search(question, top) {
  const q = normalizeText(question);
  if (!q) return [];
  const limit = Number(top) > 0 ? Number(top) : 3;
  const hits = [];

  index.forEach(function (entry) {
    let score = 0;
    const matched = [];
    entry.keywords.forEach(function (term) {
      if (q.indexOf(term) === -1) return;
      if (matched.some(function (longer) { return longer.indexOf(term) !== -1; })) return;
      matched.push(term);
      score += term.length;
    });
    if (score >= 2) {
      hits.push({ id: entry.id, category: entry.category, answer: entry.answer, score: score });
    }
  });

  hits.sort(function (a, b) { return b.score - a.score; });
  return hits.slice(0, limit);
}

/* 记住本轮命中，供下一轮指代使用。只存前三条。 */
export function rememberHits(hits) {
  lastHits = (hits || []).slice(0, 3).map(function (hit) {
    return { id: hit.id, category: hit.category, answer: hit.answer, score: hit.score };
  });
}

/* 多轮指代：把「第二个」「刚才那个」「展开说说」解析成上一轮的具体条目。
   不再把上一句和这一句拼起来重搜——那只是碰巧对，遇到「第二个」必然错。 */
export function resolveFollowUp(question) {
  const q = String(question || "");
  if (!lastHits.length) return [];
  if (/第二个|第2个/.test(q)) return lastHits.slice(1, 2);
  if (/第三个|第3个/.test(q)) return lastHits.slice(2, 3);
  if (/第[一1]个/.test(q)) return lastHits.slice(0, 1);
  if (/刚才|刚刚|上面|之前|那个|这个|它|展开|详细说|再说|继续/.test(q)) {
    return lastHits.slice(0, 1);
  }
  return [];
}

export function fallbackAnswer() {
  return "这个我不确定，你可以直接联系我：电话 **" + ID.phone + "**，邮箱 **" + ID.email + "**。\n也可以换个问法，比如问我「做过什么项目」「技术栈熟练度」「期望薪资」。";
}

/* 首屏兜底数据立即建索引；异步加载 data.json 后由 main.js 调用 rebuild() 覆盖。 */
import { PROFILE } from "./profile.js";
rebuild(PROFILE.knowledge);
