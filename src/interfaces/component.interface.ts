import type { ReactNode } from 'react';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface ChildrenProps {
  children: ReactNode;
}

export interface StatCardProps {
  helper?: string;
  icon?: IconDefinition;
  label: string;
  value: string;
}

export interface NavigationItem {
  href: string;
  icon: IconDefinition;
  label: string;
}

export interface TableColumn<T> {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
}
