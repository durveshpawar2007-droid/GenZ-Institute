import Modal from '../ui/Modal';
import Button from '../ui/Button';

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, studentName, loading }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Delete" size="sm">
      <p className="text-[var(--text-muted)] mb-6">
        Are you sure you want to delete the registration for{' '}
        <strong className="text-[var(--text-primary)]">{studentName}</strong>?
        This action cannot be undone.
      </p>
      <div className="flex gap-3">
        <Button variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading} className="flex-1">
          Delete
        </Button>
      </div>
    </Modal>
  );
}
