
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  Truck, 
  ShieldCheck, 
  Star, 
  Play, 
  ArrowRight, 
  ShoppingBag, 
  Flame, 
  ThumbsUp,
  Phone,
  ArrowDown
} from 'lucide-react';

// Components
const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-stone-200 py-3 shadow-sm">
    <div className="container mx-auto px-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="bg-red-700 text-white p-1 rounded font-bold">কে.সি</div>
        <span className="text-xl font-bold text-red-800 tracking-tight">কিশোরগঞ্জ চ্যাপা</span>
      </div>
      <a href="#order" className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-red-700 transition-colors flex items-center gap-1">
        <ShoppingBag size={16} /> অর্ডার করুন
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-24 pb-12 lg:pt-32 lg:pb-20 bg-stone-50 overflow-hidden">
    <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-6 text-center lg:text-left">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full font-semibold text-sm mb-2">
          <Flame size={16} /> কিশোরগঞ্জের বিখ্যাত ঐতিহ্য
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
          রাজকীয় স্বাদে কিশোরগঞ্জের <span className="text-red-700 underline decoration-orange-400">অরিজিনাল দেশি পুটির চ্যাপা</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0">
          ১০০% লবণমুক্ত, তিতাহীন এবং সরাসরি কিশোরগঞ্জ থেকে সংগৃহীত। বিদেশে রপ্তানিকৃত গ্রেড-A কোয়ালিটির আসল স্বাদ এবার আপনার পাতে!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
          <a href="#order" className="shimmer text-white text-xl font-bold px-10 py-5 rounded-xl shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
            অর্ডার করতে এখানে ক্লিক করুন <ArrowRight size={24} />
          </a>
        </div>
        <div className="flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500 font-medium pt-2">
          <span className="flex items-center gap-1"><CheckCircle size={16} className="text-green-600" /> ১ টাকাও অগ্রিম লাগবে না</span>
          <span className="flex items-center gap-1"><CheckCircle size={16} className="text-green-600" /> সারা দেশে ডেলিভারি</span>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-0 bg-orange-200 rounded-full blur-3xl opacity-30 scale-110"></div>
        <img 
          src="https://picsum.photos/seed/dryfish/800/600" 
          alt="Original Kishoreganj Chepa" 
          className="relative z-10 rounded-2xl shadow-2xl border-8 border-white object-cover w-full h-[300px] md:h-[450px]"
        />
        <div className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 border border-stone-100 animate-bounce">
          <div className="bg-red-100 p-3 rounded-full text-red-600">
            <Star size={24} fill="currentColor" />
          </div>
          <div>
            <p className="text-sm font-bold leading-none">Export Quality</p>
            <p className="text-xs text-slate-500">Grade-A Product</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PainPoints = () => (
  <section className="py-16 bg-red-50">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">অনলাইনে চ্যাপা কিনতে কি আপনি ভয় পাচ্ছেন?</h2>
        <p className="text-lg text-slate-600">অধিকাংশ মানুষ অনলাইনে চ্যাপা কিনে প্রতারিত হন, কারণ—</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <XCircle size={32} />, title: "অতিরিক্ত লবণ ও তিতা স্বাদ", desc: "বাজারের সাধারণ চ্যাপায় প্রচুর লবণ থাকে যা স্বাদ নষ্ট করে দেয়।" },
          { icon: <XCircle size={32} />, title: "ছবিতে একরকম, হাতে অন্যরকম", desc: "বিজ্ঞাপনে বড় মাছ দেখালেও ডেলিভারিতে পান অতি ক্ষুদ্র সাইজ।" },
          { icon: <XCircle size={32} />, title: "দুর্গন্ধ ও ময়লা যুক্ত", desc: "পরিষ্কার পরিচ্ছন্ন ভাবে তৈরি না করায় খেতে অরুচি লাগে।" },
          { icon: <XCircle size={32} />, title: "অতিরিক্ত শুকনো ও কালো", desc: "প্রিজারভেটিভ আর রঙের কারনে মাছের প্রাকৃতিক ঘ্রাণ হারিয়ে যায়।" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-red-100 flex flex-col items-center text-center">
            <div className="text-red-500 mb-4">{item.icon}</div>
            <h3 className="text-lg font-bold mb-2">{item.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Solution = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <img 
            src="https://picsum.photos/seed/chepa_solution/800/800" 
            alt="Chepa Dry Fish Quality" 
            className="rounded-3xl shadow-xl border border-stone-100"
          />
        </div>
        <div className="lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">কিন্তু সমাধান একটাই — <br/><span className="text-red-700">কিশোরগঞ্জের আসল পুটি চ্যাপা</span></h2>
            <p className="text-lg text-slate-600 italic">“একবার খেলেই পার্থক্য বুঝবেন” — এটাই আমাদের গ্যারান্টি।</p>
          </div>
          <div className="grid gap-4">
            {[
              "১০০% লবণ ছাড়া ও তিতা মুক্ত প্রসেসিং",
              "হাওরের অরিজিনাল দেশি পুটি মাছ",
              "পেট কাটা ও নাড়িভুঁড়ি সম্পূর্ণ পরিষ্কার করা",
              "কোনো কেমিক্যাল, রঙ বা প্রিজারভেটিভ নেই",
              "মাছগুলো নরম, মোলায়েম ও ভেজা ভেজা",
              "সরাসরি কিশোরগঞ্জ থেকে হোম ডেলিভারি"
            ].map((point, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-green-50 p-4 rounded-xl border border-green-100">
                <div className="bg-green-500 text-white rounded-full p-1 mt-0.5">
                  <CheckCircle size={16} />
                </div>
                <span className="font-semibold text-slate-800">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const VideoSection = () => (
  <section className="py-20 gradient-bg text-white">
    <div className="container mx-auto px-4 text-center max-w-4xl">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">ভিডিও দেখুন – কেন আমাদের চ্যাপা আলাদা</h2>
      <p className="text-stone-300 mb-10">বিশ্বাস অর্জনই আমাদের মূল লক্ষ্য। সরাসরি ভিডিওতে দেখে নিন আমাদের কোয়ালিটি।</p>
      
      <div className="relative group cursor-pointer aspect-video bg-black/40 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl">
        <img 
          src="https://picsum.photos/seed/videothumb/1200/800" 
          alt="Video Thumbnail" 
          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-red-600 p-6 rounded-full shadow-2xl animate-pulse group-hover:scale-110 transition-transform">
            <Play size={40} fill="currentColor" />
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-6">
        <h3 className="text-2xl font-bold">ভিডিও দেখে নিশ্চিন্তে অর্ডার করুন</h3>
        <a href="#order" className="bg-orange-500 hover:bg-orange-400 text-white px-12 py-5 rounded-2xl text-2xl font-bold shadow-xl transition-all transform hover:-translate-y-1">
          এখনই অর্ডার করুন
        </a>
      </div>
    </div>
  </section>
);

const TrustSection = () => (
  <section className="py-20 bg-stone-50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">কেন আমাদের উপর ভরসা করবেন?</h2>
        <div className="w-24 h-1 bg-red-700 mx-auto rounded-full"></div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { icon: <ShieldCheck size={40} />, title: "বিদেশে রপ্তানিকৃত কোয়ালিটি", desc: "আমাদের চ্যাপা মধ্যপ্রাচ্য সহ বেশ কিছু দেশে নিয়মিত রপ্তানি হয়।" },
          { icon: <ThumbsUp size={40} />, title: "শত শত সন্তুষ্ট কাস্টমার", desc: "সারা বাংলাদেশ থেকে আমাদের কাস্টমাররা নিয়মিত ফিডব্যাক দিচ্ছেন।" },
          { icon: <Truck size={40} />, title: "রিটার্ন সুবিধা", desc: "ছবি বা ভিডিওর সাথে মিল না পেলে সাথে সাথে রিটার্ন করতে পারবেন।" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-md border border-stone-200 text-center hover:shadow-xl transition-shadow">
            <div className="text-orange-600 mb-6 flex justify-center">{item.icon}</div>
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const RiskReversal = () => (
  <section className="py-16 bg-white overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 text-white relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-2/3 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">ডেলিভারি নিয়ে কোনো চিন্তা নেই!</h2>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-lg">
                <div className="bg-green-500 p-1 rounded-full"><CheckCircle size={18} /></div>
                <span>সারা বাংলাদেশে হোম ডেলিভারি সুবিধা।</span>
              </li>
              <li className="flex items-center gap-3 text-lg">
                <div className="bg-green-500 p-1 rounded-full"><CheckCircle size={18} /></div>
                <span>ডেলিভারি চার্জ মাত্র ১০০ টাকা।</span>
              </li>
              <li className="flex items-center gap-3 text-lg font-bold text-orange-400">
                <div className="bg-orange-500 p-1 rounded-full text-white"><CheckCircle size={18} /></div>
                <span>অর্ডার করতে অগ্রিম ১ টাকাও লাগবে না।</span>
              </li>
            </ul>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
              <p className="text-sm italic">"ডেলিভারির সময় প্যাকেট খুলে মাছ ভালো করে দেখে নিন। যদি ভিডিও বা ছবির সাথে মিল না পান, তবে কোনো টাকা ছাড়াই রিটার্ন করতে পারবেন।"</p>
            </div>
          </div>
          <div className="md:w-1/3 flex flex-col items-center justify-center p-8 bg-white text-slate-900 rounded-3xl shadow-2xl rotate-3">
             <div className="text-red-600 mb-2"><ShieldCheck size={64} /></div>
             <p className="text-center font-bold text-xl leading-tight">Risk-Free<br/>Guarantee</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    quantity: '500gm'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("আপনার অর্ডারটি গ্রহণ করা হয়েছে। শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।");
    setFormData({ name: '', phone: '', address: '', quantity: '500gm' });
  };

  return (
    <section id="order" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">অর্ডার ফর্মটি পূরণ করুন</h2>
            <p className="text-slate-600">নিচের ফর্মে আপনার সঠিক তথ্য দিন, আমরা আপনার সাথে যোগাযোগ করব।</p>
          </div>
          
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-stone-200 grid md:grid-cols-2 gap-12">
            <div>
               <div className="space-y-6">
                 <div className="flex items-center gap-4 bg-red-50 p-4 rounded-2xl border border-red-100">
                   <div className="bg-red-600 text-white p-2 rounded-xl"><Phone size={24} /></div>
                   <div>
                     <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Help line</p>
                     <p className="text-xl font-bold text-slate-900">017XX-XXXXXX</p>
                   </div>
                 </div>
                 <div className="p-6 bg-orange-50 rounded-2xl border border-orange-100">
                   <h4 className="font-bold text-orange-800 mb-4 flex items-center gap-2">
                     <ShoppingBag size={20} /> প্রাইস লিস্ট
                   </h4>
                   <ul className="space-y-2 text-slate-700 font-medium">
                     <li className="flex justify-between border-b border-orange-200 pb-2">
                       <span>৫০০ গ্রাম চ্যাপা</span>
                       <span className="font-bold">৫০০ টাকা</span>
                     </li>
                     <li className="flex justify-between border-b border-orange-200 pb-2">
                       <span>১ কেজি চ্যাপা</span>
                       <span className="font-bold text-red-600">৯৫০ টাকা (অফার)</span>
                     </li>
                     <li className="flex justify-between pt-2">
                       <span>ডেলিভারি চার্জ</span>
                       <span className="font-bold">১০০ টাকা</span>
                     </li>
                   </ul>
                 </div>
                 <div className="text-center">
                    <img src="https://picsum.photos/seed/trust/300/100" alt="Trust Badges" className="mx-auto grayscale opacity-50" />
                 </div>
               </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">আপনার নাম</label>
                <input 
                  type="text" 
                  required
                  placeholder="আপনার পূর্ণ নাম লিখুন"
                  className="w-full px-5 py-4 rounded-xl border-2 border-stone-100 focus:border-red-600 focus:outline-none transition-colors"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">মোবাইল নাম্বার</label>
                <input 
                  type="tel" 
                  required
                  placeholder="১১ ডিজিটের মোবাইল নাম্বার"
                  className="w-full px-5 py-4 rounded-xl border-2 border-stone-100 focus:border-red-600 focus:outline-none transition-colors"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">পূর্ণ ঠিকানা</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="জেলা, থানা ও এলাকার নাম লিখুন"
                  className="w-full px-5 py-4 rounded-xl border-2 border-stone-100 focus:border-red-600 focus:outline-none transition-colors"
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">পরিমাণ</label>
                <select 
                  className="w-full px-5 py-4 rounded-xl border-2 border-stone-100 focus:border-red-600 focus:outline-none transition-colors appearance-none bg-white"
                  value={formData.quantity}
                  onChange={e => setFormData({...formData, quantity: e.target.value})}
                >
                  <option value="500gm">৫০০ গ্রাম - ৫০০ টাকা</option>
                  <option value="1kg">১ কেজি - ৯৫০ টাকা (Special Offer)</option>
                  <option value="2kg">২ কেজি - ১৮০০ টাকা</option>
                </select>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-red-600 text-white text-xl font-bold py-5 rounded-xl shadow-xl hover:bg-red-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 mt-6"
              >
                অর্ডার নিশ্চিত করুন <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 bg-slate-900 text-white/60 text-center border-t border-white/10">
    <div className="container mx-auto px-4">
      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="bg-white/10 p-2 rounded text-white font-bold">কে.সি</div>
        <span className="text-xl font-bold text-white">কিশোরগঞ্জ চ্যাপা</span>
      </div>
      <p className="max-w-md mx-auto mb-8 text-sm">
        কিশোরগঞ্জের ঐতিহ্যবাহী এবং অরিজিনাল দেশি পুটির চ্যাপা শুটকি সরবরাহকারী। আমরা সর্বোচ্চ গুণগত মান এবং বিশুদ্ধতা নিশ্চিত করি।
      </p>
      <div className="flex justify-center gap-6 mb-8 text-white">
        <a href="#" className="hover:text-red-500 transition-colors">প্রাইভেসি পলিসি</a>
        <a href="#" className="hover:text-red-500 transition-colors">রিটার্ন পলিসি</a>
        <a href="#" className="hover:text-red-500 transition-colors">টার্মস অ্যান্ড কন্ডিশনস</a>
      </div>
      <p className="text-xs">&copy; {new Date().getFullYear()} Kishoreganj Chepa. All Rights Reserved.</p>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [showStickyBtn, setShowStickyBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowStickyBtn(true);
      } else {
        setShowStickyBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Solution />
        
        {/* Urgent Call to Action */}
        <div className="bg-red-600 py-10 text-center text-white">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 italic">“ভর্তা হোক বা হালকা ভুনা— এই চ্যাপার ঘ্রাণেই বুঝবেন এটা সাধারণ চ্যাপা না।”</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a href="#order" className="bg-white text-red-700 px-10 py-4 rounded-full font-bold text-2xl shadow-xl hover:bg-stone-100 transition-colors">অর্ডার করতে চাই</a>
              <div className="flex items-center gap-2 text-xl font-bold">
                 <Phone fill="currentColor" /> ০১৭XX-XXXXXX
              </div>
            </div>
          </div>
        </div>

        <VideoSection />
        <TrustSection />
        <RiskReversal />
        
        {/* Final Hype Section */}
        <section className="py-20 text-center bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 max-w-2xl relative z-10">
            <div className="text-orange-500 mb-4 inline-block p-4 bg-orange-50 rounded-full animate-pulse">
               <Flame size={48} />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">তাহলে আর দেরি কেন?</h2>
            <p className="text-xl text-slate-600 mb-10">আজই অর্ডার করুন কিশোরগঞ্জের আসল পুটি চ্যাপা এবং ফিরে পান শুটকির সেই অরিজিনাল স্বাদ। স্টক সীমিত!</p>
            <a href="#order" className="inline-flex items-center gap-3 bg-red-600 text-white px-12 py-5 rounded-2xl text-2xl font-bold shadow-2xl hover:scale-105 transition-all">
              এখনই অর্ডার করুন <ArrowDown size={28} />
            </a>
          </div>
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
             <div className="absolute top-1/2 left-0 w-64 h-64 bg-red-50 rounded-full -translate-x-1/2 blur-3xl opacity-50"></div>
             <div className="absolute bottom-1/2 right-0 w-64 h-64 bg-orange-50 rounded-full translate-x-1/2 blur-3xl opacity-50"></div>
          </div>
        </section>

        <OrderForm />
      </main>
      <Footer />

      {/* Sticky Bottom Order Button for Mobile */}
      {showStickyBtn && (
        <div className="fixed bottom-0 left-0 right-0 p-4 z-40 bg-white/80 backdrop-blur-md border-t border-stone-200 md:hidden">
          <a href="#order" className="shimmer w-full py-4 text-white text-xl font-bold rounded-xl flex items-center justify-center gap-2 shadow-xl">
             অর্ডার করুন <ShoppingBag size={20} />
          </a>
        </div>
      )}
    </div>
  );
};

export default App;
