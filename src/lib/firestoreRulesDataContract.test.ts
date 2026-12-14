import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { buildAttendanceLogPayloads } from './attendanceLogBatch';
import { buildAttendanceSessionFields } from './attendanceSession';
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

  it('buildAttendanceSessionFields produces periods accepted by isValidSession', () => {
    const session = buildAttendanceSessionFields('لغتي', '6', 'class-1', 'teacher@ghiabi.com');
    expect(session.period).toBeGreaterThanOrEqual(1);
    expect(session.period).toBeLessThanOrEqual(10);
    expect(session.subject.length).toBeGreaterThan(0);
    expect(session.classId).toBe('class-1');
    expect(session.teacherEmail).toContain('@');
  });

  it('keeps AppRole union aligned with isValidStaff optional appRole whitelist', () => {
    const roleUnion = typesSrc.match(/export type AppRole = (.+);/);
    expect(roleUnion).not.toBeNull();
    const fromTypes = [...roleUnion![1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    const fromRules = parseQuotedListFromRules(/data\.appRole in \[([^\]]+)\]/, "'");
    expect(fromTypes.sort()).toEqual(fromRules.sort());
    expect(fromTypes).toHaveLength(5);
  });

  it('attendance session submit matches isValidSession fields (date added via serverTimestamp)', () => {
    const sessionBlock = attendanceSrc.match(/const sessionData = \{[\s\S]*?};/);
    expect(sessionBlock).not.toBeNull();
    expect(sessionBlock![0]).toContain('serverTimestamp()');
    expect(sessionBlock![0]).toContain('buildAttendanceSessionFields');
    const session = buildAttendanceSessionFields('لغتي', '2', 'class-1', 'teacher@ghiabi.com');
    expect(session.subject.length).toBeGreaterThan(0);
    expect(session.subject.length).toBeLessThanOrEqual(100);
    expect(session.period).toBeGreaterThanOrEqual(1);
    expect(session.period).toBeLessThanOrEqual(10);
    expect(rulesSrc).toMatch(/function isValidSession\(data\)[\s\S]*data\.teacherEmail is string/);
  });

  it('attendance log rows include every field enforced by isValidLog', () => {
    expect(attendanceSrc).toContain('buildAttendanceLogPayloads');
    const payloads = buildAttendanceLogPayloads(
      { st1: { status: 'حاضر', note: '' } },
      'session-1',
      'class-1',
      'teacher@ghiabi.com'
    );
    expect(payloads).toHaveLength(1);
    const requiredKeys = [
      'studentId',
      'sessionId',
      'classId',
      'teacherEmail',
      'status',
    ] as const;
    for (const key of requiredKeys) {
      expect(payloads[0]).toHaveProperty(key);
    }
    expect(attendanceSrc).toMatch(/timestamp:\s*serverTimestamp\(\)/);
    expect(rulesSrc).toMatch(/function isValidLog\(data\)[\s\S]*isValidId\(data\.studentId\)/);
    expect(rulesSrc).toMatch(/data\.status in \['حاضر', 'غائب', 'متأخر', 'بعذر'\]/);
    expect(rulesSrc).toMatch(/isValidId\(data\.classId\)/);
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