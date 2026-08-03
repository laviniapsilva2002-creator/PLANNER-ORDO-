export interface PlaceholderConfig {
  id: string;
  label: string;
  description: string;
  aspectRatio: '16:9' | '16:10' | '9:19.5' | '4:3' | '1:1';
  customUrl?: string;
  badge?: string;
}

export interface ModuleItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  placeholderId: string;
  placeholderLabel: string;
  placeholderAspect: '16:9' | '16:10' | '9:19.5' | '4:3';
  iconName: string;
}

export interface FeatureQuickCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  placeholderId: string;
}

export interface LifeBenefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StepTimeline {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface TargetAudience {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ComparisonRow {
  feature: string;
  commonPlanner: string;
  ordoPlanner: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
