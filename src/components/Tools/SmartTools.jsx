import React, { useState } from 'react';

const SmartTools = () => {
  const [hoveredTool, setHoveredTool] = useState(null);

  const tools = [
    { 
      icon: "fas fa-cloud-sun-rain", 
      title: "Agro-Weather Advisories", 
      description: "Hyperlocal agro-weather current and forecasts",
      fullDescription: "Get real-time weather forecasts, rainfall predictions, and climate advisories tailored to your location. Helps farmers plan planting, irrigation, and harvest activities.",
      url: "https://www.kaop.co.ke/",
      external: true,
      category: "Weather"
    },
    { 
      icon: "fas fa-chart-line", 
      title: "Price Discovery", 
      description: "Retail and wholesale market prices for more than 300 commodities across 47 counties",
      fullDescription: "Access current market prices for over 300 agricultural commodities across all 47 counties. Make informed decisions on when and where to sell your produce for maximum profit.",
      url: "http://kamis.kilimo.go.ke/",
      external: true,
      category: "Market"
    },
    { 
      icon: "fas fa-seedling", 
      title: "Crop/Livestock/Pasture Selector", 
      description: "What to grow and keep on your farm",
      fullDescription: "Based on your location, soil type, and climate conditions, get recommendations on the most suitable crops, livestock breeds, and pasture varieties for your farm.",
      url: "https://selector.kalro.org/",
      external: true,
      category: "Advisory"
    },
    { 
      icon: "fas fa-video", 
      title: "Mkulima Videos", 
      description: "Training videos for farmers and extension service providers",
      fullDescription: "Watch educational videos covering best farming practices, new technologies, pest management, and post-harvest handling. Available in multiple languages.",
      url: "https://mkulima.kalro.org/",
      external: true,
      category: "Training"
    },
    { 
      icon: "fas fa-tractor", 
      title: "Subsidy Tracker", 
      description: "Track government subsidies for farmers",
      fullDescription: "Monitor fertilizer subsidies, seed distribution programs, and other government support initiatives. Check your eligibility and application status.",
      url: "#",
      external: false,
      comingSoon: true,
      category: "Government"
    },
    { 
      icon: "fas fa-hand-holding-water", 
      title: "Irrigation Advisor", 
      description: "Smart water scheduling",
      fullDescription: "Get personalized irrigation schedules based on crop type, soil moisture, and weather forecasts. Optimize water usage and improve crop yields.",
      url: "#",
      external: false,
      comingSoon: true,
      category: "Advisory"
    }
  ];

  const handleToolClick = (tool, e) => {
    e.stopPropagation();
    
    if (tool.comingSoon) {
      alert('🚀 This tool is coming soon! Stay tuned for updates.\n\n We are working hard to bring you this feature.');
      return;
    }
    
    if (tool.url && tool.url !== '#') {
      if (tool.external) {
        // Open in new tab with security best practices
        window.open(tool.url, '_blank', 'noopener,noreferrer');
      } else {
        // For internal links, use React Router navigation
        alert(`🔧 Navigating to ${tool.title}`);
      }
    } else {
      alert('🔧 KilimoSTACK Action Tool powered by DPI data layers. Real-time insights will be available soon.');
    }
  };

  const handleCardClick = (tool, e) => {
    // Only open if clicking on the card itself, not on buttons
    if (e.target.tagName !== 'BUTTON' && !e.target.closest('.tool-btn')) {
      handleToolClick(tool, e);
    }
  };

  return (
    <>
      <div className="section-title">
        <h2>⚙️ Smart Action Tools</h2>
        <p>Real-time utilities powered by KALRO Connect — scroll to explore</p>
      </div>
      <div className="tools-horizontal-section">
        <div className="tools-horizontal-scroll">
          {tools.map((tool, idx) => (
            <div 
              key={idx} 
              className={`tool-item-horizontal ${tool.comingSoon ? 'coming-soon' : ''}`}
              onClick={(e) => handleCardClick(tool, e)}
              onMouseEnter={() => setHoveredTool(idx)}
              onMouseLeave={() => setHoveredTool(null)}
              style={{ cursor: tool.comingSoon ? 'not-allowed' : 'pointer' }}
            >
              {/* Category Badge */}
              <div className="tool-category">
                <span className="category-badge">{tool.category}</span>
              </div>

              {/* Icon */}
              <i className={tool.icon} style={{ fontSize: "2.5rem", color: "#2c7840", marginBottom: "16px", display: "block" }}></i>
              
              {/* Title with indicators */}
              <h4>
                {tool.title}
                {tool.external && (
                  <i className="fas fa-external-link-alt" style={{ fontSize: "0.7rem", color: "#7c9a6e" }}></i>
                )}
                {tool.comingSoon && (
                  <span className="coming-soon-badge">Coming Soon</span>
                )}
              </h4>
              
              {/* Description */}
              <p>{tool.description}</p>
              
              {/* Hover Description - shows more details */}
              {hoveredTool === idx && !tool.comingSoon && (
                <div className="tool-hover-description">
                  <p className="full-description">{tool.fullDescription}</p>
                </div>
              )}
              
              {/* Button */}
              <button 
                className="tool-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToolClick(tool, e);
                }}
                disabled={tool.comingSoon}
              >
                {tool.comingSoon ? (
                  <>
                    <i className="fas fa-hourglass-half"></i> Coming Soon
                  </>
                ) : tool.external ? (
                  <>
                    <i className="fas fa-external-link-alt"></i> Launch Tool
                  </>
                ) : (
                  <>
                    <i className="fas fa-rocket"></i> Try Now
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .tool-item-horizontal {
          position: relative;
          transition: all 0.3s ease;
          background: white;
          border-radius: 36px;
          padding: 32px 20px;
          text-align: center;
          border: 1px solid #e2efd8;
          display: flex;
          flex-direction: column;
          min-height: 380px;
        }

        .tool-item-horizontal:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 24px -12px rgba(0, 0, 0, 0.15);
          border-color: #9bc87c;
        }

        .tool-item-horizontal.coming-soon {
          opacity: 0.7;
          background: #fafafa;
        }

        .tool-item-horizontal.coming-soon:hover {
          transform: none;
          box-shadow: none;
        }

        .tool-category {
          position: absolute;
          top: 16px;
          right: 16px;
        }

        .category-badge {
          background: #eef5e9;
          color: #2b6e3c;
          font-size: 0.65rem;
          padding: 4px 10px;
          border-radius: 20px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .coming-soon-badge {
          display: inline-block;
          background: #f0ad4e;
          color: white;
          font-size: 0.6rem;
          padding: 2px 8px;
          border-radius: 20px;
          margin-left: 8px;
          vertical-align: middle;
          font-weight: 500;
        }

        .tool-hover-description {
          margin: 12px 0;
          padding: 12px;
          background: #f9f9f9;
          border-radius: 16px;
          animation: fadeInUp 0.2s ease;
        }

        .full-description {
          font-size: 0.8rem;
          color: #5e7254;
          line-height: 1.4;
          margin: 0;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        h4 {
          font-size: 1.1rem;
          margin: 12px 0 8px;
          color: #1a2e17;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        p {
          font-size: 0.85rem;
          color: #7c9a6e;
          line-height: 1.4;
          margin: 8px 0;
          flex-grow: 1;
        }

        .tool-btn {
          margin-top: 16px;
          background: #eef5e9;
          border: none;
          padding: 10px 24px;
          border-radius: 40px;
          cursor: pointer;
          font-weight: 600;
          color: #2b6e3c;
          transition: all 0.2s ease;
          font-family: 'Inter', sans-serif;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: auto;
          align-self: center;
        }

        .tool-btn:hover:not(:disabled) {
          background: #2b6e3c;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(43, 110, 60, 0.2);
        }

        .tool-btn:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .fa-external-link-alt {
          transition: transform 0.2s;
        }

        .tool-item-horizontal:hover .fa-external-link-alt {
          transform: translate(2px, -2px);
        }

        @media (max-width: 768px) {
          .tool-item-horizontal {
            min-height: auto;
          }
          
          .tool-hover-description {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default SmartTools;