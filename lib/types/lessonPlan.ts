export interface CurriculumCard {
  title: 'NAEYC' | 'Frogstreet' | 'Creative Curriculum' | 'ABC Mouse';
  description: string;
  color: 'blue' | 'green' | 'purple' | 'amber';
}

export interface ActivityCell {
  title: string;
  description: string;
  tsgObjectives: string[];
}

export interface WeeklyActivity {
  area: string;
  monday: ActivityCell;
  tuesday: ActivityCell;
  wednesday: ActivityCell;
  thursday: ActivityCell;
  friday: ActivityCell;
}

export interface WeeklyLessonPlan {
  title: string;
  theme: string;
  subject: string;
  ageGroup: string;
  disclaimer: string;
  curriculumAlignment: CurriculumCard[];
  activities: WeeklyActivity[];
  materialsNeeded: string[];
  familyConnections: string[];
}
