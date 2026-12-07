import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import type { ReactNode } from 'react';

type ModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

const Modal = ({ open, title, onClose, children }: ModalProps) => (
  <Dialog open={open} onClose={onClose} className="relative z-50">
    <DialogBackdrop className="fixed inset-0 bg-[#111827]/40" />
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <DialogPanel className="max-h-[90vh] w-full max-w-xl overflow-auto rounded-md bg-white p-6 shadow-xl">
        <DialogTitle className="text-xl font-bold tracking-tight text-[#222222]">{title}</DialogTitle>
        <div className="mt-4">{children}</div>
      </DialogPanel>
    </div>
  </Dialog>
);

export default Modal;
