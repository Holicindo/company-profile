import { useState, useRef, useEffect } from 'react';
import { Languages, Loader2, Wand2, Bold, Italic, Underline, ChevronDown } from 'lucide-react';

interface BilingualInputProps {
  label: string;
  valueId: string;
  valueEn: string;
  onChangeId: (val: string) => void;
  onChangeEn: (val: string) => void;
  type?: 'text' | 'textarea';
  placeholderId?: string;
  placeholderEn?: string;
}

const FONT_SIZES = ['12px', '14px', '16px', '20px', '24px', '32px', '40px', '48px', '56px', '64px'];

export function BilingualInput({
  label,
  valueId,
  valueEn,
  onChangeId,
  onChangeEn,
  type = 'text',
  placeholderId = 'Bahasa Indonesia',
  placeholderEn = 'English'
}: BilingualInputProps) {
  const [isTranslating, setIsTranslating] = useState(false);
  const [openSizeMenu, setOpenSizeMenu] = useState<'id' | 'en' | null>(null);
  const [activeSize, setActiveSize] = useState<{ id: string; en: string }>({ id: '16px', en: '16px' });

  const idRef = useRef<HTMLDivElement>(null);
  const enRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (idRef.current && idRef.current.innerHTML !== (valueId || '')) {
      idRef.current.innerHTML = valueId || '';
    }
  }, [valueId]);

  useEffect(() => {
    if (enRef.current && enRef.current.innerHTML !== (valueEn || '')) {
      enRef.current.innerHTML = valueEn || '';
    }
  }, [valueEn]);

  const syncValue = (lang: 'id' | 'en') => {
    const el = lang === 'id' ? idRef.current : enRef.current;
    if (!el) return;
    const html = el.innerHTML === '<br>' ? '' : el.innerHTML;
    if (lang === 'id') onChangeId(html);
    else onChangeEn(html);
  };

  const applyFormat = (lang: 'id' | 'en', cmd: 'bold' | 'italic' | 'underline') => {
    const el = lang === 'id' ? idRef.current : enRef.current;
    if (!el) return;
    el.focus();
    document.execCommand(cmd, false);
    syncValue(lang);
  };

  const applyFontSize = (lang: 'id' | 'en', size: string) => {
    const el = lang === 'id' ? idRef.current : enRef.current;
    if (!el) return;

    // Strip any existing inline font-size so the new size always applies cleanly to the whole text
    el.querySelectorAll<HTMLElement>('[style*="font-size"]').forEach((node) => {
      node.style.fontSize = '';
      if (!node.getAttribute('style')?.trim()) node.removeAttribute('style');
    });
    el.querySelectorAll('font[size]').forEach((fontEl) => {
      const span = document.createElement('span');
      span.innerHTML = fontEl.innerHTML;
      fontEl.replaceWith(span);
    });

    const span = document.createElement('span');
    span.style.fontSize = size;
    span.innerHTML = el.innerHTML || '';
    el.innerHTML = '';
    el.appendChild(span);

    setActiveSize((prev) => ({ ...prev, [lang]: size }));
    setOpenSizeMenu(null);
    syncValue(lang);
  };

  const handleTranslate = async () => {
    if (!valueId || isTranslating) return;
    const plainText = idRef.current?.innerText || valueId.replace(/<[^>]*>/g, '');
    setIsTranslating(true);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: plainText, from: 'id', to: 'en' })
      });
      const data = await res.json();
      if (data.result) {
        onChangeEn(data.result);
      }
    } catch (err) {
      console.error('Translation failed', err);
    } finally {
      setIsTranslating(false);
    }
  };

  const renderToolbar = (lang: 'id' | 'en') => (
    <div className="flex items-center gap-1 flex-wrap relative">
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); applyFormat(lang, 'bold'); }}
        className="p-1.5 rounded-lg border border-[#2C1810]/20 bg-white text-[#2C1810] hover:bg-[#FAF4E6] hover:border-[#C9A84C] transition-colors"
        title="Bold"
      >
        <Bold size={12} />
      </button>
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); applyFormat(lang, 'italic'); }}
        className="p-1.5 rounded-lg border border-[#2C1810]/20 bg-white text-[#2C1810] hover:bg-[#FAF4E6] hover:border-[#C9A84C] transition-colors"
        title="Italic"
      >
        <Italic size={12} />
      </button>
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); applyFormat(lang, 'underline'); }}
        className="p-1.5 rounded-lg border border-[#2C1810]/20 bg-white text-[#2C1810] hover:bg-[#FAF4E6] hover:border-[#C9A84C] transition-colors"
        title="Underline"
      >
        <Underline size={12} />
      </button>

      {/* Themed Font Size Dropdown */}
      <div className="relative">
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            setOpenSizeMenu(openSizeMenu === lang ? null : lang);
          }}
          className="flex items-center gap-1 px-2 py-1 rounded-lg border border-[#2C1810]/20 bg-white text-[#2C1810] text-[11px] font-semibold hover:bg-[#FAF4E6] hover:border-[#C9A84C] transition-colors"
          title="Ukuran Font"
        >
          <span>{activeSize[lang]}</span>
          <ChevronDown size={12} />
        </button>

        {openSizeMenu === lang && (
          <div className="absolute right-0 mt-1 w-20 bg-white border border-[#2C1810]/20 rounded-xl shadow-lg z-30 py-1 overflow-hidden">
            {FONT_SIZES.map((sz) => (
              <button
                key={sz}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFontSize(lang, sz);
                }}
                className={`w-full text-left px-3 py-1.5 text-[11px] font-medium transition-colors ${
                  activeSize[lang] === sz
                    ? 'bg-[#2C1810] text-[#F5D778]'
                    : 'text-[#2C1810] hover:bg-[#FAF4E6]'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const editorClasses = `w-full px-4 py-2.5 bg-white border-2 border-[#2C1810]/20 rounded-xl text-[#2C1810] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8941E]/50 empty:before:content-[attr(data-placeholder)] empty:before:text-neutral-400 empty:before:pointer-events-none ${
    type === 'textarea' ? 'min-h-[84px]' : 'min-h-[42px]'
  }`;

  return (
    <div className="mb-4 p-4 border border-neutral-200 bg-neutral-50/50 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <label className="block text-sm font-bold text-[#2C1810]">{label}</label>
        <button
          type="button"
          onClick={handleTranslate}
          disabled={isTranslating || !valueId}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          title="Auto-translate ID → EN"
        >
          {isTranslating
            ? <><Loader2 size={12} className="animate-spin" /> Translating...</>
            : <><Wand2 size={12} /> Auto Translate</>
          }
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Indonesian WYSIWYG Input */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              <Languages size={14} /> ID (Indonesia)
            </div>
            {renderToolbar('id')}
          </div>
          <div
            ref={idRef}
            contentEditable
            suppressContentEditableWarning
            data-placeholder={placeholderId}
            onInput={() => syncValue('id')}
            onBlur={() => syncValue('id')}
            className={editorClasses}
          />
        </div>

        {/* English WYSIWYG Input */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              <Languages size={14} /> EN (English)
            </div>
            {renderToolbar('en')}
          </div>
          <div
            ref={enRef}
            contentEditable
            suppressContentEditableWarning
            data-placeholder={placeholderEn}
            onInput={() => syncValue('en')}
            onBlur={() => syncValue('en')}
            className={editorClasses}
          />
        </div>
      </div>
    </div>
  );
}
