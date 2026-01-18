export interface DailyActivitySection {
  title: string;
  duration: string;
  description: string;
  materials?: string[];
  tsgObjectives: string[];
}

export interface DailyLessonPlan {
  title: string;
  theme: string;
  subject: string;
  ageGroup: string;
  disclaimer: string;
  learningObjective: string;
  curriculumAlignment: Array<{
    title: 'NAEYC' | 'Frogstreet' | 'Creative Curriculum' | 'ABC Mouse';
    description: string;
    color: 'blue' | 'green' | 'purple' | 'amber';
  }>;
  activities: DailyActivitySection[];
  materialsNeeded: string[];
  assessmentMethod: string;
  familyConnection: string;
}
