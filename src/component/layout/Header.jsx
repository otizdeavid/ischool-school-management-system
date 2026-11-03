
function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h2 className="font-semibold">
          School Dashboard
        </h2>
      </div>

      <div>
        <button className="rounded-lg bg-slate-100 px-4 py-2">
          Administrator
        </button>
      </div>
    </header>
  );
}

export default Header;