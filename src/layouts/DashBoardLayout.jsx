import Sidebar from "../component/layout/Sidebar";
import Header from "../component/layout/Header";

function DashBoardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex min-h-screen flex-1 flex-col">
        <Header />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashBoardLayout;