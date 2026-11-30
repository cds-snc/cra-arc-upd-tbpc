import { Body, Controller, Get, Header, Post, Query } from '@nestjs/common';
import type { TaskPerformanceInsightsRequest } from '@dua-upd/types-common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get('home')
  @Header('Content-Type', 'application/json')
  getTasksHomeData(@Query('dateRange') dateRange: string, @Query('comparisonDateRange') comparisonDateRange: string) {
    return this.tasksService.getTasksHomeData(dateRange, comparisonDateRange);
  }

  @Get('details')
  async getTaskDetails(
    @Query('id') id: string,
    @Query('dateRange') dateRange: string,
    @Query('comparisonDateRange') comparisonDateRange: string,
  ) {
    return await this.tasksService.getTaskDetails({ id, dateRange, comparisonDateRange });
  }

  @Post('performance-insights')
  async getTaskPerformanceInsights(
    @Body() request: TaskPerformanceInsightsRequest,
  ) {
    return await this.tasksService.getTaskPerformanceInsights(request);
  }
}
