import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import depedLogo from '../assets/Logo-DepEd-1 2.png'
import coursePdf from '../assets/course 1 The DepEd Non-Teaching Personnel.pdf'
import depedCitizensCharterPdf from '../assets/DepEd-Citizens-Charter-2025.pdf'
import './courseDetails.css'
import course1Cover from '../assets/Course1.png'
import regionalDirectorImg from '../assets/RegionalDirector.png'
import divisionOfficeImg from '../assets/DivSuper.png'
import orgaShsImg from '../assets/orgaSHS.png'

interface CourseDetailsProps {
  // Props can be added here if needed
}

const CourseDetails: React.FC<CourseDetailsProps> = () => {
  const navigate = useNavigate()
  const { courseId } = useParams()
  const [activeTab, setActiveTab] = useState<'overview' | 'modules' | 'progress' | 'resources'>('overview')
  const [resourceProgress, setResourceProgress] = useState<number | null>(null)
  const [showHints, setShowHints] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: string }>({})
  const [quizProgress, setQuizProgress] = useState(0)
  const [showCongratulations, setShowCongratulations] = useState(false)
  const [quizScore, setQuizScore] = useState<number | null>(null)
  const [showQuizResults, setShowQuizResults] = useState(false)
  const [quizAttempts, setQuizAttempts] = useState<number>(0)
  const [quizDisabled, setQuizDisabled] = useState<boolean>(false)
  const [showAttemptsExceeded, setShowAttemptsExceeded] = useState<boolean>(false)
  const [certificateUnlocked, setCertificateUnlocked] = useState<boolean>(false)
  
  // Course 2 quiz helpers
  const handleSubmitQuizCourse2 = () => {
    const answeredCount = Object.keys(quizAnswers).length
    const total = 15
    if (answeredCount === total) {
      alert('Quiz submitted successfully! You answered all 15 questions.')
      setQuizAnswers({})
    } else {
      alert(`Please answer all questions before submitting. You have answered ${answeredCount} out of ${total} questions.`)
    }
  }

  const handleReviewAnswersCourse2 = () => {
    const answeredCount = Object.keys(quizAnswers).length
    alert(`You have answered ${answeredCount} out of 15 questions. Please complete all questions before submitting.`)
  }

  const handleBackToCourses = () => {
    navigate('/courses')
  }

  const handleBackToDashboard = () => {
    navigate('/dashboard')
  }

  const handleQuizAnswer = (questionId: string, answer: string) => {
    const newAnswers = { ...quizAnswers, [questionId]: answer }
    setQuizAnswers(newAnswers)
    
    const answeredCount = Object.keys(newAnswers).length
    const progressPercentage = (answeredCount / 10) * 100
    setQuizProgress(progressPercentage)
  }

  // Correct answers for Course 1 quiz
  const correctAnswers = {
    q1: 'a',
    q2: 'b', 
    q3: 'c',
    q4: 'a',
    q5: 'c',
    q6: 'b',
    q7: 'c',
    q8: 'a',
    q9: 'a',
    q10: 'c'
  }

  const handleSubmitQuiz = () => {
    const answeredCount = Object.keys(quizAnswers).length
    if (answeredCount === 10) {
      // Calculate score
      let correctCount = 0
      Object.keys(correctAnswers).forEach(questionId => {
        if (quizAnswers[questionId] === correctAnswers[questionId as keyof typeof correctAnswers]) {
          correctCount++
        }
      })
      
      const score = (correctCount / 10) * 100
      const nextAttempts = quizAttempts + 1
      setQuizAttempts(nextAttempts)
      setQuizScore(score)
      setShowQuizResults(true)

      if (nextAttempts === 3) {
        setShowAttemptsExceeded(true)
      }

      // Unlock certificate when passing score is achieved
      if (score >= 80) {
        setCertificateUnlocked(true)
      }

      // Clear selections and reset progress after submit
      setQuizAnswers({})
      setQuizProgress(0)
    } else {
      alert(`Please answer all questions before submitting. You have answered ${answeredCount} out of 10 questions.`)
    }
  }

  const handleAttemptsExceededConfirm = () => {
    // Disable Quiz tab
    setQuizDisabled(true)
    // Reset resources inputs to make progress go back to zero
    try {
      const container = document.querySelector('.resources-content') || document.querySelector('.tab-content.resources-content')
      if (container) {
        const inputs = container.querySelectorAll('textarea.table-input, textarea.question-input')
        inputs.forEach((el) => {
          const textarea = el as HTMLTextAreaElement
          textarea.value = ''
          const evt = new Event('input', { bubbles: true })
          textarea.dispatchEvent(evt)
        })
      }
    } catch {}
    // Move user to Resources tab
    setActiveTab('resources')
    // Reset attempts counter
    setQuizAttempts(0)
    setShowAttemptsExceeded(false)
  }

  const handleReviewAnswers = () => {
    const answeredCount = Object.keys(quizAnswers).length
    alert(`You have answered ${answeredCount} out of 10 questions. Please complete all questions before submitting.`)
  }

  const handleProceedToQuiz = () => {
    setShowCongratulations(false)
    setActiveTab('modules')
  }

  // Removed close handler; results modal no longer has a close button

  // Course data based on course ID
  const getCourseData = (id: string) => {
    const courseDataMap: { [key: string]: any } = {
      '1': {
        pdf: coursePdf,
        title: 'Professional Ethics & Standards',
        subtitle: 'Master professional conduct and ethical principles',
        category: 'Professional Development',
        duration: '8 weeks',
        difficulty: 'Intermediate',
        instructor: 'Dr. Maria Santos',
        lastUpdated: 'January 2025',
        rating: 4.8,
        enrolledStudents: 245,
        completionRate: 100,
        description: 'Master professional conduct, ethical principles, and educational standards through comprehensive learning modules designed for educators and administrators.',
        objectives: [
          'Understand professional ethics in education',
          'Learn educational standards and compliance',
          'Develop ethical decision-making skills',
          'Master professional conduct guidelines',
          'Apply ethical principles in practice'
        ],
        modules: [
          {
            id: 1,
            title: 'Ethics Fundamentals',
            duration: '2 hours',
            topics: ['Ethical Principles', 'Professional Standards', 'Code of Conduct'],
            status: 'completed'
          },
          {
            id: 2,
            title: 'Educational Standards',
            duration: '3 hours',
            topics: ['Quality Standards', 'Compliance Requirements', 'Best Practices'],
            status: 'completed'
          },
          {
            id: 3,
            title: 'Decision Making',
            duration: '2.5 hours',
            topics: ['Ethical Dilemmas', 'Decision Frameworks', 'Case Studies'],
            status: 'completed'
          },
          {
            id: 4,
            title: 'Professional Practice',
            duration: '4 hours',
            topics: ['Implementation', 'Monitoring', 'Continuous Improvement'],
            status: 'completed'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Ethics Handbook', size: '2.4 MB' },
          { type: 'Video', name: 'Ethics in Education', size: '15 min' },
          { type: 'Template', name: 'Ethics Assessment Forms', size: '1.8 MB' },
          { type: 'Guide', name: 'Professional Standards Guide', size: '3.2 MB' }
        ]
      },
      '2': {
        pdf: depedCitizensCharterPdf,
        title: 'Leadership in Education',
        subtitle: 'Develop essential leadership skills and strategic thinking',
        category: 'Leadership',
        duration: '10 weeks',
        difficulty: 'Advanced',
        instructor: 'Prof. Juan Dela Cruz',
        lastUpdated: 'February 2025',
        rating: 4.9,
        enrolledStudents: 189,
        completionRate: 75,
        description: 'Develop essential leadership skills and strategic thinking for educational leadership roles and management positions.',
        objectives: [
          'Understand educational leadership principles',
          'Develop strategic thinking skills',
          'Enhance team management abilities',
          'Master change management techniques',
          'Build organizational capacity'
        ],
        modules: [
          {
            id: 1,
            title: 'Leadership Foundations',
            duration: '3 hours',
            topics: ['Leadership Theories', 'Leadership Styles', 'Core Competencies'],
            status: 'completed'
          },
          {
            id: 2,
            title: 'Strategic Planning',
            duration: '4 hours',
            topics: ['Strategic Thinking', 'Planning Process', 'Goal Setting'],
            status: 'in-progress'
          },
          {
            id: 3,
            title: 'Team Management',
            duration: '2.5 hours',
            topics: ['Team Building', 'Motivation', 'Performance Management'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Change Management',
            duration: '3 hours',
            topics: ['Change Process', 'Resistance Management', 'Implementation'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Leadership Manual', size: '2.8 MB' },
          { type: 'Video', name: 'Leadership Masterclass', size: '20 min' },
          { type: 'Template', name: 'Strategic Plan Template', size: '1.2 MB' },
          { type: 'Guide', name: 'Change Management Guide', size: '3.5 MB' }
        ]
      },
      '3': {
        pdf: coursePdf,
        title: 'Digital Learning Technologies',
        subtitle: 'Explore cutting-edge digital tools and technologies',
        category: 'Technology',
        duration: '12 weeks',
        difficulty: 'Beginner',
        instructor: 'Engr. Carlos Mendoza',
        lastUpdated: 'March 2025',
        rating: 4.6,
        enrolledStudents: 156,
        completionRate: 0,
        description: 'Explore cutting-edge digital tools and technologies to enhance learning experiences and engagement in educational settings.',
        objectives: [
          'Understand digital learning fundamentals',
          'Explore educational technology tools',
          'Learn digital content creation',
          'Master online learning platforms',
          'Implement blended learning strategies'
        ],
        modules: [
          {
            id: 1,
            title: 'Digital Learning Basics',
            duration: '2 hours',
            topics: ['Digital Learning', 'Technology Integration', 'Benefits'],
            status: 'not-started'
          },
          {
            id: 2,
            title: 'Educational Tools',
            duration: '3 hours',
            topics: ['Learning Management Systems', 'Interactive Tools', 'Assessment Platforms'],
            status: 'not-started'
          },
          {
            id: 3,
            title: 'Content Creation',
            duration: '2.5 hours',
            topics: ['Digital Content', 'Multimedia', 'Interactive Elements'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Implementation',
            duration: '4 hours',
            topics: ['Strategy Development', 'Rollout Planning', 'Evaluation'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Digital Learning Guide', size: '2.1 MB' },
          { type: 'Video', name: 'Technology Overview', size: '18 min' },
          { type: 'Template', name: 'Digital Lesson Plans', size: '1.5 MB' },
          { type: 'Guide', name: 'Implementation Handbook', size: '2.8 MB' }
        ]
      },
      '4': {
        pdf: coursePdf,
        title: 'Student Assessment & Evaluation',
        subtitle: 'Learn effective assessment strategies and evaluation methods',
        category: 'Assessment',
        duration: '8 weeks',
        difficulty: 'Intermediate',
        instructor: 'Prof. Roberto Santos',
        lastUpdated: 'April 2025',
        rating: 4.7,
        enrolledStudents: 203,
        completionRate: 0,
        description: 'Learn effective assessment strategies and evaluation methods for comprehensive student learning outcomes and educational improvement.',
        objectives: [
          'Understand assessment principles',
          'Learn evaluation methodologies',
          'Develop assessment tools',
          'Master data analysis techniques',
          'Implement improvement strategies'
        ],
        modules: [
          {
            id: 1,
            title: 'Assessment Fundamentals',
            duration: '2 hours',
            topics: ['Assessment Types', 'Principles', 'Best Practices'],
            status: 'not-started'
          },
          {
            id: 2,
            title: 'Evaluation Methods',
            duration: '3 hours',
            topics: ['Quantitative Methods', 'Qualitative Approaches', 'Mixed Methods'],
            status: 'not-started'
          },
          {
            id: 3,
            title: 'Tool Development',
            duration: '2.5 hours',
            topics: ['Assessment Tools', 'Rubrics', 'Questionnaires'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Data Analysis',
            duration: '4 hours',
            topics: ['Statistical Analysis', 'Interpretation', 'Reporting'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Assessment Handbook', size: '2.3 MB' },
          { type: 'Video', name: 'Evaluation Methods', size: '22 min' },
          { type: 'Template', name: 'Assessment Tools', size: '1.9 MB' },
          { type: 'Guide', name: 'Data Analysis Guide', size: '3.1 MB' }
        ]
      }
    }
    
    return courseDataMap[id] || courseDataMap['1']
  }

  const courseData = getCourseData(courseId || '1')
  const modulesLocked = courseId === '1' && (resourceProgress ?? 0) < 100
  const effectiveProgress = resourceProgress !== null ? resourceProgress : (getCourseData(courseId || '1').completionRate || 0)

  const handlePrintCertificate = () => {
    const cert = document.getElementById('certificate-area')
    if (!cert) return
    const iframe = document.createElement('iframe')
    iframe.style.position = 'fixed'
    iframe.style.right = '0'
    iframe.style.bottom = '0'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = '0'
    document.body.appendChild(iframe)

    const styles = `
      @page { size: A4; margin: 20mm; }
      body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .certificate-card { box-shadow: none; background: #fff; border: none; padding: 0; }
      .certificate-seal { opacity: 0.08 !important; }
      .certificate-frame { border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px; }
      .certificate-ribbon { position: static; margin: 0 auto 12px auto; }
    `

    const doc = iframe.contentWindow?.document
    if (!doc) return
    doc.open()
    doc.write(`<!doctype html><html><head><meta charset="utf-8" /><title>Certificate</title><style>${styles}</style></head><body>${cert.outerHTML}</body></html>`)
    doc.close()

    const onLoad = () => {
      try { iframe.contentWindow?.focus(); iframe.contentWindow?.print() } finally {
        setTimeout(() => { document.body.removeChild(iframe) }, 300)
      }
    }

    // Ensure resources are loaded before printing
    if (iframe.contentWindow?.document.readyState === 'complete') {
      onLoad()
    } else {
      iframe.onload = onLoad
    }
  }

  // Compute progress for Resources tab based on filled inputs (applies to any course)
  useEffect(() => {
    if (activeTab !== 'resources') {
      return
    }

    const computeProgress = () => {
      const container = document.querySelector('.resources-content') || document.querySelector('.tab-content.resources-content')
      if (!container) {
        setResourceProgress(0)
        return
      }
    const inputs = container.querySelectorAll('textarea.table-input, textarea.question-input')
      const total = inputs.length
      if (total === 0) {
        setResourceProgress(0)
        return
      }
      let filled = 0
      inputs.forEach((el) => {
        const val = (el as HTMLTextAreaElement).value
        if (val && val.trim().length > 0) filled += 1
      })
      const pct = Math.round((filled / total) * 100)
      setResourceProgress(pct)

      // Enforce sequential input: disable fields after the first empty
      // This ensures users complete inputs in order
      let encounteredEmpty = false
      inputs.forEach((el) => {
        const textarea = el as HTMLTextAreaElement
        const hasValue = !!(textarea.value && textarea.value.trim().length > 0)
        if (encounteredEmpty) {
          textarea.readOnly = true
          textarea.dataset.blocked = 'true'
          textarea.classList.add('disabled-input')
          textarea.classList.remove('blocked-error')
        } else {
          textarea.readOnly = false
          textarea.dataset.blocked = 'false'
          textarea.classList.remove('disabled-input')
          textarea.classList.remove('blocked-error')
        }
        if (!hasValue) {
          encounteredEmpty = true
        }
      })
    }

    // Initial compute
    computeProgress()

    // Listen to input events to update progress live
    const container = document.querySelector('.resources-content') || document.querySelector('.tab-content.resources-content')
    const inputs = container ? container.querySelectorAll('textarea.table-input, textarea.question-input') : null
    const inputHandlers: Array<{ el: Element; type: string; fn: (e: Event) => void }> = []
    if (inputs) {
      inputs.forEach((el) => {
        const handler = () => computeProgress()
        el.addEventListener('input', handler)
        inputHandlers.push({ el, type: 'input', fn: handler })

        // Show hints and red border when clicking a blocked field
        const clickHandler = (e: Event) => {
          const textarea = el as HTMLTextAreaElement
          if (textarea.readOnly && textarea.dataset.blocked === 'true') {
            setShowHints(true)
            textarea.classList.add('blocked-error')
            // brief feedback focus then blur to avoid typing
            textarea.blur()
          }
        }
        el.addEventListener('mousedown', clickHandler)
        inputHandlers.push({ el, type: 'mousedown', fn: clickHandler })
      })
    }

    return () => {
      // cleanup
      inputHandlers.forEach(({ el, type, fn }) => {
        el.removeEventListener(type as any, fn as any)
      })
    }
  }, [courseId, activeTab])

  // Control hint popup visibility on Resources tab
  useEffect(() => {
    if (activeTab === 'resources') {
      // slight delay for nicer appearance
      const t = setTimeout(() => setShowHints(true), 300)
      return () => clearTimeout(t)
    } else {
      setShowHints(false)
    }
  }, [activeTab])

  // Show congratulations popup when resources reach 100%
  useEffect(() => {
    if (courseId === '1' && activeTab === 'resources' && effectiveProgress === 100) {
      const timer = setTimeout(() => {
        setShowCongratulations(true)
      }, 1000) // Show after 1 second delay
      return () => clearTimeout(timer)
    } else {
      setShowCongratulations(false)
    }
  }, [courseId, activeTab, effectiveProgress])

  // Prevent access to modules (Quiz) if locked
  useEffect(() => {
    if (modulesLocked && activeTab === 'modules') {
      setActiveTab('resources')
      setShowHints(true)
    }
  }, [modulesLocked, activeTab])

  return (
    <div className="course-details-page">
      {/* Header */}
      <header className="course-details-header">
        <div className="course-details-header-content">
          <div className="deped-logo-section">
            <img src={depedLogo} alt="Department of Education Logo" className="deped-logo-img" />
          </div>
          <div className="course-details-title-section">
            <h1 className="course-details-main-title">
              COURSE DETAILS
            </h1>
            <p className="course-details-subtitle">
              Professional Development Learning System
            </p>
          </div>
          <div className="course-details-actions">
            <button className="back-button" onClick={handleBackToCourses}>
              ← Back to Courses
            </button>
            <button className="dashboard-button" onClick={handleBackToDashboard}>
              🏠 Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="course-details-main">
        <div className="course-details-container">
          {/* Course Header */}
          <section className="course-header-section">
            <div className="course-header-content">
              <div className="course-basic-info">
                <div className="course-category-badge">
                  {courseData.category}
                </div>
                <h2 className="course-title">{courseData.title}</h2>
                <p className="course-subtitle">{courseData.subtitle}</p>
                


              </div>
            </div>
          </section>

          {/* Navigation Tabs */}
          <section className="course-tabs-section">
            <nav className="course-tabs">
              <button 
                className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`tab-button ${activeTab === 'modules' ? 'active' : ''} ${modulesLocked || quizDisabled ? 'locked' : ''}`}
                onClick={() => {
                  if (modulesLocked || quizDisabled) {
                    setShowHints(true)
                    setActiveTab('resources')
                    return
                  }
                  setActiveTab('modules')
                }}
                aria-disabled={modulesLocked || quizDisabled}
                title={modulesLocked || quizDisabled ? 'Complete Resources to unlock Quiz' : 'Open Quiz'}
              >
                Quiz
              </button>
              <button 
                className={`tab-button ${activeTab === 'progress' ? 'active' : ''} ${!certificateUnlocked ? 'locked' : ''}`}
                onClick={() => {
                  if (!certificateUnlocked) return
                  setActiveTab('progress')
                }}
                aria-disabled={!certificateUnlocked}
                title={certificateUnlocked ? 'View Certificate' : 'Pass the quiz to enable Certificate'}
              >
                Certificate
              </button>
              <button 
                className={`tab-button ${activeTab === 'resources' ? 'active' : ''}`}
                onClick={() => setActiveTab('resources')}
              >
                Resources
              </button>
            </nav>
          </section>

          {/* Tab Content */}
          <section className="tab-content-section">
            {activeTab === 'overview' && (
              <div className="tab-content overview-content">
                <div className="content-card">
                  <h3 className="content-title">Course Description</h3>
                  <p className="course-description">{courseData.description}</p>
                </div>
                
                <div className="content-card">
                  <h3 className="content-title">Learning Objectives</h3>
                  <ul className="objectives-list">
                    {courseData.objectives.map((objective: string, index: number) => (
                      <li key={index} className="objective-item">
                        <span className="objective-icon">✓</span>
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'modules' && (
              <div className="tab-content modules-content">
                <div className="content-card">
                  <h3 className="content-title">Course 1 Quiz: The DepEd Non-Teaching Personnel</h3>
                  
                  {courseId === '1' ? (
                    <div className={`quiz-container ${Object.keys(quizAnswers).length === 10 ? 'quiz-completed' : ''}`}>
                      <div className="quiz-instructions">
                        <h4>Instructions:</h4>
                        <ul>
                          <li>Answer all questions to the best of your ability</li>
                          <li>Read each question carefully before selecting your answer</li>
                          <li>You can review and change your answers before submitting</li>
                          <li>Click "Submit Quiz" when you're ready to complete the assessment</li>
                        </ul>
                      </div>

                      <div className="quiz-progress">
                        <div className="quiz-progress-bar">
                          <div className="quiz-progress-fill" style={{ width: `${quizProgress}%` }}></div>
                        </div>
                        <div className="quiz-progress-text">{Object.keys(quizAnswers).length} of 10 questions answered</div>
                      </div>
                      <div className="quiz-questions">
                        <div className="question-item" data-question-number="1">
                          <h4 className="question-title">1. What is the main purpose of Republic Act No. 9155, also known as the Governance of Basic Education Act of 2001?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="a" 
                                checked={quizAnswers.q1 === 'a'}
                                onChange={() => handleQuizAnswer('q1', 'a')}
                              />
                              <span>A) To establish new schools across the country</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="b" 
                                checked={quizAnswers.q1 === 'b'}
                                onChange={() => handleQuizAnswer('q1', 'b')}
                              />
                              <span>B) To rename the Department of Education, Culture and Sports to the Department of Education (DepEd) and decentralize governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="c" 
                                checked={quizAnswers.q1 === 'c'}
                                onChange={() => handleQuizAnswer('q1', 'c')}
                              />
                              <span>C) To increase the budget for education programs</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q1" 
                                value="d" 
                                checked={quizAnswers.q1 === 'd'}
                                onChange={() => handleQuizAnswer('q1', 'd')}
                              />
                              <span>D) To eliminate the concept of shared governance in education</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 2 */}
                        <div className="question-item" data-question-number="2">
                          <h4 className="question-title">2. Which principle is promoted by Republic Act No. 9155, indicating that each unit in the Department of Education has specific roles and responsibilities?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="a" 
                                checked={quizAnswers.q2 === 'a'}
                                onChange={() => handleQuizAnswer('q2', 'a')}
                              />
                              <span>A) Centralized governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="b" 
                                checked={quizAnswers.q2 === 'b'}
                                onChange={() => handleQuizAnswer('q2', 'b')}
                              />
                              <span>B) Hierarchical authority</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="c" 
                                checked={quizAnswers.q2 === 'c'}
                                onChange={() => handleQuizAnswer('q2', 'c')}
                              />
                              <span>C) Shared governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q2" 
                                value="d" 
                                checked={quizAnswers.q2 === 'd'}
                                onChange={() => handleQuizAnswer('q2', 'd')}
                              />
                              <span>D) Autonomous operation</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 3 */}
                        <div className="question-item" data-question-number="3">
                          <h4 className="question-title">3. What is the primary purpose of the Department of Education's Central Office as outlined in RA No. 9155?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="a" 
                                checked={quizAnswers.q3 === 'a'}
                                onChange={() => handleQuizAnswer('q3', 'a')}
                              />
                              <span>A) To directly manage local schools and classrooms.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="b" 
                                checked={quizAnswers.q3 === 'b'}
                                onChange={() => handleQuizAnswer('q3', 'b')}
                              />
                              <span>B) To exercise overall authority and supervision over the department's operations and mandate.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="c" 
                                checked={quizAnswers.q3 === 'c'}
                                onChange={() => handleQuizAnswer('q3', 'c')}
                              />
                              <span>C) To handle only the financial aspects of the education system.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q3" 
                                value="d" 
                                checked={quizAnswers.q3 === 'd'}
                                onChange={() => handleQuizAnswer('q3', 'd')}
                              />
                              <span>D) To oversee only the national sports programs in schools.</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 4 */}
                        <div className="question-item" data-question-number="4">
                          <h4 className="question-title">4. Which of the following is NOT a specific function of the Department of Education's Central Office as described?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="a" 
                                checked={quizAnswers.q4 === 'a'}
                                onChange={() => handleQuizAnswer('q4', 'a')}
                              />
                              <span>A) Set overall education agenda, directions, and policies.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="b" 
                                checked={quizAnswers.q4 === 'b'}
                                onChange={() => handleQuizAnswer('q4', 'b')}
                              />
                              <span>B) Oversee the operations of individual classrooms daily.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="c" 
                                checked={quizAnswers.q4 === 'c'}
                                onChange={() => handleQuizAnswer('q4', 'c')}
                              />
                              <span>C) Formulate systems and standards for national adoption.</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q4" 
                                value="d" 
                                checked={quizAnswers.q4 === 'd'}
                                onChange={() => handleQuizAnswer('q4', 'd')}
                              />
                              <span>D) Build partnerships with LGUs and NGOs.</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 5 */}
                        <div className="question-item" data-question-number="5">
                          <h4 className="question-title">5. What was the primary goal of Republic Act No. 9155, issued in August 2001?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="a" 
                                checked={quizAnswers.q5 === 'a'}
                                onChange={() => handleQuizAnswer('q5', 'a')}
                              />
                              <span>A) To centralize the governance of education at the national level</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="b" 
                                checked={quizAnswers.q5 === 'b'}
                                onChange={() => handleQuizAnswer('q5', 'b')}
                              />
                              <span>B) To establish the authority and accountability of various levels of the Department of Education and decentralize governance</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="c" 
                                checked={quizAnswers.q5 === 'c'}
                                onChange={() => handleQuizAnswer('q5', 'c')}
                              />
                              <span>C) To reduce the number of schools and learning centers in the country</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q5" 
                                value="d" 
                                checked={quizAnswers.q5 === 'd'}
                                onChange={() => handleQuizAnswer('q5', 'd')}
                              />
                              <span>D) To eliminate the Department of Education and replace it with a new agency</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 6 */}
                        <div className="question-item" data-question-number="6">
                          <h4 className="question-title">6. What was the main purpose of Executive Order No. 366 issued in October 2004?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="a" 
                                checked={quizAnswers.q6 === 'a'}
                                onChange={() => handleQuizAnswer('q6', 'a')}
                              />
                              <span>A) To expand the functions of the Department of Education</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="b" 
                                checked={quizAnswers.q6 === 'b'}
                                onChange={() => handleQuizAnswer('q6', 'b')}
                              />
                              <span>B) To focus government efforts on core services and improve efficiency through rationalization of agencies and functions</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="c" 
                                checked={quizAnswers.q6 === 'c'}
                                onChange={() => handleQuizAnswer('q6', 'c')}
                              />
                              <span>C) To increase the budget of the Department of Education</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q6" 
                                value="d" 
                                checked={quizAnswers.q6 === 'd'}
                                onChange={() => handleQuizAnswer('q6', 'd')}
                              />
                              <span>D) To establish new schools across the country</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 7 */}
                        <div className="question-item" data-question-number="7">
                          <h4 className="question-title">7. What was the primary basis for the development of the rationalized organizational structures and staffing patterns in the Department of Education (DepEd)?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="a" 
                                checked={quizAnswers.q7 === 'a'}
                                onChange={() => handleQuizAnswer('q7', 'a')}
                              />
                              <span>A) The personal preferences of the Department heads</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="b" 
                                checked={quizAnswers.q7 === 'b'}
                                onChange={() => handleQuizAnswer('q7', 'b')}
                              />
                              <span>B) A thorough study by the DepEd Change Management Team (CMT) on current structures, functions, staffing, education reforms, and policies</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="c" 
                                checked={quizAnswers.q7 === 'c'}
                                onChange={() => handleQuizAnswer('q7', 'c')}
                              />
                              <span>C) Random organizational changes to improve aesthetics</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q7" 
                                value="d" 
                                checked={quizAnswers.q7 === 'd'}
                                onChange={() => handleQuizAnswer('q7', 'd')}
                              />
                              <span>D) International education standards without regard to local policies</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 8 */}
                        <div className="question-item" data-question-number="8">
                          <h4 className="question-title">8. Which organizational strand in the DepEd focuses on ensuring the delivery of a relevant, responsive, and effective basic education curriculum?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="a" 
                                checked={quizAnswers.q8 === 'a'}
                                onChange={() => handleQuizAnswer('q8', 'a')}
                              />
                              <span>A) Strategic Management</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="b" 
                                checked={quizAnswers.q8 === 'b'}
                                onChange={() => handleQuizAnswer('q8', 'b')}
                              />
                              <span>B) Governance and Operations</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="c" 
                                checked={quizAnswers.q8 === 'c'}
                                onChange={() => handleQuizAnswer('q8', 'c')}
                              />
                              <span>C) Curriculum and Instruction</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q8" 
                                value="d" 
                                checked={quizAnswers.q8 === 'd'}
                                onChange={() => handleQuizAnswer('q8', 'd')}
                              />
                              <span>D) Legal and Legislative Affairs</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 9 */}
                        <div className="question-item" data-question-number="9">
                          <h4 className="question-title">9. Which of the following is NOT a function of the Schools Division Office (SDO)?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="a" 
                                checked={quizAnswers.q9 === 'a'}
                                onChange={() => handleQuizAnswer('q9', 'a')}
                              />
                              <span>A) Implementation of the education agenda and policies</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="b" 
                                checked={quizAnswers.q9 === 'b'}
                                onChange={() => handleQuizAnswer('q9', 'b')}
                              />
                              <span>B) Management of the curriculum implementation</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="c" 
                                checked={quizAnswers.q9 === 'c'}
                                onChange={() => handleQuizAnswer('q9', 'c')}
                              />
                              <span>C) Conducting national examinations for all students</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q9" 
                                value="d" 
                                checked={quizAnswers.q9 === 'd'}
                                onChange={() => handleQuizAnswer('q9', 'd')}
                              />
                              <span>D) Building communities of schools and learning centers</span>
                            </label>
                          </div>
                        </div>

                        {/* Question 10 */}
                        <div className="question-item" data-question-number="10">
                          <h4 className="question-title">10. How are Schools Division Offices (SDOs) categorized?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="a" 
                                checked={quizAnswers.q10 === 'a'}
                                onChange={() => handleQuizAnswer('q10', 'a')}
                              />
                              <span>A) By geographic location only</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="b" 
                                checked={quizAnswers.q10 === 'b'}
                                onChange={() => handleQuizAnswer('q10', 'b')}
                              />
                              <span>B) By size classification: small, medium, or large</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="c" 
                                checked={quizAnswers.q10 === 'c'}
                                onChange={() => handleQuizAnswer('q10', 'c')}
                              />
                              <span>C) By the number of students served</span>
                            </label>
                            <label className="option-label">
                              <input 
                                type="radio" 
                                name="q10" 
                                value="d" 
                                checked={quizAnswers.q10 === 'd'}
                                onChange={() => handleQuizAnswer('q10', 'd')}
                              />
                              <span>D) By the level of technology used in the schools</span>
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="quiz-actions">
                        <button className="quiz-button secondary" onClick={handleReviewAnswers}>Review Answers</button>
                        <button className="quiz-button primary" onClick={handleSubmitQuiz}>Submit Quiz</button>
                      </div>

                      {/* Quiz Results Modal */}
                      {showQuizResults && quizScore !== null && (
                        <div className="quiz-results-overlay">
                          <div className="quiz-results-modal">
                            <div className="quiz-results-content">
                              <div className="quiz-results-icon">
                                {quizScore >= 80 ? '🎉' : quizScore >= 60 ? '👍' : '📚'}
                              </div>
                              <h3 className="quiz-results-title">
                                {quizScore >= 80 ? 'Excellent!' : quizScore >= 60 ? 'Good Job!' : 'Keep Learning!'}
                              </h3>
                              <div className="quiz-score-display">
                                <span className="quiz-score-number">{quizScore}%</span>
                                <span className="quiz-score-label">Score</span>
                              </div>
                              <div className="quiz-meta">
                                <span className="quiz-pass">Passing: 80%</span>
                                <span className="quiz-attempts">Attempt: {Math.min(quizAttempts, 3)} out of 3</span>
                              </div>
                              <p className="quiz-results-message">
                                {quizScore >= 80 
                                  ? 'Congratulations! You have successfully completed the quiz with an excellent score.'
                                  : quizScore >= 60 
                                  ? 'Well done! You have a good understanding of the material.'
                                  : 'Don\'t worry! Review the course materials and try again to improve your score.'
                                }
                              </p>
                              {quizScore >= 80 && (
                                <div className="quiz-claim-note">
                                  You may now claim the certificate.
                                </div>
                              )}
                              <div className="quiz-results-actions">
                                {quizScore >= 80 && (
                                  <button className="quiz-button primary" onClick={() => {
                                    setCertificateUnlocked(true)
                                    setShowQuizResults(false)
                                    setActiveTab('progress')
                                  }}>
                                    Claim Certificate
                                  </button>
                                )}
                                {quizScore < 80 && (
                                  <button className="quiz-button primary" onClick={() => {
                                    setShowQuizResults(false)
                                    setQuizScore(null)
                                    setQuizAnswers({})
                                    setQuizProgress(0)
                                  }}>
                                    Retake Quiz
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Attempts Exceeded Modal */}
                      {showAttemptsExceeded && (
                        <div className="quiz-results-overlay">
                          <div className="quiz-results-modal">
                            <div className="quiz-results-content">
                              <div className="quiz-results-icon">⚠️</div>
                              <h3 className="quiz-results-title">Maximum Attempts Reached</h3>
                              <p className="quiz-results-message">
                                That course progress will go back to zero and the quiz tab will be disabled.
                              </p>
                              <div className="quiz-results-actions">
                                <button className="quiz-button primary" onClick={handleAttemptsExceededConfirm}>Confirm</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className={`quiz-container ${Object.keys(quizAnswers).length === 15 ? 'quiz-completed' : ''}`}>
                      <div className="quiz-instructions">
                        <h4>Instructions:</h4>
                        <ul>
                          <li>Answer all questions to the best of your ability</li>
                          <li>Read each question carefully before selecting your answer</li>
                          <li>You can review and change your answers before submitting</li>
                          <li>Click "Submit Quiz" when you're ready to complete the assessment</li>
                        </ul>
                      </div>
                      <div className="quiz-progress">
                        <div className="quiz-progress-bar">
                          <div className="quiz-progress-fill" style={{ width: `${(Object.keys(quizAnswers).length/15)*100}%` }}></div>
                        </div>
                        <div className="quiz-progress-text">{Object.keys(quizAnswers).length} of 15 questions answered</div>
                      </div>
                      <div className="quiz-questions">
                        {/* C2 Q1-5 */}
                        <div className="question-item" data-question-number="1">
                          <h4 className="question-title">1. What is the primary purpose of the Philippine Educational Placement Test (PEPT)?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input type="radio" name="c2q1" value="a" checked={quizAnswers.c2q1 === 'a'} onChange={() => handleQuizAnswer('c2q1','a')} />
                              <span>a) To accelerate students to higher grades</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q1" value="b" checked={quizAnswers.c2q1 === 'b'} onChange={() => handleQuizAnswer('c2q1','b')} />
                              <span>b) To establish that students have met learning standards for specific grade levels</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q1" value="c" checked={quizAnswers.c2q1 === 'c'} onChange={() => handleQuizAnswer('c2q1','c')} />
                              <span>c) To replace the annual standardized testing</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q1" value="d" checked={quizAnswers.c2q1 === 'd'} onChange={() => handleQuizAnswer('c2q1','d')} />
                              <span>d) To evaluate teacher performance</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="2">
                          <h4 className="question-title">2. Which agency oversees the issuance of the Certificate of Rating (COR) for the PEPT?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input type="radio" name="c2q2" value="a" checked={quizAnswers.c2q2 === 'a'} onChange={() => handleQuizAnswer('c2q2','a')} />
                              <span>a) Department of the Interior and Local Government</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q2" value="b" checked={quizAnswers.c2q2 === 'b'} onChange={() => handleQuizAnswer('c2q2','b')} />
                              <span>b) Bureau of Education Assessment (BEA)</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q2" value="c" checked={quizAnswers.c2q2 === 'c'} onChange={() => handleQuizAnswer('c2q2','c')} />
                              <span>c) Civil Service Commission</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q2" value="d" checked={quizAnswers.c2q2 === 'd'} onChange={() => handleQuizAnswer('c2q2','d')} />
                              <span>d) Department of Foreign Affairs</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="3">
                          <h4 className="question-title">3. How long does it typically take to process the online request for a Certificate of Rating (COR) via the online system?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input type="radio" name="c2q3" value="a" checked={quizAnswers.c2q3 === 'a'} onChange={() => handleQuizAnswer('c2q3','a')} />
                              <span>a) 1 day</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q3" value="b" checked={quizAnswers.c2q3 === 'b'} onChange={() => handleQuizAnswer('c2q3','b')} />
                              <span>b) 3 days</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q3" value="c" checked={quizAnswers.c2q3 === 'c'} onChange={() => handleQuizAnswer('c2q3','c')} />
                              <span>c) 5 days</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q3" value="d" checked={quizAnswers.c2q3 === 'd'} onChange={() => handleQuizAnswer('c2q3','d')} />
                              <span>d) 7 days</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="4">
                          <h4 className="question-title">4. Which of the following is NOT a requirement for onsite PEPT registration for new applicants?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input type="radio" name="c2q4" value="a" checked={quizAnswers.c2q4 === 'a'} onChange={() => handleQuizAnswer('c2q4','a')} />
                              <span>a) Original and photocopy of the permanent school record</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q4" value="b" checked={quizAnswers.c2q4 === 'b'} onChange={() => handleQuizAnswer('c2q4','b')} />
                              <span>b) Original birth certificate authenticated by PSA or Local Civil Registrar</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q4" value="c" checked={quizAnswers.c2q4 === 'c'} onChange={() => handleQuizAnswer('c2q4','c')} />
                              <span>c) Two recent 1x1 ID pictures with name tags</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q4" value="d" checked={quizAnswers.c2q4 === 'd'} onChange={() => handleQuizAnswer('c2q4','d')} />
                              <span>d) A letter of recommendation from the school principal</span>
                            </label>
                          </div>
                        </div>

                        <div className="question-item" data-question-number="5">
                          <h4 className="question-title">5. What is the fee for retaking the PEPT?</h4>
                          <div className="question-options">
                            <label className="option-label">
                              <input type="radio" name="c2q5" value="a" checked={quizAnswers.c2q5 === 'a'} onChange={() => handleQuizAnswer('c2q5','a')} />
                              <span>a) Php 100</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q5" value="b" checked={quizAnswers.c2q5 === 'b'} onChange={() => handleQuizAnswer('c2q5','b')} />
                              <span>b) Php 150</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q5" value="c" checked={quizAnswers.c2q5 === 'c'} onChange={() => handleQuizAnswer('c2q5','c')} />
                              <span>c) Php 200</span>
                            </label>
                            <label className="option-label">
                              <input type="radio" name="c2q5" value="d" checked={quizAnswers.c2q5 === 'd'} onChange={() => handleQuizAnswer('c2q5','d')} />
                              <span>d) Php 250</span>
                            </label>
                          </div>
                        </div>

                        {/* TODO: insert Q6-15 here next */}
                      </div>
                      <div className="quiz-actions">
                        <button className="quiz-button secondary" onClick={handleReviewAnswersCourse2}>Review Answers</button>
                        <button className="quiz-button primary" onClick={handleSubmitQuizCourse2}>Submit Quiz</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="tab-content progress-content">
                <div className="content-card">
                  <h3 className="content-title">Certificate of Completion</h3>
                  <div className="certificate-card" id="certificate-area">
                    <img src={depedLogo} alt="DepEd Seal" className="certificate-seal" />
                    <div className="certificate-frame">
                      <div className="certificate-ribbon">
                        <span className="ribbon-text">Certificate of Completion</span>
                      </div>
                      <div className="certificate-header">
                        <img src={depedLogo} alt="DepEd Logo" className="cert-logo" />
                        <div className="cert-org">Department of Education</div>
                        <div className="cert-subtitle">Professional Development Learning System</div>
                      </div>
                      <div className="certificate-body">
                        <div className="cert-text">This certifies that</div>
                        <div className="cert-recipient">Your Name</div>
                        <div className="cert-text">has successfully completed</div>
                        <div className="cert-course">{courseData.title}</div>
                        <div className="cert-meta">
                          <span>Completed on: {new Date().toLocaleDateString()}</span>
                          <span>Duration: {courseData.duration}</span>
                        </div>
                      </div>
                      <div className="certificate-footer">
                        <div className="cert-signatures">
                          <div className="cert-signature">
                            <div className="line"></div>
                            <div className="label">{courseData.instructor || 'Course Instructor'}</div>
                          </div>
                          <div className="cert-signature">
                            <div className="line"></div>
                            <div className="label">Division Superintendent</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="cert-actions no-print">
                    <button className="download-pdf-button" onClick={handlePrintCertificate}>🖨️ Print</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="tab-content resources-content">
                <div className="content-card">
                  <h3 className="content-title">Course Resources</h3>
                    <aside className="side-hints progress-hints no-print" role="note" aria-live="polite">
                      <h4 className="hints-title">Progress</h4>
                      <div className="ph-bar">
                        <div className="ph-fill" style={{ width: `${effectiveProgress}%` }}></div>
                      </div>
                      <div className="ph-value">{effectiveProgress}%</div>
                      <div className="ph-instruction">
                        {effectiveProgress < 100 ? (
                          <span className="instruction-text">Complete to proceed to quiz</span>
                        ) : (
                          <span className="instruction-complete">✓ Ready for quiz!</span>
                        )}
                      </div>
                    </aside>
                    {showHints && (
                      <aside className="side-hints" role="note" aria-live="polite">
                        <button className="hints-close" aria-label="Close hints" onClick={() => setShowHints(false)}>×</button>
                        <h4 className="hints-title">Tips</h4>
                        <ul className="hints-list">
                          <li>Complete fields in order; the next unlocks after the current.</li>
                          <li>Your progress updates automatically as you type.</li>
                          <li>You can return anytime and continue where you stopped.</li>
                          <li>Quiz unlocks when Resources reach 100% completion.</li>
                        </ul>
                      </aside>
                    )}
                  
                    {/* Congratulations Popup */}
                    {courseId === '1' && showCongratulations && (
                      <div className="congratulations-popup">
                        <div className="congratulations-content">
                          <div className="congratulations-icon">🎉</div>
                          <h3 className="congratulations-title">Congratulations!</h3>
                          <p className="congratulations-message">
                            You have successfully completed all resources! You can now proceed to the Quiz section.
                          </p>
                          <button className="congratulations-button" onClick={handleProceedToQuiz}>
                            Proceed to Quiz
                          </button>
                          <button className="congratulations-close" onClick={() => setShowCongratulations(false)}>
                            ×
                          </button>
                        </div>
                      </div>
                    )}
                  
                  
                  
                  {courseId !== '2' && (
                  /* Course Content Section */
                  <div className="course-content-section">
                    
                    <div className="course-content">
                      <div className="course-cover">
                        <img src={course1Cover} alt="Course 1 Cover - The DepEd Non-Teaching Personnel" className="course-cover-img" />
                      </div>
                      <div className="content-page">
                        <h3 className="page-title">Course 1: The DepEd Non-Teaching Personnel</h3>
                        
                        <div className="introduction-section">
                          <h4 className="section-heading">Introduction</h4>
                          <p className="welcome-text">
                            WELCOME TO COURSE 1 of the Non-Teaching Personnel Induction Program. This course introduces you to the Department of Education and its organizational structures, including the specific roles of the different bureaus, offices, and units. It also presents relevant laws and administrative processes surrounding teachers' roles, responsibilities, and rights. Lastly, this course orients NTP's on the salaries, incentives, and other benefits of DepEd teachers.
                          </p>
                        </div>
                        
                        <div className="session-section">
                          <h4 className="session-title">Session 1: The Philippine Public Education System</h4>
                          <div className="key-topic">
                            <h5 className="topic-title">Key Topic 1: Historical Perspective of the Philippine Educational System</h5>
                            <p className="topic-content">
                              As part of the Department of Education, it is essential to be knowledgeable about the history and background of the organization. In doing so, you will be able to know how the department came about and what changes took place in response to the challenges of the times. Read the article found in the DepEd website and process your understanding through the activity below. You can access the website through this link: <a href="https://www.deped.gov.ph/about-deped/history/" target="_blank" rel="noopener noreferrer" className="external-link">https://www.deped.gov.ph/about-deped/history/</a>
                            </p>
                          </div>
                        </div>
                        
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1:</h4>
                          <p className="task-description">
                            Identify the turning points in the history of public education in the Philippines. The pre-colonial era and the Spanish colonial period are already done for you.
                          </p>
                          
                          <div className="task-table-container">
                            <h5 className="table-title">Stages of Development</h5>
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Stages of Development<br/><span className="header-subtitle">(What are the different time periods identified in the article?)</span></div>
                                <div className="header-cell">Events<br/><span className="header-subtitle">(What are the educational developments brought by this time period?)</span></div>
                                <div className="header-cell">Implications<br/><span className="header-subtitle">(How does this affect the succeeding public education system?)</span></div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">Pre-colonial Period</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows="3"
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows="3"
                                  ></textarea>
                                </div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">Spanish Colonial Period</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows="3"
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows="3"
                                  ></textarea>
                                </div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">American Colonial Rule</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows="3"
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows="3"
                                  ></textarea>
                                </div>
                              </div>
                              
                              <div className="table-row">
                                <div className="table-cell">Contemporary Society (Third Republic-Present)</div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter educational developments..."
                                    rows="3"
                                  ></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea 
                                    className="table-input" 
                                    placeholder="Enter implications..."
                                    rows="3"
                                  ></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 4 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Key Topic 3: The Governance of Basic Education Act</h5>
                            <p className="topic-content">
                              The Republic Act No. 9155, otherwise known as the Governance of Basic Education Act of 2001, renames the Department of Education, Culture and Sports to Department of Education (DepEd). The law also serves as a framework decentralizing governance to the field and making the schools and learning centers (LCs) the “heart of the education system.” It promotes the principle of shared governance which recognizes that every unit in the Department of Education has a particular role, task, and responsibility inherent in the office and for which it is principally accountable for outcomes.
                            </p>
                            <p className="topic-content">
                              To carry out the goals of the department, the DepEd has organized itself into two major structural components:
                            </p>
                            <ul className="topic-content">
                              <li>the Central Office that maintains the overall administration of basic education at the national level; and</li>
                              <li>the Field Offices - the regions, divisions, schools, and LCs – that are responsible for the regional and local coordination and administration of the Department’s mandate.</li>
                            </ul>
                            <p className="topic-content">
                              The governance of basic education shall begin at the Central Office (CO) and will be transmitted to the Field Offices where the policy and principle for the governance of basic education shall be translated into programs, projects, and services developed, adopted, and offered to fit local needs. Thus, the principles of accountability and transparency shall be operationalized in the performance of functions and responsibilities in these offices.
                            </p>
                          </div>
                        </div>

                        {/* Page 5 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Read the excerpt from the RA No. 9155</h5>
                            <p className="topic-content"><strong>SEC. 3. Purposes and Objectives. –</strong> The purposes and objectives of this Act are:</p>
                            <ul className="topic-content">
                              <li>to provide the framework for the governance of basic education, which shall set the general directions for educational policies and standards and establish authority, accountability, and responsibility for achieving higher learning outcomes;</li>
                              <li>to define roles and responsibilities of, and provide resources to, the field offices which shall implement educational programs, projects, and services in communities they serve;</li>
                              <li>to make schools and learning centers the most important vehicle for the teaching and learning of national values and for developing in the Filipino learners love of country and pride in its rich heritage;</li>
                              <li>to ensure that schools and learning centers receive the kind of focused attention they deserve and that educational programs, projects, and services take into account the interests of all members of the community;</li>
                              <li>to enable the schools and learning centers to reflect the values of the community by allowing teachers/ learning facilitators and other staff to have the flexibility to serve the needs of the learners;</li>
                              <li>to encourage local initiatives for the improvement of schools and learning centers and to provide the means by which these improvements may be achieved and sustained; and</li>
                              <li>to establish schools and learning centers as facilities where school children are able to learn a range of core competencies prescribed for elementary and high school education programs or where the out-of-school youth and adult learners are provided alternative learning programs and receive accreditation for at least the equivalent of a high school education.</li>
                            </ul>
                          </div>
                        </div>

                        {/* Page 6 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Key Topic 1: The DepEd Management Structure</h5>
                            <p className="topic-content">
                              The Department of Education is organized to enable the department to carry on its true mandate as stipulated in RA No. 9155 otherwise known as the Governance of Basic Education Act of 2001.
                            </p>
                            <p className="topic-content">
                              The Department of Education’s Central Office shall exercise overall authority and supervision over the operations of the department and the attainment of its mandate. Specifically, the office is designated to:
                            </p>
                            <ul className="topic-content">
                              <li>set overall education agenda, directions, and policies;</li>
                              <li>formulate systems and standards for national adoption;</li>
                              <li>perform investment programming;</li>
                              <li>articulate national frameworks to guide the organization in the performance of its core functions and the provision of support;</li>
                              <li>oversee quality assurance and performance accountability; and</li>
                              <li>build partnerships with the Local Government Units (LGUs) & Non-Governmental Organizations (NGOs).</li>
                            </ul>
                            <p className="topic-content">
                              Study the DepEd Organizational Structure by visiting the DepEd website: <a href="https://www.deped.gov.ph/about-deped/central-office/" target="_blank" rel="noopener noreferrer" className="external-link">https://www.deped.gov.ph/about-deped/central-office/</a>.
                            </p>
                          </div>
                        </div>

                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1: Policy Reading</h4>
                          <div className="key-topic">
                            <h5 className="topic-title">A. The DepEd Rationalization Program</h5>
                            <p className="topic-content">
                              The DepEd Rationalization Program is an effort to efficiently maximize the department’s functions so it can focus on attaining its vision, mission, objectives, and its core business—education.
                            </p>
                            <p className="topic-content">
                              For DepEd to focus on its core business, there is a need to reiterate the goals of the DepEd Rationalization Plan concerning the different organization levels of the department. The goals are as follows:
                            </p>
                            <ul className="topic-content">
                              <li>have a more efficient and effective central office that focuses on policy making, standards- setting, and overall leadership of the department;</li>
                              <li>have a re-engineered regional office that focuses on localization of policies, performs quality assurance, and fulfills its duties as the technical support hub of its divisions; and</li>
                              <li>have a re-engineered division office that focuses on field leadership and supervision to better support the schools in delivering education services to the learners.</li>
                            </ul>
                            <p className="topic-content">
                              The DepEd Rationalization Program, is one of the key steps undertaken by the Department to better manage the implementation of the K to 12 Basic Education Program.
                            </p>
                          </div>
                        </div>

                        {/* Page 7 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">The NTP Induction Program - Core Course 1</h5>
                            <h5 className="topic-title">B. New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education</h5>
                            <p className="topic-content">
                              The DepEd Order No. 52, s. 2015, also known as the New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education has the following purpose:
                            </p>
                            <ul className="topic-content">
                              <li>(a) focusing government efforts on the exercise of its fundamental functions of establishing and providing the appropriate social, political, and economic environment within which development can prosper;</li>
                              <li>(b) transforming the bureaucracy into an effective and efficient institution for the delivery of core public services; and</li>
                              <li>(c) ensuring the long-term sustainability of core government services through resource mobilization and cost-effective public expenditure management.</li>
                            </ul>
                            <p className="topic-content">
                              Study the DepEd Central Office Organizational Structure and read the following excerpt from DepEd Order No. 52, s. 2015. After reading, answer the following questions. You may answer each question in 3-5 sentences.
                            </p>
                            <p className="topic-content">
                              You may access DepEd Order no. 52, s. 2015 through this link: 
                              <a href="https://www.deped.gov.ph/wp-content/uploads/2015/10/DO_s2015_52.pdf" target="_blank" rel="noopener noreferrer" className="external-link"> https://www.deped.gov.ph/wp-content/uploads/2015/10/DO_s2015_52.pdf</a>
                            </p>
                            <h5 className="topic-title">Background</h5>
                            <ol className="topic-content">
                              <li>
                                In August 2001, Republic Act No. 9155, An Act Instituting A Framework of Governance for Basic Education, Establishing Authority and Accountability, Renaming the Department of Education, Culture and Sports as the Department of Education, and for Other Purposes, otherwise known as the Governance of Basic Education Act of 2001, was issued. It provided a framework for the governance of education, decentralizing governance to the field, and making the schools and learning centers the heart of the education system. The law also established the authority and accountability of the various organization levels of the Department of Education (DepEd).
                              </li>
                              <li>
                                In October 2004, Executive Order No. 366 (EO 366, s. 2004), Directing A Strategic Review of the Operations and Organizations of the Executive Branch and Providing Options and Incentives for Government Employees Who May Be Affected by the Rationalization of the Functions and Agencies of the Executive Branch, was issued. According to Section 2 of the said EO, the initiative aimed to: (a) focus government efforts and resources on its vital/core service; and (b) improve the quality and efficiency of government services delivery by eliminating/ minimizing overlaps and duplication, and improving agency performance through the rationalization of service delivery and support systems, and organization structure and staffing (Section 2, EO 366, s. 2004).
                              </li>
                              <li>
                                In December 2011, DepEd embarked on the review and revision of its Rationalization Plan (RP) based on RA No. 9155 and long-term reforms needed in the education sector to respond to fast-changing demands of the local and global environment.
                              </li>
                              <li>
                                On November 15, 2013, the DepEd Rationalization Plan (RP) was approved by the Department of Budget and Management (DBM). The approval included the rationalized structure and staffing pattern of offices at the central, regional, and schools division levels.
                              </li>
                            </ol>
                          </div>
                        </div>

                        {/* Page 8 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h5 className="topic-title">Rationale of the Organizational Structures</h5>
                            <ol className="topic-content">
                              <li>
                                The rationalized organizational structures and staffing patterns were a result of the thorough study of the DepEd Change Management Team (CMT) on the current structures, functions, and staffing complement of the DepEd offices vis-à-vis the long-term education reforms, requirements of the learners and the changing environment, and national government policies.
                              </li>
                              <li>
                                The approved organizational structures are consistent with the provisions of RA No. 9155 in applying the principles of decentralization and shared governance to ensure accountability and relevance to the context, and development needs of the learners and stakeholders of the various organizational levels.
                              </li>
                              <li>
                                In developing the organizational structures, the DepEd CMT also identified the themes or organizational strands common to all levels of the Department. These organizational strands reflect the similarity of functions and objectives of offices and units. The organizational strands are as follows:
                              </li>
                            </ol>
                            <ol className="topic-content">
                              <li>
                                <strong>Office of the Secretary</strong><br/>
                                The Office of the Secretary (OSec) provides overall leadership and direction at the national level. Attached and support agencies to DepEd are included under the OSec.
                              </li>
                              <li>
                                <strong>Curriculum and Instruction</strong><br/>
                                This strand ensures that the organization focuses on the delivery of a relevant, responsive, and effective basic education curriculum around which all other strands and offices provide support.
                              </li>
                              <li>
                                <strong>Strategic Management</strong><br/>
                                This strand enables the organization to focus on long-term directions and interface with the internal and external environment and stakeholders.
                              </li>
                              <li>
                                <strong>Governance and Operations</strong><br/>
                                This strand ensures the capacity of the organization to continuously improve and be strategic in managing the environment for which “teaching and learning” takes place.
                              </li>
                              <li>
                                <strong>Legal and Legislative Affairs</strong><br/>
                                This strand enhances the capacity of the organization to deal with legal matters and to be proactive in moving forward its legislative agenda.
                              </li>
                              <li>
                                <strong>Finance and Administration</strong><br/>
                                This strand ensures the efficiency to support the organization as a whole to focus on its core business and thus attain its targets through the provision of finance and administrative services.
                              </li>
                            </ol>
                          </div>
                        </div>

                        {/* Page 9 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Reflective Questions</h4>
                          <div className="open-question-section">
                            <div className="question-item">
                              <label className="question-label">
                                1. Why is there a need to rationalize and restructure the Department of Education?
                              </label>
                              <textarea
                                className="question-input"
                                placeholder="Type your answer here (3–5 sentences recommended)..."
                                rows="5"
                              ></textarea>
                            </div>
                            <div className="question-item">
                              <label className="question-label">
                                2. In what ways can the restructured DepEd, through the Rationalization Program, help you as a DepEd personnel and a public-school teacher?
                              </label>
                              <textarea
                                className="question-input"
                                placeholder="Type your answer here (3–5 sentences recommended)..."
                                rows="5"
                              ></textarea>
                            </div>
                          </div>
                        </div>

                        {/* Page 10 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 2: Identification</h4>
                          <p className="task-description">
                            Read the following scenarios and determine what particular DepEd organizational strand promotes and/or helps address the following scenarios.
                          </p>
                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Scenario</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{textAlign: 'left'}}>
                                  Mrs. Jeanne is an Administrative Officer II assigned to a remote barrio school who is dedicated to providing support and administrative tasks to the school in a geographically isolated community in her province.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the DepEd organizational strand..." rows="6"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="6"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{textAlign: 'left'}}>
                                  Ms. Jonnalyn is a permanent NTP who is facing financial challenges. Once her prior loans were paid, she directly proceeds to take out another loan. The cycle of financial debt goes on.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the DepEd organizational strand..." rows="6"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="6"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{textAlign: 'left'}}>
                                  Nanette is an NTP in a low-lying school. One day, during a heavy rainfall, she was advised of class cancellations and calmly assessed the situation before she directed the class to go home.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the DepEd organizational strand..." rows="6"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="6"></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 11 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h4 className="session-title">Session 3: The DepEd Regional Office and Schools Division Offices</h4>
                            <p className="topic-content">
                              The DepEd Regional Office works with the LGUs and educational stakeholders to develop a policy framework that reflects the needs, opportunities, and aspirations of the regional community. It provides overall field leadership to schools divisions by setting regional policy directions, standards, and strategies consistent with the national framework for the development and management of programs and projects relevant to the socio-cultural context of the region. Thus, it is responsible and accountable for building a community of schools divisions and their continuous development in order to create a collective effort to achieve the region’s goals. Specifically, the DepEd Regional Office:
                            </p>
                            <ul className="topic-content">
                              <li>sets Regional agenda, directions, and policies to address the context and needs of the region;</li>
                              <li>localizes curriculum;</li>
                              <li>adapts to or adopt the national policies, programs, and standards;</li>
                              <li>manages the Department’s mandate at the regional level and Quality Assurance;</li>
                              <li>provides technical assistance to schools’ divisions;</li>
                              <li>manages program investment and equitable allocation of resources; and</li>
                              <li>establishes and manages partnerships.</li>
                            </ul>
                            <p className="topic-content">
                              The regional offices are categorized based on size classification and shall be classified as small, medium, or large. Hence, the Organizational Structure of the Regional Office is presented in Figure 2 on the next page.
                            </p>
                          </div>
                        </div>

                        {/* Page 12 */}
                        <div className="figure-section">
                          <img 
                            src={regionalDirectorImg} 
                            alt="Organizational Structure of the Regional Office" 
                            className="figure-img" 
                          />
                          <div className="figure-caption">
                            <div>Fig. 1. Organizational Structure of the Regional Office</div>
                            <div>DO 52, s. 2015, New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education</div>
                          </div>
                        </div>

                        {/* Page 13 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1: Identification</h4>
                          <p className="task-description">
                            Read each general function and identify its functional division in the Regional Office. Choose the correct answer from the choices below.
                          </p>

                          <div className="key-topic">
                            <h5 className="topic-title">Choices</h5>
                            <ul className="topic-content">
                              <li>A. Quality Assurance</li>
                              <li>B. Office of the Regional Director</li>
                              <li>C. Field Technical Assistance (FTA)</li>
                              <li>D. Human Resource Development</li>
                              <li>E. Curriculum & Learning Management</li>
                              <li>F. Education Support Services</li>
                              <li>G. Policy, Planning & Research</li>
                              <li>H. Finance</li>
                              <li>I. Administrative</li>
                            </ul>
                          </div>

                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Function</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  1. To ensure access, promote equity, and improve the quality of basic education in the regions and the school’s divisions by taking the lead in policy and direction setting, standard-setting and enforcement, partnership building, and networking with stakeholders of education, and by effectively and efficiently managing the financial, human, and physical resources of the region.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  3. To support the delivery of basic education programs, projects, and needed resources to the school’s divisions in order to create an environment conducive to learning and ensure learner readiness to learn through: School Health and Nutrition, Education Facilities, and Program &amp; Services (DRRM, School Sports, Guidance &amp; Counselling).
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  4. To coordinate and integrate the provision of technical assistance (TA) to schools’ divisions with the purpose of facilitating the delivery of quality basic education and creating an enabling environment for schools and learning centers.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  5. To ensure compliance with standards of quality basic education by assessing, monitoring, and evaluating the region and school’s division performances to inform decision making and guide policy directions in the region toward continuous improvement.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  6. To facilitate the implementation of education plans, policies, and standards in all areas of basic education in the region through the conduct of research studies and maintenance of Regional Education Planning and Data Management Systems.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  7. To ensure competent personnel and staff in the regional and schools division offices through efficient and effective training towards professional competencies and organizational performance.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  8. To provide the regional office with efficient, economical and effective services relating to personnel, records, receipt of correspondence, supplies, equipment, collection, disbursement, security and custody of property, and reportorial work to oversight agencies.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  9. To provide advice to the Regional Director on the financial resource of the region and provide services in budgeting, accounting, reporting, and coordinating with government oversight agencies.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Type the letter (A–I) and division name..." rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 14 */}
                        <div className="session-section">
                          <div className="key-topic">
                            <h4 className="session-title">Key Topic 3: The Schools Division Office (SDO)</h4>
                            <p className="topic-content">
                              As the frontline office of the Department for the management of basic education delivery, the SDO supervises schools and learning centers, which are the direct implementers of educational programs for learner development. It also supervises the implementation of the set policies and programs in the schools and learning centers and provides technical support to the schools and LCs. Specifically, the SDO’s functions include:
                            </p>
                            <ul className="topic-content">
                              <li>implementation of the education agenda and policies;</li>
                              <li>management of the curriculum implementation;</li>
                              <li>provision for instructional supervision;</li>
                              <li>building of communities of schools and LCs;</li>
                              <li>offering of technical assistance to schools/LCs;</li>
                              <li>execution of equitable distribution of resources; and</li>
                              <li>establishment and management of partnerships.</li>
                            </ul>
                            <p className="topic-content">
                              The SDOs are categorized based on size classification and shall be classified as small, medium, or large. The Organizational Structure of the SDO is presented in Figure 2 on the next page.
                            </p>
                          </div>
                        </div>

                        {/* Page 15 */}
                        <div className="figure-section">
                          <img 
                            src={divisionOfficeImg} 
                            alt="Organizational Structure of the Division Office" 
                            className="figure-img" 
                          />
                          <div className="figure-caption">
                            <div>Fig. 2. Organizational Structure of the Division Office</div>
                            <div>DO 52, s. 2015, New Organizational Structures of the Central, Regional, and Schools Division Offices of the Department of Education</div>
                          </div>
                        </div>

                        {/* Page 16 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 2: Scenario Analysis</h4>
                          <p className="task-description">
                            Read each statement. Write <strong>CID</strong> if the scenario/concern is Curriculum Implementation Division-related or <strong>SGOD</strong> if it is Schools Governance and Operations Division-related.
                          </p>
                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Questions</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Alyssa (AO-2) conducted and finished writing her action research in the conduct of their Continuous Improvement Plan (CIP) in eradicating the number of non-numerates in their school. She submitted it to the SDO for assessment.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="CID or SGOD" rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Mr. Michael is the schools’ DRRM Coordinator. He prepares and submits situation reports to the SDO on any hazard affecting the school operations such as flood, conflict, fire, among others, and provides real-time updates to the SDO.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="CID or SGOD" rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Mr. Melvin (Admin Assistant II) is assigned as the Room Examiner in the conduct of the National Achievement Test. He checks if the Room Examiners adhere to the instructions in the Examiner’s Handbook.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="CID or SGOD" rows="4"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="4"></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Page 17 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Optional Task: Reflection</h4>
                          <p className="task-description">Reflect and answer the following questions:</p>
                          <div className="open-question-section">
                            <div className="question-item">
                              <label className="question-label">
                                1. What is the relevance of knowing the DepEd organizational structure and school processes to the performance of your duties as a teacher?
                              </label>
                              <textarea className="question-input" rows="6" placeholder="Type your reflection here..."></textarea>
                            </div>
                            <div className="question-item">
                              <label className="question-label">
                                2. Why should a NTP know who to approach in addressing concerns related to his or her duties?
                              </label>
                              <textarea className="question-input" rows="6" placeholder="Type your reflection here..."></textarea>
                            </div>
                          </div>
                        </div>

                        {/* Page 18 */}
                        <div className="figure-section">
                          <img 
                            src={orgaShsImg} 
                            alt="Organizational Structure of a Large Stand-alone Senior High School" 
                            className="figure-img" 
                          />
                          <div className="figure-caption">
                            <div>Fig. 3. Organizational Structure of a Large Stand-alone Senior High School</div>
                            <div>DO 19, s. 2016, Guidelines on the Organizational Structures and Staffing Patterns of Stand-alone and Integrated Public Senior High School (SHS)</div>
                          </div>
                        </div>

                        {/* Page 19 */}
                        <div className="required-task-section">
                          <h4 className="task-title">Required Task 1: Policy Reading</h4>
                          <p className="task-description">
                            Read through the DepEd Order No. 19, s. 2016 on Guidelines on the Organizational Structures and Staffing Patterns of Stand-alone and Integrated Public Senior High School (SHS) and read the following scenarios to identify the services provided and its function in the schools and learning centers. Determine the teaching or the non-teaching staff who does the service portrayed.
                          </p>
                          <p className="task-description">
                            You may access the DepEd Orders through this link: 
                            <a href="https://www.deped.gov.ph/orders/do-19-s-2016" target="_blank" rel="noopener noreferrer" className="external-link"> https://www.deped.gov.ph/orders/do-19-s-2016</a>
                          </p>
                          <div className="task-table-container">
                            <div className="task-table">
                              <div className="table-header">
                                <div className="header-cell">Scenario</div>
                                <div className="header-cell">Answers</div>
                                <div className="header-cell">Feedback</div>
                              </div>

                              <div className="table-row">
                                <div className="table-cell" style={{ textAlign: 'left' }}>
                                  Mr. Leo creates activities to make sure that learners and teachers access the place where reading materials and learning resources are kept. He also crafts a schedule of the classes that could visit the place. He coordinates with the School Head for the selection, acquisition, organization, and maintenance of reference and reading materials.
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Identify the staff position and service/function..." rows="8"></textarea>
                                </div>
                                <div className="table-cell">
                                  <textarea className="table-input" placeholder="Provide feedback or justification..." rows="8"></textarea>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    
                  </div>
                  )}
                  
                  {/* PDF Viewer Section */}
                  <div className="pdf-viewer-section">
                    <h4 className="pdf-title">PDF Version</h4>
                  <div className="pdf-container">
                      <iframe
                      src={`${courseData.pdf}#toolbar=1&navpanes=1&scrollbar=1`}
                        title="Course PDF"
                        className="pdf-iframe"
                        width="100%"
                        height="600"
                      />
                    </div>
                    <div className="pdf-actions">
                      <a 
                      href={courseData.pdf} 
                        download="DepEd-Non-Teaching-Personnel-Course.pdf"
                        className="download-pdf-button"
                      >
                        📥 Download PDF
                      </a>
                      <button 
                      onClick={() => window.open(courseData.pdf, '_blank')}
                        className="open-pdf-button"
                      >
                        🔗 Open in New Tab
                      </button>
                    </div>
                  </div>
                  {courseId === '2' && (
                  <div className="course-content-section">
                    <div className="course-content">
                      <div className="content-page">
                        <h3 className="page-title">Course 2 Activities</h3>

                        <div className="session-section">
                          <h4 className="section-heading">1. Explain the importance of having a Citizen’s Charter in a government agency like the Department of Education. How does it benefit the public and improve service delivery?</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">2. Describe the process a student or parent should follow to request a Certificate of Rating (COR) for the PEPT through the online system. Include the steps involved and the necessary requirements.</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">3. Discuss the role of the Records Division in the Department of Education. How does their online system improve efficiency and accessibility for the public?</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">4. Analyze the significance of transparency and accountability in government services, particularly in the issuance of documents such as certificates, permits, or reports. Use examples from the Department of Education’s services.</h4>
                          <textarea className="question-input" rows={8} placeholder="Write your answer here..."></textarea>
                        </div>

                        <div className="session-section">
                          <h4 className="section-heading">5. Imagine you are a school administrator advising a parent about the procedures for requesting official documents from the Department of Education. Write a brief guide explaining the steps, requirements, and expected processing time.</h4>
                          <textarea className="question-input" rows={10} placeholder="Write your answer here..."></textarea>
                        </div>
                      </div>
                    </div>
                  </div>
                  )}
                  
                  <div className="resources-list">
                    {courseData.resources.map((resource: any, index: number) => (
                      <div key={index} className="resource-item">
                        <div className="resource-icon">
                          {resource.type === 'PDF' && '📄'}
                          {resource.type === 'Video' && '🎥'}
                          {resource.type === 'Template' && '📋'}
                          {resource.type === 'Guide' && '📖'}
                        </div>
                        <div className="resource-info">
                          <h4 className="resource-name">{resource.name}</h4>
                          <span className="resource-type">{resource.type}</span>
                        </div>
                        <div className="resource-size">
                          {resource.size}
                        </div>
                        <button className="download-button">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          
        </div>
      </main>
    </div>
  )
}

export default CourseDetails
