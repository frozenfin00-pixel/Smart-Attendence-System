"use client";
import React from 'react';
import { Card } from '@gravity-ui/uikit';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const data = [
    { name: 'Week 1', attendance: 85 },
    { name: 'Week 2', attendance: 88 },
    { name: 'Week 3', attendance: 92 },
    { name: 'Week 4', attendance: 78 },
    { name: 'Week 5', attendance: 95 },
    { name: 'Week 6', attendance: 89 },
];

const AttendanceReport = () => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Main Trend Chart */}
                <Card className="p-6 !bg-gray-900 border border-white/10 shadow-neon-cyan col-span-2">
                    <h3 className="text-xl font-bold mb-6 text-white">Semester Attendance Trends</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorAttend" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#00f3ff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#666" />
                                <YAxis stroke="#666" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111', borderColor: '#333' }}
                                    itemStyle={{ color: '#00f3ff' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="attendance"
                                    stroke="#00f3ff"
                                    fillOpacity={1}
                                    fill="url(#colorAttend)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AttendanceReport;
