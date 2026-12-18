import { ArrowRight, Check, Plus, Printer, RotateCcw, Shield, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../components/LanguageContext';
import { useToast } from '../components/ToastContext';
import { DEFAULT_CHECKLIST_ITEMS } from '../data/checklist';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface CustomItem {
  id: string;
  title: string;
  completed: boolean;
}

export function DocumentChecklistTool() {
  const { language } = useLanguage();
  const { showToast } = useToast();

  const [completedIds, setCompletedIds] = useLocalStorage<string[]>(
    'formready_checklist_done',
    []
  );
  const [customItems, setCustomItems] = useLocalStorage<CustomItem[]>(
    'formready_checklist_custom',
    []
  );
  const [newItemTitle, setNewItemTitle] = useState('');

  const toggleDefault = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCustom = (id: string) => {
    setCustomItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAddCustom = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newItemTitle.trim();
    if (!cleaned) return;
    if (/\d{12}/.test(cleaned.replace(/\s+/g, ''))) {
      showToast(
        'Please do not enter Aadhaar or sensitive ID numbers in this checklist.',
        'error'
      );
      return;
    }
    setCustomItems((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, title: cleaned.slice(0, 120), completed: false },
    ]);
    setNewItemTitle('');
    showToast('Added reminder item to checklist.', 'success');
  };

  const removeCustom = (id: string) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setCompletedIds([]);
    setCustomItems([]);
    showToast('Checklist cleared.', 'info');
  };

  const handlePrint = () => {
    window.print();
  };

  const totalCount = DEFAULT_CHECKLIST_ITEMS.length + customItems.length;
  const doneCount =
    completedIds.filter((id) => DEFAULT_CHECKLIST_ITEMS.some((i) => i.id === id)).length +
    customItems.filter((i) => i.completed).length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="print-container space-y-6">
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#202938]">
              {language === 'hi' ? 'आवेदन तैयारी प्रगति' : 'Application preparation progress'}
            </p>
            <p className="mt-1 font-mono text-xs text-[#64748B] tabular-nums">
              {doneCount} of {totalCount} items completed ({progressPct}%)
            </p>
          </div>
          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#142B4A] transition-colors hover:border-[#2864DC] hover:bg-[#EEF4FF]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'hi' ? 'प्रिंट करें' : 'Print checklist'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] px-3.5 py-2 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FAFBFC]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'hi' ? 'रीसेट करें' : 'Reset progress'}
            </button>
          </div>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full origin-left rounded-full bg-[#2864DC] transition-transform duration-300"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-[#64748B]">
          <Shield className="h-3.5 w-3.5 shrink-0 text-[#2864DC]" aria-hidden="true" />
          <span>
            {language === 'hi'
              ? 'चेकलिस्ट प्रगति केवल आपके ब्राउज़र में सहेजी जाती है। आधार नंबर या व्यक्तिगत दस्तावेज़ यहाँ दर्ज न करें।'
              : 'Checklist progress is saved only inside your browser. Never enter Aadhaar numbers or personal credentials.'}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5EAF0] bg-white">
        <ul className="divide-y divide-[#E5EAF0]">
          {DEFAULT_CHECKLIST_ITEMS.map((item) => {
            const checked = completedIds.includes(item.id);
            return (
              <li
                key={item.id}
                className={`flex flex-col gap-3 p-5 transition-colors sm:flex-row sm:items-start sm:justify-between ${
                  checked ? 'bg-[#FAFBFC]' : 'bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleDefault(item.id)}
                  className="flex flex-1 items-start gap-3.5 text-left"
                  aria-pressed={checked}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-[#2864DC] bg-[#2864DC] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                  <span>
                    <span
                      className={`block text-sm font-semibold ${
                        checked ? 'text-[#64748B] line-through' : 'text-[#202938]'
                      }`}
                    >
                      {item.title[language]}
                      {!item.required && (
                        <span className="ml-2 text-xs font-normal text-[#64748B]">
                          · {language === 'hi' ? 'वैकल्पिक' : 'If applicable'}
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#64748B]">
                      {item.description[language]}
                    </span>
                  </span>
                </button>

                {item.toolLink && item.toolLabel && (
                  <Link
                    to={item.toolLink}
                    className="no-print inline-flex shrink-0 items-center gap-1 self-start rounded-xl border border-[#E5EAF0] px-3 py-1.5 text-xs font-medium text-[#142B4A] whitespace-nowrap transition-colors hover:border-[#2864DC] hover:bg-[#EEF4FF] sm:self-center"
                  >
                    {item.toolLabel[language]}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            );
          })}

          {customItems.map((item) => (
            <li
              key={item.id}
              className={`flex items-center justify-between gap-3 p-5 ${
                item.completed ? 'bg-[#FAFBFC]' : 'bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleCustom(item.id)}
                className="flex flex-1 items-center gap-3.5 text-left"
                aria-pressed={item.completed}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    item.completed
                      ? 'border-[#2864DC] bg-[#2864DC] text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {item.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </span>
                <span
                  className={`text-sm font-medium ${
                    item.completed ? 'text-[#64748B] line-through' : 'text-[#202938]'
                  }`}
                >
                  {item.title}
                </span>
              </button>
              <button
                type="button"
                onClick={() => removeCustom(item.id)}
                className="no-print rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-700"
                aria-label={`Remove ${item.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>

        <form
          onSubmit={handleAddCustom}
          className="no-print flex flex-col gap-3 rounded-b-2xl border-t border-[#E5EAF0] bg-[#FAFBFC] p-5 sm:flex-row"
        >
          <input
            type="text"
            value={newItemTitle}
            onChange={(e) => setNewItemTitle(e.target.value)}
            maxLength={120}
            aria-label={
              language === 'hi'
                ? 'अतिरिक्त दस्तावेज़ रिमाइंडर'
                : 'Custom document reminder'
            }
            placeholder={
              language === 'hi'
                ? 'अतिरिक्त दस्तावेज़ रिमाइंडर जोड़ें (जैसे अनुभव प्रमाण पत्र)...'
                : 'Add a notice-specific document reminder (e.g., Experience certificate)...'
            }
            className="flex-1 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-sm text-[#202938] placeholder:text-[#64748B] focus:border-[#2864DC] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#142B4A] px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1C3A63]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {language === 'hi' ? 'जोड़ें' : 'Add item'}
          </button>
        </form>
      </div>
    </div>
  );
}
