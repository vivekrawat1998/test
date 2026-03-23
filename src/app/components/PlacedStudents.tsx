import { useState } from "react";
import { X } from "lucide-react";

interface Student {
  id: number;
  name: string;
  designation: string;
  company: string;
  photo: string;
  companyLogo: string;
}

// Row 1 students (scrolls left to right)
const studentsRow1: Student[] = [
  {
    id: 1,
    name: "Priya Sharma",
    designation: "Software Engineer",
    company: "Google",
    photo: "https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  },
  {
    id: 2,
    name: "Rahul Verma",
    designation: "Data Analyst",
    company: "Amazon",
    photo: "https://images.unsplash.com/photo-1770894807442-108cc33c0a7a?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    id: 3,
    name: "Meera Patel",
    designation: "UI/UX Designer",
    company: "Microsoft",
    photo: "https://images.unsplash.com/photo-1761243892035-c3e13829115a?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  {
    id: 4,
    name: "Arjun Singh",
    designation: "DevOps Engineer",
    company: "Meta",
    photo: "https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
  },
  {
    id: 5,
    name: "Aisha Khan",
    designation: "Product Manager",
    company: "Apple",
    photo: "https://images.unsplash.com/photo-1632054890505-dcfb97d25fe0?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  },
  {
    id: 6,
    name: "Carlos Rodriguez",
    designation: "Full Stack Developer",
    company: "Netflix",
    photo: "https://images.unsplash.com/photo-1741484179101-be16307578db?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  },
];

// Row 2 students (scrolls right to left)
const studentsRow2: Student[] = [
  {
    id: 7,
    name: "Sneha Reddy",
    designation: "Cloud Engineer",
    company: "IBM",
    photo: "https://images.unsplash.com/photo-1712174766230-cb7304feaafe?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
  {
    id: 8,
    name: "David Chen",
    designation: "Backend Developer",
    company: "Adobe",
    photo: "https://images.unsplash.com/photo-1622169804256-0eb6873ff441?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.svg",
  },
  {
    id: 9,
    name: "Ananya Iyer",
    designation: "Frontend Developer",
    company: "Salesforce",
    photo: "https://images.unsplash.com/photo-1697095098675-1d02496ef86a?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
  },
  {
    id: 10,
    name: "Vikram Malhotra",
    designation: "Machine Learning Engineer",
    company: "Tesla",
    photo: "https://images.unsplash.com/photo-1657727534685-36b09f84e193?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
  },
  {
    id: 11,
    name: "Kavya Nair",
    designation: "Data Scientist",
    company: "Oracle",
    photo: "https://images.unsplash.com/photo-1712174766230-cb7304feaafe?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
  },
  {
    id: 12,
    name: "Rohan Das",
    designation: "Cybersecurity Analyst",
    company: "Intel",
    photo: "https://images.unsplash.com/photo-1570215170761-f056128eda48?w=400",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282006-2020%29.svg",
  },
];

// All students combined for the modal
const allStudents = [...studentsRow1, ...studentsRow2];

const StudentCard = ({ student }: { student: Student }) => {
  return (
    <div className="flex-shrink-0 w-[220px] bg-white overflow-hidden shadow-md">
      {/* Student Photo */}
      <div className="h-[240px] overflow-hidden">
        <img
          src={student.photo}
          alt={student.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info Section - Compact */}
      <div className="p-3">
        <h3 className="text-base font-semibold text-gray-900 mb-0.5 truncate">
          {student.name}
        </h3>
        <p className="text-xs text-gray-600 mb-2">{student.designation}</p>

        {/* Company Logo */}
        <div className="flex items-center justify-start h-6">
          <img
            src={student.companyLogo}
            alt={student.company}
            className="max-h-5 max-w-[100px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

const StudentCardModal = ({ student }: { student: Student }) => {
  return (
    <div className="bg-white overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      {/* Student Photo */}
      <div className="h-[200px] overflow-hidden">
        <img
          src={student.photo}
          alt={student.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info Section */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-900 mb-0.5 truncate">
          {student.name}
        </h3>
        <p className="text-xs text-gray-600 mb-2">{student.designation}</p>

        {/* Company Logo */}
        <div className="flex items-center justify-start h-5">
          <img
            src={student.companyLogo}
            alt={student.company}
            className="max-h-4 max-w-[80px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default function PlacedStudents() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Double the array for seamless infinite scroll
  const doubleRow1 = [...studentsRow1, ...studentsRow1];
  const doubleRow2 = [...studentsRow2, ...studentsRow2];

  return (
    <section className="w-full py-16 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Our Placed Students</h2>
        <p className="text-gray-600">Success stories from our talented graduates</p>
      </div>

      <div className="space-y-8">
        {/* Row 1 - Scrolls Left to Right */}
        <div className="relative">
          <div className="scroll-container-ltr">
            <div className="scroll-content-ltr">
              {doubleRow1.map((student, index) => (
                <StudentCard key={`row1-${student.id}-${index}`} student={student} />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 - Scrolls Right to Left */}
        <div className="relative">
          <div className="scroll-container-rtl">
            <div className="scroll-content-rtl">
              {doubleRow2.map((student, index) => (
                <StudentCard key={`row2-${student.id}-${index}`} student={student} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="text-center mt-12">
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
        >
          View All Placement Success Stories →
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">All Placed Students</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {allStudents.length} successful placements
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Modal Content - Scrollable */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {allStudents.map((student) => (
                  <StudentCardModal key={student.id} student={student} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* Left to Right scroll - SLOWER */
        .scroll-container-ltr {
          overflow: hidden;
          width: 100%;
        }

        .scroll-content-ltr {
          display: flex;
          gap: 20px;
          animation: scrollLTR 60s linear infinite;
          width: fit-content;
        }

        @keyframes scrollLTR {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        /* Right to Left scroll - SLOWER */
        .scroll-container-rtl {
          overflow: hidden;
          width: 100%;
        }

        .scroll-content-rtl {
          display: flex;
          gap: 20px;
          animation: scrollRTL 60s linear infinite;
          width: fit-content;
        }

        @keyframes scrollRTL {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* Pause on hover */
        .scroll-content-ltr:hover,
        .scroll-content-rtl:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}