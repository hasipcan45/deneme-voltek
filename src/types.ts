/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'about' | 'services' | 'projects' | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  icon: string; // Lucide icon identifier
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: 'ongoing' | 'completed';
  statusText: string;
  location: string;
  capacity?: string;
  year: string;
  description: string;
  image: string; // SVG mock or abstract aesthetic representation
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: string;
}

export interface ReferenceCompany {
  name: string;
  logoText: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  title: string;
  text: string;
  rating: number;
}
