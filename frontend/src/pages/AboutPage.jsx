import React from 'react';
import {
  FaCalendarAlt,
  FaUsers,
  FaTrophy,
  FaGlobe,
  FaFlask,
  FaLaptopCode,
  FaMicrochip,
  FaCheckCircle,
} from 'react-icons/fa';

const stats = [
  { icon: FaCalendarAlt, value: '1983', label: 'Established' },
  { icon: FaUsers,       value: '7+',   label: 'Societies & Groups' },
  { icon: FaTrophy,      value: '40+',  label: 'Years of Excellence' },
  { icon: FaGlobe,       value: '1st',  label: 'Student Branch in Kerala' },
];

const achievements = [
  'Two papers were selected, in the year 2014, for the R10 Student Paper Contest, focusing on interactive communication for patients with motor disability and speech impairment and rural-urban educational bridge using cloud computing.',
  'Recognized as 2nd Runner-up in the Region 10 Student Branch Website Contest (2014).',
  'Presented a paper on Mobile Controlled Farm Management Aider at IEEE GHTC 14, R10, Chennai.',
  'Two student members received the Richard E Merwin Scholarship.',
  'Several student members elected to IEEE Indian Council and IEEE LINK AND TRAVANCORE HUB office bearers.',
  'Proud recipient of the DARREL CHONG AWARD for conducting AKSC 2014.',
  'Conducted IGNITE 2015 and ROBOXTREME, receiving funding from Region-10 and IEEE RAS R10, respectively.',
  'Participated actively in various IEEE events, including AISYC 15 and IEEE XTREME 9.0.',
  'Multiple student members received the WeTech Qualcomm scholarship.',
  'Several student members obtained HAM radio licenses.',
  'Representation in IEEE Computer Society India Council Newsletter Compute Team and Travancore HUB Inter-College Competition.',
  "Featured in ComSoc Asia Pacific Board's official newsletter for the HAM radio demo session.",
  'Honored with Outstanding Volunteer WiE, Outstanding Student Branch, and Outstanding Computer Society Student Branch Chapter awards in 2015 and 2020.',
  'Organized the International Conference on Control, Communication, and Computing in Dec 2015 and May 2023.',
  'Received the prestigious Best Website Award in the Asia Pacific region in 2010.',
  'Represented Kerala at the Asia Pacific Student Congress in New Zealand.',
  'Won prizes in the student poster and paper contest at the Global Humanitarian Technology Conference, Seattle.',
];

const activities = [
  { icon: FaLaptopCode, label: 'Guest Lectures' },
  { icon: FaFlask,      label: 'Technical Quizzes' },
  { icon: FaMicrochip,  label: 'Design Contests' },
  { icon: FaUsers,      label: 'Mock Interviews' },
];

export const AboutPage = () => {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-grow bg-gray-50">

      {/* ── Hero Banner ── */}
      <section className="bg-[#006699] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">About IEEE SB CET</h1>
          <div className="w-24 h-1 bg-white/60 mx-auto mb-6" />
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            The first IEEE Student Branch under the Kerala Section — empowering
            engineers since 1983.
          </p>
        </div>
      </section>

      {/* ── Stats row ── */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <div
                key={label}
                className={`flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 shadow-sm
                  transition-all duration-700 ease-out
                  ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="bg-[#006699]/10 p-3 rounded-full mb-3">
                  <Icon size={28} className="text-[#006699]" />
                </div>
                <span className="text-3xl font-bold text-[#006699]">{value}</span>
                <span className="text-sm text-gray-500 mt-1 font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Us ── */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">About Us</h2>
            <div className="w-20 h-1 bg-[#006699] mx-auto" />
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-gray-700 text-lg leading-relaxed">
              Since its establishment on <strong>15th June, 1983</strong>, the student branch of
              IEEE at the College of Engineering, Trivandrum has been dedicated to fostering
              awareness among aspiring engineers about the latest technological innovations. Over
              the course of nearly three decades, we have been actively engaged in promoting
              technological advancement and professional development. Proudly serving as the{' '}
              <strong>first student branch under the Kerala Section</strong>, we have grown into a
              well-organized and robust body, consisting of <strong>7 Societies</strong>,{' '}
              <strong>1 Affinity Group</strong>, and <strong>1 Special Interest Group</strong>.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              The student branch is committed to organizing a diverse range of activities
              year-round to enrich the learning experiences of students in the Electrical,
              Electronics, and Computer Science branches. Our engaging lineup includes guest
              lectures, video screenings, technical quizzes, mock-interviews, and design contests,
              all geared towards fostering knowledge and skill development. Over the years, our
              dedication and hard work have earned us numerous accolades, and we take immense pride
              in representing our college on the international stage.
            </p>
          </div>

          {/* Activity cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
            {activities.map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                className={`bg-white border border-gray-100 shadow-sm rounded-xl p-6 flex flex-col items-center text-center
                  transition-all duration-700 ease-out
                  ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${(i + 4) * 100}ms` }}
              >
                <div className="bg-[#006699]/10 p-3 rounded-full mb-3">
                  <Icon size={24} className="text-[#006699]" />
                </div>
                <span className="text-sm font-semibold text-gray-700">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Achievements ── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Achievements</h2>
            <div className="w-20 h-1 bg-[#006699] mx-auto" />
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              A glimpse of our milestones and recognitions on the global stage.
            </p>
          </div>
          <div className="max-w-4xl mx-auto grid gap-4">
            {achievements.map((item, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 bg-gray-50 border border-gray-100 rounded-xl p-5 shadow-sm
                  transition-all duration-700 ease-out
                  ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <FaCheckCircle className="text-[#006699] mt-1 shrink-0" size={18} />
                <p className="text-gray-700 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};
