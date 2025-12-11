import React from 'react';
import { Users, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { Member } from './types';

interface OwnerViewProps {
  members: Member[];
}

export const OwnerView: React.FC<OwnerViewProps> = ({ members }) => {
  const presentMembers = members.filter(m => m.isPresent);
  const overdueMembers = members.filter(m => {
    const due = new Date(m.paymentDueDate);
    return due < new Date();
  });

  const getDaysUntilDue = (dateStr: string) => {
    const diff = new Date(dateStr).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fade-in">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gym-card p-6 rounded-2xl border border-gray-700 shadow-xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Users size={80} />
          </div>
          <div className="relative z-10">
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Current Occupancy</h3>
            <p className="text-5xl font-bold text-white mt-2">{presentMembers.length}</p>
            <p className="text-emerald-400 text-sm mt-2 flex items-center">
              <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
              Live Count
            </p>
          </div>
        </div>

        <div className="bg-gym-card p-6 rounded-2xl border border-gray-700 shadow-xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <AlertCircle size={80} className="text-gym-danger" />
          </div>
          <div className="relative z-10">
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Payment Alerts</h3>
            <p className="text-5xl font-bold text-white mt-2">{overdueMembers.length}</p>
            <p className="text-rose-400 text-sm mt-2">
              Overdue Accounts
            </p>
          </div>
        </div>

        <div className="bg-gym-card p-6 rounded-2xl border border-gray-700 shadow-xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <CheckCircle size={80} className="text-blue-400" />
          </div>
          <div className="relative z-10">
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Members</h3>
            <p className="text-5xl font-bold text-white mt-2">{members.length}</p>
            <p className="text-blue-400 text-sm mt-2">
              Registered
            </p>
          </div>
        </div>
      </div>

      {/* Main Content: People Currently Present */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <span className="bg-emerald-500/10 text-emerald-500 p-2 rounded-lg mr-3">
              <Users size={24} />
            </span>
            Live Floor View
          </h2>
          <span className="text-gray-400 text-sm">Updated just now</span>
        </div>

        {presentMembers.length === 0 ? (
          <div className="bg-gym-card rounded-2xl p-12 text-center border border-gray-700 border-dashed">
            <p className="text-gray-400 text-lg">The gym is currently empty.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {presentMembers.map((member) => {
              const daysLeft = getDaysUntilDue(member.paymentDueDate);
              const isOverdue = daysLeft < 0;
              const isWarning = daysLeft >= 0 && daysLeft <= 3;

              return (
                <div key={member.id} className="bg-gym-card rounded-xl overflow-hidden border border-gray-700 hover:border-gray-500 transition-colors shadow-lg flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={member.photoUrl} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                    />
                    <div className="absolute top-2 right-2">
                         <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isOverdue ? 'bg-red-500/90 text-white' : 'bg-emerald-500/90 text-white'}`}>
                          {isOverdue ? 'Overdue' : 'Active'}
                        </span>
                    </div>
                  </div>
                  
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-lg text-white mb-1">{member.name}</h3>
                    
                    <div className="mt-auto space-y-3">
                      <div className="flex items-center text-sm text-gray-400">
                        <Clock size={16} className="mr-2" />
                        <span>Checked in: {new Date(member.lastCheckIn || '').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      
                      <div className={`rounded-lg p-3 text-sm flex items-start ${
                        isOverdue ? 'bg-red-500/10 text-red-400' : 
                        isWarning ? 'bg-yellow-500/10 text-yellow-400' : 
                        'bg-gray-700/50 text-gray-300'
                      }`}>
                        <AlertCircle size={16} className="mr-2 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold">Payment Due</p>
                          <p>{new Date(member.paymentDueDate).toLocaleDateString()}</p>
                          <p className="text-xs mt-1 opacity-80">
                            {isOverdue ? `${Math.abs(daysLeft)} days overdue` : `${daysLeft} days remaining`}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};