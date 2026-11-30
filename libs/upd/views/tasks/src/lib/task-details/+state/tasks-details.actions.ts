import { createAction, props } from '@ngrx/store';
import { TaskDetailsData } from '@dua-upd/types-common';
import type {
  TaskPerformanceInsightsData,
  TaskPerformanceInsightsRequest,
} from '@dua-upd/types-common';

export const loadTasksDetailsInit = createAction('[TasksDetails] Init');

export const loadTasksDetailsSuccess = createAction(
  '[TasksDetails/API] Load TasksDetails Success',
  props<{ data: TaskDetailsData | null }>()
);

export const loadTasksDetailsError = createAction(
  '[TasksDetails/API] Load TasksDetails Error',
  props<{ error: string }>()
);

export const getCommentsAndWords = createAction(
  '[TasksDetails/API] Get Comments And Words',
);

export const getCommentsAndWordsSuccess = createAction(
  '[TasksDetails/API] Get Comments And Words Success',
  props<{ data: TaskDetailsData['commentsAndWords'] }>(),
);

export const getCommentsAndWordsError = createAction(
  '[TasksDetails/API] Get Comments And Words Error',
  props<{ error: string }>(),
);

export const generateTaskPerformanceInsights = createAction(
  '[TasksDetails] Generate Task Performance Insights',
);

export const loadTaskPerformanceInsightsInit = createAction(
  '[TasksDetails/API] Load Task Performance Insights Init',
  props<{ key: string; request: TaskPerformanceInsightsRequest }>(),
);

export const loadTaskPerformanceInsightsSuccess = createAction(
  '[TasksDetails/API] Load Task Performance Insights Success',
  props<{ key: string; insights: TaskPerformanceInsightsData }>(),
);

export const loadTaskPerformanceInsightsError = createAction(
  '[TasksDetails/API] Load Task Performance Insights Error',
  props<{ error: string }>(),
);
