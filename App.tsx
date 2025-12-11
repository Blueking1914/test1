import React, { useState } from 'react';
import { UserRole, Member, WorkoutDay, Exercise } from './types';
import { OwnerView } from './OwnerView';
import { MemberView } from './MemberView';
import { MOCK_MEMBERS, WORKOUT_SCHEDULE } from './constants';
import { Dumbbell, LayoutDashboard, User } from 'lucide-react';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.OWNER);
  // Simulating a backend database with state
  const [members, setMembers] = useState<Member[]>(MOCK_MEMBERS);
  // For the member view, we'll pretend we are logged in as the first active member or just the first one
  const [currentMemberId, setCurrentMemberId] = useState<string>('1');
  
  // State for storing custom schedules per member. Key: memberId, Value: WorkoutDay[]
  const [customSchedules, setCustomSchedules] = useState<Record<string, WorkoutDay[]>>({});

  const currentMember = members.find(m => m.id === currentMemberId) || members[0];

  const handleCheckInToggle = (memberId: string, isPresent: boolean) => {
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          isPresent,
          lastCheckIn: isPresent ? new Date().toISOString() : m.lastCheckIn
        };
      }
      return m;
    }));
  };

  const handleUpdateSchedule = (memberId: string, dayNumber: number, newExercises: Exercise[]) => {
    setCustomSchedules(prev => {
      // Get current schedule or default
      const currentSchedule = prev[memberId] || WORKOUT_SCHEDULE;
      
      // Update the specific day
      const updatedSchedule = currentSchedule.map(day => {
        if (day.dayNumber === dayNumber) {
          return { ...day, exercises: newExercises };
        }
        return day;
      });

      return {
        ...prev,
        [memberId]: updatedSchedule
      };
    });
  };

  // Get effective schedule for current member
  const memberSchedule = customSchedules[currentMember.id] || WORKOUT_SCHEDULE;

  return (
    <div className="min-h-screen bg-gym-dark font-sans selection:bg-blue-500/30">
      
      {/* Navigation / Role Switcher */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gym-dark/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-2 rounded-lg">
                  <Dumbbell className="text-white h-6 w-6" />
                </div>
              </div>
              <div className="hidden md:block">
                <div className="ml-3 flex items-baseline">
                  <span className="text-white text-xl font-bold tracking-tight">Iron<span className="text-blue-400">Pulse</span></span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Role Toggle Switch */}
              <div className="bg-gray-800 p-1 rounded-lg flex items-center border border-gray-700">
                <button
                  onClick={() => setCurrentRole(UserRole.OWNER)}
                  className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    currentRole === UserRole.OWNER 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <LayoutDashboard size={16} className="mr-2" />
                  Owner
                </button>
                <button
                  onClick={() => setCurrentRole(UserRole.MEMBER)}
                  className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    currentRole === UserRole.MEMBER 
                      ? 'bg-emerald-600 text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <User size={16} className="mr-2" />
                  Member
                </button>
              </div>

              {/* Member Selector (Only for demo purposes to switch "Logged In" user) */}
              {currentRole === UserRole.MEMBER && (
                <select 
                  className="bg-gray-800 text-gray-300 text-xs rounded border border-gray-700 p-1 outline-none focus:border-blue-500 hidden sm:block"
                  value={currentMemberId}
                  onChange={(e) => setCurrentMemberId(e.target.value)}
                >
                  {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {currentRole === UserRole.OWNER ? (
          <OwnerView members={members} />
        ) : (
          <MemberView 
            member={currentMember} 
            schedule={memberSchedule}
            onCheckInToggle={(isPresent) => handleCheckInToggle(currentMember.id, isPresent)} 
            onUpdateSchedule={(dayNumber, exercises) => handleUpdateSchedule(currentMember.id, dayNumber, exercises)}
          />
        )}
      </main>

    </div>
  );
};

export default App;