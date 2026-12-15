import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ChevronLeft, Send } from 'lucide-react';
import { ProblemService } from '../../api/problemApi';
import type { ProblemDetailDto, SubmissionResultDto } from '../../types/problem';
import { SUPPORTED_LANGUAGES } from '../../language/language';
import { CodeEditor } from '../../component/playground/CodeEditor'; // Ensure this path is correct for your structure
import './ProblemDetailPage.css';

export function ProblemDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [problem, setProblem] = useState<ProblemDetailDto | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [language, setLanguage] = useState(SUPPORTED_LANGUAGES[0]);
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResultDto | null>(null);

  // 1. Fetch the problem
  useEffect(() => {
    const fetchProblem = async () => {
      if (!slug) return;
      console.log("6. 🔥 Fetching problem for slug:", slug);
      try {
        const data = await ProblemService.getProblemBySlug(slug);
        console.log("7. PROBLEM DATA RECEIVED:", data);
        setProblem(data);
      } catch (error) {
        console.error('Failed to load problem', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProblem();
  }, [slug]);

  // 2. Update the code when the problem loads OR when the language changes
  useEffect(() => {
    if (problem) {
      try {
        // Parse the JSON string from the database (e.g. {"java": "class Solution..."})
        const parsedStarterCode = problem.starterCode 
          ? JSON.parse(problem.starterCode) 
          : {};
        console.log("8. PARSED STARTER CODE:", parsedStarterCode);
        const languageCode = parsedStarterCode[language.id];
        console.log(`9. CODE FOR ${language.id}:`, languageCode);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCode(languageCode || language.templateCode);
      } catch (error) {
        console.error("Failed to parse starter code JSON", error);
        setCode(language.templateCode); // Fallback
      }
    }
  }, [language, problem]);

  const handleSubmit = async () => {
    if (!slug) return;
    setIsSubmitting(true);
    setResult(null);
    try {
      const res = await ProblemService.submitSolution(slug, {
        code,
        languageId: language.id,
      });
      setResult(res);
    } catch (error) {
      console.error('Submission failed', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !problem) return <div className="loading-state">Loading...</div>;

  return (
    <div className="problem-detail-container">
      {/* LEFT PANE */}
      <div className="problem-desc-pane">
        <button className="back-btn" onClick={() => navigate('/problems')}>
          <ChevronLeft size={16} /> Back to Problems
        </button>
        
        <h1>{problem.title}</h1>
        <span className={`difficulty-pill ${problem.difficulty?.toLowerCase() || 'easy'}`}>
          {problem.difficulty}
        </span>

        <div className="markdown-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {problem.description}
          </ReactMarkdown>
        </div>

        <div className="test-cases-section">
          <h3>Examples:</h3>
          {(problem.publicTestCases || []).map((tc, i) => (
            <div key={i} className="example-box">
              <strong>Input:</strong> <code>{tc.input}</code><br/>
              <strong>Output:</strong> <code>{tc.expectedOutput}</code>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANE */}
      <div className="problem-editor-pane">
        <div className="editor-toolbar">
          <select 
            className="lang-select"
            value={language.id}
            onChange={(e) => {
              const lang = SUPPORTED_LANGUAGES.find(l => l.id === e.target.value);
              if (lang) setLanguage(lang);
            }}
          >
            {SUPPORTED_LANGUAGES.map(lang => (
              <option key={lang.id} value={lang.id}>{lang.name}</option>
            ))}
          </select>

          <button className="submit-btn" onClick={handleSubmit} disabled={isSubmitting}>
            <Send size={14} />
            {isSubmitting ? 'Judging...' : 'Submit'}
          </button>
        </div>

        <div className="editor-wrapper">
          <CodeEditor
            language={language}
            value={code}
            onChange={setCode}
            settings={{ theme: 'nucleus-dark', fontSize: 14, tabSize: 4, wordWrap: 'on', minimap: false, keybinding: 'standard', autoCloseBrackets: 'always' }}
          />
        </div>

        <div className="result-console">
          {!result && !isSubmitting && <span className="placeholder">Click Submit to run against hidden test cases.</span>}
          {isSubmitting && <span className="loading-text">Running tests...</span>}
          {result && (
            <div className={`result-summary ${result.accepted ? 'accepted' : 'wrong'}`}>
              <h3>{result.status?.replace('_', ' ')}</h3>
              <p>Passed {result.passedTestCases} / {result.totalTestCases} test cases</p>
              {result.executionTimeMs && <p>Runtime: {result.executionTimeMs} ms</p>}
              
              <div className="test-results-list">
                {(result.results || []).map((r, i) => (
                  <div key={i} className={`test-result-item ${r.passed ? 'pass' : 'fail'}`}>
                    <strong>Test Case {i + 1}: {r.passed ? 'Passed' : 'Failed'}</strong>
                    {!r.passed && (
                      <div className="fail-details">
                        <div>Input: {r.input}</div>
                        <div>Expected: {r.expectedOutput}</div>
                        <div>Your Output: {r.actualOutput || '(Empty)'}</div>
                        {r.errorMessage && <div className="error-msg">{r.errorMessage}</div>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}