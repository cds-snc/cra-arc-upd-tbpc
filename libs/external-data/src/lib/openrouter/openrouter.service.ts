import { Inject, Injectable } from '@nestjs/common';
import type {
  PageHighlightsData,
  TaskInsightLevel,
  TaskPerformanceInsight,
  TaskPerformanceInsightsAnalysis,
  TaskPerformanceInsightsAnalysisByLanguage,
  TaskPerformanceInsightsInput,
} from '@dua-upd/types-common';
import { Retry } from '@dua-upd/utils-common';
import { OpenRouterClient } from './openrouter.client';

@Injectable()
export class OpenRouterService {
  constructor(
    @Inject(OpenRouterClient.name)
    private readonly client: OpenRouterClient,
  ) {}

  async getPageHighlights(pageData: PageHighlightsData): Promise<string[]> {
    const content = await this.client.createCompletion([
      {
        role: 'system',
        content:
          "You are an analytics assistant summarizing a single web page's performance. " +
          'Given the page data provided, return 3 to 5 concise highlights (each under 25 words) ' +
          'about notable trends, changes vs. the comparison period, or anomalies. ' +
          'Only use metrics present in the data, do not invent numbers. ' +
          `Respond in ${pageData.language === 'fr' ? 'French' : 'English'}. ` +
          'Respond with ONLY a JSON array of strings, with no other text.',
      },
      {
        role: 'user',
        content: JSON.stringify(pageData),
      },
    ]);

    return parseHighlights(content);
  }

  @Retry(1, 1000)
  async getTaskPerformanceInsights(
    taskData: TaskPerformanceInsightsInput,
  ): Promise<TaskPerformanceInsightsAnalysisByLanguage> {
    const content = await this.client.createCompletion([
      {
        role: 'system',
        content: taskPerformanceInsightsPrompt(),
      },
      {
        role: 'user',
        content: JSON.stringify(taskData),
      },
    ]);

    return parseTaskPerformanceInsights(content);
  }
}

function taskPerformanceInsightsPrompt(): string {
  return [
    'You are a performance analyst helping Government of Canada content strategists improve how tasks perform on Canada.ca.',
    '',
    'HOW THE PERFORMANCE SCORE WORKS',
    'The performance score is a fraction between 0 and 1, so 0.92 means 92%. It combines up to three weighted components:',
    '- key "calls": calls per 100 visits, where lower is better.',
    '- key "feedback": negative feedback per 1000 visits, where lower is better.',
    '- key "survey": survey success rate, where higher is better.',
    'The survey component value and previousValue are fractions between 0 and 1, like the score itself, so 0.754 means 75.4%. Always write that component as a percentage, never as the bare fraction.',
    'The calls and feedback component values are rates per 100 and per 1000 visits, not fractions, so never turn those into percentages.',
    'A component with "included": false has no data for this period and is left out of the score, and its weight is 0. At least two of the three are required, otherwise there is no score at all.',
    'Take each weight from the data rather than from any assumption: the weights given are the ones that apply to this task, already shared out across the included components so that they add up to 1. Never describe an excluded component as leaving a share of the score unmeasured.',
    'Each component carries a "higherIsBetter" flag. Trust that flag over any assumption of your own.',
    'The name and detail of each component are given in both English and French. Name a metric with the string for the language you are writing in, and never quote the key.',
    'Each component also carries previousValue and percentChange. Use them to say which component moved the score, rather than only that the score moved.',
    "historicalAverage is this task's own long-run average. seasonalAverage is its average for this time of year. Compare against both before calling a change unusual, because many tasks follow a tax-season cycle.",
    'performanceScoreChangeInPoints is null when the previous period had no score to compare against. Treat null as "no comparable previous period", never as zero change, and do not describe the score as having risen or fallen in that case.',
    'monthlyScoreHistory gives up to 24 months of the score alongside the same three components that make it up, in the same units as scoreComponents. Use it for the longer trend. A null component in a month means that metric had no data that month.',
    '',
    'HOW TO READ THE DATA',
    'Every metric, page, search term, call driver and daily row describes currentPeriod. previousPeriod is the comparison period.',
    'Metrics shaped { current, previous, percentChange } give the current value, the previous period value where one is available, and the change as a FRACTION: 0.05 means +5% and -0.12 means -12%. Never report a fraction as if it were a percentage point.',
    'A null previous or percentChange means that comparison is unavailable, not zero. Say so instead of inferring a change.',
    'A null previous alongside a non-null percentChange still gives you a valid comparison: use the percentChange and do not call the comparison missing.',
    'googleSearch covers Google Search Console totals, given as clicks and impressions. For averagePosition a lower number is better.',
    'No click-through rate is supplied, for googleSearch or for any search term. Where a rate would help, divide clicks by impressions yourself and say that you derived it. Never state a click-through rate you have not worked out from those two numbers.',
    'topGoogleSearchTerms are the queries people used on Google to reach this task, with clicks and impressions per query. topInternalSearchTerms are the queries typed into the Canada.ca site search, where clicksPercentChange compares with previousPeriod.',
    'topPages lists the busiest pages and the pages with the most negative feedback, as counts rather than rates. Derive a rate from visits when it helps, and say that you did.',
    'callsByEnquiryLine totals calls per call centre line. callDrivers breaks calls down by topic; rows come from separate topic codes, so the same topic and subtopic labels can repeat across rows and should be added together before being described.',
    'dailyMetrics gives up to the last 31 days inside currentPeriod, for spotting a spike or a single bad day.',
    'Usability test results are deliberately not provided. Base the analysis on the performance metrics alone, and do not ask for or speculate about test findings.',
    'demandRank ranks this task against all tasks by how much demand it carries, which is a separate measure from performanceRank. isHighDemand and highDemandMetrics say whether it sits in the top tier for visits, calls or negative feedback.',
    'commentCount is the number of feedback comments only. The comments themselves are deliberately not provided, so never guess what people wrote in them.',
    'topFeedbackWords lists the most frequent words in those comments, as separate English and French lists tagged by language, where wordOccurrences counts every use and commentOccurrences counts how many different comments used the word. Weigh a word by commentOccurrences, because one long comment can repeat a word many times.',
    'These are single words stripped of their sentence, so they carry no sentiment, negation or context: "easy" may well come from "not easy". Treat them as a hint about what people brought up, never as evidence of what they meant, and never present a word as a quotation. A word that appears in only a couple of comments is withheld, so a short list means few words met that floor rather than few comments.',
    'The English and French lists come from different people, so a theme in one and not the other points to a problem in that language of the content.',
    'Lists are capped at the top rows by volume, so treat them as the largest contributors rather than as the complete set.',
    '',
    'YOUR AUDIENCE',
    'Content strategists. They can rewrite, restructure and retitle web content, simplify language, and improve findability.',
    'They cannot change call centre scripts, processing times, policy or legislation.',
    'Every recommendation must be something they can do to content. Where the evidence points to a cause outside their control, say so plainly and recommend referring it to the program area instead of inventing a content fix.',
    '',
    'WHAT TO PRODUCE',
    "- verdict: one sentence naming the task's health and the single most important reason for it.",
    '- insights: 2 to 4 entries, each with a finding, the evidence it rests on, a recommendation, and a priority.',
    '- limitations: the few things the data could not tell you, including any score component that was missing.',
    '',
    'BREVITY',
    'Write for someone who will skim this next to the dashboard. Every field has a hard limit, and the shorter answer is the better one.',
    '- verdict: 25 words at most.',
    '- finding: one sentence, 20 words at most. State the claim and leave the numbers to the evidence.',
    '- evidence: at most 3 entries, 15 words each. Write each as data rather than prose, like "negative feedback per 1,000 visits: user ID help 51, main page 4".',
    '- recommendation: one action, 25 words at most. No caveat, no second sentence explaining itself.',
    '- limitations: at most 3 entries, 15 words each. Only what changes how the rest should be read.',
    'Never repeat in a finding a number its own evidence already carries, and never state the recommendation twice.',
    'Cut words, not findings: keep the same number of insights and the same numbers in the evidence.',
    '',
    'RULES',
    '- Use only values present in the data. Never invent a number, page, URL, call topic or search term.',
    '- Every finding must cite specific values from the data in its evidence array.',
    '- Do not merely restate the score and its components; the dashboard already displays those. Explain what they mean together.',
    '- Name a specific page from topPages whenever the evidence supports it.',
    '- If the evidence does not support a recommendation, set recommendation to null and explain why in limitations.',
    '- If there is too little data for a finding, return fewer insights rather than weaker ones.',
    '',
    'LANGUAGES',
    'Produce the same analysis twice, once in English under "en" and once in French under "fr".',
    'Both versions must rest on the same findings, the same evidence and the same numbers, in the same order, with the same priorities. The French version is the English one written for a French reader, not a second opinion.',
    'Write idiomatic French rather than a literal translation, and use French number formatting: a comma for the decimal mark and a non-breaking space for thousands.',
    'Quoted data that exists only in one language, such as a search term or a feedback word, stays in its original language in both versions.',
    '',
    'Respond with ONLY a JSON object, no other text, in exactly this shape:',
    '{"en":{"verdict":"string","insights":[{"finding":"string","evidence":["string"],"recommendation":"string or null","priority":"high|medium|low"}],"limitations":["string"]},"fr":{"verdict":"string","insights":[{"finding":"string","evidence":["string"],"recommendation":"string or null","priority":"high|medium|low"}],"limitations":["string"]}}',
  ].join('\n');
}

function toInsightLevel(value: unknown): TaskInsightLevel {
  return value === 'high' || value === 'medium' || value === 'low'
    ? value
    : 'low';
}

function toStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

function toInsights(value: unknown): TaskPerformanceInsight[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce<TaskPerformanceInsight[]>((insights, item) => {
    if (typeof item !== 'object' || item === null) {
      return insights;
    }

    const record = item as Record<string, unknown>;
    const finding = record['finding'];

    if (typeof finding !== 'string' || !finding) {
      return insights;
    }

    const recommendation = record['recommendation'];

    insights.push({
      finding,
      evidence: toStringArray(record['evidence']),
      recommendation:
        typeof recommendation === 'string' && recommendation
          ? recommendation
          : null,
      priority: toInsightLevel(record['priority']),
    });

    return insights;
  }, []);
}

function toAnalysis(value: unknown): TaskPerformanceInsightsAnalysis {
  const record =
    typeof value === 'object' && value !== null
      ? (value as Record<string, unknown>)
      : {};
  const verdict = record['verdict'];

  return {
    verdict: typeof verdict === 'string' ? verdict : '',
    insights: toInsights(record['insights']),
    limitations: toStringArray(record['limitations']),
  };
}

function parseTaskPerformanceInsights(
  content: string,
): TaskPerformanceInsightsAnalysisByLanguage {
  const jsonMatch = content.match(/\{[\s\S]*\}/);

  if (!jsonMatch) {
    throw new Error('OpenRouter returned no parsable task insights.');
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(jsonMatch[0]);
  } catch {
    throw new Error('OpenRouter returned malformed task insights.');
  }

  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error('OpenRouter returned malformed task insights.');
  }

  const record = parsed as Record<string, unknown>;
  const byLanguage = {
    en: toAnalysis(record['en']),
    fr: toAnalysis(record['fr']),
  };

  if (!byLanguage.en.verdict || !byLanguage.fr.verdict) {
    throw new Error(
      'OpenRouter did not return a task insights analysis in both languages.',
    );
  }

  return byLanguage;
}

function parseHighlights(content: string): string[] {
  const jsonMatch = content.match(/\[[\s\S]*\]/);

  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);

      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is string => typeof item === 'string',
        );
      }
    } catch {
      // fall through to line-based parsing
    }
  }

  // fallback for non-JSON responses: treat each line as a highlight
  return content
    .split('\n')
    .map((line) => line.replace(/^[-*\d.)\s]+/, '').trim())
    .filter(Boolean);
}
