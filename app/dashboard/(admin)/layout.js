import Sidebar from "../../../components/ui/Sidebar";

export default function AdminLayout({children}){
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-10">{children}</main>
    </div>
  );
}