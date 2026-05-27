import { motion } from 'framer-motion';
import { FiUsers, FiBookOpen, FiAward } from 'react-icons/fi';

export default function DashboardStats({ totalStudents, myRegistration, uniqueCourses }) {
  const stats = [
    {
      label: 'Total Students',
      value: totalStudents,
      icon: FiUsers,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Your Status',
      value: myRegistration ? 'Registered' : 'Not Registered',
      icon: FiAward,
      color: 'from-purple-500 to-pink-500',
    },
    {
      label: 'Courses Represented',
      value: uniqueCourses,
      icon: FiBookOpen,
      color: 'from-indigo-500 to-violet-500',
    },
  ];

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass rounded-2xl p-5"
        >
          <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
            <stat.icon className="text-white text-lg" />
          </div>
          <p className="text-2xl font-bold">{stat.value}</p>
          <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
