import { Pipe, PipeTransform } from '@angular/core';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { FamiliasSummary } from 'app/api/models';

@Pipe({
  name: 'formatPlanogramName'
})
export class FormatPlanogramNamePipe implements PipeTransform {
  constructor(private planogramService: PlanogramService) {}
  transform(familiesSummary: FamiliasSummary[], args: string): string {
    return args === 'familia'
      ? this.planogramService.formatFamielesName(familiesSummary)
      : args === 'estructura'
      ? this.planogramService.formatStructuresName(familiesSummary)
      : '';
  }
}
