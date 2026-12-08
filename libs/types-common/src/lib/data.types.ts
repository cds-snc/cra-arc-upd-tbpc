import type { QueryFilter, ProjectionType, Types, SortOrder } from 'mongoose';
import type {
  AttachmentData,
  CallsByTopic,
  GscSearchTermMetrics,
  TopCalldriverTopics,
  IPage,
  IPageMetrics,
  ITask,
  IUxTest,
  IReadability,
  IAnnotations,
  IReports,
  IFeedback,
  UrlHash,
} from './schema.types';
import type { CommentsAndWordsByLang } from './feedback.types';

export type ApiParams =
  | ({
      dateRange: string;
      comparisonDateRange?: string;
      id?: string;
    } & {
      [param: string]:
        | string
        | number
        | boolean
        | readonly (string | number | boolean)[];
    })
  | undefined;

export interface ViewData<T> {
  dateRange: string;
  comparisonDateRange?: string;
  satDateRange?: string;
  satComparisonDateRange?: string;
  dateRangeData?: T;
  comparisonDateRangeData?: T;
}

export interface EntityList {
  _id: string;
  title: string;
  urls: (string | null)[] | null;
}

export interface EntityDetailsData<T> extends ViewData<T> {
  _id: string;
  title: string;
}

export type PagesHomeAggregatedData = Pick<IPage, '_id' | 'url' | 'title'> & {
  visits: number;
  pageStatus?: PageStatus;
  archivedStatus?: ArchivedStatus;
};
export type PagesHomeData = ViewData<PagesHomeAggregatedData[]>;

export type PageDetailsMetrics = Pick<
  IPageMetrics,
  | 'visits'
  | 'visitors'
  | 'views'
  | 'visits_device_other'
  | 'visits_device_desktop'
  | 'visits_device_mobile'
  | 'visits_device_tablet'
  | 'average_time_spent'
  | 'gsc_total_clicks'
  | 'gsc_total_impressions'
  | 'gsc_total_ctr'
  | 'gsc_total_position'
  | 'dyf_no'
  | 'dyf_yes'
  | 'dyf_submit'
  | 'visits_geo_ab'
  | 'visits_geo_bc'
  | 'visits_geo_mb'
  | 'visits_geo_nb'
  | 'visits_geo_nl'
  | 'visits_geo_ns'
  | 'visits_geo_nt'
  | 'visits_geo_nu'
  | 'visits_geo_on'
  | 'visits_geo_pe'
  | 'visits_geo_qc'
  | 'visits_geo_sk'
  | 'visits_geo_us'
  | 'visits_geo_yt'
  | 'visits_geo_outside_canada'
  | 'visits_referrer_other'
  | 'visits_referrer_searchengine'
  | 'visits_referrer_social'
  | 'visits_referrer_typed_bookmarked'
  | 'visits_referrer_convo_ai'
  // | 'num_searches_internal' // todo: to be added
>;

export interface PageAggregatedData extends PageDetailsMetrics {
  visitsByDay: { date: string; visits: number }[];
  dyfByDay: {
    date: Date;
    dyf_yes: number;
    dyf_no: number;
    dyf_submit: number;
  }[];
}

export interface PageDetailsData extends EntityDetailsData<PageAggregatedData> {
  url: string;
  is404?: boolean;
  isRedirect?: boolean;
  redirect?: string;
  isArchived?: boolean;
  topSearchTermsIncrease?: GscSearchTermMetrics[];
  topSearchTermsDecrease?: GscSearchTermMetrics[];
  top25GSCSearchTerms?: GscSearchTermMetrics[];
  tasks?: ITask[];
  projects?: {
    id: string;
    title: string;
  }[];
  feedbackByDay: { date: string; sum: number }[];
  searchTerms: InternalSearchTerm[];
  readability: IReadability[];
  activityMap: ActivityMap[];
  commentsAndWords: CommentsAndWordsByLang;
  numComments: number;
  numCommentsPercentChange: number | null;
  hashes: UrlHash[];
  alternatePageId: string;
}

export type PageHighlightsData = Pick<
  PageDetailsData,
  | 'title'
  | 'url'
  | 'dateRange'
  | 'comparisonDateRange'
  | 'dateRangeData'
  | 'comparisonDateRangeData'
  | 'topSearchTermsIncrease'
  | 'topSearchTermsDecrease'
> & {
  language: 'en' | 'fr';
};

export type TaskInsightLevel = 'high' | 'medium' | 'low';

export type TaskPerformanceInsight = {
  finding: string;
  evidence: string[];
  recommendation: string | null;
  priority: TaskInsightLevel;
};

export type TaskPerformanceInsightsData = {
  verdict: string;
  missingScoreMetrics: string[];
  insights: TaskPerformanceInsight[];
  limitations: string[];
};

export type TaskPerformanceInsightsAnalysis = Omit<
  TaskPerformanceInsightsData,
  'missingScoreMetrics'
>;

export type TaskInsightsLanguage = 'en' | 'fr';

export type TaskInsightsLocalizedText = Record<TaskInsightsLanguage, string>;

export type TaskPerformanceInsightsAnalysisByLanguage = Record<
  TaskInsightsLanguage,
  TaskPerformanceInsightsAnalysis
>;

export type TaskPerformanceInsightsByLanguage = Record<
  TaskInsightsLanguage,
  TaskPerformanceInsightsData
>;

export type TaskPerformanceScoreComponent = {
  key: 'calls' | 'feedback' | 'survey';
  name: TaskInsightsLocalizedText;
  value: number | null;
  previousValue: number | null;
  percentChange: number | null;
  weight: number;
  included: boolean;
  higherIsBetter: boolean;
  detail: TaskInsightsLocalizedText;
};

export type TaskPerformanceMetricChange = {
  current: number | null;
  previous: number | null;
  percentChange: number | null;
};

export type TaskPerformanceInsightsInput = {
  taskTitle: string;
  program: string;
  service: string;
  group: string;
  topic: string;
  subtopic: string;
  status: string;
  channels: string[];
  userTypes: string[];
  currentPeriod: string;
  previousPeriod: string;
  performanceScore: number | null;
  performanceScoreChangeInPoints: number | null;
  previousPerformanceScore: number | null;
  historicalAverage: number | null;
  seasonalAverage: number | null;
  performanceRank: number | null;
  totalTasksRanked: number | null;
  demandRank: number | null;
  totalTasksByDemand: number | null;
  isHighDemand: boolean;
  highDemandMetrics: string[];
  visits: TaskPerformanceMetricChange;
  calls: TaskPerformanceMetricChange;
  callsPer100Visits: TaskPerformanceMetricChange;
  negativeFeedback: TaskPerformanceMetricChange;
  negativeFeedbackPer1000Visits: TaskPerformanceMetricChange;
  positiveFeedback: TaskPerformanceMetricChange;
  commentCount: TaskPerformanceMetricChange;
  surveyRespondents: TaskPerformanceMetricChange;
  surveyCompletions: TaskPerformanceMetricChange;
  scoreComponents: TaskPerformanceScoreComponent[];
  googleSearch: {
    clicks: TaskPerformanceMetricChange;
    impressions: TaskPerformanceMetricChange;
    averagePosition: TaskPerformanceMetricChange;
  };
  callsByEnquiryLine: { enquiryLine: string; calls: number }[];
  callDrivers: {
    enquiryLine: string;
    topic: string;
    subtopic: string;
    subSubtopic: string;
    calls: number;
    callsChange: number | null;
    callsPercentChange: number | null;
  }[];
  dailyMetrics: {
    date: string;
    visits: number;
    calls: number;
    negativeFeedback: number;
    positiveFeedback: number;
  }[];
  monthlyScoreHistory: {
    month: string;
    score: number | null;
    callsPer100Visits: number | null;
    negativeFeedbackPer1000Visits: number | null;
    surveySuccessRate: number | null;
  }[];
  topPages: {
    title: string;
    url: string;
    language: string;
    pageStatus: string;
    visits: number;
    visitsPercentChange: number | null;
    negativeFeedback: number;
    negativeFeedbackPercentChange: number | null;
    positiveFeedback: number;
    googleSearchClicks: number | null;
    googleSearchPosition: number | null;
  }[];
  topInternalSearchTerms: {
    term: string;
    clicks: number;
    clicksPercentChange: number | null;
    position: number | null;
  }[];
  topGoogleSearchTerms: {
    term: string;
    clicks: number;
    impressions: number;
    position: number;
  }[];
  topFeedbackWords: {
    language: TaskInsightsLanguage;
    word: string;
    wordOccurrences: number;
    commentOccurrences: number;
  }[];
};

export type TaskPerformanceInsightsRequest = {
  id: string;
  dateRange: string;
  comparisonDateRange: string;
};

export interface OverviewAggregatedData {
  visitors: number;
  visits: number;
  pageViews: number;
  impressions: number;
  ctr: number;
  position: number;
  dyf_yes: number;
  dyf_no: number;
  dyf_submit: number;
  visitsByDay: { date: string; visits: number }[];
  calldriversByDay: { date: string; calls: number }[];
  dyfByDay: {
    date: Date;
    dyf_yes: number;
    dyf_no: number;
    dyf_submit: number;
  }[];
  calldriversEnquiry: { enquiry_line: string; sum: number }[];
  topPagesVisited: { url: string; visits: number }[];
  top10GSC: GscSearchTermMetrics[];
  searchAssessmentData: {
    lang: string;
    query: string;
    expected_result: string;
    position: number;
    date: string;
    target_clicks: number;
    total_clicks: number;
    total_searches: number;
  }[];
  annotations: (Omit<IAnnotations, 'event_date'> & { event_date: string })[];
  gcTasksData: gcTasksData[];
  gcTasksComments: gcTasksComments[];
}

export interface gcTasksData {
  total_entries: number;
  gc_task: string;
  theme: string;
  satisfaction: number;
  ease: number;
  able_to_complete: number;
  margin_of_error: number;
  data_reliability:
    | 'Low margin of error/Reliable data'
    | 'Higher margin of error/Use data with caution'
    | 'Insufficient data';
}

export interface gcTasksComments {
  date: string;
  time_stamp: string;
  url: string;
  language: string;
  device: string;
  screener: boolean;
  department: string;
  theme: string;
  theme_other: string;
  grouping: string;
  gc_task: string;
  gc_task_other: string;
  satisfaction:
    | 'Very satisfied'
    | 'Satisfied'
    | 'Neutral'
    | 'Dissatisfied'
    | 'Very dissatisfied';
  ease:
    | 'Very easy'
    | 'Easy'
    | 'Neither difficult nor easy'
    | 'Difficult'
    | 'Very difficult';
  able_to_complete: 'Yes' | 'No';
  what_would_improve?: string;
  what_would_improve_comment?: string;
  reason_not_complete?: string;
  reason_not_complete_comment?: string;
}

export interface OverviewUxData {
  testsCompletedSince2018: number;
  tasksTestedSince2018: number;
  participantsTestedSince2018: number;
  testsConductedLastFiscal: number;
  testsConductedLastQuarter: number;
  copsTestsCompletedSince2018: number;
}

export interface OverviewProject extends ProjectsHomeProject {
  projectId: string;
  testType?: string[];
  totalUsers: number;
}

export interface OverviewProjectData extends Omit<
  ProjectsHomeData,
  'projects'
> {
  projects: OverviewProject[];
}

export type OverallSearchTerm = {
  term: string;
  total_searches: number;
  searchesChange?: number | null;
  clicks: number;
  ctr: number;
  position: number;
};

export interface OverviewData
  extends ViewData<OverviewAggregatedData>, OverviewUxData {
  projects?: OverviewProjectData;
  totalTasks?: number;
  uxTests: {
    title: string;
    date?: Date;
    test_type?: string;
    success_rate?: number | null;
    total_users?: number;
    scenario?: string;
    scenario_html?: string;
  }[];
  calldriverTopics: TopCalldriverTopics[];
  top5IncreasedCalldriverTopics: TopCalldriverTopics[];
  top5DecreasedCalldriverTopics: TopCalldriverTopics[];
  searchTermsEn: OverallSearchTerm[];
  searchTermsFr: OverallSearchTerm[];
  improvedTasksKpi?: {
    uniqueTasks: number;
    successRates: SuccessRates;
  };
  wosImprovedTasksKpi?: {
    uniqueTasks: number;
    testedTasks: number;
    successRates: SuccessRates;
  };
  improvedKpiTopSuccessRate?: {
    uniqueTopTasks: number;
    allTopTasks: number;
    topSuccessRates: SuccessRates;
    totalTopTasksCount: number;
  };
  topTasksTable: {
    _id: string;
    tmf_rank: number;
    title: string;
    historical_average: number | null;
    historical_months: number | null;
    performance_score?: number | null;
    performance_score_percent_change?: number | null;
    performance_score_difference?: number | null;
    visits: number | null;
    calls: number | null;
    calls_per_100_visits: number | null;
    calls_per_100_visits_percent_change: number | null;
    calls_per_100_visits_difference: number | null;
    dyf_no: number | null;
    dyf_yes: number | null;
    dyf_no_per_1000_visits_percent_change: number | null;
    dyf_no_per_1000_visits_difference: number | null;
    latest_ux_success: number | null;
    latest_success_rate_difference: number | null;
    latest_success_rate_percent_change: number | null;
    survey_completed: number;
    survey: number | null;
  }[];
}

export type OverviewFeedback = {
  commentsAndWords: CommentsAndWordsByLang;
  numComments: number;
  numCommentsPercentChange: number | null;
  commentsByPage: {
    _id: string;
    title: string;
    url: string;
    sum: number;
    percentChange: number | null;
    owners?: string;
    sections?: string;
  }[];
  feedbackByDay: { date: string; sum: number }[];
};

export type PartialOverviewFeedback = OverviewFeedback & {
  commentsAndWords: { parts: number };
};

export type InternalSearchTerm = {
  term: string;
  clicks: number;
  clicksChange?: number | null;
  position: number;
};

export type ActivityMap = {
  link: string;
  clicks: number;
  clicksChange?: number | null | undefined;
};

export interface TasksHomeAggregatedData {
  _id: string | Types.ObjectId;
  title: string;
  tmf_rank?: number;
  tmf_ranking_index?: number;
  top_task?: boolean;
  cops?: boolean;
  wos_cops?: boolean;
  ux_testing?: boolean;
  pages_mapped?: number;
  projects_mapped?: number;
  group: string;
  subgroup: string;
  topic: string;
  subtopic: string;
  sub_subtopic?: string[];
  program?: string;
  service?: string;
  user_journey?: string[];
  status?: string;
  core?: string[];
  secure_portal?: boolean;
  channel?: string[];
  portfolio?: string;
  visits: number;
  user_type: string[];
  user_subtype: string[];
  calls: number;
  dyf_no: number;
  dyf_yes: number;
  latest_ux_success: number | null;
  survey: number;
  survey_percent_change: number | null;
  survey_difference: number | null;
  survey_completed: number | null;
  survey_completed_percent_change: number | null;
  survey_completed_difference: number | null;
  calls_per_100_visits: number | null;
  dyf_no_per_1000_visits: number | null;
  calls_per_100_visits_difference: number | null;
  dyf_no_per_1000_visits_difference: number | null;
  calls_percent_change: number | null;
  dyf_no_percent_change: number | null;
  dyf_no_difference: number | null;
  latest_success_rate_difference: number | null;
  latest_success_rate_percent_change: number | null;
  visits_score: number;
  calls_score: number;
  dyf_total_score: number;
  survey_score: number;
  overall_score: number;
  historical_average?: number | null;
  historical_average_percent_change?: number | null;
  historical_average_difference?: number | null;
  historical_months?: number;

  seasonal_average?: number | null;
  seasonal_average_percent_change?: number | null;
  seasonal_average_difference?: number | null;

  performance_score?: number | null;
  performance_score_percent_change?: number | null;
  performance_score_difference?: number | null;
}

export type TasksHomeData = ViewData<TasksHomeAggregatedData[]> & {
  totalVisits: number;
  percentChange: number | null;
  totalCalls: number;
  percentChangeCalls: number | null;
  reports: IReports[];
};

export interface TaskDetailsMetrics {
  calldriversEnquiry: { enquiry_line: string; calls: number }[];
  visits?: number | null;
  totalCalls?: number | null;
  survey?: number | null;
  survey_completed?: number | null;
  gscTotalClicks?: number | null;
  gscTotalImpressions?: number | null;
  gscTotalCtr?: number | null;
  gscTotalPosition?: number | null;
  callsPer100VisitsByDay: { date: string; calls: number | null }[];
  dyfNoPer1000VisitsByDay: { date: string; dyfNo: number | null }[];
  dyfYes: number;
  dyfNo: number;
  individualHistory?: {
    month: Date;
    individual_score: number | null;
    calls_per_100: number | null;
    neg_feedback_per_1000: number | null;
    survey_success_rate: number | null;
  }[];
}

export interface TaskDetailsData extends EntityDetailsData<TaskDetailsMetrics> {
  group: string;
  subgroup: string;
  topic: string;
  subtopic: string;
  sub_subtopic: string[];
  user_type: string[];
  user_subtype: string[];
  tpc_ids: number[];
  program: string;
  service: string;
  user_journey: string[];
  status: string;
  channel: string[];
  core: string[];
  visits?: number;
  visitsPercentChange?: number | null;
  totalCalls?: number;
  totalCallsPercentChange?: number | null;
  callsPer100Visits?: number;
  callsPer100VisitsPercentChange?: number | null;
  callsPer100VisitsDifference?: number | null;
  dyfNoPer1000Visits?: number;
  dyfNoPer1000VisitsPercentChange?: number | null;
  dyfNoPer1000VisitsDifference?: number | null;
  gscTotalClicks?: number;
  gscTotalClicksPercentChange?: number | null;
  gscTotalImpressions?: number;
  gscTotalImpressionsPercentChange?: number | null;
  gscTotalCtr?: number;
  gscTotalCtrPercentChange?: number | null;
  gscTotalPosition?: number;
  gscTotalPositionPercentChange?: number | null;
  avgTaskSuccessFromLastTest: number | null;
  avgSuccessPercentChange: number | null;
  avgSuccessValueChange: number | null;
  dateFromLastTest: Date | null;
  taskSuccessByUxTest: {
    title: string;
    date?: Date | undefined;
    test_type?: string | undefined;
    success_rate?: number | undefined;
    total_users?: number | undefined;
    scenario?: string | undefined;
    scenario_html?: string | undefined;
  }[];
  projects: {
    _id: string;
    title: string;
    attachments: AttachmentData[];
  }[];
  callsByTopic: (CallsByTopic & {
    callsPercentChange?: number | null;
    callsDifference?: number | null;
  })[];
  searchTerms: InternalSearchTerm[];
  commentsAndWords: CommentsAndWordsByLang;
  visitsByPage?: {
    _id: string;
    visits: number;
    dyfYes: number;
    dyfNo: number;
    feedbackToVisitsRatio: number | null;
    title: string;
    url: string;
    lang?: string;
    language: string;
    pageStatus: string;
    visitsPercentChange: number | null;
    dyfNoPercentChange: number | null;
    gscTotalClicks: number;
    gscTotalImpressions: number;
    gscTotalCtr: number;
    gscTotalPosition: number;
    owners: string | undefined;
    sections: string | undefined;
    numComments: number;
    numCommentsPercentChange: number | null;
  }[];
  feedbackByDay: { date: string; numComments: number }[];
  metricsByDay?: {
    date: string;
    visits: number;
    calls: number;
    numComments: number;
    dyfNo?: number;
    dyfYes?: number;
    dyf_no?: number;
    dyf_yes?: number;
  }[];
  gsc_searchterms?: {
    term: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  }[];
  numComments?: number;
  numCommentsPercentChange?: number | null;
  survey?: number | null;
  survey_completed?: number | null;
  performance_score?: number | null;
  performanceScorePercentChange?: number | null;
  performanceScoreDifference?: number | null;
  historical_average?: number | null;
  seasonal_average?: number | null;
  individualScorePercentChange?: number | null;
  individualScoreDifference?: number | null;
  individualHistory?: {
    month: Date;
    individual_score: number | null;
    calls_per_100: number | null;
    neg_feedback_per_1000: number | null;
    survey_success_rate: number | null;
  }[];
  tmf_rank?: number | null;
  tmf_total_tasks?: number | null;
  perf_rank?: number | null;
  perf_total_tasks?: number | null;
  is_high_demand?: boolean | null;
  high_demand_metrics?: ('visits' | 'calls' | 'dyf_no')[] | null;
}

export type ProjectStatus =
  | 'Planning'
  | 'In Progress'
  | 'Exploratory'
  | 'Monitoring'
  | 'Needs review'
  | 'Complete'
  | 'Paused'
  | 'Delayed'
  | 'Unknown';

export type PageStatus = 'Live' | '404' | 'Redirected';

export type ArchivedStatus = 'Archived' | 'Not archived';

// export type PageArchivedStatus = PageStatus | ArchivedStatus;
export type PageArchivedStatus =
  | 'Live'
  | '404'
  | 'Redirected'
  | 'Archived'
  | 'Not archived';

export type ProjectType = 'COPS' | 'WOS_COPS';

export type TaskStatus =
  | 'On track'
  | 'Watch'
  | 'Action required'
  | 'Unscored'
  | 'Pending';

export interface searchAssessmentColTypes {
  query: string;
  url: string;
  position: string | number;
  pass: string;
}
export interface ProjectsHomeProject {
  _id: string;
  title: string;
  cops: boolean;
  wos_cops: boolean;
  startDate?: Date;
  launchDate?: Date;
  avgSuccessRate?: number;
  lastAvgSuccessRate: number;
  avgSuccessValueChange: number;
  avgSuccessPercentChange: number;
  status: ProjectStatus;
  uxTests?: {
    title: string;
    date?: Date;
    success_rate?: number;
    test_type?: string;
    task?: string;
  }[];
}

export interface ProjectsHomeData {
  numInProgress: number;
  numPlanning: number;
  numCompletedLast6Months: number;
  totalCompleted: number;
  numDelayed: number;
  completedCOPS: number;
  projects: ProjectsHomeProject[];
  avgTestSuccessAvg?: number;
  testsCompleted?: number;
  uniqueTaskTestedLatestTestKpi?: number;
  avgTestSuccess?: number;
}

export type ReportsHomeProject = {
  _id: string;
  title: string;
  cops: boolean;
  wos_cops: boolean;
  startDate?: Date;
  status: ProjectStatus;
  attachments: AttachmentData[];
};

export type ReportsData = {
  projects: ReportsHomeProject[];
  tasks: IReports[];
};

export interface VisitsByPage {
  _id: string;
  url: string;
  title: string;
  visits: number;
  dyfYes?: number;
  dyfNo?: number;
  is404?: boolean;
  isRedirect?: boolean;
  isArchived?: boolean;
  redirect?: string;
  pageStatus?: PageStatus;
  archivedStatus?: ArchivedStatus;
  owners?: string;
  sections?: string;
}

export interface ProjectDetailsAggregatedData {
  visits: number;
  dyfYes: number;
  dyfNo: number;
  gscTotalClicks: number;
  gscTotalImpressions: number;
  gscTotalCtr: number;
  gscTotalPosition: number;
  gscSearchTerms: GscSearchTermMetrics;
  visitsByPage: VisitsByPage[];
  visitsByDay: { date: string; visits: number }[];
  dyfByDay: { date: string; dyf_yes: number; dyf_no: number }[];
  calldriversByDay: { date: string; calls: number }[];
  calldriversEnquiry: { enquiry_line: string; calls: number }[];
  callsByTopic: CallsByTopic[];
  totalCalldrivers: number;
}

export interface ProjectsDetailsData extends EntityDetailsData<ProjectDetailsAggregatedData> {
  status: ProjectStatus;
  cops?: boolean;
  wos_cops?: boolean;
  description?: string;
  startDate: string | undefined;
  launchDate: string | undefined;
  avgTaskSuccessFromLastTest: number | null;
  avgSuccessPercentChange: number | null;
  avgSuccessValueChange: number | null;
  dateFromLastTest: Date;
  taskSuccessByUxTest: (Omit<IUxTest, 'project' | 'tasks' | 'pages'> & {
    tasks: string;
    taskLinks: { _id: string; title: string }[];
  })[];
  taskMetrics: {
    _id: string;
    title: string;
    callsPer100Visits: number;
    dyfNoPer1000Visits: number;
    uxTestInLastTwoYears: boolean;
    latestSuccessRate: number;
  }[];
  searchTerms: InternalSearchTerm[];
  attachments: AttachmentData[];
  feedbackByPage: {
    _id: string;
    title: string;
    url: string;
    sum: number;
    percentChange: number | null;
  }[];
  feedbackByDay: { date: string; sum: number }[];
  commentsAndWords: CommentsAndWordsByLang;
  numComments: number;
  numCommentsPercentChange: number | null;
}

export interface TaskKpi {
  _id: string;
  task: string;
  Baseline: number;
  Validation: number;
  Exploratory: number;
  'Spot Check': number;
  change: number;
}

export interface CalldriversTableRow {
  enquiry_line: string;
  currValue: number;
  prevValue: number;
}

// this has to be manually kept in sync with DbService['collections']
// because of circular dependency issues
export type CollectionKeys =
  | 'callDrivers'
  | 'feedback'
  | 'overall'
  | 'pageMetrics'
  | 'pageMetricsTS'
  | 'pages'
  | 'pagesList'
  | 'tasks'
  | 'uxTests'
  | 'projects'
  | 'aaItemIds'
  | 'searchAssessment'
  | 'urls'
  | 'readability'
  | 'annotations'
  | 'reports'
  | 'customReportsRegistry'
  | 'customReportsMetrics';

export type SortOption<T> = {
  [P in keyof T]?: SortOrder;
};

export type DbQuery = {
  [key: string]: {
    collection: CollectionKeys;
    filter: QueryFilter<unknown>;
    project?: ProjectionType<unknown>;
    sort?: SortOption<unknown>;
  };
};

export type SuccessRates = {
  baseline: number;
  validation: number;
  difference: number;
};

export type PageFlowData = {
  url: string;
  visits: number;
  rank?: number;
  sequence?: string | number;
  title?: string;
  total: number;
  entries?: number;
  exits?: number;
};

export type CustomReportsComment = Pick<
  IFeedback,
  'comment' | 'date' | 'url'
> & {
  taskTitles: string[];
  projectTitles: string[];
};

export type CustomReportsFeedback = {
  comments: CustomReportsComment[];
  selectedPages: { _id: string; title: string }[];
  selectedTasks: { _id: string; title: string; pages: string[] }[];
  selectedProjects: { _id: string; title: string; pages: string[] }[];
};
