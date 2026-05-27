import { useState } from 'react';
import { COURSES, SEMESTERS, SKILLS } from '../../utils/constants';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';

function buildFormState(initialData) {
  if (initialData) {
    return {
      fullName: initialData.fullName || '',
      course: initialData.course || COURSES[0],
      semester: initialData.semester || SEMESTERS[0],
      collegeName: initialData.collegeName || '',
      skills: initialData.skills || [],
      bio: initialData.bio || '',
    };
  }
  return {
    fullName: '',
    course: COURSES[0],
    semester: SEMESTERS[0],
    collegeName: '',
    skills: [],
    bio: '',
  };
}

export default function StudentForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
  uploadProgress = 0,
}) {
  const [form, setForm] = useState(() => buildFormState(initialData));
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(initialData?.profileImage || '');

  const isUploading = loading && uploadProgress > 0 && uploadProgress < 100;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be smaller than 5MB');
      return;
    }
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    onSubmit(form, imageFile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="h-24 w-24 rounded-full object-cover ring-4 ring-purple-500/30"
            />
          ) : (
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center text-3xl font-bold text-purple-300">
              ?
            </div>
          )}
          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50">
              <LoadingSpinner size="sm" />
            </div>
          )}
        </div>
        <label className={`cursor-pointer text-sm text-blue-400 hover:text-blue-300 font-medium ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
          Upload Profile Photo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
            disabled={loading}
          />
        </label>

        {isUploading && (
          <div className="w-full max-w-xs">
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-xs text-center text-[var(--text-muted)] mt-1">
              Uploading image… {uploadProgress}%
            </p>
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="form-label">Full Name</label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            disabled={loading}
            className="form-input"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="form-label">Course</label>
          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            disabled={loading}
            className="form-input"
          >
            {COURSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label">Current Semester</label>
          <select
            name="semester"
            value={form.semester}
            onChange={handleChange}
            disabled={loading}
            className="form-input"
          >
            {SEMESTERS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="form-label">College Name</label>
          <input
            name="collegeName"
            value={form.collegeName}
            onChange={handleChange}
            required
            disabled={loading}
            className="form-input"
            placeholder="Your college or university"
          />
        </div>
      </div>

      <div>
        <label className="form-label">Skills Interested In</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {SKILLS.map((skill) => (
            <button
              key={skill}
              type="button"
              disabled={loading}
              onClick={() => toggleSkill(skill)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                form.skills.includes(skill)
                  ? 'bg-gradient-to-r from-blue-600/40 to-purple-600/40 border-purple-500/50 text-white'
                  : 'border-white/20 text-[var(--text-muted)] hover:border-white/40'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="form-label">Short Bio / About</label>
        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          rows={3}
          disabled={loading}
          className="form-input resize-none"
          placeholder="Tell us about yourself..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={loading} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" loading={loading} disabled={loading} className="flex-1">
          {loading
            ? isUploading
              ? `Uploading ${uploadProgress}%`
              : 'Saving...'
            : initialData
              ? 'Save Changes'
              : 'Register Student'}
        </Button>
      </div>
    </form>
  );
}
