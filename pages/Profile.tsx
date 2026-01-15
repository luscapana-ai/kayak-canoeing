import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { UserProfile, EncyclopediaEntry } from '../types';
import { Trash2, Heart, Map as MapIcon, ShoppingBag, Calendar, ArrowRight, Tag, Edit2, Save, X, User, MapPin, Award } from 'lucide-react';

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(storageService.getProfile());
  const [isEditing, setIsEditing] = useState(false);
  
  // Tab State
  const [activeTab, setActiveTab] = useState<'favorites' | 'listings' | 'trips'>('favorites');
  
  // Accordion States
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);
  const [expandedTrip, setExpandedTrip] = useState<string | null>(null);

  // Form State
  const [editForm, setEditForm] = useState({
    name: '',
    bio: '',
    location: '',
    skillLevel: 'Beginner' as 'Beginner' | 'Intermediate' | 'Advanced'
  });

  useEffect(() => {
    const p = storageService.getProfile();
    setProfile(p);
    setEditForm({
      name: p.name,
      bio: p.bio,
      location: p.location,
      skillLevel: p.skillLevel
    });
  }, []);

  const handleSaveProfile = () => {
    const updated = storageService.updatePersonalDetails(editForm);
    setProfile(updated);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditForm({
      name: profile.name,
      bio: profile.bio,
      location: profile.location,
      skillLevel: profile.skillLevel
    });
    setIsEditing(false);
  };

  const handleRemoveFavorite = (entry: EncyclopediaEntry) => {
    storageService.toggleFavorite(entry);
    setProfile(storageService.getProfile());
  };

  const handleRemoveListing = (id: string) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      storageService.removeListing(id);
      setProfile(storageService.getProfile());
    }
  };

  const handleRemoveTrip = (id: string) => {
    if (window.confirm('Are you sure you want to remove this trip plan?')) {
      storageService.removeTrip(id);
      setProfile(storageService.getProfile());
    }
  };

  const getSkillColor = (level: string) => {
    switch (level) {
      case 'Advanced': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Intermediate': return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      default: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header / Cover Area */}
      <div className="bg-slate-900 h-48 relative overflow-hidden">
         <div className="absolute inset-0 opacity-20">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6 mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar Placeholder */}
            <div className="flex-shrink-0">
               <div className="h-32 w-32 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-1 shadow-lg">
                 <div className="h-full w-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <User size={64} className="text-slate-300" />
                 </div>
               </div>
            </div>

            {/* User Details */}
            <div className="flex-grow w-full">
              {isEditing ? (
                 <div className="space-y-4 max-w-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Display Name</label>
                            <input 
                              type="text" 
                              value={editForm.name} 
                              onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Location</label>
                            <input 
                              type="text" 
                              value={editForm.location} 
                              onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 outline-none"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Skill Level</label>
                        <select
                           value={editForm.skillLevel}
                           onChange={(e) => setEditForm({...editForm, skillLevel: e.target.value as any})}
                           className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 outline-none"
                        >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Bio</label>
                        <textarea 
                          rows={2}
                          value={editForm.bio} 
                          onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                          className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 outline-none"
                        />
                    </div>
                    <div className="flex gap-2 pt-2">
                        <button onClick={handleSaveProfile} className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 text-sm font-medium">
                            <Save size={16} /> Save Changes
                        </button>
                        <button onClick={handleCancelEdit} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 text-sm font-medium">
                            <X size={16} /> Cancel
                        </button>
                    </div>
                 </div>
              ) : (
                <>
                  <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">{profile.name}</h1>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mb-4">
                            <span className="flex items-center gap-1"><MapPin size={14} /> {profile.location}</span>
                            <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
                            <span className={`px-2 py-0.5 rounded-full border text-xs font-medium flex items-center gap-1 ${getSkillColor(profile.skillLevel)}`}>
                                <Award size={12} /> {profile.skillLevel}
                            </span>
                        </div>
                    </div>
                    <button 
                        onClick={() => setIsEditing(true)}
                        className="text-cyan-600 hover:text-cyan-800 p-2 rounded-full hover:bg-cyan-50 transition-colors"
                        title="Edit Profile"
                    >
                        <Edit2 size={20} />
                    </button>
                  </div>
                  <p className="text-slate-600 leading-relaxed max-w-2xl">{profile.bio}</p>
                </>
              )}
            </div>
            
            {/* Quick Stats */}
            <div className="flex md:flex-col gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
                <div className="text-center md:text-left">
                    <div className="text-2xl font-bold text-slate-900">{profile.favorites.length}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">Favorites</div>
                </div>
                <div className="text-center md:text-left">
                    <div className="text-2xl font-bold text-slate-900">{profile.myListings.length}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">Listings</div>
                </div>
                <div className="text-center md:text-left">
                    <div className="text-2xl font-bold text-slate-900">{profile.savedTrips.length}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">Trips</div>
                </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="mb-8 border-b border-slate-200">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('favorites')}
              className={`pb-4 px-1 font-medium text-sm transition-colors relative flex items-center gap-2 ${
                activeTab === 'favorites' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Heart size={18} /> Favorite Articles
              {activeTab === 'favorites' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-600 rounded-t-full"></span>}
            </button>
            <button
              onClick={() => setActiveTab('listings')}
              className={`pb-4 px-1 font-medium text-sm transition-colors relative flex items-center gap-2 ${
                activeTab === 'listings' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
               <ShoppingBag size={18} /> My Listings
               {activeTab === 'listings' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-600 rounded-t-full"></span>}
            </button>
            <button
              onClick={() => setActiveTab('trips')}
              className={`pb-4 px-1 font-medium text-sm transition-colors relative flex items-center gap-2 ${
                activeTab === 'trips' ? 'text-cyan-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <MapIcon size={18} /> Saved Trips
              {activeTab === 'trips' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-600 rounded-t-full"></span>}
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="animate-fade-in">
          
          {/* Favorites Tab */}
          {activeTab === 'favorites' && (
            <div className="space-y-4">
              {profile.favorites.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-lg border border-slate-200 border-dashed">
                  <div className="bg-slate-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Heart className="h-8 w-8 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900">No favorite articles yet</h3>
                  <p className="text-slate-500">Explore the Encyclopedia to find topics you love.</p>
                </div>
              ) : (
                profile.favorites.map((entry, idx) => (
                  <div key={idx} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden transition-all duration-200 hover:shadow-md">
                    <div 
                      className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50"
                      onClick={() => setExpandedEntry(expandedEntry === entry.title ? null : entry.title)}
                    >
                      <div>
                          <h3 className="text-lg font-semibold text-slate-900">{entry.title}</h3>
                          {entry.tags && entry.tags.length > 0 && (
                            <div className="flex gap-2 mt-1">
                                {entry.tags.slice(0, 3).map((t, i) => (
                                    <span key={i} className="text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{t}</span>
                                ))}
                            </div>
                          )}
                      </div>
                      <div className="flex items-center gap-4">
                         <span className="text-sm font-medium text-cyan-600 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                            {expandedEntry === entry.title ? 'Collapse' : 'Read Article'} 
                         </span>
                         <ArrowRight size={16} className={`text-slate-400 transition-transform ${expandedEntry === entry.title ? 'rotate-90' : ''}`} />
                         <div className="h-6 w-px bg-slate-200 mx-2"></div>
                         <button 
                            onClick={(e) => { e.stopPropagation(); handleRemoveFavorite(entry); }}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            title="Remove from favorites"
                         >
                            <Trash2 size={18} />
                         </button>
                      </div>
                    </div>
                    {expandedEntry === entry.title && (
                       <div className="px-8 pb-8 pt-4 border-t border-slate-100">
                          <div className="prose prose-slate max-w-none text-slate-700">
                            {entry.content?.split('\n').map((p, i) => p.trim() && <p key={i} className="mb-2">{p}</p>)}
                          </div>
                       </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* Listings Tab */}
          {activeTab === 'listings' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profile.myListings.length === 0 ? (
                    <div className="col-span-full text-center py-16 bg-white rounded-lg border border-slate-200 border-dashed">
                        <div className="bg-slate-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ShoppingBag className="h-8 w-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">No listings active</h3>
                        <p className="text-slate-500">Sell your old gear to the community in the Marketplace.</p>
                    </div>
                ) : (
                    profile.myListings.map((product) => (
                        <div key={product.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col group">
                            <div className="h-48 bg-slate-200 relative overflow-hidden">
                                <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <span className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-slate-900 shadow-sm">
                                    {product.category}
                                </span>
                            </div>
                            <div className="p-5 flex-grow">
                                <h3 className="font-semibold text-slate-900 text-lg truncate mb-1">{product.title}</h3>
                                <p className="text-slate-500 text-sm line-clamp-2 mb-3">{product.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-xl text-cyan-700">${product.price}</span>
                                    <span className={`text-xs px-2 py-1 rounded-full border ${product.condition === 'New' ? 'bg-cyan-50 border-cyan-100 text-cyan-700' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                                        {product.condition}
                                    </span>
                                </div>
                            </div>
                            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end">
                                <button 
                                    onClick={() => handleRemoveListing(product.id)}
                                    className="text-sm text-red-600 hover:text-red-800 font-medium flex items-center hover:underline"
                                >
                                    <Trash2 size={14} className="mr-1.5" /> Remove Listing
                                </button>
                            </div>
                        </div>
                    ))
                )}
             </div>
          )}

          {/* Trips Tab */}
          {activeTab === 'trips' && (
             <div className="space-y-6">
                {profile.savedTrips.length === 0 ? (
                    <div className="col-span-full text-center py-16 bg-white rounded-lg border border-slate-200 border-dashed">
                        <div className="bg-slate-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <MapIcon className="h-8 w-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">No trips planned</h3>
                        <p className="text-slate-500">Use the Trip Planner to generate your next adventure.</p>
                    </div>
                ) : (
                    profile.savedTrips.map((trip) => (
                        <div key={trip.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                            <div className="p-6">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">{trip.tripTitle}</h3>
                                        <p className="text-sm text-slate-500 mt-1">
                                            Created {new Date(trip.createdAt || '').toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="flex gap-3">
                                        <button 
                                            onClick={() => setExpandedTrip(expandedTrip === trip.id ? null : trip.id)}
                                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${expandedTrip === trip.id ? 'bg-slate-100 text-slate-700' : 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100'}`}
                                        >
                                            {expandedTrip === trip.id ? 'Close Details' : 'View Full Itinerary'}
                                        </button>
                                        <button 
                                            onClick={() => handleRemoveTrip(trip.id!)}
                                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                            title="Delete Trip"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-700 italic">
                                    "{trip.summary}"
                                </div>

                                {expandedTrip === trip.id && (
                                    <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
                                        <div className="lg:col-span-2 space-y-6">
                                            <h4 className="text-lg font-bold text-slate-900 flex items-center">
                                                <Calendar size={20} className="mr-2 text-cyan-600"/> Itinerary
                                            </h4>
                                            <div className="space-y-4">
                                                {trip.itinerary?.map((day) => (
                                                    <div key={day.day} className="flex gap-4">
                                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-sm">
                                                            {day.day}
                                                        </div>
                                                        <div className="flex-grow bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                                                            <h5 className="font-bold text-slate-900 mb-2">{day.title}</h5>
                                                            <ul className="space-y-1">
                                                                {day.activities?.map((act, i) => (
                                                                    <li key={i} className="text-sm text-slate-600 flex items-start">
                                                                        <span className="mr-2 text-cyan-400">•</span> {act}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                                                <ShoppingBag size={20} className="mr-2 text-emerald-600"/> Packing List
                                            </h4>
                                            <div className="bg-emerald-50/50 p-5 rounded-xl border border-emerald-100/50 space-y-5">
                                                {trip.packingList?.map((cat, i) => (
                                                    <div key={i}>
                                                        <h6 className="text-xs font-bold text-emerald-800 uppercase mb-2">{cat.category}</h6>
                                                        <ul className="text-sm text-slate-700 space-y-1">
                                                            {cat.items?.map((item, j) => (
                                                                <li key={j} className="flex items-center gap-2">
                                                                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-400"></div>
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;