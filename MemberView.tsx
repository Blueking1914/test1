import React, { useState } from 'react';
import { Flame, Calendar, Dumbbell, ChevronRight, Check, Settings, X, Plus, Minus } from 'lucide-react';
import { Member, WorkoutDay, Exercise } from './types';
import { EXERCISE_POOLS } from './constants';

interface MemberViewProps {
  member: Member;
  schedule: WorkoutDay[];
  onCheckInToggle: (isPresent: boolean) => void;
  onUpdateSchedule: (dayNumber: number, exercises: Exercise[]) => void;
}

export const MemberView: React.FC<MemberViewProps> = ({ member, schedule, onCheckInToggle, onUpdateSchedule }) => {
  const [activeTab, setActiveTab] = useState<'today' | 'schedule'>('today');
  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
  
  const todayWorkoutIndex = member.currentWorkoutDayIndex % schedule.length;
  const nextWorkoutIndex = (member.currentWorkoutDayIndex + 1) % schedule.length;
  
  const todayWorkout = schedule[todayWorkoutIndex];
  const nextWorkout = schedule[nextWorkoutIndex];

  // Temporary state for the modal
  const [tempNextExercises, setTempNextExercises] = useState<Exercise[]>([]);

  const openCustomizeModal = () => {
    setTempNextExercises([...nextWorkout.exercises]);
    setIsCustomizeModalOpen(true);
  };

  const handleSaveCustomization = () => {
    onUpdateSchedule(nextWorkout.dayNumber, tempNextExercises);
    setIsCustomizeModalOpen(false);
  };

  const toggleExerciseInTemp = (exercise: Exercise) => {
    const exists = tempNextExercises.find(e => e.name === exercise.name);
    if (exists) {
      setTempNextExercises(prev => prev.filter(e => e.name !== exercise.name));
    } else {
      if (tempNextExercises.length >= 6) {
        // Optional: Add toast notification "Max 6 exercises"
        return;
      }
      setTempNextExercises(prev => [...prev, exercise]);
    }
  };

  const availableExercises = EXERCISE_POOLS[nextWorkout.dayNumber] || [];

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8 pb-24">
      {/* Header Profile Section */}
      <div className="bg-gym-card rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 border border-gray-700 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative">
          <img 
            src={member.photoUrl} 
            alt={member.name} 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-gray-800 shadow-xl object-cover"
          />
          <div className="absolute bottom-0 right-0 bg-gray-900 rounded-full p-1">
             <div className={`w-6 h-6 rounded-full border-2 border-gray-900 ${member.isPresent ? 'bg-emerald-500 animate-pulse' : 'bg-gray-500'}`}></div>
          </div>
        </div>

        <div className="text-center md:text-left flex-1 relative z-10">
          <h1 className="text-3xl font-bold text-white mb-1">Hi, {member.name.split(' ')[0]}!</h1>
          <p className="text-gray-400 mb-4">Ready to crush today's workout?</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
             <button 
              onClick={() => onCheckInToggle(!member.isPresent)}
              className={`px-6 py-2 rounded-full font-semibold transition-all shadow-lg ${
                member.isPresent 
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/50' 
                  : 'bg-emerald-500 hover:bg-emerald-400 text-white'
              }`}
            >
              {member.isPresent ? 'Check Out' : 'Check In to Gym'}
            </button>
            <div className="px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-sm flex items-center text-orange-400">
               <Flame size={16} className="mr-1.5" fill="currentColor" />
               <span className="font-bold mr-1">{member.streak}</span> Day Streak
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-700 pb-2">
        <button 
          onClick={() => setActiveTab('today')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'today' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-white'}`}
        >
          Today's Workout
        </button>
        <button 
          onClick={() => setActiveTab('schedule')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'schedule' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-white'}`}
        >
          Full Schedule
        </button>
      </div>

      {activeTab === 'today' ? (
        <div className="space-y-6 animate-fade-in-up">
          {/* Today's Focus Card */}
          <div className={`rounded-2xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl ${todayWorkout.color}`}>
             <div className="relative z-10">
               <div className="flex justify-between items-start mb-4">
                 <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                   Day {todayWorkout.dayNumber}
                 </span>
                 <Dumbbell className="text-white/80" size={32} />
               </div>
               <h2 className="text-3xl md:text-4xl font-bold mb-2">{todayWorkout.focus}</h2>
               <p className="text-white/80 max-w-md">Focus on form and controlled movements. You've got this!</p>
             </div>
             {/* Abstract BG shapes */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
          </div>

          {/* Exercise List */}
          <div className="bg-gym-card border border-gray-700 rounded-2xl overflow-hidden">
             <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-800/50">
               <h3 className="font-semibold text-white flex items-center">
                 <Check className="mr-2 text-emerald-500" size={20} />
                 Workout Plan
               </h3>
               <span className="text-xs text-gray-500">{todayWorkout.exercises.length} Exercises</span>
             </div>
             
             <div className="divide-y divide-gray-700">
               {todayWorkout.exercises.map((ex, idx) => (
                 <div key={idx} className="p-4 flex items-center hover:bg-gray-800/50 transition-colors group">
                   <div className="h-10 w-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 font-bold mr-4 border border-gray-700 group-hover:border-blue-500/50 group-hover:text-blue-400 transition-colors">
                     {idx + 1}
                   </div>
                   <div className="flex-1">
                     <h4 className="text-white font-medium">{ex.name}</h4>
                     <p className="text-sm text-gray-400">
                       <span className="text-blue-400 font-mono">{ex.sets}</span> sets × <span className="text-emerald-400 font-mono">{ex.reps}</span> reps
                     </p>
                   </div>
                   <button className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-600 hover:bg-emerald-500 hover:border-emerald-500 hover:text-white transition-all">
                     <Check size={16} />
                   </button>
                 </div>
               ))}
             </div>
          </div>

          {/* Up Next Teaser with Customization */}
          <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800">
             <div className="flex items-center justify-between mb-3">
               <div className="flex items-center text-gray-400">
                  <Calendar size={18} className="mr-2" />
                  <span className="text-xs uppercase tracking-wide">Tomorrow</span>
               </div>
               <button 
                onClick={openCustomizeModal}
                className="text-xs flex items-center bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full hover:bg-blue-500/20 transition-colors"
               >
                 <Settings size={12} className="mr-1" />
                 Customize
               </button>
             </div>
             
             <div className="flex items-center justify-between group cursor-pointer" onClick={openCustomizeModal}>
                <div>
                   <p className="text-white font-medium text-lg">{nextWorkout.focus}</p>
                   <p className="text-sm text-gray-500">{nextWorkout.exercises.length} exercises scheduled</p>
                </div>
                <ChevronRight className="text-gray-600 group-hover:text-white transition-colors" />
             </div>
          </div>
        </div>
      ) : (
        /* Full Schedule View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
          {schedule.map((day) => (
            <div key={day.dayNumber} className={`rounded-xl p-5 border border-gray-700 bg-gym-card relative overflow-hidden group hover:border-gray-500 transition-all ${member.currentWorkoutDayIndex === day.dayNumber - 1 ? 'ring-2 ring-blue-500' : ''}`}>
              <div className="flex justify-between items-start mb-3">
                <span className={`text-xs font-bold px-2 py-1 rounded ${member.currentWorkoutDayIndex === day.dayNumber - 1 ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'}`}>
                  Day {day.dayNumber}
                </span>
                {member.currentWorkoutDayIndex > day.dayNumber - 1 && <Check className="text-emerald-500" size={18} />}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{day.focus}</h3>
              <p className="text-sm text-gray-400 mb-3">{day.exercises.length} exercises</p>
              
              <div className="space-y-1">
                {day.exercises.slice(0, 2).map((ex, i) => (
                  <p key={i} className="text-xs text-gray-500 flex items-center">
                    <span className="w-1 h-1 bg-gray-500 rounded-full mr-2"></span>
                    {ex.name}
                  </p>
                ))}
                {day.exercises.length > 2 && (
                  <p className="text-xs text-blue-400 italic">+ {day.exercises.length - 2} more</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Customization Modal */}
      {isCustomizeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-gym-card border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-700 flex justify-between items-center bg-gray-800/50 rounded-t-2xl">
              <div>
                <h2 className="text-xl font-bold text-white">Customize Day {nextWorkout.dayNumber}</h2>
                <p className="text-sm text-blue-400">{nextWorkout.focus}</p>
              </div>
              <button onClick={() => setIsCustomizeModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Selected Section */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Your Routine ({tempNextExercises.length}/6)</h3>
                  {tempNextExercises.length < 4 && <span className="text-xs text-amber-500">Pick at least 4</span>}
                </div>
                <div className="space-y-2">
                  {tempNextExercises.length === 0 ? (
                    <p className="text-gray-500 text-sm italic py-4 text-center border border-gray-700 border-dashed rounded-lg">No exercises selected</p>
                  ) : (
                    tempNextExercises.map((ex, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-800/80 rounded-lg border border-gray-700">
                        <div className="flex-1">
                          <p className="text-white font-medium">{ex.name}</p>
                          <p className="text-xs text-gray-500">{ex.sets} sets x {ex.reps} reps</p>
                        </div>
                        <button 
                          onClick={() => toggleExerciseInTemp(ex)}
                          className="p-1.5 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="border-t border-gray-700"></div>

              {/* Available Pool Section */}
              <div>
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Available Exercises</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availableExercises
                    .filter(ex => !tempNextExercises.some(selected => selected.name === ex.name))
                    .map((ex, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => toggleExerciseInTemp(ex)}
                      disabled={tempNextExercises.length >= 6}
                      className="flex items-center justify-between p-3 bg-gray-800 rounded-lg border border-gray-700 hover:border-gray-500 transition-all text-left group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="flex-1">
                        <p className="text-gray-300 font-medium text-sm group-hover:text-white">{ex.name}</p>
                        <p className="text-xs text-gray-600">{ex.sets} x {ex.reps}</p>
                      </div>
                      <div className="p-1 bg-gray-700 rounded-md text-gray-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <Plus size={14} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-700 bg-gray-800/50 rounded-b-2xl flex justify-end gap-3">
              <button 
                onClick={() => setIsCustomizeModalOpen(false)}
                className="px-4 py-2 text-gray-400 hover:text-white font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveCustomization}
                disabled={tempNextExercises.length < 1}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-lg font-medium transition-colors shadow-lg"
              >
                Save Workout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};