import DocumentUpload from './Upload';
import { useState } from 'react';
import HomeDashboard from '../components/client/HomeDashboard';
import FilingHistory from '../components/client/FilingHistory';

function Dashboard() {
  const [bar, setBar] = useState("home")
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      <aside className="md:w-64 w-full  bg-blue-900 text-white p-5">
        <h1 className="text-2xl font-bold mb-10">Client Panel</h1>

        <ul className="space-y-5">
          <li>
            <p onClick={()=> setBar("home")} className="hover:text-yellow-300 hover:cursor-pointer border px-2 py-2 border-yellow-400 rounded-xl ">
              Dashboard Home
            </p>
          </li>

          <li>
            <p onClick={()=> setBar("upload")} className="hover:text-yellow-300 hover:cursor-pointer border px-2 py-2 border-yellow-400 rounded-xl ">
              Document Upload
            </p>
          </li>

          <li>
            <p onClick={()=> setBar("history")} className="hover:text-yellow-300 hover:cursor-pointer border px-2 py-2 border-yellow-400 rounded-xl ">
              Filing History
            </p>
          </li>
        </ul>
      </aside>

      <main className="md:flex-1 md:p-8">
        {bar == "upload" && <DocumentUpload />}
        {bar == "home" && <HomeDashboard setBar={setBar} />}
        {bar == "history" && <FilingHistory />}

        
      </main>
    </div>
  );
}

export default Dashboard