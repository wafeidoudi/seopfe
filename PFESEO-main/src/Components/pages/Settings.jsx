import React, { useState, useEffect } from 'react';
import Header from "../Header";
import { getProfile, updateProfile, changePassword } from "../../services/userApi";
import { 
  User, Building2, Mail, Lock, Eye, EyeOff, Save, 
  AlertCircle, CheckCircle, Loader2, BarChart3, ChevronDown, ChevronUp
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('analysis');
  
  // ========== ANALYSIS PREFERENCES STATE ==========
  const [analysisPrefs, setAnalysisPrefs] = useState({
    technical: true,
    content: true,
    ux: true,
    popularity: false,
    aiAgents: true
  });
  
  const [analysisResults, setAnalysisResults] = useState({});
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [currentAnalyzingCategory, setCurrentAnalyzingCategory] = useState(null);
  const [prefsSaved, setPrefsSaved] = useState(false);
  const [prefsSaving, setPrefsSaving] = useState(false);
  
  const [notifications, setNotifications] = useState({
    analysisComplete: true,
    criticalIssues: true,
    weeklySummary: false,
    productUpdates: true
  });
  
  const [profile, setProfile] = useState({
    full_name: '',
    email: '',
    company: ''
  });
  
  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });
  
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });
  
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

  // ========== ANALYSIS CATEGORIES CONFIG ==========
  const analysisCategories = [
    { 
      key: 'technical', 
      icon: 'fa-wrench', 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      title: 'Technical SEO Analysis', 
      desc: 'Scan for technical issues, performance, and Core Web Vitals',
      scoreLabel: 'Score Technique'
    },
    { 
      key: 'content', 
      icon: 'fa-file-lines', 
      color: 'text-emerald-600', 
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      title: 'Content Analysis', 
      desc: 'Evaluate keyword optimization, readability, and content quality',
      scoreLabel: 'Score Contenu'
    },
    { 
      key: 'ux', 
      icon: 'fa-paintbrush', 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      title: 'UX / UI Analysis', 
      desc: 'Check navigation clarity, mobile usability, and accessibility',
      scoreLabel: 'Score UX/UI'
    },
    { 
      key: 'popularity', 
      icon: 'fa-star', 
      color: 'text-orange-600', 
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      title: 'Popularity / Off-Page SEO', 
      desc: 'Analyze domain authority, backlinks, and social presence',
      scoreLabel: 'Score Popularité'
    },
    { 
      key: 'aiAgents', 
      icon: 'fa-robot', 
      color: 'text-indigo-600', 
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      title: 'AI Agent Insights', 
      desc: 'Enable intelligent agents to provide recommendations',
      scoreLabel: 'Score IA'
    },
  ];

  // ========== TOGGLE ANALYSIS PREFERENCE ==========
  const toggleAnalysis = async (key) => {
    const newValue = !analysisPrefs[key];
    setAnalysisPrefs(prev => ({ ...prev, [key]: newValue }));
    
    // Si on active une catégorie, simuler une analyse partielle
    if (newValue) {
      simulateCategoryAnalysis(key);
    } else {
      // Si on désactive, supprimer les résultats
      setAnalysisResults(prev => {
        const updated = { ...prev };
        delete updated[key];
        return updated;
      });
    }
  };

  // ========== SIMULATE CATEGORY ANALYSIS ==========
  const simulateCategoryAnalysis = (categoryKey) => {
    setCurrentAnalyzingCategory(categoryKey);
    
    // Simuler un délai d'analyse
    setTimeout(() => {
      const mockResults = {
        technical: {
          score: Math.floor(Math.random() * 30) + 65,
          issues: [
            { severity: 'critical', message: 'Missing meta descriptions on 3 pages' },
            { severity: 'high', message: 'Slow server response time (2.3s)' },
            { severity: 'medium', message: 'Missing alt text on 12 images' }
          ],
          recommendations: [
            'Add unique meta descriptions to all pages',
            'Enable Gzip compression on server',
            'Implement lazy loading for images'
          ]
        },
        content: {
          score: Math.floor(Math.random() * 25) + 70,
          issues: [
            { severity: 'high', message: 'Keyword density too low on main page' },
            { severity: 'medium', message: 'Readability score below target' }
          ],
          recommendations: [
            'Increase keyword usage in H1 and first paragraph',
            'Break long paragraphs into smaller chunks',
            'Add more internal links between related content'
          ]
        },
        ux: {
          score: Math.floor(Math.random() * 20) + 75,
          issues: [
            { severity: 'medium', message: 'Mobile menu not accessible' },
            { severity: 'low', message: 'Button contrast ratio insufficient' }
          ],
          recommendations: [
            'Implement responsive mobile navigation',
            'Increase color contrast to WCAG AA standard',
            'Add skip-to-content link for accessibility'
          ]
        },
        popularity: {
          score: Math.floor(Math.random() * 35) + 55,
          issues: [
            { severity: 'high', message: 'Low domain authority (DA 15)' },
            { severity: 'medium', message: 'Only 12 referring domains' }
          ],
          recommendations: [
            'Build quality backlinks from industry sites',
            'Create shareable content for social media',
            'Guest post on reputable blogs in your niche'
          ]
        },
        aiAgents: {
          score: Math.floor(Math.random() * 15) + 80,
          issues: [
            { severity: 'low', message: 'AI insights not fully optimized' }
          ],
          recommendations: [
            'Enable advanced AI recommendations',
            'Configure custom AI analysis parameters',
            'Review AI-generated action items weekly'
          ]
        }
      };

      setAnalysisResults(prev => ({
        ...prev,
        [categoryKey]: mockResults[categoryKey]
      }));
      setCurrentAnalyzingCategory(null);
    }, 1500);
  };

  // ========== RUN FULL ANALYSIS ==========
  const runFullAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setAnalysisResults({});
    
    const activeCategories = analysisCategories.filter(c => analysisPrefs[c.key]);
    const total = activeCategories.length;
    
    for (let i = 0; i < total; i++) {
      const cat = activeCategories[i];
      setCurrentAnalyzingCategory(cat.key);
      setAnalysisProgress(Math.round((i / total) * 100));
      
      // Simuler délai par catégorie
      await new Promise(r => setTimeout(r, 800));
      
      const mockResults = {
        technical: { score: Math.floor(Math.random() * 30) + 65, issues: [{ severity: 'critical', message: 'Missing meta descriptions' }, { severity: 'high', message: 'Slow response time' }], recommendations: ['Add meta descriptions', 'Optimize server response'] },
        content: { score: Math.floor(Math.random() * 25) + 70, issues: [{ severity: 'high', message: 'Low keyword density' }], recommendations: ['Increase keyword usage', 'Improve readability'] },
        ux: { score: Math.floor(Math.random() * 20) + 75, issues: [{ severity: 'medium', message: 'Mobile menu issue' }], recommendations: ['Fix mobile navigation', 'Improve contrast'] },
        popularity: { score: Math.floor(Math.random() * 35) + 55, issues: [{ severity: 'high', message: 'Low domain authority' }], recommendations: ['Build backlinks', 'Create shareable content'] },
        aiAgents: { score: Math.floor(Math.random() * 15) + 80, issues: [{ severity: 'low', message: 'AI not optimized' }], recommendations: ['Enable advanced AI', 'Configure parameters'] }
      };

      setAnalysisResults(prev => ({
        ...prev,
        [cat.key]: mockResults[cat.key]
      }));
    }
    
    setAnalysisProgress(100);
    setCurrentAnalyzingCategory(null);
    setIsAnalyzing(false);
  };

  // ========== SAVE PREFERENCES ==========
  const handleSavePreferences = async () => {
    setPrefsSaving(true);
    try {
      // await updateAnalysisPreferences(analysisPrefs); // API call
      await new Promise(r => setTimeout(r, 800)); // Simulation
      setPrefsSaved(true);
      setTimeout(() => setPrefsSaved(false), 3000);
    } catch (err) {
      console.error('Failed to save preferences');
    }
    setPrefsSaving(false);
  };

  // ========== HELPER: SCORE COLOR ==========
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100 border-green-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 border-yellow-200';
    return 'text-red-600 bg-red-100 border-red-200';
  };

  const getScoreBarColor = (score) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-red-500',
      high: 'bg-orange-500',
      medium: 'bg-yellow-500',
      low: 'bg-blue-400'
    };
    return colors[severity] || 'bg-gray-400';
  };

  // ========== TOGGLE EXPAND CATEGORY ==========
  const toggleExpand = (key) => {
    setExpandedCategory(expandedCategory === key ? null : key);
  };

  // ========== EXISTING FUNCTIONS ==========
  const toggleNotification = (key) => {
    setNotifications(prev => ({...prev, [key]: !prev[key]}));
  };

  const ToggleSwitch = ({ checked, onChange, disabled = false }) => (
    <label className={`relative inline-flex items-center ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
      <input 
        type="checkbox" 
        checked={checked} 
        onChange={onChange} 
        disabled={disabled}
        className="sr-only peer" 
      />
      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
    </label>
  );

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfile();
      setProfile({
        full_name: data.full_name || '',
        email: data.email || '',
        company: data.company || ''
      });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load profile' });
    }
    setLoadingProfile(false);
  };

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      await updateProfile({
        full_name: profile.full_name,
        email: profile.email,
        company: profile.company
      });
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to update profile' });
    }
    setSaving(false);
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    setPasswordMessage({ type: '', text: '' });

    if (passwordData.new_password !== passwordData.confirm_password) {
      setPasswordMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    if (passwordData.new_password.length < 8) {
      setPasswordMessage({ type: 'error', text: 'Password must be at least 8 characters' });
      return;
    }

    setPasswordSaving(true);
    try {
      await changePassword(passwordData.current_password, passwordData.new_password);
      setPasswordMessage({ type: 'success', text: 'Password changed successfully!' });
      setPasswordData({ current_password: '', new_password: '', confirm_password: '' });
    } catch (err) {
      setPasswordMessage({ type: 'error', text: err.message || 'Failed to change password' });
    }
    setPasswordSaving(false);
  };

  // ========== RENDER ==========
  return (
    <div>
      <Header />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your analysis preferences, notifications, and account settings</p>
      </div>

      <div className="flex gap-8">
        {/* Settings Sidebar */}
        <div className="w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-24">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">General</div>
              
              <button 
                onClick={() => setActiveTab('analysis')}
                className={`w-full flex items-center px-3 py-2 rounded-lg font-medium ${activeTab === 'analysis' ? 'bg-blue-50 text-primary' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <i className="fa-solid fa-sliders mr-3 text-sm"></i>
                Analysis Preferences
              </button>
              
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-6 mb-3">Account</div>
              
              <button 
                onClick={() => setActiveTab('account')}
                className={`w-full flex items-center px-3 py-2 rounded-lg font-medium ${activeTab === 'account' ? 'bg-blue-50 text-primary' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <i className="fa-solid fa-user mr-3 text-sm"></i>
                Account Details
              </button>
              
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-6 mb-3">Advanced</div>
              
              <button 
                onClick={() => setActiveTab('integrations')}
                className={`w-full flex items-center px-3 py-2 rounded-lg font-medium ${activeTab === 'integrations' ? 'bg-blue-50 text-primary' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <i className="fa-solid fa-plug mr-3 text-sm"></i>
                Integrations
              </button>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          
          {/* ========== ANALYSIS PREFERENCES - DYNAMIC ========== */}
          {activeTab === 'analysis' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Analysis Preferences</h2>
                <p className="text-sm text-gray-600">Customize what aspects of your website to analyze</p>
              </div>

              {/* Bouton Analyse Complète */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">Run Full Analysis</h3>
                    <p className="text-sm text-gray-600">Analyze all enabled categories at once</p>
                  </div>
                  <button
                    onClick={runFullAnalysis}
                    disabled={isAnalyzing || !Object.values(analysisPrefs).some(Boolean)}
                    className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="w-4 h-4" />
                        Run Analysis
                      </>
                    )}
                  </button>
                </div>
                
                {/* Barre de progression globale */}
                {isAnalyzing && (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">{analysisProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-primary h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${analysisProgress}%` }}
                      />
                    </div>
                    {currentAnalyzingCategory && (
                      <p className="text-xs text-gray-500 mt-1">
                        Analyzing: {analysisCategories.find(c => c.key === currentAnalyzingCategory)?.title}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Liste des catégories avec résultats dynamiques */}
              <div className="space-y-4">
                {analysisCategories.map((item) => {
                  const hasResult = analysisResults[item.key];
                  const isLoading = currentAnalyzingCategory === item.key;
                  const isExpanded = expandedCategory === item.key;
                  
                  return (
                    <div 
                      key={item.key} 
                      className={`border rounded-xl transition-all duration-200 ${
                        hasResult ? item.borderColor : 'border-gray-200'
                      } ${hasResult ? item.bgColor : 'bg-white'}`}
                    >
                      {/* Ligne principale */}
                      <div className="flex items-start justify-between p-5">
                        <div className="flex-1">
                          <div className="flex items-center mb-1">
                            <i className={`fa-solid ${item.icon} ${item.color} mr-2 text-lg`}></i>
                            <h3 className="font-semibold text-gray-900">{item.title}</h3>
                            
                            {/* Badge score */}
                            {hasResult && (
                              <span className={`ml-3 px-2.5 py-0.5 text-xs font-bold rounded-full border ${getScoreColor(analysisResults[item.key].score)}`}>
                                {analysisResults[item.key].score}/100
                              </span>
                            )}
                            
                            {/* Indicateur de chargement */}
                            {isLoading && (
                              <span className="ml-3 flex items-center text-xs text-blue-600">
                                <Loader2 className="w-3 h-3 animate-spin mr-1" />
                                Analyzing...
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                          
                          {/* Barre de score miniature */}
                          {hasResult && (
                            <div className="mt-2 flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 rounded-full h-1.5 max-w-[200px]">
                                <div 
                                  className={`h-1.5 rounded-full transition-all duration-500 ${getScoreBarColor(analysisResults[item.key].score)}`}
                                  style={{ width: `${analysisResults[item.key].score}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-500">
                                {analysisResults[item.key].issues.length} issues · {analysisResults[item.key].recommendations.length} recommendations
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-3 ml-4">
                          {/* Bouton expand si résultats */}
                          {hasResult && (
                            <button
                              onClick={() => toggleExpand(item.key)}
                              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition"
                            >
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                          )}
                          
                          <ToggleSwitch 
                            checked={analysisPrefs[item.key]} 
                            onChange={() => toggleAnalysis(item.key)} 
                            disabled={isAnalyzing}
                          />
                        </div>
                      </div>

                      {/* Détails expandables */}
                      {isExpanded && hasResult && (
                        <div className="px-5 pb-5 border-t border-gray-200/50 animate-fadeIn">
                          {/* Score détaillé */}
                          <div className="mt-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700">{item.scoreLabel}</span>
                              <span className={`text-lg font-bold ${getScoreColor(analysisResults[item.key].score).split(' ')[0]}`}>
                                {analysisResults[item.key].score}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div 
                                className={`h-2.5 rounded-full transition-all duration-500 ${getScoreBarColor(analysisResults[item.key].score)}`}
                                style={{ width: `${analysisResults[item.key].score}%` }}
                              />
                            </div>
                          </div>

                          {/* Issues */}
                          {analysisResults[item.key].issues.length > 0 && (
                            <div className="mt-4">
                              <h4 className="text-sm font-semibold text-gray-900 mb-2">Issues Detected</h4>
                              <div className="space-y-2">
                                {analysisResults[item.key].issues.map((issue, idx) => (
                                  <div key={idx} className="flex items-start gap-2 p-2.5 bg-white/70 rounded-lg">
                                    <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${getSeverityColor(issue.severity)}`} />
                                    <div className="flex-1">
                                      <p className="text-sm text-gray-700">{issue.message}</p>
                                      <span className="text-xs text-gray-400 capitalize">{issue.severity}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Recommendations */}
                          {analysisResults[item.key].recommendations.length > 0 && (
                            <div className="mt-4">
                              <h4 className="text-sm font-semibold text-gray-900 mb-2">AI Recommendations</h4>
                              <div className="space-y-2">
                                {analysisResults[item.key].recommendations.map((rec, idx) => (
                                  <div key={idx} className="flex items-start gap-2 p-2.5 bg-white/70 rounded-lg">
                                    <i className="fa-solid fa-lightbulb text-yellow-500 mt-0.5 text-xs" />
                                    <p className="text-sm text-gray-700">{rec}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Save Preferences */}
              <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                <button 
                  onClick={handleSavePreferences}
                  disabled={prefsSaving}
                  className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                >
                  {prefsSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Preferences'
                  )}
                </button>
                
                {prefsSaved && (
                  <span className="text-sm text-green-600 flex items-center animate-fadeIn">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Preferences saved!
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Notification Settings</h2>
                <p className="text-sm text-gray-600">Control how and when you receive updates</p>
              </div>

              <div className="space-y-5">
                {[
                  { key: 'analysisComplete', title: 'Analysis Complete', desc: 'Get notified when your SEO analysis is complete' },
                  { key: 'criticalIssues', title: 'Critical Issues Detected', desc: 'Alert me when critical SEO issues are found' },
                  { key: 'weeklySummary', title: 'Weekly Summary Reports', desc: 'Receive weekly email summaries of your SEO progress' },
                  { key: 'productUpdates', title: 'Product Updates & Tips', desc: 'Stay updated with new features and SEO best practices' },
                ].map((item) => (
                  <div key={item.key} className="flex items-start justify-between pb-5 border-b border-gray-200 last:border-0 last:pb-0">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                    <ToggleSwitch 
                      checked={notifications[item.key]} 
                      onChange={() => toggleNotification(item.key)} 
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium transition shadow-sm">
                  Save Notification Settings
                </button>
              </div>
            </div>
          )}

          {/* Account Details */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              {/* Profile Info */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">Account Details</h2>
                  <p className="text-sm text-gray-600">Manage your personal information</p>
                </div>

                {message.text && (
                  <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${
                    message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    {message.text}
                  </div>
                )}

                {loadingProfile ? (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                      <div className="relative">
                        <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="full_name"
                          value={profile.full_name}
                          onChange={handleProfileChange}
                          placeholder="Your full name"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          name="email"
                          value={profile.email}
                          onChange={handleProfileChange}
                          placeholder="your@email.com"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Company / Organization</label>
                      <div className="relative">
                        <Building2 className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="company"
                          value={profile.company}
                          onChange={handleProfileChange}
                          placeholder="Optional"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={handleSaveProfile}
                        disabled={saving}
                        className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                      >
                        {saving ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <Save className="w-4 h-4" />
                        )}
                        {saving ? 'Saving...' : 'Update Account'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Change Password */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">Change Password</h2>
                  <p className="text-sm text-gray-600">Update your password for security</p>
                </div>

                {passwordMessage.text && (
                  <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${
                    passwordMessage.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {passwordMessage.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    {passwordMessage.text}
                  </div>
                )}

                <form onSubmit={handleSavePassword} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Current Password</label>
                    <div className="relative">
                      <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword.current ? "text" : "password"}
                        name="current_password"
                        value={passwordData.current_password}
                        onChange={handlePasswordChange}
                        placeholder="Enter current password"
                        required
                        className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword({ ...showPassword, current: !showPassword.current })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">New Password</label>
                    <div className="relative">
                      <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword.new ? "text" : "password"}
                        name="new_password"
                        value={passwordData.new_password}
                        onChange={handlePasswordChange}
                        placeholder="Min. 8 characters"
                        required
                        minLength={8}
                        className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword({ ...showPassword, new: !showPassword.new })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Confirm New Password</label>
                    <div className="relative">
                      <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword.confirm ? "text" : "password"}
                        name="confirm_password"
                        value={passwordData.confirm_password}
                        onChange={handlePasswordChange}
                        placeholder="Repeat new password"
                        required
                        className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword({ ...showPassword, confirm: !showPassword.confirm })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={passwordSaving}
                      className="px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 font-medium transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                    >
                      {passwordSaving ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                      {passwordSaving ? 'Changing...' : 'Change Password'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Integrations */}
          {activeTab === 'integrations' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Integrations</h2>
                <p className="text-sm text-gray-600">Connect with third-party tools and services (optional)</p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: 'fa-google', color: 'bg-blue-100 text-blue-600', name: 'Google Search Console', desc: 'Import search performance data', connected: false },
                  { icon: 'fa-google', color: 'bg-orange-100 text-orange-600', name: 'Google Analytics', desc: 'Sync traffic and behavior data', connected: false },
                  { icon: 'fa-key', color: 'bg-gray-100 text-gray-700', name: 'API Access', desc: 'Generate API keys for custom integrations', connected: true, special: true },
                ].map((integration, idx) => (
                  <div key={idx} className={`p-5 border-2 ${integration.special ? 'border-green-200 bg-green-50' : 'border-gray-200'} rounded-lg`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <div className={`w-12 h-12 ${integration.color} rounded-lg flex items-center justify-center mr-4`}>
                          <i className={`${idx < 2 ? 'fa-brands' : 'fa-solid'} ${integration.icon} text-2xl`}></i>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{integration.name}</h3>
                          <p className="text-sm text-gray-600">{integration.desc}</p>
                        </div>
                      </div>
                      <button className={`px-4 py-2 ${integration.special ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50' : 'text-primary border border-primary hover:bg-blue-50'} rounded-lg font-medium transition text-sm`}>
                        {integration.special ? 'Manage Keys' : 'Connect'}
                      </button>
                    </div>
                    {integration.special && (
                      <div className="text-xs text-green-700 font-medium">
                        <i className="fa-solid fa-circle-info mr-1"></i>
                        Advanced feature - Documentation available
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
};

export default Settings;