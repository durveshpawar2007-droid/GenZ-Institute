import { FiSearch } from 'react-icons/fi';
import { COURSES, SEMESTERS } from '../../utils/constants';

export default function StudentFilters({
  search,
  onSearchChange,
  courseFilter,
  onCourseChange,
  semesterFilter,
  onSemesterChange,
}) {
  return (
    <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, college, or skills..."
          className="form-input pl-10"
        />
      </div>
      <select
        value={courseFilter}
        onChange={(e) => onCourseChange(e.target.value)}
        className="form-input sm:w-44"
      >
        <option value="">All Courses</option>
        {COURSES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select
        value={semesterFilter}
        onChange={(e) => onSemesterChange(e.target.value)}
        className="form-input sm:w-44"
      >
        <option value="">All Semesters</option>
        {SEMESTERS.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  );
}
