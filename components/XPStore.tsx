import React, { useState } from 'react';
import { User, StoreItem } from '../types';
import { ShoppingBag, Lock, Check, Palette, User as UserIcon, Coins } from 'lucide-react';
import { Button } from './Button';

interface XPStoreProps {
   user: User;
   items: StoreItem[];
   onPurchase: (item: StoreItem) => void;
   onEquip: (item: StoreItem) => void;
}

export const XPStore: React.FC<XPStoreProps> = ({ user, items, onPurchase, onEquip }) => {
   const [filter, setFilter] = useState<'all' | 'theme' | 'avatar'>('all');

   const filteredItems = items.filter(item => filter === 'all' || item.type === filter);

   return (
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">

         {/* Header Banner */}
         <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white shadow-2xl">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
               <div>
                  <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                     <ShoppingBag className="text-primary" /> Rewards Shop
                  </h1>
                  <p className="text-slate-300">Use your points to unlock new themes and profile pictures.</p>
               </div>
               <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/10">
                  <Coins className="text-yellow-400" size={32} />
                  <div>
                     <div className="text-xs text-slate-300 uppercase tracking-wider font-bold">Your Balance</div>
                     <div className="text-3xl font-bold text-white">{user.points} <span className="text-lg text-yellow-400 font-bold uppercase">Points</span></div>
                  </div>
               </div>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
         </div>

         {/* Filter Tabs */}
         <div className="flex justify-center gap-2">
            {[
               { id: 'all', label: 'All Items', icon: ShoppingBag },
               { id: 'theme', label: 'App Themes', icon: Palette },
               { id: 'avatar', label: 'Avatars', icon: UserIcon },
            ].map(tab => (
               <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${filter === tab.id
                     ? 'bg-primary text-white shadow-lg shadow-primary/30'
                     : 'bg-white dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
                     }`}
               >
                  <tab.icon size={18} />
                  {tab.label}
               </button>
            ))}
         </div>

         {/* Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => {
               const isUnlocked = user.unlockedItems?.includes(item.id);
               const isEquipped = item.type === 'theme'
                  ? user.activeTheme === item.id
                  : user.avatar === item.value;
               const canAfford = user.points >= item.price;

               return (
                  <div key={item.id} className="glass-card p-6 rounded-3xl flex flex-col relative overflow-hidden group hover:scale-[1.02] transition-all duration-300">

                     <div className="h-32 mb-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center relative overflow-hidden border border-slate-100 dark:border-slate-700">
                        {item.type === 'theme' ? (
                           <div className="flex gap-4">
                              <div className="w-16 h-16 rounded-full shadow-lg" style={{ backgroundColor: item.previewColor }}></div>
                              {item.secondaryValue && <div className="w-16 h-16 rounded-full shadow-lg" style={{ backgroundColor: `rgb(${item.secondaryValue.split(' ').join(',')})` }}></div>}
                           </div>
                        ) : (
                           <img src={item.value} alt={item.name} className="w-24 h-24 rounded-full shadow-md object-cover" />
                        )}
                        {isEquipped && (
                           <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm uppercase">
                              <Check size={10} /> Selected
                           </div>
                        )}
                     </div>

                     <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{item.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 h-10">{item.description}</p>

                        <div className="flex items-center justify-between mt-auto">
                           <div className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                              {item.price === 0 ? (
                                 <span className="text-green-500 font-bold">FREE</span>
                              ) : (
                                 <>
                                    <Coins size={16} className="text-yellow-500" />
                                    {item.price} Points
                                 </>
                              )}
                           </div>

                           {isUnlocked ? (
                              <Button
                                 variant={isEquipped ? 'secondary' : 'primary'}
                                 className={`py-2 px-4 text-sm ${isEquipped ? 'opacity-50 cursor-default' : ''}`}
                                 onClick={() => !isEquipped && onEquip(item)}
                                 disabled={isEquipped}
                              >
                                 {isEquipped ? 'In Use' : 'Select'}
                              </Button>
                           ) : (
                              <Button
                                 variant="outline"
                                 className={`py-2 px-4 text-sm ${!canAfford ? 'opacity-50' : ''}`}
                                 onClick={() => onPurchase(item)}
                                 disabled={!canAfford}
                              >
                                 {canAfford ? 'Get it' : 'Locked'}
                                 {!canAfford && <Lock size={14} className="ml-1" />}
                              </Button>
                           )}
                        </div>
                     </div>
                  </div>
               );
            })}
         </div>
      </div>
   );
};
