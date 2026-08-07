"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity, Clock, Users, AlertCircle } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts";

const VOLUME_DATA = [
  { time: '08:00', patients: 12 },
  { time: '10:00', patients: 25 },
  { time: '12:00', patients: 45 },
  { time: '14:00', patients: 58 },
  { time: '16:00', patients: 40 },
  { time: '18:00', patients: 68 },
];

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/analytics");
        const data = await res.json();
        setAnalytics(data);
      } catch (e) {
        console.error("Failed to fetch analytics", e);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading || !analytics) {
    return <div className="flex h-screen items-center justify-center text-slate-400">Loading Analytics...</div>;
  }

  const SEVERITY_DATA = [
    { name: 'Critical', value: analytics.severity_distribution.critical, fill: 'var(--destructive)' },
    { name: 'Warning', value: analytics.severity_distribution.warning, fill: 'var(--warning)' },
    { name: 'Safe', value: analytics.severity_distribution.safe, fill: 'var(--safe)' },
    { name: 'Normal', value: analytics.severity_distribution.normal, fill: 'hsl(var(--muted-foreground))' },
  ];

  return (
    <div className="container mx-auto p-4 md:p-6 max-w-7xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Clinical Analytics</h1>
        <p className="text-muted-foreground">Enterprise operations and triage performance metrics.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-muted-foreground">Total Patients</span>
              <Users className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="text-3xl font-bold">{analytics.total_patients}</div>
            <p className="text-xs text-safe mt-2 flex items-center">Live Database</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-muted-foreground">Critical Cases</span>
              <AlertCircle className="h-5 w-5 text-destructive" />
            </div>
            <div className="text-3xl font-bold">{analytics.critical_cases}</div>
            <p className="text-xs text-destructive mt-2 flex items-center">ESI Level 1 & 2</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-muted-foreground">Avg Triage Time</span>
              <Clock className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="text-3xl font-bold">{analytics.avg_triage_time_min}</div>
            <p className="text-xs text-safe mt-2 flex items-center">Current average</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-muted-foreground">AI Confidence</span>
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div className="text-3xl font-bold">{analytics.avg_confidence_pct}%</div>
            <p className="text-xs text-muted-foreground mt-2">Average across assessments</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle>Severity Distribution</CardTitle>
            <CardDescription>Current patient volume by triage level</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SEVERITY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--muted))'}}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '6px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle>Patient Volume (24h)</CardTitle>
            <CardDescription>Emergency department arrivals</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={VOLUME_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '6px' }}
                />
                <Line type="monotone" dataKey="patients" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
