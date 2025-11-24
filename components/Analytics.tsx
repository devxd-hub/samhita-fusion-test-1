import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';

const efficacyData = [
  { month: 'Jan', Allopathy: 65, Integrated: 70 },
  { month: 'Feb', Allopathy: 68, Integrated: 75 },
  { month: 'Mar', Allopathy: 66, Integrated: 78 },
  { month: 'Apr', Allopathy: 70, Integrated: 82 },
  { month: 'May', Allopathy: 72, Integrated: 85 },
  { month: 'Jun', Allopathy: 71, Integrated: 88 },
];

const regionalData = [
  { region: 'North', Vata: 40, Pitta: 24, Kapha: 24 },
  { region: 'South', Vata: 30, Pitta: 45, Kapha: 25 },
  { region: 'East', Vata: 20, Pitta: 30, Kapha: 50 },
  { region: 'West', Vata: 50, Pitta: 30, Kapha: 20 },
];

const Analytics: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header>
        <h2 className="text-2xl font-bold text-[var(--text-main)]">Research Analytics</h2>
        <p className="text-[var(--text-muted)]">Comparative outcomes and epidemiological trends.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Efficacy Chart */}
        <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm">
          <h3 className="text-lg font-bold text-[var(--text-main)] mb-6">Treatment Efficacy: Standard vs. Integrated</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={efficacyData}>
                <defs>
                  <linearGradient id="colorIntegrated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--col-deep)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--col-deep)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAllo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--text-muted)" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="var(--text-muted)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-main)', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                <Legend />
                <Area type="monotone" dataKey="Integrated" stroke="var(--col-deep)" fillOpacity={1} fill="url(#colorIntegrated)" />
                <Area type="monotone" dataKey="Allopathy" stroke="var(--text-muted)" fillOpacity={1} fill="url(#colorAllo)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-[var(--text-muted)] mt-4 italic text-center">
            *Data shows patient reported outcome measures (PROMs) improving faster with integrated protocols.
          </p>
        </div>

         {/* Regional Distribution */}
         <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm">
          <h3 className="text-lg font-bold text-[var(--text-main)] mb-6">Constitution Distribution by Region (Ayurveda)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={regionalData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-main)', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                <Legend />
                <Line type="monotone" dataKey="Vata" stroke="var(--col-primary)" strokeWidth={3} dot={{r: 4, fill: 'var(--col-primary)'}} />
                <Line type="monotone" dataKey="Pitta" stroke="var(--col-warm)" strokeWidth={3} dot={{r: 4, fill: 'var(--col-warm)'}} />
                <Line type="monotone" dataKey="Kapha" stroke="var(--col-secondary)" strokeWidth={3} dot={{r: 4, fill: 'var(--col-secondary)'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
           <p className="text-sm text-[var(--text-muted)] mt-4 italic text-center">
            *Regional mapping assists in predictive resource allocation for seasonal outbreaks.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;