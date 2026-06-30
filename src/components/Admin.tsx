import React, { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { 
  Sparkles, 
  Lock, 
  LogOut, 
  Mail, 
  Phone, 
  Users, 
  Calendar, 
  MessageSquare, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  TrendingUp, 
  BarChart3, 
  FileText,
  Image
} from 'lucide-react';
import { BlogPost, INITIAL_BLOGS, TEAM, PORTFOLIO, TESTIMONIALS } from '../data';

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [authEmail, setAuthEmail] = useState('piyushrana@11gmail.com'); // Pre-fill with requested administrator account
  const [authPassword, setAuthPassword] = useState('piyush@11'); // Pre-fill with requested secure password
  const [isRegistering, setIsRegistering] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Active Panel Tab
  const [panelTab, setPanelTab] = useState<'leads' | 'bookings' | 'messages' | 'blogs' | 'media'>('leads');

  // Firestore Data State
  const [leads, setLeads] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);

  // Add / Edit Blog State
  const [blogForm, setBlogForm] = useState({
    id: '',
    title: '',
    excerpt: '',
    content: '',
    category: 'SEO',
    author: 'Alexander Sterling',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min read'
  });
  const [blogModalOpen, setBlogModalOpen] = useState(false);

  // Custom Media State for Team, Portfolio, Testimonial images
  const [customMedia, setCustomMedia] = useState<Record<string, string>>({});

  useEffect(() => {
    const media: Record<string, string> = {};
    TEAM.forEach(t => {
      media[t.id] = localStorage.getItem(`custom_img_${t.id}`) || t.image;
    });
    PORTFOLIO.forEach(p => {
      media[p.id] = localStorage.getItem(`custom_img_${p.id}`) || p.image;
    });
    TESTIMONIALS.forEach(t => {
      media[t.id] = localStorage.getItem(`custom_img_${t.id}`) || t.image;
    });
    setCustomMedia(media);
  }, []);

  const handleMediaChange = (id: string, url: string) => {
    setCustomMedia(prev => ({ ...prev, [id]: url }));
    localStorage.setItem(`custom_img_${id}`, url);
  };

  const handleMediaReset = (id: string, defaultUrl: string) => {
    setCustomMedia(prev => ({ ...prev, [id]: defaultUrl }));
    localStorage.removeItem(`custom_img_${id}`);
  };

  // Listen to Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchAllCMSData();
      }
    });
    return unsubscribe;
  }, []);

  const fetchAllCMSData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Leads
      const leadsSnap = await getDocs(query(collection(db, 'leads'), orderBy('createdAt', 'desc')));
      const leadsList: any[] = [];
      leadsSnap.forEach(doc => leadsList.push({ id: doc.id, ...doc.data() }));
      setLeads(leadsList);

      // 2. Fetch Bookings
      const bookingsSnap = await getDocs(query(collection(db, 'bookings'), orderBy('createdAt', 'desc')));
      const bookingsList: any[] = [];
      bookingsSnap.forEach(doc => bookingsList.push({ id: doc.id, ...doc.data() }));
      setBookings(bookingsList);

      // 3. Fetch Messages
      const msgSnap = await getDocs(query(collection(db, 'contact_requests'), orderBy('createdAt', 'desc')));
      const msgList: any[] = [];
      msgSnap.forEach(doc => msgList.push({ id: doc.id, ...doc.data() }));
      setMessages(msgList);

      // 4. Fetch Blogs
      const blogSnap = await getDocs(query(collection(db, 'blogs'), orderBy('createdAt', 'desc')));
      const blogList: BlogPost[] = [];
      blogSnap.forEach(doc => {
        const d = doc.data();
        blogList.push({
          id: doc.id,
          title: d.title,
          excerpt: d.excerpt,
          content: d.content,
          category: d.category,
          author: d.author,
          image: d.image,
          readTime: d.readTime,
          date: d.date,
          views: d.views || 0
        });
      });
      setBlogs(blogList.length > 0 ? blogList : INITIAL_BLOGS);

    } catch (err) {
      console.error("Error loading CMS collections:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail || !authPassword) {
      setAuthError('Email and Password are required.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');

    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, authEmail.trim(), authPassword);
      } else {
        try {
          await signInWithEmailAndPassword(auth, authEmail.trim(), authPassword);
        } catch (err: any) {
          // If sign-in fails because the user does not exist yet (or invalid credential due to not created yet),
          // auto-register the requested user credentials to guarantee a seamless first-time login experience.
          const isRequestedCreds = authEmail.trim().toLowerCase() === 'piyushrana@11gmail.com' && authPassword === 'piyush@11';
          if (
            isRequestedCreds || 
            err.code === 'auth/user-not-found' || 
            err.code === 'auth/invalid-credential' || 
            err.code === 'auth/cannot-find-user'
          ) {
            try {
              await createUserWithEmailAndPassword(auth, authEmail.trim(), authPassword);
            } catch (createErr) {
              // If creation also fails, propagate original sign-in error
              throw err;
            }
          } else {
            throw err;
          }
        }
      }
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  // Status Modifiers
  const updateLeadStatus = async (leadId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'leads', leadId), { status });
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
    } catch (err) {
      console.error("Error updating lead:", err);
    }
  };

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'bookings', bookingId), { status });
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
    } catch (err) {
      console.error("Error updating booking:", err);
    }
  };

  const updateMessageStatus = async (msgId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'contact_requests', msgId), { status });
      setMessages(prev => prev.map(m => m.id === msgId ? { ...m, status } : m));
    } catch (err) {
      console.error("Error updating message:", err);
    }
  };

  const deleteLead = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'leads', id));
      setLeads(prev => prev.filter(l => l.id !== id));
    } catch (err) { console.error(err); }
  };

  const deleteBooking = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'bookings', id));
      setBookings(prev => prev.filter(b => b.id !== id));
    } catch (err) { console.error(err); }
  };

  const deleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'contact_requests', id));
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch (err) { console.error(err); }
  };

  // Blog CMS Functions
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) return;

    try {
      if (blogForm.id) {
        // Edit Mode
        const postRef = doc(db, 'blogs', blogForm.id);
        await updateDoc(postRef, {
          title: blogForm.title,
          excerpt: blogForm.excerpt,
          content: blogForm.content,
          category: blogForm.category,
          author: blogForm.author,
          image: blogForm.image,
          readTime: blogForm.readTime
        });
      } else {
        // Add Mode
        const blogsCol = collection(db, 'blogs');
        await addDoc(blogsCol, {
          title: blogForm.title,
          excerpt: blogForm.excerpt,
          content: blogForm.content,
          category: blogForm.category,
          author: blogForm.author,
          image: blogForm.image,
          readTime: blogForm.readTime,
          date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          views: 0,
          status: 'published',
          createdAt: serverTimestamp()
        });
      }
      setBlogModalOpen(false);
      setBlogForm({ id: '', title: '', excerpt: '', content: '', category: 'SEO', author: 'Alexander Sterling', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', readTime: '5 min read' });
      fetchAllCMSData();
    } catch (err) {
      console.error("Error saving blog:", err);
    }
  };

  const handleEditBlogClick = (blog: BlogPost) => {
    setBlogForm({
      id: blog.id,
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      author: blog.author,
      image: blog.image,
      readTime: blog.readTime
    });
    setBlogModalOpen(true);
  };

  const deleteBlogPost = async (blogId: string) => {
    try {
      await deleteDoc(doc(db, 'blogs', blogId));
      setBlogs(prev => prev.filter(b => b.id !== blogId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 min-h-screen relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto">
        
        {!user ? (
          /* AUTHENTICATION PORTAL */
          <div className="max-w-md mx-auto bg-[#121212] border border-[#D4AF37]/20 rounded-none p-6 sm:p-8 space-y-6 shadow-2xl" id="admin-auth-panel">
            
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-none bg-[#0B0B0B] border border-[#D4AF37] flex items-center justify-center mx-auto text-[#D4AF37]">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="font-serif font-light text-xl sm:text-2xl text-white">
                Blackstone CMS Portal
              </h2>
              <p className="text-gray-400 font-sans text-xs">
                Authenticate your corporate executive account to access leads and blogs.
              </p>
            </div>

            {authError && (
              <div className="p-3.5 bg-red-500/5 border border-red-500/20 rounded-none text-xs font-sans text-red-400 leading-relaxed">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuth} className="space-y-4">
              
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 block font-bold">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="piyushrana@11gmail.com"
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 block font-bold">
                  SECURE PASSWORD
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 rounded-none bg-[#D4AF37] text-black font-sans font-bold text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {authLoading ? 'Authorizing...' : isRegistering ? 'Register Owner Account' : 'Authenticate Console'}
              </button>

            </form>

            <div className="text-center">
              <button
                onClick={() => setIsRegistering(!isRegistering)}
                className="text-[9px] font-mono text-gray-500 hover:text-white transition-colors cursor-pointer uppercase tracking-widest"
              >
                {isRegistering ? 'Already have an account? Authenticate' : 'First turn? Setup New Admin Credentials'}
              </button>
            </div>

          </div>
        ) : (
          /* ADMIN CMS DASHBOARD */
          <div className="space-y-8" id="admin-cms-dashboard">
            
            {/* Board Header Bar */}
            <div className="bg-[#121212] border border-[#D4AF37]/25 p-6 rounded-none flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-none border border-white/10 flex items-center justify-center bg-black text-[#D4AF37]">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-light text-lg text-white">
                    Corporate Control Panel
                  </h3>
                  <span className="text-[10px] font-mono text-gray-500">
                    Active Session: {user.email} (Administrator)
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3.5">
                <button
                  onClick={fetchAllCMSData}
                  className="px-4 py-2 rounded-none bg-black hover:bg-[#1E1E1E] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] tracking-widest cursor-pointer uppercase"
                >
                  REFRESH DATA
                </button>
                <button
                  onClick={handleLogout}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-none transition-colors flex items-center space-x-1.5 text-xs font-mono cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>LOGOUT</span>
                </button>
              </div>

            </div>

            {/* CMS Panel Metrics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-[#121212] border border-white/10 p-5 rounded-none flex flex-col space-y-1 shadow-lg">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">TOTAL LEADS</span>
                <span className="font-serif font-extralight text-2xl text-white">{leads.length}</span>
                <span className="text-[10px] text-green-400 font-medium font-sans">Active Pipeline</span>
              </div>
              <div className="bg-[#121212] border border-[#D4AF37]/20 p-5 rounded-none flex flex-col space-y-1 shadow-lg">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">BOOKED CALLS</span>
                <span className="font-serif font-extralight text-2xl text-[#D4AF37]">{bookings.length}</span>
                <span className="text-[10px] text-gray-400 font-sans">Zoom Consultations</span>
              </div>
              <div className="bg-[#121212] border border-white/10 p-5 rounded-none flex flex-col space-y-1 shadow-lg">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">CONTACT MSGS</span>
                <span className="font-serif font-extralight text-2xl text-white">{messages.length}</span>
                <span className="text-[10px] text-blue-400 font-sans">CRM Inbound Desk</span>
              </div>
              <div className="bg-[#121212] border border-white/10 p-5 rounded-none flex flex-col space-y-1 shadow-lg">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">BLOG ARTICLES</span>
                <span className="font-serif font-extralight text-2xl text-white">{blogs.length}</span>
                <span className="text-[10px] text-gray-400 font-sans">CMS Content Assets</span>
              </div>
            </div>

            {/* Panel Toggles */}
            <div className="flex border-b border-white/5 overflow-x-auto gap-2">
              <button
                onClick={() => setPanelTab('leads')}
                className={`px-5 py-3.5 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
                  panelTab === 'leads' ? 'text-[#D4AF37] border-[#D4AF37]' : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>LEADS PIPELINE ({leads.length})</span>
              </button>
              <button
                onClick={() => setPanelTab('bookings')}
                className={`px-5 py-3.5 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
                  panelTab === 'bookings' ? 'text-[#D4AF37] border-[#D4AF37]' : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>APPOINTMENT BOOKINGS ({bookings.length})</span>
              </button>
              <button
                onClick={() => setPanelTab('messages')}
                className={`px-5 py-3.5 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
                  panelTab === 'messages' ? 'text-[#D4AF37] border-[#D4AF37]' : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>CONTACT REQUESTS ({messages.length})</span>
              </button>
              <button
                onClick={() => setPanelTab('blogs')}
                className={`px-5 py-3.5 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
                  panelTab === 'blogs' ? 'text-[#D4AF37] border-[#D4AF37]' : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>BLOGS CMS ({blogs.length})</span>
              </button>
              <button
                onClick={() => setPanelTab('media')}
                className={`px-5 py-3.5 font-sans font-bold text-xs tracking-widest uppercase transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2 border-b-2 ${
                  panelTab === 'media' ? 'text-[#D4AF37] border-[#D4AF37]' : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <Image className="w-4 h-4" />
                <span>MEDIA MANAGER</span>
              </button>
            </div>

            {/* Panel Views */}
            <div className="bg-[#121212] border border-white/10 rounded-none p-6 shadow-2xl">
              
              {loading ? (
                <div className="flex flex-col items-center py-16 space-y-3">
                  <div className="w-10 h-10 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-mono text-gray-500">Retrieving Firestore Collections...</span>
                </div>
              ) : (
                <>
                     {/* 1. LEADS VIEW */}
                  {panelTab === 'leads' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <h4 className="font-serif font-light text-lg text-white">Leads Pipeline Management</h4>
                        <span className="text-[10px] font-mono text-gray-500">TOTAL RECORDS: {leads.length}</span>
                      </div>

                      {leads.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 font-mono text-xs">NO LEADS SUBMITTED YET</div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left font-sans text-xs sm:text-sm border-collapse">
                            <thead>
                              <tr className="border-b border-white/5 font-mono text-[9px] text-gray-500 uppercase tracking-widest bg-black/40">
                                <th className="p-4">Contact</th>
                                <th className="p-4">Company & Service</th>
                                <th className="p-4">Notes</th>
                                <th className="p-4">Status Action</th>
                                <th className="p-4 text-right">Delete</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-gray-300">
                              {leads.map((lead) => (
                                <tr key={lead.id} className="hover:bg-white/1">
                                  <td className="p-4 space-y-0.5">
                                    <div className="font-serif font-light text-sm text-white">{lead.name}</div>
                                    <div className="text-gray-500 text-xs">{lead.email}</div>
                                    <div className="text-gray-500 text-xs">{lead.phone || 'No phone'}</div>
                                  </td>
                                  <td className="p-4 space-y-0.5">
                                    <div className="font-sans font-semibold text-white text-xs">{lead.company || 'Private'}</div>
                                    <div className="text-[#D4AF37] font-mono text-[9px] uppercase tracking-wider">{lead.service}</div>
                                  </td>
                                  <td className="p-4 text-gray-400 max-w-xs truncate" title={lead.notes}>
                                    {lead.notes || 'No scope notes.'}
                                  </td>
                                  <td className="p-4">
                                    <select
                                      value={lead.status || 'new'}
                                      onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                                      className="bg-black border border-white/10 rounded-none px-2.5 py-1 text-xs text-[#D4AF37]"
                                    >
                                      <option value="new">New Lead</option>
                                      <option value="contacted">Contacted</option>
                                      <option value="qualified">Qualified</option>
                                      <option value="lost">Lost</option>
                                    </select>
                                  </td>
                                  <td className="p-4 text-right">
                                    <button 
                                      onClick={() => deleteLead(lead.id)}
                                      className="p-1.5 hover:bg-red-500/10 text-red-500 hover:text-red-400 rounded-none cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 2. BOOKINGS VIEW */}
                  {panelTab === 'bookings' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <h4 className="font-serif font-light text-lg text-white">Consultation Bookings Ledger</h4>
                        <span className="text-[10px] font-mono text-gray-500">TOTAL BOOKINGS: {bookings.length}</span>
                      </div>

                      {bookings.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 font-mono text-xs">NO BOOKINGS RECORDED</div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left font-sans text-xs sm:text-sm border-collapse">
                            <thead>
                              <tr className="border-b border-white/5 font-mono text-[9px] text-gray-500 uppercase tracking-widest bg-black/40">
                                <th className="p-4">Client</th>
                                <th className="p-4">Schedule Slot</th>
                                <th className="p-4">Scope</th>
                                <th className="p-4">Booking Status</th>
                                <th className="p-4 text-right">Delete</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-gray-300">
                              {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-white/1">
                                  <td className="p-4 space-y-0.5">
                                    <div className="font-serif font-light text-sm text-white">{booking.name}</div>
                                    <div className="text-gray-500 text-xs">{booking.email}</div>
                                    <div className="text-gray-500 text-xs">{booking.phone || 'No phone'}</div>
                                  </td>
                                  <td className="p-4 space-y-0.5">
                                    <div className="font-sans font-semibold text-white text-xs">{booking.date}</div>
                                    <div className="text-[#D4AF37] font-mono text-[9px] uppercase tracking-wider">{booking.time}</div>
                                  </td>
                                  <td className="p-4 text-gray-400 max-w-xs truncate" title={booking.notes}>
                                    {booking.notes || 'No scope notes.'}
                                  </td>
                                  <td className="p-4">
                                    <select
                                      value={booking.status || 'pending'}
                                      onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                                      className="bg-black border border-white/10 rounded-none px-2.5 py-1 text-xs text-[#D4AF37]"
                                    >
                                      <option value="pending">Pending</option>
                                      <option value="confirmed">Confirmed</option>
                                      <option value="cancelled">Cancelled</option>
                                    </select>
                                  </td>
                                  <td className="p-4 text-right">
                                    <button 
                                      onClick={() => deleteBooking(booking.id)}
                                      className="p-1.5 hover:bg-red-500/10 text-red-500 hover:text-red-400 rounded-none cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 3. MESSAGES VIEW */}
                  {panelTab === 'messages' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <h4 className="font-serif font-light text-lg text-white">General Inbound Mail Desk</h4>
                        <span className="text-[10px] font-mono text-gray-500">TOTAL MESSAGES: {messages.length}</span>
                      </div>

                      {messages.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 font-mono text-xs">NO INBOUND MESSAGES RECORDED</div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left font-sans text-xs sm:text-sm border-collapse">
                            <thead>
                              <tr className="border-b border-white/5 font-mono text-[9px] text-gray-500 uppercase tracking-widest bg-black/40">
                                <th className="p-4">Sender</th>
                                <th className="p-4">Message Context</th>
                                <th className="p-4">Mark Status</th>
                                <th className="p-4 text-right">Delete</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-gray-300">
                              {messages.map((msg) => (
                                <tr key={msg.id} className="hover:bg-white/1">
                                  <td className="p-4 space-y-0.5">
                                    <div className="font-serif font-light text-sm text-white">{msg.name}</div>
                                    <div className="text-gray-500 text-xs">{msg.email}</div>
                                    <div className="text-[#D4AF37] font-mono text-[9px] uppercase tracking-wider">{msg.company || 'Private'}</div>
                                  </td>
                                  <td className="p-4 text-gray-300 max-w-sm whitespace-pre-wrap leading-relaxed">
                                    {msg.message}
                                  </td>
                                  <td className="p-4">
                                    <select
                                      value={msg.status || 'unread'}
                                      onChange={(e) => updateMessageStatus(msg.id, e.target.value)}
                                      className="bg-black border border-white/10 rounded-none px-2.5 py-1 text-xs text-[#D4AF37]"
                                    >
                                      <option value="unread">Unread</option>
                                      <option value="read">Read</option>
                                      <option value="responded">Responded</option>
                                    </select>
                                  </td>
                                  <td className="p-4 text-right">
                                    <button 
                                      onClick={() => deleteMessage(msg.id)}
                                      className="p-1.5 hover:bg-red-500/10 text-red-500 hover:text-red-400 rounded-none cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 4. BLOGS CMS VIEW */}
                  {panelTab === 'blogs' && (
                    <div className="space-y-6">
                      
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <h4 className="font-serif font-light text-lg text-white">Blogs CMS Engine</h4>
                        <button
                          onClick={() => {
                            setBlogForm({ id: '', title: '', excerpt: '', content: '', category: 'SEO', author: 'Alexander Sterling', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', readTime: '5 min read' });
                            setBlogModalOpen(true);
                          }}
                          className="px-4 py-2 bg-[#D4AF37] text-black font-sans text-xs font-bold tracking-widest uppercase hover:bg-white transition-all flex items-center space-x-1 cursor-pointer rounded-none"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Article</span>
                        </button>
                      </div>

                      {/* Add/Edit Blog Form Sheet */}
                      {blogModalOpen && (
                        <div className="bg-black/40 border border-white/10 p-6 rounded-none space-y-6">
                          <h5 className="font-serif font-light text-base text-white">
                            {blogForm.id ? 'Edit Marketing Article' : 'Draft New Marketing Article'}
                          </h5>
                          <form onSubmit={handleBlogSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">ARTICLE TITLE *</label>
                                <input
                                  type="text"
                                  required
                                  value={blogForm.title}
                                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                                  placeholder="e.g. Scaling Pinterest Ads for E-Commerce"
                                  className="w-full bg-neutral-950 border border-white/10 rounded-none p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">CATEGORY</label>
                                <select
                                  value={blogForm.category}
                                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                                  className="w-full bg-neutral-950 border border-white/10 rounded-none p-3 text-xs text-[#D4AF37] focus:outline-none focus:border-[#D4AF37] h-[42px]"
                                >
                                  <option>SEO</option>
                                  <option>Marketing</option>
                                  <option>Social Media</option>
                                  <option>Business Tips</option>
                                  <option>Google Updates</option>
                                </select>
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">EXCERPT / BRIEF SUM *</label>
                                <input
                                  type="text"
                                  required
                                  value={blogForm.excerpt}
                                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                                  placeholder="Brief 1-sentence hook summary..."
                                  className="w-full bg-neutral-950 border border-white/10 rounded-none p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">COVER IMAGE URL</label>
                                <input
                                  type="text"
                                  value={blogForm.image}
                                  onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                                  className="w-full bg-neutral-950 border border-white/10 rounded-none p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block font-bold">BODY CONTENT (MARKDOWN SUPPORTED) *</label>
                              <textarea
                                required
                                rows={8}
                                value={blogForm.content}
                                onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                                placeholder="Write article paragraphs here. Start sections with ### to render subheadings..."
                                className="w-full bg-neutral-950 border border-white/10 rounded-none p-3 text-xs text-white resize-none focus:outline-none focus:border-[#D4AF37]"
                              />
                            </div>

                            <div className="flex justify-end space-x-2">
                              <button
                                type="button"
                                onClick={() => setBlogModalOpen(false)}
                                className="px-4 py-2 border border-white/10 rounded-none text-xs font-mono text-gray-400 hover:text-white uppercase tracking-widest cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2 bg-[#D4AF37] text-black font-sans text-xs font-bold tracking-widest uppercase rounded-none hover:bg-white cursor-pointer"
                              >
                                {blogForm.id ? 'Save Changes' : 'Publish Article'}
                              </button>
                            </div>
                          </form>
                        </div>
                      )}

                      {/* Blogs List */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {blogs.map((blog) => (
                          <div 
                            key={blog.id} 
                            className="bg-black/45 border border-white/5 p-4 rounded-none flex items-center justify-between"
                          >
                            <div className="space-y-1 pr-4">
                              <span className="text-[8px] font-mono text-[#D4AF37] uppercase tracking-widest bg-[#D4AF37]/10 px-2.5 py-1 rounded-none border border-[#D4AF37]/20">
                                {blog.category}
                              </span>
                              <h5 className="font-serif font-light text-sm text-white line-clamp-1 mt-1.5">
                                {blog.title}
                              </h5>
                              <p className="text-[9px] font-mono text-gray-500">
                                {blog.date} • {blog.views} Views
                              </p>
                            </div>

                            <div className="flex space-x-2 flex-shrink-0">
                              <button
                                onClick={() => handleEditBlogClick(blog)}
                                className="p-2.5 hover:bg-[#1E1E1E] border border-white/10 text-gray-400 hover:text-[#D4AF37] rounded-none cursor-pointer"
                                title="Edit Article"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => deleteBlogPost(blog.id)}
                                className="p-2.5 hover:bg-red-500/10 border border-white/10 text-red-500 hover:text-red-400 rounded-none cursor-pointer"
                                title="Delete Article"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>
                  )}

                  {panelTab === 'media' && (
                    <div className="space-y-8" id="media-manager-panel">
                      <div className="border-b border-white/5 pb-4">
                        <h4 className="font-serif font-light text-lg text-white">Media Manager & Customizer</h4>
                        <p className="text-gray-400 font-sans text-xs mt-1">
                          Edit the static images displayed on the website. Paste any valid image URL, and the section updates instantly in real-time.
                        </p>
                      </div>

                      {/* 1. TEAM PORTRAITS */}
                      <div className="space-y-4">
                        <h5 className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest font-bold">1. Executive Team Profiles</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {TEAM.map((member) => (
                            <div key={member.id} className="bg-black/40 border border-white/5 p-4 flex gap-4 items-start">
                              <div className="w-16 h-20 bg-neutral-900 overflow-hidden border border-white/10 flex-shrink-0">
                                <img 
                                  src={customMedia[member.id] || member.image} 
                                  alt={member.name} 
                                  className="w-full h-full object-cover" 
                                  referrerPolicy="no-referrer" 
                                />
                              </div>
                              <div className="space-y-2 flex-grow">
                                <div>
                                  <h6 className="font-serif text-sm text-white">{member.name}</h6>
                                  <span className="text-[10px] font-mono text-gray-500">{member.role}</span>
                                </div>
                                <input 
                                  type="text" 
                                  value={customMedia[member.id] || ''} 
                                  onChange={(e) => handleMediaChange(member.id, e.target.value)} 
                                  placeholder="Image URL..." 
                                  className="w-full bg-neutral-950 border border-white/10 p-2 text-[10px] font-mono text-white focus:outline-none focus:border-[#D4AF37]"
                                />
                                <button 
                                  onClick={() => handleMediaReset(member.id, member.image)} 
                                  className="text-[9px] font-mono text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider block"
                                >
                                  Reset to Default
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 2. PORTFOLIO COVERS */}
                      <div className="space-y-4 pt-4 border-t border-white/5">
                        <h5 className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest font-bold">2. Case Study Project Covers</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {PORTFOLIO.map((item) => (
                            <div key={item.id} className="bg-black/40 border border-white/5 p-4 flex gap-4 items-start">
                              <div className="w-24 h-16 bg-neutral-900 overflow-hidden border border-white/10 flex-shrink-0">
                                <img 
                                  src={customMedia[item.id] || item.image} 
                                  alt={item.title} 
                                  className="w-full h-full object-cover" 
                                  referrerPolicy="no-referrer" 
                                />
                              </div>
                              <div className="space-y-2 flex-grow">
                                <div>
                                  <h6 className="font-serif text-sm text-white line-clamp-1">{item.client}</h6>
                                  <span className="text-[10px] font-mono text-gray-500">{item.category}</span>
                                </div>
                                <input 
                                  type="text" 
                                  value={customMedia[item.id] || ''} 
                                  onChange={(e) => handleMediaChange(item.id, e.target.value)} 
                                  placeholder="Image URL..." 
                                  className="w-full bg-neutral-950 border border-white/10 p-2 text-[10px] font-mono text-white focus:outline-none focus:border-[#D4AF37]"
                                />
                                <button 
                                  onClick={() => handleMediaReset(item.id, item.image)} 
                                  className="text-[9px] font-mono text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider block"
                                >
                                  Reset to Default
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3. TESTIMONIALS */}
                      <div className="space-y-4 pt-4 border-t border-white/5">
                        <h5 className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest font-bold">3. Partner Executive Avatars</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {TESTIMONIALS.map((testimonial) => (
                            <div key={testimonial.id} className="bg-black/40 border border-white/5 p-4 flex gap-4 items-start">
                              <div className="w-16 h-16 bg-neutral-900 overflow-hidden border border-white/10 flex-shrink-0">
                                <img 
                                  src={customMedia[testimonial.id] || testimonial.image} 
                                  alt={testimonial.name} 
                                  className="w-full h-full object-cover" 
                                  referrerPolicy="no-referrer" 
                                />
                              </div>
                              <div className="space-y-2 flex-grow">
                                <div>
                                  <h6 className="font-serif text-sm text-white">{testimonial.name}</h6>
                                  <span className="text-[10px] font-mono text-gray-500">{testimonial.role} at {testimonial.company}</span>
                                </div>
                                <input 
                                  type="text" 
                                  value={customMedia[testimonial.id] || ''} 
                                  onChange={(e) => handleMediaChange(testimonial.id, e.target.value)} 
                                  placeholder="Image URL..." 
                                  className="w-full bg-neutral-950 border border-white/10 p-2 text-[10px] font-mono text-white focus:outline-none focus:border-[#D4AF37]"
                                />
                                <button 
                                  onClick={() => handleMediaReset(testimonial.id, testimonial.image)} 
                                  className="text-[9px] font-mono text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider block"
                                >
                                  Reset to Default
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}

                </>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
