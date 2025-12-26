"use client";
import React, { useState, useEffect } from 'react';
import { Card, Label, Table, Button } from '@gravity-ui/uikit';
import { User, Clock } from '@gravity-ui/icons';

// Types for presentation
type AttendanceEvent = {
    id: string;
    name: string;
    regNo: string;
    time: string;
    status: 'present' | 'late';
    confidence: number;
    avatar: string;
};

const LiveDashboard = () => {
    const [attendees, setAttendees] = useState<AttendanceEvent[]>([]);
    const [stats, setStats] = useState({ present: 0, late: 0, absent: 45 }); // Assume class of 45

    // Simulation of WebSocket data coming in
    useEffect(() => {
        const mockNames = ["Alice Cyber", "Bob Neon", "Charlie Tech", "Dave Systems", "Eve Matrix"];
        let i = 0;

        // Simulate a student entering every 3 seconds for demo
        const interval = setInterval(() => {
            if (i >= mockNames.length) return;

            const newStudent: AttendanceEvent = {
                id: Math.random().toString(36).substr(2, 9),
                name: mockNames[i],
                regNo: `CS2025-${100 + i}`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status: i > 3 ? 'late' : 'present',
                confidence: 90 + Math.floor(Math.random() * 9),
                avatar: `https://i.pravatar.cc/150?u=${mockNames[i]}`
            };

            setAttendees(prev => [newStudent, ...prev]);
            setStats(prev => ({
                ...prev,
                present: prev.present + (newStudent.status === 'present' ? 1 : 0),
                late: prev.late + (newStudent.status === 'late' ? 1 : 0),
                absent: prev.absent - 1
            }));

            i++;
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
            {/* Stats Column */}
            <div className="lg:col-span-3 space-y-6">
                {/* Header Stats */}
                <div className="grid grid-cols-3 gap-4">
                    <Card className="p-6 !bg-gray-900 border-l-4 border-l-success flex flex-col justify-between">
                        <span className="text-gray-400 text-sm uppercase tracking-wider">Present</span>
                        <span className="text-4xl font-mono text-white font-bold">{stats.present}</span>
                    </Card>
                    <Card className="p-6 !bg-gray-900 border-l-4 border-l-warning flex flex-col justify-between">
                        <span className="text-gray-400 text-sm uppercase tracking-wider">Late</span>
                        <span className="text-4xl font-mono text-white font-bold">{stats.late}</span>
                    </Card>
                    <Card className="p-6 !bg-gray-900 border-l-4 border-l-error flex flex-col justify-between">
                        <span className="text-gray-400 text-sm uppercase tracking-wider">Absent</span>
                        <span className="text-4xl font-mono text-white font-bold">{stats.absent}</span>
                    </Card>
                </div>

                {/* Live Feed List */}
                <div className="glass-panel rounded-xl p-6 min-h-[400px]">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                            Live Feed
                        </h2>
                        <Button view="outlined">Export CSV</Button>
                    </div>

                    <div className="space-y-3">
                        {attendees.map((student) => (
                            <div key={student.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 hover:border-primary/50 transition-all animate-[fadeIn_0.5s_ease-out]">
                                <div className="flex items-center gap-4">
                                    <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full border border-primary/30" />
                                    <div>
                                        <p className="font-bold text-white">{student.name}</p>
                                        <p className="text-xs text-gray-500 font-mono">{student.regNo}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-sm text-gray-300 font-mono">{student.time}</p>
                                        <p className="text-[10px] text-gray-600">Conf: {student.confidence}%</p>
                                    </div>
                                    <Label theme={student.status === 'present' ? 'success' : 'warning'}>
                                        {student.status.toUpperCase()}
                                    </Label>
                                </div>
                            </div>
                        ))}

                        {attendees.length === 0 && (
                            <div className="text-center py-20 text-gray-600 italic">
                                Waiting for students to connect...
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Side Panel (Class Details) */}
            <div className="glass-panel rounded-xl p-6 flex flex-col h-full">
                <h3 className="text-lg font-bold mb-4 text-primary">Class Session</h3>
                <div className="space-y-4 text-sm">
                    <div>
                        <p className="text-gray-500">Course</p>
                        <p className="text-white font-semibold">CS101: Intro to AI</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Room</p>
                        <p className="text-white font-semibold">Lab 304</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Time Remaining</p>
                        <p className="text-2xl font-mono text-secondary">42:15</p>
                    </div>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-800">
                    <Button width="max" view="flat-danger">End Session</Button>
                </div>
            </div>
        </div>
    );
};

export default LiveDashboard;
