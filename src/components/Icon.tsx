/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Zap, 
  FileText, 
  Shield, 
  Cpu, 
  Activity, 
  BookOpen, 
  Leaf, 
  Heart, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  Calendar, 
  Award, 
  Briefcase, 
  Star,
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';

const iconMap = {
  Zap,
  FileText,
  Shield,
  Cpu,
  Activity,
  BookOpen,
  Leaf,
  Heart,
  CheckCircle,
  Clock,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Send,
  Calendar,
  Award,
  Briefcase,
  Star,
  ArrowRight,
  Sun,
  Moon
};

export type IconName = keyof typeof iconMap;

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export function Icon({ name, className, size }: IconProps) {
  const IconComponent = iconMap[name as IconName] || Zap;
  return <IconComponent className={className} size={size} />;
}
