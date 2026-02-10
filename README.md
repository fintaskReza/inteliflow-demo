# INTELIFLOW CORE Demo

An AI-powered adaptive learning platform demonstrating CORE intelligence (Comprehension, Observation, Readiness, Engagement) for personalized education.

![INTELIFLOW Banner](https://img.shields.io/badge/Next.js-16.1.6-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## Features

### 🎯 Core Functionality

- **Lesson Upload**: Upload or paste lesson plans for AI analysis
- **Quiz Generation**: Automatically generate 5 open-ended assessment questions
- **Student Analysis**: Simulate student responses and analyze comprehension levels
- **Learning Style Detection**: Identify visual, auditory, kinesthetic, and tactile learning preferences
- **Personalized Assignments**: AI-generated assignments aligned with IB ATL (Approaches to Learning) skills
- **Teacher Dashboard**: Class analytics with interactive charts and intervention recommendations
- **Parent Reports**: Simplified, jargon-free progress reports for families

### 📊 Demo Screens

1. **Upload Lesson** - Form to upload or paste lesson plans
2. **Student Demo** - Interactive quiz generation and CORE analysis
3. **Personalized Assignment** - AI-tailored assignments with learning strategies
4. **Teacher Dashboard** - Class-wide analytics with comprehension and learning style distributions
5. **Parent Report** - Family-friendly progress summaries

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd inteliflow-demo
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
inteliflow-demo/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Landing page
│   ├── upload/              # Lesson upload page
│   ├── demo/                # Student demo page
│   ├── assignment/          # Assignment page
│   ├── dashboard/           # Teacher dashboard
│   └── parent-report/       # Parent report page
├── components/
│   ├── charts/              # Chart components
│   ├── shared/              # Shared components (Navigation, Footer)
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── data/                # Mock data
│   ├── stores/              # React Context (AppContext)
│   └── utils/               # Helper functions
└── types/                   # TypeScript type definitions
```

## Demo Flow

1. **Upload Lesson** → Upload or paste a lesson plan
2. **Generate Quiz** → AI creates 5 open-ended questions
3. **Run Analysis** → Simulate student responses and analyze comprehension
4. **View Assignment** → See personalized assignment based on learning style
5. **Review Dashboard** → Class-wide analytics and intervention recommendations

## Data Models

The application uses the following core data structures:

- **Lesson**: Lesson plans with title, content, and status
- **Quiz**: Generated questions for assessment
- **Analysis**: Comprehension scores, learning styles, and recommendations
- **Assignment**: Personalized tasks with IB ATL skills and AI tutor prompts
- **Student**: Individual student data with comprehension levels
- **ClassAnalytics**: Aggregate class data for teacher dashboard

## Mock Data

The demo includes pre-populated data for a lesson on the American Revolution with:
- 12 simulated students
- Varied comprehension levels (reteach, grade-level, advanced)
- Multiple learning styles
- Realistic quiz questions and student responses

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Manual Build

```bash
npm run build
npm start
```

## Key Features Implemented

✅ Clean education-focused design
✅ Responsive mobile layout
✅ Interactive data visualizations
✅ Smooth page transitions
✅ IB ATL skill alignment
✅ Comprehension level analysis
✅ Learning style detection
✅ Parent-friendly reporting
✅ Print-friendly views

## Future Enhancements

- [ ] Real AI integration (OpenAI API)
- [ ] Database persistence (PostgreSQL/MongoDB)
- [ ] User authentication
- [ ] File upload to cloud storage
- [ ] Email notifications
- [ ] LMS integration (Canvas, Moodle)
- [ ] Multi-language support
- [ ] Advanced analytics dashboards

## License

This project is for demonstration purposes.

---

**INTELIFLOW CORE** - Transforming education through AI-powered adaptive learning.
