/* Recognize explicit practice requests in the Study composer. No network or model calls. */
function parseStudyPracticeRequest(input) {
  const text = String(input || '').trim().replace(/[’‘]/g, "'");
  const match = text.match(/\b(flash[\s-]*cards?|quizzes|quiz)\b/i);
  if (!match) return null;
  const kind = /^flash/i.test(match[1]) ? 'flash' : 'quiz';
  const before = text.slice(0, match.index).trim();
  const after = text.slice(match.index + match[0].length).trim();

  // Questions about a tool and requests to avoid it are not requests to create it.
  if (/\b(?:don't|do not|never|avoid|without|instead of|rather than|no)\b/i.test(before)) return null;
  if (/\b(?:what|why|explain|describe|define|compare|how|tell me about)\b/i.test(before)) return null;
  if (/\b(?:app|function|script|program)\s+(?:to|for|that|with)\b/i.test(before)) return null;
  const verbs = /\b(?:create|make|build|generate|prepare|give|write|design|start|take|get|want|need|like)\b/i;
  const conversion = before.match(/\b(?:turn|convert|transform)\s+([\s\S]+?)\s+(?:into|to)\s*(?:(?:an?|some|\d+)\s*)?$/i);
  const startsWithActivity = /^(?:(?:please|an?|some|\d+)\s*)*$/i.test(before);
  const quizMe = kind === 'quiz' && /^me\b/i.test(after);
  if (!verbs.test(before) && !conversion && !startsWithActivity && !quizMe) return null;

  const clean = value => value.replace(/[?.!\s]+$/, '').replace(/(?:,?\s+)?\bplease$/i, '').trim();
  let topic = clean(after)
    .replace(/^(?:(?:for\s+)?(?:me|us)\b\s*)/i, '')
    .replace(/^(?:on|about|for|from|of|covering|regarding|based\s+on)\b\s*|^[:—–-]\s*/i, '').trim();
  if (!topic) {
    topic = conversion ? conversion[1] : before
      .replace(/^(?:please[,\s]*)?(?:(?:can|could|would|will)\s+(?:you|I|we)(?:\s+|$))?(?:please\s+)?/i, '')
      .replace(/^[\s\S]*\b(?:create|make|build|generate|prepare|give|write|design|start|take|get|want|need|like)\b\s*/i, '')
      .replace(/^(?:(?:me|us|an?|the|some|few|please|to|have)\b[\s-]*)+/i, '')
      .replace(/^(?:(?:\d+[\s-]+questions?|multiple[\s-]+choice|practice|short|quick|brief)\b\s*)+/i, '')
      .replace(/^\d+(?:\s+|$)/, '');
  }
  return { kind, topic: clean(topic) };
}

if (typeof module !== 'undefined' && module.exports) module.exports = parseStudyPracticeRequest;
