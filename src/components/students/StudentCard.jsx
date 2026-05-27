import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function StudentCard({ student, isOwner, onEdit, onDelete }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass rounded-2xl p-5 hover:border-purple-500/30 border border-transparent transition-all group"
    >
      <div className="flex items-start gap-4">
        {student.profileImage ? (
          <img
            src={student.profileImage}
            alt={student.fullName}
            className="h-14 w-14 rounded-full object-cover ring-2 ring-purple-500/30 shrink-0"
          />
        ) : (
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg font-bold shrink-0">
            {student.fullName?.[0]?.toUpperCase() || 'S'}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-lg truncate">{student.fullName}</h3>
              <p className="text-sm text-purple-400 font-medium">{student.course}</p>
              <p className="text-xs text-[var(--text-muted)]">{student.semester}</p>
            </div>
            {isOwner && (
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => onEdit(student)}
                  className="p-2 rounded-lg hover:bg-blue-500/20 text-blue-400"
                  aria-label="Edit"
                >
                  <FiEdit2 />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(student)}
                  className="p-2 rounded-lg hover:bg-red-500/20 text-red-400"
                  aria-label="Delete"
                >
                  <FiTrash2 />
                </button>
              </div>
            )}
          </div>

          <p className="text-sm text-[var(--text-muted)] mt-2 truncate">
            {student.collegeName}
          </p>

          {student.skills?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {student.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-full text-xs bg-white/5 border border-white/10 text-[var(--text-muted)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
