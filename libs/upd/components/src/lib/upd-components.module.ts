import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  NgbModule,
  NgbDropdownModule,
  NgbPopoverModule,
  NgbAlertModule,
  NgbAccordionModule,
  NgbModalModule,
  NgbTooltipModule,
} from '@ng-bootstrap/ng-bootstrap';
import { ProgressBar, ProgressBarModule } from 'primeng/progressbar';
import { CardComponent } from './card/card.component';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { SliderModule } from 'primeng/slider';
import { DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { TreeSelectModule } from 'primeng/treeselect';
import { TabsModule } from 'primeng/tabs';
import { FloatLabelModule } from 'primeng/floatlabel';
import { PipesModule } from '@dua-upd/upd/pipes';
import { DataCardComponent } from './data-card/data-card.component';
import { DataTableComponent } from './data-table/data-table.component';
import { DateSelectorComponent } from './date-selector/date-selector.component';
import { DateSelectorDropdownComponent } from './date-selector/date-selector-dropdown.component';
import { NavTabsComponent } from './nav-tabs/nav-tabs.component';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { CheckboxModule } from 'primeng/checkbox';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { AlertComponent } from './alert/alert.component';
import { AccordionComponent } from './accordion/accordion.component';
import { ModalComponent } from './modal/modal.component';
import { DataKpiCardComponent } from './data-kpi-card/data-kpi-card.component';
import { DataTableStylesComponent } from './data-table-styles/data-table-styles.component';
import { ProjectStatusLabelComponent } from './project-status-label/project-status-label.component';
import { DataTableCardComponent } from './data-table-card/data-table-card.component';
import { Page404Component } from './page-404/page-404.component';
import { LoadingSpinnerComponent } from './loading-spinner/loading-spinner.component';
import { I18nModule } from '@dua-upd/upd/i18n';
import { ProjectHeaderComponent } from './project-header/project-header.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { CardSecondaryTitleComponent } from './card-secondary-title/card-secondary-title.component';
import { DataTableExportsComponent } from './data-table-exports/data-table-exports.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { ApexBarLineComponent } from './apex-bar-line/apex-bar-line.component';
import { ApexRadialBarComponent } from './apex-radial-bar/apex-radial-bar.component';
import { ApexBarComponent } from './apex-bar/apex-bar.component';
import { ApexDonutComponent } from './apex-donut/apex-donut.component';
import { ApexSparkLineComponent } from './apex-spark-line/apex-spark-line.component';
import { ApexScoreComponent } from './apex-score/apex-score.component';
import { ZoneMapComponent } from './zone-map/zone-map.component';
import { TaskStatusComponent } from './task-status/task-status.component';
import { AiInsightsComponent } from './ai-insights/ai-insights.component';
import { FilterTableComponent } from './filter-table/filter-table.component';
import { FilterTableSelectionComponent } from './filter-table-selection/filter-table-selection.component';
import { CalendarComponent } from './calendar/calendar.component';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { InputSwitchComponent } from './input-switch/input-switch.component';
import { RadioComponent } from './radio/radio.component';
import { DidYouKnowComponent } from './did-you-know/did-you-know.component';
import { RangeSliderComponent } from './range-slider/range-slider.component';
import { HeatmapComponent } from './heatmap/heatmap.component';
import { PageFlowComponent } from './page-flow/page-flow.component';
import { ArrowConnectComponent } from './arrow-connect/arrow-connect.component';
import { PageVersionComponent } from './page-version/page-version.component';
import { ApexDonutTaskSuccessComponent } from './apex-donut-task-success/apex-donut-task-success.component';
import { TasksTestedComponent } from './tasks-tested/tasks-tested.component';
import { MarkdownRendererComponent } from './markdown-renderer/markdown-renderer.component';
import { TaskSuccessObjectiveStatusComponent } from './task-success-objective-status/task-success-objective-status.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    NgbAccordionModule,
    NgbAlertModule,
    NgbDropdownModule,
    NgbPopoverModule,
    NgbModalModule,
    NgbTooltipModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    TextareaModule,
    CheckboxModule,
    RadioButtonModule,
    TabsModule,
    ToggleSwitchModule,
    InputIconModule,
    IconFieldModule,
    SelectModule,
    DatePickerModule,
    FloatLabelModule,
    NgbModule,
    I18nModule,
    FormsModule,
    MultiSelectModule,
    TreeSelectModule,
    SliderModule,
    InputNumberModule,
    PipesModule,
    NgApexchartsModule,
    ProgressBarModule,
    RangeSliderComponent,
    I18nModule,
],
  declarations: [
    CardComponent,
    DataTableComponent,
    DateSelectorComponent,
    DateSelectorDropdownComponent,
    NavTabsComponent,
    DataCardComponent,
    AlertComponent,
    AccordionComponent,
    ModalComponent,
    DataTableStylesComponent,
    ProjectStatusLabelComponent,
    DataKpiCardComponent,
    DataTableCardComponent,
    Page404Component,
    LoadingSpinnerComponent,
    ProjectHeaderComponent,
    CardSecondaryTitleComponent,
    DataTableExportsComponent,
    DropdownComponent,
    ApexBarLineComponent,
    ApexRadialBarComponent,
    ApexBarComponent,
    ApexDonutComponent,
    ApexSparkLineComponent,
    ApexScoreComponent,
    ZoneMapComponent,
    TaskStatusComponent,
    AiInsightsComponent,
    FilterTableComponent,
    FilterTableSelectionComponent,
    CalendarComponent,
    CheckboxComponent,
    InputSwitchComponent,
    RadioComponent,
    DidYouKnowComponent,
    HeatmapComponent,
    PageFlowComponent,
    ArrowConnectComponent,
    PageVersionComponent,
    ApexDonutTaskSuccessComponent,
    TasksTestedComponent,
    MarkdownRendererComponent,
    TaskSuccessObjectiveStatusComponent,
  ],
  exports: [
    NgbPopoverModule,
    NgbAlertModule,
    NgbTooltipModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    TextareaModule,
    CheckboxModule,
    RadioButtonModule,
    TabsModule,
    ToggleSwitchModule,
    InputIconModule,
    IconFieldModule,
    SelectModule,
    DatePickerModule,
    FloatLabelModule,
    CalendarComponent,
    CardComponent,
    DataTableComponent,
    DateSelectorComponent,
    DateSelectorDropdownComponent,
    NavTabsComponent,
    DataCardComponent,
    AlertComponent,
    AccordionComponent,
    ModalComponent,
    DataTableStylesComponent,
    ProjectStatusLabelComponent,
    DataKpiCardComponent,
    DataTableCardComponent,
    Page404Component,
    LoadingSpinnerComponent,
    ProjectHeaderComponent,
    CardSecondaryTitleComponent,
    DataTableExportsComponent,
    ApexBarLineComponent,
    ApexRadialBarComponent,
    ApexBarComponent,
    ApexDonutComponent,
    ApexSparkLineComponent,
    ApexScoreComponent,
    ZoneMapComponent,
    TaskStatusComponent,
    AiInsightsComponent,
    FilterTableComponent,
    FilterTableSelectionComponent,
    CheckboxComponent,
    DropdownComponent,
    InputSwitchComponent,
    RadioComponent,
    ProgressBar,
    DidYouKnowComponent,
    RangeSliderComponent,
    HeatmapComponent,
    PageFlowComponent,
    ArrowConnectComponent,
    PageVersionComponent,
    ApexDonutTaskSuccessComponent,
    TasksTestedComponent,
    MarkdownRendererComponent,
    TaskSuccessObjectiveStatusComponent,
  ],
})
export class UpdComponentsModule {}
