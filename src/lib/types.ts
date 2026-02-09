export type UserRole = "student" | "educator" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
}

export interface Session {
  id: string
  studentId: string
  educatorId: string
  title: string
  description: string
  scheduledAt: Date
  duration: number
  status: "scheduled" | "completed" | "cancelled"
  tokenCost: number
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: Date
  read: boolean
}

export interface WalletTransaction {
  id: string
  userId: string
  amount: number
  type: "credit" | "debit"
  description: string
  timestamp: Date
}

export interface Resource {
  id: string
  title: string
  description: string
  category: string
  fileUrl: string
  isPremium: boolean
  tokenCost?: number
  uploadedBy: string
  uploadedAt: Date
}

export interface College {
  id: string
  name: string
  location: string
  state: string
  type: "Public" | "Private"
  size: "Small" | "Medium" | "Large"
  acceptanceRate: number
  avgGPA: number
  avgSAT: number
  avgACT: number
  tuition: number
  ranking: number
  majors: string[]
  description: string
  image: string
  website: string
  matchScore?: number
}

export interface Application {
  id: string
  studentId: string
  collegeId: string
  collegeName: string
  collegeImage: string
  status: "Not Started" | "In Progress" | "Submitted" | "Accepted" | "Rejected" | "Waitlisted"
  deadline: string
  applicationFee: number
  requirements: ApplicationRequirement[]
  submittedDate?: string
  decisionDate?: string
  notes: string
}

export interface ApplicationRequirement {
  id: string
  name: string
  type: "Essay" | "Transcript" | "Test Score" | "Recommendation" | "Other"
  completed: boolean
  dueDate?: string
}

export interface StudentProfile {
  id: string
  studentId: string
  gpa: number
  satScore?: number
  actScore?: number
  apCourses: string[]
  honors: string[]
  extracurriculars: Activity[]
  awards: string[]
  volunteerHours: number
  workExperience: WorkExperience[]
  intendedMajor: string
  careerGoals: string
}

export interface Activity {
  id: string
  name: string
  role: string
  yearsInvolved: number
  hoursPerWeek: number
  description: string
}

export interface WorkExperience {
  id: string
  company: string
  position: string
  duration: string
  description: string
}

export interface TestScore {
  id: string
  studentId: string
  testType: "SAT" | "ACT" | "AP" | "SAT Subject"
  subject?: string
  score: number
  maxScore: number
  date: string
  percentile?: number
}

export interface Essay {
  id: string
  studentId: string
  applicationId?: string
  title: string
  prompt: string
  content: string
  wordCount: number
  maxWords: number
  status: "Draft" | "In Review" | "Revised" | "Final"
  feedback?: EssayFeedback[]
  lastEdited: string
  version: number
}

export interface EssayFeedback {
  id: string
  educatorId: string
  educatorName: string
  comment: string
  timestamp: string
  rating?: number
}

export interface Document {
  id: string
  studentId: string
  name: string
  type: "Transcript" | "Resume" | "Essay" | "Recommendation" | "Other"
  fileUrl: string
  uploadDate: string
  size: string
  sharedWith: string[]
}

export interface Milestone {
  id: string
  title: string
  description: string
  dueDate: string
  category: "Testing" | "Applications" | "Essays" | "Financial Aid" | "Other"
  completed: boolean
  priority: "High" | "Medium" | "Low"
}

export interface FinancialAid {
  collegeId: string
  collegeName: string
  tuition: number
  roomAndBoard: number
  booksAndSupplies: number
  otherExpenses: number
  totalCost: number
  estimatedAid: number
  netCost: number
  scholarships: Scholarship[]
}

export interface Scholarship {
  id: string
  name: string
  amount: number
  deadline: string
  requirements: string
  status: "Available" | "Applied" | "Awarded" | "Denied"
}

//


export type SignUpInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  active_status: boolean;
  role: "STUDENT" | "EDUCATOR" | "ADMIN";
  platform: "WEB" | "MOBILE";
  timezone: string;
};

export type SignUpResponse = {
  signUp: {
    success: boolean;
    message: string;
  };
};

export type SignInInput = {
  email: string;
  password: string;
};


// User profile
export type UserProfile = {
  timezone: string;
  session_description?: string;
  session_topic?: string;
  specialization?: string;
};

export type Users = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: "student" | "educator" | "admin";
  platform: string;
  active_status: boolean;
  avatar_path?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
  last_login_at?: string;
  profile?: UserProfile;
};


export type SignInPayload = {
  success: boolean;
  message: string;
  token: string;
  accessToken: string;
  refreshToken: string;
  user: Users;
};


export type SignInResponse = {
  signIn: SignInPayload;
};