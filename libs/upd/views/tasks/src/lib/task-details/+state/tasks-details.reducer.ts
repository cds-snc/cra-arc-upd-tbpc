import { createReducer, on, Action } from '@ngrx/store';

import * as TasksDetailsActions from './tasks-details.actions';
import type {
  TaskDetailsData,
  TaskPerformanceInsightsData,
} from '@dua-upd/types-common';

export const TASKS_DETAILS_FEATURE_KEY = 'tasksDetails';

export const performanceInsightsKey = (keyBase: string, language: string) =>
  `${keyBase}|${language}`;

export interface TasksDetailsState {
  data: TaskDetailsData;
  loaded: boolean; // has the TasksDetails list been loaded
  loading: boolean; // is the TasksDetails list currently being loaded
  error?: string | null; // last known error (if any)
  performanceInsightsByKey: Record<string, TaskPerformanceInsightsData>;
  loadingPerformanceInsights: boolean;
  errorPerformanceInsights?: string | null;
}

export interface TasksDetailsPartialState {
  readonly [TASKS_DETAILS_FEATURE_KEY]: TasksDetailsState;
}

export const tasksDetailsInitialState: TasksDetailsState = {
  // set initial required properties
  data: {
    _id: '',
    title: '',
    group: '',
    subgroup: '',
    topic: '',
    subtopic: '',
    sub_subtopic: [],
    user_type: [],
    user_subtype: [],
    tpc_ids: [],
    program: '',
    service: '',
    user_journey: [],
    status: '',
    channel: [],
    core: [],
    visits: 0,
    visitsPercentChange: null,
    gscTotalClicks: 0,
    gscTotalClicksPercentChange: null,
    gscTotalImpressions: 0,
    gscTotalImpressionsPercentChange: null,
    gscTotalCtr: 0,
    gscTotalCtrPercentChange: null,
    gscTotalPosition: 0,
    gscTotalPositionPercentChange: null,
    visitsByPage: [],
    feedbackByDay: [],
    dateRange: '',
    comparisonDateRange: '',
    avgTaskSuccessFromLastTest: 0,
    avgSuccessPercentChange: 0,
    avgSuccessValueChange: 0,
    dateFromLastTest: new Date(0),
    taskSuccessByUxTest: [],
    projects: [],
    searchTerms: [],
    commentsAndWords: {
      en: { comments: [], words: [] },
      fr: { comments: [], words: [] },
    },
    numComments: 0,
    numCommentsPercentChange: null,
    callsByTopic: [],
    historical_average: null,
    seasonal_average: null,
    performance_score: null,
    individualHistory: [],
  },
  loaded: false,
  loading: false,
  error: null,
  performanceInsightsByKey: {},
  loadingPerformanceInsights: false,
  errorPerformanceInsights: null,
};

const reducer = createReducer(
  tasksDetailsInitialState,
  on(
    TasksDetailsActions.loadTasksDetailsInit,
    (state): TasksDetailsState => ({
      ...state,
      loaded: false,
      loading: true,
      error: null,
      errorPerformanceInsights: null,
    }),
  ),
  on(
    TasksDetailsActions.loadTasksDetailsSuccess,
    (state, { data }): TasksDetailsState =>
      data === null
        ? {
            ...state,
            loaded: true,
            loading: false,
            error: null,
          }
        : {
            ...state,
            data: { ...data },
            loaded: true,
            loading: false,
            error: null,
          },
  ),
  on(
    TasksDetailsActions.loadTasksDetailsError,
    (state, { error }): TasksDetailsState => ({
      ...state,
      loaded: true,
      loading: false,
      error,
    }),
  ),
  on(
    TasksDetailsActions.getCommentsAndWordsSuccess,
    (state, payload): TasksDetailsState => ({
      ...state,
      data: {
        ...state.data,
        commentsAndWords: payload.data,
      },
      loading: false,
      loaded: true,
      error: null,
    }),
  ),
  on(
    TasksDetailsActions.loadTaskPerformanceInsightsInit,
    (state): TasksDetailsState => ({
      ...state,
      loadingPerformanceInsights: true,
      errorPerformanceInsights: null,
    }),
  ),
  on(
    TasksDetailsActions.loadTaskPerformanceInsightsSuccess,
    (state, { keyBase, insights }): TasksDetailsState => ({
      ...state,
      performanceInsightsByKey: {
        ...state.performanceInsightsByKey,
        ...Object.fromEntries(
          Object.entries(insights).map(([language, data]) => [
            performanceInsightsKey(keyBase, language),
            data,
          ]),
        ),
      },
      loadingPerformanceInsights: false,
      errorPerformanceInsights: null,
    }),
  ),
  on(
    TasksDetailsActions.loadTaskPerformanceInsightsError,
    (state, { error }): TasksDetailsState => ({
      ...state,
      loadingPerformanceInsights: false,
      errorPerformanceInsights: error,
    }),
  ),
);

export function tasksDetailsReducer(
  state: TasksDetailsState | undefined,
  action: Action,
) {
  return reducer(state, action);
}
