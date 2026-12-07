import { allMethods, usePortalSession } from 'src/app/portal/PortalSession';

const SavedMethods = () => {
  const session = usePortalSession();
  const methods = allMethods(session.addedMethods);
  return (
    <div className="grid gap-3">
      {methods.map((method) => (
        <button
          key={method.key}
          type="button"
          onClick={() => session.setMethodKey(method.key)}
          className={`rounded-md border p-4 text-left ${session.methodKey === method.key ? 'border-[#007fab] bg-[#f7fcfe] shadow-[inset_0_0_0_1px_#007fab]' : 'border-[#cccccc] bg-white'}`}
        >
          <span className="block font-bold">{method.name}</span>
          <span className="block text-sm text-[#525252]">{method.detail}</span>
          <span className="block text-xs text-[#767676]">{method.meta}</span>
          <span className="mt-2 flex gap-2">
            {method.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-[#f2f5f7] px-2 py-0.5 text-xs">
                {tag}
              </span>
            ))}
          </span>
        </button>
      ))}
    </div>
  );
};

export default SavedMethods;
