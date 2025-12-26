import { pgTable, text, timestamp, boolean, jsonb, serial, doublePrecision, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// --- USERS & ROLES ---
export const users = pgTable('users', {
  id: text('id').primaryKey(), // Clerk ID
  email: text('email').notNull().unique(),
  role: text('role', { enum: ['admin', 'professor', 'student'] }).notNull().default('student'),
  fullName: text('full_name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// --- STUDENTS ---
export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  userId: text('user_id').references(() => users.id).notNull().unique(),
  regNo: text('reg_no').notNull().unique(),
  section: text('section'),
  faceEncoding: jsonb('face_encoding'), // 128-d vector stored as JSON array
  photoUrl: text('photo_url'),
  isEnrolled: boolean('is_enrolled').default(false),
});

// --- PROFESSORS ---
export const professors = pgTable('professors', {
  id: serial('id').primaryKey(),
  userId: text('user_id').references(() => users.id).notNull().unique(),
  department: text('department').notNull(),
});

// --- COURSES ---
export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(), // e.g., CS101
  title: text('title').notNull(),
  credits: integer('credits').notNull(),
});

// --- SCHEDULE ---
export const classSchedule = pgTable('class_schedule', {
  id: serial('id').primaryKey(),
  courseId: integer('course_id').references(() => courses.id).notNull(),
  professorId: integer('professor_id').references(() => professors.id).notNull(),
  dayOfWeek: text('day_of_week').notNull(), // 'Monday', 'Tuesday'
  startTime: text('start_time').notNull(), // '09:00'
  endTime: text('end_time').notNull(), // '10:30'
  room: text('room').notNull(),
  gpsLat: doublePrecision('gps_lat'),
  gpsLong: doublePrecision('gps_long'),
  geofenceRadius: integer('geofence_radius').default(50), // Meters
});

// --- ATTENDANCE LOGS ---
export const attendanceLogs = pgTable('attendance_logs', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id).notNull(),
  scheduleId: integer('schedule_id').references(() => classSchedule.id).notNull(),
  timestamp: timestamp('timestamp').defaultNow(),
  status: text('status', { enum: ['present', 'late', 'absent'] }).notNull(),
  confidenceScore: doublePrecision('confidence_score').notNull(), // 0.0 to 1.0
  locationMatch: boolean('location_match').default(true),
});

// --- AUDIT LOGS ---
export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  action: text('action').notNull(), // 'MANUAL_OVERRIDE', 'ENROLLMENT_RESET'
  performedBy: text('performed_by').references(() => users.id).notNull(),
  details: jsonb('details'),
  timestamp: timestamp('timestamp').defaultNow(),
});

// --- RELATIONS ---
export const usersRelations = relations(users, ({ one }) => ({
  student: one(students, { fields: [users.id], references: [students.userId] }),
  professor: one(professors, { fields: [users.id], references: [professors.userId] }),
}));

export const courseRelations = relations(courses, ({ many }) => ({
  schedules: many(classSchedule),
}));

export const scheduleRelations = relations(classSchedule, ({ one, many }) => ({
  course: one(courses, { fields: [classSchedule.courseId], references: [courses.id] }),
  professor: one(professors, { fields: [classSchedule.professorId], references: [professors.id] }),
  attendance: many(attendanceLogs),
}));

export const attendanceRelations = relations(attendanceLogs, ({ one }) => ({
  student: one(students, { fields: [attendanceLogs.studentId], references: [students.id] }),
  schedule: one(classSchedule, { fields: [attendanceLogs.scheduleId], references: [classSchedule.id] }),
}));
