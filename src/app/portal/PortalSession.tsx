import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { INVOICE_NOTES, type InvoiceNote, PAYMENT_METHODS } from 'src/api/mock/portalFixture';

export type AddedMethod = { key: string; name: string; detail: string; meta: string; tags: string[] };

type PortalSessionValue = {
  selection: Record<string, string>;
  toggleInvoice: (id: string, balance: number) => void;
  setPayAmount: (id: string, value: string) => void;
  selectMany: (rows: { id: string; balance: number }[], selected: boolean) => void;
  notesFor: (id: string) => InvoiceNote[];
  addNote: (id: string, text: string) => void;
  disputed: Record<string, true>;
  markDisputed: (id: string) => void;
  payCredits: Record<string, boolean>;
  togglePayCredit: (ref: string) => void;
  setPayCredits: (refs: string[]) => void;
  methodKey: string;
  setMethodKey: (key: string) => void;
  addedMethods: AddedMethod[];
  addMethod: (method: AddedMethod) => void;
  scheduleDate: string;
  setScheduleDate: (value: string) => void;
  enrollAutopay: boolean;
  setEnrollAutopay: (value: boolean) => void;
};

const PortalSessionContext = createContext<PortalSessionValue | null>(null);

export const PortalSession = ({ children }: { children: ReactNode }) => {
  const [selection, setSelection] = useState<Record<string, string>>({});
  const [extraNotes, setExtraNotes] = useState<Record<string, InvoiceNote[]>>({});
  const [disputed, setDisputed] = useState<Record<string, true>>({});
  const [payCredits, setPayCreditMap] = useState<Record<string, boolean>>({});
  const [methodKey, setMethodKey] = useState('chase');
  const [addedMethods, setAddedMethods] = useState<AddedMethod[]>([]);
  const [scheduleDate, setScheduleDate] = useState('');
  const [enrollAutopay, setEnrollAutopay] = useState(false);

  const value = useMemo<PortalSessionValue>(
    () => ({
      selection,
      toggleInvoice: (id, balance) =>
        setSelection((current) => {
          const next = { ...current };
          if (id in next) delete next[id];
          else next[id] = balance.toFixed(2);
          return next;
        }),
      setPayAmount: (id, amount) => setSelection((current) => ({ ...current, [id]: amount })),
      selectMany: (rows, selected) =>
        setSelection((current) => {
          const next = { ...current };
          rows.forEach((row) => {
            if (selected) next[row.id] = row.balance.toFixed(2);
            else delete next[row.id];
          });
          return next;
        }),
      notesFor: (id) => extraNotes[id] || INVOICE_NOTES[id] || [],
      addNote: (id, text) =>
        setExtraNotes((current) => ({
          ...current,
          [id]: [...(current[id] || INVOICE_NOTES[id] || []), { author: 'R. Thomas', date: '08/19/2026', text }]
        })),
      disputed,
      markDisputed: (id) => setDisputed((current) => ({ ...current, [id]: true })),
      payCredits,
      togglePayCredit: (ref) =>
        setPayCreditMap((current) => {
          const next = { ...current };
          if (next[ref]) delete next[ref];
          else next[ref] = true;
          return next;
        }),
      setPayCredits: (refs) => setPayCreditMap(Object.fromEntries(refs.map((ref) => [ref, true]))),
      methodKey,
      setMethodKey,
      addedMethods,
      addMethod: (method) => setAddedMethods((current) => [...current, method]),
      scheduleDate,
      setScheduleDate,
      enrollAutopay,
      setEnrollAutopay
    }),
    [addedMethods, disputed, enrollAutopay, extraNotes, methodKey, payCredits, scheduleDate, selection]
  );

  return <PortalSessionContext.Provider value={value}>{children}</PortalSessionContext.Provider>;
};

export const usePortalSession = () => {
  const value = useContext(PortalSessionContext);
  if (!value) throw new Error('usePortalSession must be used inside PortalSession');
  return value;
};

export const allMethods = (added: AddedMethod[]) => [...PAYMENT_METHODS, ...added];
