
export default function Page() {
  const schedule = [
    { time: '7:00 AM', mon: '', tue: 'MATH 120 (LEC1)', wed: '', thu: 'CMSC 130 (LAB1A)', fri: 'MATH 120 (LEC1)', sat: '' },
    { time: '8:00 AM', mon: 'CMSC 130 (LEC1)', tue: 'MATH 120 (LEC1)', wed: '', thu: 'CMSC 130 (LAB1A)', fri: 'MATH 120 (LEC1)', sat: 'CMSC 125 (LEC1)' },
    { time: '9:00 AM', mon: 'CMSC 130 (LEC1)', tue: '', wed: '', thu: 'CMSC 130 (LAB1A)', fri: '', sat: 'CMSC 125 (LEC1)' },
    { time: '10:00 AM', mon: 'STAT 122 (LAB1A)', tue: 'CMSC 121 (LEC1)', wed: '', thu: 'STAT 122 (LEC1)', fri: 'CMSC 121 (LAB1B)', sat: 'CMSC 125 (LAB1A)' },
    { time: '11:00 AM', mon: 'STAT 122 (LAB1A)', tue: 'CMSC 121 (LEC1)', wed: '', thu: 'STAT 122 (LEC1)', fri: 'CMSC 121 (LAB1B)', sat: 'CMSC 125 (LAB1A)' },
    { time: '12:00 PM', mon: 'STAT 122 (LAB1A)', tue: '', wed: '', thu: '', fri: 'CMSC 121 (LAB1B)', sat: 'CMSC 125 (LAB1A)' },
    { time: '1:00 PM', mon: 'CMSC 171 (LEC1)', tue: '', wed: '', thu: '', fri: '', sat: '' },
    { time: '4:00 PM', mon: '', tue: 'ARTS 1 (TFI)', wed: '', thu: '', fri: 'ARTS 1 (TFI)', sat: '' },
  ];

  const days = ['Time', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <main className="max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Class Schedule
        </h1>
      </header>

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/40 p-1 backdrop-blur-2xl shadow-2xl">
        
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                {days.map((day) => (
                  <th key={day} className="p-4 text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {schedule.map((slot, index) => (
                <tr key={index} className="hover:bg-white/5 transition-colors group">
                  <td className="p-4 text-xs font-bold text-slate-500 group-hover:text-blue-400 transition-colors">
                    {slot.time}
                  </td>
                  <td className="p-4 text-sm text-slate-200">{slot.mon}</td>
                  <td className="p-4 text-sm text-slate-200">{slot.tue}</td>
                  <td className="p-4 text-sm text-slate-200">{slot.wed}</td>
                  <td className="p-4 text-sm text-slate-200">{slot.thu}</td>
                  <td className="p-4 text-sm text-slate-200">{slot.fri}</td>
                  <td className="p-4 text-sm text-slate-200">{slot.sat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}