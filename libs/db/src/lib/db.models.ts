import {
  AAItemId,
  AAItemIdSchema,
  CallDriver,
  CallDriverSchema,
  CustomReportsRegistry,
  CustomReportsRegistrySchema,
  Feedback,
  FeedbackSchema,
  GcTasks,
  GcTasksSchema,
  Overall,
  OverallSchema,
  Page,
  PageMetrics,
  PageMetricsSchema,
  PageMetricsTS,
  PageMetricsTSSchema,
  PageSchema,
  PagesList,
  PagesListSchema,
  Project,
  ProjectSchema,
  Task,
  TaskSchema,
  UxTest,
  UxTestSchema,
  SearchAssessment,
  SearchAssessmentSchema,
  Url,
  UrlSchema,
  Readability,
  ReadabilitySchema,
  Annotations,
  AnnotationsSchema,
  Reports,
  ReportsSchema,
  CustomReportsMetrics,
  CustomReportsMetricsSchema,
  Sese,
  SeseSchema,
} from './db.schemas';
import {
  GCTasksMappings,
  GCTasksMappingsSchema,
} from './schemas/gc-tasks-mappings.schema';
import {
  PortalPages,
  PortalPagesSchema
} from './schemas/portal-pages.schema';
import {
  PortalPagesMetrics,
  PortalPagesMetricsSchema
} from './schemas/portal-pages-metrics.schema';
import { PagesView, PagesViewSchema } from './views/pages-view.schema';
import { TasksView, TasksViewSchema } from './views/tasks-view.schema';

export const models = {
  callDrivers: {
    model: CallDriver as typeof CallDriver,
    schema: CallDriverSchema,
  },
  feedback: { model: Feedback, schema: FeedbackSchema },
  overall: { model: Overall, schema: OverallSchema },
  pageMetrics: { model: PageMetrics, schema: PageMetricsSchema },
  pageMetricsTS: { model: PageMetricsTS, schema: PageMetricsTSSchema },
  pages: { model: Page, schema: PageSchema },
  pagesList: { model: PagesList, schema: PagesListSchema },
  tasks: { model: Task, schema: TaskSchema },
  uxTests: { model: UxTest, schema: UxTestSchema },
  projects: { model: Project, schema: ProjectSchema },
  searchAssessment: { model: SearchAssessment, schema: SearchAssessmentSchema },
  aaItemIds: { model: AAItemId, schema: AAItemIdSchema },
  urls: { model: Url, schema: UrlSchema },
  readability: { model: Readability, schema: ReadabilitySchema },
  annotations: { model: Annotations, schema: AnnotationsSchema },
  reports: { model: Reports, schema: ReportsSchema },
  gcTasks: { model: GcTasks, schema: GcTasksSchema },
  gcTasksMappings: { model: GCTasksMappings, schema: GCTasksMappingsSchema },
  customReportsRegistry: {
    model: CustomReportsRegistry,
    schema: CustomReportsRegistrySchema,
  },
  customReportsMetrics: {
    model: CustomReportsMetrics,
    schema: CustomReportsMetricsSchema,
  },
  portalPages: { model: PortalPages, schema: PortalPagesSchema },
  sese: { model: Sese, schema: SeseSchema },
  portalPagesMetrics: {
    model: PortalPagesMetrics,
    schema: PortalPagesMetricsSchema,
  },
} as const;

export const views = {
  pagesView: { model: PagesView, schema: PagesViewSchema },
  tasksView: { model: TasksView, schema: TasksViewSchema },
} as const;