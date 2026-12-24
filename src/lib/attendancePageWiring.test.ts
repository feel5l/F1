import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const attendanceSrc = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');

describe('Attendance page wiring (class scope + submit pipeline + Firestore errors)', () => {
  it('scopes class list via canViewAllClasses and filterClassesForUser', () => {
    expect(attendanceSrc).toContain('canViewAllClasses');
    expect(attendanceSrc).toContain('filterClassesForUser');
    expect(attendanceSrc).toMatch(/filterClassesForUser\(list,\s*canViewAll,\s*user\?\.email\)/);
  });

  it('re-fetches classes when staff appRole resolves after login (useEffect deps)', () => {
    const fetchEffect = attendanceSrc.slice(
      attendanceSrc.indexOf('useEffect(() => {'),
      attendanceSrc.indexOf('}, [user, isAdmin, staffMember?.appRole]);')
    );
    expect(attendanceSrc).toContain('}, [user, isAdmin, staffMember?.appRole]);');
    expect(fetchEffect).toContain('canViewAllClasses(isAdmin, staffMember?.appRole)');
  });

  it('loads only active students for the selected class', () => {
    expect(attendanceSrc).toMatch(/where\('classId',\s*'==',\s*selectedClass\)/);
    expect(attendanceSrc).toMatch(/where\('isActive',\s*'==',\s*true\)/);
    expect(attendanceSrc).toContain('buildDefaultAttendanceMap');
  });

  it('does not enter loading state when submit validation fails early', () => {
    const submitBlock = attendanceSrc.slice(
      attendanceSrc.indexOf('const submitAttendance'),
      attendanceSrc.indexOf('const attendanceList')
    );
    const validationToast = submitBlock.indexOf("toast.error('يرجى ملء كافة البيانات')");
    const loadingTrue = submitBlock.indexOf('setLoading(true)');
    expect(validationToast).toBeGreaterThan(-1);
    expect(loadingTrue).toBeGreaterThan(validationToast);
  });

  it('gates submit and builds session/logs through shared helpers', () => {
    expect(attendanceSrc).toContain('canSubmitAttendanceSession');
    expect(attendanceSrc).toMatch(
      /if \(!canSubmitAttendanceSession\(selectedClass,\s*subject,\s*user\?\.email,\s*rosterSize\)\)/
    );
    expect(attendanceSrc).toMatch(/const rosterSize = Object\.keys\(attendance\)\.length/);
    expect(attendanceSrc).toContain('buildAttendanceLogPayloads');
    expect(attendanceSrc).toContain('buildAttendanceSessionFields');
    expect(attendanceSrc).toMatch(/\.\.\.buildAttendanceSessionFields\(subject,\s*period,\s*selectedClass,\s*user\.email\)/);
    expect(attendanceSrc).toContain('countAttendanceStatuses');
  });

  it('parses period through buildAttendanceSessionFields (no parseInt regression)', () => {
    expect(attendanceSrc).not.toMatch(/parseInt\(period\)/);
    expect(attendanceSrc).toMatch(
      /buildAttendanceSessionFields\(subject,\s*period,\s*selectedClass,\s*user\.email\)/
    );
  });

  it('uses the same teacherEmail on session and logs (Firestore create rules for teachers)', () => {
    const submitBlock = attendanceSrc.slice(
      attendanceSrc.indexOf('const submitAttendance'),
      attendanceSrc.indexOf('const attendanceList')
    );
    expect(submitBlock).toMatch(/buildAttendanceSessionFields\([\s\S]*user\.email/);
    expect(submitBlock).toMatch(
      /buildAttendanceLogPayloads\([\s\S]*user\.email/
    );
  });

  it('routes attendance write failures through handleFirestoreError', () => {
    expect(attendanceSrc).toMatch(
      /handleFirestoreError\(error,\s*OperationType\.WRITE,\s*'attendanceLogs'\)/
    );
  });

  it('clears class and subject after successful submit (prevents accidental double session writes)', () => {
    const submitBlock = attendanceSrc.slice(
      attendanceSrc.indexOf('const submitAttendance'),
      attendanceSrc.indexOf('const attendanceList')
    );
    expect(submitBlock).toMatch(/toast\.success\('تم تسجيل التحضير بنجاح'\)/);
    const successIdx = submitBlock.indexOf("toast.success('تم تسجيل التحضير بنجاح')");
    expect(submitBlock.indexOf('setSelectedClass', successIdx)).toBeGreaterThan(successIdx);
    expect(submitBlock.indexOf('setSubject', successIdx)).toBeGreaterThan(successIdx);
  });
});