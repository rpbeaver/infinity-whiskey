// ============================================
// INFINITY BOTTLE - REACT FRONTEND
// This connects to the PostgreSQL backend
// Save as: client/src/App.jsx
// ============================================

import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Configure API base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Lucide Icons as React components
const Camera = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
    <circle cx="12" cy="13" r="3"></circle>
  </svg>
);

const Plus = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const Droplet = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
  </svg>
);

const BarChart3 = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18"></path>
    <path d="M18 17V9"></path>
    <path d="M13 17V5"></path>
    <path d="M8 17v-3"></path>
  </svg>
);

const X = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const Check = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const AlertCircle = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

// Main App Component
function App() {
  const [bottles, setBottles] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [showAddManual, setShowAddManual] = useState(false);
  const [currentView, setCurrentView] = useState('bottle');

  // Fetch bottles from PostgreSQL via API
  const fetchBottles = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/bottles`);
      setBottles(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching bottles:', err);
      setError('Failed to load bottles. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stats`);
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  // Initial data load
  useEffect(() => {
    fetchBottles();
    fetchStats();
  }, []);

  // Calculate blend data
  const totalVolume = bottles.reduce((sum, b) => sum + parseFloat(b.volume || 0), 0);
  const blendData = bottles.map(b => ({
    ...b,
    percentage: totalVolume > 0 ? (parseFloat(b.volume) / totalVolume) * 100 : 0
  }));

  // Add bottle to database
  const addBottle = async (bottleData) => {
    try {
      await axios.post(`${API_BASE_URL}/bottles`, bottleData);
      await fetchBottles();
      await fetchStats();
      setShowCamera(false);
      setShowAddManual(false);
    } catch (err) {
      console.error('Error adding bottle:', err);
      alert('Failed to add bottle. Please try again.');
    }
  };

  // Remove bottle from database
  const removeBottle = async (id) => {
    if (!window.confirm('Are you sure you want to remove this bottle?')) {
      return;
    }
    
    try {
      await axios.delete(`${API_BASE_URL}/bottles/${id}`);
      await fetchBottles();
      await fetchStats();
    } catch (err) {
      console.error('Error removing bottle:', err);
      alert('Failed to remove bottle. Please try again.');
    }
  };

  if (loading && bottles.length === 0) {
    return (
      <div className="infinity-app">
        <div className="loading-state">
          <Droplet size={64} color="#d4a574" />
          <p>Loading your collection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="infinity-app">
      <div className="header">
        <h1>∞ Infinity Bottle</h1>
        <p>Your Bourbon Journey</p>
      </div>

      {error && (
        <div className="error-banner">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <div className="nav-tabs">
        <button 
          className={`nav-tab ${currentView === 'bottle' ? 'active' : ''}`}
          onClick={() => setCurrentView('bottle')}
        >
          <Droplet size={16} /> Bottle
        </button>
        <button 
          className={`nav-tab ${currentView === 'history' ? 'active' : ''}`}
          onClick={() => setCurrentView('history')}
        >
          History
        </button>
        <button 
          className={`nav-tab ${currentView === 'stats' ? 'active' : ''}`}
          onClick={() => setCurrentView('stats')}
        >
          <BarChart3 size={16} /> Stats
        </button>
      </div>

      {currentView !== 'stats' && (
        <div className="add-buttons">
          <button className="add-btn" onClick={() => setShowCamera(true)}>
            <Camera size={20} />
            Scan Label
          </button>
          <button className="add-btn" onClick={() => setShowAddManual(true)}>
            <Plus size={20} />
            Add Manual
          </button>
        </div>
      )}

      {currentView === 'bottle' && (
        <div className="bottle-view">
          <div className="bottle-container">
            <svg className="bottle-svg" viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#d4a574', stopOpacity: 0.8}} />
                  <stop offset="100%" style={{stopColor: '#8b4513', stopOpacity: 0.9}} />
                </linearGradient>
                <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{stopColor: 'rgba(212,165,116,0.3)', stopOpacity: 0.3}} />
                  <stop offset="50%" style={{stopColor: 'rgba(212,165,116,0.1)', stopOpacity: 0.1}} />
                  <stop offset="100%" style={{stopColor: 'rgba(212,165,116,0.3)', stopOpacity: 0.3}} />
                </linearGradient>
              </defs>
              <rect x="75" y="20" width="50" height="60" fill="url(#glassGradient)" stroke="#d4a574" strokeWidth="2" opacity="0.6"/>
              <rect x="40" y="80" width="120" height="300" rx="10" fill="url(#glassGradient)" stroke="#d4a574" strokeWidth="2" opacity="0.6"/>
              {totalVolume > 0 && (
                <rect 
                  x="42" 
                  y={380 - (totalVolume / 750 * 298)} 
                  width="116" 
                  height={totalVolume / 750 * 298} 
                  rx="8"
                  className="bottle-liquid"
                />
              )}
            </svg>

            <div className="volume-display">
              <h2>{totalVolume.toFixed(0)}</h2>
              <p>ml in bottle</p>
            </div>

            {bottles.length > 0 && (
              <div className="blend-composition">
                <h3>Current Blend</h3>
                <div className="blend-bar">
                  {blendData.map((bottle, idx) => (
                    <div 
                      key={bottle.id}
                      className="blend-segment"
                      style={{
                        width: `${bottle.percentage}%`,
                        background: `hsl(${30 + idx * 40}, 60%, ${40 + idx * 5}%)`
                      }}
                      title={`${bottle.name}: ${bottle.percentage.toFixed(1)}%`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {currentView === 'history' && (
        <div className="history-list">
          {bottles.length === 0 ? (
            <div className="empty-state">
              <Droplet size={64} />
              <p>No bottles added yet. Start your infinity bottle journey!</p>
            </div>
          ) : (
            bottles.map((bottle) => (
              <div key={bottle.id} className="history-item">
                <div className="history-header">
                  <h4>{bottle.name}</h4>
                  <span className="volume">{parseFloat(bottle.volume).toFixed(0)}ml</span>
                </div>
                <div className="history-details">
                  <div className="detail-item">
                    <div className="detail-label">Distillery</div>
                    {bottle.distillery || 'Unknown'}
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Proof</div>
                    {bottle.proof || 'N/A'}
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Age</div>
                    {bottle.age || 'NAS'}
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Date Added</div>
                    {new Date(bottle.created_at).toLocaleDateString()}
                  </div>
                </div>
                {bottle.notes && (
                  <p style={{marginTop: '1rem', fontSize: '0.9rem', color: '#b89968', fontStyle: 'italic'}}>
                    {bottle.notes}
                  </p>
                )}
                <button className="remove-btn" onClick={() => removeBottle(bottle.id)}>
                  Remove from History
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {currentView === 'stats' && (
        <div className="stats-view">
          <div className="stat-card">
            <h4>Total Bottles Added</h4>
            <div className="stat-value">
              {stats ? parseInt(stats.total_bottles) : bottles.length}
            </div>
          </div>
          <div className="stat-card">
            <h4>Total Volume</h4>
            <div className="stat-value">
              {stats ? parseFloat(stats.total_volume).toFixed(0) : totalVolume.toFixed(0)}ml
            </div>
          </div>
          <div className="stat-card">
            <h4>Average Proof</h4>
            <div className="stat-value">
              {stats ? parseFloat(stats.avg_proof).toFixed(1) : '0'}
            </div>
          </div>
          <div className="stat-card">
            <h4>Unique Distilleries</h4>
            <div className="stat-value">
              {stats ? parseInt(stats.unique_distilleries) : 0}
            </div>
          </div>
        </div>
      )}

      {showCamera && <CameraModal onClose={() => setShowCamera(false)} onCapture={addBottle} />}
      {showAddManual && <ManualAddModal onClose={() => setShowAddManual(false)} onSubmit={addBottle} />}
    </div>
  );
}

function CameraModal({ onClose, onCapture }) {
  const [capturedImage, setCapturedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageCapture = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      setCapturedImage(e.target.result);
      setIsAnalyzing(true);

      setTimeout(() => {
        const mockBottle = {
          name: "Buffalo Trace",
          distillery: "Buffalo Trace Distillery",
          proof: "90",
          age: "8 years",
          volume: 60,
          notes: "Detected from label scan"
        };
        onCapture(mockBottle);
        setIsAnalyzing(false);
      }, 2000);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="modal">
      <div className="modal-header">
        <h3>Scan Bottle Label</h3>
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
      </div>
      <div className="camera-view">
        {!capturedImage ? (
          <>
            <div className="camera-placeholder" onClick={() => fileInputRef.current?.click()}>
              <Camera size={64} color="#d4a574" />
              <p style={{color: '#b89968', textAlign: 'center'}}>
                Tap to capture or upload<br/>bourbon label
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageCapture}
              style={{display: 'none'}}
            />
          </>
        ) : (
          <>
            <img 
              src={capturedImage} 
              alt="Captured label" 
              style={{
                width: '100%',
                maxWidth: '400px',
                borderRadius: '16px',
                border: '2px solid #d4a574'
              }}
            />
            {isAnalyzing && (
              <div style={{
                marginTop: '2rem',
                textAlign: 'center',
                color: '#d4a574'
              }}>
                <div className="spinner" />
                <p>Analyzing label...</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ManualAddModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    distillery: '',
    proof: '',
    age: '',
    volume: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [dropdownOptions, setDropdownOptions] = useState({
    distilleries: [],
    proofValues: [],
    ageValues: []
  });
  const [showCustomFields, setShowCustomFields] = useState({
    distillery: false,
    proof: false,
    age: false
  });
  const [customValues, setCustomValues] = useState({
    distillery: '',
    proof: '',
    age: ''
  });
  const [distillerySearch, setDistillerySearch] = useState('');
  const [showDistilleryDropdown, setShowDistilleryDropdown] = useState(false);

  // Fetch dropdown options on mount
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [distilleries, proofValues, ageValues] = await Promise.all([
          axios.get(`${API_BASE_URL}/options/distilleries`),
          axios.get(`${API_BASE_URL}/options/proof`),
          axios.get(`${API_BASE_URL}/options/age`)
        ]);
        setDropdownOptions({
          distilleries: distilleries.data,
          proofValues: proofValues.data,
          ageValues: ageValues.data
        });
      } catch (err) {
        console.error('Error fetching dropdown options:', err);
      }
    };
    fetchOptions();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.searchable-dropdown')) {
        setShowDistilleryDropdown(false);
      }
    };

    if (showDistilleryDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showDistilleryDropdown]);

  const handleDropdownChange = (field, value) => {
    if (value === 'Other') {
      setShowCustomFields({...showCustomFields, [field]: true});
      setFormData({...formData, [field]: ''});
    } else {
      setShowCustomFields({...showCustomFields, [field]: false});
      setFormData({...formData, [field]: value});
    }
  };

  const handleCustomChange = (field, value) => {
    setCustomValues({...customValues, [field]: value});
    setFormData({...formData, [field]: value});
  };

  const handleDistillerySearch = (value) => {
    setDistillerySearch(value);
    setShowDistilleryDropdown(true);
  };

  const selectDistillery = (distillery) => {
    if (distillery === 'Other') {
      setShowCustomFields({...showCustomFields, distillery: true});
      setFormData({...formData, distillery: ''});
    } else {
      setFormData({...formData, distillery: distillery});
    }
    setDistillerySearch('');
    setShowDistilleryDropdown(false);
  };

  const filteredDistilleries = dropdownOptions.distilleries.filter(dist =>
    dist.toLowerCase().includes(distillerySearch.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Save custom entries to database if they were used
      if (showCustomFields.distillery && customValues.distillery.trim() !== '') {
        await axios.post(`${API_BASE_URL}/options/distilleries`, {
          name: customValues.distillery
        });
      }

      if (showCustomFields.proof && customValues.proof.trim() !== '') {
        await axios.post(`${API_BASE_URL}/options/proof`, {
          value: customValues.proof
        });
      }

      if (showCustomFields.age && customValues.age.trim() !== '') {
        await axios.post(`${API_BASE_URL}/options/age`, {
          value: customValues.age
        });
      }

      // Submit the bottle with all data
      await onSubmit({
        ...formData,
        volume: parseFloat(formData.volume) || 0
      });
    } catch (err) {
      console.error('Error saving custom options:', err);
      // Still try to submit the bottle even if saving custom option fails
      try {
        await onSubmit({
          ...formData,
          volume: parseFloat(formData.volume) || 0
        });
      } catch (submitErr) {
        console.error('Error submitting bottle:', submitErr);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal">
      <div className="modal-header">
        <h3>Add Bourbon Manually</h3>
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
      </div>
      <form className="add-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Bourbon Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="e.g., Buffalo Trace"
          />
        </div>
        <div className="form-group">
          <label>Distillery</label>
          {!showCustomFields.distillery ? (
            <div className="searchable-dropdown">
              <input
                type="text"
                value={formData.distillery || distillerySearch}
                onChange={(e) => {
                  if (formData.distillery) {
                    setFormData({...formData, distillery: ''});
                  }
                  handleDistillerySearch(e.target.value);
                }}
                onFocus={() => setShowDistilleryDropdown(true)}
                placeholder="Search or select distillery..."
                autoComplete="off"
              />
              {showDistilleryDropdown && (
                <div className="dropdown-list">
                  {filteredDistilleries.length > 0 ? (
                    filteredDistilleries.map((dist, idx) => (
                      <div
                        key={idx}
                        className="dropdown-item"
                        onClick={() => selectDistillery(dist)}
                      >
                        {dist}
                      </div>
                    ))
                  ) : (
                    <div className="dropdown-item no-results">
                      No distilleries found. Select "Other" to add custom.
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div>
              <input
                type="text"
                value={customValues.distillery}
                onChange={(e) => handleCustomChange('distillery', e.target.value)}
                placeholder="Enter custom distillery"
              />
              <button
                type="button"
                className="back-to-dropdown-btn"
                onClick={() => {
                  setShowCustomFields({...showCustomFields, distillery: false});
                  setFormData({...formData, distillery: ''});
                }}
              >
                Back to list
              </button>
            </div>
          )}
        </div>
        <div className="form-group">
          <label>Proof</label>
          {!showCustomFields.proof ? (
            <select
              value={formData.proof}
              onChange={(e) => handleDropdownChange('proof', e.target.value)}
            >
              <option value="">Select proof...</option>
              {dropdownOptions.proofValues.map((proof, idx) => (
                <option key={idx} value={proof}>{proof}</option>
              ))}
            </select>
          ) : (
            <div>
              <input
                type="text"
                value={customValues.proof}
                onChange={(e) => handleCustomChange('proof', e.target.value)}
                placeholder="Enter custom proof"
              />
              <button
                type="button"
                className="back-to-dropdown-btn"
                onClick={() => {
                  setShowCustomFields({...showCustomFields, proof: false});
                  setFormData({...formData, proof: ''});
                }}
              >
                Back to list
              </button>
            </div>
          )}
        </div>
        <div className="form-group">
          <label>Age Statement</label>
          {!showCustomFields.age ? (
            <select
              value={formData.age}
              onChange={(e) => handleDropdownChange('age', e.target.value)}
            >
              <option value="">Select age...</option>
              {dropdownOptions.ageValues.map((age, idx) => (
                <option key={idx} value={age}>{age}</option>
              ))}
            </select>
          ) : (
            <div>
              <input
                type="text"
                value={customValues.age}
                onChange={(e) => handleCustomChange('age', e.target.value)}
                placeholder="Enter custom age statement"
              />
              <button
                type="button"
                className="back-to-dropdown-btn"
                onClick={() => {
                  setShowCustomFields({...showCustomFields, age: false});
                  setFormData({...formData, age: ''});
                }}
              >
                Back to list
              </button>
            </div>
          )}
        </div>
        <div className="form-group">
          <label>Volume Added (ml) *</label>
          <input
            type="number"
            required
            value={formData.volume}
            onChange={(e) => setFormData({...formData, volume: e.target.value})}
            placeholder="e.g., 60"
          />
        </div>
        <div className="form-group">
          <label>Notes</label>
          <input
            type="text"
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
            placeholder="Optional tasting notes..."
          />
        </div>
        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? (
            <>Adding...</>
          ) : (
            <>
              <Check size={20} style={{display: 'inline', marginRight: '0.5rem'}} />
              Add to Bottle
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default App;
