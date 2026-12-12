import api from "./api";

const cleanParams = (params = {}) => {
  const out = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    out[key] = value;
  }
  return out;
};

const unwrap = (response) => response.data;

export const createResourceApi = (basePath) => ({
  list: (params = {}) =>
    api.get(basePath, { params: cleanParams(params) }).then(unwrap),
  get: (id) => api.get(`${basePath}/${id}`).then(unwrap),
  create: (payload) => api.post(basePath, payload).then(unwrap),
  update: (id, payload) => api.patch(`${basePath}/${id}`, payload).then(unwrap),
  remove: (id) => api.delete(`${basePath}/${id}`).then(unwrap),
});

export const schoolAPI = {
  students: createResourceApi("/school/students"),
  admissions: createResourceApi("/school/admissions"),
  staff: createResourceApi("/school/staff"),
  classes: createResourceApi("/school/classes"),
  streams: createResourceApi("/school/streams"),
  subjects: createResourceApi("/school/subjects"),
  classSubjects: createResourceApi("/school/class-subjects"),
  teacherAssignments: createResourceApi("/school/teacher-assignments"),
  teacherAllocations: createResourceApi("/school/teacher-allocations"),
  academicYears: createResourceApi("/school/academic-years"),
  terms: createResourceApi("/school/terms"),
  enrollments: createResourceApi("/school/enrollments"),
  promotionRecords: createResourceApi("/school/promotion-records"),
  attendanceSessions: createResourceApi("/school/attendance-sessions"),
  studentAttendance: createResourceApi("/school/student-attendance"),
  assessments: createResourceApi("/school/assessments"),
  studentMarks: createResourceApi("/school/student-marks"),
  timetableSlots: createResourceApi("/school/timetable-slots"),
  departments: createResourceApi("/school/departments"),
  trades: createResourceApi("/tvet/trades"),
  sectors: createResourceApi("/tvet/sectors"),
  qualifications: createResourceApi("/tvet/qualifications"),
  curriculumModules: createResourceApi("/tvet/curriculum-modules"),
  competencies: createResourceApi("/tvet/competencies"),
  learningOutcomes: createResourceApi("/tvet/learning-outcomes"),
  moduleOfferings: createResourceApi("/tvet/module-offerings"),
  studentModuleEnrollments: createResourceApi("/tvet/student-module-enrollments"),
  competencyAssessments: createResourceApi("/tvet/competency-assessments"),
  competencyEvidence: createResourceApi("/tvet/competency-evidence"),
  moduleResults: createResourceApi("/tvet/module-results"),
  termResults: createResourceApi("/tvet/term-results"),
  nationalExamSessions: createResourceApi("/tvet/national-exam-sessions"),
  nationalExamCandidates: createResourceApi("/tvet/national-exam-candidates"),
  nationalExamComponents: createResourceApi("/tvet/national-exam-components"),
  nationalExamResults: createResourceApi("/tvet/national-exam-results"),
  announcements: createResourceApi("/school/announcements"),
  notifications: createResourceApi("/school/notifications"),
  systemSettings: createResourceApi("/school/system-settings"),
};
