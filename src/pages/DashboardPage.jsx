import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useStudents } from '../hooks/useStudents';
import {
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentByUid,
} from '../services/studentService';
import { getFirebaseErrorMessage } from '../utils/firebaseHelpers';
import UserProfileCard from '../components/dashboard/UserProfileCard';
import DashboardStats from '../components/dashboard/DashboardStats';
import StudentCard from '../components/students/StudentCard';
import StudentForm from '../components/students/StudentForm';
import StudentFilters from '../components/students/StudentFilters';
import DeleteConfirmModal from '../components/students/DeleteConfirmModal';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { StudentCardSkeleton } from '../components/ui/Skeleton';

export default function DashboardPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { students, loading, error: studentsError } = useStudents();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('');

  const myStudent = useMemo(
    () => getStudentByUid(students, user?.uid),
    [students, user?.uid]
  );

  const profileImage = myStudent?.profileImage || user?.photoURL;

  const uniqueCourses = useMemo(() => {
    return new Set(students.map((s) => s.course)).size;
  }, [students]);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        s.fullName?.toLowerCase().includes(q) ||
        s.collegeName?.toLowerCase().includes(q) ||
        s.skills?.some((skill) => skill.toLowerCase().includes(q));

      const matchesCourse = !courseFilter || s.course === courseFilter;
      const matchesSemester = !semesterFilter || s.semester === semesterFilter;

      return matchesSearch && matchesCourse && matchesSemester;
    });
  }, [students, search, courseFilter, semesterFilter]);

  const closeModal = () => {
    setModalOpen(false);
    setEditingStudent(null);
    setUploadProgress(0);
  };

  const openRegisterModal = () => {
    setEditingStudent(null);
    setUploadProgress(0);
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setUploadProgress(0);
    setModalOpen(true);
  };

  const handleFormSubmit = async (formData, imageFile) => {
    if (!user) {
      toast.error('You must be logged in');
      return;
    }

    setFormLoading(true);
    setUploadProgress(0);

    try {
      if (editingStudent) {
        if (editingStudent.uid !== user.uid) {
          toast.error('You can only edit your own registration');
          return;
        }

        await updateStudent(
          editingStudent.id,
          user.uid,
          formData,
          imageFile,
          editingStudent.profileImage,
          setUploadProgress
        );
        toast.success('Student details updated!');
      } else {
        if (myStudent) {
          toast.error('You already have a registration. Edit it instead.');
          return;
        }

        await createStudent(user, formData, imageFile, setUploadProgress);
        toast.success('Student registered successfully!');
      }

      closeModal();
    } catch (err) {
      console.error('[Dashboard] Registration error:', err);
      toast.error(getFirebaseErrorMessage(err));
    } finally {
      setFormLoading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget || deleteTarget.uid !== user?.uid) {
      toast.error('You can only delete your own registration');
      return;
    }

    setDeleteLoading(true);
    try {
      await deleteStudent(deleteTarget.id);
      toast.success('Registration deleted');
      setDeleteTarget(null);
    } catch (err) {
      console.error('[Dashboard] Delete error:', err);
      toast.error(getFirebaseErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">
          Welcome back to <span className="gradient-text">GenZ Institute</span>
        </h1>
        <p className="text-[var(--text-muted)]">
          Manage your profile and connect with fellow students in real time.
        </p>
      </motion.section>

      <UserProfileCard user={user} profileImage={profileImage} />

      <DashboardStats
        totalStudents={students.length}
        myRegistration={!!myStudent}
        uniqueCourses={uniqueCourses}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center"
      >
        <Button
          variant="glow"
          size="lg"
          onClick={openRegisterModal}
          disabled={formLoading}
          className="!animate-none hover:scale-105 transition-transform"
        >
          <FiPlus className="text-xl" />
          REGISTER STUDENT DETAILS
        </Button>
      </motion.div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Registered Students</h2>
        {studentsError && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            Could not load students: {studentsError.message}. Apply rules from firestore.rules.example in Firebase Console.
          </div>
        )}
        <StudentFilters
          search={search}
          onSearchChange={setSearch}
          courseFilter={courseFilter}
          onCourseChange={setCourseFilter}
          semesterFilter={semesterFilter}
          onSemesterChange={setSemesterFilter}
        />

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <StudentCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredStudents.length === 0 ? (
          <EmptyState
            title={students.length === 0 ? 'No students yet' : 'No matches found'}
            description={
              students.length === 0
                ? 'Be the first to register your student details!'
                : 'Try adjusting your search or filters.'
            }
            action={
              students.length === 0 && (
                <Button onClick={openRegisterModal}>
                  <FiPlus /> Register Now
                </Button>
              )
            }
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  isOwner={student.uid === user?.uid}
                  onEdit={openEditModal}
                  onDelete={setDeleteTarget}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editingStudent ? 'Edit Student Details' : 'Register Student Details'}
        size="lg"
      >
        <StudentForm
          key={editingStudent?.id || 'new'}
          initialData={editingStudent}
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
          loading={formLoading}
          uploadProgress={uploadProgress}
        />
      </Modal>

      <DeleteConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        studentName={deleteTarget?.fullName}
        loading={deleteLoading}
      />
    </div>
  );
}
