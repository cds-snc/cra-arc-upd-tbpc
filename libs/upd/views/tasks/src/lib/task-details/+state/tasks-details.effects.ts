import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { concatLatestFrom } from '@ngrx/operators';
import { catchError, EMPTY, mergeMap, map, of, filter } from 'rxjs';
import { ApiService } from '@dua-upd/upd/services';
import {
  selectCurrentLang,
  selectDatePeriod,
  selectDateRanges,
  selectRoute,
  selectRouteNestedParam,
} from '@dua-upd/upd/state';
import {
  generateTaskPerformanceInsights,
  getCommentsAndWords,
  getCommentsAndWordsSuccess,
  loadTaskPerformanceInsightsError,
  loadTaskPerformanceInsightsInit,
  loadTaskPerformanceInsightsSuccess,
  loadTasksDetailsError,
  loadTasksDetailsInit,
  loadTasksDetailsSuccess,
} from './tasks-details.actions';
import {
  selectTaskId,
  selectTaskPerformanceInsights,
  selectTaskPerformanceInsightsKey,
  selectTasksDetailsData,
} from './tasks-details.selectors';
import type { CommentsAndWordsByLang } from '@dua-upd/types-common';

const tasksRouteRegex = /\/tasks\//;

@Injectable()
export class TasksDetailsEffects {
  private readonly actions$ = inject(Actions);
  private store = inject(Store);
  private api = inject(ApiService);

  init$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(loadTasksDetailsInit),
      concatLatestFrom(() => [
        this.store.select(selectRouteNestedParam('id')),
        this.store.select(selectDateRanges),
        this.store.select(selectTasksDetailsData),
      ]),
      filter(([, taskId]) => !!taskId),
      mergeMap(
        ([, taskId, { dateRange, comparisonDateRange }, taskDetailsData]) => {
          if (!taskId) {
            console.error('taskId not found when trying to load page details');
          }

          const taskIsLoaded = taskDetailsData._id === taskId; // page is already loaded (but not necessarily with the correct data)
          const dateRangeIsLoaded = taskDetailsData.dateRange === dateRange; // data for the dateRange is already loaded
          const comparisonDateRangeIsLoaded =
            taskDetailsData.comparisonDateRange === comparisonDateRange;

          if (
            taskIsLoaded &&
            dateRangeIsLoaded &&
            comparisonDateRangeIsLoaded
          ) {
            // if everything is already loaded in the state, don't update it
            return of(loadTasksDetailsSuccess({ data: null }));
          }

          return this.api
            .getTasksDetailsData({
              id: taskId,
              dateRange,
              ...{ comparisonDateRange },
            })
            .pipe(
              map((data) => loadTasksDetailsSuccess({ data })),
              catchError(() => EMPTY),
            );
        },
      ),
    );
  });

  dateChange$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(selectDatePeriod),
      concatLatestFrom(() => this.store.select(selectRoute)),
      filter(([, route]) => tasksRouteRegex.test(route)),
      mergeMap(() => of(loadTasksDetailsInit())),
    );
  });

  getCommentsAndWords$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(getCommentsAndWords),
      concatLatestFrom(() => [
        this.store.select(selectTaskId),
        this.store.select(selectDateRanges),
      ]),
      mergeMap(([, id, { dateRange }]) =>
        this.api
          .get<
            CommentsAndWordsByLang,
            {
              dateRange: string;
              id: string;
              type: 'task';
            }
          >('/api/feedback/comments-and-words', {
            dateRange,
            id,
            type: 'task',
          })
          .pipe(
            map((data) => getCommentsAndWordsSuccess({ data })),
            catchError(() => EMPTY),
          ),
      ),
    );
  });

  triggerTaskPerformanceInsights$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(generateTaskPerformanceInsights),
      concatLatestFrom(() => [
        this.store.select(selectTasksDetailsData),
        this.store.select(selectTaskPerformanceInsightsKey),
        this.store.select(selectTaskPerformanceInsights),
        this.store.select(selectCurrentLang),
      ]),
      filter(([, data, key, insights]) => !!data?._id && !!key && !insights),
      map(([, data, key, , lang]) =>
        loadTaskPerformanceInsightsInit({
          key: key as string,
          request: {
            id: data._id,
            dateRange: data.dateRange,
            comparisonDateRange: data.comparisonDateRange || '',
            language: lang === 'fr-CA' ? 'fr' : 'en',
          },
        }),
      ),
    );
  });

  loadTaskPerformanceInsights$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(loadTaskPerformanceInsightsInit),
      mergeMap(({ key, request }) =>
        this.api.getTaskPerformanceInsights(request).pipe(
          map((insights) =>
            loadTaskPerformanceInsightsSuccess({ key, insights }),
          ),
          catchError(() =>
            of(
              loadTaskPerformanceInsightsError({ error: 'ai-insights-error' }),
            ),
          ),
        ),
      ),
    );
  });
}
