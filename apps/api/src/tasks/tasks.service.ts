import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Types } from 'mongoose';
import type { Cache } from 'cache-manager';
import { DbService } from '@dua-upd/db';
import type {
  ApiParams,
  IReports,
  TaskInsightsLanguage,
  TaskDetailsData,
  TaskPerformanceInsightsData,
  TaskPerformanceMetricChange,
  TaskPerformanceInsightsInput,
  TaskPerformanceInsightsRequest,
  TaskPerformanceScoreComponent,
  TasksHomeData,
  DateRange,
} from '@dua-upd/types-common';
import { OpenRouterService } from '@dua-upd/external-data';
import {
  dateRangeSplit,
  getHighDemandMetricStats,
  getLatestTaskSuccessRate,
  getSelectedPercentChange,
  parseDateRangeString,
  percentChange,
  type UnwrapPromise,
  type HighDemandMetric,
} from '@dua-upd/utils-common';
import { FeedbackService } from '@dua-upd/api/feedback';
import { omit, uniqBy } from 'rambdax';

const DOCUMENTS_URL = () => process.env.DOCUMENTS_URL || '';

type ViewTaskType = UnwrapPromise<
  ReturnType<DbService['views']['tasks']['getAllWithComparisons']>
>[number];

type TmfCacheValue = {
  tmf_total_tasks: number;
  perf_total_tasks: number;
  highDemandThresholds: Record<HighDemandMetric, number | null>;
  tmfTaskMap: Map<
    string,
    {
      visits_score: number;
      calls_score: number;
      dyf_total_score: number;
      survey_score: number;
      overall_score: number;
      tmf_rank: number;
      performance_score: number | null;
      perf_rank: number | null;

      is_high_demand: boolean;
      high_demand_metrics: HighDemandMetric[];
    }
  >;
};

type HighDemandThresholds = Record<HighDemandMetric, number | null>;

const tasksHomeCacheKey = (
  dateRangeString: string,
  comparisonDateRangeString: string,
) => `getTasksHomeData-${dateRangeString}-${comparisonDateRangeString}`;

const taskPerformanceInsightsCacheKey = (
  params: TaskPerformanceInsightsRequest,
) =>
  `getTaskPerformanceInsights-${params.id}-${params.dateRange}-${params.comparisonDateRange}-${params.language}`;

const insightsLanguages = [
  'en',
  'fr',
] as const satisfies readonly TaskInsightsLanguage[];

const INSIGHTS_TOP_PAGES_LIMIT = 10;
const INSIGHTS_TOP_SEARCH_TERMS_LIMIT = 25;
const INSIGHTS_TOP_CALL_DRIVERS_LIMIT = 15;
const INSIGHTS_DAILY_METRICS_LIMIT = 31;
const INSIGHTS_TOP_FEEDBACK_WORDS_LIMIT = 25;
// A word used in only a handful of comments can carry a name or other personal
// detail, so the payload keeps a higher floor than the feedback service's own.
const INSIGHTS_FEEDBACK_WORD_MIN_COMMENTS = 3;

const tmfCacheKey = (
  dateRangeString: string,
  comparisonDateRangeString: string,
) => `tmf-${dateRangeString}-${comparisonDateRangeString}`;

@Injectable()
export class TasksService {
  constructor(
    private db: DbService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private feedbackService: FeedbackService,
    private openRouterService: OpenRouterService,
  ) {}

  async getTasksHomeData(
    dateRangeString: string,
    comparisonDateRangeString: string,
  ): Promise<TasksHomeData> {
    const cacheKey = tasksHomeCacheKey(
      dateRangeString,
      comparisonDateRangeString,
    );

    const cachedData = await this.cacheManager.get<TasksHomeData>(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    const dateRange = parseDateRangeString(dateRangeString);
    const comparisonDateRange = parseDateRangeString(comparisonDateRangeString);

    const {
      totalCalls,
      totalCallsPercentChange,
      totalVisits,
      totalVisitsPercentChange,
    } = await this.getTotalMetricsWithComparison(
      dateRange,
      comparisonDateRange,
    );

    console.time('tasks');

    const tasks = await this.db.views.tasks.getAllWithComparisons(
      dateRange,
      comparisonDateRange,
    );

    console.timeEnd('tasks');

    await this.setTmfCache(dateRangeString, comparisonDateRangeString, tasks);

    const documentsUrl = DOCUMENTS_URL();

    const reports = (await this.db.collections.reports
      .find(
        { type: 'tasks' },
        {
          en_title: 1,
          fr_title: 1,
          en_attachment: 1,
          fr_attachment: 1,
        },
      )
      .exec()
      .then((reports) =>
        reports.map((report) => ({
          ...omit(['_id'], report),
          en_attachment: report.en_attachment?.map((attachment) => ({
            ...attachment,
            storage_url: `${documentsUrl}${attachment.storage_url}`,
          })),
          fr_attachment: report.fr_attachment?.map((attachment) => ({
            ...attachment,
            storage_url: `${documentsUrl}${attachment.storage_url}`,
          })),
        })),
      )) as IReports[];

    const results = {
      dateRange: dateRangeString,
      dateRangeData: tasks.map(omit(['ux_tests'])),
      totalVisits,
      percentChange: totalVisitsPercentChange,
      totalCalls,
      percentChangeCalls: totalCallsPercentChange,
      reports,
    };

    await this.cacheManager.set(cacheKey, results);

    return results;
  }

  private async setTmfCache(
    dateRangeString: string,
    comparisonDateRangeString: string,
    tasks: ViewTaskType[],
  ) {
    const total_tasks = tasks.length;

    const perf_total_tasks = tasks.filter(
      ({ performance_score }) => performance_score >= 0,
    ).length;

    const highDemandStats = getHighDemandMetricStats(tasks);

    const highDemandThresholds: HighDemandThresholds = {
      visits: highDemandStats.visits.p90,
      calls: highDemandStats.calls.p90,
      dyf_no: highDemandStats.dyf_no.p90,
    };

    const isAboveThreshold = (value: number, threshold: number) =>
      value > threshold;

    const tmfTaskMap = new Map(
      tasks
        .toSorted((a, b) => {
          const aScored = a.performance_score != null;
          const bScored = b.performance_score != null;

          if (aScored !== bScored) {
            return aScored ? -1 : 1;
          }

          if (!aScored || !bScored) {
            return a.tmf_rank - b.tmf_rank;
          }

          const scoreDiff = b.performance_score - a.performance_score;

          if (scoreDiff !== 0) {
            return scoreDiff;
          }

          return a.tmf_rank - b.tmf_rank;
        })
        .map((task, index) => {
          const high_demand_metrics: HighDemandMetric[] = [];

          if (isAboveThreshold(task.visits, highDemandThresholds.visits)) {
            high_demand_metrics.push('visits');
          }

          if (isAboveThreshold(task.calls, highDemandThresholds.calls)) {
            high_demand_metrics.push('calls');
          }

          if (isAboveThreshold(task.dyf_no, highDemandThresholds.dyf_no)) {
            high_demand_metrics.push('dyf_no');
          }

          return [
            task._id,
            {
              visits_score: task.visits_score,
              calls_score: task.calls_score,
              dyf_total_score: task.dyf_total_score,
              survey_score: task.survey_score,
              overall_score: task.overall_score,
              tmf_rank: task.tmf_rank,
              performance_score: task.performance_score ?? null,
              perf_rank: task.performance_score != null ? index + 1 : null,
              is_high_demand: high_demand_metrics.length > 0,
              high_demand_metrics,
            },
          ];
        }),
    );

    const cacheKey = tmfCacheKey(dateRangeString, comparisonDateRangeString);

    await this.cacheManager.set(cacheKey, {
      tmf_total_tasks: total_tasks,
      perf_total_tasks,
      highDemandThresholds,
      tmfTaskMap,
    } satisfies TmfCacheValue);
  }

  private async getCachedTmfData(
    taskId: string,
    dateRangeString: string,
    comparisonDateRangeString: string,
  ) {
    if (
      !(await this.cacheManager.stores[0].has(
        tasksHomeCacheKey(dateRangeString, comparisonDateRangeString),
      ))
    ) {
      console.log(
        `Cache miss for tasks home data for date range ${dateRangeString} and comparison date range ${comparisonDateRangeString}. Fetching and caching data...`,
      );
      await this.getTasksHomeData(dateRangeString, comparisonDateRangeString);
    }

    const cachedDateRangeData = await this.cacheManager.get<TmfCacheValue>(
      tmfCacheKey(dateRangeString, comparisonDateRangeString),
    );

    // in theory, this should never actually happen
    if (!cachedDateRangeData) {
      throw new Error(
        `No cached TMF data found for date range ${dateRangeString} and comparison date range ${comparisonDateRangeString}`,
      );
    }

    const taskData = cachedDateRangeData.tmfTaskMap.get(taskId);

    // this shouldn't happen either, unless the task id isn't valid, in which case an error should already be thrown
    if (!taskData) {
      throw new Error(
        `No cached TMF data found for task id ${taskId} in date range ${dateRangeString} and comparison date range ${comparisonDateRangeString}`,
      );
    }

    return {
      ...taskData,
      tmf_total_tasks: cachedDateRangeData.tmf_total_tasks,
      perf_total_tasks: cachedDateRangeData.perf_total_tasks,
      highDemandThresholds: cachedDateRangeData.highDemandThresholds,
    };
  }

  async getTotalMetricsWithComparison(
    dateRange: DateRange<Date>,
    comparisonDateRange: DateRange<Date>,
  ) {
    console.time('totalMetrics');

    const [totalCalls, totalVisits, previousCalls, previousVisits] =
      await Promise.all([
        this.db.collections.callDrivers
          .aggregate<{ totalCalls: number }>()
          .match({
            tasks: { $elemMatch: { $exists: true } },
            date: { $gte: dateRange.start, $lte: dateRange.end },
          })
          .group({
            _id: null,
            totalCalls: {
              $sum: '$calls',
            },
          })
          .then((results) => results?.[0]?.totalCalls),
        this.db.views.pages
          .aggregate<{ totalVisits: number }>({
            dateRange,
            'tasks.0': { $exists: true },
          })
          .group({
            _id: null,
            totalVisits: {
              $sum: '$visits',
            },
          })
          .then((results) => results?.[0]?.totalVisits),

        this.db.collections.callDrivers
          .aggregate<{ totalCalls: number }>()
          .match({
            tasks: { $elemMatch: { $exists: true } },
            date: {
              $gte: comparisonDateRange.start,
              $lte: comparisonDateRange.end,
            },
          })
          .group({
            _id: null,
            totalCalls: {
              $sum: '$calls',
            },
          })
          .then((results) => results?.[0]?.totalCalls),
        this.db.views.pages
          .aggregate<{ totalVisits: number }>({
            dateRange: comparisonDateRange,
            'tasks.0': { $exists: true },
          })
          .group({
            _id: null,
            totalVisits: {
              $sum: '$visits',
            },
          })
          .then((results) => results?.[0]?.totalVisits),
      ]);
    console.timeEnd('totalMetrics');

    return getSelectedPercentChange(
      ['totalCalls', 'totalVisits'],
      { totalCalls, totalVisits },
      { totalCalls: previousCalls, totalVisits: previousVisits },
    );
  }

  async getTaskPerformanceInsights(
    params: TaskPerformanceInsightsRequest,
  ): Promise<TaskPerformanceInsightsData> {
    if (!params || !params.id) {
      throw Error(
        'Attempted to get Task performance insights from API but no id was provided.',
      );
    }

    if (!params.comparisonDateRange) {
      throw Error(
        'Attempted to get Task performance insights from API but no comparisonDateRange was provided.',
      );
    }

    const cacheKey = taskPerformanceInsightsCacheKey(params);

    const cachedData =
      await this.cacheManager.get<TaskPerformanceInsightsData>(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    const details = await this.getTaskDetails({
      id: params.id,
      dateRange: params.dateRange,
      comparisonDateRange: params.comparisonDateRange,
    });

    const input = buildTaskPerformanceInsightsInput(details);

    const analysisByLanguage =
      await this.openRouterService.getTaskPerformanceInsights(input);

    const insightsByLanguage = Object.fromEntries(
      insightsLanguages.map((language) => [
        language,
        {
          ...analysisByLanguage[language],
          missingScoreMetrics: missingScoreMetricNames(
            input.scoreComponents,
            language,
          ),
        } satisfies TaskPerformanceInsightsData,
      ]),
    ) as Record<TaskInsightsLanguage, TaskPerformanceInsightsData>;

    await Promise.all(
      insightsLanguages.map((language) =>
        this.cacheManager.set(
          taskPerformanceInsightsCacheKey({ ...params, language }),
          insightsByLanguage[language],
        ),
      ),
    );

    return insightsByLanguage[params.language];
  }

  async getTaskDetails(params: ApiParams): Promise<TaskDetailsData> {
    if (!params || !params.id) {
      throw Error(
        'Attempted to get Task details from API but no id was provided.',
      );
    }

    if (!params.comparisonDateRange) {
      throw Error(
        'Attempted to get Task details from API but no comparisonDateRange was provided.',
      );
    }

    const cacheKey = `getTaskDetails-${params.id}-${params.dateRange}-${params.comparisonDateRange}`;
    const cachedData = await this.cacheManager.get<TaskDetailsData>(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    const taskId = new Types.ObjectId(params.id);

    const [start, end] = dateRangeSplit(params.dateRange);

    const [prevStart, prevEnd] = dateRangeSplit(params.comparisonDateRange);

    const taskData = await this.db.views.tasks.getTaskMetricsWithComparisons(
      taskId,
      { start, end },
      { start: prevStart, end: prevEnd },
    );

    const tmfData = await this.getCachedTmfData(
      params.id,
      params.dateRange,
      params.comparisonDateRange,
    );

    const commentsAndWords = await this.feedbackService.getCommentsAndWords({
      dateRange: parseDateRangeString(params.dateRange),
      type: 'task',
      id: params.id,
    });

    const { start: prevDateRangeStart, end: prevDateRangeEnd } =
      parseDateRangeString(params.comparisonDateRange);

    const numComments =
      commentsAndWords.en.comments.length + commentsAndWords.fr.comments.length;

    const numPreviousComments = await this.db.collections.feedback
      .countDocuments({
        date: { $gte: prevDateRangeStart, $lte: prevDateRangeEnd },
        tasks: taskId,
      })
      .exec();

    const numCommentsPercentChange =
      numPreviousComments && !Number.isNaN(numPreviousComments)
        ? percentChange(numComments, numPreviousComments)
        : null;

    const uxTests = taskData.ux_tests
      ?.map((uxTest) => ({
        _id: uxTest._id,
        _project_id: uxTest.project,
        title: uxTest.title,
        date: uxTest.date,
        test_type: uxTest.test_type,
        success_rate: uxTest.success_rate,
        total_users: uxTest.total_users,
        scenario: uxTest.scenario,
        scenario_html: uxTest.scenario_html,
      }))
      .sort((a, b) => {
        // send null dates to the end of the list
        if ((a.date || Infinity) < (b.date || Infinity)) return 1;
        if ((a.date || Infinity) > (b.date || Infinity)) return -1;
        return 0;
      });

    const taskSuccessByUxTest = uxTests || [];

    const {
      avgTestSuccess: avgTaskSuccessFromLastTest,
      latestDate: dateFromLastTest,
      percentChange: avgSuccessPercentChange,
      valueChange: avgSuccessValueChange,
    } = getLatestTaskSuccessRate(uxTests || []);

    const returnData = {
      ...omit(['ux_tests'], taskData),
      ...tmfData,
      dateRange: params.dateRange,
      comparisonDateRange: params.comparisonDateRange,
      taskSuccessByUxTest,
      avgTaskSuccessFromLastTest,
      avgSuccessPercentChange,
      avgSuccessValueChange,
      dateFromLastTest,
      commentsAndWords,
      numComments,
      numCommentsPercentChange,
    } satisfies TaskDetailsData;

    await this.cacheManager.set(cacheKey, returnData);

    return returnData;
  }
}

function missingScoreMetricNames(
  components: TaskPerformanceScoreComponent[],
  language: TaskInsightsLanguage,
): string[] {
  return components
    .filter(({ included }) => !included)
    .map(({ name }) => name[language]);
}

const insightsScoreComponentText = {
  calls: {
    name: {
      en: 'Calls / 100 visits',
      fr: 'Appels / 100 visites',
    },
    detail: (calls: number, visits: number) => ({
      en: `${calls} calls over ${visits} visits`,
      fr: `${calls} appels pour ${visits} visites`,
    }),
  },
  feedback: {
    name: {
      en: 'Negative feedback / 1,000 visits',
      fr: 'Commentaires négatifs / 1 000 visites',
    },
    detail: (negativeFeedback: number, visits: number) => ({
      en: `${negativeFeedback} negative responses over ${visits} visits`,
      fr: `${negativeFeedback} réponses négatives pour ${visits} visites`,
    }),
  },
  survey: {
    name: {
      en: 'GC task success survey',
      fr: 'Sondage du GC sur la réussite des tâches',
    },
    detail: (completed: number, total: number) => ({
      en: `${completed} of ${total} survey respondents indicated they completed the task`,
      fr: `${completed} des ${total} répondants au sondage ont indiqué avoir accompli la tâche`,
    }),
  },
};

const metricChange = (
  current: number | null | undefined,
  previous: number | null | undefined,
  percentChange: number | null | undefined,
): TaskPerformanceMetricChange => ({
  current: current ?? null,
  previous: previous ?? null,
  percentChange: percentChange ?? null,
});

const previousFromDifference = (
  current: number | null | undefined,
  difference: number | null | undefined,
) =>
  typeof current === 'number' && typeof difference === 'number'
    ? current - difference
    : null;

const withEffectiveWeights = (
  components: TaskPerformanceScoreComponent[],
): TaskPerformanceScoreComponent[] => {
  const includedWeight = components.reduce(
    (total, component) =>
      component.included ? total + component.weight : total,
    0,
  );

  return components.map((component) => ({
    ...component,
    weight:
      includedWeight && component.included
        ? component.weight / includedWeight
        : 0,
  }));
};

const changeBetween = (
  current: number | null | undefined,
  previous: number | null | undefined,
) => (!current || !previous ? null : percentChange(current, previous, 5));

const toDateOnly = (date: Date | string | null | undefined) =>
  date ? new Date(date).toISOString().slice(0, 10) : null;

function buildTaskPerformanceInsightsInput(
  details: TaskDetailsData,
): TaskPerformanceInsightsInput {
  const visits = details.visits ?? 0;
  const callsPer100Visits = details.callsPer100Visits || 0;
  const negativeFeedbackPer1000Visits = details.dyfNoPer1000Visits || 0;
  const surveyTotal = details.survey ?? 0;
  const surveyCompleted = details.survey_completed ?? 0;
  const surveySuccessRate = (surveyCompleted || 0) / (surveyTotal || 0) || null;
  const previousSurveyTotal = details.comparisonDateRangeData?.survey ?? 0;
  const previousSurveyCompleted =
    details.comparisonDateRangeData?.survey_completed ?? 0;
  const previousSurveySuccessRate =
    (previousSurveyCompleted || 0) / (previousSurveyTotal || 0) || null;
  const previousCallsPer100Visits = previousFromDifference(
    callsPer100Visits,
    details.callsPer100VisitsDifference,
  );
  const previousNegativeFeedbackPer1000Visits = previousFromDifference(
    negativeFeedbackPer1000Visits,
    details.dyfNoPer1000VisitsDifference,
  );
  const performanceScore = details.performance_score ?? null;
  const changeInPoints =
    typeof details.performanceScorePercentChange === 'number'
      ? (details.performanceScoreDifference ?? null)
      : null;

  const topFeedbackWords = insightsLanguages.flatMap((wordLanguage) =>
    [...(details.commentsAndWords?.[wordLanguage]?.words ?? [])]
      .filter(
        ({ comment_occurrences }) =>
          comment_occurrences >= INSIGHTS_FEEDBACK_WORD_MIN_COMMENTS,
      )
      .sort(
        (a, b) =>
          b.comment_occurrences - a.comment_occurrences ||
          b.word_occurrences - a.word_occurrences,
      )
      .slice(0, INSIGHTS_TOP_FEEDBACK_WORDS_LIMIT)
      .map(({ word, word_occurrences, comment_occurrences }) => ({
        language: wordLanguage,
        word,
        wordOccurrences: word_occurrences,
        commentOccurrences: comment_occurrences,
      })),
  );

  const pages = details.visitsByPage ?? [];
  const topPages = uniqBy(
    ({ url }) => url,
    [
      ...[...pages]
        .sort((a, b) => b.dyfNo - a.dyfNo)
        .slice(0, INSIGHTS_TOP_PAGES_LIMIT),
      ...[...pages]
        .sort((a, b) => b.visits - a.visits)
        .slice(0, INSIGHTS_TOP_PAGES_LIMIT),
    ],
  );

  return {
    taskTitle: details.title,
    program: details.program,
    service: details.service,
    group: details.group,
    topic: details.topic,
    subtopic: details.subtopic,
    status: details.status,
    channels: details.channel ?? [],
    userTypes: details.user_type ?? [],
    currentPeriod: details.dateRange,
    previousPeriod: details.comparisonDateRange ?? '',
    performanceScore,
    performanceScoreChangeInPoints: changeInPoints,
    previousPerformanceScore:
      performanceScore !== null && changeInPoints !== null
        ? performanceScore - changeInPoints
        : null,
    historicalAverage: details.historical_average ?? null,
    seasonalAverage: details.seasonal_average ?? null,
    performanceRank: details.perf_rank ?? null,
    totalTasksRanked: details.perf_total_tasks ?? null,
    demandRank: details.tmf_rank ?? null,
    totalTasksByDemand: details.tmf_total_tasks ?? null,
    isHighDemand: Boolean(details.is_high_demand),
    highDemandMetrics: details.high_demand_metrics ?? [],
    visits: metricChange(
      visits,
      details.comparisonDateRangeData?.visits,
      details.visitsPercentChange,
    ),
    calls: metricChange(
      details.totalCalls,
      details.comparisonDateRangeData?.totalCalls,
      details.totalCallsPercentChange,
    ),
    callsPer100Visits: metricChange(
      callsPer100Visits,
      previousCallsPer100Visits,
      details.callsPer100VisitsPercentChange,
    ),
    negativeFeedback: metricChange(
      details.dateRangeData?.dyfNo,
      details.comparisonDateRangeData?.dyfNo,
      changeBetween(
        details.dateRangeData?.dyfNo,
        details.comparisonDateRangeData?.dyfNo,
      ),
    ),
    negativeFeedbackPer1000Visits: metricChange(
      negativeFeedbackPer1000Visits,
      previousNegativeFeedbackPer1000Visits,
      details.dyfNoPer1000VisitsPercentChange,
    ),
    positiveFeedback: metricChange(
      details.dateRangeData?.dyfYes,
      details.comparisonDateRangeData?.dyfYes,
      changeBetween(
        details.dateRangeData?.dyfYes,
        details.comparisonDateRangeData?.dyfYes,
      ),
    ),
    commentCount: metricChange(
      details.numComments,
      null,
      details.numCommentsPercentChange,
    ),
    surveyRespondents: metricChange(
      surveyTotal,
      previousSurveyTotal,
      changeBetween(surveyTotal, previousSurveyTotal),
    ),
    surveyCompletions: metricChange(
      surveyCompleted,
      previousSurveyCompleted,
      changeBetween(surveyCompleted, previousSurveyCompleted),
    ),
    scoreComponents: withEffectiveWeights([
      {
        key: 'calls',
        name: insightsScoreComponentText.calls.name,
        value: callsPer100Visits,
        previousValue: previousCallsPer100Visits,
        percentChange: details.callsPer100VisitsPercentChange ?? null,
        weight: 0.3,
        included: Boolean(callsPer100Visits),
        higherIsBetter: false,
        detail: insightsScoreComponentText.calls.detail(
          details.totalCalls ?? 0,
          visits,
        ),
      },
      {
        key: 'feedback',
        name: insightsScoreComponentText.feedback.name,
        value: negativeFeedbackPer1000Visits,
        previousValue: previousNegativeFeedbackPer1000Visits,
        percentChange: details.dyfNoPer1000VisitsPercentChange ?? null,
        weight: 0.4,
        included: Boolean(negativeFeedbackPer1000Visits),
        higherIsBetter: false,
        detail: insightsScoreComponentText.feedback.detail(
          details.dateRangeData?.dyfNo ?? 0,
          visits,
        ),
      },
      {
        key: 'survey',
        name: insightsScoreComponentText.survey.name,
        value: surveySuccessRate,
        previousValue: previousSurveySuccessRate,
        percentChange: changeBetween(
          surveySuccessRate,
          previousSurveySuccessRate,
        ),
        weight: 0.3,
        included:
          surveySuccessRate !== null && Number.isFinite(surveySuccessRate),
        higherIsBetter: true,
        detail: insightsScoreComponentText.survey.detail(
          surveyCompleted,
          surveyTotal,
        ),
      },
    ]),
    googleSearch: {
      clicks: metricChange(
        details.gscTotalClicks,
        details.comparisonDateRangeData?.gscTotalClicks,
        details.gscTotalClicksPercentChange,
      ),
      impressions: metricChange(
        details.gscTotalImpressions,
        details.comparisonDateRangeData?.gscTotalImpressions,
        details.gscTotalImpressionsPercentChange,
      ),
      averagePosition: metricChange(
        details.gscTotalPosition,
        details.comparisonDateRangeData?.gscTotalPosition,
        details.gscTotalPositionPercentChange,
      ),
    },
    callsByEnquiryLine: (details.dateRangeData?.calldriversEnquiry ?? []).map(
      ({ enquiry_line, calls }) => ({ enquiryLine: enquiry_line, calls }),
    ),
    callDrivers: (details.callsByTopic ?? [])
      .slice(0, INSIGHTS_TOP_CALL_DRIVERS_LIMIT)
      .map((topic) => ({
        enquiryLine: topic.enquiry_line,
        topic: topic.topic,
        subtopic: topic.subtopic,
        subSubtopic: topic.sub_subtopic,
        calls: topic.calls,
        callsChange: topic.callsDifference ?? null,
        callsPercentChange: topic.callsPercentChange ?? null,
      })),
    dailyMetrics: (details.metricsByDay ?? [])
      .slice(-INSIGHTS_DAILY_METRICS_LIMIT)
      .map((day) => ({
        date: toDateOnly(day.date) ?? '',
        visits: day.visits,
        calls: day.calls,
        negativeFeedback: day.dyfNo ?? day.dyf_no ?? 0,
        positiveFeedback: day.dyfYes ?? day.dyf_yes ?? 0,
      })),
    monthlyScoreHistory: (details.individualHistory ?? []).map((month) => ({
      month: new Date(month.month).toISOString().slice(0, 7),
      score: month.individual_score,
      callsPer100Visits: month.calls_per_100,
      negativeFeedbackPer1000Visits: month.neg_feedback_per_1000,
      surveySuccessRate: month.survey_success_rate,
    })),
    topPages: topPages.map((page) => ({
      title: page.title,
      url: page.url,
      language: page.language,
      pageStatus: page.pageStatus,
      visits: page.visits,
      visitsPercentChange: page.visitsPercentChange,
      negativeFeedback: page.dyfNo,
      negativeFeedbackPercentChange: page.dyfNoPercentChange,
      positiveFeedback: page.dyfYes,
      googleSearchClicks: page.gscTotalClicks ?? null,
      googleSearchPosition: page.gscTotalPosition ?? null,
    })),
    topInternalSearchTerms: (details.searchTerms ?? [])
      .slice(0, INSIGHTS_TOP_SEARCH_TERMS_LIMIT)
      .map((term) => ({
        term: term.term,
        clicks: term.clicks,
        clicksPercentChange: term.clicksChange ?? null,
        position: term.position ?? null,
      })),
    topGoogleSearchTerms: [...(details.gsc_searchterms ?? [])]
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, INSIGHTS_TOP_SEARCH_TERMS_LIMIT)
      .map((term) => ({
        term: term.term,
        clicks: term.clicks,
        impressions: term.impressions,
        position: term.position,
      })),
    topFeedbackWords,
  };
}
