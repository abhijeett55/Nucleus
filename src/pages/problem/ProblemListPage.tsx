import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, PlayCircle } from 'lucide-react';
import { ProblemService } from '../../api/problemApi';
import type { ProblemListDto, TopicDto } from '../../types/problem';
import './ProblemListPage.css';

export function ProblemListPage() {
  const [topics, setTopics] = useState<TopicDto[]>([]);
  const [problems, setProblems] = useState<ProblemListDto[]>([]);
  const [activeTopic, setActiveTopic] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      console.log("🔥 Fetching problems and topics...");
      try {
        const [topicsData, problemsData] = await Promise.all([
          ProblemService.getTopics(),
          ProblemService.getAllProblems(),
        ]);
        console.log("4. TOPICS RECEIVED:", topicsData);
        console.log("5. PROBLEMS RECEIVED:", problemsData);
        setTopics(Array.isArray(topicsData) ? topicsData : []);
        setProblems(Array.isArray(problemsData) ? problemsData : []);
      } catch (error) {
        console.error('Failed to load problems', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProblems = activeTopic === 'all' 
    ? problems 
    : problems.filter(p => p.topicSlug === activeTopic);
    
  const getDifficultyColor = (diff: string) => {
    if (diff === 'EASY') return '#00b8a3'; // Updated green
    if (diff === 'MEDIUM') return '#ffc01e'; // Updated yellow
    return '#ff375f'; // Updated red
  };

  if (loading) return <div className="loading-state">Loading problems...</div>;

  return (
    <div className="problem-list-container">
      {/* Left Sidebar */}
      <div className="problem-sidebar">
        <h3>Topics</h3>
        <button 
          className={`topic-btn ${activeTopic === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTopic('all')}
        >
          All Problems
        </button>
        {topics.map(topic => (
          <button
            key={topic.id}
            className={`topic-btn ${activeTopic === topic.slug ? 'active' : ''}`}
            onClick={() => setActiveTopic(topic.slug)}
          >
            {topic.name}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="problem-content">
        <div className="problem-header">
          <h2>{activeTopic === 'all' ? 'All Problems' : topics.find(t => t.slug === activeTopic)?.name}</h2>
          <span>{filteredProblems.length} problems</span>
        </div>

        <div className="problem-table">
          <div className="problem-row problem-row-header">
            <span>Status</span>
            <span>Title</span>
            <span>Difficulty</span>
          </div>

          {filteredProblems.map(prob => (
            <div 
              key={prob.id} 
              className="problem-row"
              onClick={() => navigate(`/problems/${prob.slug}`)}
            >
              <span className="status-icon">
                {prob.status === 'SOLVED' && <CheckCircle2 size={16} color="#16a34a" />}
                {prob.status === 'ATTEMPTED' && <PlayCircle size={16} color="#ca8a04" />}
                {prob.status === 'TODO' && <Circle size={16} color="#6b7280" />}
              </span>
              <span className="problem-title">{prob.title}</span>
              <span className="difficulty" style={{ color: getDifficultyColor(prob.difficulty) }}>
                {prob.difficulty}
              </span>
            </div>
          ))}

          {filteredProblems.length === 0 && (
            <div className="empty-state">No problems found for this topic.</div>
          )}
        </div>
      </div>
    </div>
  );
}