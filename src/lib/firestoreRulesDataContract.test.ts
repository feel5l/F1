import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { buildAttendanceSessionFields } from './attendanceSession';
import { MAX_ATTENDANCE_PERIOD } from './attendancePeriod';
import { buildImportedStudentDocument, parseStudentImportRow } from './studentImport';

const rulesSrc = readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8');
const typesSrc = readFileSync(resolve(__dirname, '../types.ts'), 'utf8');
const attendanceSrc = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

function parseQuotedListFromRules(pattern: RegExp, quote: "'" | '"'): string[] {
  const match = rulesSrc.match(pattern);
  expect(match).not.toBeNull();
  const re = quote === "'" ? /'([^']+)'/g : /"([^"]+)"/g;
  return [...match![1].matchAll(re)].map((m) => m[1]);
}

function parseAttendanceStatusUnion(): string[] {
  const match = typesSrc.match(/export type AttendanceStatus = (.+);/);
  expect(match).not.toBeNull();
  return [...match![1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

describe('Firestore rules ↔ client data contracts', () => {
  it('keeps AttendanceStatus union aligned with isValidLog allowed statuses', () => {
    const fromTypes = parseAttendanceStatusUnion();
    const fromRules = parseQuotedListFromRules(/data\.status in \[([^\]]+)\]/, "'");
    expect(fromTypes.sort()).toEqual(fromRules.sort());
    expect(fromTypes).toHaveLength(4);
  });

  it('uses every AttendanceStatus literal in the attendance UI actions', () => {
    const statuses = parseAttendanceStatusUnion();
    for (const status of statuses) {
      expect(attendanceSrc).toContain(`handleStatusChange(student.id, '${status}')`);
    }
  });

  it('restricts session period picker values within Firestore isValidSession (1–10)', () => {
    const pickerBlock = attendanceSrc.match(/\[\s*1,\s*2,[\s\S]*?\]\.map\(p =>/);
    expect(pickerBlock).not.toBeNull();
    const periods = [...pickerBlock![0].matchAll(/\b(\d+)\b/g)].map((m) => Number(m[1]));
    expect(periods.length).toBeGreaterThan(0);
    for (const p of periods) {
      expect(p).toBeGreaterThanOrEqual(1);
      expect(p).toBeLessThanOrEqual(10);
    }
  });

  it('keeps MAX_ATTENDANCE_PERIOD aligned with Firestore isValidSession bounds', () => {
    expect(rulesSrc).toMatch(/data\.period >= 1 && data\.period <= 10/);
    expect(MAX_ATTENDANCE_PERIOD).toBe(10);
  });

  it('buildAttendanceSessionFields produces periods accepted by isValidSession', () => {
    const session = buildAttendanceSessionFields('لغتي', '6', 'class-1', 'teacher@ghiabi.com');
    expect(session.period).toBeGreaterThanOrEqual(1);
    expect(session.period).toBeLessThanOrEqual(MAX_ATTENDANCE_PERIOD);
    expect(buildAttendanceSessionFields('لغتي', '99', 'class-1', 'teacher@ghiabi.com').period).toBe(
      MAX_ATTENDANCE_PERIOD
    );
    expect(session.subject.length).toBeGreaterThan(0);
    expect(session.classId).toBe('class-1');
    expect(session.teacherEmail).toContain('@');
  });

  it('requires matching teacherEmail on session/log create for teachers (Firestore ↔ Attendance submit)', () => {
    const sessionsBlock = rulesSrc.slice(
      rulesSrc.indexOf('match /sessions/{sessionId}'),
      rulesSrc.indexOf('match /attendanceLogs/{logId}')
    );
    const logsBlock = rulesSrc.slice(
      rulesSrc.indexOf('match /attendanceLogs/{logId}'),
      rulesSrc.indexOf('match /staff/{staffId}')
    );
    expect(sessionsBlock).toMatch(
      /allow create:[\s\S]*incoming\(\)\.teacherEmail == request\.auth\.token\.email/
    );
    expect(logsBlock).toMatch(
      /allow create:[\s\S]*incoming\(\)\.teacherEmail == request\.auth\.token\.email/
    );
    expect(attendanceSrc).toMatch(
      /buildAttendanceSessionFields\(subject,\s*period,\s*selectedClass,\s*user\.email\)/
    );
    expect(attendanceSrc).toMatch(
      /buildAttendanceLogPayloads\([\s\S]*user\.email/
    );
  });

  it('attendance log writes include isValidLog fields (classId + teacherEmail)', () => {
    expect(attendanceSrc).toContain('buildAttendanceLogPayloads');
    const logBlock = attendanceSrc.match(
      /addDoc\(collection\(db,\s*'attendanceLogs'\),\s*\{([\s\S]*?)\}\)/
    );
    expect(logBlock).not.toBeNull();
    const body = logBlock![1];
    expect(body).toContain('...payload');
    expect(body).toContain('timestamp');
    const batchSrc = readFileSync(resolve(__dirname, 'attendanceLogBatch.ts'), 'utf8');
    for (const field of ['studentId', 'sessionId', 'classId', 'teacherEmail', 'status', 'note']) {
      expect(batchSrc).toContain(field);
    }
    expect(rulesSrc).toMatch(/function isValidLog\(data\)[\s\S]*isValidId\(data\.classId\)/);
    expect(rulesSrc).toMatch(/data\.teacherEmail is string/);
  });

  it('imported student documents satisfy isValidStudent required fields', () => {
    const row = parseStudentImportRow(['طلال', 'ولي', '0500000000', 'p@x.com'])!;
    const doc = buildImportedStudentDocument(row, 'class-x', 'الصف 1أ');
    const requiredKeys = [
      'fullName',
      'classId',
      'className',
      'guardianName',
      'guardianPhone',
      'isActive',
    ] as const;
    for (const key of requiredKeys) {
      expect(doc).toHaveProperty(key);
    }
    expect(typeof doc.fullName).toBe('string');
    expect(doc.fullName.length).toBeGreaterThan(0);
    expect(doc.isActive).toBe(true);
    expect(rulesSrc).toMatch(/function isValidStudent\(data\)[\s\S]*data\.fullName is string/);
    expect(rulesSrc).toMatch(/data\.isActive is bool/);
  });
});