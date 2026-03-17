export interface RevenuePoint {
  label: string;
  revenue: number;
}

export interface GrowthPoint {
  label: string;
  members: number;
}

export interface DashboardRecentMember {
  _id: string;
  name: string;
  email: string;
  status: string;
  joinDate: string;
}

export interface DashboardSummary {
  activeMemberships: number;
  monthlyRevenue: number;
  recentMembers: DashboardRecentMember[];
  revenueSeries: RevenuePoint[];
  totalMembers: number;
  totalTrainers: number;
  membershipGrowthSeries: GrowthPoint[];
}

export interface AttendanceAnalyticsPoint {
  label: string;
  attendanceCount: number;
}

export interface ReportsOverview {
  attendanceAnalytics: AttendanceAnalyticsPoint[];
  membershipGrowth: GrowthPoint[];
  monthlyRevenue: RevenuePoint[];
}
